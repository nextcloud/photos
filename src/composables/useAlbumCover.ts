/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { ComputedRef, MaybeRefOrGetter } from 'vue'
import type { Album } from '../store/albums.ts'
import type { PhotoFile } from '../store/files.ts'

import { computed, toValue } from 'vue'
import { useFilesStore } from '../store/files.ts'
import { pickAlbumCover } from '../utils/albumCover.ts'

/**
 * The photo an album is shown with, which is only known once the album
 * content is there - until then the cover the album points at is used as is.
 *
 * @param album - The album, `undefined` or `null` while it is loading
 * @param fileIds - Ids of the photos of the album
 */
export function useAlbumCover(
	album: MaybeRefOrGetter<Album | undefined | null>,
	fileIds: MaybeRefOrGetter<string[]>,
): {
	coverFileId: ComputedRef<number>
	coverBlurhash: ComputedRef<string | undefined>
} {
	const filesStore = useFilesStore()

	const albumPhotos = computed<PhotoFile[]>(() => toValue(fileIds)
		.map((fileId) => filesStore.files[fileId])
		.filter((file) => file !== undefined))

	const albumCover = computed<number>(() => toValue(album)?.attributes['last-photo'] ?? -1)

	const coverPhoto = computed(() => pickAlbumCover(albumPhotos.value, albumCover.value))

	return {
		coverFileId: computed(() => coverPhoto.value?.fileid ?? albumCover.value),
		coverBlurhash: computed(() => coverPhoto.value?.attributes['metadata-blurhash']),
	}
}
