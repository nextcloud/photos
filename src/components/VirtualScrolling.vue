<!--
 - SPDX-FileCopyrightText: 2022 Nextcloud GmbH and Nextcloud contributors
 - SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div v-if="!useWindow && containerElement === null" ref="container" class="vs-container">
		<div
			ref="rowsContainer"
			class="vs-rows-container"
			:style="rowsContainerStyle"
			@keydown="onKeydown">
			<slot :visibleSections="visibleSections" />
			<slot name="loader" />
		</div>
	</div>
	<div
		v-else
		ref="rowsContainer"
		class="vs-rows-container"
		:style="rowsContainerStyle"
		@keydown="onKeydown">
		<slot :visibleSections="visibleSections" />
		<slot name="loader" />
	</div>
</template>

<script setup lang="ts" generic="I extends TiledItem">
import type { GridItemHandlers } from '../composables/useGridNavigation.ts'
import type { TiledItem, TiledSection, TiledSectionRow } from '../services/TiledLayout.ts'

import { isRTL } from '@nextcloud/l10n'
import { computed, nextTick, onBeforeUnmount, onMounted, provide, ref, useTemplateRef, watch } from 'vue'
import { GRID_ITEM_ATTRIBUTE, gridItemRowBox, gridNavigationKey, isGridNavigationKey, nextGridItemId } from '../composables/useGridNavigation.ts'
import { logger } from '../services/logger.ts'
import { sectionAtOffset, sectionTop } from '../utils/sectionPosition.ts'

export type VisibleRow<I extends TiledItem = TiledItem> = TiledSectionRow<I> & {
	distance: number // The distance from the visible viewport
}

export type VisibleSection<I extends TiledItem = TiledItem> = Omit<TiledSection<I>, 'rows'> & {
	rows: VisibleRow<I>[] // Rows close enough to the viewport to be rendered.
}

const props = withDefaults(defineProps<{
	sections: TiledSection<I>[]
	containerElement?: HTMLElement | null
	useWindow?: boolean
	headerHeight?: number
	renderDistance?: number
	bottomBufferRatio?: number
	// Height of the content stuck to the top of the scroll container, which
	// hides the top of the rows scrolled under it.
	topInset?: number
}>(), {
	containerElement: null,
	useWindow: false,
	headerHeight: 75,
	renderDistance: 0.5,
	bottomBufferRatio: 2,
	topInset: 0,
})

const emit = defineEmits<{
	needContent: []
	// The section at the top of the viewport changed. While `scrollToSection`
	// scrolls, the requested section, until the scroll ends or the user
	// scrolls. A section the list cannot scroll to the top stays reported.
	currentSection: [key: string]
}>()

defineSlots<{
	default(props: { visibleSections: VisibleSection<I>[] }): unknown
	loader(): unknown
}>()

const container = useTemplateRef<HTMLDivElement>('container')
const rowsContainer = useTemplateRef<HTMLDivElement>('rowsContainer')

// Distance, in pixels, within which a scroll has reached its target.
const SCROLL_TOLERANCE = 2
// Without the `scrollend` event, time without scroll events after which a
// scroll to a section counts as ended.
const SCROLL_END_FALLBACK_DELAY = 500
const supportsScrollEnd = 'onscrollend' in window

const scrollPosition = ref(0)
// Distance from the top of the scrolled content to the rows container.
const rowsOffset = ref(0)
const containerHeight = ref(0)
const rowsContainerHeight = ref(0)
let resizeObserver: ResizeObserver | null = null
let rowIdToKeyMap: Record<string, string> = {}
let onScrollHandle: number | null = null
// Scroll started by `scrollToSection` that has not ended yet.
let pendingScroll: { key: string, top: number } | null = null
let scrollEndFallbackTimeout: number | null = null
// The item of the grid focused last.
const activeItemId = ref<string | null>(null)
// The rendered items of the grid that handle keys themselves.
const gridItems = new Map<string, GridItemHandlers>()
// The item last reached with shift and an arrow key, while it keeps the focus.
let shiftSelectedItemId: string | null = null

