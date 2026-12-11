/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Map as MapLibreMap } from 'maplibre-gl'
import type { Ref, ShallowRef } from 'vue'
import type { LatLng, PhotosMapHandle } from '../utils/maplibre.ts'

import { onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import { logger } from '../services/logger.ts'
import { createPhotosMap } from '../utils/maplibre.ts'

export type UsePhotosMapOptions = {
	container: Ref<HTMLElement | null>
	getCenter: () => LatLng
	getZoom: () => number
	interactive?: boolean
}

/**
 * Create and tear down a Photos MapLibre map bound to a container element.
 *
 * @param options - Container ref and initial view helpers
 */
export function usePhotosMap(options: UsePhotosMapOptions): {
	map: ShallowRef<MapLibreMap | undefined>
	error: Ref<string | null>
	destroy: () => void
} {
	const map = shallowRef<MapLibreMap | undefined>(undefined)
	const error = ref<string | null>(null)

	let mapHandle: PhotosMapHandle | undefined

	watch(options.container, (element) => {
		destroy()
		error.value = null

		if (element === null) {
			return
		}

		mapHandle = createPhotosMap({
			container: element,
			center: options.getCenter(),
			zoom: options.getZoom(),
			interactive: options.interactive,
			onError(err) {
				if (error.value !== null) {
					return
				}
				logger.error('[photos] MapLibre basemap failed to load', { err })
				error.value = err.message
			},
		})
		map.value = mapHandle.map
	}, { flush: 'post' })

	onBeforeUnmount(destroy)

	/**
	 * Tear the current map down if one is mounted.
	 */
	function destroy(): void {
		mapHandle?.destroy()
		mapHandle = undefined
		map.value = undefined
	}

	return {
		map,
		error,
		destroy,
	}
}
