/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { CompareView, PaneGeometry, Point } from './compareView.ts'

import { describe, expect, test } from 'vitest'
import {
	clampView,
	fitSize,
	INITIAL_VIEW,
	MAX_SCALE,
	panBy,
	paneCenter,
	pinch,
	toCssTransform,
	wheelZoomFactor,
	zoomAt,
} from './compareView.ts'

const PANE = { width: 400, height: 400 }

/** A 4:3 landscape photo, letterboxed above and below in its square pane. */
const LANDSCAPE: PaneGeometry = { pane: PANE, photo: fitSize({ width: 4000, height: 3000 }, PANE) }

/** A 3:4 portrait photo, letterboxed left and right in its square pane. */
const PORTRAIT: PaneGeometry = { pane: PANE, photo: fitSize({ width: 3000, height: 4000 }, PANE) }

/**
 * @param view - The shared view
 * @param geometry - The pane
 * @param point - Point of the pane, from its center
 * @return The point of the photo under it, as a fraction of the photo from its center
 */
function photoPointAt(view: CompareView, geometry: PaneGeometry, point: Point): Point {
	const center = paneCenter(view, geometry)
	return {
		x: center.x + point.x / (view.scale * geometry.photo.width),
		y: center.y + point.y / (view.scale * geometry.photo.height),
	}
}

/**
 * @param actual - Point to check
 * @param expected - Point it should be at
 */
function expectClose(actual: Point, expected: Point): void {
	expect(actual.x).toBeCloseTo(expected.x)
	expect(actual.y).toBeCloseTo(expected.y)
}

describe('fitSize', () => {
	test('fits the whole photo in the pane', () => {
		expect(LANDSCAPE.photo).toEqual({ width: 400, height: 300 })
		expect(PORTRAIT.photo).toEqual({ width: 300, height: 400 })
	})

	test('a photo without a size fills the pane', () => {
		expect(fitSize({ width: 0, height: 0 }, PANE)).toEqual(PANE)
	})
})

describe('clampView', () => {
	test('keeps the zoom within its limits', () => {
		expect(clampView({ scale: 0.2, x: 0, y: 0 }, [LANDSCAPE]).scale).toBe(1)
		expect(clampView({ scale: 50, x: 0, y: 0 }, [LANDSCAPE]).scale).toBe(MAX_SCALE)
	})

	test('a photo that is not zoomed cannot be moved', () => {
		expect(clampView({ scale: 1, x: 0.3, y: -0.3 }, [LANDSCAPE, PORTRAIT])).toEqual(INITIAL_VIEW)
	})

	test('stops where the edges of the photo reach the edges of the pane', () => {
		// Twice as large, the landscape photo is 800×600 in a 400×400 pane.
		const view = clampView({ scale: 2, x: 5, y: -5 }, [LANDSCAPE])
		expect(view.scale).toBe(2)
		expectClose(view, { x: 0.25, y: -1 / 6 })
	})

	test('reaches as far as the pane that can go furthest', () => {
		const view = clampView({ scale: 2, x: 5, y: 5 }, [LANDSCAPE, PORTRAIT])
		expect(view).toEqual({ scale: 2, x: 0.25, y: 0.25 })

		// The portrait photo is narrower, so it is held back sooner.
		expectClose(paneCenter(view, PORTRAIT), { x: 1 / 6, y: 0.25 })
	})

	test('leaves a pane that is not measured yet alone', () => {
		const unmeasured = { pane: { width: 0, height: 0 }, photo: { width: 0, height: 0 } }
		expect(clampView({ scale: 2, x: 0.1, y: 0.1 }, [unmeasured])).toEqual({ scale: 2, x: 0, y: 0 })
		expect(zoomAt(INITIAL_VIEW, [unmeasured], 0, { x: 0, y: 0 }, 2)).toEqual({ scale: 2, x: 0, y: 0 })
	})
})

describe('zoomAt', () => {
	test('zooming at the center leaves the photos centered', () => {
		expect(zoomAt(INITIAL_VIEW, [LANDSCAPE], 0, { x: 0, y: 0 }, 2)).toEqual({ scale: 2, x: 0, y: 0 })
	})

	test('the part of the photo under the pointer stays under it', () => {
		const point = { x: 100, y: 50 }
		const zoomed = zoomAt(INITIAL_VIEW, [LANDSCAPE], 0, point, 3)

		expectClose(photoPointAt(zoomed, LANDSCAPE, point), photoPointAt(INITIAL_VIEW, LANDSCAPE, point))
	})

	test('shows the same part of photos of different shapes', () => {
		const panes = [LANDSCAPE, PORTRAIT]
		const zoomed = zoomAt(INITIAL_VIEW, panes, 0, { x: 100, y: 50 }, 4)

		// The center of both panes shows the same point of their photo, although
		// one is letterboxed sideways and the other above and below.
		expectClose(paneCenter(zoomed, PORTRAIT), paneCenter(zoomed, LANDSCAPE))
		expectClose(paneCenter(zoomed, LANDSCAPE), { x: zoomed.x, y: zoomed.y })
	})

	test('zooming over a pane that is held back does not move the others', () => {
		// Moved sideways further than the portrait photo can follow.
		const view = { scale: 3, x: 0.3, y: 0 }
		const zoomed = zoomAt(view, [LANDSCAPE, PORTRAIT], 1, { x: 0, y: 0 }, 1.5)

		expect(zoomed.x).toBeCloseTo(0.3)
	})

	test('stops at the limits of the zoom', () => {
		expect(zoomAt({ scale: 6, x: 0, y: 0 }, [LANDSCAPE], 0, { x: 0, y: 0 }, 4).scale).toBe(MAX_SCALE)
		expect(zoomAt({ scale: 2, x: 0, y: 0 }, [LANDSCAPE], 0, { x: 0, y: 0 }, 0.1)).toEqual(INITIAL_VIEW)
	})
})

