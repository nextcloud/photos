/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type * as VueRouter from 'vue-router'
import type { FilterOption } from '../../services/PhotosFilters/PhotosFilter.ts'

import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { defineComponent, h, markRaw, nextTick, reactive } from 'vue'
import PhotosSearch from './PhotosSearch.vue'

const { getDateOptions, getPlaceOptions, getTagOptions, push, fetchCollections, fetchError, albums } = vi.hoisted(() => ({
	getDateOptions: vi.fn(),
	getPlaceOptions: vi.fn(),
	getTagOptions: vi.fn(),
	push: vi.fn(),
	fetchCollections: vi.fn(),
	fetchError: { value: null as null | number | Error },
	albums: { value: {} as Record<string, unknown> },
}))

vi.mock('../../services/PhotosFilters/index.ts', () => ({
	photosFilters: [
		{
			id: 'name',
			icon: '',
			groupLabel: 'File names',
			getOptions: async () => [],
			getSuggestions: (query: string) => [{ filterId: 'name', label: `Search file names for "${query}"`, value: query }],
		},
		{ id: 'date-range', icon: '', groupLabel: 'Dates', getOptions: getDateOptions },
		{ id: 'places', icon: '', groupLabel: 'Places', getOptions: getPlaceOptions },
		{ id: 'tags', icon: '', groupLabel: 'Tags', getOptions: getTagOptions, optionsChange: true },
	],
}))
vi.mock('../../services/PhotosFilters/dateRangeFilter.ts', () => ({ dateRangeFilterId: 'date-range' }))
vi.mock('../../services/PhotosFilters/nameFilter.ts', () => ({ nameFilterId: 'name' }))
vi.mock('../../services/PhotosFilters/placesFilter.ts', () => ({ placesFilterId: 'places' }))
vi.mock('../../services/PhotosFilters/tagsFilter.ts', () => ({ tagsFilterId: 'tags' }))
vi.mock('../../store/albums.ts', () => ({
	albumsExtraProps: [],
	albumsPrefix: '/albums',
	useAlbumsStore: () => ({
		get albums() {
			return albums.value
		},
	}),
}))
vi.mock('../../composables/useFetchCollections.ts', () => ({ useFetchCollections: () => ({ fetchCollections, errorFetchingCollections: fetchError }) }))
vi.mock('vue-router', async (importOriginal) => ({
	...await importOriginal<typeof VueRouter>(),
	useRouter: () => ({ push }),
}))

/** Stands for the text field, an input forwarding its attributes, with its icon and its trailing button. */
const TextFieldStub = defineComponent({
	inheritAttrs: false,
	props: {
		modelValue: { type: String, required: true },
		showTrailingButton: { type: Boolean, default: false },
	},
	emits: ['update:modelValue', 'trailingButtonClick'],
	setup(props, { attrs, emit, slots }) {
		return () => [
			slots.icon?.(),
			h('input', { ...attrs, value: props.modelValue, onInput: (event: Event) => emit('update:modelValue', (event.target as HTMLInputElement).value) }),
			props.showTrailingButton ? h('button', { class: 'trailing-button-stub', onClick: () => emit('trailingButtonClick') }) : null,
		]
	},
})

/**
 * @param selectedFilters - Values picked so far, by filter
 */
async function mountSearch(selectedFilters: Record<string, unknown[]> = {}) {
	const wrapper = mount(PhotosSearch, {
		props: { selectedFilters },
		global: { stubs: { NcTextField: TextFieldStub } },
		attachTo: document.body,
	})
	await flushPromises()
	return wrapper
}

/**
 * @param wrapper - The mounted search
 * @param text - Text to type
 */
async function type(wrapper: Awaited<ReturnType<typeof mountSearch>>, text: string) {
	const input = wrapper.find('input')
	await input.trigger('focusin')
	await input.setValue(text)
}

/**
 * @param wrapper - The mounted search
 */
function getSuggestionTexts(wrapper: Awaited<ReturnType<typeof mountSearch>>) {
	return wrapper.findAll('[role="listbox"] .photos-search__heading, [role="listbox"] [role="option"]').map((item) => item.text())
}

