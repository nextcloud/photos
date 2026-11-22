/**
 * SPDX-FileCopyrightText: 2018 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { t } from '@nextcloud/l10n'
import { generateUrl } from '@nextcloud/router'
import { createRouter, createWebHistory } from 'vue-router'
import { imageMimes, videoMimes } from '../services/AllowedMimes.js'
import { areTagsInstalled } from '../services/AreTagsInstalled.ts'
import { isRecognizeInstalled } from '../services/IsRecognizeInstalled.ts'
import { isTrashbinEnabled } from '../services/IsTrashbinEnabled.ts'

const FoldersView = () => import('../views/FoldersView.vue')
const MapView = () => import('../views/MapView.vue')
const MemoriesView = () => import('../views/MemoriesView.vue')
const AlbumsView = () => import('../views/AlbumsView.vue')
const AlbumContent = () => import('../views/AlbumContent.vue')
const SharedAlbums = () => import('../views/SharedAlbums.vue')
const SharedAlbumContent = () => import('../views/SharedAlbumContent.vue')
const PublicAlbumContent = () => import('../views/PublicAlbumContent.vue')
const PlacesView = () => import('../views/PlacesView.vue')
const PlaceContent = () => import('../views/PlaceContent.vue')
const TagsView = () => import('../views/TagsView.vue')
const TagContent = () => import('../views/TagContent.vue')
const TimelineView = () => import('../views/TimelineView.vue')
const FacesView = () => import('../views/FacesView.vue')
const FaceContent = () => import('../views/FaceContent.vue')

const UnassignedFaces = () => import('../views/UnassignedFaces.vue')
const RecentlyDeletedView = () => import('../views/RecentlyDeletedView.vue')

const baseTitle = document.title

/**
 * Parse the path of a route : join the elements of the array and return a single string with slashes
 * + always lead current path with a slash
 *
 * @param path
 */
function parsePathParams(path: string | string[]): string {
	return `/${Array.isArray(path) ? path.join('/') : path || ''}`
}

