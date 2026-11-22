<!--
  - SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<template>
	<!-- Errors handlers -->
	<div v-if="errorFetchingFiles" class="timeline__empty-content">
		<NcEmptyContent
			v-if="errorFetchingFiles === 404"
			:name="t('photos', 'One of the source folders does not exist')">
			<template #icon>
				<FolderAlertOutline />
			</template>
			<template #action>
				<PhotosSourceLocationsSettings

					class="timeline__update_source_directory" />
			</template>
		</NcEmptyContent>
		<NcEmptyContent v-else :name="t('photos', 'An error occurred')">
			<template #icon>
				<AlertCircleOutline />
			</template>
		</NcEmptyContent>
	</div>

	<div v-else class="timeline">
		<!-- Header -->
		<HeaderNavigation
			ref="headerNavigation"
			key="navigation"
			path="/"
			:title="title"
			:rootTitle="title"
			@refresh="resetFetchFilesState">
			<div class="timeline__header__left">
				<!-- TODO: UploadPicker -->
				<NcActions
					v-if="selectedFileIds.length === 0"
					:aria-label="t('photos', 'Change tile density')"
					:menuName="isMobile ? undefined : t('photos', 'Density')"
					data-cy-header-action="density">
					<template #icon>
						<ViewGridOutline :size="20" />
					</template>
					<NcActionRadio
						name="photos-density"
						value="small"
						:modelValue="gridDensity"
						@update:modelValue="setGridDensity">
						{{ t('photos', 'Small tiles') }}
					</NcActionRadio>
					<NcActionRadio
						name="photos-density"
						value="medium"
						:modelValue="gridDensity"
						@update:modelValue="setGridDensity">
						{{ t('photos', 'Default') }}
					</NcActionRadio>
					<NcActionRadio
						name="photos-density"
						value="large"
						:modelValue="gridDensity"
						@update:modelValue="setGridDensity">
						{{ t('photos', 'Large tiles') }}
					</NcActionRadio>
				</NcActions>

				<NcButton
					v-if="selectedFileIds.length === 0 && fetchedFileIds.length > 0"
					:aria-label="t('photos', 'Start slideshow')"
					data-cy-header-action="slideshow"
					@click="startSlideshow">
					<template #icon>
						<Play :size="20" />
					</template>
					<template v-if="!isMobile" #default>
						{{ t('photos', 'Slideshow') }}
					</template>
				</NcButton>

				<NcButton
					v-if="selectedFileIds.length === 0 && hasActiveFilters(selectedFilters)"
					:aria-label="t('photos', 'Save as smart album')"
					data-cy-header-action="save-smart-album"
					@click="saveAsSmartAlbum">
					<template v-if="!isMobile" #default>
						{{ t('photos', 'Save as smart album') }}
					</template>
					<template #icon>
						<ImageSearchOutline />
					</template>
				</NcButton>

				<NcButton
					v-if="selectedFileIds.length === 0"
					ref="newAlbumButton"
					:aria-label="createAlbumButtonLabel"
					data-cy-header-action="create-album"
					@click="showAlbumCreationForm = true">
					<template v-if="!isMobile" #default>
						{{ createAlbumButtonLabel }}
					</template>
					<template #icon>
						<PlusBoxMultipleOutline />
					</template>
				</NcButton>

				<template v-else>
					<NcButton
						:closeAfterClick="true"
						variant="primary"
						:aria-label="t('photos', 'Add to album')"
						data-cy-header-action="add-to-album"
						@click="showAlbumPicker = true">
						<template #icon>
							<Plus />
						</template>
						<template v-if="!isMobile" #default>
							{{ t('photos', 'Add to album') }}
						</template>
					</NcButton>

					<NcButton
						v-if="selectedFileIds.length > 0"
						:aria-label="t('photos', 'Select all')"
						data-cy-header-action="select-all"
						@click="selectAll">
						<template #icon>
							<SelectAll />
						</template>
						<template v-if="!isMobile" #default>
							{{ t('photos', 'Select all') }}
						</template>
					</NcButton>

					<NcButton
						v-if="selectedFileIds.length > 0"
						:aria-label="t('photos', 'Unselect all')"
						data-cy-header-action="unselect-all"
						@click="resetSelection">
						<template #icon>
							<Close />
						</template>
						<template v-if="!isMobile" #default>
							{{ t('photos', 'Unselect all') }}
						</template>
					</NcButton>

					<NcActions :aria-label="t('photos', 'Open actions menu')">
						<NcActionButton
							data-cy-header-action="download-selection"
							:closeAfterClick="true"
							:aria-label="t('photos', 'Download selected files')"
							@click="downloadSelectedFiles">
							{{ t('photos', 'Download selected files') }}

							<template #icon>
								<DownloadOutline />
							</template>
						</NcActionButton>

						<NcActionButton
							v-if="shouldFavoriteSelection"
							:closeAfterClick="true"
							:aria-label="t('photos', 'Mark selection as favorite')"
							@click="favoriteSelection">
							{{ t('photos', 'Add selection to favorites') }}
							<template #icon>
								<StarOutline />
							</template>
						</NcActionButton>
						<NcActionButton
							v-else
							:closeAfterClick="true"
							:aria-label="t('photos', 'Remove selection from favorites')"
							@click="unFavoriteSelection">
							{{ t('photos', 'Remove selection from favorites') }}
							<template #icon>
								<Star />
							</template>
						</NcActionButton>

						<NcActionButton
							:closeAfterClick="true"
							:aria-label="t('photos', 'Delete selection')"
							data-cy-header-action="delete-selection"
							@click="deleteSelection">
							{{ t('photos', 'Delete selection') }}
							<template #icon>
								<DeleteOutline />
							</template>
						</NcActionButton>
					</NcActions>
				</template>
			</div>
		</HeaderNavigation>

		<FilesListViewer
			ref="fileList"
			:containerElement="appContent"
			class="timeline__file-list"
			:class="{ 'timeline__file-list--with-scrubber': monthsList.length > 1 }"
			:fileIdsBySection="fileIdsByMonth"
			:sections="monthsList"
			:loading="loadingFiles"
			:baseHeight="tileBaseHeight"
			:topInset="headerHeight"
			:emptyMessage="emptyState.name"
			:emptyDescription="emptyState.description"
			:selectable="true"
			:selectionActive="selectedFileIds.length > 0"
			@needContent="getContent"
			@currentSection="(month) => currentMonth = month"
			@selectRectangle="onFileSelectRectangle"
			@selectAll="selectAll">
			<template v-if="onlyFavorites" #emptyIcon>
				<StarOutline />
			</template>
			<template #default="{ file, isHeader }">
				<h2
					v-if="isHeader"
					:id="`file-picker-section-header-${file.id}`"
					class="section-header">
					<b>{{ formatMonth(file.id) }}</b>
					{{ formatYear(file.id) }}
				</h2>
				<FileComponent
					v-else
					:file="files[file.id]"
					:allowSelection="true"
					:burstCount="burstCount(file.id)"
					:selected="selection[file.id] === true"
					@click="openViewer"
					@selectToggled="onFileSelectToggle"
					@deleted="onPhotoDeleted" />
			</template>
		</FilesListViewer>

		<!-- Drag-to-jump date navigation, hidden when there is only one
			month - there is nothing to scrub then. -->
		<DateScrubber
			:months="monthsList"
			:monthCounts="monthCounts"
			:currentMonth="scrubberMonth"
			@jump="onScrubberJump" />

		<NcModal
			v-if="showAlbumCreationForm"
			key="albumCreationForm"
			labelId="new-album-form"
			:setReturnFocus="newAlbumButton?.$el"
			@close="showAlbumCreationForm = false">
			<h2 class="timeline__heading">
				{{ t('photos', 'New album') }}
			</h2>
			<AlbumForm :filtersValue="selectedFilters" @done="handleFormCreationDone" />
		</NcModal>

		<NcModal
			v-if="showAlbumPicker"
			key="albumPicker"
			labelId="album-picker"
			@close="showAlbumPicker = false">
			<AlbumPicker @albumPicked="addSelectionToAlbum" />
		</NcModal>
	</div>