describe('PhotosSearch', () => {
	beforeEach(() => {
		vi.resetAllMocks()
		getDateOptions.mockResolvedValue([{ filterId: 'date-range', label: 'Last week', value: { start: 1, end: 2 } }])
		getPlaceOptions.mockResolvedValue([
			{ filterId: 'places', label: 'Paris, France', value: '1' },
			{ filterId: 'places', label: 'Lauris, France', value: '2' },
		])
		getTagOptions.mockResolvedValue([{ filterId: 'tags', label: 'Pets', value: '9' }])
		fetchError.value = null
		albums.value = reactive({ a: { basename: 'London & Paris', attributes: { 'last-photo': -1 } } })
	})

	test('suggests nothing until something is typed', async () => {
		const wrapper = await mountSearch()
		await type(wrapper, '')

		expect(wrapper.find('[role="listbox"]').exists()).toBe(false)
		expect(wrapper.find('input').attributes('aria-expanded')).toBe('false')
	})

	test('groups the suggestions for the typed text, places first and file names last', async () => {
		const wrapper = await mountSearch({ places: ['2'] })
		await type(wrapper, 'pa')

		expect(getSuggestionTexts(wrapper)).toEqual([
			'Places',
			'Paris, France',
			'Albums',
			'London & Paris',
			'File names',
			'Search file names for "pa"',
		])
	})

	test('searches the file names on Enter, and picks the highlighted suggestion otherwise', async () => {
		const wrapper = await mountSearch()
		const input = wrapper.find('input')

		await type(wrapper, 'paris')
		await input.trigger('keydown', { key: 'Enter' })
		await flushPromises()

		await type(wrapper, 'paris')
		await input.trigger('keydown', { key: 'ArrowDown' })
		expect(input.attributes('aria-activedescendant')).toBe(wrapper.find('[role="option"]').attributes('id'))
		await input.trigger('keydown', { key: 'Enter' })
		await flushPromises()

		expect(wrapper.emitted('selectFilter')?.map(([option]) => (option as FilterOption<unknown>).value)).toEqual(['paris', '1'])
		expect((input.element as HTMLInputElement).value).toBe('')
	})

	test('opens the editor of a suggestion in the list of its filter button', async () => {
		const editor = markRaw(defineComponent({ render: () => h('div', { class: 'editor-stub' }) }))
		getDateOptions.mockResolvedValue([{ filterId: 'date-range', label: 'Custom', editor }])
		const wrapper = await mountSearch()
		await type(wrapper, 'custom')

		await wrapper.findAll('[role="option"]').find((option) => option.text() === 'Custom')!.trigger('click')

		expect(wrapper.find('.editor-stub').exists()).toBe(true)
		expect(wrapper.find('.photos-filter-picker__editor button').text()).toBe('Custom')
		expect(wrapper.emitted('selectFilter')).toBeUndefined()
	})

	test('keeps the list of a filter button open when its second level replaces it', async () => {
		const editor = markRaw(defineComponent({ render: () => h('div', { class: 'editor-stub' }) }))
		getDateOptions.mockResolvedValue([{ filterId: 'date-range', label: 'Custom', editor }])
		const wrapper = await mountSearch({ places: ['1'] })

		await wrapper.findAll('.photos-search__filters button').find((button) => button.text() === 'Dates')!.trigger('click')
		await flushPromises()
		await wrapper.find('.photos-filter-picker__list [role="option"]').trigger('click')
		// Like Chrome, the list announces losing the focus as it is replaced.
		await wrapper.find('.photos-search').trigger('focusout', { relatedTarget: null })
		await flushPromises()
		await new Promise((resolve) => setTimeout(resolve))

		expect(wrapper.find('.editor-stub').exists()).toBe(true)
		expect(document.activeElement).toBe(wrapper.find('.photos-filter-picker__editor button').element)
		wrapper.unmount()
	})

	test('closes the list of a filter button when the focus leaves the search', async () => {
		const wrapper = await mountSearch({ places: ['1'] })

		await wrapper.findAll('.photos-search__filters button').find((button) => button.text() === 'Places')!.trigger('click')
		await flushPromises()
		expect(wrapper.find('.photos-filter-picker__list').exists()).toBe(true)

		;(document.activeElement as HTMLElement).blur()
		await wrapper.find('.photos-search').trigger('focusout', { relatedTarget: null })
		await new Promise((resolve) => setTimeout(resolve))

		expect(wrapper.find('.photos-filter-picker__list').exists()).toBe(false)
		wrapper.unmount()
	})

	test('opens a suggested album', async () => {
		const wrapper = await mountSearch()
		await type(wrapper, 'london')

		await wrapper.findAll('[role="option"]').find((option) => option.text() === 'London & Paris')!.trigger('click')

		expect(push).toHaveBeenCalledWith({ name: 'albumsContent', params: { albumName: 'London & Paris' } })
		expect(fetchCollections).toHaveBeenCalledOnce()
	})

	test('shows the filter buttons while focused or while filters are set', async () => {
		const unfocused = await mountSearch()
		expect(unfocused.find('.photos-search__filters').exists()).toBe(false)

		await unfocused.find('input').trigger('focusin')
		expect(unfocused.findAll('.photos-search__filters button').map((button) => button.text())).toEqual(['Places', 'Tags', 'Dates'])

		const filtered = await mountSearch({ places: ['1'] })
		expect(filtered.find('.photos-search__filters').exists()).toBe(true)
	})

	test('offers no button for a filter without options', async () => {
		getTagOptions.mockResolvedValue([])
		const wrapper = await mountSearch({ places: ['1'] })

		expect(wrapper.findAll('.photos-search__filters button').map((button) => button.text())).toEqual(['Places', 'Dates'])
	})

	test('toggles the options listed by a filter button', async () => {
		// Built again on each load, the value of the date option is an equal object.
		const selectedRange = { start: 1, end: 2 }
		const wrapper = await mountSearch({ 'date-range': [selectedRange] })

		await wrapper.findAll('.photos-search__filters button').find((button) => button.text() === 'Places')!.trigger('click')
		const placeOptions = wrapper.findAll('.photos-filter-picker__list [role="option"]')
		expect(placeOptions.map((option) => option.attributes('aria-selected'))).toEqual(['false', 'false'])
		await placeOptions[0]!.trigger('click')
		await flushPromises()
		expect(wrapper.emitted('selectFilter')?.map(([option]) => (option as FilterOption<unknown>).value)).toEqual(['1'])

		await wrapper.findAll('.photos-search__filters button').find((button) => button.text() === 'Dates')!.trigger('click')
		const dateOption = wrapper.find('.photos-filter-picker__list [role="option"]')
		expect(dateOption.attributes('aria-selected')).toBe('true')
		await dateOption.trigger('click')
		expect(wrapper.emitted('deselectFilter')).toEqual([[{ filterId: 'date-range', value: selectedRange }]])
		expect(wrapper.emitted('deselectFilter')![0]![0]).toHaveProperty('value', selectedRange)
	})

	test('loads the tags again each time the search gets the focus', async () => {
		const wrapper = await mountSearch()
		expect(getTagOptions).toHaveBeenCalledOnce()

		getTagOptions.mockResolvedValue([{ filterId: 'tags', label: 'Beach', value: '10' }])
		await type(wrapper, 'bea')
		await flushPromises()

		expect(getTagOptions).toHaveBeenCalledTimes(2)
		expect(getSuggestionTexts(wrapper)).toContain('Beach')
		expect(getPlaceOptions).toHaveBeenCalledOnce()
	})

	test('leaves Enter to an input method composing text', async () => {
		const wrapper = await mountSearch()
		await type(wrapper, 'しゃしん')

		await wrapper.find('input').trigger('keydown', { key: 'Enter', isComposing: true })
		await flushPromises()

		expect(wrapper.emitted('selectFilter')).toBeUndefined()
		expect((wrapper.find('input').element as HTMLInputElement).value).toBe('しゃしん')
	})

	test('keeps the highlight on its suggestion when a group is added before it', async () => {
		albums.value = reactive({})
		const wrapper = await mountSearch()
		const input = wrapper.find('input')
		await type(wrapper, 'lon')
		await input.trigger('keydown', { key: 'ArrowDown' })
		expect(input.attributes('aria-activedescendant')).toBe(wrapper.find('[role="option"]').attributes('id'))

		albums.value.b = { basename: 'London', attributes: { 'last-photo': -1 } }
		await nextTick()
		await input.trigger('keydown', { key: 'Enter' })
		await flushPromises()

		expect(push).not.toHaveBeenCalled()
		expect(wrapper.emitted('selectFilter')?.map(([option]) => (option as FilterOption<unknown>).value)).toEqual(['lon'])
	})

	test('gives distinct ids to suggestions whose names differ by punctuation only', async () => {
		albums.value = reactive({
			a: { basename: 'a b', attributes: { 'last-photo': -1 } },
			b: { basename: 'a_b', attributes: { 'last-photo': -1 } },
		})
		const wrapper = await mountSearch()
		await type(wrapper, 'a')

		const ids = wrapper.findAll('[role="option"]').map((option) => option.attributes('id'))
		expect(new Set(ids).size).toBe(ids.length)
	})

	test('asks for the albums again on the next focus after a failure', async () => {
		fetchError.value = new Error('Network error')
		const wrapper = await mountSearch()
		const search = wrapper.find('.photos-search')

		await search.trigger('focusin')
		await flushPromises()
		;(document.activeElement as HTMLElement | null)?.blur()
		await search.trigger('focusout')
		await new Promise((resolve) => setTimeout(resolve))
		fetchError.value = null
		await search.trigger('focusin')
		await flushPromises()
		await search.trigger('focusin')

		expect(fetchCollections).toHaveBeenCalledTimes(2)
		wrapper.unmount()
	})

	test('closes the list of a filter button when something is typed', async () => {
		const wrapper = await mountSearch({ tags: ['9'] })

		await wrapper.findAll('.photos-search__filters button').find((button) => button.text() === 'Places')!.trigger('click')
		await flushPromises()
		await type(wrapper, 'par')

		expect(wrapper.find('.photos-filter-picker__list').exists()).toBe(false)
		expect(getSuggestionTexts(wrapper)).toContain('Paris, France')
		wrapper.unmount()
	})
	test('moves the highlight with the arrow keys, and clears it above the first suggestion', async () => {
		const wrapper = await mountSearch()
		const input = wrapper.find('input')
		await type(wrapper, 'pa')
		const ids = wrapper.findAll('[role="option"]').map((option) => option.attributes('id'))

		await input.trigger('keydown', { key: 'ArrowDown' })
		await input.trigger('keydown', { key: 'ArrowDown' })
		expect(input.attributes('aria-activedescendant')).toBe(ids[1])
		await input.trigger('keydown', { key: 'ArrowUp' })
		expect(input.attributes('aria-activedescendant')).toBe(ids[0])
		await input.trigger('keydown', { key: 'ArrowUp' })
		expect(input.attributes('aria-activedescendant')).toBeUndefined()

		await wrapper.findAll('[role="option"]')[2]!.trigger('mousemove')
		expect(input.attributes('aria-activedescendant')).toBe(ids[2])
	})

	test('ignores the navigation keys while nothing is suggested', async () => {
		const wrapper = await mountSearch()
		const input = wrapper.find('input')
		await input.trigger('focusin')

		for (const key of ['ArrowDown', 'Enter', 'Escape', 'a']) {
			await input.trigger('keydown', { key })
		}

		expect(input.attributes('aria-activedescendant')).toBeUndefined()
		expect(wrapper.emitted('selectFilter')).toBeUndefined()
	})

	test('clears the search with Escape or its trailing button', async () => {
		const wrapper = await mountSearch()
		const input = wrapper.find('input')

		await type(wrapper, 'pa')
		await input.trigger('keydown', { key: 'Escape' })
		expect((input.element as HTMLInputElement).value).toBe('')
		expect(wrapper.find('[role="listbox"]').exists()).toBe(false)

		await type(wrapper, 'pa')
		await wrapper.find('.trailing-button-stub').trigger('click')
		expect((input.element as HTMLInputElement).value).toBe('')
		expect(wrapper.find('.trailing-button-stub').exists()).toBe(false)
	})

	test('shows the last photo of an album as its preview', async () => {
		albums.value = reactive({ a: { basename: 'London', attributes: { 'last-photo': 42 } } })
		const wrapper = await mountSearch()
		await type(wrapper, 'lon')

		expect(wrapper.find('[role="option"] img').attributes('src')).toContain('/apps/photos/api/v1/preview/42?x=64&y=64')
	})

	test('closes the list of a filter button with its button', async () => {
		const wrapper = await mountSearch({ places: ['1'] })
		const placesButton = wrapper.findAll('.photos-search__filters button').find((button) => button.text() === 'Places')!

		await placesButton.trigger('click')
		await flushPromises()
		expect(wrapper.find('.photos-filter-picker__list').exists()).toBe(true)
		await placesButton.trigger('click')

		expect(wrapper.find('.photos-filter-picker__list').exists()).toBe(false)
		wrapper.unmount()
	})

	test('selects the value given by an editor, and closes the list of its filter button', async () => {
		const editor = markRaw(defineComponent({
			emits: ['submit'],
			setup(_, { emit }) {
				return () => h('button', { class: 'editor-stub', onClick: () => emit('submit', { start: 5, end: 6 }) })
			},
		}))
		getDateOptions.mockResolvedValue([{ filterId: 'date-range', label: 'Custom', editor }])
		const wrapper = await mountSearch()
		await type(wrapper, 'custom')
		await wrapper.findAll('[role="option"]').find((option) => option.text() === 'Custom')!.trigger('click')

		await wrapper.find('.editor-stub').trigger('click')

		expect(wrapper.emitted('selectFilter')).toEqual([[{ filterId: 'date-range', label: 'Custom', editor, value: { start: 5, end: 6 } }]])
		expect(wrapper.find('.photos-filter-picker__panel').exists()).toBe(false)
		wrapper.unmount()
	})
})
