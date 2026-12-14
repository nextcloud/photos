/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Map as MapLibreMap, Marker as MapMarker } from 'maplibre-gl'
import type { LatLng } from './maplibre.ts'

import { Marker } from 'maplibre-gl'
import { toLngLat } from './maplibre.ts'

export type PhotosMapMarkerHandle = {
	marker: MapMarker
	/**
	 * Remove the marker and its click listener.
	 */
	destroy: () => void
}

/**
 * Create a clickable MapLibre marker for a geotagged photo.
 *
 * @param map - Map to attach the marker to
 * @param coordinates - Photo coordinates (latitude, longitude)
 * @param label - Accessible name / title of the marker
 * @param onClick - Click handler
 */
export function createPhotoMapMarker(
	map: MapLibreMap,
	coordinates: LatLng,
	label: string,
	onClick: () => void,
): PhotosMapMarkerHandle {
	const marker = new Marker()
	const element = marker.getElement()
	element.classList.add('photos-map-marker')
	element.title = label
	element.setAttribute('aria-label', label)
	element.setAttribute('role', 'button')
	element.tabIndex = 0

	const onKeyDown = (event: KeyboardEvent) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault()
			onClick()
		}
	}

	element.addEventListener('click', onClick)
	element.addEventListener('keydown', onKeyDown)
	marker.setLngLat(toLngLat(coordinates)).addTo(map)

	return {
		marker,
		destroy() {
			element.removeEventListener('click', onClick)
			element.removeEventListener('keydown', onKeyDown)
			marker.remove()
		},
	}
}

/**
 * Create a static location pin, optionally labelled with the place name.
 *
 * @param map - Map to attach the marker to
 * @param coordinates - Location coordinates (latitude, longitude)
 * @param name - Optional place name shown above the pin
 */
export function createLocationMapMarker(
	map: MapLibreMap,
	coordinates: LatLng,
	name = '',
): PhotosMapMarkerHandle {
	const element = document.createElement('div')
	element.className = 'photos-location-marker'

	const pin = document.createElement('div')
	pin.className = 'photos-location-marker__pin'
	element.append(pin)

	if (name !== '') {
		const label = document.createElement('div')
		label.className = 'photos-location-marker__label'
		label.textContent = name
		element.prepend(label)
	}

	const marker = new Marker({ element, anchor: 'bottom' })
	marker.setLngLat(toLngLat(coordinates)).addTo(map)

	return {
		marker,
		destroy() {
			marker.remove()
		},
	}
}
