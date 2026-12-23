<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Tests\AuditLog;

use OCA\Photos\AuditLog\Operation;
use PHPUnit\Framework\Attributes\DataProvider;
use Test\TestCase;

class OperationTest extends TestCase {
	public static function operationProvider(): array {
		return array_map(static fn (Operation $operation): array => [$operation], Operation::cases());
	}

	#[DataProvider('operationProvider')]
	public function testOperationIdIsValid(Operation $operation): void {
		$this->assertMatchesRegularExpression('/^photos\.[a-z][a-z0-9_]*\.[a-z][a-z0-9_]*$/', $operation->value);
	}

	public function testEventCarriesMessageParametersAndOperation(): void {
		$event = Operation::AlbumFileAdded->event('File %s of user %s was added to album %s', [
			'fileId' => 42,
			'fileOwner' => 'alice',
			'albumId' => 7,
		]);

		$this->assertSame('File %s of user %s was added to album %s', $event->getLogMessage());
		$this->assertSame(['fileId' => 42, 'fileOwner' => 'alice', 'albumId' => 7], $event->getParameters());
		$this->assertFalse($event->getObfuscateParameters());
		$this->assertSame('photos.album_file.added', $event->getOperation());
	}

	public function testNullParameterBecomesEmptyString(): void {
		$event = Operation::AlbumDeleted->event('Album %s (%s) of user %s was deleted', [
			'albumId' => 7,
			'albumName' => null,
			'owner' => null,
		]);

		$this->assertSame(['albumId' => 7, 'albumName' => '', 'owner' => ''], $event->getParameters());
	}
}
