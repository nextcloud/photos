<!--
 - SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
 - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<template>
	<div :class="{ 'photos-navigation--root': isRoot, 'photos-navigation--mobile': isMobile }" class="photos-navigation" role="toolbar">
		<!-- Back navigation button -->
		<NcButton
			v-if="!isRoot"
			class="photos-navigation__back"
			:aria-label="t('photos', 'Go back')"
			variant="tertiary"
			@click="folderUp">
			<template #icon>
				<ArrowLeft :size="20" />
			</template>
		</NcButton>

		<!-- Main Navigation title -->
		<div class="photos-navigation__title" :class="{ 'hidden-visually': titleHidden }">
			<h1 class="photos-navigation__title__main" @click="refresh">
				{{ name }}
			</h1>
			<div class="photos-navigation__title__sub" />
			<slot name="subtitle" />
		</div>

		<!-- Main slot -->
		<div class="photos-navigation__content">
			<div v-if="$slots.default" class="photos-navigation__content__left">
				<slot />
			</div>

			<NcLoadingIcon v-show="loading" class="photos-navigation__loader" />

			<div class="photos-navigation__content__right">
				<slot name="right" />
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { t } from '@nextcloud/l10n'
import { useIsMobile } from '@nextcloud/vue/composables/useIsMobile'
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcLoadingIcon from '@nextcloud/vue/components/NcLoadingIcon'
import ArrowLeft from 'vue-material-design-icons/ArrowLeft.vue'

defineOptions({
	inheritAttrs: false,
})

const props = withDefaults(defineProps<{
	loading?: boolean
	path?: string
	title: string
	rootTitle?: string
	/** Keep the title and its subtitle for screen readers only, for a page that already shows them. */
	titleHidden?: boolean
}>(), {
	loading: false,
	path: '/',
	rootTitle: t('photos', 'Photos'),
})

const emit = defineEmits<{
	refresh: []
}>()

const route = useRoute()
const router = useRouter()
const isMobile = useIsMobile()

const isRoot = computed(() => props.path === '/')

const name = computed(() => {
	if (isRoot.value) {
		return props.rootTitle
	}
	return props.title
})

function folderUp() {
	router.push(route.path.split('/').slice(0, -1).join('/'))
}

function refresh() {
	emit('refresh')
}
</script>

<style lang="scss" scoped>
.photos-navigation {
	position: sticky;
	z-index: 20;
	top: 0;
	display: flex;
	gap: calc(2 * var(--app-navigation-padding));
	align-items: center;
	justify-content: flex-start;
	width: 100%;
	// Ensure to not overlap with app navigation toggle
	padding-inline: calc(var(--default-clickable-area) + 2 * var(--app-navigation-padding)) var(--app-navigation-padding);
	// Align with app navigation toggle
	padding-block: var(--app-navigation-padding);
	background: var(--color-main-background);

	&--mobile {
		// The larger buttons need the room on a phone.
		gap: var(--app-navigation-padding);
	}

	// Touch targets of at least 44px for the buttons of the header.
	&--mobile &__back,
	&--mobile &__content {
		--default-clickable-area: 44px;
	}

	&__title {
		// Gives way before the actions next to it do.
		flex: 0 1000 auto;
		min-width: 5em;
		max-width: 45%;
		display: flex;
		flex-direction: column;

		&__main {
			cursor: pointer;
			font-weight: 700;
			font-size: calc(var(--default-clickable-area) / 1.5);
			line-height: var(--default-clickable-area);
		}

		&__main, &__sub {
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;
		}
	}

	&__loader {
		margin-inline-start: 32px;
	}

	&__content {
		display: flex;
		flex: 1 1 auto;
		min-width: 0;
		// We need to wrap on small devices for accessibility
		flex-wrap: wrap;
		gap: 16px;

		&__left {
			display: flex;
			flex-grow: 1;
			align-items: center;
			gap: 16px;
			flex-wrap: wrap;
		}

		&__right {
			display: flex;
			flex-grow: 1;
			align-items: center;
			justify-content: flex-end;
			flex-wrap: wrap;
		}
	}

	@media (max-width: 512px) {
		gap: var(--app-navigation-padding);

		&__title__main {
			font-size: 20px;
		}

		&__content,
		&__content__left {
			gap: var(--default-grid-baseline);
		}
	}
}
</style>
