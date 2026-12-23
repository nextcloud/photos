<!--
  - SPDX-FileCopyrightText: 2022 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<!-- Errors handlers-->
	<NcEmptyContent
		v-if="(face === undefined || (otherFaceName !== undefined && otherFace === undefined)) && !loadingFiles && !loadingFaces"
		class="empty-content-with-illustration">
		<template #icon>
			<AccountBoxMultipleOutline />
		</template>
		{{ t('photos', 'This person could not be found') }}
	</NcEmptyContent>
	<NcEmptyContent v-else-if="errorFetchingFiles || errorFetchingFaces">
		<template #icon>
			<AlertCircleOutline />
		</template>
		{{ t('photos', 'An error occurred') }}
	</NcEmptyContent>

	<div v-else class="face">
		<div class="face__header">
			<div class="face__header__left">
				<NcActions>
					<NcActionButton @click="goBack">
						<template #icon>
							<ArrowLeft />
						</template>{{ t('photos', 'Back') }}
					</NcActionButton>
				</NcActions>
				<div class="face__header__title">
					<h2 v-if="otherFaceName !== undefined" class="face-name">
						{{ t('photos', '{first} and {second}', { first: faceName, second: otherFaceName }) }}
					</h2>
					<h2
						v-else-if="face !== undefined"
						class="face-name"
						:class="{ 'hidden-visually': face.basename.match(/^[0-9]+$/) }">
						{{ face.basename }}
					</h2>
					<NcButton
						v-if="linkedContact !== null && linkedContact.url !== null"
						class="face__header__contact"
						variant="tertiary"
						size="small"
						:href="linkedContact.url"
						:aria-label="t('photos', 'Open contact {name}', { name: linkedContact.displayName })"
						:title="t('photos', 'Open contact {name}', { name: linkedContact.displayName })">
						<template #icon>
							<CardAccountDetailsOutline :size="20" />
						</template>
						{{ linkedContact.displayName }}
					</NcButton>
					<span v-else-if="linkedContact !== null" class="face__header__contact">
						<CardAccountDetailsOutline :size="20" />
						{{ linkedContact.displayName }}
					</span>
				</div>

				<NcLoadingIcon v-if="loadingCount > 0 || loadingFaces" />
			</div>
			<div v-if="face !== undefined" class="face__header__actions">
				<NcActions v-if="otherFaceName === undefined">
					<NcActionButton
						:closeAfterClick="true"
						:aria-label="t('photos', 'Rename person')"
						@click="showRenameModal = true">
						<template #icon>
							<PencilOutline />
						</template>
						{{ t('photos', 'Rename person') }}
					</NcActionButton>
				</NcActions>
				<NcActions :forceMenu="true">
					<template v-if="contactLinkingAvailable">
						<NcActionButton
							:closeAfterClick="true"
							@click="showContactLinkModal = true">
							<template #icon>
								<LinkVariant />
							</template>
							{{ linkedContact !== null ? t('photos', 'Link to a different contact') : t('photos', 'Link to contact') }}
						</NcActionButton>
						<NcActionLink
							v-if="linkedContact !== null && linkedContact.url !== null"
							:href="linkedContact.url"
							:closeAfterClick="true">
							<template #icon>
								<OpenInNew />
							</template>
							{{ t('photos', 'Open contact') }}
						</NcActionLink>
						<NcActionButton
							v-if="linkedContact !== null"
							:closeAfterClick="true"
							@click="handleUnlinkContact">
							<template #icon>
								<LinkVariantOff />
							</template>
							{{ t('photos', 'Unlink contact') }}
						</NcActionButton>
						<NcActionSeparator />
					</template>
					<NcActionButton
						v-if="otherFaceName === undefined && Object.keys(faces).length > 1"
						:closeAfterClick="true"
						@click="showTogetherModal = true">
						<template #icon>
							<AccountMultipleOutline />
						</template>
						{{ t('photos', 'Together with…') }}
					</NcActionButton>
					<NcActionButton
						v-if="otherFaceName === undefined && Object.keys(faces).length > 1"
						:closeAfterClick="true"
						:aria-label="t('photos', 'Merge with different person')"
						@click="showMergeModal = true">
						<template #icon>
							<Merge />
						</template>
						{{ t('photos', 'Merge with different person') }}
					</NcActionButton>
					<template v-if="selectedFileIds.length">
						<NcActionButton
							:closeAfterClick="true"
							@click="selectAll">
							<template #icon>
								<SelectAll />
							</template>
							{{ t('photos', 'Select all') }}
						</NcActionButton>
						<NcActionButton
							:closeAfterClick="true"
							:aria-label="t('photos', 'Download selected files')"
							@click="downloadSelection">
							<template #icon>
								<Download />
							</template>
							{{ t('photos', 'Download selected photos') }}
						</NcActionButton>
						<NcActionButton
							v-if="shouldFavoriteSelection"
							:closeAfterClick="true"
							:aria-label="t('photos', 'Mark selection as favorite')"
							@click="favoriteSelection">
							<template #icon>
								<StarOutline />
							</template>
							{{ t('photos', 'Favorite') }}
						</NcActionButton>
						<NcActionButton
							v-else
							:closeAfterClick="true"
							:aria-label="t('photos', 'Remove selection from favorites')"
							@click="unFavoriteSelection">
							<template #icon>
								<Star />
							</template>
							{{ t('photos', 'Remove from favorites') }}
						</NcActionButton>
						<NcActionButton
							v-if="otherFaceName === undefined"
							:closeAfterClick="true"
							@click="showMoveModal = true">
							<template #icon>
								<AccountSwitchOutline />
							</template>
							{{ n('photos', 'Move photo to a different person', 'Move photos to a different person', selectedFileIds.length) }}
						</NcActionButton>
						<NcActionButton
							v-if="otherFaceName === undefined"
							:closeAfterClick="true"
							@click="handleRemoveFilesFromFace(selectedFileIds)">
							<template #icon>
								<Close />
							</template>
							{{ n('photos', 'Remove photo from person', 'Remove photos from person', selectedFileIds.length) }}
						</NcActionButton>
					</template>
					<NcActionButton
						v-if="otherFaceName === undefined"
						:closeAfterClick="true"
						@click="handleDeleteFace">
						<template #icon>
							<Close />
						</template>
						{{ t('photos', 'Remove person') }}
					</NcActionButton>
				</NcActions>
			</div>
		</div>

		<FilesListViewer
			v-if="face !== undefined"
			class="face__photos"
			:containerElement="appContent"
			:fileIds="faceFileIds"
			:emptyMessage="otherFaceName !== undefined ? t('photos', 'No photos of {first} and {second} together', { first: faceName, second: otherFaceName }) : ''"
			:loading="loadingFiles || loadingFaces"
			:selectable="true"
			:selectionActive="selectedFileIds.length > 0"
			@selectRectangle="onFileSelectRectangle"
			@selectAll="selectAll">
			<template #default="{ file }">
				<FileComponent
					:file="files[file.id]"
					:allowSelection="true"
					:selected="selection[file.id] === true"
					@click="openViewer"
					@selectToggled="onFileSelectToggle"
					@deleted="onPhotoDeleted" />
			</template>
		</FilesListViewer>

		<NcDialog
			v-if="showRenameModal"
			:name="t('photos', 'Rename person')"
			closeOnClickOutside
			size="small"
			@closing="showRenameModal = false">
			<div class="rename-form">
				<input
					ref="nameInput"
					v-focus
					:value="faceName"
					type="text"
					name="name"
					required
					:placeholder="t('photos', 'Name of this person')"
					@keydown.enter="handleRenameFace(nameInput!.value)">
			</div>
			<template #actions>
				<NcButton
					:aria-label="t('photos', 'Save.')"
					variant="primary"
					:disabled="nameInput !== null && nameInput.value.trim() === ''"
					@click="handleRenameFace(nameInput!.value)">
					<template #icon>
						<NcLoadingIcon v-if="loadingCount" />
						<SendOutline v-else />
					</template>
					{{ t('photos', 'Save') }}
				</NcButton>
			</template>
		</NcDialog>

		<NcDialog
			v-if="showMergeModal"
			:name="t('photos', 'Merge person')"
			closeOnClickOutside
			size="normal"
			@closing="showMergeModal = false">
			<FaceMergeForm :firstFace="faceName" @select="handleMerge($event)" />
		</NcDialog>

		<FaceContactLinkDialog
			v-if="showContactLinkModal"
			:faceName="faceName"
			:linking="linkingContact"
			@select="handleLinkContact"
			@close="closeContactLinkModal" />

		<NcDialog
			v-if="showTogetherModal"
			:name="t('photos', 'Show photos together with')"
			closeOnClickOutside
			size="normal"
			@closing="showTogetherModal = false">
			<FaceMergeForm :firstFace="faceName" @select="showTogether($event)" />
		</NcDialog>

		<NcDialog
			v-if="showMoveModal"
			:name="t('photos', 'Move to different person')"
			closeOnClickOutside
			size="normal"
			@closing="showMoveModal = false">
			<FaceMergeForm :firstFace="faceName" @select="handleMove($event, selectedFileIds)" />
		</NcDialog>
	</div>
