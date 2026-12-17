<!--
  - SPDX-FileCopyrightText: 2022 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div class="public-album">
		<CollectionContent
			:collection="album ?? undefined"
			:collectionFileIds="albumFileIds"
			:allowSelection="false"
			:loading="loadingCollection || loadingCollectionFiles"
			:error="errorFetchingCollection || errorFetchingCollectionFiles">
			<!-- Header -->
			<template #header="{ startSlideshow }">
				<AlbumHero
					v-if="album !== null"
					:coverFileId="coverFileId"
					:blurhash="coverBlurhash"
					:publicToken="token"
					:title="albumOriginalName"
					:subtitle="formatAlbumSubtitle(album)"
					standalone>
					<template v-if="albumFileIds.length > 0" #actions>
						<NcButton
							:aria-label="t('photos', 'Start slideshow')"
							data-cy-header-action="slideshow"
							@click="startSlideshow">
							<template #icon>
								<Play :size="20" />
							</template>
							<template v-if="!isMobile" #default>
								{{ t('photos', 'Slideshow') }}
							</template>
						</NcButton>
					</template>
				</AlbumHero>

				<NcLoadingIcon
					v-if="(loadingCollection || loadingCollectionFiles) && albumFileIds.length === 0"
					class="public-album__loading"
					:size="44"
					:name="t('photos', 'Loading photos…')" />
			</template>

			<!-- No content -->
			<template #emptyContent>
				<NcEmptyContent

					:name="t('photos', 'No photos or videos in this album yet')"
					class="album__empty">
					<template #icon>
						<ImageOffOutline />
					</template>

				<!-- Public upload is not implemented yet
				<NcButton slot="action"
					type="primary"
					:aria-label="t('photos', 'Add photos to this album')"
					@click="showAddPhotosModal = true">
					<Plus slot="icon" />
					{{ t('photos', "Add") }}
				</NcButton>
				-->
				</NcEmptyContent>
			</template>
		</CollectionContent>

		<p v-if="album !== null" class="public-album__footer">
			{{ t('photos', 'Shared with {productName} Photos', { productName }) }}
		</p>
	</div>
</template>

<script setup lang="ts">
import type { PublicAlbum } from '../store/publicAlbums.ts'

import { getClient } from '@nextcloud/files/dav'
import { t } from '@nextcloud/l10n'
import { generateRemoteUrl, generateUrl } from '@nextcloud/router'
import { useIsMobile } from '@nextcloud/vue/composables/useIsMobile'
import { computed, onBeforeMount, ref, watch } from 'vue'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcEmptyContent from '@nextcloud/vue/components/NcEmptyContent'
import NcLoadingIcon from '@nextcloud/vue/components/NcLoadingIcon'
// import Plus from 'vue-material-design-icons/Plus.vue'
// import ImagePlus from 'vue-material-design-icons/ImagePlus.vue'
import ImageOffOutline from 'vue-material-design-icons/ImageOffOutline.vue'
import Play from 'vue-material-design-icons/Play.vue'
import AlbumHero from '../components/AlbumHero.vue'
import CollectionContent from '../components/Collection/CollectionContent.vue'
import { useAlbumCover } from '../composables/useAlbumCover.ts'
import { useFetchCollectionContent } from '../composables/useFetchCollectionContent.ts'
import { albumFilesExtraProps } from '../store/albums.ts'
import { publicAlbumsExtraProps, publicAlbumsPrefix, usePublicAlbumsStore } from '../store/publicAlbums.ts'
import { formatAlbumSubtitle } from '../utils/albumSubtitle.ts'
import { setPageTitle } from '../utils/pageTitle.ts'

const props = defineProps<{
	token: string
}>()

const isMobile = useIsMobile()
const publicAlbumsStore = usePublicAlbumsStore()
const {
	fetchCollection,
	fetchCollectionFiles,
	loadingCollection,
	loadingCollectionFiles,
	errorFetchingCollection,
	errorFetchingCollectionFiles,
} = useFetchCollectionContent()

const albumOriginalName = ref('')

// The instance can be branded, visitors are shown its own name.
const productName = window._theme?.name || 'Nextcloud'
const publicClient = getClient(generateRemoteUrl('dav'), {
	Authorization: `Basic ${btoa(`${props.token}:`)}`,
})

const albumName = computed(() => props.token)

const album = computed(() => publicAlbumsStore.getPublicAlbum(albumName.value))

const albumFileIds = computed(() => publicAlbumsStore.getPublicAlbumFiles(albumName.value))

const { coverFileId, coverBlurhash } = useAlbumCover(album, albumFileIds)

// The route names the page after the token of the link, which says nothing
// to the people it is shared with.
watch(albumOriginalName, (name) => setPageTitle(name))

async function fetchAlbumInfo() {
	const album = await fetchCollection(
		`${publicAlbumsPrefix}/${props.token}`,
		publicAlbumsExtraProps,
		publicClient,
	) as PublicAlbum

	if (album !== null) { // Could be null in case of 404.
		albumOriginalName.value = album.attributes['original-name']
	}
}

async function fetchAlbumContent() {
	const files = await fetchCollectionFiles(
		`${publicAlbumsPrefix}/${props.token}`,
		[...albumFilesExtraProps, ...publicAlbumsExtraProps],
		publicClient,
	)

	files.forEach((file) => {
		const decodedEtag = String(file.attributes.etag).replace(/(&quot;|")/g, '')

		file.update({
			// Use custom preview URL to avoid authentication prompt
			previewUrl: generateUrl(`/apps/photos/api/v1/publicPreview/${file.fileid}?etag=${decodedEtag}&x=4096&y=4096&token=${props.token}`),
			// Disable use of generic file previews for public albums - for older versions of the Viewer app
			hasPreview: false,
		})
	})
}

onBeforeMount(async () => {
	await fetchAlbumInfo()
	await fetchAlbumContent()
})
</script>

<style lang="scss" scoped>
.public-album {
	&__loading {
		margin-block: calc(var(--default-grid-baseline) * 16);
	}

	&__footer {
		padding: calc(var(--default-grid-baseline) * 8) calc(var(--default-grid-baseline) * 4);
		color: var(--color-text-maxcontrast);
		text-align: center;
	}
}
</style>