const visibleSections = computed<VisibleSection<I>[]>(() => {
	logger.debug('[VirtualScrolling] Computing visible section', { sections: props.sections })

	// Optimisation: get those computed properties once to not go through vue's internal every time we need them.
	const containerHeightValue = containerHeight.value
	const containerTop = scrollPosition.value
	const containerBottom = containerTop + containerHeightValue

	let currentRowTop = 0
	let currentRowBottom = 0

	// Compute whether a row should be included in the DOM (shouldRender)
	// And how visible the row is.
	const visibleSections = props.sections
		.map((section) => {
			currentRowBottom += props.headerHeight

			return {
				...section,
				rows: section.rows.reduce((visibleRows, row) => {
					currentRowTop = currentRowBottom
					currentRowBottom += row.height

					let distance = 0

					if (currentRowBottom < containerTop) {
						distance = (containerTop - currentRowBottom) / containerHeightValue
					} else if (currentRowTop > containerBottom) {
						distance = (currentRowTop - containerBottom) / containerHeightValue
					}

					if (distance > props.renderDistance) {
						return visibleRows
					}

					return [
						...visibleRows,
						{
							...row,
							distance,
						},
					]
				}, [] as VisibleRow<I>[]),
			}
		})
		.filter((section) => section.rows.length > 0)

	// To allow vue to recycle the DOM elements instead of adding and deleting new ones,
	// we assign a random key to each items. When a item removed, we recycle its key for new items,
	// so vue can replace the content of removed DOM elements with the content of new items, but keep the other DOM elements untouched.
	const visibleItems = visibleSections
		.flatMap(({ rows }) => rows)
		.flatMap(({ items }) => items)

	visibleItems.forEach((item) => (item.key = rowIdToKeyMap[item.id]))

	const usedTokens = visibleItems
		.map(({ key }) => key)
		.filter((key) => key !== undefined)

	const unusedTokens = Object.values(rowIdToKeyMap).filter((key) => !usedTokens.includes(key))

	visibleItems
		.filter(({ key }) => key === undefined)
		.forEach((item) => (item.key = unusedTokens.pop() ?? Math.random().toString(36).substr(2)))

	// rowIdToKeyMap is a plain variable, so value changes are not tracked.
	// Therefore, we wont trigger the computation of visibleSections again if we alter the value of rowIdToKeyMap.
	rowIdToKeyMap = visibleItems.reduce((finalMapping, { id, key }) => ({ ...finalMapping, [`${id}`]: key }), {})

	return visibleSections
})

/**
 * The item holding the tab stop of the grid: the one focused last while it is
 * rendered, the first one in view otherwise.
 */
const tabbableItemId = computed<string | null>(() => {
	const rows = visibleSections.value.flatMap((section) => section.rows)
	if (rows.some((row) => row.items.some((item) => item.id === activeItemId.value))) {
		return activeItemId.value
	}

	return (rows.find((row) => row.distance === 0) ?? rows[0])?.items[0]?.id ?? null
})

provide(gridNavigationKey, {
	tabbableItemId,
	setActiveItem: (id: string) => {
		activeItemId.value = id
		if (id !== shiftSelectedItemId) {
			shiftSelectedItemId = null
		}
	},
	registerItem: (id: string, handlers: GridItemHandlers) => {
		gridItems.set(id, handlers)
		return () => {
			if (gridItems.get(id) === handlers) {
				gridItems.delete(id)
			}
		}
	},
})

/**
 * Total height of all the rows + some room for the loader.
 */
const totalHeight = computed<number>(() => {
	const loaderHeight = 200

	return props.sections
		.map((section) => props.headerHeight + section.height)
		.reduce((totalHeight, sectionHeight) => totalHeight + sectionHeight, 0) + loaderHeight
})

const paddingTop = computed<number>(() => {
	if (visibleSections.value.length === 0) {
		return 0
	}

	let paddingTop = 0

	for (const section of props.sections) {
		if (section.key !== visibleSections.value[0].rows[0].sectionKey) {
			paddingTop += props.headerHeight + section.height
			continue
		}

		for (const row of section.rows) {
			if (row.key === visibleSections.value[0].rows[0].key) {
				return paddingTop
			}

			paddingTop += row.height
		}

		paddingTop += props.headerHeight
	}

	return paddingTop
})

/**
 * padding-top is used to replace not included item in the container.
 */
const rowsContainerStyle = computed<{ height: string, paddingTop: string }>(() => ({
	height: `${totalHeight.value}px`,
	paddingTop: `${paddingTop.value}px`,
}))

/**
 * Whether the user is near the bottom.
 * If true, then the need-content event will be emitted.
 */
const isNearBottom = computed<boolean>(() => {
	const buffer = containerHeight.value * props.bottomBufferRatio
	return scrollPosition.value + containerHeight.value >= totalHeight.value - buffer
})

