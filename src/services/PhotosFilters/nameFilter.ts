/*!
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { PhotosFilter } from './PhotosFilter.ts'

import magnifySvg from '@mdi/svg/svg/magnify.svg?raw'
import { t } from '@nextcloud/l10n'
import { encode } from 'he'
import NameOption from '../../components/PhotosFilters/NameOption.vue'

export type NameValueType = string

export const nameFilterId = 'name'

/**
 * Escape a search term so it can be used as a DAV literal:
 * the `LIKE` wildcards are escaped first, then the XML entities.
 *
 * @param searchTerm - Term typed by the user
 */
function escapeSearchTerm(searchTerm: string): string {
	return encode(searchTerm.replace(/[\\%_]/g, '\\$&'))
}

/**
 * Free text filter matching the name of the files.
 *
 * It has no options to pick from, the search field suggests the typed text.
 */
export const nameFilter: PhotosFilter<NameValueType> = {
	id: nameFilterId,
	icon: magnifySvg,
	groupLabel: t('photos', 'File names'),
	renderOptionComponent: NameOption,
	async getOptions() {
		return []
	},
	getSuggestions(query: string) {
		const searchTerm = query.trim()
		if (searchTerm === '') {
			return []
		}

		return [{
			filterId: nameFilterId,
			// Rendered as text: the term must not be escaped as HTML.
			label: t('photos', 'Search file names for "{searchTerm}"', { searchTerm }, undefined, { escape: false, sanitize: false }),
			value: searchTerm,
		}]
	},
	getQuery(searchTerms: NameValueType[]): string {
		// A substring match on the file name, all terms have to match.
		const comparisons = searchTerms
			.map((searchTerm) => searchTerm.trim())
			.filter((searchTerm) => searchTerm.length > 0)
			.map((searchTerm) => `
				<d:like>
					<d:prop><d:displayname/></d:prop>
					<d:literal>%${escapeSearchTerm(searchTerm)}%</d:literal>
				</d:like>`)

		if (comparisons.length === 0) {
			return ''
		}

		return `<d:and>${comparisons.join('')}</d:and>`
	},
}
