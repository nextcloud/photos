<!--
  - SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div
		ref="container"
		class="photos-search"
		data-cy-photos-search
		@focusin="handleFocusIn"
		@focusout="handleFocusOut">
		<div class="photos-search__field">
			<NcTextField
				v-model="query"
				:label="t('photos', 'Search photos')"
				:showTrailingButton="query !== ''"
				:trailingButtonLabel="t('photos', 'Clear search')"
				role="combobox"
				aria-autocomplete="list"
				:aria-expanded="String(suggestionsShown)"
				:aria-controls="listId"
				:aria-activedescendant="activeEntry === undefined ? undefined : getEntryId(activeEntry)"
				@keydown="handleKeydown"
				@trailingButtonClick="query = ''">
				<template #icon>
					<NcIconSvgWrapper :svg="magnifySvg" />
				</template>
			</NcTextField>

			<div
				v-if="suggestionsShown"
				:id="listId"
				class="photos-search__panel"
				role="listbox"
				:aria-label="t('photos', 'Search suggestions')"
				@mousedown.prevent>
				<div
					v-for="group in groups"
					:key="group.id"
					role="group"
					:aria-labelledby="`${listId}-${group.id}`">
					<div :id="`${listId}-${group.id}`" class="photos-search__heading" role="presentation">
						{{ group.heading }}
					</div>
					<div
						v-for="entry in group.entries"
						:id="getEntryId(entry)"
						:key="entry.key"
						class="photos-search__option"
						:class="{ 'photos-search__option--active': entry === activeEntry }"
						role="option"
						:aria-selected="entry === activeEntry"
						@mousemove="activeKey = entry.key"
						@click="pick(entry)">
						<img
							v-if="entry.imgSrc"
							class="photos-search__preview"
							:src="entry.imgSrc"
							alt="">
						<NcIconSvgWrapper v-else class="photos-search__preview" :svg="entry.icon" />
						<span class="photos-search__label">{{ entry.label }}</span>
					</div>
				</div>
			</div>
		</div>

		<div v-if="filterButtonsShown" class="photos-search__filters">
			<PhotosFilterPicker
				v-for="filter in pickerFilters"
				:key="filter.id"
				:filter="filter"
				:options="optionsByFilter[filter.id] ?? []"
				:open="openFilterId === filter.id"
				:isSelected="optionIsSelected"
				:editing="openFilterId === filter.id ? editingOption : null"
				@update:open="(open) => setOpenFilter(filter.id, open)"
				@update:editing="(option) => editingOption = option"
				@toggle="toggleOption"
				@submit="submitEditedOption" />
		</div>
	</div>
</template>

<script lang="ts" setup>
import type { FilterOption, PhotosFilter } from '../../services/PhotosFilters/PhotosFilter.ts'
import type { SearchEntry, SearchGroup } from '../../services/PhotosFilters/searchSuggestions.ts'

import imageAlbumSvg from '@mdi/svg/svg/image-album.svg?raw'
import magnifySvg from '@mdi/svg/svg/magnify.svg?raw'
import { t } from '@nextcloud/l10n'
import { generateUrl } from '@nextcloud/router'
import { computed, ref, useId, useTemplateRef, watch } from 'vue'
import { useRouter } from 'vue-router'
import NcIconSvgWrapper from '@nextcloud/vue/components/NcIconSvgWrapper'
import NcTextField from '@nextcloud/vue/components/NcTextField'
import PhotosFilterPicker from './PhotosFilterPicker.vue'
import { useFetchCollections } from '../../composables/useFetchCollections.ts'
import { useFilterOptions } from '../../composables/useFilterOptions.ts'
import { dateRangeFilterId } from '../../services/PhotosFilters/dateRangeFilter.ts'
import { photosFilters as filters } from '../../services/PhotosFilters/index.ts'
import { nameFilterId } from '../../services/PhotosFilters/nameFilter.ts'
import { placesFilterId } from '../../services/PhotosFilters/placesFilter.ts'
import { getAlbumGroup, getFilterGroup } from '../../services/PhotosFilters/searchSuggestions.ts'
import { tagsFilterId } from '../../services/PhotosFilters/tagsFilter.ts'
import { albumsExtraProps, albumsPrefix, useAlbumsStore } from '../../store/albums.ts'

const props = defineProps<{
	selectedFilters: Record<string, unknown[]>
}>()

