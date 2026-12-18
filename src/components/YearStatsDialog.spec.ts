/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { YearStats } from '../services/yearStats.ts'

import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import YearStatsDialog from './YearStatsDialog.vue'

const { showError, logger, yearStats, renderYearStatsCard } = vi.hoisted(() => ({
	showError: vi.fn(),
	logger: { error: vi.fn() },
	yearStats: { fetchYearFiles: vi.fn(), computeYearStats: vi.fn() },
	renderYearStatsCard: vi.fn(),
}))

vi.mock('@nextcloud/dialogs', () => ({ showError }))
vi.mock('../services/logger.ts', () => ({ logger }))
vi.mock('../services/yearStats.ts', () => yearStats)
vi.mock('../utils/yearStatsCard.ts', () => ({ renderYearStatsCard }))

const DialogStub = defineComponent({
	emits: ['closing'],
	setup(_, { slots }) {
		return () => h('div', [slots.default?.(), h('footer', slots.actions?.())])
	},
})

const ButtonStub = defineComponent({
	emits: ['click'],
	setup(_, { slots, emit }) {
		return () => h('button', { onClick: () => emit('click') }, slots.default?.())
	},
})

const EmptyContentStub = defineComponent({
	props: { name: String, description: String },
	setup(props) {
		return () => h('p', { class: 'empty' }, [props.name, props.description].filter(Boolean).join(' – '))
	},
})

const STATS: YearStats = {
	year: 2026,
	photoCount: 12,
	videoCount: 3,
	dayCount: 4,
	placeCount: 2,
	busiestMonth: { month: '202608', count: 9 },
	busiestDay: { date: new Date(2026, 7, 14), count: 5 },
	topPlaces: [{ name: 'Rock & Roll', count: 6 }, { name: 'Paris', count: 2 }],
}

const EMPTY_STATS: YearStats = {
	...STATS,
	photoCount: 0,
	videoCount: 0,
	dayCount: 0,
	placeCount: 0,
	busiestMonth: null,
	busiestDay: null,
	topPlaces: [],
}

/**
 * Mount the dialog for 2026, and let it load.
 */
async function mountDialog() {
	const wrapper = mount(YearStatsDialog, {
		props: { year: 2026 },
		global: {
			stubs: {
				NcDialog: DialogStub,
				NcButton: ButtonStub,
				NcEmptyContent: EmptyContentStub,
				NcLoadingIcon: true,
			},
		},
	})
	await flushPromises()
	return wrapper
}

/**
 * @param wrapper - Mounted dialog
 * @param label - Text of the button
 */
function findButton(wrapper: Awaited<ReturnType<typeof mountDialog>>, label: string) {
	return wrapper.findAll('button').find((button) => button.text() === label)
}

