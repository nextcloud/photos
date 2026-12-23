<!--
  - SPDX-FileCopyrightText: 2025 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div
		class="photos-filters-input"
		data-cy-photos-filters-input>
		<NcSelect
			class="places-select"
			:options="availableOptionsWithSelection"
			:aria-label-combobox="t('photos', 'Select filters')"
			:placeholder="t('photos', 'Select filters')"
			:loading="loading"
			:multiple="true"
			@open="loadChangingOptions"
			@option:selected="handleSelectOptions">
			<template #option="option">
				<NcListItemIcon
					:name="option.label"
					:isNoUser="true"
					:url="option.imgSrc" />
			</template>
		</NcSelect>
	</div>
</template>

<script lang="ts" setup>
import type { FilterOption, PhotosFilter } from '../../services/PhotosFilters/PhotosFilter.ts'

import { t } from '@nextcloud/l10n'
import { computed, ref } from 'vue'
import NcListItemIcon from '@nextcloud/vue/components/NcListItemIcon'
import NcSelect from '@nextcloud/vue/components/NcSelect'
import { photosFilters as filters } from '../../services/PhotosFilters/index.ts'

const props = defineProps<{
	selectedFilters: Record<string, unknown[]>
}>()

const emit = defineEmits<{
	(e: 'selectFilter', option: FilterOption<unknown>): void
}>()

const optionsByFilter = ref<Record<string, FilterOption<unknown>[]>>({})
const availableOptions = computed(() => filters.flatMap((filter) => optionsByFilter.value[filter.id] ?? []))
const availableOptionsWithSelection = computed(() => availableOptions.value.filter((option) => !optionIsSelected(option)))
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

function handleSelectOptions(options: FilterOption<unknown>[]): void {
	options.forEach(async (option) => {
		if (option.getValue !== undefined) {
			option.value = await option.getValue()
		}

		if (option.value === undefined) {
			return
		}

		emit('selectFilter', option)
	})
}

/**
 * Compared by content: the options are built again on each load, so the value
 * of a selected option is an equal object rather than the same one.
 *
 * @param option - The option to look for in the selection
 */
function optionIsSelected(option: FilterOption<unknown>): boolean {
	const value = JSON.stringify(option.value)
	return props.selectedFilters[option.filterId]?.some((selectedValue) => JSON.stringify(selectedValue) === value) ?? false
}
</script>

<style lang="scss" scoped>
.photos-filters-input {
	display: flex;
	flex-direction: column;
	justify-content: center;
	padding: 8px 8px 0 8px;
}

:deep(.vs__dropdown-toggle) {
	background-color: var(--color-main-background);
}
</style>
