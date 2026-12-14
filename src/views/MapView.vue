<!--
  - SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<template>
	<div class="photos-map">
		<HeaderNavigation
			key="navigation"
			:loading="loading"
			path="/"
			:title="rootTitle"
			:rootTitle="rootTitle"
			@refresh="refresh">
			<NcButton
				v-if="isMapsInstalled"
				:href="mapsAppUrl"
				target="_blank">
				<template #icon>
					<MapIcon :size="20" />
				</template>
				{{ t('photos', 'Open the Maps app') }}
			</NcButton>
		</HeaderNavigation>

		<NcEmptyContent
			v-if="geotaggedPhotos.length === 0"
			class="photos-map__empty-content empty-content-with-illustration"
			:name="loading ? t('photos', 'Looking for geotagged photos…') : t('photos', 'No geotagged photos')"
			:description="t('photos', 'Photos taken with a device recording its location are shown on this map.')">
			<template #icon>
				<EmptyIllustration variant="map" />
			</template>
		</NcEmptyContent>

		<div
			v-else
			class="photos-map__map-shell">
			<div
				ref="mapEl"
				class="photos-map__map" />
			<p
				v-if="mapError !== null"
				class="photos-map__error"
				role="alert">
				{{ t('photos', 'Could not load the map. Check your connection.') }}
			</p>
		</div>
	</div>
</template>

<script lang="ts" setup>
import type { Map as MapLibreMap } from 'maplibre-gl'
import type { PhotoFile } from '../store/files.ts'
import type { MapCluster } from '../utils/mapClusters.ts'
import type { LatLng } from '../utils/maplibre.ts'
import type { PhotoMapMarkerHandle } from '../utils/mapMarkers.ts'

import { n, t } from '@nextcloud/l10n'
import { generateUrl } from '@nextcloud/router'
import { getViewer } from '@nextcloud/viewer'
import { LngLatBounds } from 'maplibre-gl'
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useTemplateRef, watch } from 'vue'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcEmptyContent from '@nextcloud/vue/components/NcEmptyContent'
import MapIcon from 'vue-material-design-icons/Map.vue'
import EmptyIllustration from '../components/EmptyIllustration.vue'
import HeaderNavigation from '../components/HeaderNavigation.vue'
import { useLoadedPhotos } from '../composables/useLoadedPhotos.ts'
import { usePhotosMap } from '../composables/usePhotosMap.ts'
import { isMapsInstalled } from '../services/IsMapsInstalled.ts'
import { getPreviewUrl } from '../utils/fileUtils.ts'
import { clusterMarkers } from '../utils/mapClusters.ts'
import { createPhotoMapMarker } from '../utils/mapMarkers.ts'

defineProps<{
	rootTitle: string
}>()

/** Size of a marker in pixels. */
const MARKER_SIZE = 48

/** Size of a marker, for the styles. */
const MARKER_SIZE_PX = `${MARKER_SIZE}px`

/** Distance in pixels below which photos share a marker, above `MARKER_SIZE` so markers never overlap. */
const CLUSTER_RADIUS = 56

/** Size of the thumbnails, the one the timeline loads first so it is usually cached. */
const THUMBNAIL_SIZE = 64

/** Share of the visible area added around it in which markers are rendered. */
const VIEWPORT_PADDING = 0.25

/** Padding in pixels around the library when framing it on first load. */
const INITIAL_FIT_PADDING = 48

/**
 * Highest zoom of the initial framing, so that a single photo or a tight stack
 * does not open at street level.
 */
const INITIAL_FIT_MAX_ZOOM = 11

const mapsAppUrl = generateUrl('/apps/maps')

const { photos, loading, loadPhotos } = useLoadedPhotos()

const geotaggedPhotos = computed<PhotoFile[]>(() => photos.value.filter((photo) => {
	const [latitude, longitude] = getCoordinates(photo)
	return Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180
		// Photos without GPS metadata sometimes carry a null island position.
		&& !(latitude === 0 && longitude === 0)
}))

const mapEl = useTemplateRef<HTMLDivElement>('mapEl')
/** Whole zoom level the photos are clustered at, so that panning or a slight zoom keeps the clusters. */
const clusterZoom = ref(2)
const bounds = shallowRef<LngLatBounds | undefined>()
const markersByKey = new Map<string, PhotoMapMarkerHandle>()
/** Whether the map is still framed on the library as it loads, until the user moves it. */
let followsLibrary = true

const { map, error: mapError } = usePhotosMap({
	container: mapEl,
	getCenter: () => [20, 0],
	getZoom: () => 2,
})

const clusters = computed(() => clusterMarkers(geotaggedPhotos.value, getCoordinates, clusterZoom.value, CLUSTER_RADIUS))