const scrollContainer = computed<HTMLElement | Window>(() => {
	logger.debug('[VirtualScrolling] Computing container')
	if (props.containerElement !== null) {
		return props.containerElement
	} else if (props.useWindow) {
		return window
	} else {
		return container.value as HTMLElement
	}
})

defineExpose({ scrollContainer, scrollToSection })

watch(isNearBottom, (value) => {
	logger.debug('[VirtualScrolling] isNearBottom changed', { value })
	if (value) {
		emit('needContent')
	}
})

watch(visibleSections, () => {
	// Re-emit need-content when rows is updated and isNearBottom is still true.
	// If the height of added rows is under `bottomBufferRatio`, `isNearBottom` will still be true so we need more content.
	if (isNearBottom.value) {
		emit('needContent')
	}
})

const currentSectionKey = computed<string>(() => sectionKeyAt(scrollPosition.value))

watch(currentSectionKey, (key) => {
	if (pendingScroll === null) {
		emit('currentSection', key)
	}
})

watch([() => props.sections, () => props.topInset], updateRowsOffset, { flush: 'post' })

/**
 * Key of the first section visible below the top inset.
 *
 * @param scrollTop - Scroll position of the scroll container
 */
function sectionKeyAt(scrollTop: number): string {
	return sectionAtOffset(props.sections, props.headerHeight, scrollTop - rowsOffset.value + props.topInset)
}

/**
 * Smoothly scroll the header of a section to the top of the viewport, also
 * when it is already the requested section. Does nothing for a section that
 * is not laid out.
 *
 * @param key - Key of the section
 */
function scrollToSection(key: string): void {
	const top = sectionTop(props.sections, props.headerHeight, key)
	if (top === null) {
		return
	}

	const target = Math.max(0, Math.min(rowsContainerOffset() + top - props.topInset, maxScrollTop()))
	emit('currentSection', key)
	if (Math.abs(currentScrollTop() - target) <= SCROLL_TOLERANCE) {
		endPendingScroll()
		return
	}

	pendingScroll = { key, top: target }
	logger.debug('[VirtualScrolling] Scrolling to', { top: target })
	scrollContainer.value.scrollTo({ top: target, behavior: 'smooth' })
	if (!supportsScrollEnd) {
		restartScrollEndFallback()
	}
}

/**
 * Stop reporting the section of a scroll started by `scrollToSection`.
 */
function endPendingScroll(): void {
	pendingScroll = null
	if (scrollEndFallbackTimeout !== null) {
		clearTimeout(scrollEndFallbackTimeout)
		scrollEndFallbackTimeout = null
	}
}

/**
 * Report the section at the top again once a scroll to a section ended short
 * of its target, like when the user took over.
 */
function onScrollEnd(): void {
	if (pendingScroll === null) {
		return
	}

	const reachedTarget = Math.abs(currentScrollTop() - pendingScroll.top) <= SCROLL_TOLERANCE
	endPendingScroll()
	if (!reachedTarget) {
		emit('currentSection', sectionKeyAt(currentScrollTop()))
	}
}

/**
 * Hand the reported section back to the scroll position as soon as the user
 * scrolls during a scroll to a section.
 */
function onUserScroll(): void {
	if (pendingScroll === null) {
		return
	}

	endPendingScroll()
	emit('currentSection', sectionKeyAt(currentScrollTop()))
}

function restartScrollEndFallback(): void {
	if (scrollEndFallbackTimeout !== null) {
		clearTimeout(scrollEndFallbackTimeout)
	}
	scrollEndFallbackTimeout = window.setTimeout(onScrollEnd, SCROLL_END_FALLBACK_DELAY)
}

function currentScrollTop(): number {
	return props.useWindow ? window.scrollY : (scrollContainer.value as HTMLElement).scrollTop
}

function maxScrollTop(): number {
	if (props.useWindow) {
		return document.documentElement.scrollHeight - window.innerHeight
	}
	const element = scrollContainer.value as HTMLElement
	return element.scrollHeight - element.clientHeight
}

/**
 * Section offsets are relative to the rows container, which is not
 * necessarily at the top of the scroll container - the timeline renders its
 * own header above the grid.
 */
function rowsContainerOffset(): number {
	if (rowsContainer.value === null) {
		return 0
	}

	const containerTop = props.useWindow ? 0 : (scrollContainer.value as HTMLElement).getBoundingClientRect().top
	return currentScrollTop() + rowsContainer.value.getBoundingClientRect().top - containerTop
}

function updateRowsOffset(): void {
	rowsOffset.value = rowsContainerOffset()
}

