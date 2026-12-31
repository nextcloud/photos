/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { TiledSection } from '../services/TiledLayout.ts'
import type { VisibleSection } from './VirtualScrolling.vue'

import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import VirtualScrolling from './VirtualScrolling.vue'
import { useGridNavigationItem } from '../composables/useGridNavigation.ts'

vi.mock('../services/logger.ts', () => ({ logger: { debug: vi.fn() } }))

const select = vi.fn()

const Tile = defineComponent({
	props: { id: { type: String, required: true } },
	setup(props) {
		const { attributes } = useGridNavigationItem(() => props.id, { select: (range: boolean) => select(props.id, range) })
		return () => h('a', { href: '#', class: 'tile', ...attributes.value })
	},
})

/**
 * One section of two rows of two items.
 *
 *   1 2
 *   3 4
 */
function sections(): TiledSection[] {
	const items = (ids: string[]) => ids.map((id) => ({ id, width: 100, height: 100, ratio: 1 }))
	return [{
		id: 'january',
		key: 'january',
		height: 200,
		items: [],
		rows: [
			{ key: 'january-0', sectionKey: 'january', height: 100, items: items(['1', '2']) },
			{ key: 'january-1', sectionKey: 'january', height: 100, items: items(['3', '4']) },
		],
	}]
}

let wrapper: ReturnType<typeof mount> | undefined

/**
 * Mounts the grid and waits for it to render the rows in view.
 */
async function mountGrid(): Promise<void> {
	wrapper = mount(VirtualScrolling, {
		attachTo: document.body,
		props: { sections: sections(), useWindow: true, headerHeight: 0 },
		slots: {
			default: ({ visibleSections }: { visibleSections: VisibleSection[] }) => visibleSections
				.flatMap((section) => section.rows)
				.flatMap((row) => row.items)
				.map((item) => h(Tile, { key: item.id, id: item.id })),
		},
	})
	await flushPromises()
}

/**
 * @param id - Id of the item
 */
function tile(id: string): HTMLElement {
	return wrapper!.get(`[data-grid-item-id="${id}"]`).element as HTMLElement
}

/**
 * @param id - Id of the focused item
 * @param key - The key pressed
 * @param init - Modifiers held
 */
async function press(id: string, key: string, init: KeyboardEventInit = {}): Promise<KeyboardEvent> {
	const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init })
	tile(id).dispatchEvent(event)
	await flushPromises()
	return event
}

afterEach(() => {
	wrapper?.unmount()
	wrapper = undefined
	select.mockClear()
})

describe('VirtualScrolling keyboard navigation', () => {
	test('the first item holds the single tab stop of the grid', async () => {
		await mountGrid()

		expect(tile('1').getAttribute('tabindex')).toBe('0')
		expect(['2', '3', '4'].map((id) => tile(id).getAttribute('tabindex'))).toEqual(['-1', '-1', '-1'])
	})

	test('the arrow keys move the focus and the tab stop', async () => {
		await mountGrid()
		tile('1').focus()

		await press('1', 'ArrowRight')
		expect(document.activeElement).toBe(tile('2'))

		await press('2', 'ArrowDown')
		expect(document.activeElement).toBe(tile('4'))
		expect(tile('4').getAttribute('tabindex')).toBe('0')
		expect(tile('1').getAttribute('tabindex')).toBe('-1')

		await press('4', 'ArrowLeft')
		expect(document.activeElement).toBe(tile('3'))
	})

	test('an arrow key at the edge of the grid keeps the focus and does not scroll the page', async () => {
		await mountGrid()
		tile('1').focus()

		const event = await press('1', 'ArrowUp')

		expect(event.defaultPrevented).toBe(true)
		expect(document.activeElement).toBe(tile('1'))
	})

	test('shift with an arrow key selects the item left, then the range up to the one reached', async () => {
		await mountGrid()
		tile('1').focus()

		await press('1', 'ArrowRight', { shiftKey: true })

		expect(select.mock.calls).toEqual([['1', false], ['2', true]])
		expect(document.activeElement).toBe(tile('2'))
	})

	test('shift with arrow keys again extends the range from where it went on', async () => {
		await mountGrid()
		tile('1').focus()

		await press('1', 'ArrowRight', { shiftKey: true })
		await press('2', 'ArrowDown', { shiftKey: true })

		expect(select.mock.calls).toEqual([['1', false], ['2', true], ['4', true]])
	})

	test('a range starts again where the focus was moved to without shift', async () => {
		await mountGrid()
		tile('1').focus()

		await press('1', 'ArrowRight', { shiftKey: true })
		await press('2', 'ArrowDown')
		await press('4', 'ArrowLeft', { shiftKey: true })

		expect(select.mock.calls).toEqual([['1', false], ['2', true], ['4', false], ['3', true]])
	})

	test('arrow keys with other modifiers are left to the browser', async () => {
		await mountGrid()
		tile('1').focus()

		const event = await press('1', 'ArrowRight', { altKey: true })

		expect(event.defaultPrevented).toBe(false)
		expect(document.activeElement).toBe(tile('1'))
	})
})
