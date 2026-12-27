/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { YearStats } from '../services/yearStats.ts'

import { getCanonicalLocale, isRTL, n, t } from '@nextcloud/l10n'
import { formatDayAndMonth, formatMonth } from './dateUtils.ts'

const WIDTH = 1080
const HEIGHT = 1350
const PADDING = 88
const GAP = 32
const TILE_HEIGHT = 210

/** Canvas text is not HTML, so translations must neither be escaped nor sanitized. */
const PLAIN_TEXT = { escape: false, sanitize: false }

/**
 * Draw the "year in numbers" card, in the colors of the instance theme.
 *
 * @param stats - Statistics to draw
 * @return The card, as a PNG image
 */
export async function renderYearStatsCard(stats: YearStats): Promise<Blob> {
	// The text is measured to fit it, so the font has to be loaded first.
	await document.fonts?.ready

	const canvas = document.createElement('canvas')
	canvas.width = WIDTH
	canvas.height = HEIGHT

	const context = canvas.getContext('2d')
	if (context === null) {
		throw new Error('Could not get a 2D canvas context')
	}

	const rootStyle = getComputedStyle(document.documentElement)
	const background = rootStyle.getPropertyValue('--color-primary-element').trim() || '#00679e'
	const foreground = rootStyle.getPropertyValue('--color-primary-element-text').trim() || '#ffffff'
	const fontFamily = getComputedStyle(document.body).fontFamily || 'sans-serif'
	const rtl = isRTL()

	const formatNumber = new Intl.NumberFormat(getCanonicalLocale()).format

	/**
	 * @param offset - Distance from the start edge of the card
	 */
	const x = (offset: number): number => rtl ? WIDTH - offset : offset

	/**
	 * @param text - Text to draw
	 * @param offset - Distance of the start of the text from the start edge of the card
	 * @param y - Baseline of the text
	 * @param size - Font size, in pixels
	 * @param options - Weight, opacity, alignment and maximum width of the text
	 * @param options.bold - Whether to draw the text in bold
	 * @param options.opacity - Opacity of the text
	 * @param options.align - Edge of the text the offset applies to
	 * @param options.maxWidth - Width beyond which the text is ellipsized
	 */
	function drawText(text: string, offset: number, y: number, size: number, { bold = false, opacity = 1, align = 'start', maxWidth = WIDTH - 2 * PADDING }: { bold?: boolean, opacity?: number, align?: CanvasTextAlign, maxWidth?: number } = {}): void {
		context!.font = `${bold ? 'bold ' : ''}${size}px ${fontFamily}`
		context!.globalAlpha = opacity
		context!.textAlign = align
		context!.fillText(ellipsize(context!, text, maxWidth), x(offset), y)
		context!.globalAlpha = 1
	}

	context.direction = rtl ? 'rtl' : 'ltr'
	context.textBaseline = 'alphabetic'
	context.fillStyle = background
	context.fillRect(0, 0, WIDTH, HEIGHT)

	// A soft light in a corner, drawn in the text color so that it never lowers
	// the contrast much whichever the theme colors are.
	const glow = context.createRadialGradient(x(WIDTH), 0, 0, x(WIDTH), 0, WIDTH)
	glow.addColorStop(0, withAlpha(foreground, 0.16))
	glow.addColorStop(1, withAlpha(foreground, 0))
	context.fillStyle = glow
	context.fillRect(0, 0, WIDTH, HEIGHT)

	context.fillStyle = foreground

	drawText(t('photos', 'Year in numbers', undefined, undefined, PLAIN_TEXT).toLocaleUpperCase(), PADDING, PADDING + 30, 30, { bold: true, opacity: 0.85 })
	drawText(t('photos', 'Your {year}', { year: String(stats.year) }, undefined, PLAIN_TEXT), PADDING, PADDING + 130, 92, { bold: true })

	const tiles = [
		{ value: stats.photoCount, label: n('photos', 'Photo', 'Photos', stats.photoCount, undefined, PLAIN_TEXT) },
		{ value: stats.videoCount, label: n('photos', 'Video', 'Videos', stats.videoCount, undefined, PLAIN_TEXT) },
		{ value: stats.dayCount, label: n('photos', 'Day with photos', 'Days with photos', stats.dayCount, undefined, PLAIN_TEXT) },
		{ value: stats.placeCount, label: n('photos', 'Place visited', 'Places visited', stats.placeCount, undefined, PLAIN_TEXT) },
	]
	const tileWidth = (WIDTH - 2 * PADDING - GAP) / 2
	const tilesTop = PADDING + 200

	for (const [index, tile] of tiles.entries()) {
		const offset = PADDING + (index % 2) * (tileWidth + GAP)
		const top = tilesTop + Math.floor(index / 2) * (TILE_HEIGHT + GAP)

		context.globalAlpha = 0.14
		context.beginPath()
		context.roundRect(rtl ? x(offset) - tileWidth : offset, top, tileWidth, TILE_HEIGHT, 28)
		context.fill()
		context.globalAlpha = 1

		drawText(formatNumber(tile.value), offset + 40, top + 112, 84, { bold: true, maxWidth: tileWidth - 80 })
		drawText(tile.label, offset + 40, top + 168, 34, { opacity: 0.85, maxWidth: tileWidth - 80 })
	}

	const highlightsTop = tilesTop + 2 * TILE_HEIGHT + GAP + 96
	const highlights = [
		stats.busiestMonth && {
			label: t('photos', 'Busiest month', undefined, undefined, PLAIN_TEXT),
			value: formatMonth(stats.busiestMonth.month),
			count: stats.busiestMonth.count,
		},
		stats.busiestDay && {
			label: t('photos', 'Busiest day', undefined, undefined, PLAIN_TEXT),
			value: formatDayAndMonth(stats.busiestDay.date),
			count: stats.busiestDay.count,
		},
	]

	for (const [index, highlight] of highlights.entries()) {
		if (highlight === null) {
			continue
		}

		const offset = PADDING + index * (tileWidth + GAP)
		drawText(highlight.label, offset, highlightsTop, 30, { opacity: 0.85, maxWidth: tileWidth })
		drawText(highlight.value, offset, highlightsTop + 58, 48, { bold: true, maxWidth: tileWidth })
		drawText(n('photos', '{count} photo or video', '{count} photos and videos', highlight.count, { count: formatNumber(highlight.count) }, PLAIN_TEXT), offset, highlightsTop + 104, 30, { opacity: 0.85, maxWidth: tileWidth })
	}

	if (stats.topPlaces.length > 0) {
		const placesTop = highlightsTop + 190
		drawText(t('photos', 'Top places', undefined, undefined, PLAIN_TEXT), PADDING, placesTop, 30, { opacity: 0.85 })

		for (const [index, place] of stats.topPlaces.entries()) {
			const y = placesTop + 66 + index * 62
			const count = formatNumber(place.count)

			drawText(formatNumber(index + 1), PADDING, y, 40, { bold: true, opacity: 0.6 })
			drawText(place.name, PADDING + 64, y, 40, { bold: true, maxWidth: WIDTH - 2 * PADDING - 64 - 200 })
			drawText(count, WIDTH - PADDING, y, 36, { opacity: 0.85, align: 'end', maxWidth: 180 })
		}
	}

	return await new Promise<Blob>((resolve, reject) => {
		canvas.toBlob((blob) => blob === null ? reject(new Error('Could not encode the card')) : resolve(blob), 'image/png')
	})
}

