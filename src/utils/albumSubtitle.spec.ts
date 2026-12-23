/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Album } from '../store/albums.ts'

import { describe, expect, test } from 'vitest'
import { formatAlbumSubtitle } from './albumSubtitle.ts'

/**
 * @param location - Location set on the album
 * @param date - Formatted date range of its photos
 * @param nbItems - Number of photos in it
 */
function album(location: string, date: string, nbItems: number): Album {
	return { attributes: { location, date, nbItems } } as unknown as Album
}

describe('formatAlbumSubtitle', () => {
	test('joins the location, the date range and the photo count', () => {
		expect(formatAlbumSubtitle(album('Lisbon', 'May 2025 to June 2025', 12)))
			.toBe('Lisbon · May 2025 to June 2025 · 12 photos')
	})

	test('leaves out a location that is not set', () => {
		expect(formatAlbumSubtitle(album('', 'May 2025', 1))).toBe('May 2025 · 1 photo')
	})

	test('leaves out a date range that is not known', () => {
		expect(formatAlbumSubtitle(album('', undefined as unknown as string, 2))).toBe('2 photos')
	})

	test('leaves out the date of an empty album', () => {
		expect(formatAlbumSubtitle(album('Lisbon', 'December 2026', 0))).toBe('Lisbon · 0 photos')
	})
})
