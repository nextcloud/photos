<!--
  - SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<template>
	<NcModal
		size="full"
		labelId="photo-compare-title"
		@close="emit('close')">
		<div class="compare">
			<header class="compare__header">
				<h2 id="photo-compare-title" class="compare__title">
					{{ t('photos', 'Compare photos') }}
				</h2>
				<NcButton
					variant="tertiary"
					:disabled="view.scale <= MIN_SCALE"
					:aria-label="t('photos', 'Zoom out')"
					:title="t('photos', 'Zoom out')"
					@click="zoomBy(1 / ZOOM_STEP)">
					<template #icon>
						<MagnifyMinusOutline :size="20" />
					</template>
				</NcButton>
				<NcButton
					variant="tertiary"
					:disabled="view.scale >= MAX_SCALE"
					:aria-label="t('photos', 'Zoom in')"
					:title="t('photos', 'Zoom in')"
					@click="zoomBy(ZOOM_STEP)">
					<template #icon>
						<MagnifyPlusOutline :size="20" />
					</template>
				</NcButton>
				<NcButton
					variant="tertiary"
					:disabled="view.scale <= MIN_SCALE"
					:aria-label="t('photos', 'Reset zoom')"
					:title="t('photos', 'Reset zoom')"
					@click="resetZoom">
					<template #icon>
						<FitToScreenOutline :size="20" />
					</template>
				</NcButton>
			</header>

			<ul class="compare__panes" :class="`compare__panes--${photos.length}`">
				<li
					v-for="(photo, index) in photos"
					:key="photo.fileid"
					class="compare__pane"
					data-cy-compare-pane>
					<div
						:ref="(element) => setViewport(index, element as HTMLElement | null)"
						class="compare__viewport"
						:class="{ 'compare__viewport--zoomed': view.scale > MIN_SCALE }"
						@wheel.prevent="onWheel(index, $event)"
						@pointerdown="onPointerDown(index, $event)"
						@pointermove="onPointerMove"
						@pointerup="onPointerUp"
						@pointercancel="onPointerUp"
						@lostpointercapture="onPointerUp"
						@dblclick="onDoubleClick(index, $event)">
						<img
							class="compare__photo"
							:style="photoStyle(index)"
							:src="getPreviewUrl(photo, PREVIEW_SIZE)"
							:alt="photo.basename"
							draggable="false"
							@load="onPhotoLoad(photo, $event)">
					</div>
					<div class="compare__details">
						<p class="compare__caption">
							<span class="compare__name" :title="photo.basename">{{ photo.basename }}</span>
							<span class="compare__date">{{ formatTakenAt(photo) }}</span>
						</p>
						<NcButton
							variant="tertiary"
							:pressed="photo.attributes.favorite === 1"
							:aria-label="t('photos', 'Favorite {fileName}', { fileName: photo.basename }, undefined, { escape: false, sanitize: false })"
							:title="t('photos', 'Favorite')"
							@update:pressed="filesStore.togglePhotoFavorite(toPhotoTarget(photo))">
							<template #icon>
								<Star v-if="photo.attributes.favorite === 1" :size="20" />
								<StarOutline v-else :size="20" />
							</template>
						</NcButton>
						<NcButton
							:disabled="!canDeleteOthers(photos, photo)"
							:aria-label="t('photos', 'Keep {fileName} and delete the other photos', { fileName: photo.basename }, undefined, { escape: false, sanitize: false })"
							data-cy-compare-action="delete-others"
							@click="photoToKeep = photo">
							<template #icon>
								<TrashCanOutline :size="20" />
							</template>
							{{ t('photos', 'Delete others') }}
						</NcButton>
					</div>
				</li>
			</ul>
		</div>

		<NcDialog
			v-if="photoToKeep !== null"
			:name="t('photos', 'Delete the other photos?')"
			:message="n(
				'photos',
				'{fileName} is kept, the other photo is moved to the trash.',
				'{fileName} is kept, the %n other photos are moved to the trash.',
				photos.length - 1,
				{ fileName: photoToKeep.basename },
				{ escape: false, sanitize: false },
			)"
			@closing="photoToKeep = null">
			<template #actions>
				<NcButton variant="tertiary" @click="photoToKeep = null">
					{{ t('photos', 'Cancel') }}
				</NcButton>
				<NcButton variant="error" data-cy-compare-action="confirm-delete-others" @click="confirmDeleteOthers">
					{{ t('photos', 'Move to trash') }}
				</NcButton>
			</template>
		</NcDialog>
	</NcModal>
