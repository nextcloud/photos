/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { beforeEach, describe, expect, test, vi } from 'vitest'
import { fileIdsBetween, useFilesSelection } from './useFilesSelection.ts'

vi.mock('vue-router', () => ({ useRoute: () => ({ fullPath: '/' }) }))

const ORDERED = ['1', '2', '3', '4', '5']

describe('fileIdsBetween', () => {
	test('returns every id from one end of the range to the other, both included', () => {
		expect(fileIdsBetween(ORDERED, '2', '4')).toEqual(['2', '3', '4'])
		expect(fileIdsBetween(ORDERED, '4', '2')).toEqual(['2', '3', '4'])
	})

	test('returns only the target when either end is missing from the list', () => {
		expect(fileIdsBetween(ORDERED, 'missing', '3')).toEqual(['3'])
		expect(fileIdsBetween(ORDERED, '2', 'missing')).toEqual(['missing'])
	})
})

describe('useFilesSelection', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	test('selecting then unselecting a photo drops its key instead of storing false', () => {
		const { selection, selectedFileIds, onFileSelectToggle } = useFilesSelection(ORDERED)

		onFileSelectToggle({ id: 2, value: true })
		expect(selectedFileIds.value).toEqual(['2'])

		onFileSelectToggle({ id: 2, value: false })
		expect(selection.value).toEqual({})
		expect(selectedFileIds.value).toEqual([])
	})

	test('shift-click selects every photo from the last toggled one up to the clicked one', () => {
		const { selectedFileIds, onFileSelectToggle } = useFilesSelection(ORDERED)

		onFileSelectToggle({ id: 1, value: true })
		onFileSelectToggle({ id: 4, value: true, range: true })

		expect(selectedFileIds.value).toEqual(['1', '2', '3', '4'])
	})

	test('a range click with nothing selected only toggles the clicked photo', () => {
		const { selectedFileIds, onFileSelectToggle } = useFilesSelection(ORDERED)

		onFileSelectToggle({ id: 3, value: true, range: true })

		expect(selectedFileIds.value).toEqual(['3'])
	})

	test('a rectangle replaces the selection unless the drag is additive', () => {
		const { selectedFileIds, onFileSelectToggle, onFileSelectRectangle, resetSelection } = useFilesSelection(ORDERED)

		onFileSelectToggle({ id: 1, value: true })
		onFileSelectRectangle({ fileIds: ['3', '4'], additive: false, start: true })
		expect(selectedFileIds.value).toEqual(['3', '4'])

		resetSelection()
		onFileSelectToggle({ id: 1, value: true })
		onFileSelectRectangle({ fileIds: ['5'], additive: true, start: true })
		expect(selectedFileIds.value).toEqual(['1', '5'])
	})

	test('select all and a rectangle expand a tile to the files it stands for', () => {
		const expandFileId = (fileId: string) => (fileId === '2' ? ['2', '20', '21'] : [fileId])
		const { selectedFileIds, selectAll, onFileSelectRectangle, resetSelection } = useFilesSelection(
			['1', '2', '3'],
			expandFileId,
		)

		selectAll()
		expect(selectedFileIds.value).toEqual(expect.arrayContaining(['1', '2', '20', '21', '3']))
		expect(selectedFileIds.value).toHaveLength(5)

		resetSelection()
		onFileSelectRectangle({ fileIds: ['2'], additive: false, start: true })
		expect(selectedFileIds.value).toEqual(expect.arrayContaining(['2', '20', '21']))
		expect(selectedFileIds.value).toHaveLength(3)
	})

	test('a rectangle or select all becomes the anchor for the next shift-click range', () => {
		const { selectedFileIds, onFileSelectToggle, onFileSelectRectangle, selectAll, resetSelection } = useFilesSelection(ORDERED)

		onFileSelectRectangle({ fileIds: ['2', '3'], additive: false, start: true })
		onFileSelectToggle({ id: 5, value: true, range: true })
		expect(selectedFileIds.value).toEqual(['2', '3', '4', '5'])

		resetSelection()
		selectAll()
		onFileSelectToggle({ id: 2, value: false, range: true })
		expect(selectedFileIds.value).toEqual(['1'])
	})

	test('a section toggle selects and unselects its tiles and the files they stand for, leaving the rest', () => {
		const expandFileId = (fileId: string) => (fileId === '2' ? ['2', '20'] : [fileId])
		const { selectedFileIds, onFileSelectToggle, onSectionSelectToggle } = useFilesSelection(ORDERED, expandFileId)

		onFileSelectToggle({ id: 5, value: true })
		onSectionSelectToggle(['1', '2', '3'], true)
		expect(selectedFileIds.value).toEqual(expect.arrayContaining(['1', '2', '20', '3', '5']))
		expect(selectedFileIds.value).toHaveLength(5)

		onSectionSelectToggle(['1', '2', '3'], false)
		expect(selectedFileIds.value).toEqual(['5'])
	})

	test('the state of a section tells whether none, some or all of its files are selected', () => {
		const expandFileId = (fileId: string) => (fileId === '2' ? ['2', '20'] : [fileId])
		const { onFileSelectToggle, onSectionSelectToggle, sectionSelectionState } = useFilesSelection(ORDERED, expandFileId)
		const section = ['1', '2']

		expect(sectionSelectionState(section)).toBe('none')

		onFileSelectToggle({ id: 1, value: true })
		expect(sectionSelectionState(section)).toBe('some')

		onSectionSelectToggle(section, true)
		expect(sectionSelectionState(section)).toBe('all')
	})

	test('a selected section becomes the anchor for the next shift-click range', () => {
		const { selectedFileIds, onSectionSelectToggle, onFileSelectToggle } = useFilesSelection(ORDERED)

		onSectionSelectToggle(['1', '2'], true)
		onFileSelectToggle({ id: 4, value: true, range: true })
		expect(selectedFileIds.value).toEqual(['1', '2', '3', '4'])
	})
})
