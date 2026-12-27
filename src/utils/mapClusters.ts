/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

export type MapCluster<T> = {
	/** The items of the cluster, the one it was started from first. */
	items: T[]
	/** Position of the first item, where the cluster is shown. */
	latLng: [number, number]
}

type Seed<T> = {
	x: number
	y: number
	cluster: MapCluster<T>
}

/** Radius of the earth in meters, the basis of the Web Mercator projection. */
const EARTH_RADIUS = 6378137

/** Edge length of a tile in pixels. */
const TILE_SIZE = 256

/** Highest latitude the Web Mercator projection can represent. */
const MAX_MERCATOR_LATITUDE = 85.05112878

/**
 * Project a position to pixel coordinates of the whole world at the given
 * zoom level, the same space MapLibre and Leaflet draw their tiles in.
 *
 * @param latLng - The position to project, latitude first
 * @param zoom - The zoom level of the map
 */
export function latLngToPixel(latLng: [number, number], zoom: number): { x: number, y: number } {
	const [latitude, longitude] = latLng
	const clampedLatitude = Math.max(-MAX_MERCATOR_LATITUDE, Math.min(MAX_MERCATOR_LATITUDE, latitude))
	const scale = TILE_SIZE * 2 ** zoom / (2 * Math.PI * EARTH_RADIUS)
	const x = (longitude * Math.PI / 180 + Math.PI) * EARTH_RADIUS * scale
	const mercatorY = Math.log(Math.tan(Math.PI / 4 + clampedLatitude * Math.PI / 360))
	const y = (Math.PI - mercatorY) * EARTH_RADIUS * scale
	return { x, y }
}

/**
 * Group the items that would be shown less than `radius` pixels apart on the
 * map at the given zoom level.
 *
 * Items are taken in order: each one joins the nearest cluster started within
 * `radius` pixels of it on both axes, or starts a new one. Cluster positions
 * are therefore always at least `radius` pixels apart on one of the axes, so
 * markers no larger than that never overlap.
 *
 * @param items - The items to group, the most relevant first
 * @param getLatLng - Get the position of an item
 * @param zoom - The zoom level of the map
 * @param radius - Distance in pixels below which items are grouped
 */
export function clusterMarkers<T>(
	items: T[],
	getLatLng: (item: T) => [number, number],
	zoom: number,
	radius: number,
): MapCluster<T>[] {
	const clusters: MapCluster<T>[] = []
	// Cluster seeds indexed by grid cells of `radius` pixels, so only the
	// surrounding cells are searched for a cluster to join.
	const grid = new Map<string, Seed<T>[]>()

	for (const item of items) {
		const latLng = getLatLng(item)
		const { x, y } = latLngToPixel(latLng, zoom)
		const cellX = Math.floor(x / radius)
		const cellY = Math.floor(y / radius)

		let nearest: Seed<T> | undefined
		let nearestDistance = Infinity
		for (let dx = -1; dx <= 1; dx++) {
			for (let dy = -1; dy <= 1; dy++) {
				for (const seed of grid.get(`${cellX + dx}:${cellY + dy}`) ?? []) {
					const distance = Math.max(Math.abs(seed.x - x), Math.abs(seed.y - y))
					if (distance < radius && distance < nearestDistance) {
						nearest = seed
						nearestDistance = distance
					}
				}
			}
		}

		if (nearest) {
			nearest.cluster.items.push(item)
			continue
		}

		const cluster = { items: [item], latLng }
		clusters.push(cluster)
		const key = `${cellX}:${cellY}`
		grid.set(key, [...(grid.get(key) ?? []), { x, y, cluster }])
	}

	return clusters
}
