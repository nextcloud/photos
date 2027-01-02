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
import type { FilterOption } from '../../services/PhotosFilters/PhotosFilter.ts'

import { t } from '@nextcloud/l10n'
import { computed } from 'vue'
import NcListItemIcon from '@nextcloud/vue/components/NcListItemIcon'
import NcSelect from '@nextcloud/vue/components/NcSelect'
import { useFilterOptions } from '../../composables/useFilterOptions.ts'
import { photosFilters as filters } from '../../services/PhotosFilters/index.ts'

const props = defineProps<{
	selectedFilters: Record<string, unknown[]>
}>()

const emit = defineEmits<{
	(e: 'selectFilter', option: FilterOption<unknown>): void
}>()

const { optionsByFilter, loading, loadChangingOptions, selectOption, optionIsSelected } = useFilterOptions(
	() => props.selectedFilters,
	(option) => emit('selectFilter', option),
)

const availableOptions = computed(() => filters.flatMap((filter) => optionsByFilter.value[filter.id] ?? []))
const availableOptionsWithSelection = computed(() => availableOptions.value.filter((option) => !optionIsSelected(option)))

/**
 * @param options - The options picked in the select
 */
function handleSelectOptions(options: FilterOption<unknown>[]): void {
	options.forEach(selectOption)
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
