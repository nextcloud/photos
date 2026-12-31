<!--
  - SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

<template>
	<NcAppSettingsShortcutsSection>
		<NcHotkeyList :label="t('photos', 'Photo grid')">
			<NcHotkey :label="t('photos', 'Move between photos')">
				<template #hotkey>
					<template v-for="(arrow, index) of ARROW_KEYS" :key="arrow">
						<span v-if="index > 0" class="hotkey-separator">/</span>
						<NcKbd :symbol="arrow" />
					</template>
				</template>
			</NcHotkey>
			<NcHotkey
				:label="t('photos', 'Open the photo')"
				hotkey="Enter" />
			<NcHotkey
				:label="t('photos', 'Select or deselect the photo')"
				hotkey="Space" />
			<NcHotkey :label="t('photos', 'Select photos while moving')">
				<template #hotkey>
					<NcKbd symbol="Shift" />
					<span class="hotkey-separator">+</span>
					<template v-for="(arrow, index) of ARROW_KEYS" :key="arrow">
						<span v-if="index > 0" class="hotkey-separator">/</span>
						<NcKbd :symbol="arrow" />
					</template>
				</template>
			</NcHotkey>
			<NcHotkey
				:label="t('photos', 'Select all photos')"
				hotkey="Control A" />
		</NcHotkeyList>
		<NcHotkeyList :label="t('photos', 'Slideshow')">
			<NcHotkey
				:label="t('photos', 'Previous photo')"
				hotkey="ArrowLeft" />
			<NcHotkey
				:label="t('photos', 'Next photo')"
				hotkey="ArrowRight" />
			<NcHotkey
				:label="t('photos', 'Play or pause the slideshow')"
				hotkey="Space" />
			<NcHotkey
				:label="t('photos', 'Close the slideshow')"
				hotkey="Escape" />
			<NcHotkey
				:label="t('photos', 'Show or hide photo metadata')"
				hotkey="i" />
		</NcHotkeyList>
	</NcAppSettingsShortcutsSection>
</template>

<script setup lang="ts">
import { t } from '@nextcloud/l10n'
import NcAppSettingsShortcutsSection from '@nextcloud/vue/components/NcAppSettingsShortcutsSection'
import NcHotkey from '@nextcloud/vue/components/NcHotkey'
import NcHotkeyList from '@nextcloud/vue/components/NcHotkeyList'
import NcKbd from '@nextcloud/vue/components/NcKbd'

const ARROW_KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']
</script>

<style scoped lang="scss">
.hotkey-separator {
	padding-inline: var(--default-grid-baseline);
}
</style>
