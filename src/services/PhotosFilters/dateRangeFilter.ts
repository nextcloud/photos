/*!
 * SPDX-FileCopyrightText: 2025 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { FilterOption, PhotosFilter } from './PhotosFilter.ts'

import calendarMonthSvg from '@mdi/svg/svg/calendar-month.svg?raw'
import { getCanonicalLocale, t } from '@nextcloud/l10n'
import { spawnDialog } from '@nextcloud/vue/functions/dialog'
import { markRaw } from 'vue'
import CustomDateRangePickerDialog from '../../components/PhotosFilters/CustomDateRangePickerDialog.vue'
import DateRangeEditor from '../../components/PhotosFilters/DateRangeEditor.vue'
import DateRangeOption from '../../components/PhotosFilters/DateRangeOption.vue'

export type DateRangeValueType = { start: number, end: number }

export const dateRangeFilterId = 'date-range'

/**
 * @param label - Label of the option
 * @param start - First day of the range
 * @param end - Last day of the range, the whole day is included
 */
function toDateRangeOption(label: string, start: Date, end: Date): FilterOption<DateRangeValueType> {
	return {
		filterId: dateRangeFilterId,
		label,
		value: { start: start.getTime(), end: end.getTime() },
	}
}

/**
 * Ranges for a typed year ("2023"), month ("march") or both ("march 2023").
 * A month without year is the latest one that is not in the future.
 *
 * @param query - Text typed in the search field
 */
function getTypedDateRanges(query: string): FilterOption<DateRangeValueType>[] {
	const words = query.trim().toLocaleLowerCase().split(/\s+/).filter((word) => word !== '')
	// From year 1000 on: `Date` takes a year below 100 as one of the 1900s.
	const yearWords = words.filter((word) => /^[1-9]\d{3}$/.test(word))
	const monthWords = words.filter((word) => !/^[1-9]\d{3}$/.test(word))
	if (yearWords.length > 1 || monthWords.length > 1) {
		return []
	}

	const year = yearWords.length === 1 ? Number(yearWords[0]) : undefined
	const [monthWord] = monthWords
	if (monthWord === undefined) {
		return year === undefined ? [] : [toDateRangeOption(String(year), new Date(year, 0, 1), new Date(year, 11, 31))]
	}

	// A shorter prefix matches too many months to be useful.
	if (monthWord.length < 3) {
		return []
	}

	const locale = getCanonicalLocale()
	const monthName = new Intl.DateTimeFormat(locale, { month: 'long' })
	const monthAndYear = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' })
	const now = new Date()

	return Array.from({ length: 12 }, (_, month) => month)
		.filter((month) => monthName.format(new Date(2000, month, 1)).toLocaleLowerCase().startsWith(monthWord))
		.map((month) => {
			const monthYear = year ?? (month <= now.getMonth() ? now.getFullYear() : now.getFullYear() - 1)
			const start = new Date(monthYear, month, 1)
			return toDateRangeOption(monthAndYear.format(start), start, new Date(monthYear, month + 1, 0))
		})
}

export const dateRangeFilter: PhotosFilter<DateRangeValueType> = {
	id: dateRangeFilterId,
	icon: calendarMonthSvg,
	groupLabel: t('photos', 'Dates'),
	renderOptionComponent: DateRangeOption,
	async getOptions() {
		const now = new Date()

		return [
			{
				filterId: dateRangeFilterId,
				label: t('photos', 'Last week'),
				value: {
					start: new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() - 7).getTime(),
					end: new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() - 1).getTime(),
				},
			},
			{
				filterId: dateRangeFilterId,
				label: t('photos', 'Last month'),
				value: {
					start: new Date(now.getFullYear(), now.getMonth() - 1, 1).getTime(),
					end: new Date(now.getFullYear(), now.getMonth(), 0).getTime(),
				},
			},
			{
				filterId: dateRangeFilterId,
				label: t('photos', 'Custom'),
				value: undefined,
				async getValue() {
					return await spawnDialog(CustomDateRangePickerDialog)
				},
				// The options are kept in reactive state, a component must not be made reactive.
				editor: markRaw(DateRangeEditor),
			},
		]
	},
	getSuggestions: getTypedDateRanges,
	getQuery(dateRangeOptions: DateRangeValueType[]): string {
		// Add one day to the end date to include the whole day.
		const dav = dateRangeOptions.map((option) => `
			<d:and>
				<d:gt>
					<d:prop><nc:metadata-photos-original_date_time/></d:prop>
					<d:literal>${option.start / 1000}</d:literal>
				</d:gt>
				<d:lt>
					<d:prop><nc:metadata-photos-original_date_time/></d:prop>
					<d:literal>${option.end / 1000 + 24 * 60 * 60}</d:literal>
				</d:lt>
			</d:and>`)

		return `<d:or>${dav.join('')}</d:or>`
	},
}
