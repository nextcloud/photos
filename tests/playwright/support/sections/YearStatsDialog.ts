/*!
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: MIT
 */

import type { Locator, Page } from '@playwright/test'

/** The dialog showing the numbers of a year as a card to download or share. */
export class YearStatsDialog {
	constructor(
		public readonly page: Page,
		public readonly year: number,
	) {}

	public dialog(): Locator {
		return this.page.getByRole('dialog', { name: `Your ${this.year} in numbers` })
	}

	/**
	 * The card, an image whose alternative text spells out the numbers it shows.
	 */
	public card(): Locator {
		return this.dialog().locator('img.year-stats__card')
	}

	/** The message shown when the year holds no photo nor video. */
	public emptyMessage(): Locator {
		return this.dialog().getByRole('note', { name: `No photos or videos from ${this.year} yet` })
	}

	public downloadButton(): Locator {
		return this.dialog().getByRole('button', { name: 'Download image' })
	}
}
