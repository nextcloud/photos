/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { FileStat, ResponseDataDetailed } from 'webdav'
import type { PhotoExif } from '../utils/exif.ts'
import type { PhotoTarget } from '../utils/fileUtils.ts'

import { readCaption } from '../utils/exif.ts'
import { davClient } from './DavClient.ts'
import { logger } from './logger.ts'

const exifPropFind = `<?xml version="1.0"?>
		<d:propfind xmlns:d="DAV:" xmlns:nc="http://nextcloud.org/ns">
			<d:prop>
				<nc:metadata-photos-exif />
				<nc:metadata-photos-ifd0 />
				<nc:metadata-photos-gps />
				<nc:metadata-photos-place />
				<nc:metadata-photos-place-country />
				<nc:metadata-photos-original_date_time />
				<nc:metadata-photos-description />
			</d:prop>
		</d:propfind>`

/**
 * Fetch the metadata of a single photo.
 *
 * These properties are not registered as default DAV properties on purpose:
 * they hold dozens of entries per photo, which would weigh down the listings
 * fetching hundreds of photos at once while only a handful of them are ever
 * inspected.
 *
 * @param photo - Photo to fetch the metadata of
 * @return The metadata of the photo, empty when it carries none
 */
export async function fetchPhotoExif(photo: PhotoTarget): Promise<PhotoExif> {
	try {
		const response = await davClient.stat(photo.davPath, {
			data: exifPropFind,
			details: true,
		}) as ResponseDataDetailed<FileStat>

		const props = response.data.props ?? {}

		return {
			exif: (props['metadata-photos-exif'] ?? {}) as Record<string, unknown>,
			ifd0: (props['metadata-photos-ifd0'] ?? {}) as Record<string, unknown>,
			gps: props['metadata-photos-gps'] as PhotoExif['gps'],
			place: props['metadata-photos-place'] as PhotoExif['place'],
			placeCountry: props['metadata-photos-place-country'] as PhotoExif['placeCountry'],
			takenAt: props['metadata-photos-original_date_time'] as PhotoExif['takenAt'],
			caption: readCaption(props['metadata-photos-description']),
		}
	} catch (error) {
		logger.error('Error fetching the metadata of a photo', { error, filename: photo.basename })
		return { exif: {}, ifd0: {} }
	}
}
