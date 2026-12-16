<!--
  - SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<NcChip
		data-cy-photos-filters-option="tag"
		@close="emit('deselect')">
		<template v-if="previewUrl !== undefined" #icon>
			<img :src="previewUrl" class="tag__preview" alt="">
		</template>
		<template #default>
			{{ name }}
		</template>
	</NcChip>
</template>

<script lang="ts" setup>
import type { TagsValueType } from '../../services/PhotosFilters/tagsFilter.ts'

import { t } from '@nextcloud/l10n'
import { computed, ref } from 'vue'
import NcChip from '@nextcloud/vue/components/NcChip'
import { logger } from '../../services/logger.ts'
import { getTag, getTagName, getTagPreviewUrl, loadTags } from '../../services/PhotosFilters/tagsFilter.ts'

const props = defineProps<{
	value: TagsValueType
}>()

const emit = defineEmits(['deselect'])

const loading = ref(true)

const tag = computed(() => getTag(props.value))

const name = computed<string>(() => {
	if (tag.value !== undefined) {
		return getTagName(tag.value)
	}

	return loading.value ? '' : t('photos', 'Unknown tag')
})

const previewUrl = computed(() => tag.value === undefined ? undefined : getTagPreviewUrl(tag.value))

loadTags()
	.catch((error) => logger.error('Failed to fetch the tags', { error }))
	.finally(() => {
		loading.value = false
	})
</script>

<style lang="scss" scoped>
.tag__preview {
	width: 20px;
	height: 20px;
	border-radius: 100%;
}
</style>
