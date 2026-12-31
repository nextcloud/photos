/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { h } from 'vue'
import AlbumHero from './AlbumHero.vue'

vi.mock('@nextcloud/vue/components/NcBlurHash', () => ({ default: { render: () => h('canvas') } }))

describe('AlbumHero', () => {
	afterEach(() => {
		vi.restoreAllMocks()
	})

	test('is a decoration showing the cover of the signed in user', () => {
		const wrapper = mount(AlbumHero, { props: { coverFileId: 12, title: 'Lisbon' } })

		expect(wrapper.find('.album-hero').attributes('aria-hidden')).toBe('true')
		expect(wrapper.find('h1').exists()).toBe(false)
		expect(wrapper.find('img').attributes('src')).toContain('/apps/photos/api/v1/preview/12?')
	})

	test('is not shown without a cover', () => {
		const wrapper = mount(AlbumHero, { props: { title: 'Lisbon' } })

		expect(wrapper.find('.album-hero').exists()).toBe(false)
	})

	test('loads the cover through the public link for visitors', () => {
		const wrapper = mount(AlbumHero, { props: { coverFileId: 12, publicToken: 'a b', title: 'Lisbon' } })

		expect(wrapper.find('img').attributes('src')).toContain('/apps/photos/api/v1/publicPreview/12?')
		expect(wrapper.find('img').attributes('src')).toContain('token=a%20b')
	})

	test('is the heading of the page when standalone', () => {
		const wrapper = mount(AlbumHero, {
			props: { coverFileId: 12, title: 'Lisbon', subtitle: '3 photos', standalone: true },
			slots: { actions: () => h('button', 'Slideshow') },
		})

		expect(wrapper.find('.album-hero').attributes('aria-hidden')).toBeUndefined()
		expect(wrapper.find('h1').text()).toBe('Lisbon')
		expect(wrapper.text()).toContain('3 photos')
		expect(wrapper.find('.album-hero__actions button').text()).toBe('Slideshow')
	})

	test('shows no controls when it is a decoration', () => {
		const wrapper = mount(AlbumHero, {
			props: { coverFileId: 12, title: 'Lisbon' },
			slots: { actions: () => h('button', 'Slideshow') },
		})

		expect(wrapper.find('button').exists()).toBe(false)
	})

	test('keeps the cover in place for people who asked for less motion', () => {
		vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList)
		const addEventListener = vi.spyOn(window, 'addEventListener')

		mount(AlbumHero, { props: { coverFileId: 12, title: 'Lisbon' } })

		expect(addEventListener).not.toHaveBeenCalledWith('scroll', expect.anything(), expect.anything())
	})

	test('falls back to a plain heading when standalone without a cover', () => {
		const wrapper = mount(AlbumHero, { props: { title: 'Lisbon', standalone: true } })

		expect(wrapper.find('.album-hero').classes()).toContain('album-hero--plain')
		expect(wrapper.find('h1').text()).toBe('Lisbon')
		expect(wrapper.find('img').exists()).toBe(false)
	})
})