/**
 * Shorten a text with an ellipsis until it fits the given width, with the
 * current font of the context.
 *
 * @param context - Context the text will be drawn on
 * @param text - Text to shorten
 * @param maxWidth - Width the text has to fit in
 */
function ellipsize(context: CanvasRenderingContext2D, text: string, maxWidth: number): string {
	if (context.measureText(text).width <= maxWidth) {
		return text
	}

	const characters = [...text]
	while (characters.length > 0 && context.measureText(`${characters.join('').trimEnd()}…`).width > maxWidth) {
		characters.pop()
	}

	return `${characters.join('').trimEnd()}…`
}

/**
 * Turn any CSS color into the same color with the given opacity. The color is
 * painted on a pixel and read back, which resolves every CSS color syntax to
 * sRGB channels.
 *
 * @param color - CSS color
 * @param alpha - Opacity, between 0 and 1
 */
function withAlpha(color: string, alpha: number): string {
	const pixel = document.createElement('canvas')
	pixel.width = 1
	pixel.height = 1

	const context = pixel.getContext('2d', { willReadFrequently: true })
	if (context === null) {
		return 'transparent'
	}

	context.fillStyle = color
	context.fillRect(0, 0, 1, 1)
	const [red, green, blue] = context.getImageData(0, 0, 1, 1).data

	return `rgba(${red}, ${green}, ${blue}, ${alpha})`
}