export const router = createRouter({
	// if index.php is in the url AND we got this far, then it's working:
	// let's keep using index.php in the url
	history: createWebHistory(generateUrl('/apps/photos')),
	linkActiveClass: 'active',
	routes: [
		{
			path: '/',
			component: TimelineView,
			name: 'all_media',
			props: () => ({
				rootTitle: t('photos', 'All your media'),
			}),
			meta: {
				rootTitle: () => {
					return t('photos', 'All your media')
				},
			},
		},
		{
			path: '/photos',
			component: TimelineView,
			name: 'photos',
			props: () => ({
				rootTitle: t('photos', 'Photos'),
				mimesType: imageMimes,
			}),
			meta: {
				rootTitle: () => {
					return t('photos', 'Photos')
				},
			},
		},
		{
			path: '/videos',
			component: TimelineView,
			name: 'videos',
			props: () => ({
				rootTitle: t('photos', 'Videos'),
				mimesType: videoMimes,
			}),
			meta: {
				rootTitle: () => {
					return t('photos', 'Videos')
				},
			},
		},
		{
			path: '/albums',
			component: AlbumsView,
			name: 'albums',
			meta: {
				rootTitle: () => {
					return t('photos', 'Albums')
				},
			},
		},
		{
			path: '/albums/:albumName(.+)',
			component: AlbumContent,
			name: 'albumsContent',
			props: (route) => ({
				albumName: route.params.albumName,
			}),
			meta: {
				rootTitle: (to) => {
					return t('photos', 'Album {title}', { title: to.params.albumName })
				},
			},
		},
		{
			path: '/sharedalbums',
			component: SharedAlbums,
			name: 'sharedAlbums',
			meta: {
				rootTitle: () => {
					return t('photos', 'Shared Albums')
				},
			},
		},
		{
			path: '/sharedalbums/:albumName(.+)',
			component: SharedAlbumContent,
			name: 'sharedAlbumsContent',
			props: (route) => ({
				albumName: route.params.albumName,
			}),
			meta: {
				rootTitle: (to) => {
					return t('photos', 'Shared album {title}', { title: to.params.albumName })
				},
			},
		},
		{
			path: '/public/:token',
			component: PublicAlbumContent,
			name: 'publicAlbums',
			props: (route) => ({
				token: route.params.token,
			}),
			meta: {
				rootTitle: (to) => {
					return t('photos', 'Public album {title}', { title: to.params.token })
				},
			},
		},
		{
			path: '/places',
			component: PlacesView,
			name: 'places',
		},
		{
			path: '/places/:placeId(.+)',
			component: PlaceContent,
			name: 'placesContent',
			props: (route) => ({
				placeId: route.params.placeId,
			}),
		},
		{
			path: '/folders/:path(.*)?',
			component: FoldersView,
			name: 'folders',
			props: (route) => ({
				path: parsePathParams(route.params.path),
				// if path is empty
				isRoot: !route.params.path,
				rootTitle: t('photos', 'Folders'),
			}),
			meta: {
				rootTitle: () => {
					return t('photos', 'Folders')
				},
			},
		},
		{
			path: '/shared/:path(.*)?',
			component: FoldersView,
			name: 'shared',
			props: (route) => ({
				path: parsePathParams(route.params.path),
				// if path is empty
				isRoot: !route.params.path,
				rootTitle: t('photos', 'Shared with you'),
				showShared: true,
			}),
			meta: {
				rootTitle: () => {
					return t('photos', 'Shared with you')
				},
			},
		},
		{
			path: '/favorites',
			component: TimelineView,
			name: 'favorites',
			props: () => ({
				rootTitle: t('photos', 'Favorites'),
				onlyFavorites: true,
			}),
			meta: {
				rootTitle: () => {
					return t('photos', 'Favorites')
				},
			},
		},
		{
			path: '/tags/',
			component: TagsView,
			name: 'tags',
			redirect: !areTagsInstalled ? { name: 'all_media' } : undefined,
			props: (route) => ({
				path: '',
				isRoot: !route.params.path,
				rootTitle: t('photos', 'Tagged photos'),
			}),
			meta: {
				rootTitle: () => {
					return t('photos', 'Tagged photos')
				},
			},
		},
		{
			path: '/tags/:path',
			component: TagContent,
			name: 'tagcontent',
			redirect: !areTagsInstalled ? { name: 'all_media' } : undefined,
			props: (route) => ({
				path: `${route.params.path ? route.params.path : ''}`,
			}),
			meta: {
				rootTitle: (to) => {
					return t('photos', 'Tagged photo {title}', { title: to.params.path })
				},
			},
		},
		{
			path: '/map',
			name: 'map',
			component: MapView,
			props: () => ({
				rootTitle: t('photos', 'Map'),
			}),
			meta: {
				rootTitle: () => {
					return t('photos', 'Map')
				},
			},
		},
		{
			// The map used to be handled by the Maps app, keep the old links working.
			path: '/maps',
			redirect: { name: 'map' },
		},
		{
			path: '/memories',
			name: 'memories',
			component: MemoriesView,
			props: () => ({
				rootTitle: t('photos', 'Memories'),
			}),
			meta: {
				rootTitle: () => {
					return t('photos', 'Memories')
				},
			},
		},
		{
			path: '/thisday',
			name: 'thisday',
			component: TimelineView,
			props: () => ({
				rootTitle: t('photos', 'On this day'),
				onThisDay: true,
			}),
			meta: {
				rootTitle: () => {
					return t('photos', 'On this day')
				},
			},
		},
		{
			path: '/recently-deleted',
			name: 'recentlyDeleted',
			component: RecentlyDeletedView,
			...(!isTrashbinEnabled && {
				beforeEnter: () => ({ name: 'all_media' }),
			}),
			meta: {
				rootTitle: () => {
					return t('photos', 'Recently deleted')
				},
			},
		},
		{
			path: '/faces',
			name: 'faces',
			component: FacesView,
			...((!isRecognizeInstalled) && {
				// Returning nothing lets the navigation through in vue-router 5, so
				// it is cancelled explicitly: the view has nothing to show without
				// recognize.
				beforeEnter() {
					const recognizeInstallLink = generateUrl('/settings/apps/installed/recognize')
					window.open(recognizeInstallLink, '_blank')
					return false
				},
			}),
		},
		{
			path: '/faces/unassigned',
			name: 'unassignedfaces',
			component: UnassignedFaces,
			meta: {
				rootTitle: () => {
					return t('photos', 'Unassigned faces')
				},
			},
		},
		{
			path: '/faces/:faceName',
			name: 'facecontent',
			component: FaceContent,
			props: (route) => ({
				rootTitle: route.params.faceName,
				faceName: route.params.faceName,
			}),
			meta: {
				rootTitle: (to) => {
					return t('photos', "{title}'s face", { title: to.params.faceName })
				},
			},
		},
		{
			path: '/faces/:faceName/with/:otherFaceName',
			name: 'facetogether',
			component: FaceContent,
			props: (route) => ({
				faceName: route.params.faceName,
				otherFaceName: route.params.otherFaceName,
			}),
			meta: {
				rootTitle: (to) => {
					return t('photos', '{first} and {second}', { first: to.params.faceName, second: to.params.otherFaceName })
				},
			},
		},
	],
})

router.afterEach((to, from) => {
	// Update page title
	const rootTitle = to.meta?.rootTitle?.(to)
	if (rootTitle) {
		document.title = `${rootTitle} - ${baseTitle}`
	} else {
		document.title = baseTitle
	}

	// Close sidebar on view change
	const isSidebarOpen = !!window.OCA?.Files?.Sidebar?.file
	if (isSidebarOpen && to.name !== from.name) {
		window.OCA.Files.Sidebar.close()
	}
})