</template>

<script setup lang="ts">
import type { Collection } from '../services/collectionFetcher.ts'
import type { ContactSearchResult, RecognizeContact } from '../services/recognizeContacts.ts'
import type { PhotoTarget } from '../utils/fileUtils.ts'

import { showError, showSuccess } from '@nextcloud/dialogs'
import { translatePlural as n, translate as t } from '@nextcloud/l10n'
import { getViewer } from '@nextcloud/viewer'
import { computed, nextTick, onMounted, ref, useTemplateRef, watch } from 'vue'
import { useRouter } from 'vue-router'
import NcActionButton from '@nextcloud/vue/components/NcActionButton'
import NcActionLink from '@nextcloud/vue/components/NcActionLink'
import NcActions from '@nextcloud/vue/components/NcActions'
import NcActionSeparator from '@nextcloud/vue/components/NcActionSeparator'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcDialog from '@nextcloud/vue/components/NcDialog'
import NcEmptyContent from '@nextcloud/vue/components/NcEmptyContent'
import NcLoadingIcon from '@nextcloud/vue/components/NcLoadingIcon'
import AccountBoxMultipleOutline from 'vue-material-design-icons/AccountBoxMultipleOutline.vue'
import AccountMultipleOutline from 'vue-material-design-icons/AccountMultipleOutline.vue'
import AccountSwitchOutline from 'vue-material-design-icons/AccountSwitchOutline.vue'
import AlertCircleOutline from 'vue-material-design-icons/AlertCircleOutline.vue'
import ArrowLeft from 'vue-material-design-icons/ArrowLeft.vue'
import CardAccountDetailsOutline from 'vue-material-design-icons/CardAccountDetailsOutline.vue'
import Close from 'vue-material-design-icons/Close.vue'
import LinkVariant from 'vue-material-design-icons/LinkVariant.vue'
import LinkVariantOff from 'vue-material-design-icons/LinkVariantOff.vue'
import Merge from 'vue-material-design-icons/Merge.vue'
import OpenInNew from 'vue-material-design-icons/OpenInNew.vue'
import PencilOutline from 'vue-material-design-icons/PencilOutline.vue'
import SelectAll from 'vue-material-design-icons/SelectAll.vue'
import SendOutline from 'vue-material-design-icons/SendOutline.vue'
import Star from 'vue-material-design-icons/Star.vue'
import StarOutline from 'vue-material-design-icons/StarOutline.vue'
import Download from 'vue-material-design-icons/TrayArrowDown.vue'
import FaceContactLinkDialog from '../components/Faces/FaceContactLinkDialog.vue'
import FaceMergeForm from '../components/Faces/FaceMergeForm.vue'
import FileComponent from '../components/FileComponent.vue'
import FilesListViewer from '../components/FilesListViewer.vue'
import { useFetchFaces } from '../composables/useFetchFaces.ts'
import { useFilesSelection } from '../composables/useFilesSelection.ts'
import { downloadFiles } from '../services/downloadFiles.ts'
import { logger } from '../services/logger.ts'
import {
	getFaceClusterId,
	isContactLinkingAvailable,
	linkFaceToContact,
	parseFaceContact,
	unlinkFace,
} from '../services/recognizeContacts.ts'
import { useFacesStore } from '../store/faces.ts'
import { useFilesStore } from '../store/files.ts'

