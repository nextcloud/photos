<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Tests\DB;

use OCA\Photos\DB\Place\PlaceInfo;
use OCA\Photos\DB\Place\PlaceMapper;
use OCA\Photos\Listener\PlaceMetadataProvider;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\Files\IMimeTypeLoader;
use OCP\Files\IRootFolder;
use OCP\Files\IUserFolder;
use OCP\Files\Mount\IMountPoint;
use OCP\Files\NotFoundException;
use OCP\FilesMetadata\IFilesMetadataManager;
use OCP\IDBConnection;
use OCP\Server;
use PHPUnit\Framework\Attributes\Group;
use Test\TestCase;

#[Group('DB')]
class PlaceMapperTest extends TestCase {
	private const STORAGE_ID = -4242;

	private IDBConnection $connection;
	private IMimeTypeLoader $mimeLoader;
	private PlaceMapper $mapper;
	/** @var int[] */
	private array $createdFiles = [];

	protected function setUp(): void {
		parent::setUp();

		$this->connection = Server::get(IDBConnection::class);
		$this->mimeLoader = Server::get(IMimeTypeLoader::class);

		$mountPoint = $this->createMock(IMountPoint::class);
		$mountPoint->method('getNumericStorageId')->willReturn(self::STORAGE_ID);
		$userFolder = $this->createMock(IUserFolder::class);
		$userFolder->method('getMountPoint')->willReturn($mountPoint);
		$rootFolder = $this->createMock(IRootFolder::class);
		$rootFolder->method('getUserFolder')->with('user1')->willReturn($userFolder);

		$this->mapper = new PlaceMapper(
			$this->connection,
			$this->mimeLoader,
			$rootFolder,
			Server::get(IFilesMetadataManager::class),
		);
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

	private function createPhoto(string $placeId, string $placeName, ?string $country): void {
		$name = 'photo' . count($this->createdFiles) . '.jpg';
		$query = $this->connection->getQueryBuilder();
		$query->insert('filecache')
			->values([
				'storage' => $query->createNamedParameter(self::STORAGE_ID, IQueryBuilder::PARAM_INT),
				'parent' => $query->createNamedParameter(-1, IQueryBuilder::PARAM_INT),
				'path' => $query->createNamedParameter('files/' . $name),
				'path_hash' => $query->createNamedParameter(md5('files/' . $name)),
				'name' => $query->createNamedParameter($name),
				'mimetype' => $query->createNamedParameter($this->mimeLoader->getId('image/jpeg'), IQueryBuilder::PARAM_INT),
				'mimepart' => $query->createNamedParameter($this->mimeLoader->getId('image'), IQueryBuilder::PARAM_INT),
				'size' => $query->createNamedParameter(10, IQueryBuilder::PARAM_INT),
				'mtime' => $query->createNamedParameter(10000, IQueryBuilder::PARAM_INT),
				'storage_mtime' => $query->createNamedParameter(10000, IQueryBuilder::PARAM_INT),
				'permissions' => $query->createNamedParameter(31, IQueryBuilder::PARAM_INT),
				'etag' => $query->createNamedParameter('dummy'),
			]);
		$query->executeStatement();
		$fileId = $query->getLastInsertId();
		$this->createdFiles[] = $fileId;

		$metadata = [
			PlaceMetadataProvider::METADATA_KEY_ID => $placeId,
			PlaceMetadataProvider::METADATA_KEY => $placeName,
		];
		if ($country !== null) {
			$metadata[PlaceMetadataProvider::METADATA_KEY_COUNTRY] = $country;
		}
		foreach ($metadata as $key => $value) {
			$query = $this->connection->getQueryBuilder();
			$query->insert('files_metadata_index')
				->values([
					'file_id' => $query->createNamedParameter($fileId, IQueryBuilder::PARAM_INT),
					'meta_key' => $query->createNamedParameter($key),
					'meta_value_string' => $query->createNamedParameter($value),
				])
				->executeStatement();
		}
	}

	/**
	 * @param PlaceInfo[] $places
	 * @return array<string, array{name: string, country: string}>
	 */
	private static function byPlaceId(array $places): array {
		$byId = [];
		foreach ($places as $place) {
			$byId[$place->getPlaceId()] = [
				'name' => $place->getPlace(),
				'country' => $place->getCountryCode(),
			];
		}
		ksort($byId);
		return $byId;
	}

	public function testListsOnePlacePerGeoNamesId(): void {
		$this->createPhoto('2509954', 'Valencia', 'ES');
		$this->createPhoto('2509954', 'Valencia', 'ES');
		$this->createPhoto('3625549', 'Valencia', 'VE');
		$this->createPhoto('2950159', 'Berlin', 'DE');
		$this->createPhoto('2970761', 'Vanves', null);

		$this->assertSame(
			[
				'2509954' => ['name' => 'Valencia', 'country' => 'ES'],
				'2950159' => ['name' => 'Berlin', 'country' => 'DE'],
				'2970761' => ['name' => 'Vanves', 'country' => ''],
				'3625549' => ['name' => 'Valencia', 'country' => 'VE'],
			],
			self::byPlaceId($this->mapper->findPlacesForUser('user1')),
		);
	}

	public function testIgnoresPhotosWithoutAPlaceId(): void {
		$name = 'legacy.jpg';
		$query = $this->connection->getQueryBuilder();
		$query->insert('filecache')
			->values([
				'storage' => $query->createNamedParameter(self::STORAGE_ID, IQueryBuilder::PARAM_INT),
				'parent' => $query->createNamedParameter(-1, IQueryBuilder::PARAM_INT),
				'path' => $query->createNamedParameter('files/' . $name),
				'path_hash' => $query->createNamedParameter(md5('files/' . $name)),
				'name' => $query->createNamedParameter($name),
				'mimetype' => $query->createNamedParameter($this->mimeLoader->getId('image/jpeg'), IQueryBuilder::PARAM_INT),
				'mimepart' => $query->createNamedParameter($this->mimeLoader->getId('image'), IQueryBuilder::PARAM_INT),
				'size' => $query->createNamedParameter(10, IQueryBuilder::PARAM_INT),
				'mtime' => $query->createNamedParameter(10000, IQueryBuilder::PARAM_INT),
				'storage_mtime' => $query->createNamedParameter(10000, IQueryBuilder::PARAM_INT),
				'permissions' => $query->createNamedParameter(31, IQueryBuilder::PARAM_INT),
				'etag' => $query->createNamedParameter('dummy'),
			])
			->executeStatement();
		$fileId = $query->getLastInsertId();
		$this->createdFiles[] = $fileId;

		$query = $this->connection->getQueryBuilder();
		$query->insert('files_metadata_index')
			->values([
				'file_id' => $query->createNamedParameter($fileId, IQueryBuilder::PARAM_INT),
				'meta_key' => $query->createNamedParameter(PlaceMetadataProvider::METADATA_KEY),
				'meta_value_string' => $query->createNamedParameter('Paris'),
			])
			->executeStatement();

		$this->createPhoto('2950159', 'Berlin', 'DE');

		$places = $this->mapper->findPlacesForUser('user1');
		$this->assertCount(1, $places);
		$this->assertSame('2950159', $places[0]->getPlaceId());
	}

	public function testFindsAPlaceByItsId(): void {
		$this->createPhoto('2509954', 'Valencia', 'ES');
		$this->createPhoto('3625549', 'Valencia', 'VE');

		$place = $this->mapper->findPlaceForUser('user1', '2509954');

		$this->assertSame('2509954', $place->getPlaceId());
		$this->assertSame('Valencia', $place->getPlace());
		$this->assertSame('ES', $place->getCountryCode());
	}

	public function testDoesNotFindAPlaceWithoutPhotos(): void {
		$this->createPhoto('2509954', 'Valencia', 'ES');

		$this->expectException(NotFoundException::class);
		$this->mapper->findPlaceForUser('user1', '2950159');
	}
}