// Only the markers around the visible area are rendered, and their thumbnails
// loaded, so that the map stays responsive however many places the photos
// were taken at.
const visibleClusters = computed(() => {
	const area = bounds.value
	if (area === undefined) {
		return []
	}

	const west = area.getWest()
	const east = area.getEast()
	const south = area.getSouth()
	const north = area.getNorth()
	const padX = (east - west) * VIEWPORT_PADDING
	const padY = (north - south) * VIEWPORT_PADDING

	return clusters.value.filter(({ latLng: [latitude, longitude] }) => {
		if (latitude < south - padY || latitude > north + padY) {
			return false
		}
		// The visible area can cross the antimeridian, past ±180°.
		return [longitude - 360, longitude, longitude + 360]
			.some((lng) => lng >= west - padX && lng <= east + padX)
	})
})

watch(geotaggedPhotos, (newPhotos) => {
	if (newPhotos.length === 0) {
		// The map is unmounted with the empty state, a later batch frames it again.
		followsLibrary = true
		return
	}

	fitMapToPhotos()
})

watch(map, (currentMap) => {
	if (currentMap === undefined) {
		bounds.value = undefined
		clearMarkers()
		return
	}

	currentMap.on('moveend', () => updateView(currentMap))
	currentMap.on('movestart', (event) => {
		if (event.originalEvent !== undefined) {
			followsLibrary = false
		}
	})
	fitMapToPhotos()
	updateView(currentMap)
})

watch(visibleClusters, syncMarkers)

onMounted(() => loadPhotos())

onBeforeUnmount(() => {
	clearMarkers()
})

/**
 * Reload the library and frame it again.
 */
async function refresh(): Promise<void> {
	followsLibrary = true
	await loadPhotos(true)
	fitMapToPhotos()
}

/**
 * @param photo - The photo to get the coordinates of
 * @return The latitude and longitude, `NaN` if the photo has no GPS metadata
 */
function getCoordinates(photo: PhotoFile): LatLng {
	const gps = photo.attributes['metadata-photos-gps']
	return [Number(gps?.latitude), Number(gps?.longitude)]
}

/**
 * @param photosToFrame - The photos to get the bounds of, at least one
 * @param acrossAntimeridian - Take the longitudes closest to the first photo's, so that photos on both sides of the antimeridian stay together
 * @return The smallest area holding every one of them
 */
function getBounds(photosToFrame: PhotoFile[], acrossAntimeridian = false): LngLatBounds {
	const firstLongitude = getCoordinates(photosToFrame[0])[1]
	return photosToFrame.reduce((photoBounds, photo) => {
		const [latitude, longitude] = getCoordinates(photo)
		const turns = acrossAntimeridian ? Math.round((firstLongitude - longitude) / 360) : 0
		return photoBounds.extend([longitude + turns * 360, latitude])
	}, new LngLatBounds())
}

/**
 * Frame every geotagged photo loaded so far, as long as the user has not
 * moved the map, so that the map does not move under them.
 */
function fitMapToPhotos(): void {
	const currentMap = map.value
	if (!followsLibrary || currentMap === undefined || geotaggedPhotos.value.length === 0) {
		return
	}

	currentMap.fitBounds(getBounds(geotaggedPhotos.value), {
		padding: INITIAL_FIT_PADDING,
		maxZoom: INITIAL_FIT_MAX_ZOOM,
		animate: false,
	})
	updateView(currentMap)
}

/**
 * @param currentMap - The map whose view changed
 */
function updateView(currentMap: MapLibreMap): void {
	clusterZoom.value = Math.floor(currentMap.getZoom())
	bounds.value = currentMap.getBounds()
}

/**
 * @param cluster - The cluster to get the marker key of
 * @return A key that changes with the cover of the cluster, or when the cover photo is edited or moved, so its marker is redrawn
 */
function getMarkerKey(cluster: MapCluster<PhotoFile>): string {
	const [photo] = cluster.items
	return `${photo.fileid}:${photo.attributes.etag}:${cluster.latLng.join(',')}`
}

/**
 * @param cluster - The cluster to get the label of
 * @return The name of its photo, or the number of photos it holds
 */
function getMarkerLabel(cluster: MapCluster<PhotoFile>): string {
	return cluster.items.length > 1
		? n('photos', '%n photo', '%n photos', cluster.items.length)
		: cluster.items[0].basename
}

/**
 * Keep one MapLibre marker per cluster around the visible area.
 *
 * @param clustersToShow - The clusters to plot
 */
function syncMarkers(clustersToShow: MapCluster<PhotoFile>[]): void {
	const currentMap = map.value
	if (currentMap === undefined) {
		return
	}

	const seen = new Set<string>()
	for (const cluster of clustersToShow) {
		const key = getMarkerKey(cluster)
		seen.add(key)
		const existing = markersByKey.get(key)
		if (existing !== undefined) {
			existing.update({ label: getMarkerLabel(cluster), count: cluster.items.length })
			continue
		}

		const [photo] = cluster.items
		const fileid = photo.fileid
		markersByKey.set(key, createPhotoMapMarker(
			currentMap,
			cluster.latLng,
			{
				label: getMarkerLabel(cluster),
				thumbnailUrl: getPreviewUrl(photo, THUMBNAIL_SIZE),
				count: cluster.items.length,
			},
			() => onMarkerClick(fileid),
		))
	}

	for (const [key, handle] of markersByKey) {
		if (!seen.has(key)) {
			handle.destroy()
			markersByKey.delete(key)
		}
	}
}

