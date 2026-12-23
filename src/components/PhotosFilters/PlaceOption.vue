<!--
  - SPDX-FileCopyrightText: 2025 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<NcChip
		data-cy-photos-filters-option="place"
		@close="emit('deselect')">
		<template v-if="value !== undefined" #icon>
			<img :src="placeImageSource" class="place__preview">
		</template>
		<template #default>
			{{ placeLabel }}
		</template>
	</NcChip>
</template>

<script lang="ts" setup>
import type { PlacesValueType } from '../../services/PhotosFilters/placesFilter.ts'

import { generateUrl } from '@nextcloud/router'
import { computed } from 'vue'
import NcChip from '@nextcloud/vue/components/NcChip'
import { useFetchCollections } from '../../composables/useFetchCollections.ts'
import { placesExtraProps, placesPrefix, usePlacesStore } from '../../store/places.ts'
import { formatPlaceName, getPlaceDisplayName } from '../../utils/placeCountry.ts'

const props = defineProps<{
	/** GeoNames id of the selected place. */
	value: PlacesValueType
}>()

const emit = defineEmits(['deselect'])

const placesStore = usePlacesStore()
const { fetchCollections } = useFetchCollections()

const place = computed(() => placesStore.getPlace(props.value))

const placeLabel = computed(() => {
	if (place.value === null) {
		return props.value
	}
	return formatPlaceName(getPlaceDisplayName(place.value), place.value.attributes['place-country'])
})

const placeImageSource = computed<string>(() => {
	if (place.value === null) {
		return ''
	}

	return generateUrl(`/apps/photos/api/v1/preview/${place.value.attributes['last-photo']}?x=${64}&y=${64}`)
})

if (Object.values(placesStore.places).length === 0) {
	fetchCollections(placesPrefix, placesExtraProps)
}

</script>

<style lang="scss" scoped>
.place__preview {
	width: 20px;
	height: 20px;
	border-radius: 100%;
}
</style>
