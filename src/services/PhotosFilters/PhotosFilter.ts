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
}

export type PhotosFilter<T> = {
	id: string
	icon: string
	/** Heading of its options in the filters input, needed by every filter providing options. */
	label?: string
	/** Component rendering a selected value, filters without one are not displayed. */
	renderOptionComponent?: Component
	getQuery(value: T[]): string | Promise<string>
	getOptions(): Promise<FilterOption<T>[]>
	/** Whether the options change while the app is open, they are then loaded again each time the filters are opened. */
	optionsChange?: boolean
	/** Forget what the query was built from, once it is unused or the tags of a file changed. */
	clearCache?(): void
}
