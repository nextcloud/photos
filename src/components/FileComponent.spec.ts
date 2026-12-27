/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { VueConstructor } from 'vue'

import { File } from '@nextcloud/files'
import { defaultRemoteURL, defaultRootPath } from '@nextcloud/files/dav'
import { shallowMount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import FileComponent from './FileComponent.vue'
import { getVideoDurationFromUrl } from '../utils/fileUtils.ts'
import { VIDEO_PREVIEW_DELAY } from '../utils/videoPreview.ts'

vi.mock('./PhotoActionsMenu.vue', () => ({ default: { render: () => null } }))
vi.mock('../services/PreviewService.js', () => ({ isCachedPreview: async () => false }))
vi.mock('../utils/fileUtils.ts', () => ({
	getVideoDurationFromUrl: vi.fn(async () => 1),
	toPhotoTarget: () => ({}),
}))

beforeEach(() => {
	vi.useFakeTimers()
	vi.stubGlobal('matchMedia', () => ({ matches: true }))
})

afterEach(() => {
	vi.unstubAllGlobals()
	vi.useRealTimers()
})

test('links, previews and probes a video by its encoded URL', async () => {
	const file = new File({
		id: 42,
		source: `${defaultRemoteURL}${defaultRootPath}/sub #1/a%23b?.mp4`,
		root: defaultRootPath,
		mime: 'video/mp4',
		owner: 'alice',
		attributes: { etag: 'etag-value' },
	})
	const encoded = `${defaultRemoteURL}${defaultRootPath}/sub%20%231/a%2523b%3F.mp4`

	const wrapper = shallowMount(FileComponent as unknown as VueConstructor, { propsData: { file } })
	await wrapper.find('a.file').trigger('mouseenter')
	await vi.advanceTimersByTimeAsync(VIDEO_PREVIEW_DELAY)

	expect(wrapper.find('a.file').attributes('href')).toBe(encoded)
	expect(wrapper.find('video').attributes('src')).toBe(encoded)
	expect(getVideoDurationFromUrl).toHaveBeenCalledWith(encoded)
})
