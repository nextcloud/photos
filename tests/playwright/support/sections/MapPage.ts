/*!
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: MIT
 */

import type { Locator, Page } from '@playwright/test'

import { expect } from '@playwright/test'
import { waitForTimelineSearch } from '../utils/requests.ts'
import { ViewerModal } from './ViewerModal.ts'

/** The map view, plotting the photos which carry a position. */
export class MapPage {
	constructor(public readonly page: Page) {}

	/**
	 * Open the map view and wait for the photos it plots.
	 */
	public async open(): Promise<void> {
		const loaded = waitForTimelineSearch(this.page)
		await this.page.goto('apps/photos/map')
		await expect(this.heading()).toBeVisible()
		await loaded
	}

	public heading(): Locator {
		return this.page.getByRole('heading', { level: 1, name: 'Map' })
	}

	/** The message shown while no photo of the library carries a position. */
	public emptyMessage(): Locator {
		return this.page.getByRole('note', { name: 'No geotagged photos' })
	}

	/**
	 * The drawing that stands in for an icon in the empty state.
	 */
	public emptyIllustration(): Locator {
		// the image is used here as pure decoration so its wrapped in aria-hidden and thus byRole does not work here
		return this.page.locator('.photos-illustration[aria-label="Map illustration"]')
	}

	/** The map itself, which carries no accessible name of its own. */
	public map(): Locator {
		return this.page.locator('.maplibregl-map')
	}

	/** The canvas MapLibre draws the basemap into. */
	public canvas(): Locator {
		return this.map().locator('canvas.maplibregl-canvas')
	}

	/**
	 * The photo / cluster markers currently drawn. Nearby photos share one
	 * cluster pin until the view is zoomed in far enough to split them.
	 */
	public markers(): Locator {
		return this.map().locator('.photos-map-marker')
	}

	/** Count badges on markers that still hold more than one photo. */
	public clusterBadges(): Locator {
		return this.map().locator('.photos-map-marker__count')
	}

	/** Markers that are still a cluster (carry a count badge). */
	public clusterMarkers(): Locator {
		return this.markers().filter({ has: this.page.locator('.photos-map-marker__count') })
	}

	/**
	 * The marker of one photo. MapLibre markers carry the file name as their
	 * title, which is the handle the map offers for picking one out; clusters
	 * use a count label instead, so this only matches once the photo stands
	 * on its own.
	 *
	 * @param name - Name of the photo file
	 */
	public marker(name: string): Locator {
		return this.map().getByTitle(name)
	}

	/** Wheel the map one zoom step in. */
	public async zoomIn(): Promise<void> {
		await this.canvas().hover()
		await this.page.mouse.wheel(0, -240)
	}

	/** Wheel the map one zoom step out. */
	public async zoomOut(): Promise<void> {
		await this.canvas().hover()
		await this.page.mouse.wheel(0, 240)
	}

	/**
	 * Expand clusters (or zoom in) until the named photo has its own marker,
	 * then open it. An irreducible stack opens the viewer on its cover instead.
	 *
	 * @param name - Name of the photo file
	 * @return The viewer, showing that photo when it could be singled out
	 */
	public async openMarker(name: string): Promise<ViewerModal> {
		const viewer = new ViewerModal(this.page)

		for (let step = 0; step < 16; step++) {
			if (await this.marker(name).count() > 0) {
				await this.panMarkerIntoView(name)
				await this.marker(name).click()
				await viewer.waitForPhoto(name)
				return viewer
			}

			if (await this.clusterMarkers().count() > 0) {
				await this.clusterMarkers().first().click()
				// A stack that cannot split opens the viewer on its cover.
				if (await viewer.dialog().isVisible().catch(() => false)) {
					return viewer
				}
				continue
			}

			await this.zoomIn()
		}

		await this.panMarkerIntoView(name)
		await this.marker(name).click()
		await viewer.waitForPhoto(name)
		return viewer
	}

	/**
	 * Drag the map until the marker is inside its visible area.
	 *
	 * A marker can sit outside the map viewport, e.g. after a zoom on another
	 * cluster; clicking it would fail until the map brings it back in view.
	 *
	 * @param name - Name of the photo file
	 */
	private async panMarkerIntoView(name: string): Promise<void> {
		const margin = 32

		for (let step = 0; step < 12; step++) {
			const mapBox = await this.map().boundingBox()
			const markerBox = await this.marker(name).boundingBox()
			if (mapBox === null || markerBox === null) {
				return
			}

			const markerX = markerBox.x + markerBox.width / 2
			const markerY = markerBox.y + markerBox.height / 2
			const centerX = mapBox.x + mapBox.width / 2
			const centerY = mapBox.y + mapBox.height / 2
			const inside = markerX >= mapBox.x + margin && markerX <= mapBox.x + mapBox.width - margin
				&& markerY >= mapBox.y + margin && markerY <= mapBox.y + mapBox.height - margin
			if (inside) {
				return
			}

			const dx = Math.max(mapBox.x + margin - centerX, Math.min(mapBox.x + mapBox.width - margin - centerX, centerX - markerX))
			const dy = Math.max(mapBox.y + margin - centerY, Math.min(mapBox.y + mapBox.height - margin - centerY, centerY - markerY))
			await this.page.mouse.move(centerX, centerY)
			await this.page.mouse.down()
			await this.page.mouse.move(centerX + dx, centerY + dy, { steps: 5 })
			await this.page.mouse.up()
			await this.page.waitForTimeout(300)
		}
	}

	/**
	 * Zoom out until at least one cluster badge is on screen.
	 */
	public async zoomOutUntilClustered(): Promise<void> {
		for (let step = 0; step < 12 && await this.clusterBadges().count() === 0; step++) {
			await this.zoomOut()
		}
		await expect(this.clusterBadges().first()).toBeVisible()
	}

	/** The button leading to the maps app, only offered when it is installed. */
	public mapsAppButton(): Locator {
		return this.page.getByRole('link', { name: 'Open the Maps app' })
	}
}
