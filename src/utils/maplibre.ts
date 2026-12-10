/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { MapOptions } from 'maplibre-gl'

import { Map, setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import { mapStyleUrl } from './openFreeMap.ts'

import 'maplibre-gl/dist/maplibre-gl.css'

setWorkerUrl(workerUrl)

/** Latitude / longitude pair used across Photos map UIs. */
export type LatLng = [number, number]

/**
 * Convert Photos' latitude-first coordinates to MapLibre's longitude-first ones.
 *
 * @param coordinates - Latitude and longitude
 * @return Longitude and latitude for MapLibre
 */
export function toLngLat(coordinates: LatLng): [number, number] {
	const [latitude, longitude] = coordinates
	return [longitude, latitude]
}

export type CreatePhotosMapOptions = {
	container: HTMLElement
	center: LatLng
	zoom: number
	/**
	 * Whether the user can pan and zoom. Location previews keep this off.
	 */
	interactive?: boolean
	/**
	 * Called when the style or a tile source fails to load.
	 */
	onError?: (error: Error) => void
}

export type PhotosMapHandle = {
	map: Map
	/**
	 * Disconnect resize handling and tear the map down.
	 */
	destroy: () => void
}

/**
 * Create a MapLibre map pointing at the OpenFreeMap basemap.
 *
 * Attribution comes from the style itself.
 *
 * @param options - Container, center, zoom, and interaction flags
 */
export function createPhotosMap(options: CreatePhotosMapOptions): PhotosMapHandle {
	const {
		container,
		center,
		zoom,
		interactive = true,
		onError,
	} = options

	const mapOptions: MapOptions = {
		container,
		style: mapStyleUrl,
		center: toLngLat(center),
		zoom,
		interactive,
		attributionControl: {
			compact: true,
		},
	}

	const map = new Map(mapOptions)

	const resize = () => map.resize()
	map.on('load', resize)
	const resizeObserver = new ResizeObserver(resize)
	resizeObserver.observe(container)

	if (onError !== undefined) {
		map.on('error', (event) => {
			// A single tile failing leaves the rest of the map usable.
			if ('tile' in event) {
				return
			}

			const error = event.error instanceof Error
				? event.error
				: new Error(typeof event.error === 'string' ? event.error : 'Map failed to load')
			onError(error)
		})
	}

	return {
		map,
		destroy() {
			resizeObserver.disconnect()
			map.remove()
		},
	}
}
