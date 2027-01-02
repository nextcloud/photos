/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, test } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import { collectionRoute } from './collectionRoute.ts'

describe('collectionRoute', () => {
	const router = createRouter({
		history: createMemoryHistory(),
		routes: [
			{ path: '/albums/:albumName(.+)', name: 'albumsContent', component: {} },
		],
	})

	test('encodes characters that have a meaning in a URL', () => {
		expect(collectionRoute('/albums', 'Trip? #1 50% off')).toBe('/albums/Trip%3F%20%231%2050%25%20off')
	})

	test('encodes spaces and unicode characters', () => {
		expect(collectionRoute('/albums', 'Été à Paris')).toBe('/albums/%C3%89t%C3%A9%20%C3%A0%20Paris')
	})

	test('encodes a percent sign instead of treating the name as already encoded', () => {
		expect(collectionRoute('/albums', 'a%20b')).toBe('/albums/a%2520b')
	})

	test('encodes a slash so the name stays one route parameter', () => {
		expect(collectionRoute('/albums', 'a/b')).toBe('/albums/a%2Fb')
	})

	test.each([
		'test?',
		'Trip #1',
		'50% off',
		'a%20b',
		'Été à Paris',
		'a/b',
	])('resolves the route of album %s back to its name', (name) => {
		const route = router.resolve(collectionRoute('/albums', name))

		expect(route.name).toBe('albumsContent')
		expect(route.params.albumName).toBe(name)
	})
})
