/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { MaybeRefOrGetter } from 'vue'
import type { Album } from '../store/albums.ts'

import { subscribe, unsubscribe } from '@nextcloud/event-bus'
import { onBeforeUnmount, onMounted, toValue, watch } from 'vue'
import { tagsFilterId } from '../services/PhotosFilters/tagsFilter.ts'
import { fileTagsChangedEvent } from '../services/PhotoTagService.ts'

/**
 * Fetch the content of an album again when the tags of a file change, if
 * its filters match tags: the server then holds a different set of files.
 *
 * @param album - The album shown
 * @param fetchAlbumContent - Fetch the files of the album
 * @param loading - Whether the files of the album are being fetched
 */
export function useRefetchOnTagsChange(
	album: MaybeRefOrGetter<Album | undefined>,
	fetchAlbumContent: () => unknown,
	loading: MaybeRefOrGetter<boolean>,
): void {
	// A fetch in progress may have read the files before the change, and
	// another one is not started meanwhile, so it is fetched once more after.
	let refetchPending = false

	watch(() => toValue(loading), (isLoading) => {
		if (!isLoading && refetchPending) {
			refetchPending = false
			fetchAlbumContent()
		}
	})

	function handleFileTagsChanged(): void {
		if ((toValue(album)?.attributes.filters?.[tagsFilterId]?.length ?? 0) === 0) {
			return
		}

		if (toValue(loading)) {
			refetchPending = true
		} else {
			fetchAlbumContent()
		}
	}

	onMounted(() => subscribe(fileTagsChangedEvent, handleFileTagsChanged))
	onBeforeUnmount(() => unsubscribe(fileTagsChangedEvent, handleFileTagsChanged))
}
