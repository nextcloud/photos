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

/** Transparent image shown in place of a thumbnail that cannot be loaded. */
const EMPTY_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='

export type PhotoMapMarkerOptions = {
	/** Accessible name / title of the marker. */
	label: string
	/** URL of the thumbnail shown in the marker. */
	thumbnailUrl: string
	/** Number of photos the marker stands for, shown as a badge above one. */
	count: number
}

export type PhotoMapMarkerHandle = PhotosMapMarkerHandle & {
	/**
	 * Change the label and the number of photos of the marker.
	 */
	update: (options: Pick<PhotoMapMarkerOptions, 'label' | 'count'>) => void
}

/**
 * Create a clickable MapLibre marker for a geotagged photo or a cluster of
 * them, shown as a rounded thumbnail.
 *
 * @param map - Map to attach the marker to
 * @param coordinates - Marker coordinates (latitude, longitude)
 * @param options - Label, thumbnail and number of photos of the marker
 * @param onClick - Click handler
 */
export function createPhotoMapMarker(
	map: MapLibreMap,
	coordinates: LatLng,
	options: PhotoMapMarkerOptions,
	onClick: () => void,
): PhotoMapMarkerHandle {
	const element = document.createElement('div')
	element.className = 'photos-map-marker'
	element.setAttribute('role', 'button')
	element.tabIndex = 0

	const thumbnail = document.createElement('img')
	thumbnail.className = 'photos-map-marker__thumbnail'
	thumbnail.alt = ''
	thumbnail.decoding = 'async'
	thumbnail.addEventListener('error', () => {
		thumbnail.src = EMPTY_IMAGE
	}, { once: true })
	thumbnail.src = options.thumbnailUrl
	element.append(thumbnail)

	const badge = document.createElement('span')
	badge.className = 'photos-map-marker__count'
	badge.setAttribute('aria-hidden', 'true')

	const update = ({ label, count }: Pick<PhotoMapMarkerOptions, 'label' | 'count'>) => {
		element.title = label
		element.setAttribute('aria-label', label)
		badge.textContent = String(count)
		if (count > 1) {
			element.append(badge)
		} else {
			badge.remove()
		}
	}
	update(options)

	const marker = new Marker({ element, anchor: 'center' })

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
		update,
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
