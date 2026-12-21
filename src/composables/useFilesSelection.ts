/**
 * SPDX-FileCopyrightText: 2022 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { ComputedRef, MaybeRefOrGetter, Ref } from 'vue'

import { computed, ref, toValue, watch } from 'vue'
import { useRoute } from 'vue-router'

export type FileSelectToggle = {
	id: number
	value: boolean
	range?: boolean
}

export type SectionSelectionState = 'none' | 'some' | 'all'

export type FileSelectRectangle = {
	fileIds: string[]
	additive: boolean
	start: boolean
}

/**
 * The files from one file up to another, both included, in the order of the list.
 * Only the target is returned when either of them is not in the list.
 *
 * @param orderedFileIds - Files in the order they are shown
 * @param fromFileId - One end of the range
 * @param toFileId - The other end of the range
 */
export function fileIdsBetween(orderedFileIds: string[], fromFileId: string, toFileId: string): string[] {
	const fromIndex = orderedFileIds.indexOf(fromFileId)
	const toIndex = orderedFileIds.indexOf(toFileId)
	if (fromIndex === -1 || toIndex === -1) {
		return [toFileId]
	}

	return orderedFileIds.slice(Math.min(fromIndex, toIndex), Math.max(fromIndex, toIndex) + 1)
}

/**
 * The photos selected in a grid, dropped on every navigation.
 *
 * @param orderedFileIds - Files of the grid in the order it shows them, what a range is taken from
 * @param expandFileId - Files a tile stands for, all of which follow its selection
 */
export function useFilesSelection(
	orderedFileIds: MaybeRefOrGetter<string[]> = [],
	expandFileId: (fileId: string) => string[] = (fileId) => [fileId],
): {
	selection: Ref<Record<string, boolean>>
	selectedFileIds: ComputedRef<string[]>
	onFileSelectToggle: (toggle: FileSelectToggle) => void
	onFileSelectRectangle: (rectangle: FileSelectRectangle) => void
	onSectionSelectToggle: (fileIds: string[], value: boolean) => void
	sectionSelectionState: (fileIds: string[]) => SectionSelectionState
	selectAll: () => void
	onUncheckFiles: (fileIds: string[]) => void
	resetSelection: () => void
} {
	const route = useRoute()

	const selection = ref<Record<string, boolean>>({})

	const selectedFileIds = computed(() => Object.keys(selection.value).filter((fileId) => selection.value[fileId]))

	let lastToggledFileId: string | undefined
	let selectionBeforeRectangle: Record<string, boolean> = {}

	/**
	 * @param fileIds - Tiles to select, along with the files they stand for
	 */
	function selectedTiles(fileIds: string[]): Record<string, boolean> {
		return Object.fromEntries(fileIds
			.flatMap((fileId) => expandFileId(fileId))
			.map((fileId) => [fileId, true]))
	}

	/**
	 * Remembers where the next shift-click range should start.
	 *
	 * @param fileId - Tile that was last involved in a selection change
	 */
	function setRangeAnchor(fileId: string | undefined): void {
		lastToggledFileId = fileId
	}

	/**
	 * @param toggle - The file and its new selection state
	 * @param toggle.id - Id of the file
	 * @param toggle.value - Whether it is selected
	 * @param toggle.range - Whether every file from the last toggled one up to this one follows it
	 */
	function onFileSelectToggle({ id, value, range = false }: FileSelectToggle): void {
		const fileId = id.toString()
		const fileIds = range && lastToggledFileId !== undefined && selectedFileIds.value.length > 0
			? fileIdsBetween(toValue(orderedFileIds), lastToggledFileId, fileId)
			: [fileId]

		fileIds
			.flatMap((tileFileId) => expandFileId(tileFileId))
			.forEach((selectedFileId) => {
				if (value) {
					selection.value[selectedFileId] = true
				} else {
					delete selection.value[selectedFileId]
				}
			})

		setRangeAnchor(fileId)
	}

	/**
	 * @param rectangle - The tiles touched by a rectangle drawn over the grid
	 * @param rectangle.fileIds - Ids of the files whose tiles the rectangle touches
	 * @param rectangle.additive - Whether the tiles add to the selection the drag started with instead of replacing it
	 * @param rectangle.start - Whether the drag has just started
	 */
	function onFileSelectRectangle({ fileIds, additive, start }: FileSelectRectangle): void {
		if (start) {
			selectionBeforeRectangle = additive ? { ...selection.value } : {}
		}

		selection.value = { ...selectionBeforeRectangle, ...selectedTiles(fileIds) }
		// The last tile under the rectangle becomes the shift-click anchor.
		setRangeAnchor(fileIds.at(-1))
	}

	/**
	 * @param fileIds - Tiles of the section, e.g. the photos of a month
	 * @param value - Whether they are selected
	 */
	function onSectionSelectToggle(fileIds: string[], value: boolean): void {
		fileIds
			.flatMap((fileId) => expandFileId(fileId))
			.forEach((fileId) => {
				if (value) {
					selection.value[fileId] = true
				} else {
					delete selection.value[fileId]
				}
			})

		setRangeAnchor(value ? fileIds.at(-1) : undefined)
	}

	/**
	 * @param fileIds - Tiles of the section, e.g. the photos of a month
	 */
	function sectionSelectionState(fileIds: string[]): SectionSelectionState {
		const expandedFileIds = fileIds.flatMap((fileId) => expandFileId(fileId))
		const selectedCount = expandedFileIds.filter((fileId) => selection.value[fileId]).length

		if (selectedCount === 0) {
			return 'none'
		}
		return selectedCount === expandedFileIds.length ? 'all' : 'some'
	}

	function selectAll(): void {
		const fileIds = toValue(orderedFileIds)
		selection.value = { ...selection.value, ...selectedTiles(fileIds) }
		setRangeAnchor(fileIds.at(-1))
	}

	/**
	 * @param fileIds - Files to drop from the selection
	 */
	function onUncheckFiles(fileIds: string[]): void {
		fileIds.forEach((fileId) => {
			delete selection.value[fileId]
		})
	}

	function resetSelection(): void {
		selection.value = {}
		setRangeAnchor(undefined)
	}

	watch(() => route.fullPath, resetSelection)

	return {
		selection,
		selectedFileIds,
		onFileSelectToggle,
		onFileSelectRectangle,
		onSectionSelectToggle,
		sectionSelectionState,
		selectAll,
		onUncheckFiles,
		resetSelection,
	}
}
