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

		<LMap
			v-else
			v-model:zoom="zoom"
			:useGlobalLeaflet="true"
			class="photos-map__map"
			:center="center"
			:options="{ attributionControl: false }"
			@ready="onMapReady"
			@update:bounds="bounds = $event">
			<LTileLayer :url="tileServerUrl" :options="TILE_LAYER_OPTIONS" />
			<LControlAttribution position="bottomright" :prefix="attribution" />
			<LControl position="topright">
				<NcButton @click="showPhotosInArea">
					<template #icon>
						<ImageSearchOutline :size="20" />
					</template>
					{{ t('photos', 'Show photos in this area') }}
				</NcButton>
			</LControl>
			<LMarker
				v-for="marker in visibleMarkers"
				:key="`${marker.cluster.items[0].fileid}-${marker.cluster.items.length}`"
				:latLng="marker.cluster.latLng"
				:icon="marker.icon"
				:options="{ riseOnHover: true }"
				@click="onMarkerClick(marker.cluster.items[0].fileid)" />
		</LMap>

		<NcDialog
			:open="areaPhotos !== undefined"
			:name="n('photos', '%n photo in this area', '%n photos in this area', areaPhotos?.length ?? 0)"
			size="large"
			contentClasses="photos-map__area"
			@update:open="areaPhotos = undefined">
			<FilesListViewer
				class="photos-map__area-photos"
				:fileIds="areaFileIds"
				:emptyMessage="t('photos', 'No photos in this area')"
				:baseHeight="isMobile ? 120 : 200">
				<template #default="{ file }">
					<FileComponent
						:file="filesStore.files[file.id]"
						:allowSelection="false"
						@click="openAreaPhoto" />
				</template>
			</FilesListViewer>
		</NcDialog>
	</div>
</template>

<script lang="ts" setup>
import type { PhotoFile } from '../store/files.ts'
import type { MapCluster } from '../utils/mapClusters.ts'

import { n, t } from '@nextcloud/l10n'
import { generateUrl } from '@nextcloud/router'
import { getViewer } from '@nextcloud/viewer'
import { useIsMobile } from '@nextcloud/vue/composables/useIsMobile'
import {
	LControl,
	LControlAttribution,
	LMap,
	LMarker,
	LTileLayer,
} from '@vue-leaflet/vue-leaflet'
import L from 'leaflet'
import { computed, nextTick, onMounted, ref, shallowRef, watch } from 'vue'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcDialog from '@nextcloud/vue/components/NcDialog'
import NcEmptyContent from '@nextcloud/vue/components/NcEmptyContent'
import ImageSearchOutline from 'vue-material-design-icons/ImageSearchOutline.vue'
import MapIcon from 'vue-material-design-icons/Map.vue'
import EmptyIllustration from '../components/EmptyIllustration.vue'
import FileComponent from '../components/FileComponent.vue'
import FilesListViewer from '../components/FilesListViewer.vue'
import HeaderNavigation from '../components/HeaderNavigation.vue'
import { useLoadedPhotos } from '../composables/useLoadedPhotos.ts'
import { isMapsInstalled } from '../services/IsMapsInstalled.ts'
import { useFilesStore } from '../store/files.ts'
import { getPreviewUrl } from '../utils/fileUtils.ts'
import { itemsInBounds } from '../utils/mapBounds.ts'
import { clusterMarkers } from '../utils/mapClusters.ts'

import 'leaflet/dist/leaflet.css'

defineProps<{
	rootTitle: string
}>()

/** Size of a marker in pixels. */
const MARKER_SIZE = 48

/** Distance in pixels below which photos share a marker. */
const CLUSTER_RADIUS = 56

/** Size of the thumbnails, the one the timeline loads first so it is usually cached. */
const THUMBNAIL_SIZE = 64

/** Share of the visible area added around it in which markers are rendered. */
const VIEWPORT_PADDING = 0.25

/** Padding around the library when framing it on first load. */
const INITIAL_FIT_PADDING: [number, number] = [48, 48]

/**
 * Cap for the initial fit so a single photo / tight stack does not open at
 * street level — the user can still zoom further by hand.
 */
const INITIAL_FIT_MAX_ZOOM = 12

const tileServerUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
const attribution = '&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
const mapsAppUrl = generateUrl('/apps/maps')

/**
 * Nextcloud answers every request with `Referrer-Policy: no-referrer`, and the
 * tile server turns a request that carries no referrer down. Setting the policy
 * on the tiles themselves overrides that for them alone, and the origin is all
 * it hands out — the instance identifies itself without telling the tile server
 * which page of it the photos are being looked at from.
 */
