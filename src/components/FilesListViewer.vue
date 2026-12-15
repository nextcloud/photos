<!--
 - SPDX-FileCopyrightText: 2022 Nextcloud GmbH and Nextcloud contributors
 - SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div class="files-list-viewer">
		<NcEmptyContent
			v-if="emptyMessage !== '' && photosCount === 0 && !loading"
			key="emptycontent"
			class="files-list-viewer__empty"
			:name="emptyMessage"
			:description="emptyDescription">
			<template #icon>
				<slot name="emptyIcon">
					<ImageMultipleOutline />
				</slot>
			</template>
		</NcEmptyContent>

		<TiledLayout :baseHeight="baseHeight" :sections="itemsBySections">
			<template #default="{ tiledSections }">
				<VirtualScrolling
					ref="virtualScrolling"
					:useWindow="useWindow"
					:containerElement="containerElement"
					:sections="tiledSections"
					:headerHeight="sectionHeaderHeight"
					:topInset="topInset"
					@needContent="needContent"
					@currentSection="onCurrentSection">
					<template #default="{ visibleSections }">
						<div v-for="section of visibleSections" :key="section.id">
							<template v-if="section.id !== ''">
								<!-- Placeholder when initial loading -->
								<div
									v-if="showPlaceholders"
									class="files-list-viewer__placeholder"
									:style="{ 'flex-basis': '100%', height: `${sectionHeaderHeight}px` }" />
								<!-- Real file. -->
								<slot
									v-else
									:file="{ id: section.id }"
									:isHeader="true"
									class="files-list-viewer__section-header"
									:style="{ 'flex-basis': '100%', height: `${sectionHeaderHeight}px` }" />
							</template>

							<ul>
								<template v-for="(row, rowIndex) of section.rows" :key="row.key">
									<!--
									We are subtracting 1 from flex-basis to compensate for rounding issues.
									The flex algo will then compensate with flex-grow.
									'last-tiled-row' prevents the last row's items from growing.
								-->
									<li
										v-for="item of row.items"
										:key="item.key"
										:class="{ 'last-tiled-rows': rowIndex === section.rows.length - 1 }"
										:style="{ 'flex-basis': `${item.width - 1}px`, height: `${item.height}px` }">
										<!-- Placeholder when initial loading -->
										<div v-if="showPlaceholders" class="files-list-viewer__placeholder" />
										<!-- Real file. -->
										<slot v-else :file="item" />
									</li>
								</template>
							</ul>
						</div>
					</template>
					<template #loader>
						<NcLoadingIcon v-if="loading && !showPlaceholders" class="files-list-viewer__loader" />
					</template>
				</VirtualScrolling>
			</template>
		</TiledLayout>
	</div>
</template>

<script setup lang="ts">
import type { File, Node } from '@nextcloud/files'
import type { TiledItem } from '../services/TiledLayout.ts'
import type { PhotoFile } from '../store/files.ts'

import { subscribe, unsubscribe } from '@nextcloud/event-bus'
import { computed, onMounted, onUnmounted, useTemplateRef } from 'vue'
import NcEmptyContent from '@nextcloud/vue/components/NcEmptyContent'
import NcLoadingIcon from '@nextcloud/vue/components/NcLoadingIcon'
import ImageMultipleOutline from 'vue-material-design-icons/ImageMultipleOutline.vue'
import TiledLayout from '../components/TiledLayout/TiledLayout.vue'
import VirtualScrolling from '../components/VirtualScrolling.vue'
import { fetchFile } from '../services/fileFetcher.ts'
import { useFilesStore } from '../store/files.ts'
import { useUserConfigStore } from '../store/userConfig.ts'

const props = withDefaults(defineProps<{
	// Array of file ids that should be rendered.
	fileIds?: string[]
	// An object mapping a list of section to a list of fileIds.
	fileIdsBySection?: Record<string, string[]>
	// The list of sorted sections.
	sections?: string[]
	// Whether we should display a loading indicator.
	loading?: boolean
	// Message to display when there is no files.
	emptyMessage?: string
	// Line explaining the empty message.
	emptyDescription?: string
	// The base height to forward to TileLayout.
	baseHeight?: number
	// The height to use for section headers.
	sectionHeaderHeight?: number
	// The containerElement props to forward to TileLayout.
	containerElement?: HTMLElement | null
	// The useWindow props to forward to TileLayout.
	useWindow?: boolean
	// Height of the content stuck to the top of the scroll container.
	topInset?: number
}>(), {
	fileIds: undefined,
	fileIdsBySection: undefined,
	sections: undefined,
	loading: false,
	emptyMessage: '',
	emptyDescription: '',
	baseHeight: 200,
	sectionHeaderHeight: 75,
	containerElement: null,
	useWindow: false,
	topInset: 0,
})

