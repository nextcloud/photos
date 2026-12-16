/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Album } from '../store/albums.ts'

import { emit } from '@nextcloud/event-bus'
import { mount } from '@vue/test-utils'
import { describe, expect, test, vi } from 'vitest'
import { defineComponent, nextTick, ref } from 'vue'
import { useRefetchOnTagsChange } from './useRefetchOnTagsChange.ts'

vi.mock('../services/PhotoTagService.ts', () => ({ fileTagsChangedEvent: 'photos:file-tags-changed' }))
vi.mock('../services/PhotosFilters/tagsFilter.ts', () => ({ tagsFilterId: 'tags' }))

/**
 * Mount a component showing an album with the given filters.
 *
 * @param filters - Filters of the album
 */
function mountAlbum(filters: Record<string, unknown[]>) {
	const fetchAlbumContent = vi.fn()
	const loading = ref(false)
	const album = { attributes: { filters } } as unknown as Album
	const wrapper = mount(defineComponent({
		setup() {
			useRefetchOnTagsChange(() => album, fetchAlbumContent, loading)
			return () => null
		},
	}))

	return { wrapper, fetchAlbumContent, loading }
}

describe('useRefetchOnTagsChange', () => {
	test('fetches the album again when its filters match tags', () => {
		const { wrapper, fetchAlbumContent } = mountAlbum({ tags: ['1'] })

		emit('photos:file-tags-changed', { fileId: 10 })

		expect(fetchAlbumContent).toHaveBeenCalledOnce()
		wrapper.unmount()
	})

	test('does not fetch an album whose filters match no tag', () => {
		const { wrapper, fetchAlbumContent } = mountAlbum({ tags: [], places: ['Lauris'] })

		emit('photos:file-tags-changed', { fileId: 10 })

		expect(fetchAlbumContent).not.toHaveBeenCalled()
		wrapper.unmount()
	})

	test('stops listening once the album is left', () => {
		const { wrapper, fetchAlbumContent } = mountAlbum({ tags: ['1'] })

		wrapper.unmount()
		emit('photos:file-tags-changed', { fileId: 10 })

		expect(fetchAlbumContent).not.toHaveBeenCalled()
	})

	test('fetches the album once more after a fetch in progress', async () => {
		const { wrapper, fetchAlbumContent, loading } = mountAlbum({ tags: ['1'] })

		loading.value = true
		await nextTick()
		emit('photos:file-tags-changed', { fileId: 10 })
		emit('photos:file-tags-changed', { fileId: 20 })
		expect(fetchAlbumContent).not.toHaveBeenCalled()

		loading.value = false
		await nextTick()

		expect(fetchAlbumContent).toHaveBeenCalledOnce()
		wrapper.unmount()
	})
})
