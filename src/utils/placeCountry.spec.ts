/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Collection } from '../services/collectionFetcher.ts'

import { describe, expect, test } from 'vitest'
import { formatPlaceName, getCountryName, getPlaceDisplayName, groupPlacesByCountry } from './placeCountry.ts'

/**
 * Build the parts of a place collection the grouping relies on.
 *
 * @param id - GeoNames id used as the DAV basename
 * @param name - Display name of the place
 * @param country - Country code of the place, as reported by the server
 */
function place(id: string, name: string, country?: string): Collection {
	return {
		basename: id,
		attributes: {
			'place-name': name,
			'place-country': country,
		},
	} as unknown as Collection
}

describe('getCountryName', () => {
	test('names the country in the given locale', () => {
		expect(getCountryName('FR', 'en')).toBe('France')
		expect(getCountryName('DE', 'fr')).toBe('Allemagne')
	})

	test('accepts lower case codes', () => {
		expect(getCountryName('it', 'en')).toBe('Italy')
	})

	test('falls back to the code when it is not a region code', () => {
		expect(getCountryName('not a code', 'en')).toBe('not a code')
	})
})

describe('formatPlaceName', () => {
	test('appends the country', () => {
		expect(formatPlaceName('Paris', 'FR', 'en')).toBe('Paris, France')
	})

	test('keeps the place alone when its country is not known', () => {
		expect(formatPlaceName('Paris', '', 'en')).toBe('Paris')
		expect(formatPlaceName('Paris', undefined, 'en')).toBe('Paris')
	})
})

describe('getPlaceDisplayName', () => {
	test('prefers the place-name attribute over the GeoNames id basename', () => {
		expect(getPlaceDisplayName(place('2988507', 'Paris', 'FR'))).toBe('Paris')
	})

	test('falls back to the basename when the place name is missing', () => {
		const collection = { basename: '2988507', attributes: {} } as unknown as Collection
		expect(getPlaceDisplayName(collection)).toBe('2988507')
	})
})

describe('groupPlacesByCountry', () => {
	test('groups places under their country, sorted by display name', () => {
		const lyon = place('1', 'Lyon', 'FR')
		const berlin = place('2', 'Berlin', 'DE')
		const paris = place('3', 'Paris', 'FR')
		const munich = place('4', 'Munich', 'DE')

		const { countries, others } = groupPlacesByCountry([paris, berlin, lyon, munich], 'en')

		expect(countries).toEqual([
			{ code: 'FR', name: 'France', places: [lyon, paris] },
			{ code: 'DE', name: 'Germany', places: [berlin, munich] },
		])
		expect(others).toEqual([])
	})

	test('keeps same-named cities in different countries apart', () => {
		const valenciaEs = place('2509954', 'Valencia', 'ES')
		const valenciaVe = place('3625549', 'Valencia', 'VE')

		const { countries } = groupPlacesByCountry([valenciaVe, valenciaEs], 'en')

		expect(countries).toEqual([
			{ code: 'ES', name: 'Spain', places: [valenciaEs] },
			{ code: 'VE', name: 'Venezuela', places: [valenciaVe] },
		])
	})

	test('sorts the countries by their localized name', () => {
		const { countries } = groupPlacesByCountry([
			place('1', 'Vienna', 'AT'),
			place('2', 'Berlin', 'DE'),
		], 'de')

		expect(countries.map(({ name }) => name)).toEqual(['Deutschland', 'Österreich'])
	})

	test('keeps the places without a country apart', () => {
		const vienna = place('1', 'Vienna', 'AT')
		const zurich = place('2', 'Zurich', '')
		const bern = place('3', 'Bern')

		const { countries, others } = groupPlacesByCountry([zurich, vienna, bern], 'en')

		expect(countries).toEqual([{ code: 'AT', name: 'Austria', places: [vienna] }])
		expect(others).toEqual([bern, zurich])
	})

	test('has no countries when no place carries one', () => {
		const { countries, others } = groupPlacesByCountry([
			place('1', 'Bern'),
			place('2', 'Zurich'),
		], 'en')

		expect(countries).toEqual([])
		expect(others).toHaveLength(2)
	})
})
