/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { PhotoTarget } from '../utils/fileUtils.ts'

import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import PhotoTagsDialog from './PhotoTagsDialog.vue'

const { emit, service } = vi.hoisted(() => ({
	emit: vi.fn(),
	service: {
		assignTagToFile: vi.fn(),
		createTag: vi.fn(),
		fetchAllTags: vi.fn(),
		fetchTagsForFile: vi.fn(),
		fileTagsChangedEvent: 'photos:file-tags-changed',
		isTagNameTaken: vi.fn(),
		unassignTagFromFile: vi.fn(),
	},
}))

vi.mock('@nextcloud/event-bus', () => ({ emit }))
vi.mock('@nextcloud/dialogs', () => ({ showError: vi.fn() }))
vi.mock('../services/logger.ts', () => ({ logger: { error: vi.fn() } }))
vi.mock('../services/PhotoTagService.ts', () => service)

const dog = { id: '1', displayName: 'Dog', userVisible: true, userAssignable: true, canAssign: true }
const photo = { fileid: 10, basename: 'dog.jpg' } as PhotoTarget

const DialogStub = defineComponent({
	setup(_, { slots }) {
		return () => h('div', slots.default?.())
	},
})

const CheckboxStub = defineComponent({
	props: { modelValue: Boolean, disabled: Boolean },
	emits: ['update:modelValue'],
	setup() {
		return () => h('input')
	},
})

/**
 * Mount the dialog for a photo carrying the tag Dog, once its tags are loaded.
 */
async function mountDialog() {
	const wrapper = mount(PhotoTagsDialog, {
		props: { photo },
		global: {
			stubs: {
				NcDialog: DialogStub,
				NcCheckboxRadioSwitch: CheckboxStub,
				NcButton: true,
				NcLoadingIcon: true,
				NcTextField: true,
			},
		},
	})
	await flushPromises()
	return wrapper
}

describe('PhotoTagsDialog', () => {
	beforeEach(() => {
		vi.clearAllMocks()
		service.fetchAllTags.mockResolvedValue([dog])
		service.fetchTagsForFile.mockResolvedValue([dog])
	})

	test('announces a change of the tags once closed', async () => {
		service.unassignTagFromFile.mockResolvedValue(undefined)
		const wrapper = await mountDialog()

		wrapper.findComponent(CheckboxStub).vm.$emit('update:modelValue', false)
		await flushPromises()
		expect(emit).not.toHaveBeenCalled()

		wrapper.unmount()
		expect(emit).toHaveBeenCalledExactlyOnceWith('photos:file-tags-changed', { fileId: 10 })
	})

	test('announces a change that completes after it was closed', async () => {
		let completeRequest: () => void = () => {}
		service.unassignTagFromFile.mockReturnValue(new Promise<void>((resolve) => {
			completeRequest = resolve
		}))
		const wrapper = await mountDialog()

		wrapper.findComponent(CheckboxStub).vm.$emit('update:modelValue', false)
		wrapper.unmount()
		expect(emit).not.toHaveBeenCalled()

		completeRequest()
		await flushPromises()
		expect(emit).toHaveBeenCalledExactlyOnceWith('photos:file-tags-changed', { fileId: 10 })
	})

	test('announces nothing when no tag changed', async () => {
		const wrapper = await mountDialog()

		wrapper.unmount()

		expect(emit).not.toHaveBeenCalled()
	})
})
