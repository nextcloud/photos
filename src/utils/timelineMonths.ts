/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { TimelineDay } from '../services/TimelineDays.ts'

import { fromMonthKey } from './dateUtils.ts'

/**
 * Sum the counts of a days summary per `YYYYMM` month key.
 *
 * @param days - File count per `YYYY-MM-DD` day
 */
export function monthCountsFromDays(days: TimelineDay[]): Record<string, number> {
	const counts: Record<string, number> = {}
	for (const { day, count } of days) {
		const month = day.slice(0, 4) + day.slice(5, 7)
		counts[month] = (counts[month] ?? 0) + count
	}
	return counts
}

/**
 * Merge month counts, keeping the highest count of each month. The days
 * summary misses shared files while the loaded files miss the ones not
 * fetched yet, so the highest of both is the closest to the real count.
 *
 * @param countsList - File count per month key, one record per source
 */
export function mergeMonthCounts(...countsList: Record<string, number>[]): Record<string, number> {
	const merged: Record<string, number> = {}
	for (const counts of countsList) {
		for (const [month, count] of Object.entries(counts)) {
			merged[month] = Math.max(merged[month] ?? 0, count)
		}
	}
	return merged
}

/**
 * Unix timestamp, in seconds, of the first moment after a month, in local
 * time like the month keys.
 *
 * @param month - `YYYYMM` month key
 */
export function endOfMonth(month: string): number {
	const start = fromMonthKey(month)
	return new Date(start.getFullYear(), start.getMonth() + 1).getTime() / 1000
}

/**
 * The loaded month to show for a requested one: the month itself, else the
 * closest older one, else the oldest loaded month. A month of the summary can
 * have no loaded files, like when they are outside the search results.
 *
 * @param month - Requested `YYYYMM` month key
 * @param loadedMonths - Month keys with loaded files, newest first
 */
export function closestLoadedMonth(month: string, loadedMonths: string[]): string {
	return loadedMonths.find((loadedMonth) => loadedMonth <= month)
		?? loadedMonths.at(-1)
		?? ''
}