</template>

<script setup lang="ts">
import type { Collection } from '../services/collectionFetcher.ts'
import type { Album } from '../store/albums.ts'
import type { PhotoTarget } from '../utils/fileUtils.ts'

import { showError } from '@nextcloud/dialogs'
import { subscribe, unsubscribe } from '@nextcloud/event-bus'
import { t } from '@nextcloud/l10n'
import { getViewer } from '@nextcloud/viewer'
import { useIsMobile } from '@nextcloud/vue/composables/useIsMobile'
import { spawnDialog } from '@nextcloud/vue/functions/dialog'
import { storeToRefs } from 'pinia'
import { computed, onMounted, onUnmounted, ref, useTemplateRef, watch } from 'vue'
import { onBeforeRouteLeave, useRouter } from 'vue-router'
import NcActionButton from '@nextcloud/vue/components/NcActionButton'
import NcActionRadio from '@nextcloud/vue/components/NcActionRadio'
import NcActions from '@nextcloud/vue/components/NcActions'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcEmptyContent from '@nextcloud/vue/components/NcEmptyContent'
import NcModal from '@nextcloud/vue/components/NcModal'
import AlertCircleOutline from 'vue-material-design-icons/AlertCircleOutline.vue'
import Close from 'vue-material-design-icons/Close.vue'
import FolderAlertOutline from 'vue-material-design-icons/FolderAlertOutline.vue'
import ImageSearchOutline from 'vue-material-design-icons/ImageSearchOutline.vue'
import Play from 'vue-material-design-icons/Play.vue'
import Plus from 'vue-material-design-icons/Plus.vue'
import PlusBoxMultipleOutline from 'vue-material-design-icons/PlusBoxMultipleOutline.vue'
import SelectAll from 'vue-material-design-icons/SelectAll.vue'
import Star from 'vue-material-design-icons/Star.vue'
import StarOutline from 'vue-material-design-icons/StarOutline.vue'
import DeleteOutline from 'vue-material-design-icons/TrashCanOutline.vue'
import DownloadOutline from 'vue-material-design-icons/TrayArrowDown.vue'
import ViewGridOutline from 'vue-material-design-icons/ViewGridOutline.vue'
import AlbumForm from '../components/Albums/AlbumForm.vue'
import AlbumPicker from '../components/Albums/AlbumPicker.vue'
import DateScrubber from '../components/DateScrubber.vue'
import FileComponent from '../components/FileComponent.vue'
import FilesListViewer from '../components/FilesListViewer.vue'
import HeaderNavigation from '../components/HeaderNavigation.vue'
import PhotosSourceLocationsSettings from '../components/Settings/PhotosSourceLocationsSettings.vue'
import SmartAlbumNameDialog from '../components/SmartAlbums/SmartAlbumNameDialog.vue'
import { useFetchFiles } from '../composables/useFetchFiles.ts'
import { useFilesByMonth } from '../composables/useFilesByMonth.ts'
import { useFilesSelection } from '../composables/useFilesSelection.ts'
import { useGridDensity } from '../composables/useGridDensity.ts'
import { allMimes } from '../services/AllowedMimes.ts'
import { downloadFiles } from '../services/downloadFiles.ts'
import { logger } from '../services/logger.ts'
import { photosFilters } from '../services/PhotosFilters/index.ts'
import { useCollectionsStore } from '../store/collections.ts'
import { useFilesStore } from '../store/files.ts'
import { useFilterStore } from '../store/filters.ts'
import { hasActiveFilters, pickActiveFilters, useSmartAlbumsStore } from '../store/smartAlbums.ts'
import { configChangedEvent } from '../store/userConfig.ts'
import { formatMonth, formatYear } from '../utils/dateUtils.ts'

