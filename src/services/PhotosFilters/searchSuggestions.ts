/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { FilterOption, PhotosFilter } from './PhotosFilter.ts'

/** Suggestions shown per group, the filter buttons list all the options of a kind. */
export const groupSizeLimit = 5

export type SearchEntry = {
	key: string
	label: string
	/** Icon shown when there is no preview. */
	icon: string
	imgSrc?: string
	/** The filter option the entry picks. */
	option?: FilterOption<unknown>
	/** The album the entry opens. */
	albumName?: string
}

export type SearchGroup = {
	id: string
	heading: string
	entries: SearchEntry[]
}

export type AlbumSummary = {
	name: string
	imgSrc?: string
}

/**
 * @param label - Label to look in
 * @param query - Text typed in the search field
 */
function matches(label: string, query: string): boolean {
	return label.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())
}

/**
 * The options of a filter matching the typed text, followed by the ones the
 * filter builds from it, leaving out the picked ones.
 *
 * @param filter - The filter to suggest options of
 * @param options - The loaded options of the filter
 * @param query - Text typed in the search field
 * @param isSelected - Whether an option is picked already
 * @return The group, or null when nothing matches
 */
export function getFilterGroup(
	filter: PhotosFilter<unknown>,
	options: FilterOption<unknown>[],
	query: string,
	isSelected: (option: FilterOption<unknown>) => boolean,
): SearchGroup | null {
	const entries = [
		...options.filter((option) => matches(option.label, query)),
		...(filter.getSuggestions?.(query) ?? []),
	]
		.filter((option) => !isSelected(option))
		.slice(0, groupSizeLimit)
		.map((option) => ({
			key: `${filter.id}:${JSON.stringify(option.value) ?? option.label}`,
			label: option.label,
			icon: filter.icon,
			imgSrc: option.imgSrc,
			option,
		}))

	return entries.length === 0 ? null : { id: filter.id, heading: filter.groupLabel, entries }
}

/**
 * The albums whose name contains the typed text.
 *
 * @param heading - Heading of the group
 * @param icon - Icon of an album without cover
 * @param albums - The albums of the user
 * @param query - Text typed in the search field
 * @return The group, or null when nothing matches
 */
export function getAlbumGroup(heading: string, icon: string, albums: AlbumSummary[], query: string): SearchGroup | null {
	const entries = albums
		.filter((album) => matches(album.name, query))
		.slice(0, groupSizeLimit)
		.map((album) => ({
			key: `album:${album.name}`,
			label: album.name,
			icon,
			imgSrc: album.imgSrc,
			albumName: album.name,
		}))

	return entries.length === 0 ? null : { id: 'albums', heading, entries }
}