const emit = defineEmits<{
	(e: 'selectFilter', option: FilterOption<unknown>): void
	(e: 'deselectFilter', option: { filterId: string, value: unknown }): void
}>()

const router = useRouter()
const albumsStore = useAlbumsStore()
const { fetchCollections, errorFetchingCollections } = useFetchCollections()
const { optionsByFilter, loadChangingOptions, selectOption, getSelectedValue, optionIsSelected } = useFilterOptions(
	() => props.selectedFilters,
	(option) => emit('selectFilter', option),
)

const listId = `photos-search-${useId()}`
const container = useTemplateRef<HTMLDivElement>('container')
const query = ref('')
const hasFocus = ref(false)
/** Key of the highlighted suggestion, which stays on it while groups are added around it. */
const activeKey = ref<string | null>(null)
const openFilterId = ref<string | null>(null)
const editingOption = ref<FilterOption<unknown> | null>(null)
let albumsRequested = false

/** The filters offered as buttons and suggested first, in that order. */
const pickerFilterIds = [placesFilterId, tagsFilterId, dateRangeFilterId]

const searchFilters = computed(() => pickerFilterIds
	.map((id) => filters.find((filter) => filter.id === id))
	.filter((filter) => filter !== undefined) as PhotosFilter<unknown>[])

// A filter without anything to pick, like the tags when none is used, gets no button.
const pickerFilters = computed(() => searchFilters.value.filter((filter) => optionsByFilter.value[filter.id]?.length !== 0))

const hasSelectedFilters = computed(() => Object.values(props.selectedFilters).some((values) => values.length > 0))
const filterButtonsShown = computed(() => hasFocus.value || openFilterId.value !== null || hasSelectedFilters.value)

const albums = computed(() => Object.values(albumsStore.albums).map((album) => ({
	name: album.basename,
	imgSrc: album.attributes['last-photo'] === -1
		? undefined
		: generateUrl(`/apps/photos/api/v1/preview/${album.attributes['last-photo']}?x=${64}&y=${64}`),
})))

const groups = computed<SearchGroup[]>(() => {
	if (query.value.trim() === '') {
		return []
	}

	const nameFilter = filters.find((filter) => filter.id === nameFilterId)
	return [
		...searchFilters.value.map((filter) => getFilterGroup(filter, optionsByFilter.value[filter.id] ?? [], query.value, optionIsSelected)),
		getAlbumGroup(t('photos', 'Albums'), imageAlbumSvg, albums.value, query.value),
		nameFilter === undefined ? null : getFilterGroup(nameFilter, [], query.value, optionIsSelected),
	].filter((group) => group !== null)
})

const entries = computed(() => groups.value.flatMap((group) => group.entries))
const activeEntry = computed<SearchEntry | undefined>(() => entries.value.find((entry) => entry.key === activeKey.value))
const suggestionsShown = computed(() => hasFocus.value && openFilterId.value === null && entries.value.length > 0)

// Typing replaces the list of a filter button by the suggestions.
watch(query, (value) => {
	activeKey.value = null
	if (value !== '') {
		openFilterId.value = null
		editingOption.value = null
	}
})

/**
 * @param entry - An entry of the suggestions
 */
function getEntryId(entry: SearchEntry): string {
	return `${listId}-option-${entries.value.indexOf(entry)}`
}

/**
 * The options that change, like the tags, are loaded again each time the
 * search gets the focus. The albums are only listed once it is used.
 */
function handleFocusIn(): void {
	if (!hasFocus.value) {
		loadChangingOptions()
	}
	hasFocus.value = true
	if (!albumsRequested) {
		fetchAlbums()
	}
}

/**
 * Asked again on the next focus if the request failed, unless there are no albums.
 */
async function fetchAlbums(): Promise<void> {
	albumsRequested = true
	await fetchCollections(albumsPrefix, albumsExtraProps)
	if (errorFetchingCollections.value !== null && errorFetchingCollections.value !== 404) {
		albumsRequested = false
	}
}

/**
 * Checked once the focus settled: an element of the search that is replaced
 * while it has the focus, like the list of a filter button by its second
 * level, loses it before the new one takes it.
 */
function handleFocusOut(): void {
	setTimeout(() => {
		if (!container.value?.contains(document.activeElement)) {
			hasFocus.value = false
			openFilterId.value = null
			editingOption.value = null
		}
	})
}