const props = withDefaults(defineProps<{
	onlyFavorites?: boolean
	mimesType?: string[]
	onThisDay?: boolean
	smartAlbumId?: string
	rootTitle: string
}>(), {
	onlyFavorites: false,
	mimesType: () => allMimes,
	onThisDay: false,
	smartAlbumId: undefined,
})

const router = useRouter()
const isMobile = useIsMobile()

/** What is shown when the view has no photo or video. */
const emptyState = computed<{ name: string, description: string }>(() => {
	if (props.onlyFavorites) {
		return {
			name: t('photos', 'No favorites yet'),
			description: t('photos', 'Photos and videos you mark as favorite show up here'),
		}
	}

	return {
		name: t('photos', 'No photos or videos in here'),
		description: t('photos', 'Photos and videos of your media folders show up here'),
	}
})

const collectionsStore = useCollectionsStore()
const filesStore = useFilesStore()
const filtersStore = useFilterStore()
const { selectedFilters, filtersQuery } = storeToRefs(filtersStore)
const smartAlbumsStore = useSmartAlbumsStore()

const { gridDensity, tileBaseHeight, setGridDensity } = useGridDensity()
const { fetchFiles, resetFetchFilesState, fetchedFileIds, loadingFiles, errorFetchingFiles } = useFetchFiles()

