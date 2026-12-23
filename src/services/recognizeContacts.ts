/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { AxiosResponse } from '@nextcloud/axios'
import type { OCSResponse } from '@nextcloud/typings/ocs'
import type { Collection } from './collectionFetcher.ts'

import { getCurrentUser } from '@nextcloud/auth'
import axios from '@nextcloud/axios'
import { getCapabilities } from '@nextcloud/capabilities'
import { generateOcsUrl } from '@nextcloud/router'
import he from 'he'
import { davClient } from './DavClient.ts'

/** A contact of one of the address books of the account, as recognize sees it. */
export type RecognizeContact = {
	uid: string
	/** URI of the address book holding the contact */
	addressBook: string
	addressBookName: string
	displayName: string
	hasPhoto: boolean
	/** The address book cannot be written to, so the contact cannot receive a photo */
	readOnly: boolean
	/** Page of the contact in the Contacts app, null when that app is not available */
	url: string | null
	photoUrl: string | null
}

/** A contact found in the address books of the account, with what linking it needs. */
export type ContactSearchResult = Pick<RecognizeContact, 'uid' | 'addressBook' | 'addressBookName' | 'displayName' | 'photoUrl'>

/** How a person relates to a contact. */
export type FaceContactLink = {
	/** Who made the link, null when the person was never linked */
	linkSource: 'auto' | 'manual' | null
	/** The linked contact, null when the person is not linked or the contact is gone */
	contact: RecognizeContact | null
}

/** A person as the recognize contact API returns it. */
export type RecognizeFace = {
	id: number
	title: string
	/** Name of the person on the recognize WebDAV endpoint */
	name: string
	linkSource: 'auto' | 'manual' | null
	contact: RecognizeContact | null
}

const API_BASE = '/apps/recognize/api/v1'

const NS_DAV = 'DAV:'
const NS_CARDDAV = 'urn:ietf:params:xml:ns:carddav'
const NS_NEXTCLOUD = 'http://nextcloud.com/ns'

// Address books the server or an app generates. Recognize only links contacts of the account's own and shared address books.
const GENERATED_ADDRESS_BOOK = /^z-(server|app)-generated--/

/**
 * Whether the installed recognize can link people to contacts.
 */
export function isContactLinkingAvailable(): boolean {
	const capabilities = getCapabilities() as { recognize?: { faces?: { contactLinking?: boolean } } }
	return capabilities?.recognize?.faces?.contactLinking === true
}

/**
 * The contact a person is linked to, read from the WebDAV listing of the faces.
 *
 * @param face - The person
 */
export function parseFaceContact(face: Collection): FaceContactLink {
	const raw = (face.attributes as Record<string, unknown>)['face-contact']
	if (typeof raw !== 'string' || raw === '') {
		return { linkSource: null, contact: null }
	}
	try {
		const parsed = JSON.parse(he.decode(raw)) as Partial<FaceContactLink>
		return {
			linkSource: parsed.linkSource ?? null,
			contact: parsed.contact ?? null,
		}
	} catch {
		return { linkSource: null, contact: null }
	}
}

/**
 * The id recognize gave a person, read from the WebDAV listing of the faces.
 *
 * @param face - The person
 */
export function getFaceClusterId(face: Collection): number | null {
	const raw = (face.attributes as Record<string, unknown>)['face-cluster-id']
	const id = Number(raw)
	return raw !== undefined && raw !== '' && Number.isInteger(id) ? id : null
}

/**
 * @param value - Text to put into an XML document
 */
