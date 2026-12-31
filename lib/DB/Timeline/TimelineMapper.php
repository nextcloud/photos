<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\DB\Timeline;

use OCA\Photos\Listener\OriginalDateTimeMetadataProvider;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\FilesMetadata\IFilesMetadataManager;
use OCP\IDBConnection;

class TimelineMapper {
	private const int SECONDS_PER_DAY = 86400;

	/**
	 * Shifts timestamps into positive values before dividing them, so that
	 * truncating division also rounds down the days before 1970.
	 */
	private const int DAY_SHIFT = 1000000;

	public function __construct(
		private readonly IDBConnection $connection,
		private readonly IFilesMetadataManager $filesMetadataManager,
	) {
	}

	/**
	 * Count files per calendar day of their capture time, falling back to
	 * their modification time, newest day first. Files in folders holding a
	 * .nomedia or .noimage file are not counted.
	 *
	 * @param int $storageId Numeric id of the storage holding the files
	 * @param list<string> $folderPaths Folder paths inside the storage, without trailing slash
	 * @param list<int> $mimetypeIds Mimetype ids of the counted files
	 * @param int $utcOffset Offset from UTC of the calendar days, in seconds
	 * @return list<array{day: string, count: int}>
	 */
	public function countFilesPerDay(int $storageId, array $folderPaths, array $mimetypeIds, int $utcOffset = 0): array {
		if ($folderPaths === [] || $mimetypeIds === []) {
			return [];
		}

		$qb = $this->connection->getQueryBuilder();
		$qb->from('filecache', 'file');

		$metadataQuery = $this->filesMetadataManager->getMetadataQuery($qb, 'file', 'fileid');
		$metadataQuery->joinIndex(OriginalDateTimeMetadataProvider::METADATA_KEY);
		$timestamp = $qb->func()->coalesce(
			$metadataQuery->getMetadataValueField(OriginalDateTimeMetadataProvider::METADATA_KEY),
			'file.mtime',
		);
		$shiftedTimestamp = '(' . (string)$timestamp . ' + ' . (self::DAY_SHIFT * self::SECONDS_PER_DAY + $utcOffset) . ')';
		$dayNumber = $qb->createFunction($this->integerDivision($shiftedTimestamp, self::SECONDS_PER_DAY));

		$inFolders = array_map(
			fn (string $path): string => $qb->expr()->like(
				'file.path',
				$qb->createNamedParameter($this->connection->escapeLikeParameter($path) . '/%'),
			),
			$folderPaths,
		);
		$outsideNomediaFolders = array_map(
			fn (string $path): string => $qb->expr()->notLike(
				'file.path',
				$qb->createNamedParameter($this->connection->escapeLikeParameter($path) . '/%'),
			),
			$this->findNomediaFolderPaths($storageId),
		);

		$qb->selectAlias($dayNumber, 'day_number')
			->selectAlias($qb->func()->count('file.fileid'), 'file_count')
			->where($qb->expr()->eq('file.storage', $qb->createNamedParameter($storageId, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->in('file.mimetype', $qb->createNamedParameter($mimetypeIds, IQueryBuilder::PARAM_INT_ARRAY)))
			->andWhere($qb->expr()->orX(...$inFolders))
			->groupBy($dayNumber)
			->orderBy('day_number', 'DESC');
		if ($outsideNomediaFolders !== []) {
			$qb->andWhere(...$outsideNomediaFolders);
		}

		$result = $qb->executeQuery();
		$days = [];
		while ($row = $result->fetch()) {
			$days[] = [
				'day' => gmdate('Y-m-d', ((int)$row['day_number'] - self::DAY_SHIFT) * self::SECONDS_PER_DAY),
				'count' => (int)$row['file_count'],
			];
		}
		$result->closeCursor();

		return $days;
	}

	/**
	 * Paths of the folders holding an empty .nomedia or .noimage file, which
	 * the timeline hides.
	 *
	 * @return list<string>
	 */
	private function findNomediaFolderPaths(int $storageId): array {
		$qb = $this->connection->getQueryBuilder();
		$qb->select('path')
			->from('filecache')
			->where($qb->expr()->eq('storage', $qb->createNamedParameter($storageId, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->in('name', $qb->createNamedParameter(['.nomedia', '.noimage'], IQueryBuilder::PARAM_STR_ARRAY)))
			->andWhere($qb->expr()->eq('size', $qb->createNamedParameter(0, IQueryBuilder::PARAM_INT)));

		$result = $qb->executeQuery();
		$paths = [];
		while (($path = $result->fetchOne()) !== false) {
			$paths[] = dirname((string)$path);
		}
		$result->closeCursor();

		return $paths;
	}

	/**
	 * SQL dividing a non-negative integer expression, rounding down.
	 */
	private function integerDivision(string $expression, int $divisor): string {
		return match ($this->connection->getDatabaseProvider()) {
			IDBConnection::PLATFORM_MYSQL, IDBConnection::PLATFORM_MARIADB => "$expression DIV $divisor",
			IDBConnection::PLATFORM_ORACLE => "FLOOR($expression / $divisor)",
			default => "$expression / $divisor",
		};
	}
}
