/**
 * SPDX-FileCopyrightText: 2025 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { subscribe } from '@nextcloud/event-bus'
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { photosFilters as filters } from '../services/PhotosFilters/index.ts'
import { fileTagsChangedEvent } from '../services/PhotoTagService.ts'

export const useFilterStore = defineStore('filters', () => {
	const selectedFilters = ref<Record<string, unknown[]>>(filters.reduce((acc, filter) => ({ ...acc, [filter.id]: [] }), {}))

	const filtersQuery = ref('')
	let latestUpdate = 0

	/**
	 * Build the query of the selected filters.
	 *
	 * Some filters need requests to build their query, a slower answer for an
	 * older update must not replace the query of the current one.
	 */
	async function updateFiltersQuery(): Promise<void> {
		const update = ++latestUpdate

		// Picked again later, a filter builds its query from fresh data.
		filters
			.filter((filter) => (selectedFilters.value[filter.id]?.length ?? 0) === 0)
			.forEach((filter) => filter.clearCache?.())

		const queries = await Promise.all(Object.entries(selectedFilters.value)
			.filter(([, values]) => values.length > 0)
			.map(([key, values]) => filters.find((filter) => filter.id === key)?.getQuery(values)))

		if (update === latestUpdate) {
			filtersQuery.value = queries.join('\n')
		}
	}

	watch(selectedFilters, updateFiltersQuery, { deep: true })

	// The query of the tags filter lists the files carrying the tags.
	subscribe(fileTagsChangedEvent, () => {
		filters.forEach((filter) => filter.clearCache?.())
		updateFiltersQuery()
	})

	return { selectedFilters, filtersQuery }
})