/**
 * Remove every photo marker from the map.
 */
function clearMarkers(): void {
	for (const handle of markersByKey.values()) {
		handle.destroy()
	}
	markersByKey.clear()
}

/**
 * Open a single photo in the viewer. Zoom in on a cluster until its photos
 * are told apart, or open them in the viewer when zooming in would not split it.
 *
 * The cluster is looked up from its first photo when clicked, as a marker is
 * kept for the cluster starting from the same photo even though its other
 * photos change with the zoom level and as the library loads.
 *
 * @param fileid - The first photo of the cluster of the clicked marker
 */
function onMarkerClick(fileid: number): void {
	const cluster = clusters.value.find(({ items }) => items[0].fileid === fileid)
	if (cluster === undefined) {
		return
	}

	const [photo] = cluster.items
	const currentMap = map.value
	followsLibrary = false
	if (cluster.items.length === 1 || currentMap === undefined) {
		openPhoto(photo)
		return
	}

	const maxZoom = currentMap.getMaxZoom()
	if (clusterMarkers(cluster.items, getCoordinates, maxZoom, CLUSTER_RADIUS).length === 1) {
		openPhoto(photo, cluster.items)
		return
	}

	const clusterBounds = getBounds(cluster.items, true)
	const camera = currentMap.cameraForBounds(clusterBounds, { padding: MARKER_SIZE, maxZoom })
	if (camera?.zoom !== undefined && Math.floor(camera.zoom) > clusterZoom.value) {
		currentMap.fitBounds(clusterBounds, { padding: MARKER_SIZE, maxZoom })
		return
	}

	// The photos already fit the view but can still be told apart closer up,
	// such as a chain of nearby photos.
	currentMap.zoomTo(Math.min(Math.floor(currentMap.getZoom()) + 1, maxZoom))
}

/**
 * @param photo - The photo to open in the viewer
 * @param gallery - The photos the viewer goes through, every geotagged one by default
 */
function openPhoto(photo: PhotoFile, gallery: PhotoFile[] = geotaggedPhotos.value): void {
	getViewer().open(gallery, photo)
}
</script>

<style lang="scss" scoped>
.photos-map {
	display: flex;
	flex-direction: column;
	height: 100%;

	&__empty-content,
	&__map-shell {
		flex: 1;
		min-height: 0;
		position: relative;
	}

	&__map {
		width: 100%;
		height: 100%;
	}

	&__error {
		position: absolute;
		inset-inline: var(--gap-2, 8px);
		bottom: var(--gap-2, 8px);
		z-index: 2;
		margin: 0;
		padding: 8px 12px;
		border-radius: var(--border-radius-large);
		background-color: var(--color-main-background);
		color: var(--color-main-text);
		box-shadow: 0 1px 4px var(--color-box-shadow);
	}
}

// The illustration stands in for the icon, so it must not be held to the icon size.
.empty-content-with-illustration :deep(.empty-content__icon) {
	width: 220px;
	height: auto;
	opacity: 1;

	svg {
		width: 100% !important;
		height: auto !important;
		max-width: none !important;
		max-height: none !important;
	}
}
</style>

<style lang="scss">
.photos-map-marker {
	width: v-bind(MARKER_SIZE_PX);
	height: v-bind(MARKER_SIZE_PX);
	outline: none;
	cursor: pointer;

	&:hover,
	&:focus-visible {
		z-index: 1;

		.photos-map-marker__thumbnail {
			transform: scale(1.12);
			border-color: var(--color-primary-element);
			box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary-element) 35%, transparent),
				0 4px 12px var(--color-box-shadow);
		}
	}

	&__thumbnail {
		display: block;
		box-sizing: border-box;
		width: 100%;
		height: 100%;
		object-fit: cover;
		border: 2px solid var(--color-main-background);
		border-radius: 50%;
		background-color: var(--color-background-dark);
		box-shadow: 0 0 6px var(--color-box-shadow);
		transition:
			transform 0.15s ease,
			border-color 0.15s ease,
			box-shadow 0.15s ease;
	}

	&__count {
		position: absolute;
		inset-block-start: -8px;
		inset-inline-end: -8px;
		box-sizing: border-box;
		min-width: 22px;
		height: 22px;
		padding: 0 6px;
		border-radius: var(--border-radius-pill);
		background-color: var(--color-primary-element);
		color: var(--color-primary-element-text);
		font-size: var(--font-size-small, 13px);
		font-weight: bold;
		line-height: 22px;
		text-align: center;
	}
}
</style>
