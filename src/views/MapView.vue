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
			@refresh="loadPhotos">
			<NcButton
				v-if="isMapsInstalled"
				:href="mapsAppUrl"
				target="_blank">
				<template #icon>
					<MapIcon :size="20" />
				</template>
				{{ t('photos', 'Open the Maps app') }}
			</NcButton>
			<NcButton
				v-if="map && geotaggedPhotos.length > 0"
				v-model:pressed="playbackOpen">
				<template #icon>
					<MapMarkerPath :size="20" />
				</template>
				{{ t('photos', 'Play trip') }}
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
			<!--
				Photos closer than the cluster radius share one marker, so that
				libraries with more than a few thousand geotagged photos stay
				responsive.
			-->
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

		<MapTripPlayback
			v-if="playbackOpen && map !== undefined && geotaggedPhotos.length > 0"
			:map="map"
			:photos="geotaggedPhotos"
			:getCoordinates
			:createIcon
			@close="playbackOpen = false" />
	</div>
</template>

<script lang="ts" setup>
import type { Marker as MapMarker } from 'maplibre-gl'
import type { PhotoFile } from '../store/files.ts'
import type { MapCluster } from '../utils/mapClusters.ts'
import type { LatLng } from '../utils/maplibre.ts'
import type { PhotosMapMarkerHandle } from '../utils/mapMarkers.ts'

import { n, t } from '@nextcloud/l10n'
import { generateUrl } from '@nextcloud/router'
import { getViewer } from '@nextcloud/viewer'
import { Marker } from 'maplibre-gl'
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcEmptyContent from '@nextcloud/vue/components/NcEmptyContent'
import MapIcon from 'vue-material-design-icons/Map.vue'
import MapMarkerPath from 'vue-material-design-icons/MapMarkerPath.vue'
import EmptyIllustration from '../components/EmptyIllustration.vue'
import HeaderNavigation from '../components/HeaderNavigation.vue'
import MapTripPlayback from '../components/MapTripPlayback.vue'
import { useLoadedPhotos } from '../composables/useLoadedPhotos.ts'
import { usePhotosMap } from '../composables/usePhotosMap.ts'
import { isMapsInstalled } from '../services/IsMapsInstalled.ts'
import { getPreviewUrl } from '../utils/fileUtils.ts'
import { clusterMarkers } from '../utils/mapClusters.ts'
import { toLngLat } from '../utils/maplibre.ts'

defineProps<{
	rootTitle: string
}>()

/** Number of photos used to compute the initial center of the map. */
const CENTER_SAMPLE_SIZE = 200

/** Size of a marker in pixels. */
const MARKER_SIZE = 48

/** Distance in pixels below which photos share a marker. */
const CLUSTER_RADIUS = 56

/** Size of the thumbnails, the one the timeline loads first so it is usually cached. */
const THUMBNAIL_SIZE = 64

/** Zoom level from which clusters are no longer split by fitting the map to them. */
const MAX_CLUSTER_ZOOM = 18

const mapsAppUrl = generateUrl('/apps/maps')

const { photos, loading, loadPhotos } = useLoadedPhotos()

const geotaggedPhotos = computed<PhotoFile[]>(() => photos.value.filter((photo) => {
	const [latitude, longitude] = getCoordinates(photo)
	return Number.isFinite(latitude) && Number.isFinite(longitude)
		// Photos without GPS metadata sometimes carry a null island position.
		&& !(latitude === 0 && longitude === 0)
}))

const center = ref<LatLng>([20, 0])
const zoom = ref(2)
const mapZoom = ref(zoom.value)
const mapEl = useTemplateRef<HTMLDivElement>('mapEl')
const markersByCluster = new Map<string, PhotosMapMarkerHandle>()
let hasCentered = false
const playbackOpen = ref(false)

const { map, error: mapError } = usePhotosMap({
	container: mapEl,
	getCenter: () => center.value,
	getZoom: () => zoom.value,
})

const clusters = computed<MapCluster<PhotoFile>[]>(() => clusterMarkers(geotaggedPhotos.value, getCoordinates, mapZoom.value, CLUSTER_RADIUS))

// The view is centered on the photos loaded first, and left alone afterwards so
// that the map does not move under the user while more photos are coming in.
watch(geotaggedPhotos, (newPhotos) => {
	if (!hasCentered && newPhotos.length > 0) {
		const sample = newPhotos.slice(0, CENTER_SAMPLE_SIZE).map((photo) => getCoordinates(photo))
		center.value = [
			sample.reduce((sum, [latitude]) => sum + latitude, 0) / sample.length,
			sample.reduce((sum, [, longitude]) => sum + longitude, 0) / sample.length,
		]
		zoom.value = 4
		hasCentered = true
		map.value?.jumpTo({
			center: toLngLat(center.value),
			zoom: zoom.value,
		})
	}

	syncMarkers()
}, { immediate: true })

watch(map, (currentMap) => {
	if (currentMap === undefined) {
		clearMarkers()
		return
	}

	currentMap.on('zoomend', () => {
		mapZoom.value = currentMap.getZoom()
		syncMarkers()
	})
	mapZoom.value = currentMap.getZoom()
	syncMarkers()
})

onMounted(() => {
	if (photos.value.length === 0) {
		loadPhotos()
	}
})

onBeforeUnmount(() => {
	clearMarkers()
})

/**
 * @param photo - The photo to get the coordinates of
 * @return The latitude and longitude, `NaN` if the photo has no GPS metadata
 */
function getCoordinates(photo: PhotoFile): LatLng {
	const gps = photo.attributes['metadata-photos-gps']
	return [Number(gps?.latitude), Number(gps?.longitude)]
}

