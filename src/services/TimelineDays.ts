/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { AxiosResponse } from '@nextcloud/axios'
import type { OCSResponse } from '@nextcloud/typings/ocs'

import axios from '@nextcloud/axios'
import { generateOcsUrl } from '@nextcloud/router'

export type TimelineMediaType = 'all' | 'photos' | 'videos'

export type TimelineDay = {
	// Calendar day in the user's Nextcloud time zone, as YYYY-MM-DD.
	day: string
	count: number
}

/**
 * Fetch the number of files per day in the user's photo source folders,
 * newest day first. Files in shares and external storages are not counted.
 * Days are those of the user's Nextcloud time zone at its current offset
 * from UTC, so they can differ by an hour from local days across daylight
 * saving time, or more when the browser is in another time zone.
 *
 * @param mediaType - Kind of media to count
 * @param signal - Signal aborting the request
 */
export async function fetchTimelineDays(mediaType: TimelineMediaType, signal?: AbortSignal): Promise<TimelineDay[]> {
	const response = await axios.get(generateOcsUrl('apps/photos/api/v1/timeline/days'), {
		params: { mediaType },
		signal,
	}) as AxiosResponse<OCSResponse<TimelineDay[]>>

	return response.data.ocs.data
}
