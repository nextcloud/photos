/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { placesFilter as PlacesFilter } from './placesFilter.ts'

import { beforeAll, describe, expect, test, vi } from 'vitest'

const placesExtraProps = ['<nc:place-name />', '<nc:place-country />']
const placesPrefix = '/photos/user/places'
const usePlacesStore = vi.fn(() => ({ places: {} }))
const addCollections = vi.fn()
const fetchCollections = vi.fn(async () => [])

vi.mock('../../components/PhotosFilters/PlaceOption.vue', () => ({ default: {} }))
vi.mock('../../store/collections.ts', () => ({
	useCollectionsStore: () => ({ addCollections }),
}))
vi.mock('../../store/places.ts', () => ({
	placesExtraProps,
	placesPrefix,
	usePlacesStore,
}))
vi.mock('../collectionFetcher.ts', () => ({ fetchCollections }))

/**
 * Extract the property names and literals of the comparisons of a query.
 *
 * @param query - The DAV query to extract from
 */
function getComparisons(query: string): { prop: string, literal: string }[] {
	return [...query.matchAll(/<d:prop><([^/]+)\/>[\s\S]*?<d:literal>([^<]*)<\/d:literal>/g)]
		.map(([, prop, literal]) => ({ prop, literal }))
}

describe('placesFilter.getOptions', () => {
	let placesFilter: typeof PlacesFilter

	beforeAll(async () => {
		({ placesFilter } = await import('./placesFilter.ts'))
	})

	test('requests place-name and place-country when loading options', async () => {
		usePlacesStore.mockReturnValue({ places: {} })
		fetchCollections.mockClear()

		await placesFilter.getOptions()

		expect(fetchCollections).toHaveBeenCalledWith(placesPrefix, {}, placesExtraProps)
	})

	test('offers each place by its GeoNames id, labelled with its name and country', async () => {
		usePlacesStore.mockReturnValue({
			places: {
				[`${placesPrefix}/2988507`]: {
					basename: '2988507',
					attributes: { 'place-name': 'Paris', 'place-country': 'FR', 'last-photo': 42 },
				},
			},
		})
		fetchCollections.mockClear()

		const options = await placesFilter.getOptions()

		expect(fetchCollections).not.toHaveBeenCalled()
		expect(options).toHaveLength(1)
		expect(options[0]).toMatchObject({ filterId: 'places', value: '2988507', label: 'Paris, France' })
		expect(options[0].imgSrc).toContain('/apps/photos/api/v1/preview/42')
	})
})

describe('placesFilter.getQuery', () => {
	let placesFilter: typeof PlacesFilter

	beforeAll(async () => {
		({ placesFilter } = await import('./placesFilter.ts'))
	})

	test('builds no query without a place', () => {
		expect(placesFilter.getQuery([])).toBe('')
		expect(placesFilter.getQuery([''])).toBe('')
	})

	test('matches GeoNames ids on the place-id metadata', () => {
		const query = placesFilter.getQuery(['2509954', '3625549'])

		expect(query.startsWith('<d:or>')).toBe(true)
		expect(getComparisons(query)).toEqual([
			{ prop: 'nc:metadata-photos-place-id', literal: '2509954' },
			{ prop: 'nc:metadata-photos-place-id', literal: '3625549' },
		])
	})

	test('matches legacy city names on the place metadata', () => {
		expect(getComparisons(placesFilter.getQuery(['Lauris']))).toEqual([
			{ prop: 'nc:metadata-photos-place', literal: 'Lauris' },
		])
	})
})
