<!--
  - SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<template>
	<NcContent appName="photos">
		<NcAppNavigation :aria-label="t('photos', 'Photos')">
			<template v-if="isTimelineView" #search>
				<NcTextField
					v-model="searchTerm"
					class="app-navigation__search"
					:label="t('photos', 'Search by file name')"
					:showTrailingButton="searchTerm.length > 0"
					:trailingButtonLabel="t('photos', 'Clear search')"
					@trailingButtonClick="searchTerm = ''">
					<template #icon>
						<Magnify :size="20" />
					</template>
				</NcTextField>
				<PhotosFiltersInput
					:selectedFilters="selectedFilters"
					@selectFilter="selectFilter" />
				<PhotosFiltersDisplay
					:selectedFilters="selectedFilters"
					@deselectFilter="deselectFilter" />
			</template>

			<template #list>
				<NcAppNavigationItem
					:to="{ name: 'all_media' }"
					:name="t('photos', 'All media')"
					class="app-navigation__all_media"
					data-id-app-nav-item="all-media">
					<template #icon="{ active }">
						<ImageIcon v-if="active" :size="20" />
						<ImageOutline v-else :size="20" />
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					to="/photos"
					:name="t('photos', 'Photos')"
					data-id-app-nav-item="photos">
					<template #icon="{ active }">
						<CameraIcon v-if="active" :size="20" />
						<CameraOutline v-else :size="20" />
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					to="/videos"
					:name="t('photos', 'Videos')"
					data-id-app-nav-item="videos">
					<template #icon="{ active }">
						<VideoIcon v-if="active" :size="20" />
						<VideoOutline v-else :size="20" />
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					:to="{ name: 'albums' }"
					:name="t('photos', 'Albums')"
					data-id-app-nav-item="albums">
					<template #icon="{ active }">
						<ImageMultiple v-if="active" :size="20" />
						<ImageMultipleOutline v-else :size="20" />
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					:to="{ name: 'sharedAlbums' }"
					:name="t('photos', 'Collaborative albums')"
					data-id-app-nav-item="sharedalbums">
					<template #icon="{ active }">
						<AccountGroup v-if="active" :size="20" />
						<AccountGroupOutline v-else :size="20" />
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					v-for="smartAlbum in smartAlbums"
					:key="smartAlbum.id"
					:to="{ name: 'smartAlbum', params: { smartAlbumId: smartAlbum.id } }"
					:name="smartAlbum.name"
					editable
					:editLabel="t('photos', 'Rename smart album')"
					data-id-app-nav-item="smart-album"
					@update:name="renameSmartAlbum(smartAlbum.id, $event)">
					<template #icon="{ active }">
						<ImageSearch v-if="active" :size="20" />
						<ImageSearchOutline v-else :size="20" />
					</template>
					<template #actions>
						<NcActionButton closeAfterClick @click="deleteSmartAlbum(smartAlbum.id)">
							<template #icon>
								<TrashCanOutline :size="20" />
							</template>
							{{ t('photos', 'Delete smart album') }}
						</NcActionButton>
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					v-if="showPeopleMenuEntry"
					:to="{ name: 'faces' }"
					:name="t('photos', 'People')"
					data-id-app-nav-item="faces">
					<template #icon="{ active }">
						<AccountBoxMultiple v-if="active" :size="20" />
						<AccountBoxMultipleOutline v-else :size="20" />
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					:to="{ name: 'folders' }"
					:name="t('photos', 'Folders')"
					data-id-app-nav-item="folders">
					<template #icon="{ active }">
						<Folder v-if="active" :size="20" />
						<FolderOutline v-else :size="20" />
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					to="/favorites"
					:name="t('photos', 'Favorites')"
					data-id-app-nav-item="favorites">
					<template #icon="{ active }">
						<Star v-if="active" :size="20" />
						<StarOutline v-else :size="20" />
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					:to="{ name: 'thisday' }"
					:name="t('photos', 'On this day')"
					data-id-app-nav-item="this-day">
					<template #icon="{ active }">
						<CalendarToday v-if="active" :size="20" />
						<CalendarTodayOutline v-else :size="20" />
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					:to="{ name: 'memories' }"
					:name="t('photos', 'Memories')"
					data-id-app-nav-item="memories">
					<template #icon>
						<TimelapseIcon :size="20" />
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					:to="{ name: 'shared' }"
					:name="t('photos', 'Shared with you')"
					data-id-app-nav-item="shared">
					<template #icon="{ active }">
						<ShareVariant v-if="active" :size="20" />
						<ShareVariantOutline v-else :size="20" />
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					v-if="areTagsInstalled"
					:to="{ name: 'tags' }"
					:name="t('photos', 'Tags')"
					data-id-app-nav-item="tags">
					<template #icon="{ active }">
						<Tag v-if="active" :size="20" />
						<TagOutline v-else :size="20" />
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					:to="{ name: 'places' }"
					:name="t('photos', 'Places')"
					data-id-app-nav-item="places">
					<template #icon="{ active }">
						<MapMarker v-if="active" :size="20" />
						<MapMarkerOutline v-else :size="20" />
					</template>
				</NcAppNavigationItem>
				<NcAppNavigationItem
					:to="{ name: 'map' }"
					:name="t('photos', 'Map')"
					data-id-app-nav-item="map">
					<template #icon="{ active }">
						<MapIcon v-if="active" :size="20" />
						<MapOutline v-else :size="20" />
					</template>
				</NcAppNavigationItem>
			</template>
			<template #footer>
				<div class="app-navigation__footer">
					<NcButton
						variant="tertiary"
						alignment="start"
						wide
						@click="showSettings">
						<template #icon>
							<CogOutline :size="20" />
						</template>
						{{ t('photos', 'Photos settings') }}
					</NcButton>
				</div>
			</template>
		</NcAppNavigation>
		<NcAppContent>
			<RouterView />

			<!-- svg img loading placeholder (linked to the File component) -->
			<!-- eslint-disable-next-line vue/no-v-html (because it's an SVG file) -->
			<span class="hidden-visually" role="none" v-html="svgplaceholder" />
			<!-- eslint-disable-next-line vue/no-v-html (because it's an SVG file) -->
			<span class="hidden-visually" role="none" v-html="imgplaceholder" />
			<!-- eslint-disable-next-line vue/no-v-html (because it's an SVG file) -->
			<span class="hidden-visually" role="none" v-html="videoplaceholder" />
		</NcAppContent>

		<!-- Main settings Modal-->
		<SettingsDialog v-model:open="openedSettings" />
	</NcContent>
</template>

<script setup lang="ts">
import type { Node } from '@nextcloud/files'
import type { FilterOption } from './services/PhotosFilters/PhotosFilter.ts'

import { getCurrentUser } from '@nextcloud/auth'
import { showError } from '@nextcloud/dialogs'
import { subscribe, unsubscribe } from '@nextcloud/event-bus'
import { getSidebar } from '@nextcloud/files'
import { loadState } from '@nextcloud/initial-state'
import { t } from '@nextcloud/l10n'
import { generateUrl } from '@nextcloud/router'
import debounce from 'debounce'
import { storeToRefs } from 'pinia'
import { computed, onBeforeMount, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import NcActionButton from '@nextcloud/vue/components/NcActionButton'
import NcAppContent from '@nextcloud/vue/components/NcAppContent'
import NcAppNavigation from '@nextcloud/vue/components/NcAppNavigation'
import NcAppNavigationItem from '@nextcloud/vue/components/NcAppNavigationItem'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcContent from '@nextcloud/vue/components/NcContent'
import NcTextField from '@nextcloud/vue/components/NcTextField'
import AccountBoxMultiple from 'vue-material-design-icons/AccountBoxMultiple.vue'
import AccountBoxMultipleOutline from 'vue-material-design-icons/AccountBoxMultipleOutline.vue'
import AccountGroup from 'vue-material-design-icons/AccountGroup.vue'
import AccountGroupOutline from 'vue-material-design-icons/AccountGroupOutline.vue'
import CalendarToday from 'vue-material-design-icons/CalendarToday.vue'
import CalendarTodayOutline from 'vue-material-design-icons/CalendarTodayOutline.vue'
import CameraIcon from 'vue-material-design-icons/Camera.vue'
import CameraOutline from 'vue-material-design-icons/CameraOutline.vue'
import CogOutline from 'vue-material-design-icons/CogOutline.vue'
import Folder from 'vue-material-design-icons/Folder.vue'
import FolderOutline from 'vue-material-design-icons/FolderOutline.vue'
import ImageIcon from 'vue-material-design-icons/Image.vue'
import ImageMultiple from 'vue-material-design-icons/ImageMultiple.vue'
import ImageMultipleOutline from 'vue-material-design-icons/ImageMultipleOutline.vue'
import ImageOutline from 'vue-material-design-icons/ImageOutline.vue'
import ImageSearch from 'vue-material-design-icons/ImageSearch.vue'
import ImageSearchOutline from 'vue-material-design-icons/ImageSearchOutline.vue'
import Magnify from 'vue-material-design-icons/Magnify.vue'
import MapIcon from 'vue-material-design-icons/Map.vue'
import MapMarker from 'vue-material-design-icons/MapMarker.vue'
import MapMarkerOutline from 'vue-material-design-icons/MapMarkerOutline.vue'
import MapOutline from 'vue-material-design-icons/MapOutline.vue'
import ShareVariant from 'vue-material-design-icons/ShareVariant.vue'
import ShareVariantOutline from 'vue-material-design-icons/ShareVariantOutline.vue'
import Star from 'vue-material-design-icons/Star.vue'
import StarOutline from 'vue-material-design-icons/StarOutline.vue'
import Tag from 'vue-material-design-icons/Tag.vue'
import TagOutline from 'vue-material-design-icons/TagOutline.vue'
import TimelapseIcon from 'vue-material-design-icons/Timelapse.vue'
import TrashCanOutline from 'vue-material-design-icons/TrashCanOutline.vue'
import VideoIcon from 'vue-material-design-icons/Video.vue'
import VideoOutline from 'vue-material-design-icons/VideoOutline.vue'
import PhotosFiltersDisplay from './components/PhotosFilters/PhotosFiltersDisplay.vue'
import PhotosFiltersInput from './components/PhotosFilters/PhotosFiltersInput.vue'
import SettingsDialog from './components/Settings/SettingsDialog.vue'
import svgplaceholder from './assets/file-placeholder.svg'
import imgplaceholder from './assets/image.svg'
import videoplaceholder from './assets/video.svg'
import { areTagsInstalled } from './services/AreTagsInstalled.ts'
import { isAppStoreEnabled } from './services/IsAppStoreEnabled.ts'
import { isRecognizeInstalled } from './services/IsRecognizeInstalled.ts'
import { logger } from './services/logger.ts'
import { nameFilterId } from './services/PhotosFilters/nameFilter.ts'
import { useFilesStore } from './store/files.ts'
import { useFilterStore } from './store/filters.ts'
import { useSmartAlbumsStore } from './store/smartAlbums.ts'

const route = useRoute()
const router = useRouter()
const filesStore = useFilesStore()
const filtersStore = useFilterStore()
const { selectedFilters } = storeToRefs(filtersStore)
const smartAlbumsStore = useSmartAlbumsStore()
const { smartAlbums } = storeToRefs(smartAlbumsStore)

const searchTerm = ref('')
const openedSettings = ref(false)

const currentUser = getCurrentUser()
const showPeopleMenuEntry = currentUser === null
	? false
	: (currentUser.isAdmin && loadState('photos', 'showPeopleMenuEntry', true) && isAppStoreEnabled) || isRecognizeInstalled

const isTimelineView = computed(() => typeof route.name === 'string' && ['all_media', 'photos', 'videos', 'smartAlbum'].includes(route.name))

// Debounced so that a search request is not sent on every keystroke.
const applySearchTerm = debounce((value: string) => {
	selectedFilters.value[nameFilterId] = value === '' ? [] : [value]
}, 300)

watch(searchTerm, (value) => applySearchTerm(value.trim()))

// Keep the field in sync when the filter is cleared somewhere else,
// like when leaving the timeline.
watch(() => selectedFilters.value[nameFilterId], (values) => {
	const [value = ''] = values as string[]
	if (value !== searchTerm.value.trim()) {
		searchTerm.value = value
	}
})

function showSettings() {
	openedSettings.value = true
}

function handleViewerSidebarOpen(node: Node): void {
	const sidebar = getSidebar()
	if (!sidebar.available) {
		logger.error('Could not open the Files sidebar from the viewer because it is not available')
		return
	}

	sidebar.open(node)
}

function selectFilter(filterOption: FilterOption<unknown>) {
	selectedFilters.value[filterOption.filterId].push(filterOption.value)
}

function deselectFilter(filterOption: { filterId: string, value: unknown }) {
	const index = selectedFilters.value[filterOption.filterId].indexOf(filterOption.value)

	if (index !== -1) {
		selectedFilters.value[filterOption.filterId].splice(index, 1)
	}
}

async function renameSmartAlbum(id: string, name: string) {
	try {
		await smartAlbumsStore.renameSmartAlbum(id, name)
	} catch (error) {
		logger.error('Could not rename the smart album', { error })
		showError(t('photos', 'Could not rename the smart album'))
	}
}

async function deleteSmartAlbum(id: string) {
	try {
		await smartAlbumsStore.deleteSmartAlbum(id)
	} catch (error) {
		logger.error('Could not delete the smart album', { error })
		showError(t('photos', 'Could not delete the smart album'))
		return
	}

	if (route.name === 'smartAlbum' && route.params.smartAlbumId === id) {
		router.push({ name: 'all_media' })
	}
}

/**
 * Register the service worker once the page is loaded, to keep the load performant.
 */
function registerServiceWorker() {
	navigator.serviceWorker.register(generateUrl('/apps/photos/service-worker.js', {}, {
		noRewrite: true,
	}), {
		scope: generateUrl('/apps/photos'),
	}).then((registration) => {
		logger.debug('SW registered: ', { registration })
	}).catch((registrationError) => {
		logger.error('SW registration failed: ', { registrationError })
	})
}

onBeforeMount(() => {
	// Register excluded paths
	const files = loadState('photos', 'nomedia-paths', [])
	filesStore.setNomediaPaths(files)
	logger.debug('Known .nomedia and .noimage  paths', { files })

	if ('serviceWorker' in navigator) {
		window.addEventListener('load', registerServiceWorker)
	} else {
		logger.debug('Service Worker is not enabled on this browser.')
	}
})

onBeforeUnmount(() => {
	window.removeEventListener('load', registerServiceWorker)
	unsubscribe('viewer:sidebar:open', handleViewerSidebarOpen)
})

onMounted(() => subscribe('viewer:sidebar:open', handleViewerSidebarOpen))
</script>

<style lang="scss">
.app-content {
	display: flex;
	flex-grow: 1;
	flex-direction: column;
	align-content: space-between;
}

// An empty state stands in the middle of the content area, below the header of its view.
.app-content .empty-content {
	min-height: calc(100dvh - var(--header-height) - 2 * var(--body-container-margin) - var(--default-clickable-area) - 2 * var(--app-navigation-padding));
}

.app-navigation__photos :deep(.app-navigation-entry-icon.icon-photos) {
	background-size: 20px;
}

.app-navigation__footer {
	padding: calc(var(--default-grid-baseline) * 2);
}

.app-navigation__search {
	padding: calc(var(--default-grid-baseline) * 2) calc(var(--default-grid-baseline) * 2) 0;
}
</style>
