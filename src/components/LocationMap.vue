<!--
 - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors
 - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<template>
	<div class="location-map">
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
}>(), {
	height: '250px',
	name: '',
})

/** Zoom level used for the static location preview. */
const previewZoom = 13

const mapEl = useTemplateRef<HTMLDivElement>('mapEl')

const { map, error: mapError } = usePhotosMap({
	container: mapEl,
	getCenter: () => [props.latitude, props.longitude],
	getZoom: () => previewZoom,
	interactive: false,
})

let markerHandle: PhotosMapMarkerHandle | undefined

watch(map, (currentMap) => {
	markerHandle?.destroy()
	markerHandle = undefined

	if (currentMap === undefined) {
		return
	}

	markerHandle = createLocationMapMarker(
		currentMap,
		[props.latitude, props.longitude],
		props.name,
	)
})

watch(() => [props.latitude, props.longitude] as const, ([latitude, longitude]) => {
	const coordinates = toLngLat([latitude, longitude])
	map.value?.jumpTo({ center: coordinates })
	markerHandle?.marker.setLngLat(coordinates)
})

watch(() => props.name, (name) => {
	const currentMap = map.value
	if (currentMap === undefined) {
		return
	}

	const coordinates: [number, number] = [props.latitude, props.longitude]
	markerHandle?.destroy()
	markerHandle = createLocationMapMarker(currentMap, coordinates, name)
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
		line-height: 1.3;
		text-align: center;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	&__pin {
		width: 18px;
		height: 18px;
		border: 2px solid var(--color-main-background);
		border-radius: 50% 50% 50% 0;
		background-color: var(--color-primary-element);
		transform: rotate(-45deg);
		box-shadow: 0 1px 4px var(--color-box-shadow);
	}
}
</style>
