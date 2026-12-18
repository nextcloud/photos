<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Tests\DB;

use OCA\Photos\DB\FileSize;
use PHPUnit\Framework\Attributes\DataProvider;
use Test\TestCase;

class FileSizeTest extends TestCase {
	public static function rowProvider(): array {
		return [
			'encrypted file' => [['size' => '1048', 'encrypted' => '2', 'unencrypted_size' => '1024'], 1024],
			'unencrypted file' => [['size' => '1024', 'encrypted' => '0', 'unencrypted_size' => '0'], 1024],
			'no unencrypted size' => [['size' => '1048', 'encrypted' => '1', 'unencrypted_size' => null], 1048],
			'encrypted empty file' => [['size' => '8192', 'encrypted' => '1', 'unencrypted_size' => '0'], 0],
		];
	}

	#[DataProvider('rowProvider')]
	public function testFromRow(array $row, int $expected): void {
		$this->assertSame($expected, FileSize::fromRow($row));
	}
}
