import type { File, Folder } from '@nextcloud/files'

/**
 * SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { logger } from '../services/logger.ts'
import { getSystemTags } from '../services/SystemTags.ts'
import { getTaggedImages } from '../services/TaggedImages.ts'
import { sortCompare } from '../utils/fileUtils.js'
import { useFilesStore } from './files.ts'

/** A tag, identified by the `id` of the Node rather than its file id. */
export type Tag = Folder & {
	readonly id: string
	attributes: {
		'display-name': string
		'user-visible': boolean
		'user-assignable': boolean
		'can-assign': boolean
		'files-assigned': number
		'reference-fileid': number
	}
}

export const useSystemTagsStore = defineStore('systemtags', () => {
	const tags = ref<Record<string, Tag>>({})
	const names = ref<Record<string, string>>({})
	const tagsFiles = ref<Record<string, number[]>>({})

	/**
	 * Order and save tags.
	 *
	 * @param newTags - Tags to store
	 */
	function updateTags(newTags: Tag[]): void {
		newTags
			.sort((a, b) => sortCompare(a, b, 'display-name'))
			.forEach((tag) => {
				tags.value[tag.id] = tag
				names.value[tag.attributes['display-name']] = tag.id
			})
	}

	/**
	 * @param id - Id of the tag to forget
	 */
	function removeTag(id: string): void {
		delete names.value[tags.value[id].attributes['display-name']]
		delete tags.value[id]
	}

	/**
	 * Update the file list of a tag, dropping the tag when it has none left.
	 *
	 * @param id - Id of the tag
	 * @param files - Files assigned to the tag
	 */
	function updateTag(id: string, files: File[]): void {
		if (files.length === 0) {
			removeTag(id)
			return
		}

		// sort by last modified
		const list = files.sort((a, b) => sortCompare(a, b, 'files-assigned'))

		logger.debug(`Overwrite list, id: ${id}`, { list })
		tagsFiles.value[id] = list.map((file) => file.fileid!)
	}

	/**
	 * Drop a file from the list of a tag, after it was deleted.
	 *
	 * @param id - Id of the tag
	 * @param fileId - Id of the deleted file
	 */
	function removeTagFile(id: string, fileId: number): void {
		tagsFiles.value[id] = (tagsFiles.value[id] ?? []).filter((tagFileId) => tagFileId !== fileId)
	}

	/**
	 * @param id - Id of the tag
	 * @param signal - Abort signal of the caller
	 */
	async function fetchTagFiles(id: string, signal: AbortSignal): Promise<void> {
		try {
			const files = await getTaggedImages(id, { signal })
			updateTag(id, files)
			useFilesStore().appendFiles(files)
		} catch (error) {
			logger.error(`Failed to get tag content, id: ${id}`, { error })
		}
	}

	/**
	 * @param signal - Abort signal of the caller
	 */
	async function fetchAllTags(signal: AbortSignal): Promise<void> {
		updateTags(await getSystemTags('image', { signal }))
	}

	/**
	 * @param name - Display name of the tag
	 */
	function tagId(name: string): string {
		return names.value[name]
	}

	return {
		tags,
		names,
		tagsFiles,
		updateTags,
		removeTag,
		removeTagFile,
		updateTag,
		fetchTagFiles,
		fetchAllTags,
		tagId,
	}
})