const newAlbumButton = useTemplateRef<InstanceType<typeof NcButton>>('newAlbumButton')
const fileList = useTemplateRef<InstanceType<typeof FilesListViewer>>('fileList')
const headerNavigation = useTemplateRef<InstanceType<typeof HeaderNavigation>>('headerNavigation')
// Height of the header, which stays stuck above the grid while it scrolls.
const headerHeight = ref(0)
let headerObserver: ResizeObserver | undefined

const showAlbumCreationForm = ref(false)
const showAlbumPicker = ref(false)
const appContent = document.getElementById('app-content-vue')
// Month section at the top of the grid, or the one picked in the
// DateScrubber while the grid scrolls to it.
const currentMonth = ref('')

const files = computed(() => filesStore.files)

// Photos taken in one go are shown as a single tile of the timeline, and are
// reachable from the viewer it opens.
const { fileIdsByMonthUngrouped, burstStacks, fileIdsByMonth, monthsList } = useFilesByMonth(fetchedFileIds, files, true)

// Selecting the tile of a run selects every photo of it: the photos folded
// into it have no tile of their own to be picked from, and favoriting,
// downloading or deleting a part of a burst would silently leave the rest
// behind.
const { selection, selectedFileIds, onFileSelectToggle, onFileSelectRectangle, selectAll, onUncheckFiles, resetSelection } = useFilesSelection(
	() => monthsList.value.flatMap((month) => fileIdsByMonth.value[month]),
	(fileId) => burstStacks.value[fileId]?.memberIds ?? [fileId],
)

const shouldFavoriteSelection = computed<boolean>(() => {
	// Favorite all selection if at least one file is not in the favorites.
	return selectedFileIds.value.some((fileId) => files.value[fileId].attributes.favorite === 0)
})

// Photos of the timeline that are loaded, in the order they are shown.
const timelinePhotos = computed(() => fetchedFileIds.value
	.map((fileId) => files.value[fileId])
	.filter((file) => file !== undefined))

// Photo count per month, drives the density ticks of the scrubber. Counted
// before the folding, so a month of bursts reads as dense as it is.
const monthCounts = computed<Record<string, number>>(() => {
	const entries = Object.entries(fileIdsByMonthUngrouped.value)
	return Object.fromEntries(entries.map(([month, fileIds]) => [month, fileIds.length]))
})

// The month the thumb of the scrubber sits on: the newest one while the grid
// has not reported a month, or after the reported month was unloaded.
const scrubberMonth = computed<string>(() => monthsList.value.includes(currentMonth.value)
	? currentMonth.value
	: monthsList.value[0] ?? '')

const createAlbumButtonLabel = computed(() => {
	if (Object.values(selectedFilters.value).some((values) => values.length > 0)) {
		return t('photos', 'Create new album from filters')
	} else {
		return t('photos', 'Create new album')
	}
})

const smartAlbum = computed(() => props.smartAlbumId === undefined ? undefined : smartAlbumsStore.getSmartAlbum(props.smartAlbumId))

const title = computed(() => smartAlbum.value?.name ?? props.rootTitle)

// Opening a smart album selects its filters, the timeline then fetches
// the photos currently matching them.
watch(() => props.smartAlbumId, (smartAlbumId) => {
	if (smartAlbumId === undefined) {
		return
	}

	if (smartAlbum.value === undefined) {
		router.replace({ name: 'all_media' })
		return
	}

	const savedFilters = pickActiveFilters(smartAlbum.value.filters)
	for (const filter of photosFilters) {
		selectedFilters.value[filter.id] = savedFilters[filter.id] ?? []
	}
}, { immediate: true })

watch(filtersQuery, () => {
	resetFetchFilesState()
	getContent()
})

async function favoriteSelection(): Promise<void> {
	await filesStore.toggleFavoriteForFiles(selectedFileIds.value, 1)
}

async function unFavoriteSelection(): Promise<void> {
	await filesStore.toggleFavoriteForFiles(selectedFileIds.value, 0)
}

function getContent() {
	fetchFiles({
		mimesType: props.mimesType,
		onThisDay: props.onThisDay,
		onlyFavorites: props.onlyFavorites,
		extraFilters: filtersQuery.value,
	})
}

function onScrubberJump(month: string) {
	fileList.value?.scrollToSection(month)
}

/**
 * Measure the header, and keep measuring it while it is rendered.
 *
 * @param element - The header, undefined while it is not rendered
 */
function observeHeader(element: HTMLElement | undefined) {
	headerObserver?.disconnect()
	if (element !== undefined) {
		headerObserver?.observe(element)
	}
}

watch(() => headerNavigation.value?.$el as HTMLElement | undefined, observeHeader)

