<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\AuditLog;

use OCP\Log\Audit\CriticalActionPerformedEvent;

/**
 * Operations reported to the admin audit log.
 */
enum Operation: string {
	case AlbumCreated = 'photos.album.created';
	case AlbumDeleted = 'photos.album.deleted';
	case AlbumCollaboratorAdded = 'photos.album_collaborator.added';
	case AlbumCollaboratorRemoved = 'photos.album_collaborator.removed';
	case AlbumFileAdded = 'photos.album_file.added';
	case AlbumFileRemoved = 'photos.album_file.removed';
	case SharedAlbumLeft = 'photos.shared_album.left';
	case PublicAlbumAccessed = 'photos.public_album.accessed';

	/**
	 * Builds the audit event. Null parameters are logged as empty strings, as admin_audit drops entries with null parameters.
	 *
	 * @param array<string, string|int|null> $parameters named scalar parameters
	 */
	public function event(string $message, array $parameters = []): CriticalActionPerformedEvent {
		$parameters = array_map(static fn (string|int|null $value): string|int => $value ?? '', $parameters);
		return new CriticalActionPerformedEvent($message, $parameters, false, $this->value);
	}
}
