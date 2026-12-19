/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { configChangedEvent, getFolder, useUserConfigStore } from './userConfig.ts'

const { axios, davClient, emit, initialState, logger, showError } = vi.hoisted(() => ({
	axios: { put: vi.fn() },
	davClient: { stat: vi.fn(), createDirectory: vi.fn() },
	emit: vi.fn(),
	initialState: {} as Record<string, string>,
	logger: { debug: vi.fn(), fatal: vi.fn() },
	showError: vi.fn(),
}))

vi.mock('@nextcloud/axios', () => ({ default: axios }))
vi.mock('@nextcloud/dialogs', () => ({ showError }))
vi.mock('../services/DavClient.ts', () => ({ davClient }))
vi.mock('../services/logger.ts', () => ({ logger }))
vi.mock('@nextcloud/files/dav', () => ({
	defaultRootPath: '/dav',
	getDefaultPropfind: vi.fn(),
	resultToNode: (data: unknown) => data,
}))
vi.mock('@nextcloud/event-bus', () => ({ emit }))
vi.mock('@nextcloud/initial-state', () => ({
	loadState: (app: string, key: string, fallback: string) => initialState[key] ?? fallback,
}))
// Without an account the store does not stat the photos folder.
vi.mock('@nextcloud/auth', () => ({ getCurrentUser: () => null }))
vi.mock('@nextcloud/router', () => ({ generateUrl: (url: string) => `/index.php/${url}` }))

describe('useUserConfigStore', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
		vi.clearAllMocks()
		for (const key of Object.keys(initialState)) {
			delete initialState[key]
		}
	})

	test('falls back to the defaults without initial state', () => {
		const store = useUserConfigStore()

		expect(store.croppedLayout).toBe(false)
		expect(store.gridDensity).toBe('medium')
		expect(store.photosSourceFolders).toEqual(['/Photos'])
		expect(store.photosLocation).toBe('')
		expect(store.albumsSortOrder).toBe('recent')
		expect(store.albumPhotosSortOrder).toBe('oldest')
	})

	test('reads the initial state the server rendered', () => {
		initialState.croppedLayout = 'true'
		initialState.gridDensity = 'large'
		initialState.photosSourceFolders = '["/Photos","/Camera"]'
		initialState.photosLocation = '/Photos'
		initialState.albumsSortOrder = 'name'
		initialState.albumPhotosSortOrder = 'newest'

		const store = useUserConfigStore()

		expect(store.croppedLayout).toBe(true)
		expect(store.gridDensity).toBe('large')
		expect(store.photosSourceFolders).toEqual(['/Photos', '/Camera'])
		expect(store.photosLocation).toBe('/Photos')
		expect(store.albumsSortOrder).toBe('name')
		expect(store.albumPhotosSortOrder).toBe('newest')
	})

	test('ignores sort orders it does not know', () => {
		initialState.albumsSortOrder = 'size'
		initialState.albumPhotosSortOrder = 'random'

		const store = useUserConfigStore()

		expect(store.albumsSortOrder).toBe('recent')
		expect(store.albumPhotosSortOrder).toBe('oldest')
	})

	test('ignores a grid density it does not know', () => {
		initialState.gridDensity = 'huge'

		expect(useUserConfigStore().gridDensity).toBe('medium')
	})

	test('updateUserConfig persists a string as is and announces the change', async () => {
		const store = useUserConfigStore()

		await store.updateUserConfig('gridDensity', 'small')

		expect(store.gridDensity).toBe('small')
		expect(axios.put).toHaveBeenCalledWith('/index.php/apps/photos/api/v1/config/gridDensity', { value: 'small' })
		expect(emit).toHaveBeenCalledWith(configChangedEvent, { key: 'gridDensity', value: 'small' })
	})

	test('updateUserConfig serializes anything else', async () => {
		const store = useUserConfigStore()

		await store.updateUserConfig('photosSourceFolders', ['/Photos', '/Camera'])
		await store.updateUserConfig('croppedLayout', true)

		expect(store.photosSourceFolders).toEqual(['/Photos', '/Camera'])
		expect(axios.put).toHaveBeenCalledWith('/index.php/apps/photos/api/v1/config/photosSourceFolders', { value: '["/Photos","/Camera"]' })
		expect(axios.put).toHaveBeenCalledWith('/index.php/apps/photos/api/v1/config/croppedLayout', { value: 'true' })
	})
})

describe('getFolder', () => {
	test('creates the folder when it does not exist yet', async () => {
		davClient.stat.mockRejectedValueOnce({ response: { status: 404 } }).mockResolvedValueOnce({ data: { path: '/Photos' } })

		await expect(getFolder('/Photos')).resolves.toEqual({ path: '/Photos' })
		expect(davClient.createDirectory).toHaveBeenCalledWith('/dav/Photos/')
	})

	test('gives up quietly when the folder is forbidden', async () => {
		davClient.stat.mockRejectedValueOnce({ response: { status: 403 } })

		await expect(getFolder('/Photos')).rejects.toThrow("Couldn't fetch photos upload folder")
		expect(showError).not.toHaveBeenCalled()
	})

	test('reports any other failure', async () => {
		davClient.stat.mockRejectedValueOnce(new Error('network down'))

		await expect(getFolder('/Photos')).rejects.toThrow("Couldn't fetch photos upload folder")
		expect(showError).toHaveBeenCalled()
		expect(logger.fatal).toHaveBeenCalled()
	})
})
