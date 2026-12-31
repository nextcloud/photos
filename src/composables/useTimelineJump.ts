/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { File } from '@nextcloud/files'
import type { ComputedRef, Ref } from 'vue'
import type { PhotoSearchOptions } from '../services/PhotoSearch.ts'

import { showError } from '@nextcloud/dialogs'
import { t } from '@nextcloud/l10n'
import { computed, ref, shallowRef } from 'vue'
import { logger } from '../services/logger.ts'
import { getPhotos } from '../services/PhotoSearch.ts'
import { useFilesStore } from '../store/files.ts'
import { endOfMonth } from '../utils/timelineMonths.ts'
import { numberOfImagesPerBatch } from './useFetchFiles.ts'

/**
 * Paging position in the files taken before a given time, newest first.
 */
type JumpCursor = {
	// Unix timestamp, in seconds, the files are taken before.
	before: number
	offset: number
	done: boolean
	// Files returned so far, the results before `offset`.
	fileIds: Set<number>
}

/**
 * Load the files of a month far down the timeline without paging through the
 * newer ones, then keep paging down from that month.
 *
 * @param fetchedFileIds - Ids of the files the timeline shows, extended in place
 * @param searchOptions - Search options of the timeline, like mime types and filters
 */
export function useTimelineJump(
	fetchedFileIds: Ref<number[]>,
	searchOptions: () => Partial<PhotoSearchOptions>,
): {
	jumpActive: ComputedRef<boolean>
	loadingJump: Ref<boolean>
	jumpToMonth: (month: string) => Promise<boolean>
	loadMoreAfterJump: () => Promise<void>
	cancelJump: () => void
	forgetJumpFiles: (fileIds: number[]) => void
	resetJump: () => void
} {
	const filesStore = useFilesStore()

	const cursor = shallowRef<JumpCursor | null>(null)
	const loadingJump = ref(false)
	// Controller of the pending request, a jump or a next batch.
	let controller: AbortController | null = null

	const jumpActive = computed(() => cursor.value !== null)

	/**
	 * Run one request for a cursor, superseding the pending one.
	 *
	 * @param current - Cursor to fetch the next batch of
	 * @return Whether the batch was added to the timeline
	 */
	async function fetchBatch(current: JumpCursor): Promise<boolean> {
		controller?.abort()
		const ownController = new AbortController()
		controller = ownController
		loadingJump.value = true

		const options = searchOptions()
		try {
			const files: File[] = await getPhotos({
				...options,
				extraFilters: `${options.extraFilters ?? ''}
					<d:lt>
						<d:prop><nc:metadata-photos-original_date_time/></d:prop>
						<d:literal>${current.before}</d:literal>
					</d:lt>`,
				firstResult: current.offset,
				nbResults: numberOfImagesPerBatch,
				signal: ownController.signal,
			})
			if (ownController.signal.aborted) {
				return false
			}

			current.offset += files.length
			current.done = files.length < numberOfImagesPerBatch

			const shownFileIds = new Set(fetchedFileIds.value)
			const fileIds = files.map((file) => file.fileid as number)
			fileIds.forEach((fileId) => current.fileIds.add(fileId))
			filesStore.appendFiles(files)
			fetchedFileIds.value.push(...fileIds.filter((fileId) => !shownFileIds.has(fileId)))
			return true
		} catch (error) {
			if (!ownController.signal.aborted) {
				showError(t('photos', 'Error fetching files'))
				logger.error(t('photos', 'Error fetching files'), { error })
			}
			return false
		} finally {
			if (controller === ownController) {
				controller = null
				loadingJump.value = false
			}
		}
	}

	/**
	 * Load the newest files of a month, and page down from it from then on.
	 *
	 * @param month - `YYYYMM` month key
	 * @return Whether the files are loaded, false when the jump failed or was superseded
	 */
	async function jumpToMonth(month: string): Promise<boolean> {
		const next: JumpCursor = { before: endOfMonth(month), offset: 0, done: false, fileIds: new Set() }
		const loaded = await fetchBatch(next)
		if (loaded) {
			cursor.value = next
		}
		return loaded
	}

	/**
	 * Load the next files below the month of the last jump.
	 */
	async function loadMoreAfterJump(): Promise<void> {
		const current = cursor.value
		if (current === null || current.done || controller !== null) {
			return
		}
		await fetchBatch(current)
	}

	function cancelJump(): void {
		controller?.abort()
		controller = null
		loadingJump.value = false
	}

	/**
	 * Account for files removed from the timeline, so that the next batch does
	 * not skip the files moving up into their place.
	 *
	 * @param fileIds - Ids of the removed files
	 */
	function forgetJumpFiles(fileIds: number[]): void {
		const current = cursor.value
		if (current === null) {
			return
		}
		for (const fileId of fileIds) {
			if (current.fileIds.delete(fileId)) {
				current.offset--
			}
		}
	}

	function resetJump(): void {
		cancelJump()
		cursor.value = null
	}

	return {
		jumpActive,
		loadingJump,
		jumpToMonth,
		loadMoreAfterJump,
		cancelJump,
		forgetJumpFiles,
		resetJump,
	}
}
