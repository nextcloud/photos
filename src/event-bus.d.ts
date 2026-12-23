/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
import type { Node } from '@nextcloud/files'

declare module '@nextcloud/event-bus' {
	export interface NextcloudEvents {
		'files:node:deleted': Node
		'files:node:updated': Node
		'navigation-toggled': { open: boolean }
		'photos:file-tags-changed': { fileId: number }
		'photos:user-config-changed': { key: string, value: unknown }
		'toggle-navigation': { open: boolean }
		'viewer:sidebar:open': Node
	}
}

export {}