// How many photos the tile of a photo stands for, one being itself.
function burstCount(fileId: string): number {
	return burstStacks.value[fileId]?.memberIds.length ?? 1
}

function openViewer(fileId: number) {
	// A tile standing for a run of photos hands the viewer that run alone, so
	// flipping through it stays inside the burst rather than leaving it for the
	// rest of the timeline. Every other tile hands it the whole grid.
	const fileIds = burstStacks.value[fileId]?.memberIds
		?? Object.values(fileIdsByMonth.value).flat()

	getViewer().open(
		fileIds
			.map((id) => files.value[id])
			.filter((file) => file !== undefined),
		files.value[fileId],
		{ enableSidebar: true },
	)
}

function startSlideshow() {
	getViewer().open(timelinePhotos.value, timelinePhotos.value[0], { enableSidebar: true, startSlideshow: true })
}

async function addSelectionToAlbum(album: Album) {
	showAlbumPicker.value = false
	await collectionsStore.addFilesToCollection(album.root + album.path, selectedFileIds.value)
}

// The photo is already gone from the store, it only has to leave the
// list of the photos this timeline fetched.
function onPhotoDeleted(photo: PhotoTarget) {
	onUncheckFiles([photo.fileid.toString()])
	fetchedFileIds.value = fetchedFileIds.value.filter((fileId) => fileId !== photo.fileid)
}

async function deleteSelection() {
	// Need to store the file ids so it is not changed before the deleteFiles call.
	const fileIds = selectedFileIds.value
	onUncheckFiles(fileIds)
	fetchedFileIds.value = fetchedFileIds.value.filter((fileid) => !fileIds.includes(fileid.toString()))
	await filesStore.deleteFiles(fileIds)
}

function handleUserConfigChange({ key }: { key: string }) {
	if (key === 'photosSourceFolders') {
		resetFetchFilesState()
	}
}

async function saveAsSmartAlbum() {
	const name = await spawnDialog(SmartAlbumNameDialog)
	if (name === undefined) {
		return
	}

	try {
		const smartAlbum = await smartAlbumsStore.createSmartAlbum(name, selectedFilters.value)
		router.push({ name: 'smartAlbum', params: { smartAlbumId: smartAlbum.id } })
	} catch (error) {
		logger.error('Could not save the smart album', { error })
		showError(t('photos', 'Could not save the smart album'))
	}
}

function handleFormCreationDone({ album }: { album: Collection }) {
	showAlbumCreationForm.value = false
	router.push(`/albums/${album.basename}`)
}

function downloadSelectedFiles() {
	const fileIds = selectedFileIds.value
	onUncheckFiles(fileIds)
	downloadFiles(fileIds.map((fileId) => files.value[fileId]))
}

onBeforeRouteLeave(() => {
	appContent?.scrollTo(0, 0)
	Object.keys(selectedFilters.value).forEach((key) => {
		selectedFilters.value[key] = []
	})
})

onMounted(() => {
	subscribe(configChangedEvent, handleUserConfigChange)
	headerObserver = new ResizeObserver(([entry]) => {
		headerHeight.value = entry.target.getBoundingClientRect().height
	})
	observeHeader(headerNavigation.value?.$el)
})

onUnmounted(() => {
	unsubscribe(configChangedEvent, handleUserConfigChange)
	headerObserver?.disconnect()
})
</script>

<style lang="scss" scoped>
.timeline {
	display: flex;
	flex-direction: column;

	&__empty-content {
		height: 100%;

		.empty-content {
			height: 100%;
		}

		.timeline__update_source_directory {
			align-items: center;

			:deep(.folder) {
				min-width: unset;
			}
		}
	}

	&__header {
		&__left {
			display: flex;
			flex-wrap: wrap;
			gap: 4px;
		}
	}

	&__filters {
		padding: 16px 64px;
	}

	&__heading {
		padding: calc(var(--default-grid-baseline) * 4);
		margin-bottom: 0px;
		padding-bottom: 0px;
	}

	&__file-list {
		padding: 0 64px;

		// The end side leaves room for the year labels of the date scrubber,
		// which hides itself below the same height.
		&--with-scrubber {
			@media (min-height: 481px) {
				padding-inline-end: 96px;
			}
		}

		@media only screen and (max-width: 1200px) {
			padding: 0 4px;
		}

		:deep(.files-list-viewer__section-header) {
			top: var(--photos-navigation-height);
		}
	}
}
</style>
