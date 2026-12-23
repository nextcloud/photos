<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Tests\DB;

use OCA\Photos\DB\Timeline\TimelineMapper;
use OCA\Photos\Listener\OriginalDateTimeMetadataProvider;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\Files\IMimeTypeLoader;
use OCP\FilesMetadata\IFilesMetadataManager;
use OCP\IDBConnection;
use OCP\Server;
use PHPUnit\Framework\Attributes\Group;
use Test\TestCase;

#[Group('DB')]
class TimelineMapperTest extends TestCase {
	private const STORAGE_ID = -4242;
	private const OTHER_STORAGE_ID = -4243;
	// 2024-03-10 00:00:00 UTC
	private const DAY = 1710028800;

	private IDBConnection $connection;
	private IMimeTypeLoader $mimeLoader;
	private TimelineMapper $mapper;
	/** @var int[] */
	private array $createdFiles = [];

	protected function setUp(): void {
		parent::setUp();

		$this->connection = Server::get(IDBConnection::class);
		$this->mimeLoader = Server::get(IMimeTypeLoader::class);
		$this->mapper = new TimelineMapper($this->connection, Server::get(IFilesMetadataManager::class));
	}

	protected function tearDown(): void {
		foreach (['filecache' => 'fileid', 'files_metadata_index' => 'file_id'] as $table => $column) {
			$query = $this->connection->getQueryBuilder();
			$query->delete($table)
				->where($query->expr()->in($column, $query->createNamedParameter($this->createdFiles, IQueryBuilder::PARAM_INT_ARRAY)))
				->executeStatement();
		}
		$this->createdFiles = [];

		parent::tearDown();
	}

	private function createFile(string $path, ?int $takenAt, int $mtime = 0, string $mimetype = 'image/jpeg', int $storageId = self::STORAGE_ID, int $size = 10): void {
		$query = $this->connection->getQueryBuilder();
		$query->insert('filecache')
			->values([
				'storage' => $query->createNamedParameter($storageId, IQueryBuilder::PARAM_INT),
				'parent' => $query->createNamedParameter(-1, IQueryBuilder::PARAM_INT),
				'path' => $query->createNamedParameter($path),
				'path_hash' => $query->createNamedParameter(md5($path)),
				'name' => $query->createNamedParameter(basename($path)),
				'mimetype' => $query->createNamedParameter($this->mimeLoader->getId($mimetype), IQueryBuilder::PARAM_INT),
				'mimepart' => $query->createNamedParameter($this->mimeLoader->getId(explode('/', $mimetype)[0]), IQueryBuilder::PARAM_INT),
				'size' => $query->createNamedParameter($size, IQueryBuilder::PARAM_INT),
				'mtime' => $query->createNamedParameter($mtime, IQueryBuilder::PARAM_INT),
				'storage_mtime' => $query->createNamedParameter($mtime, IQueryBuilder::PARAM_INT),
				'permissions' => $query->createNamedParameter(31, IQueryBuilder::PARAM_INT),
				'etag' => $query->createNamedParameter('dummy'),
			]);
		$query->executeStatement();
		$fileId = $query->getLastInsertId();
		$this->createdFiles[] = $fileId;

		if ($takenAt !== null) {
			$query = $this->connection->getQueryBuilder();
			$query->insert('files_metadata_index')
				->values([
					'file_id' => $query->createNamedParameter($fileId, IQueryBuilder::PARAM_INT),
					'meta_key' => $query->createNamedParameter(OriginalDateTimeMetadataProvider::METADATA_KEY),
					'meta_value_int' => $query->createNamedParameter($takenAt, IQueryBuilder::PARAM_INT),
				])
				->executeStatement();
		}
	}

	/**
	 * @param list<string> $folders
	 * @param list<string> $mimetypes
	 */
	private function countFilesPerDay(array $folders = ['files/Photos'], array $mimetypes = ['image/jpeg', 'video/mp4'], int $utcOffset = 0): array {
		return $this->mapper->countFilesPerDay(
			self::STORAGE_ID,
			$folders,
			array_map($this->mimeLoader->getId(...), $mimetypes),
			$utcOffset,
		);
	}

