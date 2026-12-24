/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { FilterOption, PhotosFilter } from './PhotosFilter.ts'

import { describe, expect, test } from 'vitest'
import { getAlbumGroup, getFilterGroup, groupSizeLimit } from './searchSuggestions.ts'

/**
 * @param label - Label of the option
 */
function makeOption(label: string): FilterOption<unknown> {
	return { filterId: 'places', label, value: label }
}

const places: PhotosFilter<unknown> = {
	id: 'places',
	icon: '<svg/>',
	groupLabel: 'Places',
	getOptions: async () => [],
	getQuery: () => '',
}

const options = [makeOption('Paris, France'), makeOption('Rome, Italy'), makeOption('Prague, Czechia')]

describe('getFilterGroup', () => {
	test('keeps the options containing the typed text, whatever its case', () => {
		const group = getFilterGroup(places, options, ' PAR', () => false)

		expect(group?.heading).toBe('Places')
		expect(group?.entries.map((entry) => entry.label)).toEqual(['Paris, France'])
		expect(group?.entries[0]).toMatchObject({ icon: '<svg/>', option: options[0] })
	})

	test('adds the options the filter builds from the typed text', () => {
		const group = getFilterGroup({ ...places, getSuggestions: (query) => [makeOption(`Built ${query}`)] }, options, 'rome', () => false)

		expect(group?.entries.map((entry) => entry.label)).toEqual(['Rome, Italy', 'Built rome'])
	})

	test('leaves out the picked options, and the group when nothing is left', () => {
		expect(getFilterGroup(places, options, 'r', (option) => option.label !== 'Rome, Italy')?.entries.map((entry) => entry.label)).toEqual(['Rome, Italy'])
		expect(getFilterGroup(places, options, 'rome', () => true)).toBeNull()
		expect(getFilterGroup(places, options, 'nowhere', () => false)).toBeNull()
	})

	test('shows a few suggestions only', () => {
		const many = Array.from({ length: groupSizeLimit + 3 }, (_, index) => makeOption(`Place ${index}`))

		expect(getFilterGroup(places, many, 'place', () => false)?.entries).toHaveLength(groupSizeLimit)
	})
})

describe('getAlbumGroup', () => {
	test('suggests the albums whose name contains the typed text', () => {
		const albums = [{ name: 'London & Paris', imgSrc: '/cover' }, { name: 'Alps' }]

		expect(getAlbumGroup('Albums', '<svg/>', albums, 'paris')).toEqual({
			id: 'albums',
			heading: 'Albums',
			entries: [{ key: 'album:London & Paris', label: 'London & Paris', icon: '<svg/>', imgSrc: '/cover', albumName: 'London & Paris' }],
		})
		expect(getAlbumGroup('Albums', '<svg/>', albums, 'rome')).toBeNull()
	})
})
