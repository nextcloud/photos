/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { FilterOption, PhotosFilter } from '../services/PhotosFilters/PhotosFilter.ts'

import { computed, ref } from 'vue'
import { photosFilters as filters } from '../services/PhotosFilters/index.ts'

/**
 * Load the options of the filters and pick them.
 *
 * @param getSelectedFilters - Values picked so far, by filter
 * @param onSelect - Called with an option once its value is known
 */
export function useFilterOptions(
	getSelectedFilters: () => Record<string, unknown[]>,
	onSelect: (option: FilterOption<unknown>) => void,
) {
	const optionsByFilter = ref<Record<string, FilterOption<unknown>[]>>({})
	const pendingLoads = ref(0)
	const loading = computed(() => pendingLoads.value > 0)
	/** Latest load of each filter, an older answer must not replace a newer one. */
	const latestLoads: Record<string, number> = {}

	filters.forEach(loadFilterOptions)

	/**
	 * Load again the options that change while the app is open, like the tags.
	 */
	function loadChangingOptions(): void {
		filters
			.filter((filter) => filter.optionsChange)
			.forEach(loadFilterOptions)
	}

	/**
	 * @param filter - The filter to load the options of
	 */
	async function loadFilterOptions(filter: PhotosFilter<unknown>): Promise<void> {
		const load = (latestLoads[filter.id] ?? 0) + 1
		latestLoads[filter.id] = load
		pendingLoads.value++

		try {
			const options = await filter.getOptions()
			if (latestLoads[filter.id] === load) {
				optionsByFilter.value = { ...optionsByFilter.value, [filter.id]: options }
			}
		} catch {
			// The options loaded before, if any, are kept.
		} finally {
			pendingLoads.value--
		}
	}

	/**
	 * Ask for the value of an option that has none yet, like a custom date range,
	 * then pass it on. An option whose value stays unknown is dropped.
	 *
	 * @param option - The picked option
	 */
	async function selectOption(option: FilterOption<unknown>): Promise<void> {
		const picked = option.getValue === undefined ? option : { ...option, value: await option.getValue() }

		if (picked.value !== undefined) {
			onSelect(picked)
		}
	}

	/**
	 * Compared by content: the options are built again on each load, so the value
	 * of a selected option is an equal object rather than the same one.
	 *
	 * @param option - The option to look for in the selection
	 * @return The selected value equal to the one of the option, if any
	 */
	function getSelectedValue(option: FilterOption<unknown>): unknown {
		const value = JSON.stringify(option.value)
		return getSelectedFilters()[option.filterId]?.find((selectedValue) => JSON.stringify(selectedValue) === value)
	}

	/**
	 * @param option - The option to look for in the selection
	 */
	function optionIsSelected(option: FilterOption<unknown>): boolean {
		return getSelectedValue(option) !== undefined
	}

	return { optionsByFilter, loading, loadChangingOptions, selectOption, getSelectedValue, optionIsSelected }
}