describe('panBy', () => {
	test('the photo follows the pointer', () => {
		const zoomed = { scale: 4, x: 0, y: 0 }
		const moved = panBy(zoomed, [LANDSCAPE], 0, { x: 40, y: -30 })

		expectClose(photoPointAt(moved, LANDSCAPE, { x: 40, y: -30 }), photoPointAt(zoomed, LANDSCAPE, { x: 0, y: 0 }))
	})

	test('dragging a pane along an axis it cannot move keeps the others in place', () => {
		// The portrait photo cannot move sideways at all, the landscape one can.
		const view = { scale: 1.2, x: 0.05, y: 0 }
		const moved = panBy(view, [LANDSCAPE, PORTRAIT], 1, { x: 0, y: -20 })

		expect(paneCenter(view, PORTRAIT).x).toBe(0)
		expect(moved.x).toBeCloseTo(0.05)
	})

	test('a photo that is not zoomed stays in place', () => {
		expect(panBy(INITIAL_VIEW, [LANDSCAPE], 0, { x: 40, y: -30 })).toEqual(INITIAL_VIEW)
	})
})

describe('pinch', () => {
	test('fingers moving apart zoom in around the point between them', () => {
		const pinched = pinch(
			INITIAL_VIEW,
			[LANDSCAPE],
			0,
			[{ x: 40, y: 0 }, { x: 80, y: 0 }],
			[{ x: 20, y: 0 }, { x: 100, y: 0 }],
		)

		expect(pinched.scale).toBeCloseTo(2)
		expectClose(photoPointAt(pinched, LANDSCAPE, { x: 60, y: 0 }), photoPointAt(INITIAL_VIEW, LANDSCAPE, { x: 60, y: 0 }))
	})

	test('fingers on the same spot change nothing', () => {
		const same: [Point, Point] = [{ x: 10, y: 10 }, { x: 10, y: 10 }]
		expect(pinch(INITIAL_VIEW, [LANDSCAPE], 0, same, same)).toEqual(INITIAL_VIEW)
	})
})

describe('wheelZoomFactor', () => {
	test('scrolling up zooms in, down zooms out', () => {
		expect(wheelZoomFactor({ deltaY: -100, deltaMode: 0, ctrlKey: false })).toBeGreaterThan(1)
		expect(wheelZoomFactor({ deltaY: 100, deltaMode: 0, ctrlKey: false })).toBeLessThan(1)
	})

	test('a sideways scroll does not zoom', () => {
		expect(wheelZoomFactor({ deltaY: 0, deltaMode: 0, ctrlKey: false })).toBe(1)
	})

	test('follows the distance scrolled rather than the number of events', () => {
		const notch = wheelZoomFactor({ deltaY: -100, deltaMode: 0, ctrlKey: false })
		const trackpad = wheelZoomFactor({ deltaY: -4, deltaMode: 0, ctrlKey: false }) ** 25

		expect(trackpad).toBeCloseTo(notch)
	})

	test('a pinch of a trackpad zooms gently', () => {
		// About what a slow pinch sends, event after event.
		const factor = wheelZoomFactor({ deltaY: -2, deltaMode: 0, ctrlKey: true }) ** 30
		expect(factor).toBeGreaterThan(1.5)
		expect(factor).toBeLessThan(MAX_SCALE)
	})

	test('handles distances counted in lines and pages', () => {
		expect(wheelZoomFactor({ deltaY: -3, deltaMode: 1, ctrlKey: false })).toBeCloseTo(2 ** 0.15)
		expect(wheelZoomFactor({ deltaY: 1, deltaMode: 2, ctrlKey: false })).toBe(0.5)
	})

	test('a single event never more than doubles the zoom', () => {
		expect(wheelZoomFactor({ deltaY: -10000, deltaMode: 0, ctrlKey: true })).toBe(2)
	})
})

describe('toCssTransform', () => {
	test('centers the whole photo', () => {
		expect(toCssTransform(INITIAL_VIEW, LANDSCAPE)).toBe('translate(0px, 0px) scale(1)')
	})

	test('moves the photo by its own size', () => {
		expect(toCssTransform({ scale: 2, x: 0.25, y: 0 }, LANDSCAPE)).toBe('translate(-200px, 0px) scale(2)')
	})
})
