<!--
 - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors
 - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<template>
	<div
		class="location-map"
		:class="{ 'location-map--pickable': pickable }">
		<div
			ref="mapEl"
			class="location-map__canvas"
			:style="{ height }" />
		<p
			v-if="mapError !== null"
			class="location-map__error"
			role="alert">
			{{ t('photos', 'Could not load the map.') }}
		</p>
	</div>
</template>

<script setup lang="ts">
import type { PhotoLocation } from '../utils/exif.ts'
import type { PhotosMapMarkerHandle } from '../utils/mapMarkers.ts'

import { t } from '@nextcloud/l10n'
import { onBeforeUnmount, useTemplateRef, watch } from 'vue'
import { usePhotosMap } from '../composables/usePhotosMap.ts'
import { toLngLat } from '../utils/maplibre.ts'
import { createLocationMapMarker } from '../utils/mapMarkers.ts'

const props = withDefaults(defineProps<{
	/**
	 * The latitude of the location
	 */
	latitude: number

	/**
	 * The longitude of the location
	 */
	longitude: number

	/**
	 * Height of the map. It is set inline because the map element carries an
	 * inline height of its own, which a stylesheet cannot override.
	 */
	height?: string

	/**
	 * The name of the location
	 */
	name?: string

	/**
	 * Zoom level the map opens at
	 */
	zoom?: number

	/**
	 * Whether the marker of the location is left out
	 */
	hideMarker?: boolean

	/**
	 * Whether the map can be moved around and a location picked by clicking it
	 */
	pickable?: boolean
}>(), {
	height: '250px',
	name: '',
	zoom: 13,
	hideMarker: false,
	pickable: false,
})

const emit = defineEmits<{
	(event: 'pick', location: PhotoLocation): void
}>()

const mapEl = useTemplateRef<HTMLDivElement>('mapEl')

const { map, error: mapError } = usePhotosMap({
	container: mapEl,
	getCenter: () => [props.latitude, props.longitude],
	getZoom: () => props.zoom,
	interactive: props.pickable,
})

let markerHandle: PhotosMapMarkerHandle | undefined

function updateMarker(): void {
	markerHandle?.destroy()
	markerHandle = undefined

	const currentMap = map.value
	if (currentMap === undefined || props.hideMarker) {
		return
	}

	markerHandle = createLocationMapMarker(
		currentMap,
		[props.latitude, props.longitude],
		props.name,
	)
}

watch(map, (currentMap) => {
	markerHandle?.destroy()
	markerHandle = undefined

	if (currentMap === undefined) {
		return
	}

	if (props.pickable) {
		currentMap.on('click', (event) => {
			emit('pick', {
				latitude: event.lngLat.lat,
				longitude: event.lngLat.lng,
			})
		})
	}

	updateMarker()
})

watch(() => [props.latitude, props.longitude] as const, ([latitude, longitude]) => {
	const coordinates = toLngLat([latitude, longitude])
	map.value?.jumpTo({ center: coordinates })
})

watch(() => [props.name, props.hideMarker] as const, () => {
	updateMarker()
})

watch(() => props.zoom, (zoom) => {
	map.value?.setZoom(zoom)
})

onBeforeUnmount(() => {
	markerHandle?.destroy()
	markerHandle = undefined
})
</script>

<style scoped lang="scss">
.location-map {
	position: relative;
	margin: 16px;

	&--pickable {
		cursor: crosshair;
	}

	&__canvas {
		border-radius: var(--border-radius-large);
		overflow: hidden;
	}

	&__error {
		margin: 8px 0 0;
		color: var(--color-text-maxcontrast);
	}
}
</style>

<style lang="scss">
.photos-location-marker {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 4px;
	pointer-events: none;

	&__label {
		max-width: 180px;
		padding: 2px 8px;
		border-radius: var(--border-radius-large);
		background-color: var(--color-main-background);
		color: var(--color-main-text);
		box-shadow: 0 1px 4px var(--color-box-shadow);
		font-size: var(--default-font-size);
	}
}
</style>
