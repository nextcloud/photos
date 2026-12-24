/*!
 * SPDX-FileCopyrightText: 2025 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { PhotosFilter } from './PhotosFilter.ts'

import mapMarkerSvg from '@mdi/svg/svg/map-marker.svg?raw'
import { t } from '@nextcloud/l10n'
import { generateUrl } from '@nextcloud/router'
import PlacesOption from '../../components/PhotosFilters/PlaceOption.vue'
import { useCollectionsStore } from '../../store/collections.ts'
import { placesExtraProps, placesPrefix, usePlacesStore } from '../../store/places.ts'
import { formatPlaceName, getPlaceDisplayName } from '../../utils/placeCountry.ts'
import { fetchCollections } from '../collectionFetcher.ts'

/** GeoNames id of a place (legacy smart albums may still store a city name). */
export type PlacesValueType = string

export const placesFilterId = 'places'

/**
 * Whether the filter value is a GeoNames id rather than a legacy city name.
 *
 * @param place - Saved place filter value
 */
function isPlaceId(place: string): boolean {
	return /^\d+$/.test(place)
}

export const placesFilter: PhotosFilter<PlacesValueType> = {
	id: placesFilterId,
	icon: mapMarkerSvg,
	groupLabel: t('photos', 'Places'),
	renderOptionComponent: PlacesOption,
	async getOptions() {
		if (Object.values(usePlacesStore().places).length === 0) {
			const collections = await fetchCollections(placesPrefix, {}, placesExtraProps)
			useCollectionsStore().addCollections(collections)
		}

		return Object.values(usePlacesStore().places).map((place) => {
			const name = getPlaceDisplayName(place)
			return {
				filterId: placesFilterId,
				label: formatPlaceName(name, place.attributes['place-country']),
				value: place.basename,
				imgSrc: generateUrl(`/apps/photos/api/v1/preview/${place.attributes['last-photo']}?x=${64}&y=${64}`),
			}
		})
	},
	getQuery(placeValues: PlacesValueType[]): string {
		const comparisons = placeValues
			.filter((place) => place !== '')
			.map((place) => {
				const prop = isPlaceId(place) ? 'nc:metadata-photos-place-id' : 'nc:metadata-photos-place'
				return `
			<d:eq>
				<d:prop><${prop}/></d:prop>
				<d:literal>${place}</d:literal>
			</d:eq>`
			})

		if (comparisons.length === 0) {
			return ''
		}

		return `<d:or>${comparisons.join('')}</d:or>`
	},
}
