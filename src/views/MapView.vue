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

		<MapTimeRange
			v-if="monthRange && monthRange[0] < monthRange[1]"
			v-model:start="rangeStart"
			v-model:end="rangeEnd"
			:min="monthRange[0]"
			:max="monthRange[1]" />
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
import EmptyIllustration from '../components/EmptyIllustration.vue'
import HeaderNavigation from '../components/HeaderNavigation.vue'
import MapTimeRange from '../components/MapTimeRange.vue'
import { useLoadedPhotos } from '../composables/useLoadedPhotos.ts'
import { usePhotosMap } from '../composables/usePhotosMap.ts'
import { isMapsInstalled } from '../services/IsMapsInstalled.ts'
import { getPreviewUrl } from '../utils/fileUtils.ts'
import { clusterMarkers } from '../utils/mapClusters.ts'
import { toLngLat } from '../utils/maplibre.ts'
import { filterByMonthRange, getMonthRange } from '../utils/mapTimeRange.ts'

defineProps<{
	rootTitle: string
}>()

/** Padding around the library when framing it on first load. */
const INITIAL_FIT_PADDING = 48

/**
 * Cap for the initial fit so a single photo / tight stack does not open at
 * street level — the user can still zoom further by hand.
 */
const INITIAL_FIT_MAX_ZOOM = 12

/** Size of a marker in pixels. */
const MARKER_SIZE = 48

/** Distance in pixels below which photos share a marker. */
const CLUSTER_RADIUS = 56

/** Size of the thumbnails, the one the timeline loads first so it is usually cached. */
const THUMBNAIL_SIZE = 64

const mapsAppUrl = generateUrl('/apps/maps')

const { photos, loading, loadPhotos } = useLoadedPhotos()

const geotaggedPhotos = computed<PhotoFile[]>(() => photos.value.filter((photo) => {
	const [latitude, longitude] = getCoordinates(photo)
	return Number.isFinite(latitude) && Number.isFinite(longitude)
		// Photos without GPS metadata sometimes carry a null island position.
		&& !(latitude === 0 && longitude === 0)
}))

const getMonth = (photo: PhotoFile) => photo.attributes.month
const monthRange = computed(() => getMonthRange(geotaggedPhotos.value, getMonth))
// Month indices of the oldest and the newest month whose photos are shown,
// left undefined at the ends of the range so that newly loaded photos are not
// cut off.
const rangeStart = ref<number>()
const rangeEnd = ref<number>()
const shownPhotos = computed(() => filterByMonthRange(geotaggedPhotos.value, getMonth, rangeStart.value, rangeEnd.value))

const center = ref<LatLng>([20, 0])
const zoom = ref(2)
const mapZoom = ref(zoom.value)
const mapEl = useTemplateRef<HTMLDivElement>('mapEl')
const markersByCluster = new Map<string, PhotosMapMarkerHandle>()
const hasFittedToPhotos = ref(false)

const { map, error: mapError } = usePhotosMap({
	container: mapEl,
	getCenter: () => center.value,
	getZoom: () => zoom.value,

})

const clusters = computed<MapCluster<PhotoFile>[]>(() => clusterMarkers(shownPhotos.value, getCoordinates, mapZoom.value, CLUSTER_RADIUS))

// The view is centered on the photos loaded first, and left alone afterwards so
// that the map does not move under the user while more photos are coming in.
watch(geotaggedPhotos, () => {
	fitMapToPhotos()
	syncMarkers()
}, { immediate: true })

// A changed time range swaps the markers without moving the map.
watch(shownPhotos, syncMarkers)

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
	fitMapToPhotos()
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
 * Reload the library and frame it again — refresh is an explicit "start over".
 */
async function refresh(): Promise<void> {
	hasFittedToPhotos.value = false
	await loadPhotos()
	fitMapToPhotos()
}

/**
 * Frame every geotagged photo once the map and the library are both ready.
 * Runs only the first time so later batches do not move the map under the user.
 */
function fitMapToPhotos(): void {
	const currentMap = map.value
	if (hasFittedToPhotos.value || currentMap === undefined || geotaggedPhotos.value.length === 0) {
		return
	}

	hasFittedToPhotos.value = true
	const longitudes = geotaggedPhotos.value.map((photo) => getCoordinates(photo)[1])
	const latitudes = geotaggedPhotos.value.map((photo) => getCoordinates(photo)[0])
	currentMap.fitBounds(
		[
			[Math.min(...longitudes), Math.min(...latitudes)],
			[Math.max(...longitudes), Math.max(...latitudes)],
		],
		{ padding: INITIAL_FIT_PADDING, maxZoom: INITIAL_FIT_MAX_ZOOM },
	)
	center.value = [currentMap.getCenter().lat, currentMap.getCenter().lng]
	zoom.value = currentMap.getZoom()
	mapZoom.value = currentMap.getZoom()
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
 * @param photo - The photo to open in the viewer
 */
function openPhoto(photo: PhotoFile): void {
	getViewer().open(shownPhotos.value, photo)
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
 * Whether the cluster's photos would still share one marker at the maximum zoom.
 *
 * @param cluster - The cluster that was clicked
 */
function isIrreducibleCluster(cluster: MapCluster<PhotoFile>): boolean {
	const currentMap = map.value
	return currentMap !== undefined
		&& clusterMarkers(cluster.items, getCoordinates, currentMap.getMaxZoom(), CLUSTER_RADIUS).length === 1
}

/**
 * Open a single photo in the viewer. Zoom in on a cluster until its photos
 * are told apart, or open them in the viewer when zooming in would not split it.
 *
 * @param cluster - The cluster of the clicked marker
 */
function onClusterClick(cluster: MapCluster<PhotoFile>): void {
	const [photo] = cluster.items
	if (cluster.items.length === 1 || isIrreducibleCluster(cluster)) {
		openPhoto(photo)
		return
	}

	const currentMap = map.value
	if (currentMap === undefined) {
		return
	}

	const longitudes = cluster.items.map((item) => getCoordinates(item)[1])
	const latitudes = cluster.items.map((item) => getCoordinates(item)[0])
	currentMap.fitBounds(
		[
			[Math.min(...longitudes), Math.min(...latitudes)],
			[Math.max(...longitudes), Math.max(...latitudes)],
		],
		{ padding: MARKER_SIZE, maxZoom: currentMap.getMaxZoom() },
	)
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

	:deep(.photos-map-marker) {
		outline: none;

		&:hover .photos-map-marker__thumbnail,
		&:focus-visible .photos-map-marker__thumbnail {
			transform: scale(1.12);
			border-color: var(--color-primary-element);
			box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary-element) 35%, transparent),
				0 4px 12px var(--color-box-shadow);
		}
	}

	:deep(.photos-map-marker__thumbnail) {
		display: block;
		box-sizing: border-box;
		width: 100%;
		height: 100%;
		object-fit: cover;
		color: transparent; // hides the alt text of a thumbnail that fails to load
		border: 2px solid var(--color-main-background);
		border-radius: 50%;
		background-color: var(--color-background-dark);
		box-shadow: 0 0 6px var(--color-box-shadow);
		transition:
			transform 0.15s ease,
			border-color 0.15s ease,
			box-shadow 0.15s ease;
	}

	:deep(.photos-map-marker__count) {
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
