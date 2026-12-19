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
				One marker per photo: libraries with more than a few thousand
				geotagged photos would need clustering to stay responsive.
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
	</div>
</template>

<script lang="ts" setup>
import type { PhotoFile } from '../store/files.ts'
import type { LatLng } from '../utils/maplibre.ts'
import type { PhotosMapMarkerHandle } from '../utils/mapMarkers.ts'

import { t } from '@nextcloud/l10n'
import { generateUrl } from '@nextcloud/router'
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcEmptyContent from '@nextcloud/vue/components/NcEmptyContent'
import MapIcon from 'vue-material-design-icons/Map.vue'
import EmptyIllustration from '../components/EmptyIllustration.vue'
import HeaderNavigation from '../components/HeaderNavigation.vue'
import { useLoadedPhotos } from '../composables/useLoadedPhotos.ts'
import { usePhotosMap } from '../composables/usePhotosMap.ts'
import { isMapsInstalled } from '../services/IsMapsInstalled.ts'
import { openInViewer } from '../services/viewerFilmstrip.ts'
import { toLngLat } from '../utils/maplibre.ts'
import { createPhotoMapMarker } from '../utils/mapMarkers.ts'

defineProps<{
	rootTitle: string
}>()

/** Number of photos used to compute the initial center of the map. */
const CENTER_SAMPLE_SIZE = 200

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
const mapEl = useTemplateRef<HTMLDivElement>('mapEl')
const markersByFileId = new Map<number, PhotosMapMarkerHandle>()
let hasCentered = false

const { map, error: mapError } = usePhotosMap({
	container: mapEl,
	getCenter: () => center.value,
	getZoom: () => zoom.value,
})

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

	syncMarkers(newPhotos)
}, { immediate: true })

watch(map, (currentMap) => {
	if (currentMap === undefined) {
		clearMarkers()
		return
	}
	syncMarkers(geotaggedPhotos.value)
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
	openInViewer(geotaggedPhotos.value, photo)
}

/**
 * Keep one MapLibre marker per geotagged photo currently shown on the map.
 *
 * @param photosToShow - Geotagged photos to plot
 */
function syncMarkers(photosToShow: PhotoFile[]): void {
	const currentMap = map.value
	if (currentMap === undefined) {
		return
	}

	const seen = new Set<number>()
	for (const photo of photosToShow) {
		seen.add(photo.fileid)
		if (markersByFileId.has(photo.fileid)) {
			continue
		}

		markersByFileId.set(
			photo.fileid,
			createPhotoMapMarker(
				currentMap,
				getCoordinates(photo),
				photo.basename,
				() => openPhoto(photo),
			),
		)
	}

	for (const [fileId, handle] of markersByFileId) {
		if (!seen.has(fileId)) {
			handle.destroy()
			markersByFileId.delete(fileId)
		}
	}
}

/**
 * Remove every photo marker from the map.
 */
function clearMarkers(): void {
	for (const handle of markersByFileId.values()) {
		handle.destroy()
	}
	markersByFileId.clear()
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
	cursor: pointer;
}
</style>
