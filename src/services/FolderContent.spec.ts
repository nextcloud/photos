/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import axios from '@nextcloud/axios'
import { defaultRemoteURL, defaultRootPath } from '@nextcloud/files/dav'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import getFolderContent from './FolderContent.ts'

vi.mock('@nextcloud/axios', () => ({
	default: { get: vi.fn() },
}))

vi.mock('@nextcloud/router', () => ({
	generateUrl: (url: string) => url,
}))

vi.mock('./AllowedMimes.js', () => ({
	default: ['video/mp4'],
}))

function respondWith(...entries: { filename: string, type?: string }[]) {
	vi.mocked(axios.get).mockResolvedValue({
		data: entries.map((entry) => ({ type: 'file', mime: 'video/mp4', ...entry })),
	})
}

describe('FolderContent', () => {
	beforeEach(() => {
		vi.mocked(axios.get).mockReset()
	})

	test.each([
		'/100%.mp4',
		'/a%23b.mp4',
		'/a%20b.mp4',
		'/Été/日本 %23 #1.mp4',
	])('keeps the name of %s', async (path) => {
		respondWith({ filename: path })

		await expect(getFolderContent('/')).resolves.toMatchObject({
			files: [{ source: `${defaultRemoteURL}${defaultRootPath}${path}` }],
		})
	})

	test('encodes the requested folder path and still recognises the folder itself', async () => {
		respondWith({ filename: '/sub #1/dir?', type: 'dir' })

		const { folder, folders } = await getFolderContent('/sub #1/dir?')

		expect(axios.get).toHaveBeenCalledWith('/apps/photos/api/v1/albums/sub%20%231/dir%3F', {})
		expect(folder?.filename).toBe(`${defaultRootPath}/sub #1/dir?`)
		expect(folders).toEqual([])
	})

	test('requests the root with a single trailing slash', async () => {
		respondWith()

		await getFolderContent('/')

		expect(axios.get).toHaveBeenCalledWith('/apps/photos/api/v1/albums/', {})
	})

	test('encodes the path of a shared folder', async () => {
		respondWith()

		await getFolderContent('/clips #1', { shared: true })

		expect(axios.get).toHaveBeenCalledWith('/apps/photos/api/v1/shared/clips%20%231', { shared: true })
	})
})
