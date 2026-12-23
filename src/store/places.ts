/**
 * SPDX-FileCopyrightText: 2022 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Collection } from '../services/collectionFetcher.ts'

import { getCurrentUser } from '@nextcloud/auth'
import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useCollectionsStore } from './collections.ts'

export const placesPrefix = `/photos/${getCurrentUser()?.uid}/places`

/** Dav properties of the places on top of the default collection ones. */
export const placesExtraProps = ['<nc:place-name />', '<nc:place-country />']

export const usePlacesStore = defineStore('places', () => {
	const collectionsStore = useCollectionsStore()

	const places = computed(() => collectionsStore.collectionsWithPrefix(placesPrefix))

	/**
	 * @param placeId - GeoNames id of the place (DAV collection basename)
	 */
	function getPlace(placeId: string): Collection | null {
		return collectionsStore.collections[`${placesPrefix}/${placeId}`] || null
	}

	/**
	 * @param placeId - GeoNames id of the place (DAV collection basename)
	 */
	function getPlaceFiles(placeId: string): string[] {
		return collectionsStore.collectionsFiles[`${placesPrefix}/${placeId}`] || []
	}

	return { places, getPlace, getPlaceFiles }
})
