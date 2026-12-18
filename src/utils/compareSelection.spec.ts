/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { PhotoFile } from '../store/files.ts'

import { Permission } from '@nextcloud/files'
import { describe, expect, test } from 'vitest'
import { canDeleteOthers, photosToCompare } from './compareSelection.ts'

/**
 * @param fileid - Id of the file
 * @param timestamp - When it was taken
 * @param options - Other properties of the file
 * @param options.mime - Its mime type
 * @param options.permissions - Permissions of the current user on it
 * @param options.hasPreview - Whether a preview can be generated for it
 */
function photo(fileid: number, timestamp: number, { mime = 'image/jpeg', permissions = Permission.ALL as number, hasPreview = true } = {}): PhotoFile {
	return { fileid, mime, permissions, attributes: { timestamp, hasPreview } } as unknown as PhotoFile
}

const files: Record<string, PhotoFile> = {
	1: photo(1, 300),
	2: photo(2, 100),
	3: photo(3, 200),
	4: photo(4, 400),
	5: photo(5, 500),
	6: photo(6, 600, { mime: 'video/mp4' }),
	7: photo(7, 700, { hasPreview: false }),
}

describe('photosToCompare', () => {
	test('takes two to four photos, oldest first', () => {
		expect(photosToCompare(['1', '2'], files).map(({ fileid }) => fileid)).toEqual([2, 1])
		expect(photosToCompare(['1', '2', '3', '4'], files).map(({ fileid }) => fileid)).toEqual([2, 3, 1, 4])
	})

	test('takes neither too few nor too many photos', () => {
		expect(photosToCompare([], files)).toEqual([])
		expect(photosToCompare(['1'], files)).toEqual([])
		expect(photosToCompare(['1', '2', '3', '4', '5'], files)).toEqual([])
	})

	test('takes nothing when a selected file is a video', () => {
		expect(photosToCompare(['1', '6'], files)).toEqual([])
	})

	test('takes nothing when a selected picture has no preview', () => {
		expect(photosToCompare(['1', '7'], files)).toEqual([])
	})

	test('takes nothing when a selected file is not loaded', () => {
		// A comparison of the photos left would not be the one that was asked for.
		expect(photosToCompare(['1', '2', '99'], files)).toEqual([])
	})
})

describe('canDeleteOthers', () => {
	const readOnly = photo(8, 800, { permissions: Permission.READ })

	test('needs the right to delete every other photo', () => {
		expect(canDeleteOthers([files[1], files[2]], files[1])).toBe(true)
		expect(canDeleteOthers([files[1], readOnly], files[1])).toBe(false)
	})

	test('does not need the right to delete the photo kept', () => {
		expect(canDeleteOthers([files[1], readOnly], readOnly)).toBe(true)
	})
})
