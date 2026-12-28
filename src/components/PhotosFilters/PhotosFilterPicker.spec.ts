/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { FilterOption, PhotosFilter } from '../../services/PhotosFilters/PhotosFilter.ts'

import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, test } from 'vitest'
import { defineComponent, h, markRaw } from 'vue'
import PhotosFilterPicker from './PhotosFilterPicker.vue'

/** Stands for an editor, submitting a value on click. */
const EditorStub = markRaw(defineComponent({
	emits: ['submit'],
	setup(_, { emit }) {
		return () => h('button', { class: 'editor-stub', onClick: () => emit('submit', 'edited') }, 'Submit')
	},
}))
const customOption: FilterOption<unknown> = { filterId: 'tags', label: 'Custom range', editor: EditorStub }

const filter: PhotosFilter<unknown> = { id: 'tags', icon: '', groupLabel: 'Tags', getOptions: async () => [], getQuery: () => '' }
const options: FilterOption<unknown>[] = [
	{ filterId: 'tags', label: 'Beach', value: '1' },
	{ filterId: 'tags', label: 'Dog', value: '2' },
]

/**
 * @param open - Whether the list is shown
 */
async function mountPicker(open: boolean, editing: FilterOption<unknown> | null = null) {
	const wrapper = mount(PhotosFilterPicker, {
		props: { filter, options: [...options, customOption], open: false, isSelected: (option: FilterOption<unknown>) => option.value === '2', editing: null },
		attachTo: document.body,
	})
	await wrapper.setProps({ open, editing })
	await flushPromises()
	return wrapper
}

describe('PhotosFilterPicker', () => {
	test('toggles its list with its button', async () => {
		const wrapper = await mountPicker(false)
		const button = wrapper.find('button')

		expect(button.attributes('aria-expanded')).toBe('false')
		expect(wrapper.find('[role="listbox"]').exists()).toBe(false)
		await button.trigger('click')

		expect(wrapper.emitted('update:open')).toEqual([[true]])
	})

	test('lists the options, marking the picked ones, and takes the focus', async () => {
		const wrapper = await mountPicker(true)
		const list = wrapper.find('[role="listbox"]')

		expect(document.activeElement).toBe(list.element)
		expect(list.findAll('[role="option"]').map((option) => [option.text(), option.attributes('aria-selected')])).toEqual([
			['Beach', 'false'],
			['Dog', 'true'],
			['Custom range', 'false'],
		])
		wrapper.unmount()
	})

	test('is used with the keyboard', async () => {
		const wrapper = await mountPicker(true)
		const list = wrapper.find('[role="listbox"]')

		await list.trigger('keydown', { key: 'ArrowDown' })
		await list.trigger('keydown', { key: 'ArrowDown' })
		expect(list.attributes('aria-activedescendant')).toBe(list.findAll('[role="option"]')[1]!.attributes('id'))

		await list.trigger('keydown', { key: ' ' })
		expect(wrapper.emitted('toggle')).toEqual([[options[1]]])

		await list.trigger('keydown', { key: 'Escape' })
		expect(wrapper.emitted('update:open')).toEqual([[false]])
		expect(document.activeElement).toBe(wrapper.find('button').element)
		wrapper.unmount()
	})

	test('opens the editor of an option as a second level, in place of the list', async () => {
		const wrapper = await mountPicker(true)

		await wrapper.findAll('[role="option"]')[2]!.trigger('click')
		expect(wrapper.emitted('update:editing')).toEqual([[customOption]])
		expect(wrapper.emitted('toggle')).toBeUndefined()

		await wrapper.setProps({ editing: customOption })
		await flushPromises()
		expect(wrapper.find('[role="listbox"]').exists()).toBe(false)
		const back = wrapper.find('.photos-filter-picker__editor button')
		expect(back.text()).toBe('Custom range')
		expect(document.activeElement).toBe(back.element)

		await wrapper.find('.editor-stub').trigger('click')
		expect(wrapper.emitted('submit')).toEqual([[{ ...customOption, value: 'edited' }]])
		wrapper.unmount()
	})

	test('goes back to the list from the editor', async () => {
		const wrapper = await mountPicker(true, customOption)
		const editor = wrapper.find('.photos-filter-picker__editor')

		await editor.trigger('keydown', { key: 'Escape' })
		await editor.find('button').trigger('click')

		expect(wrapper.emitted('update:editing')).toEqual([[null], [null]])
		expect(wrapper.emitted('update:open')).toBeUndefined()
		wrapper.unmount()
	})

	test('gives the focus back to its button when it closes while holding it', async () => {
		const wrapper = await mountPicker(true, customOption)
		expect(document.activeElement).toBe(wrapper.find('.photos-filter-picker__editor button').element)

		await wrapper.setProps({ open: false, editing: null })
		await flushPromises()

		expect(document.activeElement).toBe(wrapper.find('button').element)
		wrapper.unmount()
	})
	test('moves the highlight with Home, End, the arrow keys and the pointer', async () => {
		const wrapper = await mountPicker(true)
		const list = wrapper.find('[role="listbox"]')
		const ids = list.findAll('[role="option"]').map((option) => option.attributes('id'))

		await list.trigger('keydown', { key: 'End' })
		expect(list.attributes('aria-activedescendant')).toBe(ids[2])
		await list.trigger('keydown', { key: 'ArrowDown' })
		expect(list.attributes('aria-activedescendant')).toBe(ids[2])
		await list.trigger('keydown', { key: 'ArrowUp' })
		expect(list.attributes('aria-activedescendant')).toBe(ids[1])
		await list.trigger('keydown', { key: 'Home' })
		expect(list.attributes('aria-activedescendant')).toBe(ids[0])
		await list.trigger('keydown', { key: 'ArrowUp' })
		expect(list.attributes('aria-activedescendant')).toBe(ids[0])

		await list.findAll('[role="option"]')[1]!.trigger('mousemove')
		expect(list.attributes('aria-activedescendant')).toBe(ids[1])
		await list.trigger('keydown', { key: 'Enter' })
		expect(wrapper.emitted('toggle')).toEqual([[options[1]]])
		wrapper.unmount()
	})

	test('picks nothing on Enter before an option is highlighted, and ignores other keys', async () => {
		const wrapper = await mountPicker(true)
		const list = wrapper.find('[role="listbox"]')

		await list.trigger('keydown', { key: 'Enter' })
		await list.trigger('keydown', { key: 'a' })

		expect(list.attributes('aria-activedescendant')).toBeUndefined()
		expect(wrapper.emitted('toggle')).toBeUndefined()
		expect(wrapper.emitted('update:editing')).toBeUndefined()
		wrapper.unmount()
	})
	test('shows the preview of an option, or says when there is nothing to list', async () => {
		const wrapper = mount(PhotosFilterPicker, {
			props: { filter, options: [{ filterId: 'tags', label: 'Paris', value: '1', imgSrc: '/preview/1' }], open: true, isSelected: () => false, editing: null },
		})
		expect(wrapper.find('[role="option"] img').attributes('src')).toBe('/preview/1')

		await wrapper.setProps({ options: [] })
		expect(wrapper.find('.photos-filter-picker__empty').text()).toBe('Nothing to filter by yet')
	})
})
