/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { PhotoFile } from '../store/files.ts'

import { Permission } from '@nextcloud/files'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import PhotoCompare from './PhotoCompare.vue'

vi.mock('@nextcloud/dialogs', () => ({ showError: vi.fn() }))
vi.mock('../services/logger.ts', () => ({ logger: { error: vi.fn() } }))
vi.mock('../store/files.ts', () => ({ useFilesStore: () => ({ togglePhotoFavorite: vi.fn() }) }))

const ModalStub = defineComponent({
	setup(_, { slots }) {
		return () => h('div', slots.default?.())
	},
})

const DialogStub = defineComponent({
	props: { name: String, message: String },
	setup(props, { slots }) {
		return () => h('div', { class: 'dialog' }, [h('p', props.message), slots.actions?.()])
	},
})

const ButtonStub = defineComponent({
	props: { disabled: Boolean, pressed: Boolean },
	emits: ['click', 'update:pressed'],
	setup(props, { emit, slots }) {
		return () => h('button', { disabled: props.disabled, onClick: () => emit('click') }, slots.default?.())
	},
})

/**
 * @param fileid - Id of the photo
 * @param basename - Its name
 * @param permissions - Permissions of the current user on it
 */
function photo(fileid: number, basename: string, permissions: number = Permission.ALL): PhotoFile {
	return {
		fileid,
		basename,
		permissions,
		attributes: { etag: 'etag', favorite: 0, timestamp: 1700000000 },
	} as unknown as PhotoFile
}

const photos = [photo(1, 'first.jpg'), photo(2, 'Tom & Jerry.jpg')]

let wrapper: ReturnType<typeof mountCompare> | undefined

/**
 * @param comparedPhotos - Photos to compare
 */
function mountCompare(comparedPhotos = photos) {
	return mount(PhotoCompare, {
		props: { photos: comparedPhotos },
		global: {
			stubs: {
				NcModal: ModalStub,
				NcDialog: DialogStub,
				NcButton: ButtonStub,
			},
		},
	})
}

/**
 * @param key - Key pressed anywhere on the page
 */
async function press(key: string) {
	document.dispatchEvent(new KeyboardEvent('keydown', { key }))
	await wrapper!.vm.$nextTick()
}

/**
 * @return Whether the photos are zoomed in, which is when they can be zoomed out
 */
function isZoomed(): boolean {
	return wrapper!.get('[aria-label="Zoom out"]').attributes('disabled') === undefined
}

afterEach(() => {
	wrapper?.unmount()
	wrapper = undefined
})

describe('PhotoCompare', () => {
	test('keeps the photo picked once the deletion of the others is confirmed', async () => {
		wrapper = mountCompare()

		await wrapper.findAll('[data-cy-compare-action="delete-others"]')[1].trigger('click')
		expect(wrapper.get('.dialog p').text()).toBe('Tom & Jerry.jpg is kept, the other photo is moved to the trash.')

		await wrapper.get('[data-cy-compare-action="confirm-delete-others"]').trigger('click')

		expect(wrapper.emitted('keep')).toEqual([[photos[1]]])
		expect(wrapper.find('.dialog').exists()).toBe(false)
	})

	test('names the photos as they are in the labels of their actions', () => {
		wrapper = mountCompare()

		expect(wrapper.find('[aria-label="Favorite Tom & Jerry.jpg"]').exists()).toBe(true)
		expect(wrapper.find('[aria-label="Keep Tom & Jerry.jpg and delete the other photos"]').exists()).toBe(true)
	})

	test('cannot delete photos the user is not allowed to delete', () => {
		wrapper = mountCompare([photo(1, 'first.jpg'), photo(2, 'shared.jpg', Permission.READ)])

		const [keepFirst, keepShared] = wrapper.findAll('[data-cy-compare-action="delete-others"]')
		expect(keepFirst.attributes('disabled')).toBeDefined()
		expect(keepShared.attributes('disabled')).toBeUndefined()
	})

	test('zooms with the keyboard', async () => {
		wrapper = mountCompare()

		await press('+')
		expect(isZoomed()).toBe(true)

		await press('0')
		expect(isZoomed()).toBe(false)
	})

	test('leaves the keys to the confirmation while it is open', async () => {
		wrapper = mountCompare()
		await wrapper.findAll('[data-cy-compare-action="delete-others"]')[0].trigger('click')

		await press('+')
		expect(isZoomed()).toBe(false)
	})

	test('does not zoom on a sideways scroll', async () => {
		wrapper = mountCompare()
		const viewport = wrapper.get('.compare__viewport')

		await viewport.trigger('wheel', { deltaX: 30, deltaY: 0 })
		expect(isZoomed()).toBe(false)

		await viewport.trigger('wheel', { deltaY: -100 })
		expect(isZoomed()).toBe(true)
	})
})