function updateScrollPosition() {
	if (pendingScroll !== null && !supportsScrollEnd) {
		restartScrollEndFallback()
	}

	onScrollHandle ??= requestAnimationFrame(() => {
		onScrollHandle = null
		updateRowsOffset()
		scrollPosition.value = currentScrollTop()
	})
}

/**
 * Move the focus between the items of the grid with the arrow keys. With
 * shift held, the items moved over are selected: a range starts at the item
 * the focus leaves, unless shift and an arrow key brought it there.
 *
 * @param event - A key pressed anywhere in the grid
 */
async function onKeydown(event: KeyboardEvent): Promise<void> {
	const id = (event.target as HTMLElement).getAttribute(GRID_ITEM_ATTRIBUTE)
	if (id === null || !isGridNavigationKey(event.key) || event.altKey || event.ctrlKey || event.metaKey) {
		return
	}

	event.preventDefault()
	const nextId = nextGridItemId(props.sections, id, event.key, isRTL())
	if (nextId === null) {
		return
	}

	if (event.shiftKey && shiftSelectedItemId !== id) {
		gridItems.get(id)?.select(false)
	}

	await focusItem(nextId)

	if (event.shiftKey) {
		gridItems.get(nextId)?.select(true)
		shiftSelectedItemId = nextId
	}
}

/**
 * Scroll the row of an item into view, clear of the content stuck to the top,
 * and focus the item once it is rendered.
 *
 * @param id - The id of the item in the layout
 */
async function focusItem(id: string): Promise<void> {
	const box = gridItemRowBox(props.sections, props.headerHeight, id)
	if (box === null) {
		return
	}

	const rowTop = rowsContainerOffset() + box.top
	const scrollTop = currentScrollTop()
	if (rowTop < scrollTop + props.topInset) {
		scrollContainer.value.scrollTo({ top: rowTop - props.topInset, behavior: 'instant' })
	} else if (rowTop + box.height > scrollTop + containerHeight.value) {
		scrollContainer.value.scrollTo({ top: rowTop + box.height - containerHeight.value, behavior: 'instant' })
	}

	// Renders the rows around the new position without waiting for the scroll event.
	updateRowsOffset()
	scrollPosition.value = currentScrollTop()
	await nextTick()

	rowsContainer.value
		?.querySelector<HTMLElement>(`[${GRID_ITEM_ATTRIBUTE}="${CSS.escape(id)}"]`)
		?.focus({ preventScroll: true })
}

function updateContainerSize() {
	containerHeight.value = window.innerHeight
}

onMounted(() => {
	resizeObserver = new ResizeObserver((entries) => {
		for (const entry of entries) {
			const cr = entry.contentRect
			if (entry.target === scrollContainer.value) {
				containerHeight.value = cr.height
			}
			if (entry.target.classList.contains('vs-rows-container')) {
				rowsContainerHeight.value = cr.height
			}
		}
		updateRowsOffset()
	})

	if (props.useWindow) {
		window.addEventListener('resize', updateContainerSize, { passive: true })
		containerHeight.value = window.innerHeight
	} else {
		resizeObserver.observe(scrollContainer.value as Element)
	}

	resizeObserver.observe(rowsContainer.value as Element)
	scrollContainer.value?.addEventListener('scroll', updateScrollPosition, { passive: true })
	scrollContainer.value?.addEventListener('scrollend', onScrollEnd, { passive: true })
	scrollContainer.value?.addEventListener('wheel', onUserScroll, { passive: true })
	scrollContainer.value?.addEventListener('touchstart', onUserScroll, { passive: true })
	updateRowsOffset()
})

onBeforeUnmount(() => {
	if (props.useWindow) {
		window.removeEventListener('resize', updateContainerSize)
	}

	if (onScrollHandle !== null) {
		cancelAnimationFrame(onScrollHandle)
		onScrollHandle = null
	}
	endPendingScroll()

	resizeObserver?.disconnect()
	scrollContainer.value?.removeEventListener('scroll', updateScrollPosition)
	scrollContainer.value?.removeEventListener('scrollend', onScrollEnd)
	scrollContainer.value?.removeEventListener('wheel', onUserScroll)
	scrollContainer.value?.removeEventListener('touchstart', onUserScroll)
})
</script>

<style scoped lang="scss">
.vs-container {
	overflow-y: scroll;
	height: 100%;
}

.vs-rows-container {
	box-sizing: border-box;
	will-change: scroll-position, padding;
	contain: layout paint style;
}
</style>
