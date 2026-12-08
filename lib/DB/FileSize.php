<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\DB;

final class FileSize {
	/**
	 * The size of a file as served, from its filecache row
	 *
	 * For an encrypted file the size column holds the encrypted size, while
	 * downloads stream the decrypted content: pick the size the way
	 * OC\Files\FileInfo does, or the announced Content-Length is too long.
	 *
	 * @param array<string, mixed> $row filecache columns, at least size, encrypted and unencrypted_size
	 */
	public static function fromRow(array $row): int {
		if (!empty($row['encrypted']) && isset($row['unencrypted_size'])) {
			return (int)$row['unencrypted_size'];
		}
		return (int)$row['size'];
	}
}