const TILE_LAYER_OPTIONS = { referrerPolicy: 'strict-origin-when-cross-origin' }

const { photos, loading, loadPhotos } = useLoadedPhotos()
const filesStore = useFilesStore()
const isMobile = useIsMobile()

const geotaggedPhotos = computed<PhotoFile[]>(() => photos.value.filter((photo) => {
	const [latitude, longitude] = getCoordinates(photo)
	return Number.isFinite(latitude) && Number.isFinite(longitude)
		// Photos without GPS metadata sometimes carry a null island position.
		&& !(latitude === 0 && longitude === 0)
}))

const center = ref<[number, number]>([20, 0])
const zoom = ref(2)
const map = shallowRef<L.Map | undefined>()
const bounds = shallowRef<L.LatLngBounds | undefined>()
const hasFittedToPhotos = ref(false)

/** The photos of the visible area, while they are shown as a grid. */
const areaPhotos = shallowRef<PhotoFile[]>()
const areaFileIds = computed(() => areaPhotos.value?.map(({ fileid }) => String(fileid)) ?? [])

const clusters = computed(() => clusterMarkers(geotaggedPhotos.value, getCoordinates, zoom.value, CLUSTER_RADIUS))
/** Icons keyed by cover + size so a reused seed photo gets a fresh pin when its cluster grows or shrinks. */
const icons = new Map<string, L.DivIcon>()

// Only the markers around the visible area are rendered, and their thumbnails
// loaded, so that the map stays responsive however many places the photos
// were taken at.
const visibleMarkers = computed(() => {
	const area = bounds.value?.pad(VIEWPORT_PADDING)
	if (!area) {
		return []
	}

	return clusters.value
		.filter((cluster) => area.contains(cluster.latLng))
		.map((cluster) => {
			const iconKey = `${cluster.items[0].fileid}:${cluster.items.length}`
			const icon = icons.get(iconKey) ?? createIcon(cluster)
			icons.set(iconKey, icon)
			return { cluster, icon }
		})
})

watch(geotaggedPhotos, (photos) => {
	if (photos.length === 0) {
		// The map unmounts with the empty state; allow a later batch to frame again.
		hasFittedToPhotos.value = false
		map.value = undefined
		bounds.value = undefined
		icons.clear()
		return
	}

	fitMapToPhotos()
})

