/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, test } from 'vitest'
import { trackPercent, yearLabels } from './yearLabels.ts'

const months = ['202602', '202601', '202512', '202506', '202412', '202401', '202312']

describe('yearLabels', () => {
	test('labels every year at its first month', () => {
		expect(yearLabels(months, 600, 20)).toStrictEqual([
			{ year: '2026', percent: 0 },
			{ year: '2025', percent: (2 / 6) * 100 },
			{ year: '2024', percent: (4 / 6) * 100 },
			{ year: '2023', percent: 100 },
		])
	})

	test('leaves out the labels that would overlap the one before', () => {
		// The years start 50px, 75px and 100px down a 100px track.
		const unevenMonths = ['202602', '202601', '202512', '202412', '202312']
		expect(yearLabels(unevenMonths, 100, 30).map(({ year }) => year)).toStrictEqual(['2026', '2025', '2023'])
	})

	test('keeps the oldest year, leaving out the one before it instead', () => {
		// The years start 40px, 80px and 120px down a 120px track: 2024 fits
		// after 2026, but the oldest year 2023 comes too close to it.
		expect(yearLabels(months, 120, 50).map(({ year }) => year)).toStrictEqual(['2026', '2023'])
	})

	test('labels only both ends until the track is measured', () => {
		expect(yearLabels(months, 0, 20).map(({ year }) => year)).toStrictEqual(['2026', '2023'])
	})

	test('handles a single month', () => {
		expect(yearLabels(['202602'], 600, 20)).toStrictEqual([{ year: '2026', percent: 0 }])
	})
})

describe('trackPercent', () => {
	test('spreads the items from one end of the track to the other', () => {
		expect([0, 1, 2, 3, 4].map((index) => trackPercent(index, 5))).toStrictEqual([0, 25, 50, 75, 100])
	})

	test('puts a missing item or a lone one at the start', () => {
		expect(trackPercent(-1, 5)).toBe(0)
		expect(trackPercent(0, 1)).toBe(0)
	})
})
