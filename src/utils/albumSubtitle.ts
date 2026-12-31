/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Album } from '../store/albums.ts'

import { n } from '@nextcloud/l10n'

/**
 * Line shown under the name of an album: where and when its photos were
 * taken, and how many there are.
 *
 * The location is optional, and an empty album has no date range, so both are
 * left out when there is nothing to show.
 *
 * @param album - The album to describe
 */
export function formatAlbumSubtitle(album: Album): string {
	const { location, date, nbItems } = album.attributes

	return [
		location,
		nbItems > 0 ? date : '',
		n('photos', '%n photo', '%n photos', nbItems),
	].filter(Boolean).join(' · ')
}
