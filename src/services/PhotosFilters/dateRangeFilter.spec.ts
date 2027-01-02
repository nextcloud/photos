/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type * as L10n from '@nextcloud/l10n'

import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { dateRangeFilter } from './dateRangeFilter.ts'

vi.mock('@nextcloud/l10n', async (importOriginal) => ({
	...await importOriginal<typeof L10n>(),
	getCanonicalLocale: () => 'en-US',
}))
vi.mock('@nextcloud/vue/functions/dialog', () => ({ spawnDialog: vi.fn() }))
vi.mock('../../components/PhotosFilters/CustomDateRangePickerDialog.vue', () => ({ default: {} }))
vi.mock('../../components/PhotosFilters/DateRangeOption.vue', () => ({ default: {} }))
vi.mock('../../components/PhotosFilters/DateRangeEditor.vue', () => ({ default: {} }))

/**
 * @param query - Text typed in the search field
 */
function suggest(query: string) {
	return (dateRangeFilter.getSuggestions?.(query) ?? []).map(({ label, value }) => ({
		label,
		start: new Date(value!.start).toDateString(),
		end: new Date(value!.end).toDateString(),
	}))
}

describe('dateRangeFilter.getSuggestions', () => {
	beforeEach(() => {
		vi.useFakeTimers()
		vi.setSystemTime(new Date(2026, 4, 15))
	})

	afterEach(() => {
		vi.useRealTimers()
	})

	test('suggests a typed year', () => {
		expect(suggest(' 2023 ')).toEqual([
			{ label: '2023', start: new Date(2023, 0, 1).toDateString(), end: new Date(2023, 11, 31).toDateString() },
		])
	})

	test('suggests a typed month of a typed year, in either order', () => {
		const march2023 = [{ label: 'March 2023', start: new Date(2023, 2, 1).toDateString(), end: new Date(2023, 2, 31).toDateString() }]

		expect(suggest('march 2023')).toEqual(march2023)
		expect(suggest('2023 MAR')).toEqual(march2023)
	})

	test('suggests the latest month that is not in the future', () => {
		expect(suggest('may').map(({ label }) => label)).toEqual(['May 2026'])
		expect(suggest('june').map(({ label }) => label)).toEqual(['June 2025'])
	})

	test('suggests every month starting with the typed text', () => {
		expect(suggest('jun').map(({ label }) => label)).toEqual(['June 2025'])
		expect(suggest('ma').map(({ label }) => label)).toEqual([])
		expect(suggest('febr 2024').map(({ end }) => end)).toEqual([new Date(2024, 1, 29).toDateString()])
	})

	test('suggests nothing for other text', () => {
		expect(suggest('')).toEqual([])
		expect(suggest('holidays')).toEqual([])
		expect(suggest('2023 2024')).toEqual([])
		expect(suggest('march april')).toEqual([])
		expect(suggest('20231')).toEqual([])
		expect(suggest('0099')).toEqual([])
	})
})
