<!--
  - SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div
		class="selectable-section-header"
		:class="{ 'selectable-section-header--active': selectionActive || state !== 'none' }">
		<NcCheckboxRadioSwitch
			class="selectable-section-header__checkbox"
			:aria-label="label"
			:modelValue="state === 'all'"
			:indeterminate="state === 'some'"
			@pointerdown.stop
			@update:modelValue="emit('update:selected', state !== 'all')" />
		<slot />
	</div>
</template>

<script setup lang="ts">
import type { SectionSelectionState } from '../composables/useFilesSelection.ts'

import NcCheckboxRadioSwitch from '@nextcloud/vue/components/NcCheckboxRadioSwitch'

defineProps<{
	/** How much of the section is selected. */
	state: SectionSelectionState
	/** Accessible name of the checkbox. */
	label: string
	/** Whether files are selected anywhere in the list, which keeps the checkbox shown. */
	selectionActive?: boolean
}>()

const emit = defineEmits<{
	/** A partly selected section gets fully selected. */
	'update:selected': [value: boolean]
}>()
</script>

<style lang="scss" scoped>
.selectable-section-header {
	display: flex;
	align-items: center;
	height: 100%;

	// Centred on the row like the checkbox, so that both line up.
	:slotted(*) {
		margin-block: 0;
		padding-block: 0;
	}

	// Takes no room while hidden, so that the heading starts at the edge of the grid.
	&__checkbox {
		max-width: 0;
		overflow: hidden;
		opacity: 0;
		transition: opacity var(--animation-quick) ease-out, max-width var(--animation-quick) ease-out;
	}

	&:hover,
	&:focus-within,
	&--active {
		.selectable-section-header__checkbox {
			max-width: var(--default-clickable-area);
			margin-inline-end: var(--default-grid-baseline);
			opacity: 1;
		}
	}
}
</style>
