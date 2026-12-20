/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { PhotoFile } from '../store/files.ts'

export type Trip = {
	/** Stable id, derived from the first and the last photo of the trip. */
	id: string
	/** Photos of the trip, in chronological order. */
	photos: PhotoFile[]
	/** Capture time of the earliest photo, in unix seconds. */
	startTimestamp: number
	/** Capture time of the latest photo, in unix seconds. */
	endTimestamp: number
	/** Photo to use as the cover of the trip. */
	cover: PhotoFile
	/** Places where most of the photos were taken, most frequent first: none, one or two. */
	places: string[]
}

const SECONDS_PER_DAY = 24 * 60 * 60

/**
 * Cluster photos into "trips" by detecting gaps in their capture dates:
 * a new cluster is started whenever two consecutive photos are more than
 * `gapDays` apart. Clusters with less than `minPhotos` photos are dropped,
 * as a library typically contains a lot of isolated photos which would
 * otherwise drown the meaningful clusters.
 *
 * @param photos - Photos to cluster
 * @param gapDays - Number of days between two photos that starts a new trip
 * @param minPhotos - Minimum number of photos for a cluster to be a trip
 * @return The trips, most recent first
 */
export function detectTrips(photos: PhotoFile[], gapDays: number = 2, minPhotos: number = 8): Trip[] {
	const sortedPhotos = [...photos].sort((photo1, photo2) => photo1.attributes.timestamp - photo2.attributes.timestamp)

	const trips: Trip[] = []
	let cluster: PhotoFile[] = []

	for (const photo of sortedPhotos) {
		const previousPhoto = cluster[cluster.length - 1]

		if (previousPhoto !== undefined && photo.attributes.timestamp - previousPhoto.attributes.timestamp > gapDays * SECONDS_PER_DAY) {
			if (cluster.length >= minPhotos) {
				trips.push(toTrip(cluster))
			}
			cluster = []
		}

		cluster.push(photo)
	}

	if (cluster.length >= minPhotos) {
		trips.push(toTrip(cluster))
	}

	return trips.sort((trip1, trip2) => trip2.endTimestamp - trip1.endTimestamp)
}

export type YearRecap = {
	/** Year the recap covers. */
	year: number
	/** Number of photos taken during that year. */
	totalCount: number
	/** Photos selected for the recap, in chronological order. */
	highlights: PhotoFile[]
	/** Photo to use as the cover of the recap. */
	cover: PhotoFile
}

/** Number of photos a recap aims for. */
const RECAP_HIGHLIGHT_COUNT = 60

/** Below this, a year does not hold enough material to be worth a recap. */
const RECAP_MIN_PHOTOS = 30

/**
 * Build a "year in photos" recap out of the loaded photos, for the most recent
 * year holding enough of them.
 *
 * @param photos - Photos to build the recap from
 * @return The recap, `null` when no year has enough photos
 */
export function buildYearRecap(photos: PhotoFile[]): YearRecap | null {
	const years = [...groupPhotos(photos, (photo) => getCaptureDate(photo).getFullYear()).entries()]
		.sort(([year1], [year2]) => year2 - year1)

	const recapYear = years.find(([, yearPhotos]) => yearPhotos.length >= RECAP_MIN_PHOTOS)
	if (recapYear === undefined) {
		return null
	}

	const [year, yearPhotos] = recapYear
	const highlights = pickHighlights(yearPhotos)

	return {
		year,
		totalCount: yearPhotos.length,
		highlights,
		// A photo from the middle of the year is more representative than the
		// first or the last one of it.
		cover: highlights[Math.floor(highlights.length / 2)],
	}
}

/**
 * Select the photos of a recap: all the favorites first, then a share of every
 * month until the recap is full.
 *
 * @param photos - Photos taken during the year of the recap
 * @return The selected photos, in chronological order
 */
function pickHighlights(photos: PhotoFile[]): PhotoFile[] {
	const chronological = [...photos].sort((photo1, photo2) => photo1.attributes.timestamp - photo2.attributes.timestamp)

	const highlights = new Set(chronological
		.filter((photo) => photo.attributes.favorite === 1)
		.slice(0, RECAP_HIGHLIGHT_COUNT))

	const months = [...groupPhotos(
		chronological.filter((photo) => !highlights.has(photo)),
		(photo) => getCaptureDate(photo).getMonth(),
	).values()]

	// Photos are not evenly spread over a year, so the free slots are shared
	// between the months rather than between the photos: this keeps a single
	// busy month from taking over the whole recap. Months holding less photos
	// than their share leave their remaining slots to the following ones.
	for (const [monthIndex, month] of months.entries()) {
		const quota = Math.min(month.length, Math.ceil((RECAP_HIGHLIGHT_COUNT - highlights.size) / (months.length - monthIndex)))

		// Spread the picks over the month instead of taking its first photos.
		for (let index = 0; index < quota; index++) {
			highlights.add(month[Math.floor((index * month.length) / quota)])
		}
	}

	return [...highlights].sort((photo1, photo2) => photo1.attributes.timestamp - photo2.attributes.timestamp)
}

export type ThenAndNow = {
	/** Stable id, derived from the two photos of the pair. */
	id: string
	/** Name of the place both photos were taken at. */
	place: string
	/** The older photo. */
	then: PhotoFile
	/** The recent photo, taken at least two years after the older one. */
	now: PhotoFile
}

