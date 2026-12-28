/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vitest'
import NcChip from '@nextcloud/vue/components/NcChip'
import NameOption from './NameOption.vue'

describe('NameOption', () => {
	test('shows the searched text, and asks to be removed when its chip is closed', async () => {
		const wrapper = mount(NameOption, { props: { value: 'holiday' } })

		expect(wrapper.text()).toContain('holiday')
		wrapper.findComponent(NcChip).vm.$emit('close')

		expect(wrapper.emitted('deselect')).toHaveLength(1)
	})
})
