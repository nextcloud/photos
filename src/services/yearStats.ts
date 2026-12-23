/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { PhotoFile } from '../store/files.ts'

import { useFilesStore } from '../store/files.ts'
import { toDayKey, toMonthKey } from '../utils/dateUtils.ts'
import { getPhotos } from './PhotoSearch.ts'
import { dateRangeFilter } from './PhotosFilters/dateRangeFilter.ts'

export type YearStats = {
	year: number
	photoCount: number
	videoCount: number
	/** Number of distinct days on which at least one photo or video was taken. */
	dayCount: number
	/** Number of distinct places. */
	placeCount: number
	/** `null` when the year has no photo. */
	busiestMonth: { month: string, count: number } | null
	/** `null` when the year has no photo. */
	busiestDay: { date: Date, count: number } | null
	/** Places with the most photos, most frequent first. */
	topPlaces: { name: string, count: number }[]
}

/** Number of files fetched per request. */
const PAGE_SIZE = 500

/** Number of places listed in the top places. */
const TOP_PLACES_COUNT = 3

/**
 * Fetch every photo and video taken during the given year, page by page.
 *
 * @param year - Year to fetch the files of
 * @param signal - Aborts the fetch
 * @param onProgress - Called with the number of files fetched so far after each page
 */
export async function fetchYearFiles(year: number, signal: AbortSignal, onProgress?: (count: number) => void): Promise<PhotoFile[]> {
	const filesStore = useFilesStore()
	// The range excludes its start, so it starts a second early to keep the
	// photos taken at midnight on New Year's Day.
	const extraFilters = await dateRangeFilter.getQuery([{
		start: new Date(year, 0, 1).getTime() - 1000,
		end: new Date(year, 11, 31).getTime(),
	}])

	const files: PhotoFile[] = []

	for (let firstResult = 0; ; firstResult += PAGE_SIZE) {
		const page = await getPhotos({ firstResult, nbResults: PAGE_SIZE, extraFilters, signal })

		files.push(...page.filter((file) => !file.attributes.hidden && !filesStore.isNomediaPath(file.path)) as PhotoFile[])
		onProgress?.(files.length)

		if (page.length < PAGE_SIZE) {
			return files
		}
	}
}

/**
 * Compute the statistics of a year out of the files taken during it. Files
 * taken during other years are ignored.
 *
 * @param files - Photos and videos to compute the statistics of
 * @param year - Year to compute the statistics of
 */
export function computeYearStats(files: PhotoFile[], year: number): YearStats {
	const months = new Map<string, number>()
	const days = new Map<string, number>()
	const places = new Map<string, number>()
	let photoCount = 0
	let videoCount = 0

	for (const file of files) {
		const date = new Date(file.attributes['metadata-photos-original_date_time'] * 1000)
		if (date.getFullYear() !== year) {
			continue
		}

		if (file.mime?.startsWith('video/')) {
			videoCount++
		} else {
			photoCount++
		}

		increment(months, toMonthKey(date))
		increment(days, toDayKey(date))

		const place = String(file.attributes['metadata-photos-place'] ?? '').trim()
		if (place !== '') {
			increment(places, place)
		}
	}

	const busiestMonth = findMostFrequent(months)
	const busiestDay = findMostFrequent(days)

	return {
		year,
		photoCount,
		videoCount,
		dayCount: days.size,
		placeCount: places.size,
		busiestMonth: busiestMonth && { month: busiestMonth[0], count: busiestMonth[1] },
		busiestDay: busiestDay && {
			date: new Date(year, Number(busiestDay[0].slice(0, 2)) - 1, Number(busiestDay[0].slice(2))),
			count: busiestDay[1],
		},
		topPlaces: [...places.entries()]
			.sort(([name1, count1], [name2, count2]) => count2 - count1 || name1.localeCompare(name2))
			.slice(0, TOP_PLACES_COUNT)
			.map(([name, count]) => ({ name, count })),
	}
}

/**
 * @param counts - Counts to increment the entry of
 * @param key - Key of the entry to increment
 */
function increment(counts: Map<string, number>, key: string): void {
	counts.set(key, (counts.get(key) ?? 0) + 1)
}

/**
 * @param counts - Counts to search
 * @return The entry with the highest count, the earliest key on a tie, `null` when there is none
 */
function findMostFrequent(counts: Map<string, number>): [string, number] | null {
	let mostFrequent: [string, number] | null = null

	for (const entry of counts.entries()) {
		if (mostFrequent === null || entry[1] > mostFrequent[1] || (entry[1] === mostFrequent[1] && entry[0] < mostFrequent[0])) {
			mostFrequent = entry
		}
	}

	return mostFrequent
}
