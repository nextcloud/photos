<!--
  - SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<template>
	<!--
		Next to a navigation header announcing the album name and its location,
		the hero is only there to be looked at. A standalone hero is the heading
		of the page instead, and is shown for an album without a cover as well.
	-->
	<header
		v-if="hasCover || standalone"
		ref="hero"
		class="album-hero"
		:class="{ 'album-hero--plain': !hasCover }"
		:aria-hidden="standalone ? undefined : 'true'">
		<!--
			The cover is a layer of its own so that the parallax moves the photo
			and the blurhash standing in for it while it loads together.
		-->
		<div v-if="hasCover" class="album-hero__cover" :style="coverStyle">
			<NcBlurHash
				v-if="blurhash !== undefined"
				class="album-hero__layer"
				:hash="blurhash" />

			<img
				v-if="!coverFailed"
				:key="coverUrl"
				class="album-hero__layer album-hero__photo"
				:class="{ 'album-hero__photo--visible': coverLoaded }"
				:src="coverUrl"
				alt=""
				decoding="async"
				fetchpriority="high"
				@load="coverLoaded = true"
				@error="coverFailed = true">
		</div>
		<div v-if="hasCover" class="album-hero__scrim" />
		<div class="album-hero__content">
			<div class="album-hero__text">
				<component :is="standalone ? 'h1' : 'div'" class="album-hero__title">
					{{ title }}
				</component>
				<div v-if="subtitle !== ''" class="album-hero__subtitle">
					{{ subtitle }}
				</div>
			</div>
			<!-- A hero hidden from assistive technologies cannot hold controls. -->
			<div v-if="standalone && $slots.actions" class="album-hero__actions">
				<slot name="actions" />
			</div>
		</div>
	</header>
</template>

<script lang="ts" setup>
import { generateUrl } from '@nextcloud/router'
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import NcBlurHash from '@nextcloud/vue/components/NcBlurHash'

/** Whether some of the hero is on screen, false when the album has none. */
const inView = defineModel<boolean>('inView', { default: false })

const props = withDefaults(defineProps<{
	/** File id of the cover photo, `-1` when the album has no photo yet. */
	coverFileId?: number
	/** Blurhash of the cover photo, shown until its preview is loaded. */
	blurhash?: string
	/** Token of the public link the album is shown through, for visitors without a session. */
	publicToken?: string
	/** Name of the album. */
	title: string
	/** Line shown below the title, hidden when empty. */
	subtitle?: string
	/** Whether the hero is the heading of the page rather than a decoration. */
	standalone?: boolean
}>(), {
	coverFileId: -1,
	blurhash: undefined,
	publicToken: undefined,
	subtitle: '',
	standalone: false,
})

defineSlots<{
	/** Controls shown next to the title, only in a standalone hero. */
	actions?: () => unknown
}>()

/** Longest distance the cover is moved by the parallax, in pixels. */
const MAX_PARALLAX_OFFSET = 60

/** Share of the scrolled distance the cover is moved by. */
const PARALLAX_RATIO = 0.35

const COVER_PREVIEW_SIZE = 1024

const hasCover = computed<boolean>(() => props.coverFileId > 0)

const coverUrl = computed<string>(() => {
	const size = `x=${COVER_PREVIEW_SIZE}&y=${COVER_PREVIEW_SIZE}`

	if (props.publicToken !== undefined) {
		return generateUrl(`/apps/photos/api/v1/publicPreview/${props.coverFileId}?${size}&token=${encodeURIComponent(props.publicToken)}`)
	}

	return generateUrl(`/apps/photos/api/v1/preview/${props.coverFileId}?${size}`)
})

const coverLoaded = ref(false)

// Previews are generated on demand and can fail - for a file no provider
// handles, or one that cannot be read - which leaves the blurhash, or the plain
// background of the hero, as what the album is shown with.
const coverFailed = ref(false)

watch(coverUrl, () => {
	coverLoaded.value = false
	coverFailed.value = false
})

const parallaxOffset = ref(0)

// The cover is taller than the hero and sits on its bottom edge, so that moving
// it down never uncovers the top of the hero.
const coverStyle = computed(() => ({
	height: `calc(100% + ${MAX_PARALLAX_OFFSET}px)`,
	transform: `translateY(${parallaxOffset.value}px)`,
}))