function escapeXml(value: string): string {
	return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/**
 * Send a WebDAV request and parse the multistatus it answers with.
 *
 * @param path - Path below the dav endpoint
 * @param method - PROPFIND or REPORT
 * @param data - The request document
 */
async function davMultistatus(path: string, method: string, data: string): Promise<Element[]> {
	const response = await davClient.customRequest(path, {
		method,
		headers: { Depth: '1', 'Content-Type': 'application/xml; charset=utf-8' },
		data,
	})
	const document = new DOMParser().parseFromString(await response.text(), 'application/xml')
	return elementsNamed(document, 'response')
}

/**
 * The descendants with the given local name, whatever prefix the server gave their namespace.
 *
 * @param parent - Where to look
 * @param localName - Name of the elements without prefix
 */
function elementsNamed(parent: Document | Element, localName: string): Element[] {
	return [...parent.getElementsByTagName('*')].filter((element) => element.localName === localName)
}

/**
 * Read one property of a vCard.
 *
 * @param vCard - The card data
 * @param name - Name of the property, such as FN
 */
function readVCardProperty(vCard: string, name: string): string {
	// Long lines are folded: a line break followed by a space or tab continues the line
	const unfolded = vCard.replace(/\r?\n[ \t]/g, '')
	const match = unfolded.match(new RegExp(`^(?:[^.:;\\r\\n]+\\.)?${name}(?:;[^:\\r\\n]*)?:(.*)$`, 'im'))
	if (match === null) {
		return ''
	}
	return match[1].trim().replace(/\\n/gi, ' ').replace(/\\([,;\\])/g, '$1')
}

/**
 * Search the contacts of the account by name or email address, through CardDAV.
 *
 * @param search - Part of the name or email, empty for the first contacts
 * @param limit - Maximum number of contacts
 */
export async function searchContacts(search: string, limit: number = 50): Promise<ContactSearchResult[]> {
	const root = `/addressbooks/users/${getCurrentUser()?.uid}/`

	const collections = await davMultistatus(root, 'PROPFIND', `<?xml version="1.0"?>
		<d:propfind xmlns:d="${NS_DAV}">
			<d:prop><d:displayname /><d:resourcetype /></d:prop>
		</d:propfind>`)
	const addressBooks = collections
		.filter((collection) => elementsNamed(collection, 'addressbook').length > 0)
		.map((collection) => {
			const href = elementsNamed(collection, 'href')[0]?.textContent ?? ''
			const uri = decodeURIComponent(href.replace(/\/$/, '').split('/').pop() ?? '')
			return { uri, name: elementsNamed(collection, 'displayname')[0]?.textContent || uri }
		})
		.filter((addressBook) => addressBook.uri !== '' && !GENERATED_ADDRESS_BOOK.test(addressBook.uri))

	const filter = search === ''
		? '<card:filter />'
		: `<card:filter test="anyof">${['FN', 'EMAIL'].map((property) => `
				<card:prop-filter name="${property}">
					<card:text-match collation="i;unicode-casemap" match-type="contains">${escapeXml(search)}</card:text-match>
				</card:prop-filter>`).join('')}
			</card:filter>`

	const results = await Promise.all(addressBooks.map(async (addressBook) => {
		const cards = await davMultistatus(`${root}${encodeURIComponent(addressBook.uri)}/`, 'REPORT', `<?xml version="1.0"?>
			<card:addressbook-query xmlns:d="${NS_DAV}" xmlns:card="${NS_CARDDAV}" xmlns:nc="${NS_NEXTCLOUD}">
				<d:prop>
					<nc:has-photo />
					<card:address-data><card:prop name="FN" /><card:prop name="UID" /></card:address-data>
				</d:prop>
				${filter}
				<card:limit><card:nresults>${limit}</card:nresults></card:limit>
			</card:addressbook-query>`)

		return cards.map((card): ContactSearchResult => {
			const href = elementsNamed(card, 'href')[0]?.textContent ?? ''
			const vCard = elementsNamed(card, 'address-data')[0]?.textContent ?? ''
			const hasPhoto = elementsNamed(card, 'has-photo')[0]?.textContent
			const uid = readVCardProperty(vCard, 'UID')
			return {
				uid,
				addressBook: addressBook.uri,
				addressBookName: addressBook.name,
				displayName: readVCardProperty(vCard, 'FN') || uid,
				photoUrl: hasPhoto === 'true' || hasPhoto === '1' ? `${window.location.origin}${href}?photo` : null,
			}
		})
	}))

	return results
		.flat()
		.filter((contact) => contact.uid !== '')
		.sort((a, b) => a.displayName.localeCompare(b.displayName))
		.slice(0, limit)
}

/**
 * Link a person to a contact.
 *
 * @param clusterId - Id of the person
 * @param contact - The contact to link
 */
export async function linkFaceToContact(clusterId: number, contact: Pick<RecognizeContact, 'addressBook' | 'uid'>): Promise<RecognizeFace> {
	const response = await axios.put(generateOcsUrl(`${API_BASE}/faces/{clusterId}/contact`, { clusterId }), {
		addressBook: contact.addressBook,
		uid: contact.uid,
	}) as AxiosResponse<OCSResponse<RecognizeFace>>
	return response.data.ocs.data
}

/**
 * Remove the link between a person and their contact. The person is not linked again automatically.
 *
 * @param clusterId - Id of the person
 */
export async function unlinkFace(clusterId: number): Promise<RecognizeFace> {
	const response = await axios.delete(generateOcsUrl(`${API_BASE}/faces/{clusterId}/contact`, { clusterId })) as AxiosResponse<OCSResponse<RecognizeFace>>
	return response.data.ocs.data
}