const props = withDefaults(defineProps<{
	faceName?: string
	// Second face that must be on the photos too
	otherFaceName?: string
}>(), {
	faceName: '/',
	otherFaceName: undefined,
})

const router = useRouter()
const facesStore = useFacesStore()
const filesStore = useFilesStore()
const { fetchFaceContent, loadingFaces, loadingFiles, errorFetchingFaces, errorFetchingFiles } = useFetchFaces()

const nameInput = useTemplateRef<HTMLInputElement>('nameInput')

const showMoveModal = ref(false)
const showTogetherModal = ref(false)
const showMergeModal = ref(false)
const showRenameModal = ref(false)
const showContactLinkModal = ref(false)
const linkingContact = ref(false)
const loadingCount = ref(0)
const contactLinkingAvailable = isContactLinkingAvailable()
const appContent = document.getElementById('app-content-vue')

const files = computed(() => filesStore.files)
const faces = computed(() => facesStore.faces)
const facesFiles = computed(() => facesStore.facesFiles)
const face = computed<Collection | undefined>(() => faces.value[props.faceName])
const otherFace = computed<Collection | undefined>(() => props.otherFaceName === undefined ? undefined : faces.value[props.otherFaceName])
const faceFileIds = computed<string[]>(() => props.otherFaceName === undefined
	? facesFiles.value[props.faceName] || []
	: facesStore.getFileIdsTogether(props.faceName, props.otherFaceName))

