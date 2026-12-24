/*!
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Tag } from '../../store/systemtags.ts'
import type { PhotosFilter } from './PhotosFilter.ts'

import tagSvg from '@mdi/svg/svg/tag.svg?raw'
import { showError } from '@nextcloud/dialogs'
import { t } from '@nextcloud/l10n'
import { generateUrl } from '@nextcloud/router'
import { ref } from 'vue'
import TagOption from '../../components/PhotosFilters/TagOption.vue'
import { areTagsInstalled } from '../AreTagsInstalled.ts'
import { logger } from '../logger.ts'
import { getSystemTags } from '../SystemTags.ts'
import { getTaggedFileIds } from '../TaggedImages.ts'

/** Id of a system tag. */
export type TagsValueType = string

export const tagsFilterId = 'tags'

/** The tags carried by photos or videos, by id. */
const mediaTags = ref<Record<string, Tag>>({})

let mediaTagsRequest: Promise<void> | null = null

/** File ids of the last selection of tags, reused until the selection or the tags change. */
let taggedFiles: { key: string, fileIds: Promise<number[]> } | null = null

/**
 * Fetch the tags carried by photos or videos, sharing the request between its callers.
 */
async function fetchMediaTags(): Promise<void> {
	mediaTagsRequest ??= Promise.all([getSystemTags('image'), getSystemTags('video')])
		.then(([imageTags, videoTags]) => {
			// A tag on both keeps the entry of the images, which have a preview.
			const tags = Object.fromEntries(videoTags.map((tag) => [tag.id, tag]))
			for (const tag of imageTags) {
				tags[tag.id] = tag
			}
			mediaTags.value = tags
		})
		.finally(() => {
			mediaTagsRequest = null
		})

	return mediaTagsRequest
}

/**
 * Fetch the tags unless they are known already.
 */
export async function loadTags(): Promise<void> {
	if (Object.keys(mediaTags.value).length === 0) {
		await fetchMediaTags()
	}
}

/**
 * @param tagId - Id of the tag
 */
export function getTag(tagId: TagsValueType): Tag | undefined {
	return mediaTags.value[tagId]
}

/**
 * @param tag - The tag to name, Recognize translates the names of its tags
 */
export function getTagName(tag: Tag): string {
	return t('recognize', tag.attributes['display-name'])
}

/**
 * @param tag - The tag to get the preview of
 */
export function getTagPreviewUrl(tag: Tag): string | undefined {
	if (!tag.attributes['files-assigned']) {
		return undefined
	}

	return generateUrl(`/apps/photos/api/v1/preview/${tag.attributes['reference-fileid']}?x=${64}&y=${64}`)
}

/**
 * @param tagIds - Ids of the tags
 * @return The ids of the files carrying any of the tags
 */
async function fetchFileIdsOfTags(tagIds: TagsValueType[]): Promise<number[]> {
	const filesOfTags = await Promise.all(tagIds.map((tagId) => getTaggedFileIds(tagId)))
	return [...new Set(filesOfTags.flat())]
}

/**
 * Filter matching the files carrying any of the system tags.
 *
 * DAV SEARCH cannot compare system tags, so the files of the tags are listed
 * first, and the search is limited to their ids.
 */
export const tagsFilter: PhotosFilter<TagsValueType> = {
	id: tagsFilterId,
	icon: tagSvg,
	groupLabel: t('photos', 'Tags'),
	renderOptionComponent: TagOption,
	optionsChange: true,
	async getOptions() {
		if (!areTagsInstalled) {
			return []
		}

		try {
			await fetchMediaTags()
		} catch (error) {
			logger.error('Failed to fetch the tags', { error })
			return []
		}

		return Object.values(mediaTags.value)
			.map((tag) => ({
				filterId: tagsFilterId,
				label: getTagName(tag),
				value: tag.id,
				imgSrc: getTagPreviewUrl(tag),
			}))
			.sort((a, b) => a.label.localeCompare(b.label))
	},
	async getQuery(tagIds: TagsValueType[]): Promise<string> {
		// The query is built again whenever another filter changes, like on each
		// search for a file name: the files of the same tags are not listed again.
		const key = [...tagIds].sort().join(',')
		let request = taggedFiles
		if (request?.key !== key) {
			const newRequest = { key, fileIds: fetchFileIdsOfTags(tagIds) }
			newRequest.fileIds.catch(() => {
				if (taggedFiles === newRequest) {
					taggedFiles = null
				}
			})
			taggedFiles = newRequest
			request = newRequest
		}

		let fileIds: number[] = []
		try {
			fileIds = await request.fileIds
		} catch (error) {
			logger.error('Failed to get the files of the tags', { error, tagIds })
			showError(t('photos', 'Could not filter by tag'))
		}

		// No file has the id 0: an `or` without comparison would match every file.
		if (fileIds.length === 0) {
			fileIds = [0]
		}

		const comparisons = fileIds.map((fileId) => `<d:eq><d:prop><oc:fileid/></d:prop><d:literal>${fileId}</d:literal></d:eq>`)

		return `<d:or>${comparisons.join('')}</d:or>`
	},
	clearCache() {
		taggedFiles = null
	},
}
