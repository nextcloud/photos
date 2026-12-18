/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { PhotoFile } from '../store/files.ts'

import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { useFilesStore } from '../store/files.ts'
import { getPhotos } from './PhotoSearch.ts'
import { computeYearStats, fetchYearFiles } from './yearStats.ts'

vi.mock('./PhotoSearch.ts', () => ({ getPhotos: vi.fn() }))
vi.mock('@nextcloud/dialogs', () => ({ showError: vi.fn() }))
vi.mock('@nextcloud/vue/functions/dialog', () => ({ spawnDialog: vi.fn() }))
vi.mock('../components/PhotosFilters/CustomDateRangePickerDialog.vue', () => ({ default: {} }))
vi.mock('../components/PhotosFilters/DateRangeOption.vue', () => ({ default: {} }))

/**
 * @param fileid - Id of the file
 * @param takenAt - Capture date of the file
 * @param attributes - Other attributes of the file
 * @param mime - Mime type of the file
 */
function file(fileid: number, takenAt: Date, attributes: Record<string, unknown> = {}, mime: string = 'image/jpeg'): PhotoFile {
	return {
		fileid,
		mime,
		path: `/Photos/${fileid}.jpg`,
		attributes: { 'metadata-photos-original_date_time': takenAt.getTime() / 1000, ...attributes },
	} as unknown as PhotoFile
}

describe('computeYearStats', () => {
	test('returns empty statistics without files', () => {
		expect(computeYearStats([], 2026)).toEqual({
			year: 2026,
			photoCount: 0,
			videoCount: 0,
			dayCount: 0,
			placeCount: 0,
			busiestMonth: null,
			busiestDay: null,
			topPlaces: [],
		})
	})

	test('counts photos, videos and the days they were taken on', () => {
		const stats = computeYearStats([
			file(1, new Date(2026, 2, 4, 9)),
			file(2, new Date(2026, 2, 4, 18)),
			file(3, new Date(2026, 6, 1), {}, 'video/mp4'),
		], 2026)

		expect(stats.photoCount).toBe(2)
		expect(stats.videoCount).toBe(1)
		expect(stats.dayCount).toBe(2)
	})

	test('ignores the files taken during other years', () => {
		const stats = computeYearStats([
			file(1, new Date(2025, 11, 31, 23)),
			file(2, new Date(2026, 0, 1, 0)),
			file(3, new Date(2027, 0, 1, 0)),
		], 2026)

		expect(stats.photoCount).toBe(1)
	})

	test('finds the busiest month and day', () => {
		const stats = computeYearStats([
			file(1, new Date(2026, 7, 14, 9)),
			file(2, new Date(2026, 7, 14, 10)),
			file(3, new Date(2026, 7, 20)),
			file(4, new Date(2026, 1, 3, 9)),
			file(5, new Date(2026, 1, 3, 10)),
		], 2026)

		expect(stats.busiestMonth).toEqual({ month: '202608', count: 3 })
		expect(stats.busiestDay).toEqual({ date: new Date(2026, 1, 3), count: 2 })
	})

	test('keeps the earliest month and day when they are as busy as later ones', () => {
		const stats = computeYearStats([
			file(1, new Date(2026, 9, 2)),
			file(2, new Date(2026, 3, 7)),
		], 2026)

		expect(stats.busiestMonth).toEqual({ month: '202604', count: 1 })
		expect(stats.busiestDay).toEqual({ date: new Date(2026, 3, 7), count: 1 })
	})

	test('ranks the places by number of files, keeping the first three', () => {
		const date = new Date(2026, 4, 1)
		const stats = computeYearStats([
			file(1, date, { 'metadata-photos-place': 'Paris' }),
			file(2, date, { 'metadata-photos-place': 'Berlin' }),
			file(3, date, { 'metadata-photos-place': 'Berlin' }),
			file(4, date, { 'metadata-photos-place': ' Rome ' }),
			file(5, date, { 'metadata-photos-place': 'Athens' }),
			file(6, date, { 'metadata-photos-place': '' }),
			file(7, date),
		], 2026)

		expect(stats.placeCount).toBe(4)
		expect(stats.topPlaces).toEqual([
			{ name: 'Berlin', count: 2 },
			{ name: 'Athens', count: 1 },
			{ name: 'Paris', count: 1 },
		])
	})
})

describe('fetchYearFiles', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
		vi.mocked(getPhotos).mockReset()
	})

	test('fetches the year page by page until a page is not full', async () => {
		const date = new Date(2026, 4, 1)
		const fullPage = Array.from({ length: 500 }, (_, index) => file(index, date))
		vi.mocked(getPhotos)
			.mockResolvedValueOnce(fullPage)
			.mockResolvedValueOnce([file(500, date)])
		const onProgress = vi.fn()

		const files = await fetchYearFiles(2026, new AbortController().signal, onProgress)

		expect(files).toHaveLength(501)
		expect(vi.mocked(getPhotos).mock.calls.map(([options]) => options?.firstResult)).toEqual([0, 500])
		// The range excludes its start, which has to be before midnight on New Year's Day.
		expect(vi.mocked(getPhotos).mock.calls[0][0]?.extraFilters).toContain(`<d:literal>${new Date(2026, 0, 1).getTime() / 1000 - 1}</d:literal>`)
		expect(onProgress.mock.calls).toEqual([[500], [501]])
	})

	test('leaves out hidden files and files under a .nomedia path', async () => {
		useFilesStore().setNomediaPaths(['/Photos/Private'])
		const date = new Date(2026, 4, 1)
		vi.mocked(getPhotos).mockResolvedValueOnce([
			file(1, date),
			file(2, date, { hidden: true }),
			{ ...file(3, date), path: '/Photos/Private/3.jpg' } as PhotoFile,
		])

		const files = await fetchYearFiles(2026, new AbortController().signal)

		expect(files.map(({ fileid }) => fileid)).toEqual([1])
	})
})
