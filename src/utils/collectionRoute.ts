/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

/**
 * Path to a collection, with its name encoded as one URL path segment.
 *
 * @param parentRoute - Route of the collection list
 * @param collectionName - Basename of the collection
 */
export function collectionRoute(parentRoute: string, collectionName: string): string {
	return `${parentRoute}/${encodeURIComponent(collectionName)}`
}
