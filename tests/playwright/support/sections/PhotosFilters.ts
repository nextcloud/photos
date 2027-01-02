/*!
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: MIT
 */

import type { Locator, Page } from '@playwright/test'

import { expect } from '@playwright/test'

/** Escape a string for use inside a RegExp. */
function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * The filters of a photo listing: a combobox to add one and a row of chips
 * showing the ones that are set.
 *
 * The app navigation renders it as the search field of the timeline, the album
 * form as the filters of a smart album — hence the container the section is
 * scoped to and the name of the combobox.
 */
export class PhotosFilters {
	constructor(
		public readonly page: Page,
		/** The element the filters are rendered in. */
		private readonly container: Locator,
		/** Accessible name of the combobox. */
		private readonly inputName: string = 'Select filters',
	) {}

	/** The combobox offering the available filters. */
	public input(): Locator {
		return this.container.getByRole('combobox', { name: this.inputName })
	}

	/**
	 * An option of the open combobox.
	 *
	 * Looked up page wide: the list of an `NcSelect` is positioned absolutely and
	 * ends up outside of the element the combobox itself sits in. Only one combobox
	 * is open at a time, which is what makes that unambiguous.
	 *
	 * A name is matched whole: the search field also suggests searching the file
	 * names for the typed text, an option whose label contains that text.
	 *
	 * @param name - Label of the option
	 */
	public getOption(name: string | RegExp): Locator {
		return this.page.getByRole('option', { name, exact: true })
	}

	/**
	 * The chips of the filters that are set. They carry no accessible name of
	 * their own, so they are found by the attribute the app marks them with.
	 */
	public getChips(): Locator {
		return this.container.locator('[data-cy-photos-filters-option]')
	}

	/**
	 * The chip of one filter.
	 *
	 * @param text - Text the chip shows, e.g. a place name or a date range
	 */
	public getChip(text: string | RegExp): Locator {
		return this.getChips().filter({ hasText: text })
	}

	/** The dialog the "Custom" date range option opens. */
	public customDateRangeDialog(): Locator {
		return this.page.getByRole('dialog', { name: 'Select a custom date range' })
	}

	/**
	 * Pick an option of the combobox.
	 *
	 * The list only opens on focus and the options are fetched (the places are a
	 * listing of their own), so both the list and the option are waited for
	 * instead of assuming they are already there.
	 *
	 * The list of the filters combobox stays open after a pick, a click on the
	 * field would then close it.
	 *
	 * @param name - Label of the option to pick
	 * @param search - Text to type, which narrows the list down: the search field
	 * suggests the first few options of each kind only
	 */
	private async pickOption(name: string | RegExp, search = typeof name === 'string' ? name : ''): Promise<void> {
		if (await this.input().getAttribute('aria-expanded') !== 'true') {
			await this.input().click()
		}
		await this.input().fill(search)

		const option = this.getOption(name)
		await expect(option).toBeVisible()
		await option.click()
	}

	/**
	 * Search the file names for a term, through the suggestion that the search
	 * field puts first, so that Enter picks it.
	 *
	 * @param searchTerm - Term to look for in the file names
	 */
	public async searchFileNames(searchTerm: string): Promise<void> {
		if (await this.input().getAttribute('aria-expanded') !== 'true') {
			await this.input().click()
		}
		await this.input().fill(searchTerm)
		await expect(this.getOption(`Search file names for "${searchTerm}"`)).toBeVisible()
		await this.input().press('Enter')
		await expect(this.getNameChips().filter({ hasText: searchTerm })).toBeVisible()
	}

	/**
	 * A button of the search field listing all the options of a kind. The
	 * buttons are shown while the field has the focus or filters are set.
	 *
	 * @param name - Kind of the options
	 */
	public filterButton(name: 'Places' | 'Tags' | 'Dates'): Locator {
		return this.container.getByRole('button', { name, exact: true })
	}

	/**
	 * The list a filter button opens.
	 *
	 * @param name - Kind of the options
	 */
	public filterList(name: 'Places' | 'Tags' | 'Dates'): Locator {
		return this.container.getByRole('listbox', { name, exact: true })
	}

	/** The chips of the file name searches. */
	public getNameChips(): Locator {
		return this.container.locator('[data-cy-photos-filters-option="name"]')
	}

	/**
	 * Filter by a place.
	 *
	 * Options and chips are labeled "City, Country" (e.g. "Lauris, France").
	 * Passing the city name alone still matches.
	 *
	 * @param place - City name, as the app resolved it from the coordinates
	 */
	public async selectPlace(place: string): Promise<void> {
		// Options are labeled "City, Country"; match the city alone or with country.
		const label = new RegExp(`^${escapeRegExp(place)}(, |$)`)
		await this.pickOption(label, place)
		await expect(this.getChip(label)).toBeVisible()
	}

	/**
	 * Filter by a custom date range.
	 *
	 * The option does not apply a value of its own. The search field shows a
	 * "From" and a "To" field in place of the list of its Dates button. The
	 * filters combobox of the album form opens a date picker dialog instead,
	 * whose input takes the range as text and applies it as soon as it holds
	 * both ends of a valid range.
	 *
	 * @param range - The range as the dialog formats it, e.g. `2019-01-01 - 2019-12-31`
	 */
	public async selectDateRange(range: string): Promise<void> {
		await this.pickOption('Custom')

		const dialog = this.customDateRangeDialog()
		const from = this.container.getByLabel('From', { exact: true })
		await expect(dialog.or(from)).toBeVisible()

		if (await from.isVisible()) {
			const [start, end] = range.split(' - ')
			await from.fill(start!)
			await this.container.getByLabel('To', { exact: true }).fill(end!)
			await this.container.getByRole('button', { name: 'Apply' }).click()
			await expect(from).toHaveCount(0)
			return
		}

		// The dialog only traps the focus once it has faded in, and it gives the
		// input the focus when it does. Typing before that, the album form the
		// dialog may be opened from still holds the focus and takes the text.
		const input = dialog.getByRole('textbox')
		await expect(input).toBeFocused()
		await input.fill(range)

		await expect(dialog).toHaveCount(0)
	}

	/**
	 * Remove the first filter that is set.
	 *
	 * Every chip closes itself through an entry named "Close", which an `NcChip`
	 * renders inline as long as it is the only action it has.
	 */
	public async removeFirstFilter(): Promise<void> {
		const chips = this.getChips()
		const before = await chips.count()
		expect(before, 'a filter has to be set to be removed').toBeGreaterThan(0)

		await chips.first().getByRole('button', { name: 'Close' }).click()
		await expect(chips).toHaveCount(before - 1)
	}
}
