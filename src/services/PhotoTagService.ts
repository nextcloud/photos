/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

/**
 * Per-file tag CRUD against the `systemtags-relations` and
 * `systemtags` DAV trees. Mirrors the surface that the systemtags
 * app exposes internally — we re-implement here rather than
 * importing from `apps/systemtags/src` because that module isn't
 * declared as a public entry and its build chain is independent.
 *
 * The shape we surface is intentionally minimal: just enough for
 * the "Manage tags" picker in the photo overflow menu. If photos
 * ever needs the richer shape (colours, last-used ordering, etag
 * conflict handling), the systemtags app's `services/api.ts` is the
 * canonical source to port from.
 *
 * Tag ids are snowflake integers on current server (64-bit). They must
 * stay strings end-to-end — coercing them with `Number` / `parseInt`
 * rounds past `Number.MAX_SAFE_INTEGER` and assignment then 412s.
 */

import type { FileStat, ResponseDataDetailed, WebDAVClientError } from 'webdav'

import { davClient } from './DavClient.ts'

/** Emitted once the tags of a file were changed. */
export const fileTagsChangedEvent = 'photos:file-tags-changed'

export interface PhotoTag {
	id: string
	displayName: string
	userVisible: boolean
	userAssignable: boolean
	canAssign: boolean
}

const TAG_PROPFIND_PAYLOAD = `<?xml version="1.0"?>
<d:propfind xmlns:d="DAV:" xmlns:oc="http://owncloud.org/ns" xmlns:nc="http://nextcloud.org/ns">
	<d:prop>
		<oc:id />
		<oc:display-name />
		<oc:user-visible />
		<oc:user-assignable />
		<oc:can-assign />
	</d:prop>
</d:propfind>`

interface RawTagProps {
	id?: number | string
	'display-name'?: string
	'user-visible'?: boolean | string
	'user-assignable'?: boolean | string
	'can-assign'?: boolean | string
}

/**
 * Prefer the DAV path segment: XML/`oc:id` may already be a JS number and
 * therefore rounded. Basename / trailing path digits keep the full snowflake.
 *
 * @param stat - Directory entry for the tag
 * @param props - Raw DAV props of that entry
 */
function tagIdFromStat(stat: FileStat, props: RawTagProps): string | null {
	const fromBasename = (stat.basename ?? '').match(/^\d+$/)?.[0]
	if (fromBasename !== undefined) {
		return fromBasename
	}

	const fromFilename = (stat.filename ?? '').match(/\/(\d+)\/?$/)?.[1]
	if (fromFilename !== undefined) {
		return fromFilename
	}

	if (typeof props.id === 'string' && /^\d+$/.test(props.id)) {
		return props.id
	}

	// Pre-snowflake autoincrement ids still fit in a safe integer.
	if (typeof props.id === 'number' && Number.isSafeInteger(props.id)) {
		return String(props.id)
	}

	return null
}

function parseTag(stat: FileStat): PhotoTag | null {
	const props = (stat.props ?? {}) as RawTagProps
	const id = tagIdFromStat(stat, props)
	if (id === null || props['display-name'] === undefined) {
		return null
	}
	return {
		id,
		displayName: String(props['display-name']),
		userVisible: parseBool(props['user-visible']),
		userAssignable: parseBool(props['user-assignable']),
		canAssign: parseBool(props['can-assign']),
	}
}

function parseBool(value: unknown): boolean {
	if (typeof value === 'boolean') {
		return value
	}
	// DAV serializes booleans as the strings "true" / "false".
	return value === 'true' || value === '1' || value === 1
}

/**
 * Fetch every system tag the user can see. Used to populate the
 * picker. Returns only user-visible + user-assignable tags so we
 * don't surface admin-only ones in a casual photo menu.
 */
export async function fetchAllTags(): Promise<PhotoTag[]> {
	const { data } = await davClient.getDirectoryContents('/systemtags', {
		data: TAG_PROPFIND_PAYLOAD,
		details: true,
		glob: '/systemtags/*',
	}) as ResponseDataDetailed<Required<FileStat>[]>

	return data
		.map((stat) => parseTag(stat))
		.filter((tag): tag is PhotoTag => tag !== null && tag.userVisible && tag.userAssignable)
}

/**
 * Fetch the tags currently assigned to the given file.
 *
 * @param fileId
 */
export async function fetchTagsForFile(fileId: number): Promise<PhotoTag[]> {
	const { data } = await davClient.getDirectoryContents(`/systemtags-relations/files/${fileId}`, {
		data: TAG_PROPFIND_PAYLOAD,
		details: true,
		glob: '/systemtags-relations/files/*/*',
	}) as ResponseDataDetailed<Required<FileStat>[]>

	return data
		.map((stat) => parseTag(stat))
		.filter((tag): tag is PhotoTag => tag !== null)
}

/**
 * Assign the given tag to the file. Idempotent — the server returns
 * 409 if the tag is already on the file; we swallow that as success.
 *
 * @param fileId
 * @param tag
 */
export async function assignTagToFile(fileId: number, tag: PhotoTag): Promise<void> {
	const path = `/systemtags-relations/files/${fileId}/${tag.id}`
	try {
		// An object body is what makes the DAV client send `application/json`,
		// the only content type the tag endpoints accept.
		await davClient.customRequest(path, {
			method: 'PUT',
			data: {
				id: tag.id,
				name: tag.displayName,
				userVisible: tag.userVisible,
				userAssignable: tag.userAssignable,
				canAssign: tag.canAssign,
			},
		})
	} catch (error) {
		const status = (error as WebDAVClientError)?.response?.status
		if (status !== 409) {
			throw error
		}
	}
}

/**
 * Remove the tag from the file. Mirrors the `assign` call's
 * idempotency: a 404 is treated as success (already not on the file).
 *
 * @param fileId
 * @param tag
 */
export async function unassignTagFromFile(fileId: number, tag: PhotoTag): Promise<void> {
	const path = `/systemtags-relations/files/${fileId}/${tag.id}`
	try {
		await davClient.deleteFile(path)
	} catch (error) {
		const status = (error as WebDAVClientError)?.response?.status
		if (status !== 404) {
			throw error
		}
	}
}

/**
 * Whether a rejected {@link createTag} was refused because the account already
 * has a tag of that name.
 *
 * @param error - The error `createTag` threw
 */
export function isTagNameTaken(error: unknown): boolean {
	return (error as WebDAVClientError)?.response?.status === 409
}

/**
 * Create a brand-new tag and return its id. Caller still has to
 * call `assignTagToFile` to put it on the photo — splitting the two
 * steps keeps the picker UI simple (the same submit-button can both
 * create and assign).
 *
 * @param displayName
 */
export async function createTag(displayName: string): Promise<string> {
	const response = await davClient.customRequest('/systemtags', {
		method: 'POST',
		// An object body, see `assignTagToFile`.
		data: {
			name: displayName,
			userVisible: true,
			userAssignable: true,
			canAssign: true,
		},
	})
	const location = response.headers.get('content-location') ?? ''
	const match = location.match(/\/systemtags\/(\d+)/)
	if (match === null) {
		throw new Error('Tag created but Content-Location was missing or malformed')
	}
	return match[1]
}
