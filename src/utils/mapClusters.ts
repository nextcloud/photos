/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { LatLng } from './maplibre.ts'

/** Size in pixels of a MapLibre tile, and so of the whole world at zoom 0. */
const TILE_SIZE = 512

/** Highest latitude Web Mercator can show, as MapLibre clamps it. */
const MAX_LATITUDE = 85.051129

export type MapCluster<T> = {
	/** The items of the cluster, the one it was started from first. */
	items: T[]
	/** Position of the first item, where the cluster is shown. */
	latLng: LatLng
}

type Seed<T> = {
	x: number
	y: number
	cluster: MapCluster<T>
}

/**
 * Project a position to Web Mercator pixel coordinates, as MapLibre lays the
 * world out at the given zoom level.
 *
 * @param latLng - Latitude and longitude
 * @param zoom - The zoom level of the map
 */
export function projectToPixels(latLng: LatLng, zoom: number): { x: number, y: number } {
	const latitude = Math.max(-MAX_LATITUDE, Math.min(MAX_LATITUDE, latLng[0]))
	const longitude = latLng[1]
	const worldSize = TILE_SIZE * 2 ** zoom
	const sinLatitude = Math.sin(latitude * Math.PI / 180)
	return {
		x: (longitude + 180) / 360 * worldSize,
		y: (0.5 - Math.log((1 + sinLatitude) / (1 - sinLatitude)) / (4 * Math.PI)) * worldSize,
	}
}

/**
 * Group the items that would be shown less than `radius` pixels apart on the
 * map at the given zoom level.
 *
 * Items are taken in order: each one joins the nearest cluster started within
 * `radius` pixels of it on both axes, or starts a new one. Cluster positions
 * are therefore always at least `radius` pixels apart on one of the axes, so
 * markers no larger than that never overlap. Distances wrap around the
 * antimeridian, as the map does.
 *
 * @param items - The items to group, the most relevant first
 * @param getLatLng - Get the position of an item
 * @param zoom - The zoom level of the map
 * @param radius - Distance in pixels below which items are grouped
 */
export function clusterMarkers<T>(
	items: T[],
	getLatLng: (item: T) => LatLng,
	zoom: number,
	radius: number,
): MapCluster<T>[] {
	const clusters: MapCluster<T>[] = []
	const worldSize = TILE_SIZE * 2 ** zoom
	// Cluster seeds indexed by grid cells at least `radius` pixels wide, so only
	// the surrounding cells are searched for a cluster to join. The cells tile
	// the world exactly so that the columns wrap around the antimeridian.
	const columns = Math.max(1, Math.floor(worldSize / radius))
	const cellSize = worldSize / columns
	const grid = new Map<string, Seed<T>[]>()

	for (const item of items) {
		const latLng = getLatLng(item)
		const { x, y } = projectToPixels(latLng, zoom)
		const cellX = Math.floor(x / cellSize)
		const cellY = Math.floor(y / cellSize)

		let nearest: Seed<T> | undefined
		let nearestDistance = Infinity
		for (let dx = -1; dx <= 1; dx++) {
			for (let dy = -1; dy <= 1; dy++) {
				const column = ((cellX + dx) % columns + columns) % columns
				for (const seed of grid.get(`${column}:${cellY + dy}`) ?? []) {
					const distanceX = Math.abs(seed.x - x) % worldSize
					const distance = Math.max(Math.min(distanceX, worldSize - distanceX), Math.abs(seed.y - y))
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
		const key = `${((cellX % columns) + columns) % columns}:${cellY}`
		grid.set(key, [...(grid.get(key) ?? []), { x, y, cluster }])
	}

	return clusters
}
