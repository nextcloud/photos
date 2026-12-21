<!--
  - SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<template>
	<NcDialog
		:name="t('photos', 'Your {year} in numbers', { year: String(year) })"
		size="normal"
		@closing="emit('close')">
		<div class="year-stats">
			<NcEmptyContent
				v-if="error"
				:name="t('photos', 'Could not count your photos')"
				:description="t('photos', 'Please try again later.')" />

			<NcEmptyContent
				v-else-if="isEmpty"
				:name="t('photos', 'No photos or videos from {year} yet', { year: String(year) })" />

			<NcEmptyContent
				v-else-if="card === null"
				:name="t('photos', 'Counting your photos…')"
				:description="n('photos', '%n photo or video so far', '%n photos and videos so far', loadedCount)">
				<template #icon>
					<NcLoadingIcon />
				</template>
			</NcEmptyContent>

			<img
				v-else
				class="year-stats__card"
				:src="card.url"
				:alt="summary">
		</div>

		<template v-if="card !== null" #actions>
			<NcButton v-if="canShare" @click="share">
				<template #icon>
					<ShareVariant :size="20" />
				</template>
				{{ t('photos', 'Share') }}
			</NcButton>
			<NcButton variant="primary" @click="download">
				<template #icon>
					<Download :size="20" />
				</template>
				{{ t('photos', 'Download image') }}
			</NcButton>
		</template>
	</NcDialog>
</template>

<script lang="ts" setup>
import type { YearStats } from '../services/yearStats.ts'

import { showError } from '@nextcloud/dialogs'
import { getCanonicalLocale, n, t } from '@nextcloud/l10n'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcDialog from '@nextcloud/vue/components/NcDialog'
import NcEmptyContent from '@nextcloud/vue/components/NcEmptyContent'
import NcLoadingIcon from '@nextcloud/vue/components/NcLoadingIcon'
import Download from 'vue-material-design-icons/Download.vue'
import ShareVariant from 'vue-material-design-icons/ShareVariant.vue'
import { logger } from '../services/logger.ts'
import { computeYearStats, fetchYearFiles } from '../services/yearStats.ts'
import { formatDayAndMonth, formatMonth } from '../utils/dateUtils.ts'
import { renderYearStatsCard } from '../utils/yearStatsCard.ts'

const props = defineProps<{
	year: number
}>()

const emit = defineEmits<{
	(event: 'close'): void
}>()

const abortController = new AbortController()
const loadedCount = ref(0)
const error = ref(false)
const stats = ref<YearStats | null>(null)
const card = ref<{ file: File, url: string } | null>(null)

const isEmpty = computed(() => stats.value !== null && stats.value.photoCount + stats.value.videoCount === 0)

const canShare = computed(() => card.value !== null && navigator.canShare?.({ files: [card.value.file] }) === true)

/** Translations used outside of HTML, which must neither be escaped nor sanitized. */
const PLAIN_TEXT = { escape: false, sanitize: false }

// The card is an image, so its content is given as text to the assistive technologies.
const summary = computed<string>(() => {
	if (stats.value === null) {
		return ''
	}

	const { photoCount, videoCount, dayCount, placeCount, busiestMonth, busiestDay, topPlaces } = stats.value
	const lines = [
		n('photos', '%n photo', '%n photos', photoCount, undefined, PLAIN_TEXT),
		n('photos', '%n video', '%n videos', videoCount, undefined, PLAIN_TEXT),
		n('photos', '%n day with photos', '%n days with photos', dayCount, undefined, PLAIN_TEXT),
		n('photos', '%n place', '%n places', placeCount, undefined, PLAIN_TEXT),
	]

	if (busiestMonth !== null) {
		lines.push(t('photos', 'Busiest month: {month}', { month: formatMonth(busiestMonth.month) }, undefined, PLAIN_TEXT))
	}
	if (busiestDay !== null) {
		lines.push(t('photos', 'Busiest day: {day}', { day: formatDayAndMonth(busiestDay.date) }, undefined, PLAIN_TEXT))
	}
	if (topPlaces.length > 0) {
		const places = new Intl.ListFormat(getCanonicalLocale()).format(topPlaces.map(({ name }) => name))
		lines.push(t('photos', 'Top places: {places}', { places }, undefined, PLAIN_TEXT))
	}

	return lines.join('. ')
})

onMounted(async () => {
	try {
		const files = await fetchYearFiles(props.year, abortController.signal, (count) => {
			loadedCount.value = count
		})
		stats.value = computeYearStats(files, props.year)
		if (isEmpty.value) {
			return
		}

		const blob = await renderYearStatsCard(stats.value)
		if (abortController.signal.aborted) {
			return
		}

		const file = new File([blob], `photos-${props.year}-in-numbers.png`, { type: blob.type })
		card.value = { file, url: URL.createObjectURL(file) }
	} catch (exception) {
		if (abortController.signal.aborted) {
			return
		}

		logger.error('Could not build the year in numbers card', { error: exception })
		error.value = true
	}
})

onUnmounted(() => {
	abortController.abort()
	if (card.value !== null) {
		URL.revokeObjectURL(card.value.url)
	}
})

function download(): void {
	if (card.value === null) {
		return
	}

	const link = document.createElement('a')
	link.href = card.value.url
	link.download = card.value.file.name
	link.click()
}

async function share(): Promise<void> {
	if (card.value === null) {
		return
	}

	try {
		await navigator.share({
			files: [card.value.file],
			title: t('photos', 'Your {year} in numbers', { year: String(props.year) }, undefined, PLAIN_TEXT),
		})
	} catch (exception) {
		// Closing the share sheet rejects with an `AbortError`.
		if (!(exception instanceof DOMException && exception.name === 'AbortError')) {
			logger.error('Could not share the year in numbers card', { error: exception })
			showError(t('photos', 'Could not share the image'))
		}
	}
}
</script>

<style lang="scss" scoped>
.year-stats {
	display: flex;
	justify-content: center;
	min-height: 320px;

	&__card {
		display: block;
		width: 100%;
		max-width: 480px;
		height: auto;
		border-radius: var(--border-radius-large);
	}
}
</style>
