/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Component } from 'vue'
import type { FilterOptionsEntry } from '../../services/PhotosFilters/optionGroups.ts'

import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import PhotosFiltersInput from './PhotosFiltersInput.vue'
import { isHeading } from '../../services/PhotosFilters/optionGroups.ts'

const { getDateOptions, getPlaceOptions } = vi.hoisted(() => ({ getDateOptions: vi.fn(), getPlaceOptions: vi.fn() }))

vi.mock('../../services/PhotosFilters/index.ts', () => ({
	photosFilters: [
		{ id: 'date-range', label: 'Date', icon: '<svg></svg>', getOptions: getDateOptions, optionsChange: true },
		{ id: 'places', label: 'Place', icon: '<svg></svg>', getOptions: getPlaceOptions },
	],
}))

/** Stands for the select, listing the labels of its options. */
const SelectStub = defineComponent({
	props: { options: { type: Array<FilterOptionsEntry>, required: true }, selectable: { type: Function, required: true } },
	emits: ['open'],
	setup(props) {
		return () => h('ul', props.options.filter((option) => !isHeading(option)).map((option) => h('li', option.label)))
	},
})

/** Renders the options through the option slot of the select. */
const OptionSlotStub = defineComponent({
	props: { options: { type: Array<FilterOptionsEntry>, required: true } },
	setup(props, { slots }) {
		return () => h('ul', props.options.map((option) => h('li', slots.option?.(option))))
	},
})

/**
 * @param selectedFilters - Values picked so far, by filter
 * @param selectStub - Stand-in for the select, by default one without the option slot
 */
async function mountInput(selectedFilters: Record<string, unknown[]> = {}, selectStub: Component = SelectStub) {
	const wrapper = mount(PhotosFiltersInput, {
		props: { selectedFilters },
		global: { stubs: { NcSelect: selectStub } },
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

	test('shows a heading above the options of each filter', async () => {
		const wrapper = await mountInput({}, OptionSlotStub)

		expect(wrapper.findAll('.photos-filters-input__heading').map((item) => item.text())).toEqual(['Place'])
		expect(wrapper.findAll('.photos-filters-input__option-label').map((item) => item.text())).toEqual(['Lauris'])
	})

	test('falls back to the icon of the filter when the preview of an option fails', async () => {
		getPlaceOptions.mockResolvedValue([
			{ filterId: 'places', label: 'Lauris', value: 'Lauris', imgSrc: '/preview.jpg' },
			{ filterId: 'places', label: 'Paris', value: 'Paris' },
		])
		const wrapper = await mountInput({}, OptionSlotStub)

		expect(wrapper.find('img.photos-filters-input__option-preview').attributes('src')).toBe('/preview.jpg')
		expect(wrapper.findAll('.photos-filters-input__option-icon')).toHaveLength(1)

		await wrapper.find('img.photos-filters-input__option-preview').trigger('error')

		expect(wrapper.find('img.photos-filters-input__option-preview').exists()).toBe(false)
		expect(wrapper.findAll('.photos-filters-input__option-icon')).toHaveLength(2)
	})

	test('emits the picked options that have a value, and skips the others', async () => {
		const getValue = vi.fn().mockResolvedValue('resolved')
		const wrapper = await mountInput()
		const select = wrapper.findComponent(SelectStub)

		expect(select.props('selectable')({ heading: true, filterId: 'places', label: 'Place' })).toBe(false)
		expect(select.props('selectable')({ filterId: 'places', label: 'Lauris', value: 'Lauris' })).toBe(true)

		select.vm.$emit('option:selected', [
			{ filterId: 'places', label: 'Lauris', getValue },
			{ filterId: 'places', label: 'Nowhere', getValue: async () => undefined },
			{ filterId: 'places', label: 'Paris', value: 'Paris' },
		])
		await flushPromises()

		expect(getValue).toHaveBeenCalledOnce()
		expect(wrapper.emitted('selectFilter')).toEqual([
			[{ filterId: 'places', label: 'Lauris', value: 'resolved', getValue }],
			[{ filterId: 'places', label: 'Paris', value: 'Paris' }],
		])
	})
})
