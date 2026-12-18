/*!
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { readFile } from 'node:fs/promises'
import { expect, test } from '../support/fixtures/photos-app.ts'

/**
 * The year the numbers are about: the current one, as the app always sums up
 * the year it is opened in. The fixtures every account is seeded with are from
 * 2019 and 2020, so none of them counts.
 */
const YEAR = new Date().getFullYear()

/**
 * Three photos on the 14th of March and one on the 2nd of June. They are dated
 * at noon and after, so that the days they count as taken on do not depend on
 * the timezone the browser happens to run in.
 */
const TAKEN_AT = [
	new Date(Date.UTC(YEAR, 2, 14, 12)),
	new Date(Date.UTC(YEAR, 2, 14, 13)),
	new Date(Date.UTC(YEAR, 2, 14, 14)),
	new Date(Date.UTC(YEAR, 5, 2, 12)),
]

/** The first bytes of every PNG file. */
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A])

test.describe('The numbers of a year', () => {
	test.beforeEach(async ({ seedPhotos, photosApp }) => {
		await seedPhotos('numbers', TAKEN_AT)
		await photosApp.memories.open()
	})

	test('sums up the photos of the current year on a card', async ({ photosApp }) => {
		const yearStats = await photosApp.memories.openYearStats(YEAR)

		// The card is an image, its alternative text is what it shows.
		await expect(yearStats.card()).toBeVisible()
		await expect(yearStats.card()).toHaveAttribute('alt', new RegExp(`^${TAKEN_AT.length} photos\\. 0 videos\\. 2 days with photos\\. `))
		await expect(yearStats.card()).toHaveAttribute('alt', /Busiest month: March\. Busiest day: (March 14|14 March)/)
	})

	test('downloads the card as an image', async ({ page, photosApp }) => {
		const yearStats = await photosApp.memories.openYearStats(YEAR)

		const [download] = await Promise.all([
			page.waitForEvent('download'),
			yearStats.downloadButton().click(),
		])

		expect(download.suggestedFilename()).toBe(`photos-${YEAR}-in-numbers.png`)
		const content = await readFile(await download.path())
		expect(content.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)).toBe(true)
	})

	test('closes again', async ({ page, photosApp }) => {
		const yearStats = await photosApp.memories.openYearStats(YEAR)
		await expect(yearStats.card()).toBeVisible()

		await page.keyboard.press('Escape')

		await expect(yearStats.dialog()).toBeHidden()
		await expect(photosApp.memories.yearStatsButton(YEAR)).toBeVisible()
	})
})

test.describe('The numbers of a year without photos', () => {
	test.beforeEach(async ({ photosApp }) => {
		await photosApp.memories.open()
	})

	test('says there is nothing to sum up yet', async ({ photosApp }) => {
		const yearStats = await photosApp.memories.openYearStats(YEAR)

		await expect(yearStats.emptyMessage()).toBeVisible()
		await expect(yearStats.card()).toHaveCount(0)
		await expect(yearStats.downloadButton()).toHaveCount(0)
	})
})