const { selection, selectedFileIds, onFileSelectToggle, onFileSelectRectangle, selectAll, onUncheckFiles, resetSelection } = useFilesSelection(() => faceFileIds.value.filter((fileId) => files.value[fileId] !== undefined))

const linkedContact = computed<RecognizeContact | null>(() => (face.value !== undefined ? parseFaceContact(face.value).contact : null))

// Favorite all selection if at least one file is not on the favorites.
const shouldFavoriteSelection = computed<boolean>(() => selectedFileIds.value.some((fileId) => filesStore.files[fileId].attributes.favorite === 0))

watch(face, () => {
	if (face.value) {
		fetchContent()
	}
})

watch(() => props.otherFaceName, () => {
	resetSelection()
	fetchContent()
})

/**
 * Fetch the photos of the face, and of the second face when both are shown together.
 * The fetches run one after the other because useFetchFaces skips a fetch while another one runs.
 */
async function fetchContent(): Promise<void> {
	await fetchFaceContent(props.faceName)
	if (props.otherFaceName !== undefined) {
		await fetchFaceContent(props.otherFaceName)
	}
}

function goBack(): void {
	if (props.otherFaceName === undefined) {
		router.push('/faces/')
	} else {
		router.push({ name: 'facecontent', params: { faceName: props.faceName } })
	}
}

function showTogether(otherFaceName: string): void {
	showTogetherModal.value = false
	router.push({ name: 'facetogether', params: { faceName: props.faceName, otherFaceName } })
}

function vFocus(el: HTMLElement): void {
	nextTick(() => el.focus())
}

// The photo is already gone from the store, it only has to leave the
// face it was recognized on.
function onPhotoDeleted(photo: PhotoTarget): void {
	onUncheckFiles([photo.fileid.toString()])
	facesStore.removeFileIdsFromFace(props.faceName, [photo.fileid.toString()])
	if (props.otherFaceName !== undefined) {
		facesStore.removeFileIdsFromFace(props.otherFaceName, [photo.fileid.toString()])
	}
}

function openViewer(fileId: number): void {
	getViewer().open(faceFileIds.value.map((fileId) => files.value[fileId]), files.value[fileId], { enableSidebar: false })
}

async function handleRemoveFilesFromFace(fileIds: string[]): Promise<void> {
	try {
		loadingCount.value++
		await facesStore.removeFilesFromFace(props.faceName, fileIds)
		resetSelection()
	} catch (error) {
		logger.error('Failed to remove files from face', { error })
	} finally {
		loadingCount.value--
	}
}

