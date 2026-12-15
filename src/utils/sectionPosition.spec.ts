/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, test } from 'vitest'
import { sectionAtOffset, sectionTop } from './sectionPosition.ts'

// With headers of 50px, the sections span 0-150, 150-450 and 450-550.
const sections = [
	{ key: '202603', height: 100 },
	{ key: '202602', height: 250 },
	{ key: '202512', height: 50 },
]

describe('sectionTop', () => {
	test('adds up the headers and sections above', () => {
		expect(sectionTop(sections, 50, '202603')).toBe(0)
		expect(sectionTop(sections, 50, '202602')).toBe(150)
		expect(sectionTop(sections, 50, '202512')).toBe(450)
	})

	test('returns null for an unknown section', () => {
		expect(sectionTop(sections, 50, '201901')).toBeNull()
	})
})

describe('sectionAtOffset', () => {
	test('returns the section spanning the offset', () => {
		expect(sectionAtOffset(sections, 50, 0)).toBe('202603')
		expect(sectionAtOffset(sections, 50, 149)).toBe('202603')
		expect(sectionAtOffset(sections, 50, 150)).toBe('202602')
		expect(sectionAtOffset(sections, 50, 500)).toBe('202512')
	})

	test('returns the first section above the list', () => {
		expect(sectionAtOffset(sections, 50, -80)).toBe('202603')
	})

	test('returns the last section below the list', () => {
		expect(sectionAtOffset(sections, 50, 900)).toBe('202512')
	})

	test('returns an empty string without sections', () => {
		expect(sectionAtOffset([], 50, 0)).toBe('')
	})

	test('agrees with sectionTop at the top of each section', () => {
		for (const { key } of sections) {
			expect(sectionAtOffset(sections, 50, sectionTop(sections, 50, key) as number)).toBe(key)
		}
	})
})