</template>

<script lang="ts" setup>
import type { CSSProperties } from 'vue'
import type { PhotoFile } from '../store/files.ts'
import type { CompareView, PaneGeometry, Point, Size } from '../utils/compareView.ts'

import { n, t } from '@nextcloud/l10n'
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcDialog from '@nextcloud/vue/components/NcDialog'
import NcModal from '@nextcloud/vue/components/NcModal'
import FitToScreenOutline from 'vue-material-design-icons/FitToScreenOutline.vue'
import MagnifyMinusOutline from 'vue-material-design-icons/MagnifyMinusOutline.vue'
import MagnifyPlusOutline from 'vue-material-design-icons/MagnifyPlusOutline.vue'
import Star from 'vue-material-design-icons/Star.vue'
import StarOutline from 'vue-material-design-icons/StarOutline.vue'
import TrashCanOutline from 'vue-material-design-icons/TrashCanOutline.vue'
import { useFilesStore } from '../store/files.ts'
import { canDeleteOthers } from '../utils/compareSelection.ts'
import {
	clampView,
	fitSize,
	INITIAL_VIEW,
	MAX_SCALE,
	MIN_SCALE,
	panBy,
	pinch,
	toCssTransform,
	wheelZoomFactor,
	zoomAt,
} from '../utils/compareView.ts'
import { formatDate, formatTime } from '../utils/dateUtils.ts'
import { getPreviewUrl, toPhotoTarget } from '../utils/fileUtils.ts'

const props = defineProps<{
	/** The two to four photos shown side by side. */
	photos: PhotoFile[]
}>()

const emit = defineEmits<{
	(event: 'close'): void
	/** The other photos are to be moved to the trash, this one kept. */
	(event: 'keep', photo: PhotoFile): void
}>()

/** Maximum width and height of the requested previews. */
const PREVIEW_SIZE = 2048

/** Factor a button or a key zooms by. */
const ZOOM_STEP = 1.25

/** Zoom a double click goes to from the whole photo. */
const DOUBLE_CLICK_SCALE = 3

/** Share of the pane an arrow key moves the photos by. */
const ARROW_STEP = 0.1

const filesStore = useFilesStore()

/** Whether the reader asked for the shortcuts of the app to be left alone. */
const shortcutsDisabled = window.OCP?.Accessibility?.disableKeyboardShortcuts?.() ?? false

// One view for every pane, which is what keeps them in sync.
const view = ref<CompareView>({ ...INITIAL_VIEW })

const viewports: (HTMLElement | null)[] = []
const paneSizes = ref<Size[]>([])
const naturalSizes = ref<Record<number, Size>>({})

const geometries = computed<PaneGeometry[]>(() => props.photos.map((photo, index) => {
	const pane = paneSizes.value[index] ?? { width: 0, height: 0 }
	// Until its preview is loaded, the photo is taken to fill its pane.
	const natural = naturalSizes.value[photo.fileid] ?? pane
	return { pane, photo: fitSize(natural, pane) }
}))

// Pointers down on a pane, all on the same one: a finger on another pane
// would measure the distance of a pinch across two different panes.
const pointers = new Map<number, Point>()
let pointersPane = -1

const photoToKeep = shallowRef<PhotoFile | null>(null)

const resizeObserver = new ResizeObserver(measurePanes)

watch(geometries, (panes) => {
	view.value = clampView(view.value, panes)
})

