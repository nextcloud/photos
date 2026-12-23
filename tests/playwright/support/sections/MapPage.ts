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
	 * The photo and cluster markers currently drawn. Nearby photos share one
	 * marker until the map is zoomed in far enough to tell them apart.
	 */
	public markers(): Locator {
		return this.map().locator('.photos-map-marker')
	}

	/** Count badges of the markers that still hold more than one photo. */
	public clusterBadges(): Locator {
		return this.map().locator('.photos-map-marker__count')
	}

	/** Markers that still hold more than one photo. */
	public clusterMarkers(): Locator {
		return this.markers().filter({ has: this.page.locator('.photos-map-marker__count') })
	}

	/**
	 * Number of photos the markers currently drawn stand for: one per single
	 * photo marker, and the count of each cluster.
	 */
	public async plottedPhotoCount(): Promise<number> {
		const singles = await this.markers().count() - await this.clusterMarkers().count()
		const counts = await this.clusterBadges().allTextContents()
		return counts.reduce((sum, count) => sum + Number(count), singles)
	}

	/**
	 * The marker of one photo. Markers of a single photo carry its file name as
	 * their title, so this only matches once the photo stands on its own.
	 *
	 * @param name - Name of the photo file
	 */
	public marker(name: string): Locator {
		return this.map().getByTitle(name, { exact: true })
	}

	/**
	 * Zoom the map in by one step through its keyboard shortcut.
	 */
	public async zoomIn(): Promise<void> {
		await this.canvas().press('=')
	}

	/**
	 * Zoom the map out by one step through its keyboard shortcut.
	 */
	public async zoomOut(): Promise<void> {
		await this.canvas().press('-')
	}

	/**
	 * Expand clusters until the named photo has its own marker, then open it.
	 * Fails when a stack of photos that cannot be told apart opens the viewer
	 * on another photo first.
	 *
	 * @param name - Name of the photo file
	 * @return The viewer, showing that photo
	 */
	public async openMarker(name: string): Promise<ViewerModal> {
		const viewer = new ViewerModal(this.page)

		await expect(async () => {
			if (await this.marker(name).count() > 0 || await viewer.dialog().isVisible()) {
				return
			}
			if (await this.clusterMarkers().count() > 0) {
				await this.clusterMarkers().first().click()
			} else {
				await this.zoomIn()
			}
			throw new Error(`The marker of ${name} is not shown yet`)
		}).toPass({ timeout: 30_000 })

		if (!await viewer.dialog().isVisible()) {
			await this.marker(name).click()
		}
		await viewer.waitForPhoto(name)
		return viewer
	}

	/**
	 * Zoom out until at least one marker holds more than one photo.
	 */
	public async zoomOutUntilClustered(): Promise<void> {
		await expect(async () => {
			if (await this.clusterBadges().count() === 0) {
				await this.zoomOut()
				throw new Error('No cluster is shown yet')
			}
		}).toPass({ timeout: 30_000 })
	}

	/** The button leading to the maps app, only offered when it is installed. */
	public mapsAppButton(): Locator {
		return this.page.getByRole('link', { name: 'Open the Maps app' })
	}
}
