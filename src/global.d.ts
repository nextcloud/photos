/**
 * SPDX-FileCopyrightText: 2024 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
/// <reference types="@nextcloud/typings" />

declare global {
	const OC: Nextcloud.v32.OC & {
		/** Registered by files_sharing, absent when sharing is disabled. */
		Share?: object
	}

	interface Window {
		/** Theming of the instance, set by the server on every page. */
		_theme?: {
			/** Name of the instance, as set in the theming settings. */
			name?: string
		}
		OCA: {
			Dashboard: {
				register(name: string, callback: (el: HTMLElement) => void): void
			}
			Files: {
				Sidebar: {
					open: (path: string) => void
					close: () => void
					file: string | null | undefined
					registerTab(tab: unknown): void
					Tab: unknown
				}
			}
		}
		OCP?: {
			Accessibility?: {
				/** Whether the reader opted out of the keyboard shortcuts of the apps. */
				disableKeyboardShortcuts?: () => boolean
			}
		}
	}
}

export {}

declare module '*.svg?raw' {
	const content: string
	export default content
}
