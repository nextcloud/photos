/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

export type Size = { width: number, height: number }

/** A point in pixels, measured from the center of a pane. */
export type Point = { x: number, y: number }

/**
 * Zoom and position shared by the photos compared side by side.
 *
 * The position is the point of the photos shown at the center of the panes,
 * as a fraction of the size of each photo measured from its center. Being
 * relative to the photo rather than to the pane, it points at the same part
 * of every photo, whatever its aspect ratio and the letterboxing around it.
 */
export type CompareView = {
	/** Zoom over the size at which the whole photo fits its pane. */
	scale: number
	x: number
	y: number
}

/** A pane, and the size at which its photo fits in it. */
export type PaneGeometry = { pane: Size, photo: Size }

export const MIN_SCALE = 1
export const MAX_SCALE = 8

export const INITIAL_VIEW: Readonly<CompareView> = Object.freeze({ scale: 1, x: 0, y: 0 })

// Values of WheelEvent.deltaMode.
const DOM_DELTA_LINE = 1
const DOM_DELTA_PAGE = 2

/**
 * @param value - Value to restrict
 * @param min - Lowest value allowed
 * @param max - Highest value allowed
 */
function clamp(value: number, min: number, max: number): number {
	// Adding zero turns the negative zero of an empty range into a plain one.
	return Math.min(Math.max(value, min), max) + 0
}

/**
 * @param pixels - A distance on screen
 * @param scale - The zoom
 * @param size - Size of the photo fitted in its pane, along the same axis
 * @return The distance as a fraction of the photo, none while the pane is not
 * measured yet
 */
function toFraction(pixels: number, scale: number, size: number): number {
	return size > 0 ? pixels / (scale * size) : 0
}

/**
 * @param natural - Size of the photo
 * @param pane - Size of the pane
 * @return The size of the photo once scaled to fit the pane whole
 */
export function fitSize(natural: Size, pane: Size): Size {
	if (natural.width <= 0 || natural.height <= 0) {
		return pane
	}

	const ratio = Math.min(pane.width / natural.width, pane.height / natural.height)
	return { width: natural.width * ratio, height: natural.height * ratio }
}

/**
 * How far from the center of a photo the center of the pane can go, before an
 * edge of the photo comes into the pane. A photo smaller than its pane along
 * an axis stays centered along it.
 *
 * @param geometry - The pane and its photo
 * @param scale - The zoom
 */
function maxOffset(geometry: PaneGeometry, scale: number): Point {
	const axis = (paneSize: number, photoSize: number) => photoSize > 0
		? Math.max(0, 0.5 - paneSize / (2 * scale * photoSize))
		: 0

	return {
		x: axis(geometry.pane.width, geometry.photo.width),
		y: axis(geometry.pane.height, geometry.photo.height),
	}
}

/**
 * Keep the zoom within its limits and the position within the reach of at
 * least one of the panes.
 *
 * @param view - View to restrict
 * @param panes - Every pane of the comparison
 */
export function clampView(view: CompareView, panes: PaneGeometry[]): CompareView {
	const scale = clamp(view.scale, MIN_SCALE, MAX_SCALE)
	const offsets = panes.map((geometry) => maxOffset(geometry, scale))
	const maxX = Math.max(0, ...offsets.map(({ x }) => x))
	const maxY = Math.max(0, ...offsets.map(({ y }) => y))

	return {
		scale,
		x: clamp(view.x, -maxX, maxX),
		y: clamp(view.y, -maxY, maxY),
	}
}

/**
 * @param view - The shared view
 * @param geometry - The pane to show it in
 * @return The point of the photo shown at the center of this pane: the shared
 * one, held back where it would uncover an edge of the pane
 */
export function paneCenter(view: CompareView, geometry: PaneGeometry): Point {
	const max = maxOffset(geometry, view.scale)
	return { x: clamp(view.x, -max.x, max.x), y: clamp(view.y, -max.y, max.y) }
}

