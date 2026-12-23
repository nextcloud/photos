/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { TiledSection } from '../services/TiledLayout.ts'
import type { GridNavigation } from './useGridNavigation.ts'

import { mount } from '@vue/test-utils'
import { describe, expect, test, vi } from 'vitest'
import { computed, defineComponent, h, nextTick, ref } from 'vue'
import { gridItemRowBox, gridNavigationKey, isGridNavigationKey, nextGridItemId, useGridNavigationItem } from './useGridNavigation.ts'

/**
 * @param id - Id of the item
 * @param width - Width of the item
 */
function item(id: string, width = 100) {
	return { id, width, height: 100, ratio: width / 100 }
}

/**
 * Two sections: one with a row of three items above a row of two wider ones,
 * then one with a single item.
 *
 *   1 2 3
 *   4   5
 *   ----
 *   6
 */
function sections(): TiledSection[] {
	return [
		{
			id: 'january',
			key: 'january',
			height: 200,
			items: [],
			rows: [
				{ key: 'january-0', sectionKey: 'january', height: 100, items: [item('1'), item('2'), item('3')] },
				{ key: 'january-1', sectionKey: 'january', height: 100, items: [item('4', 150), item('5', 150)] },
			],
		},
		{
			id: 'february',
			key: 'february',
			height: 80,
			items: [],
			rows: [
				{ key: 'february-0', sectionKey: 'february', height: 80, items: [item('6')] },
			],
		},
	]
}

describe('isGridNavigationKey', () => {
	test('accepts the arrow keys only', () => {
		expect(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].every(isGridNavigationKey)).toBe(true)
		expect(isGridNavigationKey('Enter')).toBe(false)
		expect(isGridNavigationKey('Home')).toBe(false)
	})
})

describe('nextGridItemId', () => {
	test('left and right follow the reading order across rows and sections', () => {
		expect(nextGridItemId(sections(), '2', 'ArrowRight')).toBe('3')
		expect(nextGridItemId(sections(), '3', 'ArrowRight')).toBe('4')
		expect(nextGridItemId(sections(), '5', 'ArrowRight')).toBe('6')
		expect(nextGridItemId(sections(), '4', 'ArrowLeft')).toBe('3')
	})

	test('left and right are swapped in right to left layouts', () => {
		expect(nextGridItemId(sections(), '2', 'ArrowLeft', true)).toBe('3')
		expect(nextGridItemId(sections(), '2', 'ArrowRight', true)).toBe('1')
	})

	test('up and down go to the item under the middle of the current one', () => {
		// The middle of 2 is at 150, the end of 4.
		expect(nextGridItemId(sections(), '2', 'ArrowDown')).toBe('5')
		expect(nextGridItemId(sections(), '1', 'ArrowDown')).toBe('4')
		// The middle of 5 is at 225, within 3.
		expect(nextGridItemId(sections(), '5', 'ArrowUp')).toBe('3')
	})

	test('up and down cross sections, ending on the last item of a shorter row', () => {
		expect(nextGridItemId(sections(), '5', 'ArrowDown')).toBe('6')
		expect(nextGridItemId(sections(), '6', 'ArrowUp')).toBe('4')
	})

	test('there is no item past the edges of the grid', () => {
		expect(nextGridItemId(sections(), '1', 'ArrowLeft')).toBeNull()
		expect(nextGridItemId(sections(), '1', 'ArrowUp')).toBeNull()
		expect(nextGridItemId(sections(), '6', 'ArrowRight')).toBeNull()
		expect(nextGridItemId(sections(), '6', 'ArrowDown')).toBeNull()
	})

	test('an unknown item has no neighbour', () => {
		expect(nextGridItemId(sections(), 'unknown', 'ArrowRight')).toBeNull()
	})
})

describe('gridItemRowBox', () => {
	test('counts the section headers and the rows above', () => {
		expect(gridItemRowBox(sections(), 50, '2')).toEqual({ top: 50, height: 100 })
		expect(gridItemRowBox(sections(), 50, '5')).toEqual({ top: 150, height: 100 })
		expect(gridItemRowBox(sections(), 50, '6')).toEqual({ top: 300, height: 80 })
	})

	test('is null for an unknown item', () => {
		expect(gridItemRowBox(sections(), 50, 'unknown')).toBeNull()
	})
})

describe('useGridNavigationItem', () => {
	const Item = defineComponent({
		props: { id: { type: String, required: true } },
		setup(props) {
			const { attributes } = useGridNavigationItem(() => props.id, { select: () => {} })
			return () => h('a', attributes.value)
		},
	})

	test('leaves an element outside of a grid as it is', () => {
		const wrapper = mount(Item, { props: { id: '1' } })

		expect(wrapper.attributes('tabindex')).toBeUndefined()
		expect(wrapper.attributes('data-grid-item-id')).toBeUndefined()
	})

	test('holds the tab stop of the grid only when it is the tabbable item, and becomes it once focused', async () => {
		const activeItemId = ref<string | null>('1')
		const unregister = vi.fn()
		const grid: GridNavigation = {
			tabbableItemId: computed(() => activeItemId.value),
			setActiveItem: vi.fn((id: string) => {
				activeItemId.value = id
			}),
			registerItem: vi.fn(() => unregister),
		}
		const wrapper = mount(Item, { props: { id: '2' }, global: { provide: { [gridNavigationKey as symbol]: grid } } })

		expect(wrapper.attributes('data-grid-item-id')).toBe('2')
		expect(wrapper.attributes('tabindex')).toBe('-1')
		expect(grid.registerItem).toHaveBeenCalledWith('2', expect.any(Object))

		await wrapper.trigger('focus')

		expect(grid.setActiveItem).toHaveBeenCalledWith('2')
		expect(wrapper.attributes('tabindex')).toBe('0')

		await wrapper.setProps({ id: '3' })
		await nextTick()

		expect(unregister).toHaveBeenCalled()
		expect(grid.registerItem).toHaveBeenLastCalledWith('3', expect.any(Object))
	})
})
