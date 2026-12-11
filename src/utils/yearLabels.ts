/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

export interface YearLabel {
	year: string
	/** Position along the track, in percent. */
	percent: number
}

/**
 * Position of an item on a track spreading `count` items evenly from one end
 * to the other, in percent. 0 for an index before the first item.
 *
 * @param index - Index of the item
 * @param count - Number of items on the track
 */
export function trackPercent(index: number, count: number): number {
	if (index <= 0 || count <= 1) {
		return 0
	}
	return (index / (count - 1)) * 100
}

/**
 * The year labels of a track listing months from one end to the other: one per
 * year, at the position of the first month of it. A label that would come
 * closer than `minGap` to the one before it is left out, so that they do not
 * overlap. The newest and the oldest year are always labelled, even on a track
 * too short to hold both apart.
 *
 * @param months - `YYYYMM` month keys, in display order.
 * @param trackHeight - Height of the track, in pixels.
 * @param minGap - Smallest distance between two labels, in pixels.
 */
export function yearLabels(months: string[], trackHeight: number, minGap: number): YearLabel[] {
	const labels: YearLabel[] = []
	const seenYears = new Set<string>()
	const fitsAfter = (previous: YearLabel, label: YearLabel) => ((label.percent - previous.percent) / 100) * trackHeight >= minGap
	let oldest: YearLabel | undefined

	for (const [index, month] of months.entries()) {
		const year = month.substring(0, 4)
		if (seenYears.has(year)) {
			continue
		}
		seenYears.add(year)

		oldest = { year, percent: trackPercent(index, months.length) }
		const previous = labels.at(-1)
		if (previous === undefined || fitsAfter(previous, oldest)) {
			labels.push(oldest)
		}
	}

	// Both ends of the track stay labelled: the oldest year gives way to no other.
	if (oldest !== undefined && labels.at(-1) !== oldest) {
		while (labels.length > 1 && !fitsAfter(labels.at(-1)!, oldest)) {
			labels.pop()
		}
		labels.push(oldest)
	}

	return labels
}