// The album page scrolls inside the app content, the window itself never moves.
const scroller = document.getElementById('app-content-vue') ?? window

// The cover stays in place for people who asked for less motion.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

onMounted(() => {
	if (reducedMotion) {
		return
	}

	scroller.addEventListener('scroll', onScroll, { passive: true })
	onScroll()
})

onBeforeUnmount(() => scroller.removeEventListener('scroll', onScroll))

const hero = useTemplateRef<HTMLElement>('hero')

const inViewObserver = new IntersectionObserver(([entry]) => {
	inView.value = entry.isIntersecting
}, { root: scroller instanceof Window ? null : scroller })

watch(hero, (element) => {
	inViewObserver.disconnect()
	if (element) {
		inViewObserver.observe(element)
	} else {
		inView.value = false
	}
})

onBeforeUnmount(() => {
	inViewObserver.disconnect()
	inView.value = false
})

/**
 * Move the cover slower than the rest of the page, up to the extra height it
 * was given.
 */
function onScroll(): void {
	const scrollTop = scroller instanceof Window ? scroller.scrollY : scroller.scrollTop
	parallaxOffset.value = Math.min(MAX_PARALLAX_OFFSET, scrollTop * PARALLAX_RATIO)
}
</script>

<style lang="scss" scoped>
// The hero grows past its minimum height rather than cutting off a title,
// subtitle and actions that need more room, as they do on narrow screens.
.album-hero {
	position: relative;
	display: flex;
	align-items: flex-end;
	min-height: 280px;
	margin-block-end: calc(var(--default-grid-baseline) * 4);
	overflow: hidden;
	border-end-start-radius: var(--border-radius-large);
	border-end-end-radius: var(--border-radius-large);
	background-color: var(--color-primary-element-light);
	color: #fff;

	// Without a cover there is nothing to read the text against, so the hero
	// shrinks to a plain heading in the colors of the page.
	&--plain {
		min-height: auto;
		padding-block-start: calc(var(--default-grid-baseline) * 8);
		background-color: transparent;
		color: var(--color-main-text);
	}

	&__cover {
		position: absolute;
		inset-block-end: 0;
		inset-inline: 0;
	}

	&__layer {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	&__photo {
		opacity: 0;
		transition: opacity var(--animation-slow) ease-out;

		&--visible {
			opacity: 1;
		}
	}

	&__scrim {
		position: absolute;
		inset: 0;
		background-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0.15) 40%, rgba(0, 0, 0, 0.65));
	}

	&__content {
		// Positioned to be painted above the cover and the scrim.
		position: relative;
		display: flex;
		flex-wrap: wrap;
		flex-grow: 1;
		align-items: flex-end;
		justify-content: space-between;
		gap: calc(var(--default-grid-baseline) * 4);
		padding: calc(var(--default-grid-baseline) * 6) calc(var(--default-grid-baseline) * 8);
		text-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
	}

	&--plain &__content {
		padding-block: 0 calc(var(--default-grid-baseline) * 2);
		text-shadow: none;
	}

	&__text {
		min-width: 0;
	}

	&__title {
		display: -webkit-box;
		margin: 0;
		overflow: hidden;
		font-size: 2rem;
		font-weight: bold;
		line-height: 1.1;
		overflow-wrap: anywhere;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 3;
		line-clamp: 3;
	}

	&__subtitle {
		margin-block-start: 6px;
		opacity: 0.9;
	}

	&__actions {
		display: flex;
		gap: var(--default-grid-baseline);
		text-shadow: none;
	}

	@media only screen and (max-width: 512px) {
		min-height: 220px;

		&--plain {
			min-height: auto;
		}

		// The text reaches up to the top of the hero on narrow screens, where
		// the default scrim is too light to read it against.
		&__scrim {
			background-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.45) 40%, rgba(0, 0, 0, 0.7));
		}

		&__content {
			padding: calc(var(--default-grid-baseline) * 4);
		}

		&--plain &__content {
			padding-block: 0 calc(var(--default-grid-baseline) * 2);
		}

		&__title {
			font-size: 1.6rem;
		}
	}
}
</style>