/** Photos taken within that many days of each other count as the same visit of a place. */
const VISIT_DAYS = 30

/**
 * Pair photos taken at the same place at least `minYears` apart: one from the
 * latest visit of the place, and one from the earliest visit which is old enough.
 *
 * @param photos - Photos to build the pairs from
 * @param minYears - Minimum number of years between the two photos of a pair
 * @param limit - Maximum number of pairs
 * @return At most one pair per place, the most recently visited places first
 */
export function buildThenAndNow(photos: PhotoFile[], minYears: number = 2, limit: number = 6): ThenAndNow[] {
	const located = photos
		.filter((photo) => typeof photo.attributes['metadata-photos-place'] === 'string' && photo.attributes['metadata-photos-place'] !== '')
		.sort((photo1, photo2) => photo1.attributes.timestamp - photo2.attributes.timestamp)

	const pairs: ThenAndNow[] = []

	for (const [place, placePhotos] of groupPhotos(located, (photo) => photo.attributes['metadata-photos-place'] as string)) {
		const latest = placePhotos[placePhotos.length - 1]
		const now = pickRepresentative(placePhotos.filter((photo) => latest.attributes.timestamp - photo.attributes.timestamp <= VISIT_DAYS * SECONDS_PER_DAY))

		// Calendar years are used, so a photo taken on the same day two years
		// earlier matches whatever the number of leap days in between.
		const limitDate = getCaptureDate(now)
		limitDate.setFullYear(limitDate.getFullYear() - minYears)
		const oldEnough = placePhotos.filter((photo) => photo.attributes.timestamp <= limitDate.getTime() / 1000)
		if (oldEnough.length === 0) {
			continue
		}

		const then = pickRepresentative(oldEnough.filter((photo) => photo.attributes.timestamp - oldEnough[0].attributes.timestamp <= VISIT_DAYS * SECONDS_PER_DAY))

		pairs.push({ id: `then-and-now-${then.fileid}-${now.fileid}`, place, then, now })
	}

	return pairs
		.sort((pair1, pair2) => pair2.now.attributes.timestamp - pair1.now.attributes.timestamp)
		.slice(0, limit)
}

/**
 * Pick the photo standing for a visit: its first favorite, or else the photo
 * in the middle of it.
 *
 * @param photos - Photos of the visit, in chronological order
 */
function pickRepresentative(photos: PhotoFile[]): PhotoFile {
	return photos.find((photo) => photo.attributes.favorite === 1) ?? photos[Math.floor(photos.length / 2)]
}

/**
 * @param photo - Photo to get the capture date of
 */
function getCaptureDate(photo: PhotoFile): Date {
	return new Date(photo.attributes.timestamp * 1000)
}

/**
 * @param photos - Photos to group
 * @param getKey - Gives the group a photo belongs to
 * @return The groups, in the order their first photo appears in
 */
function groupPhotos<Key>(photos: PhotoFile[], getKey: (photo: PhotoFile) => Key): Map<Key, PhotoFile[]> {
	const groups = new Map<Key, PhotoFile[]>()

	for (const photo of photos) {
		const key = getKey(photo)
		const group = groups.get(key)

		if (group === undefined) {
			groups.set(key, [photo])
		} else {
			group.push(photo)
		}
	}

	return groups
}

/**
 * Build a trip out of an already clustered set of photos.
 *
 * @param photos - Photos of the cluster, in chronological order
 */
function toTrip(photos: PhotoFile[]): Trip {
	const first = photos[0]
	const last = photos[photos.length - 1]

	// The photo closest to the middle of the trip is used as the cover, as it
	// is more likely to be representative than the arrival or departure ones.
	const middleTimestamp = (first.attributes.timestamp + last.attributes.timestamp) / 2
	const cover = photos.reduce((closest, photo) => {
		const closestDistance = Math.abs(closest.attributes.timestamp - middleTimestamp)
		const distance = Math.abs(photo.attributes.timestamp - middleTimestamp)
		return distance < closestDistance ? photo : closest
	}, first)

	return {
		id: `trip-${first.fileid}-${last.fileid}`,
		photos,
		startTimestamp: first.attributes.timestamp,
		endTimestamp: last.attributes.timestamp,
		cover,
		places: getMainPlaces(photos),
	}
}

/**
 * Find the places where most of the given photos were taken. The most frequent
 * place is always kept; the second one only when it holds at least half as
 * many photos, so that a short detour does not end up in the title.
 *
 * @param photos - Photos to find the places of, in chronological order
 * @return Up to two places, most frequent first, earliest first on a tie
 */
export function getMainPlaces(photos: PhotoFile[]): string[] {
	const counts = new Map<string, number>()

	for (const photo of photos) {
		const place = String(photo.attributes['metadata-photos-place'] ?? '').trim()
		if (place !== '') {
			counts.set(place, (counts.get(place) ?? 0) + 1)
		}
	}

	// The sort is stable, so places with the same count keep their chronological order.
	const [first, second] = [...counts.entries()].sort(([, count1], [, count2]) => count2 - count1)

	if (first === undefined) {
		return []
	}

	if (second === undefined || second[1] * 2 < first[1]) {
		return [first[0]]
	}

	return [first[0], second[0]]
}