describe('YearStatsDialog', () => {
	beforeEach(() => {
		vi.clearAllMocks()
		yearStats.fetchYearFiles.mockResolvedValue([])
		yearStats.computeYearStats.mockReturnValue(STATS)
		renderYearStatsCard.mockResolvedValue(new Blob(['png'], { type: 'image/png' }))
		URL.createObjectURL = vi.fn(() => 'blob:card')
		URL.revokeObjectURL = vi.fn()
	})

	afterEach(() => {
		vi.unstubAllGlobals()
	})

	test('shows how many files are counted so far while loading', async () => {
		yearStats.fetchYearFiles.mockImplementation((_year, _signal, onProgress) => {
			onProgress(500)
			return new Promise(() => {})
		})

		const wrapper = await mountDialog()

		expect(wrapper.find('.empty').text()).toBe('Counting your photos… – 500 photos and videos so far')
		expect(wrapper.find('img').exists()).toBe(false)
		expect(wrapper.find('footer').findAll('button')).toHaveLength(0)
	})

	test('fetches the year it is opened for', async () => {
		await mountDialog()

		expect(yearStats.fetchYearFiles).toHaveBeenCalledWith(2026, expect.any(AbortSignal), expect.any(Function))
		expect(yearStats.computeYearStats).toHaveBeenCalledWith([], 2026)
		expect(renderYearStatsCard).toHaveBeenCalledWith(STATS)
	})

	test('shows the card, described for the assistive technologies', async () => {
		const wrapper = await mountDialog()

		const card = wrapper.find('img')
		expect(card.attributes('src')).toBe('blob:card')
		expect(card.attributes('alt')).toBe('12 photos. 3 videos. 4 days with photos. 2 places. '
			+ 'Busiest month: August. Busiest day: August 14. Top places: Rock & Roll and Paris')
	})

	test('neither draws a card nor offers it for a year without photos', async () => {
		yearStats.computeYearStats.mockReturnValue(EMPTY_STATS)

		const wrapper = await mountDialog()

		expect(wrapper.find('.empty').text()).toBe('No photos or videos from 2026 yet')
		expect(renderYearStatsCard).not.toHaveBeenCalled()
		expect(wrapper.find('footer').findAll('button')).toHaveLength(0)
	})

	test('tells when the year could not be counted', async () => {
		yearStats.fetchYearFiles.mockRejectedValue(new Error('Network error'))

		const wrapper = await mountDialog()

		expect(wrapper.find('.empty').text()).toBe('Could not count your photos – Please try again later.')
		expect(logger.error).toHaveBeenCalled()
	})

	test('downloads the card', async () => {
		const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
		const wrapper = await mountDialog()

		await findButton(wrapper, 'Download image')!.trigger('click')

		const link = click.mock.contexts[0] as HTMLAnchorElement
		expect(link.href).toBe('blob:card')
		expect(link.download).toBe('photos-2026-in-numbers.png')
	})

	test('offers to share only where files can be shared', async () => {
		vi.stubGlobal('navigator', { ...navigator, canShare: () => false })
		expect(findButton(await mountDialog(), 'Share')).toBeUndefined()

		vi.stubGlobal('navigator', { ...navigator, canShare: () => true })
		expect(findButton(await mountDialog(), 'Share')).toBeDefined()
	})

	test('shares the card as an image file', async () => {
		const share = vi.fn().mockResolvedValue(undefined)
		vi.stubGlobal('navigator', { ...navigator, canShare: () => true, share })
		const wrapper = await mountDialog()

		await findButton(wrapper, 'Share')!.trigger('click')
		await flushPromises()

		const { files, title } = share.mock.calls[0][0]
		expect(title).toBe('Your 2026 in numbers')
		expect(files[0].name).toBe('photos-2026-in-numbers.png')
		expect(files[0].type).toBe('image/png')
		expect(showError).not.toHaveBeenCalled()
	})

	test('stays quiet when the share sheet is dismissed', async () => {
		const share = vi.fn().mockRejectedValue(new DOMException('Share canceled', 'AbortError'))
		vi.stubGlobal('navigator', { ...navigator, canShare: () => true, share })
		const wrapper = await mountDialog()

		await findButton(wrapper, 'Share')!.trigger('click')
		await flushPromises()

		expect(showError).not.toHaveBeenCalled()
		expect(logger.error).not.toHaveBeenCalled()
	})

	test('tells when the card could not be shared', async () => {
		const share = vi.fn().mockRejectedValue(new DOMException('Not allowed', 'NotAllowedError'))
		vi.stubGlobal('navigator', { ...navigator, canShare: () => true, share })
		const wrapper = await mountDialog()

		await findButton(wrapper, 'Share')!.trigger('click')
		await flushPromises()

		expect(showError).toHaveBeenCalledWith('Could not share the image')
	})

	test('stops fetching when closed while loading', async () => {
		let signal: AbortSignal | undefined
		yearStats.fetchYearFiles.mockImplementation((_year, abortSignal) => {
			signal = abortSignal
			return new Promise(() => {})
		})
		const wrapper = await mountDialog()

		wrapper.unmount()

		expect(signal?.aborted).toBe(true)
	})

	test('does not keep the card when closed while drawing it', async () => {
		let finishDrawing: (blob: Blob) => void = () => {}
		renderYearStatsCard.mockReturnValue(new Promise((resolve) => {
			finishDrawing = resolve
		}))
		const wrapper = await mountDialog()

		wrapper.unmount()
		finishDrawing(new Blob(['png'], { type: 'image/png' }))
		await flushPromises()

		expect(URL.createObjectURL).not.toHaveBeenCalled()
		expect(logger.error).not.toHaveBeenCalled()
	})

	test('releases the card once closed', async () => {
		const wrapper = await mountDialog()

		wrapper.unmount()

		expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:card')
	})

	test('asks to be closed when the dialog closes', async () => {
		const wrapper = await mountDialog()

		wrapper.findComponent(DialogStub).vm.$emit('closing')

		expect(wrapper.emitted('close')).toHaveLength(1)
	})
})