onMounted(() => {
	if (photos.value.length === 0) {
		loadPhotos()
	}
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
 * @param photo - The photo to get the coordinates of
 * @return The latitude and longitude, `NaN` if the photo has no GPS metadata
 */
function getCoordinates(photo: PhotoFile): [number, number] {
	const gps = photo.attributes['metadata-photos-gps']
	return [Number(gps?.latitude), Number(gps?.longitude)]
}

/**
 * Frame every geotagged photo once the map and the library are both ready.
 * Runs only the first time so later batches do not move the map under the user.
 */
function fitMapToPhotos(): void {
	const leafletMap = map.value
	if (hasFittedToPhotos.value || leafletMap === undefined || geotaggedPhotos.value.length === 0) {
		return
	}

	hasFittedToPhotos.value = true
	const photoBounds = L.latLngBounds(geotaggedPhotos.value.map(getCoordinates))
	leafletMap.fitBounds(photoBounds, {
		padding: INITIAL_FIT_PADDING,
		maxZoom: INITIAL_FIT_MAX_ZOOM,
		animate: false,
	})
	center.value = [leafletMap.getCenter().lat, leafletMap.getCenter().lng]
	zoom.value = leafletMap.getZoom()
	bounds.value = leafletMap.getBounds()
}

/**
 * @param leafletMap - The map, once it is created
 */
function onMapReady(leafletMap: L.Map): void {
	map.value = leafletMap
	bounds.value = leafletMap.getBounds()
	nextTick(() => {
		leafletMap.invalidateSize()
		bounds.value = leafletMap.getBounds()
		fitMapToPhotos()
	})
}

function showPhotosInArea(): void {
	if (map.value) {
		areaPhotos.value = itemsInBounds(geotaggedPhotos.value, getCoordinates, map.value.getBounds())
	}
}

/**
 * @param fileid - The photo of the grid to open in the viewer
 */
function openAreaPhoto(fileid: number): void {
	const shown = areaPhotos.value ?? []
	const photo = shown.find((areaPhoto) => areaPhoto.fileid === fileid)
	if (photo) {
		getViewer().open(shown, photo)
	}
}

/**
 * A rounded thumbnail of the first photo of the cluster, with the number of
 * photos it holds when there is more than one.
 *
 * @param cluster - The cluster to create the icon of
 */
function createIcon(cluster: MapCluster<PhotoFile>): L.DivIcon {
	const [photo] = cluster.items
	const label = cluster.items.length > 1
		? n('photos', '%n photo', '%n photos', cluster.items.length)
		: photo.basename

	const thumbnail = document.createElement('img')
	thumbnail.className = 'photos-map-marker__thumbnail'
	thumbnail.src = getPreviewUrl(photo, THUMBNAIL_SIZE)
	thumbnail.alt = label
	thumbnail.title = label
	thumbnail.decoding = 'async'

	const content = document.createElement('div')
	content.append(thumbnail)

	if (cluster.items.length > 1) {
		const count = document.createElement('span')
		count.className = 'photos-map-marker__count'
		count.textContent = String(cluster.items.length)
		count.setAttribute('aria-hidden', 'true')
		content.append(count)
	}

	return L.divIcon({
		html: content,
		className: 'photos-map-marker',
		iconSize: [MARKER_SIZE, MARKER_SIZE],
		iconAnchor: [MARKER_SIZE / 2, MARKER_SIZE / 2],
	})
}

/**
 * Whether the cluster's photos would still share one marker at the maximum zoom.
 *
 * @param cluster - The cluster that was clicked
 * @param maxZoom - The map's maximum zoom
 */
function isIrreducibleCluster(cluster: MapCluster<PhotoFile>, maxZoom: number): boolean {
	return clusterMarkers(cluster.items, getCoordinates, maxZoom, CLUSTER_RADIUS).length === 1
}

/**
 * Open a single photo in the viewer. Zoom in on a cluster until its photos
 * are told apart, or open them in the viewer when zooming in would not split it.
 *
 * The cluster is looked up from its first photo because Leaflet keeps calling
 * the listener a marker was created with, while the marker is reused for the
 * cluster starting from the same photo at every zoom level.
 *
 * @param fileid - The first photo of the cluster of the clicked marker
 */
function onMarkerClick(fileid: number): void {
	const cluster = clusters.value.find(({ items }) => items[0].fileid === fileid)
	if (!cluster) {
		return
	}

	const [photo] = cluster.items
	if (cluster.items.length === 1) {
		openPhoto(photo)
		return
	}

	const leafletMap = map.value
	if (!leafletMap || isIrreducibleCluster(cluster, leafletMap.getMaxZoom())) {
		openPhoto(photo)
		return
	}

	const clusterBounds = L.latLngBounds(cluster.items.map(getCoordinates))
	const padding: [number, number] = [MARKER_SIZE, MARKER_SIZE]
	const targetZoom = leafletMap.getBoundsZoom(clusterBounds, false, L.point(padding[0], padding[1]))

	if (targetZoom > leafletMap.getZoom()) {
		leafletMap.fitBounds(clusterBounds, {
			padding,
			maxZoom: leafletMap.getMaxZoom(),
		})
		return
	}

	// Members already fit the view, but they can still split at a higher zoom
	// (e.g. a chain of nearby photos). Nudge in one step instead of opening.
	if (leafletMap.getZoom() < leafletMap.getMaxZoom()) {
		leafletMap.setZoom(leafletMap.getZoom() + 1)
		return
	}

	openPhoto(photo)
}

/**
 * @param photo - The photo to open in the viewer
 */
function openPhoto(photo: PhotoFile): void {
	// Always hand the full geotagged set so prev/next walks the whole map library.
	getViewer().open(geotaggedPhotos.value, photo)
}
</script>

<style lang="scss" scoped>
.photos-map {
	display: flex;
	flex-direction: column;
	height: 100%;

	&__empty-content,
	&__map {
		flex: 1;
		min-height: 0;
		width: 100%;
	}

	&__map {
		:deep(.leaflet-container) {
			width: 100%;
			height: 100%;
			background-color: var(--color-main-background);
		}
	}

	:deep(.photos-map-marker) {
		outline: none;
		cursor: pointer;

		> div {
			height: 100%;
		}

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

:deep(.photos-map__area) {
	display: flex;
	height: 70vh;
	// The grid scrolls on its own, its scrollbar at the edge of the dialog.
	padding-inline-end: 0 !important;
}

.photos-map__area-photos {
	flex-grow: 1;
	min-width: 0;
	height: 100%;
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
