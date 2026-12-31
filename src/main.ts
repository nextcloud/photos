/**
 * SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { getSidebar } from '@nextcloud/files'
import { registerDavProperty } from '@nextcloud/files/dav'
import { createPinia } from 'pinia'
import { createApp } from 'vue'
import PhotosApp from './PhotosApp.vue'
import { router } from './router/index.ts'
import { installRouteTransition } from './utils/routeTransition.ts'

import '@nextcloud/dialogs/style.css'

registerDavProperty('nc:metadata-photos-size')
registerDavProperty('nc:metadata-files-live-photo')
registerDavProperty('nc:metadata-blurhash')
registerDavProperty('nc:metadata-photos-original_date_time')
// Needed by the map view to place the photos, the timeline does not return the
// property unless it is registered.
registerDavProperty('nc:metadata-photos-gps')
// Needed by the memories view to name the trips after their places.
registerDavProperty('nc:metadata-photos-place')
// Needed by the places filter to match photos to GeoNames place collections.
registerDavProperty('nc:metadata-photos-place-id')

const app = createApp(PhotosApp)
// several apps can share a page, and useId has to stay unique across them
app.config.idPrefix = 'photos'
app.use(createPinia())
installRouteTransition(router)
app.use(router)
const content = app.mount('#content').$el
if (!(content instanceof HTMLElement)) {
	throw new Error('Could not mount the Files sidebar because the Photos content element is missing')
}
getSidebar().mount(content)

export default app
