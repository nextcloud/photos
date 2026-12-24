<!--
  - SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<form class="date-range-editor" @submit.prevent="submit">
		<NcDateTimePickerNative
			v-model="start"
			type="date"
			:label="t('photos', 'From')"
			:max="end" />
		<NcDateTimePickerNative
			v-model="end"
			type="date"
			:label="t('photos', 'To')"
			:min="start" />
		<NcButton
			type="submit"
			variant="primary"
			wide
			:disabled="!isValid">
			{{ t('photos', 'Apply') }}
		</NcButton>
	</form>
</template>

<script lang="ts" setup>
import type { DateRangeValueType } from '../../services/PhotosFilters/dateRangeFilter.ts'

import { t } from '@nextcloud/l10n'
import { computed, ref } from 'vue'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcDateTimePickerNative from '@nextcloud/vue/components/NcDateTimePickerNative'

const emit = defineEmits<{
	(e: 'submit', value: DateRangeValueType): void
}>()

const start = ref<Date | null>(null)
const end = ref<Date | null>(null)

const isValid = computed(() => start.value !== null && end.value !== null && start.value <= end.value)

/**
 * Pass on the range, both ends being the start of their day.
 */
function submit(): void {
	if (start.value === null || end.value === null || !isValid.value) {
		return
	}

	emit('submit', { start: start.value.getTime(), end: end.value.getTime() })
}
</script>

<style lang="scss" scoped>
.date-range-editor {
	display: flex;
	flex-direction: column;
	gap: calc(var(--default-grid-baseline) * 2);
	padding: calc(var(--default-grid-baseline) * 2);
}
</style>
