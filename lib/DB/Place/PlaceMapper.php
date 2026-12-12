<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2022 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\DB\Place;

use OCA\Photos\AppInfo\Application;
use OCA\Photos\DB\FileSize;
use OCA\Photos\Listener\PlaceMetadataProvider;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\Files\IMimeTypeLoader;
use OCP\Files\IRootFolder;
use OCP\Files\NotFoundException;
use OCP\FilesMetadata\IFilesMetadataManager;
use OCP\IDBConnection;

class PlaceMapper {
	public function __construct(
		private readonly IDBConnection $connection,
		private readonly IMimeTypeLoader $mimeTypeLoader,
		private readonly IRootFolder $rootFolder,
		private readonly IFilesMetadataManager $filesMetadataManager,
	) {
	}

	/** @return PlaceInfo[] */
	public function findPlacesForUser(string $userId): array {
		$storageId = $this->rootFolder
			->getUserFolder($userId)
			->getMountPoint()
			->getNumericStorageId();

		$mimetypes = array_map(fn ($mimetype) => $this->mimeTypeLoader->getId($mimetype), Application::IMAGE_MIMES);

		$qb = $this->connection->getQueryBuilder();
		$qb->from('filecache', 'file');
		$this->selectPlaceIdNameAndCountry($qb);
		$rows = $qb->where($qb->expr()->eq('file.storage', $qb->createNamedParameter($storageId, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->in('file.mimetype', $qb->createNamedParameter($mimetypes, IQueryBuilder::PARAM_INT_ARRAY)))
			->executeQuery()
			->fetchAll();

		return $this->placesFromRows($userId, $rows);
	}

	/** @return PlaceInfo */
	public function findPlaceForUser(string $userId, string $placeId): PlaceInfo {
		$storageId = $this->rootFolder
			->getUserFolder($userId)
			->getMountPoint()
			->getNumericStorageId();

		$mimetypes = array_map(fn ($mimetype) => $this->mimeTypeLoader->getId($mimetype), Application::IMAGE_MIMES);

		$qb = $this->connection->getQueryBuilder();
		$qb->from('filecache', 'file');
		$idColumn = $this->selectPlaceIdNameAndCountry($qb);
		$rows = $qb->where($qb->expr()->eq('file.storage', $qb->createNamedParameter($storageId, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->in('file.mimetype', $qb->createNamedParameter($mimetypes, IQueryBuilder::PARAM_INT_ARRAY)))
			->andWhere($qb->expr()->eq($idColumn, $qb->createNamedParameter($placeId)))
			->executeQuery()
			->fetchAll();

		$places = $this->placesFromRows($userId, $rows);
		if (count($places) !== 1) {
			throw new NotFoundException();
		}

		return $places[0];
	}

	/**
	 * Select the GeoNames id, display name and country of the files.
	 *
	 * @return string the place-id column, to filter on
	 */
	private function selectPlaceIdNameAndCountry(IQueryBuilder $qb): string {
		$metadataQuery = $this->filesMetadataManager->getMetadataQuery($qb, 'file', 'fileid');
		$idColumn = $metadataQuery->joinIndex(PlaceMetadataProvider::METADATA_KEY_ID, true) . '.meta_value_string';
		$nameColumn = $metadataQuery->joinIndex(PlaceMetadataProvider::METADATA_KEY) . '.meta_value_string';
		$countryColumn = $metadataQuery->joinIndex(PlaceMetadataProvider::METADATA_KEY_COUNTRY) . '.meta_value_string';

		$qb->selectAlias($idColumn, 'place_id')
			->selectAlias($nameColumn, 'place_name')
			->selectAlias($countryColumn, 'country')
			->groupBy($idColumn, $nameColumn, $countryColumn);

		return $idColumn;
	}

	/**
	 * One place per GeoNames id.
	 *
	 * Files reverse-geocoded before place ids were stored have none and are
	 * left out until metadata is regenerated.
	 *
	 * @param array<array{place_id: string, place_name: ?string, country: ?string}> $rows
	 * @return list<PlaceInfo>
	 */
	private function placesFromRows(string $userId, array $rows): array {
		$places = [];
		foreach ($rows as $row) {
			$placeId = (string)$row['place_id'];
			if ($placeId === '' || isset($places[$placeId])) {
				continue;
			}
			$places[$placeId] = new PlaceInfo(
				$userId,
				$placeId,
				(string)($row['place_name'] ?? ''),
				(string)($row['country'] ?? ''),
			);
		}

		return array_values($places);
	}

	/** @return PlaceFile[] */
	public function findFilesForUserAndPlace(string $userId, string $placeId) {
		$storageId = $this->rootFolder
			->getUserFolder($userId)
			->getMountPoint()
			->getNumericStorageId();

		$mimetypes = array_map(fn ($mimetype) => $this->mimeTypeLoader->getId($mimetype), Application::IMAGE_MIMES);

		$qb = $this->connection->getQueryBuilder();

		$rows = $qb->select('file.fileid', 'file.name', 'file.mimetype', 'file.size', 'file.unencrypted_size', 'file.encrypted', 'file.mtime', 'file.etag', 'meta_value_string')
			->from('filecache', 'file');
		$metadataQuery = $this->filesMetadataManager->getMetadataQuery($qb, 'file', 'fileid');
		$metadataQuery->joinIndex(PlaceMetadataProvider::METADATA_KEY_ID, true);
		$rows = $qb->where($qb->expr()->eq('file.storage', $qb->createNamedParameter($storageId, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->in('file.mimetype', $qb->createNamedParameter($mimetypes, IQueryBuilder::PARAM_INT_ARRAY)))
			->andWhere($qb->expr()->eq('meta_value_string', $qb->createNamedParameter($placeId)))
			->executeQuery()
			->fetchAll();

		return array_map(
			fn ($row): PlaceFile => new PlaceFile(
				(int)$row['fileid'],
				$row['name'],
				$this->mimeTypeLoader->getMimetypeById($row['mimetype']),
				FileSize::fromRow($row),
				(int)$row['mtime'],
				$row['etag'],
				$row['meta_value_string']
			),
			$rows,
		);
	}

	public function findFileForUserAndPlace(string $userId, string $placeId, string $fileId, string $fileName): PlaceFile {
		$storageId = $this->rootFolder
			->getUserFolder($userId)
			->getMountPoint()
			->getNumericStorageId();

		$mimetypes = array_map(fn ($mimetype) => $this->mimeTypeLoader->getId($mimetype), Application::IMAGE_MIMES);

		$qb = $this->connection->getQueryBuilder();

		$rows = $qb->select('file.fileid', 'file.name', 'file.mimetype', 'file.size', 'file.unencrypted_size', 'file.encrypted', 'file.mtime', 'file.etag', 'meta_value_string')
			->from('filecache', 'file');
		$metadataQuery = $this->filesMetadataManager->getMetadataQuery($qb, 'file', 'fileid');
		$metadataQuery->joinIndex(PlaceMetadataProvider::METADATA_KEY_ID, true);
		$rows = $qb->where($qb->expr()->eq('file.storage', $qb->createNamedParameter($storageId, IQueryBuilder::PARAM_INT)))
			->andWhere($qb->expr()->eq('file.fileid', $qb->createNamedParameter($fileId)))
			->andWhere($qb->expr()->eq('file.name', $qb->createNamedParameter($fileName)))
			->andWhere($qb->expr()->in('file.mimetype', $qb->createNamedParameter($mimetypes, IQueryBuilder::PARAM_INT_ARRAY)))
			->andWhere($qb->expr()->eq('meta_value_string', $qb->createNamedParameter($placeId)))
			->executeQuery()
			->fetchAll();

		if (count($rows) !== 1) {
			throw new NotFoundException();
		}

		return new PlaceFile(
			(int)$rows[0]['fileid'],
			$rows[0]['name'],
			$this->mimeTypeLoader->getMimetypeById($rows[0]['mimetype']),
			FileSize::fromRow($rows[0]),
			(int)$rows[0]['mtime'],
			$rows[0]['etag'],
			$rows[0]['meta_value_string']
		);
	}
}
