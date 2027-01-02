/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vitest'
import DateRangeEditor from './DateRangeEditor.vue'

/**
 * @param start - Day typed in the "From" field
 * @param end - Day typed in the "To" field
 */
async function mountEditor(start: string, end: string) {
	const wrapper = mount(DateRangeEditor)
	const [from, to] = wrapper.findAll('input')
	await from!.setValue(start)
	await to!.setValue(end)
	return wrapper
}

describe('DateRangeEditor', () => {
	test('submits the range, both ends being the start of their day', async () => {
		const wrapper = await mountEditor('2019-01-01', '2019-12-31')

		await wrapper.find('form').trigger('submit')

		expect(wrapper.emitted('submit')).toEqual([[{
			start: new Date(2019, 0, 1).getTime(),
			end: new Date(2019, 11, 31).getTime(),
		}]])
	})

	test('submits nothing while a day is missing or the range is reversed', async () => {
		const reversed = await mountEditor('2020-01-01', '2019-01-01')
		expect(reversed.find('button').attributes('disabled')).toBeDefined()
		await reversed.find('form').trigger('submit')
		expect(reversed.emitted('submit')).toBeUndefined()

		const incomplete = await mountEditor('2020-01-01', '')
		await incomplete.find('form').trigger('submit')
		expect(incomplete.emitted('submit')).toBeUndefined()
	})
})