/**
 * Zoom while the part of the photo under a point of a pane stays under it.
 *
 * @param view - View to start from
 * @param panes - Every pane of the comparison
 * @param index - Index of the pane the point is in
 * @param point - Point to zoom around
 * @param factor - Factor to multiply the zoom by
 */
export function zoomAt(view: CompareView, panes: PaneGeometry[], index: number, point: Point, factor: number): CompareView {
	const { photo } = panes[index]
	const scale = clamp(view.scale * factor, MIN_SCALE, MAX_SCALE)

	// The shared position moves by as much as this pane needs, rather than
	// starting from where this pane holds it back, which would move the others.
	return clampView({
		scale,
		x: view.x + toFraction(point.x, view.scale, photo.width) - toFraction(point.x, scale, photo.width),
		y: view.y + toFraction(point.y, view.scale, photo.height) - toFraction(point.y, scale, photo.height),
	}, panes)
}

/**
 * Drag the photos.
 *
 * @param view - View to start from
 * @param panes - Every pane of the comparison
 * @param index - Index of the pane dragged
 * @param delta - Distance dragged, in pixels
 */
export function panBy(view: CompareView, panes: PaneGeometry[], index: number, delta: Point): CompareView {
	const { photo } = panes[index]

	return clampView({
		scale: view.scale,
		x: view.x - toFraction(delta.x, view.scale, photo.width),
		y: view.y - toFraction(delta.y, view.scale, photo.height),
	}, panes)
}

/**
 * Follow two fingers on one pane: the photos are zoomed around the point
 * between them by how much they moved apart, and move along with that point.
 *
 * @param view - View to start from
 * @param panes - Every pane of the comparison
 * @param index - Index of the pane both fingers are on
 * @param previous - Where the two fingers were
 * @param current - Where the two fingers are now
 */
export function pinch(view: CompareView, panes: PaneGeometry[], index: number, previous: [Point, Point], current: [Point, Point]): CompareView {
	const middle = ([a, b]: [Point, Point]) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })
	const distance = ([a, b]: [Point, Point]) => Math.hypot(a.x - b.x, a.y - b.y)

	const from = middle(previous)
	const to = middle(current)
	const previousDistance = distance(previous)
	const factor = previousDistance === 0 ? 1 : distance(current) / previousDistance

	const zoomed = zoomAt(view, panes, index, from, factor)
	return panBy(zoomed, panes, index, { x: to.x - from.x, y: to.y - from.y })
}

/**
 * Factor a wheel event zooms by. Trackpads send many small events where a
 * mouse wheel sends a few large ones, so the zoom follows the distance
 * scrolled rather than the number of events. A pinch on a trackpad comes as
 * a wheel event with the control key down, with much smaller distances.
 *
 * @param event - The wheel event
 * @param event.deltaY - Vertical distance scrolled
 * @param event.deltaMode - Unit of the distance: pixels, lines or pages
 * @param event.ctrlKey - Whether the event is a pinch of a trackpad
 */
export function wheelZoomFactor({ deltaY, deltaMode, ctrlKey }: Pick<WheelEvent, 'deltaY' | 'deltaMode' | 'ctrlKey'>): number {
	const unit = deltaMode === DOM_DELTA_LINE ? 0.05 : deltaMode === DOM_DELTA_PAGE ? 1 : 0.002
	const exponent = clamp(-deltaY * unit * (ctrlKey ? 10 : 1), -1, 1)
	return 2 ** exponent
}

/**
 * @param view - The shared view
 * @param geometry - The pane to show it in
 * @return The CSS transform of a photo of the fitted size centered in the pane
 */
export function toCssTransform(view: CompareView, geometry: PaneGeometry): string {
	const center = paneCenter(view, geometry)
	const x = -center.x * view.scale * geometry.photo.width
	const y = -center.y * view.scale * geometry.photo.height
	return `translate(${x}px, ${y}px) scale(${view.scale})`
}
