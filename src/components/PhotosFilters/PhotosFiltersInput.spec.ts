/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { FilterOption } from '../../services/PhotosFilters/PhotosFilter.ts'

import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import PhotosFiltersInput from './PhotosFiltersInput.vue'

const { getDateOptions, getPlaceOptions } = vi.hoisted(() => ({ getDateOptions: vi.fn(), getPlaceOptions: vi.fn() }))

vi.mock('../../services/PhotosFilters/index.ts', () => ({
	photosFilters: [
		{ id: 'date-range', getOptions: getDateOptions, optionsChange: true },
		{ id: 'places', getOptions: getPlaceOptions },
	],
}))

/** Stands for the select, listing its options with its option slot. */
const SelectStub = defineComponent({
	props: { options: { type: Array<FilterOption<unknown>>, required: true } },
	emits: ['open', 'option:selected'],
	setup(props, { slots }) {
		return () => h('ul', props.options.map((option) => h('li', slots.option?.(option))))
	},
})

/** Stands for the icon of an option, showing its name. */
const ListItemIconStub = defineComponent({
	props: { name: { type: String, required: true } },
	setup(props) {
		return () => props.name
	},
})

/**
 * @param selectedFilters - Values picked so far, by filter
 */
async function mountInput(selectedFilters: Record<string, unknown[]> = {}) {
	const wrapper = mount(PhotosFiltersInput, {
		props: { selectedFilters },
		global: { stubs: { NcSelect: SelectStub, NcListItemIcon: ListItemIconStub } },
	})
	await flushPromises()
	return wrapper
}

describe('PhotosFiltersInput', () => {
	beforeEach(() => {
		vi.resetAllMocks()
		getDateOptions.mockResolvedValue([])
		getPlaceOptions.mockResolvedValue([{ filterId: 'places', label: 'Lauris', value: 'Lauris' }])
	})

	test('loads again only the options that change while the app is open', async () => {
		const wrapper = await mountInput()

		wrapper.findComponent(SelectStub).vm.$emit('open')
		await flushPromises()

		expect(getDateOptions).toHaveBeenCalledTimes(2)
		expect(getPlaceOptions).toHaveBeenCalledOnce()
		expect(wrapper.findAll('li').map((item) => item.text())).toEqual(['Lauris'])
	})

	test('hides a selected option after its options were built again', async () => {
		// Each load builds new value objects, like the date range filter does.
		getDateOptions.mockImplementation(async () => [
			{ filterId: 'date-range', label: 'Last week', value: { start: 1, end: 2 } },
			{ filterId: 'date-range', label: 'Last month', value: { start: 3, end: 4 } },
		])

		const wrapper = await mountInput({ 'date-range': [{ start: 1, end: 2 }] })
		wrapper.findComponent(SelectStub).vm.$emit('open')
		await flushPromises()

		expect(getDateOptions).toHaveBeenCalledTimes(2)
		expect(wrapper.findAll('li').map((item) => item.text())).toEqual(['Last month', 'Lauris'])
	})
	test('selects the options picked in the select', async () => {
		const wrapper = await mountInput()

		wrapper.findComponent(SelectStub).vm.$emit('option:selected', [{ filterId: 'places', label: 'Lauris', value: 'Lauris' }])
		await flushPromises()

		expect(wrapper.emitted('selectFilter')).toEqual([[{ filterId: 'places', label: 'Lauris', value: 'Lauris' }]])
	})
})
