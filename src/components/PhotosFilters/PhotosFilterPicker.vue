<!--
  - SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<NcButton
		ref="button"
		class="photos-filter-picker__button"
		:variant="open ? 'primary' : 'secondary'"
		:aria-expanded="String(open)"
		:aria-controls="panelId"
		@mousedown.prevent
		@click="emit('update:open', !open)">
		<template #icon>
			<NcIconSvgWrapper :svg="filter.icon" />
		</template>
		{{ filter.groupLabel }}
	</NcButton>

	<div
		v-if="open"
		:id="panelId"
		ref="panel"
		class="photos-filter-picker__panel">
		<section
			v-if="editing"
			class="photos-filter-picker__editor"
			:aria-label="editing.label"
			tabindex="-1"
			@keydown.esc.stop.prevent="closeEditor">
			<NcButton
				ref="back"
				variant="tertiary"
				alignment="start"
				wide
				@click="closeEditor">
				<template #icon>
					<NcIconSvgWrapper :svg="arrowLeftSvg" directional />
				</template>
				{{ editing.label }}
			</NcButton>
			<component :is="editing.editor" @submit="(value: unknown) => emit('submit', { ...editing!, value })" />
		</section>

		<ul
			v-else
			ref="list"
			class="photos-filter-picker__list"
			role="listbox"
			aria-multiselectable="true"
			:aria-label="filter.groupLabel"
			:aria-activedescendant="activeIndex === -1 ? undefined : `${listId}-${activeIndex}`"
			tabindex="0"
			@mousedown.prevent
			@keydown="handleKeydown">
			<li
				v-for="(option, index) in options"
				:id="`${listId}-${index}`"
				:key="index"
				class="photos-filter-picker__option"
				:class="{ 'photos-filter-picker__option--active': index === activeIndex }"
				role="option"
				:aria-selected="isSelected(option)"
				@mousemove="activeIndex = index"
				@click="pick(option)">
				<img
					v-if="option.imgSrc"
					class="photos-filter-picker__preview"
					:src="option.imgSrc"
					alt="">
				<NcIconSvgWrapper v-else class="photos-filter-picker__preview" :svg="filter.icon" />
				<span class="photos-filter-picker__label">{{ option.label }}</span>
				<NcIconSvgWrapper
					v-if="option.editor"
					class="photos-filter-picker__check"
					:svg="chevronRightSvg"
					directional />
				<NcIconSvgWrapper
					v-else-if="isSelected(option)"
					class="photos-filter-picker__check"
					:svg="checkSvg" />
			</li>
			<li v-if="options.length === 0" class="photos-filter-picker__empty">
				{{ t('photos', 'Nothing to filter by yet') }}
			</li>
		</ul>
	</div>
</template>

<script lang="ts" setup>
import type { FilterOption, PhotosFilter } from '../../services/PhotosFilters/PhotosFilter.ts'

import arrowLeftSvg from '@mdi/svg/svg/arrow-left.svg?raw'
import checkSvg from '@mdi/svg/svg/check.svg?raw'
import chevronRightSvg from '@mdi/svg/svg/chevron-right.svg?raw'
import { t } from '@nextcloud/l10n'
import { nextTick, ref, useId, useTemplateRef, watch } from 'vue'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcIconSvgWrapper from '@nextcloud/vue/components/NcIconSvgWrapper'

const props = defineProps<{
	filter: PhotosFilter<unknown>
	options: FilterOption<unknown>[]
	open: boolean
	isSelected: (option: FilterOption<unknown>) => boolean
	/** The option whose editor is shown in place of the list, as a second level. */
	editing: FilterOption<unknown> | null
}>()

const emit = defineEmits<{
	(e: 'update:open', open: boolean): void
	(e: 'update:editing', option: FilterOption<unknown> | null): void
	(e: 'toggle', option: FilterOption<unknown>): void
	/** An edited option, with the value its editor gave. */
	(e: 'submit', option: FilterOption<unknown>): void
}>()

const panelId = `photos-filter-picker-${useId()}`
const listId = `${panelId}-list`
const button = useTemplateRef<InstanceType<typeof NcButton>>('button')
const back = useTemplateRef<InstanceType<typeof NcButton>>('back')
const list = useTemplateRef<HTMLUListElement>('list')
const panel = useTemplateRef<HTMLDivElement>('panel')
const activeIndex = ref(-1)