/**
 * @param filterId - The filter whose button was used
 * @param open - Whether its list is to be shown
 */
function setOpenFilter(filterId: string, open: boolean): void {
	openFilterId.value = open ? filterId : null
	editingOption.value = null
	if (open) {
		loadChangingOptions()
	}
}

/**
 * @param option - The option picked in the list of a filter button
 */
function toggleOption(option: FilterOption<unknown>): void {
	const selectedValue = getSelectedValue(option)
	if (selectedValue === undefined) {
		selectOption(option)
	} else {
		emit('deselectFilter', { filterId: option.filterId, value: selectedValue })
	}
}

/**
 * @param option - An option with the value its editor gave
 */
function submitEditedOption(option: FilterOption<unknown>): void {
	emit('selectFilter', option)
	openFilterId.value = null
	editingOption.value = null
}

/**
 * A suggestion with an editor opens it in the list of its filter button.
 *
 * @param entry - The picked suggestion
 */
function pick(entry: SearchEntry): void {
	query.value = ''
	if (entry.albumName !== undefined) {
		router.push({ name: 'albumsContent', params: { albumName: entry.albumName } })
	} else if (entry.option?.editor !== undefined) {
		openFilterId.value = entry.option.filterId
		editingOption.value = entry.option
	} else if (entry.option !== undefined) {
		selectOption(entry.option)
	}
}

/**
 * Enter picks the highlighted suggestion, or else searches the file names.
 *
 * @param event - Key pressed in the search field
 */
function handleKeydown(event: KeyboardEvent): void {
	// The key confirms the text of an input method rather than the search.
	if (event.isComposing) {
		return
	}

	const activeIndex = activeEntry.value === undefined ? -1 : entries.value.indexOf(activeEntry.value)
	switch (event.key) {
		case 'ArrowDown':
			activeKey.value = entries.value[Math.min(activeIndex + 1, entries.value.length - 1)]?.key ?? null
			break
		case 'ArrowUp':
			activeKey.value = activeIndex <= 0 ? null : entries.value[activeIndex - 1]!.key
			break
		case 'Enter': {
			const entry = activeEntry.value ?? entries.value.find((entry) => entry.option?.filterId === nameFilterId)
			if (entry !== undefined) {
				pick(entry)
			}
			break
		}
		case 'Escape':
			if (query.value === '') {
				return
			}
			query.value = ''
			break
		default:
			return
	}

	event.preventDefault()
	event.stopPropagation()
	if (activeEntry.value !== undefined) {
		document.getElementById(getEntryId(activeEntry.value))?.scrollIntoView({ block: 'nearest' })
	}
}
</script>

<style lang="scss" scoped>
.photos-search {
	display: flex;
	flex-direction: column;
	gap: calc(var(--default-grid-baseline) * 2);
	padding: calc(var(--default-grid-baseline) * 2) calc(var(--default-grid-baseline) * 2) 0;
}

.photos-search__field,
.photos-search__filters {
	position: relative;
}

.photos-search__filters {
	display: flex;
	flex-wrap: wrap;
	gap: var(--default-grid-baseline);
}

.photos-search__panel {
	position: absolute;
	inset-inline: 0;
	top: calc(100% + var(--default-grid-baseline));
	z-index: 1000;
	max-height: min(480px, 60vh);
	overflow-y: auto;
	padding: var(--default-grid-baseline);
	border-radius: var(--border-radius-large);
	background-color: var(--color-main-background);
	box-shadow: 0 2px 8px var(--color-box-shadow);
}

.photos-search__heading {
	padding: calc(var(--default-grid-baseline) * 2) calc(var(--default-grid-baseline) * 2) var(--default-grid-baseline);
}

.photos-search__option {
	display: flex;
	align-items: center;
	gap: calc(var(--default-grid-baseline) * 3);
	min-height: var(--default-clickable-area);
	padding-inline: calc(var(--default-grid-baseline) * 2);
	border-radius: var(--border-radius-element);
	cursor: pointer;

	// The server styles give their own cursor to every span and image.
	:deep(*) {
		cursor: inherit;
	}

	&--active {
		background-color: var(--color-background-hover);
	}
}

.photos-search__preview {
	width: 30px;
	height: 30px;
	flex-shrink: 0;
	border-radius: var(--border-radius-small);
	object-fit: cover;
}

.photos-search__label {
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
</style>
