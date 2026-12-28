/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type * as L10n from '@nextcloud/l10n'
import type { YearStats } from '../services/yearStats.ts'

import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { renderYearStatsCard } from './yearStatsCard.ts'

const { l10n } = vi.hoisted(() => ({ l10n: { locale: 'en-US', rtl: false } }))

vi.mock('@nextcloud/l10n', async (importOriginal) => ({
	...await importOriginal<typeof L10n>(),
	getCanonicalLocale: () => l10n.locale,
	isRTL: () => l10n.rtl,
}))

type DrawnText = { text: string, x: number, align: CanvasTextAlign, direction: CanvasDirection }

/**
 * A 2D context recording the text drawn on it. Text is measured as half of the
 * font size per character, which is enough to exercise the fitting.
 */
class FakeContext {
	font = '10px sans-serif'
	globalAlpha = 1
	textAlign: CanvasTextAlign = 'start'
	textBaseline: CanvasTextBaseline = 'alphabetic'
	direction: CanvasDirection = 'ltr'
	fillStyle = '#000000'
	texts: DrawnText[] = []

	fillText(text: string, x: number): void {
		this.texts.push({ text, x, align: this.textAlign, direction: this.direction })
	}

	measureText(text: string): { width: number } {
		return { width: [...text].length * Number.parseInt(this.font.replace(/^bold /, '')) / 2 }
	}

	getImageData() {
		return { data: [255, 255, 255, 255] }
	}

	createRadialGradient() {
		return { addColorStop: vi.fn() }
	}

	fillRect(): void {}
	beginPath(): void {}
	roundRect(): void {}
	fill(): void {}
}

const STATS: YearStats = {
	year: 2026,
	photoCount: 12483,
	videoCount: 312,
	dayCount: 241,
	placeCount: 37,
	busiestMonth: { month: '202608', count: 2210 },
	busiestDay: { date: new Date(2026, 7, 14), count: 412 },
	topPlaces: [
		{ name: 'Lisbon', count: 1830 },
		{ name: 'Sintra-Cascais Natural Park and the whole coast down to Cabo da Roca', count: 920 },
		{ name: 'Berlin', count: 610 },
	],
}

let card: FakeContext

/**
 * Draw the card and return the text drawn on it.
 *
 * @param stats - Statistics to draw
 */
async function drawCard(stats: YearStats = STATS): Promise<string[]> {
	await renderYearStatsCard(stats)
	return card.texts.map(({ text }) => text)
}

describe('renderYearStatsCard', () => {
	beforeEach(() => {
		l10n.locale = 'en-US'
		l10n.rtl = false
		card = new FakeContext()

		const createElement = document.createElement.bind(document)
		let canvasCount = 0
		vi.spyOn(document, 'createElement').mockImplementation((tagName: string) => {
			if (tagName !== 'canvas') {
				return createElement(tagName)
			}

			// The first canvas is the card, the others resolve colors.
			const context = canvasCount++ === 0 ? card : new FakeContext()
			return {
				width: 0,
				height: 0,
				getContext: () => context,
				toBlob: (callback: (blob: Blob) => void) => callback(new Blob(['png'], { type: 'image/png' })),
			} as unknown as HTMLCanvasElement
		})
	})

	afterEach(() => {
		vi.restoreAllMocks()
		delete globalThis._oc_l10n_registry_translations?.photos
		delete globalThis._oc_l10n_registry_plural_functions?.photos
	})

	test('draws every statistic of the year', async () => {
		expect(await drawCard()).toEqual([
			'YEAR IN NUMBERS',
			'Your 2026',
			'12,483',
			'Photos',
			'312',
			'Videos',
			'241',
			'Days with photos',
			'37',
			'Places visited',
			'Busiest month',
			'August',
			'2,210 photos and videos',
			'Busiest day',
			'August 14',
			'412 photos and videos',
			'Top places',
			'1',
			'Lisbon',
			'1,830',
			'2',
			expect.stringMatching(/^Sintra-Cascais .+…$/),
			'920',
			'3',
			'Berlin',
			'610',
		])
	})

	test('returns the card as a PNG image', async () => {
		const blob = await renderYearStatsCard(STATS)

		expect(blob.type).toBe('image/png')
	})

	test('formats the numbers and dates in the user locale', async () => {
		l10n.locale = 'de-DE'

		const texts = await drawCard()

		expect(texts).toContain('12.483')
		expect(texts).toContain('14. August')
		expect(texts).toContain('2.210 photos and videos')
	})

	test('uses the singular for a single item', async () => {
		const texts = await drawCard({ ...STATS, photoCount: 1, videoCount: 1, dayCount: 1, placeCount: 1, busiestDay: { date: new Date(2026, 7, 14), count: 1 } })

		expect(texts).toEqual(expect.arrayContaining(['Photo', 'Video', 'Day with photos', 'Place visited', '1 photo or video']))
	})

	test('shortens a place name too long for its line', async () => {
		const place = (await drawCard()).find((text) => text.startsWith('Sintra'))!

		// Places are drawn at 40px, on the line left between the rank and the count.
		card.font = 'bold 40px sans-serif'
		expect(card.measureText(place).width).toBeLessThanOrEqual(1080 - 2 * 88 - 64 - 200)
		expect(place.endsWith('…')).toBe(true)
	})

	test('leaves out the sections the year has nothing for', async () => {
		const texts = await drawCard({ ...STATS, busiestMonth: null, busiestDay: null, topPlaces: [] })

		expect(texts).not.toContain('Busiest month')
		expect(texts).not.toContain('Busiest day')
		expect(texts).not.toContain('Top places')
	})

	test('draws translations as plain text', async () => {
		globalThis._oc_l10n_registry_translations = { photos: { 'Top places': 'Lieux & <endroits>' } }
		globalThis._oc_l10n_registry_plural_functions = { photos: (count: number) => (count === 1 ? 0 : 1) }

		expect(await drawCard()).toContain('Lieux & <endroits>')
	})

	test('mirrors the card for right-to-left languages', async () => {
		l10n.rtl = true

		await drawCard()

		const title = card.texts.find(({ text }) => text === 'Your 2026')!
		expect(title).toMatchObject({ x: 1080 - 88, align: 'start', direction: 'rtl' })

		// The count of a place sits at the end of its line, which is now the left.
		const count = card.texts.find(({ text }) => text === '1,830')!
		expect(count).toMatchObject({ x: 88, align: 'end' })
	})
})