async function handleDeleteFace(): Promise<void> {
	try {
		loadingCount.value++
		await facesStore.deleteFace(props.faceName)
		router.push('/faces')
	} catch (error) {
		logger.error('Failed to delete face', { error })
	} finally {
		loadingCount.value--
	}
}

async function handleRenameFace(faceName: string): Promise<void> {
	try {
		loadingCount.value++
		showRenameModal.value = false
		const oldName = props.faceName
		await facesStore.renameFace(oldName, faceName)
		router.push({ name: 'facecontent', params: { faceName } })
	} catch (error) {
		logger.error('Failed to rename face', { error })
	} finally {
		loadingCount.value--
	}
}

async function handleMerge(faceName: string): Promise<void> {
	try {
		loadingCount.value++
		await facesStore.moveFilesToFace(faceName, facesFiles.value[props.faceName], props.faceName)
		await facesStore.deleteFace(props.faceName)
		showMergeModal.value = false
		router.push({ name: 'facecontent', params: { faceName } })
	} catch (error) {
		logger.error('Failed to merge faces', { error })
	} finally {
		loadingCount.value--
	}
}

async function handleMove(faceName: string, fileIds: string[]): Promise<void> {
	try {
		loadingCount.value++
		await facesStore.moveFilesToFace(faceName, fileIds, props.faceName)
		showMoveModal.value = false
	} catch (error) {
		logger.error('Failed to move selection', { error })
	} finally {
		loadingCount.value--
	}
}

function closeContactLinkModal(): void {
	showContactLinkModal.value = false
}

async function handleLinkContact(contact: ContactSearchResult): Promise<void> {
	const clusterId = face.value !== undefined ? getFaceClusterId(face.value) : null
	if (clusterId === null || linkingContact.value) {
		return
	}

	try {
		linkingContact.value = true
		loadingCount.value++
		const updated = await linkFaceToContact(clusterId, contact)
		facesStore.setFaceContact(props.faceName, { linkSource: updated.linkSource, contact: updated.contact })
		showContactLinkModal.value = false
		showSuccess(t('photos', '{faceName} is now linked to the contact {contactName}', { faceName: updated.name, contactName: contact.displayName }))

		// An unnamed person takes the name of the contact, which changes its address
		if (updated.name !== props.faceName) {
			facesStore.relabelFace(props.faceName, updated.name)
			router.push({ name: 'facecontent', params: { faceName: updated.name } })
		}
	} catch (error) {
		logger.error('Failed to link face to contact', { error })
		showError(t('photos', 'Failed to link the person to the contact'))
	} finally {
		linkingContact.value = false
		loadingCount.value--
	}
}

async function handleUnlinkContact(): Promise<void> {
	const clusterId = face.value !== undefined ? getFaceClusterId(face.value) : null
	if (clusterId === null) {
		return
	}

	try {
		loadingCount.value++
		const updated = await unlinkFace(clusterId)
		facesStore.setFaceContact(props.faceName, { linkSource: updated.linkSource, contact: updated.contact })
	} catch (error) {
		logger.error('Failed to unlink face from contact', { error })
		showError(t('photos', 'Failed to unlink the person from the contact'))
	} finally {
		loadingCount.value--
	}
}

async function favoriteSelection(): Promise<void> {
	try {
		loadingCount.value++
		await filesStore.toggleFavoriteForFiles(selectedFileIds.value, 1)
	} catch (error) {
		logger.error('Failed to favorite selection', { error })
	} finally {
		loadingCount.value--
	}
}

async function unFavoriteSelection(): Promise<void> {
	try {
		loadingCount.value++
		await filesStore.toggleFavoriteForFiles(selectedFileIds.value, 0)
	} catch (error) {
		logger.error('Failed to unfavorite selection', { error })
	} finally {
		loadingCount.value--
	}
}

async function downloadSelection(): Promise<void> {
	try {
		loadingCount.value++
		await downloadFiles(selectedFileIds.value.map((fileId) => files.value[fileId]))
	} catch (error) {
		logger.error('Failed to download selection', { error })
	} finally {
		loadingCount.value--
	}
}

onMounted(fetchContent)
</script>

<style lang="scss" scoped>
@use './FaceContent.scss';
</style>