	public function testCountsPerUtcDayNewestFirst(): void {
		$this->createFile('files/Photos/a.jpg', self::DAY);
		$this->createFile('files/Photos/b.jpg', self::DAY + 86399);
		$this->createFile('files/Photos/sub/c.mp4', self::DAY + 86400, mimetype: 'video/mp4');
		$this->createFile('files/Photos/d.jpg', self::DAY - 1);

		$this->assertSame([
			['day' => '2024-03-11', 'count' => 1],
			['day' => '2024-03-10', 'count' => 2],
			['day' => '2024-03-09', 'count' => 1],
		], $this->countFilesPerDay());
	}

	public function testFallsBackToModificationTime(): void {
		$this->createFile('files/Photos/a.jpg', null, self::DAY + 3600);
		$this->createFile('files/Photos/b.jpg', self::DAY - 3600, self::DAY + 3600);

		$this->assertSame([
			['day' => '2024-03-10', 'count' => 1],
			['day' => '2024-03-09', 'count' => 1],
		], $this->countFilesPerDay());
	}

	public function testCountsPerDayAtUtcOffset(): void {
		$this->createFile('files/Photos/a.jpg', self::DAY + 3600);
		$this->createFile('files/Photos/b.jpg', self::DAY - 3600);

		$this->assertSame([
			['day' => '2024-03-09', 'count' => 2],
		], $this->countFilesPerDay(utcOffset: -2 * 3600));
		$this->assertSame([
			['day' => '2024-03-10', 'count' => 2],
		], $this->countFilesPerDay(utcOffset: 2 * 3600));
	}

	public function testRoundsDownDaysBefore1970(): void {
		$this->createFile('files/Photos/a.jpg', -1);
		$this->createFile('files/Photos/b.jpg', -86400);
		$this->createFile('files/Photos/c.jpg', -86401);

		$this->assertSame([
			['day' => '1969-12-31', 'count' => 2],
			['day' => '1969-12-30', 'count' => 1],
		], $this->countFilesPerDay());
	}

	public function testOnlyCountsMatchingFiles(): void {
		$this->createFile('files/Photos/a.jpg', self::DAY);
		$this->createFile('files/Photos/b.mp4', self::DAY, mimetype: 'video/mp4');
		$this->createFile('files/Photos/notes.txt', self::DAY, mimetype: 'text/plain');
		$this->createFile('files/Photos2/c.jpg', self::DAY);
		$this->createFile('files/Other/d.jpg', self::DAY);
		$this->createFile('files/Photos/e.jpg', self::DAY, storageId: self::OTHER_STORAGE_ID);

		$this->assertSame([['day' => '2024-03-10', 'count' => 2]], $this->countFilesPerDay());
		$this->assertSame([['day' => '2024-03-10', 'count' => 1]], $this->countFilesPerDay(mimetypes: ['video/mp4']));
		$this->assertSame([['day' => '2024-03-10', 'count' => 3]], $this->countFilesPerDay(['files/Photos', 'files/Other']));
	}

	public function testSkipsFoldersHoldingNomediaFiles(): void {
		$this->createFile('files/Photos/a.jpg', self::DAY);
		$this->createFile('files/Photos/Screenshots/b.jpg', self::DAY);
		$this->createFile('files/Photos/Screenshots/.nomedia', null, mimetype: 'application/octet-stream', size: 0);
		$this->createFile('files/Photos/Memes/sub/c.jpg', self::DAY);
		$this->createFile('files/Photos/Memes/.noimage', null, mimetype: 'application/octet-stream', size: 0);
		$this->createFile('files/Photos/Kept/d.jpg', self::DAY);
		$this->createFile('files/Photos/Kept/.nomedia', null, mimetype: 'application/octet-stream', size: 5);

		$this->assertSame([['day' => '2024-03-10', 'count' => 2]], $this->countFilesPerDay());
	}

	public function testEscapesLikeWildcardsInFolders(): void {
		$this->createFile('files/100%/a.jpg', self::DAY);
		$this->createFile('files/100x/b.jpg', self::DAY);

		$this->assertSame([['day' => '2024-03-10', 'count' => 1]], $this->countFilesPerDay(['files/100%']));
	}

	public function testReturnsNothingWithoutFoldersOrMimetypes(): void {
		$this->createFile('files/Photos/a.jpg', self::DAY);

		$this->assertSame([], $this->countFilesPerDay([]));
		$this->assertSame([], $this->countFilesPerDay(mimetypes: []));
	}
}
