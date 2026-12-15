/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

interface PositionedSection {
	key: string
	height: number
}

/**
 * Distance from the top of the list to the header of a section.
 *
 * @param sections - Sections of the list, in display order
 * @param headerHeight - Height of the header above each section
 * @param key - Key of the section
 * @return The distance, or null when no section has the key
 */
export function sectionTop(sections: PositionedSection[], headerHeight: number, key: string): number | null {
	let top = 0
	for (const section of sections) {
		if (section.key === key) {
			return top
		}
		top += headerHeight + section.height
	}
	return null
}

/**
 * Key of the section shown at a distance from the top of the list: the first
 * section above it, the last one below the end of the list.
 *
 * @param sections - Sections of the list, in display order
 * @param headerHeight - Height of the header above each section
 * @param offset - Distance from the top of the list
 * @return The key, or an empty string when there is no section
 */
export function sectionAtOffset(sections: PositionedSection[], headerHeight: number, offset: number): string {
	let bottom = 0
	for (const section of sections) {
		bottom += headerHeight + section.height
		if (offset < bottom) {
			return section.key
		}
	}
	return sections[sections.length - 1]?.key ?? ''
}
