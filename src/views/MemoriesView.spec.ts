/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { computed, defineComponent, h, ref } from 'vue'
import YearStatsDialog from '../components/YearStatsDialog.vue'
import MemoriesView from './MemoriesView.vue'

const { spawnDialog, isMobile } = vi.hoisted(() => ({
	spawnDialog: vi.fn(),
	isMobile: { small: false },
}))

vi.mock('@nextcloud/vue/functions/dialog', () => ({ spawnDialog }))
vi.mock('@nextcloud/vue/composables/useIsMobile', async () => {
	const { ref } = await import('vue')
	return { useIsSmallMobile: () => ref(isMobile.small) }
})
vi.mock('@nextcloud/viewer', () => ({ getViewer: vi.fn() }))
vi.mock('../components/YearStatsDialog.vue', () => ({ default: { name: 'YearStatsDialog' } }))
vi.mock('../composables/useLoadedPhotos.ts', () => ({
	useLoadedPhotos: () => ({ photos: computed(() => []), loading: ref(false), loadPhotos: vi.fn() }),
}))

const HeaderNavigationStub = defineComponent({
	setup(_, { slots }) {
		return () => h('header', slots.default?.())
	},
})

const ButtonStub = defineComponent({
	emits: ['click'],
	setup(_, { slots, emit, attrs }) {
		return () => h('button', { 'aria-label': attrs['aria-label'], onClick: () => emit('click') }, slots.default?.())
	},
})

/**
 * Mount the view, with its header reduced to the buttons it holds.
 */
function mountView() {
	return mount(MemoriesView, {
		props: { rootTitle: 'Memories' },
		global: {
			stubs: {
				HeaderNavigation: HeaderNavigationStub,
				NcButton: ButtonStub,
				NcEmptyContent: true,
				EmptyIllustration: true,
			},
		},
	})
}

describe('MemoriesView', () => {
	beforeEach(() => {
		vi.clearAllMocks()
		vi.useFakeTimers({ toFake: ['Date'] })
		vi.setSystemTime(new Date(2026, 11, 18))
		isMobile.small = false
	})

	afterEach(() => {
		vi.useRealTimers()
	})

	test('offers the numbers of the current year', () => {
		const button = mountView().find('header button')

		expect(button.text()).toBe('Your 2026 in numbers')
	})

	test('opens the numbers of the current year', async () => {
		await mountView().find('header button').trigger('click')

		expect(spawnDialog).toHaveBeenCalledWith(YearStatsDialog, { year: 2026 })
	})

	test('shows only the icon on small screens, named for screen readers', () => {
		isMobile.small = true

		const button = mountView().find('header button')

		expect(button.text()).toBe('')
		expect(button.attributes('aria-label')).toBe('Your 2026 in numbers')
	})
})