// The modal takes the focus, so the shortcuts are bound to the document rather
// than to an element of the comparison.
onMounted(() => document.addEventListener('keydown', onKeyDown))
onBeforeUnmount(() => {
	document.removeEventListener('keydown', onKeyDown)
	resizeObserver.disconnect()
})

/**
 * @param index - Index of the pane
 * @param element - Its viewport, null once it is removed
 */
function setViewport(index: number, element: HTMLElement | null): void {
	const previous = viewports[index]
	if (previous === element) {
		return
	}

	if (previous) {
		resizeObserver.unobserve(previous)
	}
	viewports[index] = element
	if (element) {
		resizeObserver.observe(element)
	}
}

function measurePanes(): void {
	paneSizes.value = viewports.map((element) => ({
		width: element?.clientWidth ?? 0,
		height: element?.clientHeight ?? 0,
	}))
}

/**
 * @param photo - Photo whose preview loaded
 * @param event - The load event of its image
 */
function onPhotoLoad(photo: PhotoFile, event: Event): void {
	const { naturalWidth, naturalHeight } = event.target as HTMLImageElement
	naturalSizes.value = { ...naturalSizes.value, [photo.fileid]: { width: naturalWidth, height: naturalHeight } }
}

/**
 * @param index - Index of the pane
 */
function photoStyle(index: number): CSSProperties {
	const geometry = geometries.value[index]
	if (geometry.pane.width === 0 || geometry.pane.height === 0) {
		return {}
	}

	return {
		width: `${geometry.photo.width}px`,
		height: `${geometry.photo.height}px`,
		transform: toCssTransform(view.value, geometry),
	}
}

/**
 * @param factor - Factor to zoom by, around the center of the panes
 */
function zoomBy(factor: number): void {
	view.value = zoomAt(view.value, geometries.value, 0, { x: 0, y: 0 }, factor)
}

function resetZoom(): void {
	view.value = { ...INITIAL_VIEW }
}

/**
 * @param index - Index of the pane the event happened on
 * @param event - Event of a pointer over that pane
 * @return Where the pointer is, from the center of the pane
 */
function panePoint(index: number, event: MouseEvent): Point {
	const rect = viewports[index]!.getBoundingClientRect()
	return {
		x: event.clientX - rect.left - rect.width / 2,
		y: event.clientY - rect.top - rect.height / 2,
	}
}

/**
 * @param index - Index of the pane
 * @param event - Turn of the wheel, or pinch of a trackpad, over the pane
 */
function onWheel(index: number, event: WheelEvent): void {
	// A sideways scroll is no request to zoom.
	if (event.deltaY === 0) {
		return
	}

	view.value = zoomAt(view.value, geometries.value, index, panePoint(index, event), wheelZoomFactor(event))
}

/**
 * @param index - Index of the pane
 * @param event - Double click on the pane
 */
function onDoubleClick(index: number, event: MouseEvent): void {
	if (view.value.scale > MIN_SCALE) {
		resetZoom()
	} else {
		view.value = zoomAt(view.value, geometries.value, index, panePoint(index, event), DOUBLE_CLICK_SCALE)
	}
}

/**
 * @param index - Index of the pane
 * @param event - Pointer going down on the pane
 */
