/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { ComputedRef, InjectionKey, MaybeRefOrGetter } from 'vue'
import type { TiledSection } from '../services/TiledLayout.ts'

import { computed, inject, toValue, watchEffect } from 'vue'

export type GridNavigationKey = 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown'

export type GridItemHandlers = {
	// Selects the item, with `range` along with every item from the last selected one, as a shift-click does.
	select: (range: boolean) => void
}

export type GridNavigation = {
	// The one item of the grid reachable with Tab, the others are reached with the arrow keys.
	tabbableItemId: ComputedRef<string | null>
	setActiveItem: (id: string) => void
	// Returns the function unregistering the item.
	registerItem: (id: string, handlers: GridItemHandlers) => () => void
}

export const gridNavigationKey: InjectionKey<GridNavigation> = Symbol('gridNavigation')

// Attribute carrying the layout id of an item, by which the grid finds the element to focus.
export const GRID_ITEM_ATTRIBUTE = 'data-grid-item-id'

/**
 * @param key - The `key` of a keyboard event
 */
export function isGridNavigationKey(key: string): key is GridNavigationKey {
	return key === 'ArrowLeft' || key === 'ArrowRight' || key === 'ArrowUp' || key === 'ArrowDown'
}

/**
 * The item to move to from another one when an arrow key is pressed.
 * Left and right follow the reading order across rows and sections, up and
 * down go to the item of the adjacent row lying under the middle of the
 * current one.
 *
 * @param sections - The laid out sections of the grid
 * @param id - The id of the current item
 * @param key - The arrow key pressed
 * @param rtl - Whether the rows run from right to left, which swaps left and right
 * @return The id of the item, or null when there is none in that direction
 */
export function nextGridItemId(sections: TiledSection[], id: string, key: GridNavigationKey, rtl = false): string | null {
	const rows = sections.flatMap((section) => section.rows).filter((row) => row.items.length > 0)
	const rowIndex = rows.findIndex((row) => row.items.some((item) => item.id === id))
	if (rowIndex === -1) {
		return null
	}

	const row = rows[rowIndex].items
	const index = row.findIndex((item) => item.id === id)

	if (key === 'ArrowLeft' || key === 'ArrowRight') {
		const items = rows.flatMap((tiledRow) => tiledRow.items)
		const step = (key === 'ArrowRight') !== rtl ? 1 : -1
		return items[items.findIndex((item) => item.id === id) + step]?.id ?? null
	}

	const targetRow = rows[rowIndex + (key === 'ArrowDown' ? 1 : -1)]?.items
	if (targetRow === undefined) {
		return null
	}

	const center = row.slice(0, index).reduce((start, item) => start + item.width, 0) + row[index].width / 2
	let end = 0
	for (const item of targetRow) {
		end += item.width
		if (center < end) {
			return item.id
		}
	}

	return targetRow[targetRow.length - 1].id
}

/**
 * The vertical position of the row holding an item.
 *
 * @param sections - The laid out sections of the grid
 * @param headerHeight - Height of the header above each section
 * @param id - The id of the item
 * @return The distance from the top of the grid to the row and its height, or null when no row holds the item
 */
export function gridItemRowBox(sections: TiledSection[], headerHeight: number, id: string): { top: number, height: number } | null {
	let top = 0
	for (const section of sections) {
		top += headerHeight
		for (const row of section.rows) {
			if (row.items.some((item) => item.id === id)) {
				return { top, height: row.height }
			}
			top += row.height
		}
	}

	return null
}

/**
 * Makes an element an item of the grid it is rendered in: it holds the tab
 * stop of the grid once focused, and the grid moves the focus from it with the
 * arrow keys. Outside of a grid, the element is left as it is.
 *
 * @param id - The id of the item in the layout of the grid
 * @param handlers - What the item does on the keys the grid handles for it
 * @return The attributes and listeners to bind on the focusable element of the item
 */
export function useGridNavigationItem(id: MaybeRefOrGetter<string>, handlers?: GridItemHandlers) {
	const grid = inject(gridNavigationKey, null)

	if (grid !== null && handlers !== undefined) {
		watchEffect((onCleanup) => onCleanup(grid.registerItem(toValue(id), handlers)))
	}

	const tabindex = computed<number | undefined>(() => {
		if (grid === null) {
			return undefined
		}
		return grid.tabbableItemId.value === toValue(id) ? 0 : -1
	})

	const attributes = computed(() => {
		if (grid === null) {
			return {}
		}

		return {
			[GRID_ITEM_ATTRIBUTE]: toValue(id),
			tabindex: tabindex.value,
			onFocus: () => grid.setActiveItem(toValue(id)),
		}
	})

	return { attributes, tabindex }
}
