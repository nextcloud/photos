/*!
 * SPDX-FileCopyrightText: 2025 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Component } from 'vue'

export type FilterOption<T> = {
	filterId: string
	label: string
	value?: T
	imgSrc?: string
	getValue?: () => Promise<T | undefined>
	/** Edits the value in place of `getValue` where there is room for it: emits `submit` with the value. */
	editor?: Component
}

export type PhotosFilter<T> = {
	id: string
	icon: string
	/** Heading of the options of the filter in the search suggestions. */
	groupLabel: string
	/** Component rendering a selected value, filters without one are not displayed. */
	renderOptionComponent?: Component
	getQuery(value: T[]): string | Promise<string>
	getOptions(): Promise<FilterOption<T>[]>
	/** Options built from the typed text, offered in addition to the matching ones of `getOptions`. */
	getSuggestions?(query: string): FilterOption<T>[]
	/** Whether the options change while the app is open, they are then loaded again each time the filters are opened. */
	optionsChange?: boolean
	/** Forget what the query was built from, once it is unused or the tags of a file changed. */
	clearCache?(): void
}