/**
 * @param photo - The photo to open in the viewer
 */
function openPhoto(photo: PhotoFile): void {
	getViewer().open(geotaggedPhotos.value, photo)
}

/**
 * Uniquely name a cluster by its first photo and size, so that a marker can
 * be reused while the cluster keeps the same thumbnail and count.
 *
 * @param cluster - The cluster to name
 */
function clusterKey(cluster: MapCluster<PhotoFile>): string {
	return `${cluster.items[0].fileid}:${cluster.items.length}`
}

/**
 * Create a MapLibre marker for a cluster of photos.
 *
 * @param currentMap - Map to attach the marker to
 * @param cluster - The cluster the marker stands for
 */
function createClusterMarker(currentMap: NonNullable<typeof map.value>, cluster: MapCluster<PhotoFile>): PhotosMapMarkerHandle {
	const [photo] = cluster.items
	const label = cluster.items.length > 1
		? n('photos', '%n photo', '%n photos', cluster.items.length)
		: photo.basename

	const element = document.createElement('div')
	element.className = 'photos-map-marker'
	element.title = label
	element.setAttribute('aria-label', label)
	element.setAttribute('role', 'button')
	element.tabIndex = 0

	const thumbnail = document.createElement('img')
	thumbnail.className = 'photos-map-marker__thumbnail'
	thumbnail.src = getPreviewUrl(photo, THUMBNAIL_SIZE)
	thumbnail.alt = ''
	thumbnail.decoding = 'async'
	element.append(thumbnail)

	if (cluster.items.length > 1) {
		const count = document.createElement('span')
		count.className = 'photos-map-marker__count'
		count.textContent = String(cluster.items.length)
		count.setAttribute('aria-hidden', 'true')
		element.append(count)
	}

	const onClick = () => onClusterClick(cluster)
	const onKeyDown = (event: KeyboardEvent) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault()
			onClick()
		}
	}
	element.addEventListener('click', onClick)
	element.addEventListener('keydown', onKeyDown)

	const marker: MapMarker = new Marker({ element })
	marker.setLngLat(toLngLat(cluster.latLng)).addTo(currentMap)

	return {
		marker,
		destroy() {
			element.removeEventListener('click', onClick)
			element.removeEventListener('keydown', onKeyDown)
			marker.remove()
		},
	}
}

/**
 * Keep one MapLibre marker per cluster currently shown on the map.
 */
function syncMarkers(): void {
	const currentMap = map.value
	if (currentMap === undefined) {
		return
	}

	const seen = new Set<string>()
	for (const cluster of clusters.value) {
		const key = clusterKey(cluster)
		seen.add(key)
		if (!markersByCluster.has(key)) {
			markersByCluster.set(key, createClusterMarker(currentMap, cluster))
		}
	}

	for (const [key, handle] of markersByCluster) {
		if (!seen.has(key)) {
			handle.destroy()
			markersByCluster.delete(key)
		}
	}
}

/**
 * Remove every cluster marker from the map.
 */
function clearMarkers(): void {
	for (const handle of markersByCluster.values()) {
		handle.destroy()
	}
	markersByCluster.clear()
}

/**
 * Open a single photo in the viewer. Zoom in on a cluster until its photos
 * are told apart, or open them in the viewer when zooming in would not split it.
 *
 * @param cluster - The cluster of the clicked marker
 */
function onClusterClick(cluster: MapCluster<PhotoFile>): void {
	const currentMap = map.value
	const [photo] = cluster.items
	if (cluster.items.length === 1) {
		openPhoto(photo)
		return
	}

	if (currentMap === undefined || currentMap.getZoom() >= MAX_CLUSTER_ZOOM) {
		getViewer().open(cluster.items, photo)
		return
	}

	const longitudes = cluster.items.map((item) => getCoordinates(item)[1])
	const latitudes = cluster.items.map((item) => getCoordinates(item)[0])
	currentMap.fitBounds(
		[
			[Math.min(...longitudes), Math.min(...latitudes)],
			[Math.max(...longitudes), Math.max(...latitudes)],
		],
		{ padding: MARKER_SIZE * 2, maxZoom: MAX_CLUSTER_ZOOM },
	)
}

/**
 * Create the element of the marker shown at a stop of the trip playback.
 *
 * @param stop - The stop the marker stands for
 */
function createIcon(stop: MapCluster<PhotoFile>): HTMLElement {
	const [photo] = stop.items
	const element = document.createElement('div')
	element.className = 'photos-map-marker'

	const thumbnail = document.createElement('img')
	thumbnail.className = 'photos-map-marker__thumbnail'
	thumbnail.src = getPreviewUrl(photo, THUMBNAIL_SIZE)
	thumbnail.alt = ''
	thumbnail.decoding = 'async'
	element.append(thumbnail)

	if (stop.items.length > 1) {
		const count = document.createElement('span')
		count.className = 'photos-map-marker__count'
		count.textContent = String(stop.items.length)
		count.setAttribute('aria-hidden', 'true')
		element.append(count)
	}

	return element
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

	:deep(.photos-map-marker > div) {
		height: 100%;
	}

	:deep(.photos-map-marker__thumbnail) {
		display: block;
		box-sizing: border-box;
		width: 100%;
		height: 100%;
		object-fit: cover;
		color: transparent; // hides the alt text of a thumbnail that fails to load
		border: 2px solid var(--color-main-background);
		border-radius: var(--border-radius-large);
		background-color: var(--color-background-dark);
		box-shadow: 0 0 6px var(--color-box-shadow);
	}

	:deep(.photos-map-marker__count) {
		position: absolute;
		top: -8px;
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
	cursor: pointer;
}
</style>
