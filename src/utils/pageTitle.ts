/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

/** Title the server gave the page, which ends with the name of the instance. */
const baseTitle = document.title

/**
 * Name the browser tab after the page, followed by the name of the instance.
 *
 * @param title - Name of the page, the instance name alone when empty
 */
export function setPageTitle(title?: string): void {
	document.title = title ? `${title} - ${baseTitle}` : baseTitle
}
