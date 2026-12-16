/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { emit } from '@nextcloud/event-bus'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { nextTick } from 'vue'
import { useFilterStore } from './filters.ts'

const { asyncQuery, clearCache } = vi.hoisted(() => ({ asyncQuery: vi.fn(), clearCache: vi.fn() }))

vi.mock('../services/PhotoTagService.ts', () => ({ fileTagsChangedEvent: 'photos:file-tags-changed' }))
vi.mock('../services/PhotosFilters/index.ts', () => ({
	photosFilters: [
		{ id: 'sync', getQuery: (values: string[]) => `<sync>${values.join(',')}</sync>` },
		{ id: 'async', getQuery: asyncQuery, clearCache },
	],
}))

/**
 * Let the watcher of the store run, and the queries it awaits resolve.
 */
async function flush(): Promise<void> {
	await nextTick()
	await new Promise((resolve) => setTimeout(resolve))
}

describe('useFilterStore', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
		vi.clearAllMocks()
	})

	test('has no query without selected filters', () => {
		expect(useFilterStore().filtersQuery).toBe('')
	})

	test('combines the queries of the selected filters, awaiting the asynchronous ones', async () => {
		asyncQuery.mockImplementation(async (values: string[]) => `<async>${values.join(',')}</async>`)
		const store = useFilterStore()

		store.selectedFilters.sync.push('a')
		store.selectedFilters.async.push('b')
		await flush()

		expect(store.filtersQuery).toBe('<sync>a</sync>\n<async>b</async>')
	})

	test('keeps the query of the latest selection when an older one answers last', async () => {
		let answerOlderSelection: (query: string) => void = () => {}
		asyncQuery
			.mockImplementationOnce(() => new Promise((resolve) => {
				answerOlderSelection = resolve
			}))
			.mockImplementationOnce(async () => '<async>latest</async>')
		const store = useFilterStore()

		store.selectedFilters.async.push('older')
		await flush()
		store.selectedFilters.async.push('latest')
		await flush()
		answerOlderSelection('<async>older</async>')
		await flush()

		expect(store.filtersQuery).toBe('<async>latest</async>')
	})

	test('builds the query again when the tags of a file change', async () => {
		let taggedFiles = '10,20'
		asyncQuery.mockImplementation(async () => `<async>${taggedFiles}</async>`)
		const store = useFilterStore()

		store.selectedFilters.async.push('tag')
		await flush()
		expect(store.filtersQuery).toBe('<async>10,20</async>')

		taggedFiles = '10'
		emit('photos:file-tags-changed', { fileId: 20 })
		await flush()

		expect(clearCache).toHaveBeenCalled()
		expect(store.filtersQuery).toBe('<async>10</async>')
	})

	test('lets a filter forget its cache once it is not used anymore', async () => {
		asyncQuery.mockImplementation(async () => '<async/>')
		const store = useFilterStore()

		store.selectedFilters.async.push('tag')
		await flush()
		expect(clearCache).not.toHaveBeenCalled()

		store.selectedFilters.async.splice(0)
		await flush()
		expect(clearCache).toHaveBeenCalledOnce()
	})
})
