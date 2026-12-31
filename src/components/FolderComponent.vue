<!--
 - SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
 - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<template>
	<FolderTagPreview
		:id="item.fileid"
		:name="item.basename"
		:path="item.path"
		:fileList="previewFiles"
		v-bind="gridItemAttributes" />
</template>

<script setup lang='ts'>
import type { File, Folder } from '@nextcloud/files'
import type { PropType } from 'vue'

import { computed, onBeforeUnmount, ref, watch } from 'vue'
import FolderTagPreview from './FolderTagPreview.vue'
import { useGridNavigationItem } from '../composables/useGridNavigation.ts'
import { getFolderContent } from '../services/FolderContent.ts'
import { logger } from '../services/logger.ts'
import { useFoldersStore } from '../store/folders.ts'

const props = defineProps({
	item: {
		type: Object as PropType<Folder>,
		required: true,
	},

	showShared: {
		type: Boolean,
		default: false,
	},

	// The id of the tile in the layout of the grid holding it, when that is not the folder id.
	gridItemId: {
		type: String,
		default: undefined,
	},
})

const { attributes: gridItemAttributes } = useGridNavigationItem(() => props.gridItemId ?? String(props.item.fileid))

const abortController = new AbortController()

onBeforeUnmount(() => abortController.abort())

const foldersStore = useFoldersStore()

const files = computed(() => foldersStore.files)
const folders = computed(() => foldersStore.folders)
const subFolders = computed(() => foldersStore.subFolders)

/** Id of the folder, which a node of a listing always carries. */
const folderId = computed(() => props.item.fileid as number)

/** Folder the cover images are taken from: the folder itself or one of its children. */
const previewFolder = ref(folderId.value)

const previewFiles = computed<File[]>(() => (folders.value[previewFolder.value] ?? [])
	// A folder holds the ids of the photos it shows, so these are files.
	.map((fileid) => files.value[fileid] as File)
	.filter((file) => file !== undefined)
	// only get the 4 first images
	.slice(0, 4))

/**
 * Fetch the content of a folder and store it.
 *
 * @param path - Path of the folder, relative to the root of the account
 */
async function getFolderData(path: string) {
	try {
		const { folder, folders, files } = await getFolderContent(path, {
			shared: props.showShared,
			signal: abortController.signal,
		})
		foldersStore.updateFolders(folder?.fileid, files, folders)
		foldersStore.updateFoldersFiles(folder, files, folders)
	} catch (error) {
		logger.error('Failed to get folder content', { error, path })
	}
}

// If we did not find any preview in the folder we try the next subfolder.
// We limit to one subfolder for performance concerns.
watch(previewFiles, () => {
	if (previewFiles.value.length > 0 || previewFolder.value !== folderId.value) {
		return
	}

	const firstChildFolder = subFolders.value[folderId.value]?.[0]
	if (firstChildFolder === undefined) {
		return
	}

	previewFolder.value = firstChildFolder
	if (folders.value[firstChildFolder] === undefined && files.value[firstChildFolder] !== undefined) {
		getFolderData(files.value[firstChildFolder].path)
	}
}, { immediate: true })

if (folders.value[folderId.value] === undefined) {
	getFolderData(props.item.path)
}
</script>
