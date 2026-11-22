<!--
  - SPDX-FileCopyrightText: 2025 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div
		class="photos-filters-input"
		data-cy-photos-filters-input>
		<NcSelect
			:options="groupedOptions"
			:aria-label-combobox="t('photos', 'Filter by date or place')"
			:placeholder="t('photos', 'Filter by date or place')"
			:loading="loading"
			:multiple="true"
			:selectable="isSelectable"
			:filter="searchFilterOptions"
			@open="loadChangingOptions"
			@option:selected="handleSelectOptions">
			<template #option="option">
				<span v-if="option.heading" class="photos-filters-input__heading">
					{{ option.label }}
				</span>
				<span v-else class="photos-filters-input__option">
					<img
						v-if="option.imgSrc && !brokenPreviews.has(option.imgSrc)"
						class="photos-filters-input__option-preview"
						:src="option.imgSrc"
						alt=""
						@error="brokenPreviews.add(option.imgSrc)">
					<NcIconSvgWrapper
						v-else
						class="photos-filters-input__option-icon"
						:svg="filterIcons[option.filterId]" />
					<span class="photos-filters-input__option-label">{{ option.label }}</span>
				</span>
			</template>
		</NcSelect>
	</div>
</template>

<script lang="ts" setup>
import type { FilterOptionsEntry } from '../../services/PhotosFilters/optionGroups.ts'
import type { FilterOption, PhotosFilter } from '../../services/PhotosFilters/PhotosFilter.ts'

import { t } from '@nextcloud/l10n'
import { computed, reactive, ref } from 'vue'
import NcIconSvgWrapper from '@nextcloud/vue/components/NcIconSvgWrapper'
import NcSelect from '@nextcloud/vue/components/NcSelect'
import { photosFilters as filters } from '../../services/PhotosFilters/index.ts'
import { groupFilterOptions, isHeading, searchFilterOptions } from '../../services/PhotosFilters/optionGroups.ts'

const props = defineProps<{
	selectedFilters: Record<string, unknown[]>
}>()

const emit = defineEmits<{
	(e: 'selectFilter', option: FilterOption<unknown>): void
}>()

const optionsByFilter = ref<Record<string, FilterOption<unknown>[]>>({})
const groupedOptions = computed(() => {
	const selectableOptions = Object.fromEntries(Object.entries(optionsByFilter.value)
		.map(([filterId, options]) => [filterId, options.filter((option) => !optionIsSelected(option))]))

	return groupFilterOptions(filters, selectableOptions)
})
const pendingLoads = ref(0)
const loading = computed(() => pendingLoads.value > 0)
/** Latest load of each filter, an older answer must not replace a newer one. */
const latestLoads: Record<string, number> = {}

const filterIcons = Object.fromEntries(filters.map((filter) => [filter.id, filter.icon]))

/** Previews that failed to load, their options fall back to the icon of the filter. */
const brokenPreviews = reactive(new Set<string>())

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
 * @param entry - Entry of the options list
 */
function isSelectable(entry: FilterOptionsEntry): boolean {
	return !isHeading(entry)
}

/**
 * @param options - The options picked by the user
 */
async function handleSelectOptions(options: FilterOption<unknown>[]): Promise<void> {
	for (const option of options) {
		if (option.getValue !== undefined) {
			option.value = await option.getValue()
		}

		if (option.value === undefined) {
			continue
		}

		emit('selectFilter', option)
	}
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

	&__heading {
		color: var(--color-text-maxcontrast);
		font-size: var(--font-size-small, 13px);
		font-weight: bold;
	}

	&__option {
		display: flex;
		align-items: center;
		gap: calc(var(--default-grid-baseline) * 2);
		min-width: 0;
	}

	&__option-preview,
	&__option-icon {
		flex-shrink: 0;
		width: calc(var(--default-grid-baseline) * 6);
		min-width: 0;
		height: calc(var(--default-grid-baseline) * 6);
		min-height: 0;
	}

	&__option-preview {
		border-radius: var(--border-radius-small);
		object-fit: cover;
	}

	&__option-icon {
		color: var(--color-text-maxcontrast);
	}

	&__option-label {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
}

:deep(.vs__dropdown-toggle) {
	background-color: var(--color-main-background);
}
</style>

<style lang="scss">
// The options list is moved to the body, out of reach of the scoped styles.
.vs__dropdown-option--disabled:has(.photos-filters-input__heading) {
	min-height: 0;
	padding-block: calc(var(--default-grid-baseline) * 2) var(--default-grid-baseline);
	background-color: transparent;
	cursor: default;
}
</style>
