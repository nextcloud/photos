/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { Collection } from '../../services/collectionFetcher.ts'

import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { useFacesStore } from '../../store/faces.ts'
import FaceCover from './FaceCover.vue'

vi.mock('../../composables/useFetchFaces.ts', () => ({ useFetchFaces: vi.fn() }))
vi.mock('@nextcloud/l10n', () => ({ n: () => '' }))
vi.mock('@nextcloud/router', () => ({ generateUrl: (url: string) => url }))

describe('FaceCover', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
	})

	test('renders while the face list is still loading', () => {
		const wrapper = mount(FaceCover, { props: { baseName: '123' } })

		expect(wrapper.find('img').attributes('src')).toBe('')
		expect(wrapper.find('.face-cover__details__second-line').exists()).toBe(false)
	})

	test('does not request a preview when the face has no cover', () => {
		useFacesStore().addFaces([{
			basename: '123',
			attributes: { 'face-preview-image': '{}', nbItems: 0 },
		} as unknown as Collection])

		const wrapper = mount(FaceCover, { props: { baseName: '123' } })

		expect(wrapper.find('img').attributes('src')).toBe('')
	})
})