// The level shown takes the focus, so that it is used with the keyboard.
watch(() => [props.open, props.editing], async ([open, editing], [wasOpen]) => {
	// Run before the panel is removed: closed while holding the focus, like on
	// submitting an editor, it gives the focus back to the button.
	const panelHadFocus = panel.value?.contains(document.activeElement) ?? false
	if (open !== wasOpen) {
		activeIndex.value = -1
	}
	if (!open) {
		if (panelHadFocus) {
			await nextTick()
			button.value?.$el.focus()
		}
		return
	}

	await nextTick()
	if (editing) {
		back.value?.$el.focus()
	} else {
		list.value?.focus()
	}
})

/**
 * @param option - The picked option, opening its editor if it has one
 */
function pick(option: FilterOption<unknown>): void {
	if (option.editor === undefined) {
		emit('toggle', option)
	} else {
		emit('update:editing', option)
	}
}

/**
 * Go back from the editor to the list.
 */
function closeEditor(): void {
	emit('update:editing', null)
}

/**
 * @param event - Key pressed while the list has the focus
 */
function handleKeydown(event: KeyboardEvent): void {
	const lastIndex = props.options.length - 1
	switch (event.key) {
		case 'ArrowDown':
			activeIndex.value = Math.min(activeIndex.value + 1, lastIndex)
			break
		case 'ArrowUp':
			activeIndex.value = Math.max(activeIndex.value - 1, 0)
			break
		case 'Home':
			activeIndex.value = 0
			break
		case 'End':
			activeIndex.value = lastIndex
			break
		case 'Enter':
		case ' ': {
			const option = props.options[activeIndex.value]
			if (option !== undefined) {
				pick(option)
			}
			break
		}
		case 'Escape':
			emit('update:open', false)
			button.value?.$el.focus()
			break
		default:
			return
	}

	event.preventDefault()
	event.stopPropagation()
	list.value?.querySelector(`#${CSS.escape(`${listId}-${activeIndex.value}`)}`)?.scrollIntoView({ block: 'nearest' })
}
</script>

<style lang="scss" scoped>
.photos-filter-picker__button.button-vue {
	// Sized to their label rather than cut, the buttons share the free space of
	// the row, and move to the next line when the labels are too long for one.
	flex: 1 0 auto;
	// Tighter than the defaults, so that the labels fit the navigation.
	--button-padding: 0 calc(var(--default-grid-baseline) * 3) 0 var(--default-grid-baseline);

	:deep(.button-vue__icon) {
		width: 24px;
		min-width: 24px;
	}
}

.photos-filter-picker__panel {
	position: absolute;
	inset-inline: 0;
	top: calc(100% + var(--default-grid-baseline));
	z-index: 1000;
	max-height: min(480px, 60vh);
	overflow-y: auto;
	padding: var(--default-grid-baseline);
	border-radius: var(--border-radius-large);
	background-color: var(--color-main-background);
	box-shadow: 0 2px 8px var(--color-box-shadow);
}

.photos-filter-picker__list:focus-visible,
.photos-filter-picker__editor:focus-visible {
	outline: 2px solid var(--color-main-text);
}

.photos-filter-picker__option {
	display: flex;
	align-items: center;
	gap: calc(var(--default-grid-baseline) * 3);
	min-height: var(--default-clickable-area);
	padding-inline: calc(var(--default-grid-baseline) * 2);
	border-radius: var(--border-radius-element);
	cursor: pointer;

	// The server styles give their own cursor to every span and image.
	:deep(*) {
		cursor: inherit;
	}

	&--active {
		background-color: var(--color-background-hover);
	}
}

.photos-filter-picker__preview {
	width: 30px;
	height: 30px;
	flex-shrink: 0;
	border-radius: var(--border-radius-small);
	object-fit: cover;
}

.photos-filter-picker__label {
	flex: 1 1 auto;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.photos-filter-picker__check {
	flex-shrink: 0;
}

.photos-filter-picker__empty {
	padding: calc(var(--default-grid-baseline) * 2);
	color: var(--color-text-maxcontrast);
}
</style>