const emit = defineEmits<{
	needContent: []
	// The section at the top of the viewport changed.
	currentSection: [sectionId: string]
}>()

defineSlots<{
	// Section headers only carry the section id as file id.
	default(props: { file: Pick<TiledItem, 'id'>, isHeader?: boolean }): unknown
}>()

defineExpose({ scrollToSection })

const filesStore = useFilesStore()
const userConfigStore = useUserConfigStore()

const virtualScrolling = useTemplateRef<{ scrollToSection: (key: string) => void }>('virtualScrolling')

const files = computed<Record<string, PhotoFile>>(() => filesStore.files)

const croppedLayout = computed<boolean>(() => userConfigStore.croppedLayout)

const placeholderFiles: TiledItem[] = Array(20).fill(0).map((_, index) => {
	const height = 200
	const width = croppedLayout.value ? height : height * (1 + Math.random() * 2)
	return {
		id: index.toString(),
		width,
		height,
		ratio: width / height,
	}
})

const showPlaceholders = computed<boolean>(() => props.loading && (props.fileIds?.length === 0 || props.sections?.length === 0))

const itemsBySections = computed<{ id: string, items: TiledItem[] }[]>(() => {
	if (props.fileIds !== undefined) {
		if (showPlaceholders.value) {
			return [{ id: '', items: placeholderFiles }]
		}

		return [
			{
				id: '',
				items: props.fileIds
					.filter((fileId) => files.value[fileId])
					.map(mapFileToItem),
			},
		]
	}

	if (props.sections !== undefined) {
		if (showPlaceholders.value) {
			return [{ id: 'placeholder', items: placeholderFiles }]
		}

		return props.sections.map((sectionId) => {
			return {
				id: sectionId,
				items: (props.fileIdsBySection?.[sectionId] ?? [])
					.filter((fileId) => files.value[fileId])
					.map(mapFileToItem),
			}
		})
	}

	return []
})

const photosCount = computed<number>(() => itemsBySections.value.map(({ items }) => items.length).reduce((total, length) => total + length, 0))

// Ask the parent for more content.
function needContent(): void {
	emit('needContent')
}

/**
 * Smoothly scroll a section to the top of the list. The section is reported
 * through `currentSection` when the list scrolls to it.
 *
 * @param sectionId - Id of the section
 */
function scrollToSection(sectionId: string): void {
	virtualScrolling.value?.scrollToSection(sectionId)
}

/**
 * @param sectionId - Id of the section at the top of the viewport
 */
function onCurrentSection(sectionId: string): void {
	// The loading placeholders are not sections of the parent.
	if (props.sections?.includes(sectionId)) {
		emit('currentSection', sectionId)
	}
}

function mapFileToItem(fileId: string): TiledItem {
	const file = files.value[fileId] as File
	return {
		id: file.fileid?.toString() as string,
		width: file.attributes['metadata-photos-size'].width,
		height: file.attributes['metadata-photos-size'].height,
		ratio: croppedLayout.value ? 1 : file.attributes['metadata-photos-size'].width / file.attributes['metadata-photos-size'].height,
	}
}

async function handleFileUpdated({ fileid }: Node): Promise<void> {
	const fetchedFile = await fetchFile(files.value[fileid as number].path)
	if (fetchedFile === null) {
		return
	}

	filesStore.appendFiles([fetchedFile as File])
}

function handleFileDeleted({ fileid }: Node) {
	filesStore.deleteFile(fileid as number)
}

onMounted(() => {
	subscribe('files:node:updated', handleFileUpdated)
	subscribe('files:node:deleted', handleFileDeleted)
})

onUnmounted(() => {
	unsubscribe('files:node:updated', handleFileUpdated)
	unsubscribe('files:node:deleted', handleFileDeleted)
})
</script>

<style lang="scss" scoped>
.files-list-viewer {
	height: 100%;
	position: relative;

	// The empty state lies over the list, which still takes its place while it has nothing to show.
	&__empty {
		position: absolute;
		inset: 0;
	}

	&__placeholder {
		background: var(--color-primary-element-light);
		width: 100%;
		height: 100%;
		border: 2px solid var(--color-main-background); // Use border so create a separation between images.
	}

	.tiled-container {
		flex-basis: 0;
	}

	ul {
		display: flex;
		flex-wrap: wrap;

		li:not(.last-tiled-rows) {
			flex-grow: 1;
		}
	}

	&__section-header {
		position: sticky;
		top: 0;
		z-index: 3;
		background: var(--color-main-background);
	}

	&__loader {
		margin: 50px 0;
	}
}
</style>
