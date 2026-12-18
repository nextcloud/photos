/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { PhotoFile } from '../store/files.ts'

import { Permission } from '@nextcloud/files'

/** Fewest photos a comparison takes. */
export const MIN_COMPARED = 2

/** Most photos a comparison takes: more do not fit side by side. */
export const MAX_COMPARED = 4

/**
 * Photos to compare for a selection, oldest first so a burst reads in the
 * order it was taken.
 *
 * @param fileIds - Ids of the selected files
 * @param files - Files known to the app, by id
 * @return The selected photos, or nothing when they cannot be compared: there
 * are too few or too many, one is not loaded, or one is not a picture with a
 * preview to show
 */
export function photosToCompare(fileIds: string[], files: Record<string, PhotoFile | undefined>): PhotoFile[] {
	if (fileIds.length < MIN_COMPARED || fileIds.length > MAX_COMPARED) {
		return []
	}

	const photos = fileIds
		.map((fileId) => files[fileId])
		.filter((photo): photo is PhotoFile => photo !== undefined
			&& photo.mime.startsWith('image/')
			&& photo.attributes.hasPreview !== false)

	if (photos.length !== fileIds.length) {
		return []
	}

	return photos.toSorted((a, b) => a.attributes.timestamp - b.attributes.timestamp)
}

/**
 * @param photos - Photos compared
 * @param photoToKeep - The one of them to keep
 * @return Whether the current user can move every other photo to the trash
 */
export function canDeleteOthers(photos: PhotoFile[], photoToKeep: PhotoFile): boolean {
	return photos.every((photo) => photo.fileid === photoToKeep.fileid || (photo.permissions & Permission.DELETE) !== 0)
}
