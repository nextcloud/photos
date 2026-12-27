/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Node } from '@nextcloud/files'
import type { FoldersNode } from '../services/FolderContent.ts'

import { File } from '@nextcloud/files'
import { defaultRemoteURL, defaultRootPath, getRemoteURL, getRootPath } from '@nextcloud/files/dav'
import { basename } from '@nextcloud/paths'
import { describe, expect, test, vi } from 'vitest'
import { legacyToViewerFileInfo, toViewerFileInfo } from './fileUtils.ts'

vi.mock('@nextcloud/router', () => ({
	generateUrl: (url: string) => url,
}))

const encodedPaths = [
	['/photo.jpg', '/photo.jpg'],
	['/video_#12.mp4', '/video_%2312.mp4'],
	['/a?b.mp4', '/a%3Fb.mp4'],
	['/100%.mp4', '/100%25.mp4'],
	['/a%23b.mp4', '/a%2523b.mp4'],
	['/with space.mp4', '/with%20space.mp4'],
	['/sub #1/dir?/x.mp4', '/sub%20%231/dir%3F/x.mp4'],
	['/Été/日本 %23 #1.mp4', '/%C3%89t%C3%A9/%E6%97%A5%E6%9C%AC%20%2523%20%231.mp4'],
	['/a%20b.mp4', '/a%2520b.mp4'],
	['/a b.mp4', '/a%20b.mp4'],
]

function davFile(path: string, attributes: Record<string, unknown> = {}): Node {
	return new File({
		id: 42,
		source: `${defaultRemoteURL}${defaultRootPath}${path}`,
		root: defaultRootPath,
		mime: 'video/mp4',
		owner: 'alice',
		attributes: { etag: 'etag-value', hasPreview: true, ...attributes },
	})
}

function folderEntry(path: string): FoldersNode {
	return {
		basename: basename(path),
		etag: 'etag-value',
		fileid: 42,
		filename: `${defaultRootPath}${path}`,
		source: `${defaultRemoteURL}${defaultRootPath}${path}`,
		lastmod: 1700000000,
		mime: 'video/mp4',
		size: 1,
		type: 'file',
		permissions: 'GWD',
		hasPreview: true,
	}
}

describe('toViewerFileInfo', () => {
	test.each([
		'&quot;etag-value&quot;',
		'"etag-value"',
	])('adds the file etag to the default preview URL when quoted as %s', (etag) => {
		const file = {
			fileid: 42,
			basename: 'photo.jpg',
			path: '/photo.jpg',
			source: '/remote.php/dav/files/alice/photo.jpg',
			owner: 'alice',
			permissions: 0,
			attributes: {
				etag,
				hasPreview: true,
			},
		} as unknown as Node

		expect(toViewerFileInfo(file).previewUrl)
			.toBe('/apps/photos/api/v1/preview/42?etag=etag-value&x=4096&y=4096')
	})

	test('converts the live photo metadata file id to a number', () => {
		const file = {
			fileid: 42,
			basename: 'photo.jpg',
			path: '/photo.jpg',
			source: '/remote.php/dav/files/alice/photo.jpg',
			owner: 'alice',
			permissions: 0,
			attributes: {
				etag: 'etag-value',
				hasPreview: true,
				'metadata-files-live-photo': '77',
			},
		} as unknown as Node

		expect(toViewerFileInfo(file).metadataFilesLivePhoto).toBe(77)
	})

	test('leaves the live photo metadata file id undefined when absent', () => {
		const file = {
			fileid: 42,
			basename: 'photo.jpg',
			path: '/photo.jpg',
			source: '/remote.php/dav/files/alice/photo.jpg',
			owner: 'alice',
			permissions: 0,
			attributes: {
				etag: 'etag-value',
				hasPreview: true,
			},
		} as unknown as Node

		expect(toViewerFileInfo(file).metadataFilesLivePhoto).toBeUndefined()
	})

	test.each(encodedPaths)('encodes the source of %s and keeps its filename raw', (path, encoded) => {
		const { source, filename } = toViewerFileInfo(davFile(path))

		expect(source).toBe(`${defaultRemoteURL}${defaultRootPath}${encoded}`)
		expect(filename).toBe(path)
	})

	test('encodes the original file path of a collection photo', () => {
		const original = '/sub #1/a%23b?.mp4'
		const file = davFile('/albums/holiday/42-a.mp4', { 'photos-collection-file-original-filename': original })

		const { source, filename } = toViewerFileInfo(file)

		expect(source).toBe(`${getRemoteURL()}${getRootPath()}/sub%20%231/a%2523b%3F.mp4`)
		expect(filename).toBe(original)
	})
})

describe('legacyToViewerFileInfo', () => {
	test.each(encodedPaths)('encodes the source of %s and keeps its filename raw', (path, encoded) => {
		const { source, filename } = legacyToViewerFileInfo(folderEntry(path))

		expect(source).toBe(`${defaultRemoteURL}${defaultRootPath}${encoded}`)
		expect(filename).toBe(`${defaultRootPath}${path}`)
	})
})
