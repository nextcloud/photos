/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { FilterOption } from '../../services/PhotosFilters/PhotosFilter.ts'
import type { FilterOptionsEntry } from '../../services/PhotosFilters/optionGroups.ts'

import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { isHeading } from '../../services/PhotosFilters/optionGroups.ts'
import PhotosFiltersInput from './PhotosFiltersInput.vue'

const { getDateOptions, getPlaceOptions } = vi.hoisted(() => ({ getDateOptions: vi.fn(), getPlaceOptions: vi.fn() }))

vi.mock('../../services/PhotosFilters/index.ts', () => ({
	photosFilters: [
		{ id: 'date-range', getOptions: getDateOptions, optionsChange: true },
		{ id: 'places', getOptions: getPlaceOptions },
	],
}))

/** Stands for the select, listing the labels of its options. */
const SelectStub = defineComponent({
	props: { options: { type: Array<FilterOptionsEntry>, required: true } },
	emits: ['open'],
	setup(props) {
		return () => h('ul', props.options.filter((option) => !isHeading(option)).map((option) => h('li', option.label)))
	},
})

/**
 * @param selectedFilters - Values picked so far, by filter
 */
async function mountInput(selectedFilters: Record<string, unknown[]> = {}) {
	const wrapper = mount(PhotosFiltersInput, {
		props: { selectedFilters },
		global: { stubs: { NcSelect: SelectStub } },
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
})
