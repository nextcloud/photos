/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Tag } from '../../store/systemtags.ts'

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { getTag, tagsFilter } from './tagsFilter.ts'

const { getSystemTags, getTaggedFileIds, showError, tagsInstalled } = vi.hoisted(() => ({
	getSystemTags: vi.fn(),
	getTaggedFileIds: vi.fn(),
	showError: vi.fn(),
	tagsInstalled: { value: true },
}))

vi.mock('../SystemTags.ts', () => ({ getSystemTags }))
vi.mock('../TaggedImages.ts', () => ({ getTaggedImages: vi.fn(), getTaggedFileIds }))
vi.mock('../AreTagsInstalled.ts', () => ({
	get areTagsInstalled() {
		return tagsInstalled.value
	},
}))
vi.mock('../logger.ts', () => ({ logger: { error: vi.fn(), debug: vi.fn() } }))
vi.mock('@nextcloud/dialogs', () => ({ showError }))
vi.mock('@nextcloud/router', () => ({ generateUrl: (url: string) => `/index.php${url}` }))
vi.mock('../../components/PhotosFilters/TagOption.vue', () => ({ default: {} }))

/**
 * @param id - Id of the tag
 * @param name - Display name of the tag
 * @param filesAssigned - Number of files carrying the tag
 */
function makeTag(id: string, name: string, filesAssigned = 1): Tag {
	return {
		id,
		attributes: {
			'display-name': name,
			'user-visible': true,
			'user-assignable': true,
			'can-assign': true,
			'files-assigned': filesAssigned,
			'reference-fileid': Number(id) * 100,
		},
	} as unknown as Tag
}

/**
 * Extract the file ids the query compares.
 *
 * @param query - The DAV query to extract the file ids from
 */
function getFileIds(query: string): number[] {
	return [...query.matchAll(/<d:literal>(\d+)<\/d:literal>/g)].map(([, fileId]) => Number(fileId))
}

describe('tagsFilter', () => {
	beforeEach(() => {
		vi.resetAllMocks()
		tagsInstalled.value = true
		tagsFilter.clearCache!()
	})

	/**
	 * @param imageTags - Tags the server lists for images
	 * @param videoTags - Tags the server lists for videos
	 */
	function mockTags(imageTags: Tag[], videoTags: Tag[] = []): void {
		getSystemTags.mockImplementation(async (mediaType: string) => (mediaType === 'image' ? imageTags : videoTags))
	}

	describe('getOptions', () => {
		test('offers the tags sorted by name, with a preview when they carry files', async () => {
			mockTags([makeTag('1', 'Dog'), makeTag('2', 'Beach', 0)])

			expect(await tagsFilter.getOptions()).toEqual([
				{ filterId: 'tags', label: 'Beach', value: '2', imgSrc: undefined },
				{ filterId: 'tags', label: 'Dog', value: '1', imgSrc: '/index.php/apps/photos/api/v1/preview/100?x=64&y=64' },
			])
		})

		test('offers the tags as they are now, not as they were first fetched', async () => {
			mockTags([makeTag('1', 'Dog')])
			await tagsFilter.getOptions()
			mockTags([makeTag('2', 'Beach')])

			expect((await tagsFilter.getOptions()).map(({ label }) => label)).toEqual(['Beach'])
		})

		test('offers the tags carried only by videos, and a tag on both once', async () => {
			const dogOnVideos = makeTag('1', 'Dog')
			mockTags([makeTag('1', 'Dog'), makeTag('2', 'Beach')], [dogOnVideos, makeTag('3', 'Drone')])

			expect((await tagsFilter.getOptions()).map(({ label }) => label)).toEqual(['Beach', 'Dog', 'Drone'])
			expect(getSystemTags).toHaveBeenCalledWith('image')
			expect(getSystemTags).toHaveBeenCalledWith('video')
			// The entry of the images is kept, for its preview.
			expect(getTag('1')).not.toBe(dogOnVideos)
		})

		test('offers nothing when the tags are not installed', async () => {
			tagsInstalled.value = false

			expect(await tagsFilter.getOptions()).toEqual([])
			expect(getSystemTags).not.toHaveBeenCalled()
		})

		test('offers nothing when the tags cannot be fetched', async () => {
			getSystemTags.mockRejectedValue(new Error('Network error'))

			expect(await tagsFilter.getOptions()).toEqual([])
		})
	})

	describe('getQuery', () => {
		test('matches the files of any of the tags, once each', async () => {
			getTaggedFileIds.mockImplementation(async (tagId: string) => (tagId === '1' ? [10, 20] : [20, 30]))

			const query = await tagsFilter.getQuery(['1', '2'])

			expect(query.startsWith('<d:or>')).toBe(true)
			expect(query).toContain('<oc:fileid/>')
			expect(getFileIds(query)).toEqual([10, 20, 30])
		})

		test('matches no file when the tags carry none', async () => {
			getTaggedFileIds.mockResolvedValue([])

			expect(getFileIds(await tagsFilter.getQuery(['1']))).toEqual([0])
		})

		test('matches no file and warns when the files of the tags cannot be listed', async () => {
			getTaggedFileIds.mockRejectedValue(new Error('Network error'))

			expect(getFileIds(await tagsFilter.getQuery(['1']))).toEqual([0])
			expect(showError).toHaveBeenCalledOnce()
		})

		test('lists the files of the same tags only once', async () => {
			getTaggedFileIds.mockResolvedValue([10])

			await tagsFilter.getQuery(['1', '2'])
			await tagsFilter.getQuery(['2', '1'])

			expect(getTaggedFileIds).toHaveBeenCalledTimes(2)
		})

		test('lists the files again for another selection, or once the cache is cleared', async () => {
			getTaggedFileIds.mockResolvedValue([10])

			await tagsFilter.getQuery(['1'])
			await tagsFilter.getQuery(['2'])
			tagsFilter.clearCache!()
			getTaggedFileIds.mockResolvedValue([20])

			expect(getFileIds(await tagsFilter.getQuery(['2']))).toEqual([20])
			expect(getTaggedFileIds).toHaveBeenCalledTimes(3)
		})

		test('lists the files again after a failure', async () => {
			getTaggedFileIds.mockRejectedValueOnce(new Error('Network error')).mockResolvedValue([10])

			await tagsFilter.getQuery(['1'])

			expect(getFileIds(await tagsFilter.getQuery(['1']))).toEqual([10])
		})
	})
})