function onPointerDown(index: number, event: PointerEvent): void {
	if (event.pointerType === 'mouse' && event.button !== 0) {
		return
	}

	// A third finger has nothing to add to a drag or a pinch.
	if (pointers.size >= 2 || (pointers.size > 0 && pointersPane !== index)) {
		return
	}

	(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
	pointersPane = index
	pointers.set(event.pointerId, panePoint(index, event))
}

/**
 * @param event - Move of a pointer dragging or pinching a pane
 */
function onPointerMove(event: PointerEvent): void {
	const previous = pointers.get(event.pointerId)
	if (previous === undefined) {
		return
	}

	const current = panePoint(pointersPane, event)
	const other = [...pointers].find(([pointerId]) => pointerId !== event.pointerId)?.[1]

	view.value = other === undefined
		? panBy(view.value, geometries.value, pointersPane, { x: current.x - previous.x, y: current.y - previous.y })
		: pinch(view.value, geometries.value, pointersPane, [previous, other], [current, other])

	pointers.set(event.pointerId, current)
}

/**
 * @param event - Pointer leaving a pane
 */
function onPointerUp(event: PointerEvent): void {
	pointers.delete(event.pointerId)
}

/**
 * @param event - The key press to handle
 */
function onKeyDown(event: KeyboardEvent): void {
	// The keys belong to the confirmation while it is open.
	if (shortcutsDisabled || photoToKeep.value !== null || event.defaultPrevented
		|| event.ctrlKey || event.metaKey || event.altKey) {
		return
	}

	const { pane } = geometries.value[0]
	const arrows: Record<string, Point> = {
		ArrowLeft: { x: pane.width * ARROW_STEP, y: 0 },
		ArrowRight: { x: -pane.width * ARROW_STEP, y: 0 },
		ArrowUp: { x: 0, y: pane.height * ARROW_STEP },
		ArrowDown: { x: 0, y: -pane.height * ARROW_STEP },
	}

	if (event.key === '+' || event.key === '=') {
		zoomBy(ZOOM_STEP)
	} else if (event.key === '-') {
		zoomBy(1 / ZOOM_STEP)
	} else if (event.key === '0') {
		resetZoom()
	} else if (event.key in arrows && view.value.scale > MIN_SCALE) {
		view.value = panBy(view.value, geometries.value, 0, arrows[event.key])
	} else {
		return
	}

	event.preventDefault()
}

/**
 * @param photo - Photo to describe
 * @return The day and the time the photo was taken
 */
function formatTakenAt(photo: PhotoFile): string {
	const takenAt = new Date(photo.attributes.timestamp * 1000)
	return `${formatDate(takenAt)}, ${formatTime(takenAt)}`
}

function confirmDeleteOthers(): void {
	const photo = photoToKeep.value
	photoToKeep.value = null
	if (photo !== null) {
		emit('keep', photo)
	}
}
</script>

<style lang="scss" scoped>
.compare {
	display: flex;
	flex-direction: column;
	gap: calc(var(--default-grid-baseline) * 2);
	box-sizing: border-box;
	height: 100%;
	padding: calc(var(--default-grid-baseline) * 4);

	&__header {
		display: flex;
		align-items: center;
		gap: var(--default-grid-baseline);
		// Leaves room for the close button of the modal.
		padding-inline-end: calc(var(--default-clickable-area) + var(--default-grid-baseline) * 2);
	}

	&__title {
		flex: 1;
		margin: 0;
		font-size: 20px;
	}

	&__panes {
		display: grid;
		flex: 1;
		grid-auto-rows: minmax(0, 1fr);
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: calc(var(--default-grid-baseline) * 2);
		min-height: 0;
		margin: 0;
		padding: 0;
		list-style: none;

		&--3 {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		// Photos below each other use a narrow, upright screen better.
		@media (orientation: portrait) {
			&--2,
			&--3 {
				grid-template-columns: minmax(0, 1fr);
			}
		}
	}

	&__pane {
		display: flex;
		flex-direction: column;
		gap: var(--default-grid-baseline);
		min-height: 0;
	}

	&__viewport {
		position: relative;
		flex: 1;
		min-height: 0;
		overflow: hidden;
		border-radius: var(--border-radius-large);
		background-color: var(--color-background-dark);
		cursor: zoom-in;
		touch-action: none;
		user-select: none;

		&--zoomed {
			cursor: grab;
		}
	}

	&__photo {
		position: absolute;
		inset: 0;
		display: block;
		width: 100%;
		height: 100%;
		max-width: none;
		margin: auto;
		object-fit: contain;
		transform-origin: center;
	}

	&__details {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--default-grid-baseline);
	}

	&__caption {
		display: flex;
		flex: 1;
		flex-direction: column;
		min-width: 0;
		margin: 0;
		line-height: 1.3;
	}

	&__name {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	&__date {
		color: var(--color-text-maxcontrast);
	}
}
</style>
