/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { TiledSection } from '../services/TiledLayout.ts'

import { describe, expect, test } from 'vitest'
import { tileBoxes, tilesInBox } from './useRectangleSelection.ts'

/**
 * One section of two equal tiles side by side, then another section with one tile.
 */
function sections(): TiledSection[] {
	return [
		{
			id: 'january',
			key: 'january',
			height: 120,
			items: [],
			rows: [{
				key: 'january-0',
				sectionKey: 'january',
				height: 100,
				items: [
					{ id: '1', width: 100, height: 100, ratio: 1 },
					{ id: '2', width: 100, height: 100, ratio: 1 },
				],
			}],
		},
		{
			id: 'february',
			key: 'february',
			height: 120,
			items: [],
			rows: [{
				key: 'february-0',
				sectionKey: 'february',
				height: 100,
				items: [
					{ id: '3', width: 100, height: 100, ratio: 1 },
				],
			}],
		},
	]
}

describe('tileBoxes', () => {
	test('places tiles after each section header so their Y follows the layout, not the first row', () => {
		expect(tileBoxes(sections(), 20)).toEqual([
			{ id: '1', left: 0, top: 20, right: 100, bottom: 120 },
			{ id: '2', left: 100, top: 20, right: 200, bottom: 120 },
			{ id: '3', left: 0, top: 140, right: 100, bottom: 240 },
		])
	})
})

describe('tilesInBox', () => {
	const boxes = tileBoxes(sections(), 20)

	test('returns only the tiles the rectangle overlaps', () => {
		expect(tilesInBox(boxes, { left: 90, top: 30, right: 110, bottom: 50 })).toEqual(['1', '2'])
		expect(tilesInBox(boxes, { left: 0, top: 150, right: 50, bottom: 200 })).toEqual(['3'])
		expect(tilesInBox(boxes, { left: 300, top: 0, right: 400, bottom: 50 })).toEqual([])
	})
})
