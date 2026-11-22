<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Tests\Filters;

use OCA\Photos\Filters\FiltersManager;
use OCA\Photos\Service\UserConfigService;
use OCP\Files\IMimeTypeLoader;
use OCP\Files\IRootFolder;
use OCP\Files\IUserFolder;
use OCP\Files\Node;
use OCP\Files\Search\ISearchQuery;
use OCP\Files\Storage\ISharedStorage;
use OCP\Files\Storage\IStorage;
use OCP\FilesMetadata\IFilesMetadataManager;
use OCP\IUser;
use OCP\IUserManager; 
use OCP\Share\IShare;
use OCP\SystemTag\ISystemTagManager;
use Test\TestCase;

class FiltersManagerTest extends TestCase {
	private IRootFolder $rootFolder;
	private UserConfigService $userConfigService;
	private IUserManager $userManager;
	private IUser $alice;
	private FiltersManager $filtersManager;

	protected function setUp(): void {
		parent::setUp();

		$this->rootFolder = $this->createMock(IRootFolder::class);
		$this->userConfigService = $this->createMock(UserConfigService::class);
		$this->alice = $this->createMock(IUser::class);
		$this->userManager = $this->createMock(IUserManager::class);
		$this->userManager->method('get')
			->willReturnCallback(fn (string $userId) => $userId === 'alice' ? $this->alice : null);

		$this->filtersManager = new FiltersManager(
			$this->rootFolder,
			$this->createMock(IMimeTypeLoader::class),
			$this->userConfigService,
			$this->userManager,
			$this->createMock(ISystemTagManager::class),
			$this->createMock(IFilesMetadataManager::class),
		);
	}

	public function testIsDownloadAllowedForFileOutsideAnyShare(): void {
		$storage = $this->createMock(IStorage::class);
		$storage->method('instanceOfStorage')->with(ISharedStorage::class)->willReturn(false);

		$this->assertTrue($this->filtersManager->isDownloadAllowed($this->nodeWithStorage($storage)));
	}

	public function testIsDownloadAllowedWhenTheShareGrantsDownload(): void {
		$this->assertTrue($this->filtersManager->isDownloadAllowed($this->receivedShareNode(true)));
	}

	public function testIsDownloadDeniedWhenTheShareForbidsDownload(): void {
		$this->assertFalse($this->filtersManager->isDownloadAllowed($this->receivedShareNode(false)));
	}

	public function testGetFilesBasedOnFiltersDropsDownloadRestrictedReceivedShares(): void {
		$ownStorage = $this->createMock(IStorage::class);
		$ownStorage->method('instanceOfStorage')->with(ISharedStorage::class)->willReturn(false);

		$ownFile = $this->searchResult(10, 'own.jpg', $ownStorage);
		$restricted = $this->searchResult(20, 'restricted.jpg', $this->sharedStorage(false));

		$userFolder = $this->createMock(IUserFolder::class);
		$userFolder->method('search')->willReturn([$ownFile, $restricted]);
		$this->rootFolder->method('getUserFolder')->with('alice')->willReturn($userFolder);
		$this->userConfigService->method('getConfigForUser')
			->with('alice', 'photosSourceFolders')
			->willReturn('["/Photos"]');

		$result = $this->filtersManager->getFilesBasedOnFilters('alice', ['name' => ['jpg']]);

		$this->assertCount(1, $result);
		$this->assertSame(10, $result[0]->getFileId());
	}

	public function testGetFilesBasedOnFiltersSearchesAsTheUser(): void {
		$this->userConfigService->method('getConfigForUser')->willReturn('["/Photos"]');

		$userFolder = $this->createMock(IUserFolder::class);
		$userFolder->expects($this->once())
			->method('search')
			->with($this->callback(fn (ISearchQuery $query) => $query->getUser() === $this->alice))
			->willReturn([]);
		$this->rootFolder->method('getUserFolder')->with('alice')->willReturn($userFolder);

		$this->filtersManager->getFilesBasedOnFilters('alice', ['name' => ['jpg']]);
	}

	public function testGetFilesBasedOnFiltersFindsNothingForAMissingUser(): void {
		$this->rootFolder->expects($this->never())->method('getUserFolder');

		$this->assertSame([], $this->filtersManager->getFilesBasedOnFilters('ghost', ['tags' => ['1']]));
	}

	public function testGetFilesBasedOnFiltersReturnsEachFileOnce(): void {
		$storage = $this->createMock(IStorage::class);
		$storage->method('instanceOfStorage')->with(ISharedStorage::class)->willReturn(false);

		$userFolder = $this->createMock(IUserFolder::class);
		$userFolder->method('search')->willReturn([
			$this->searchResult(10, 'dog_on_beach.jpg', $storage),
			$this->searchResult(10, 'dog_on_beach.jpg', $storage),
			$this->searchResult(20, 'dog.jpg', $storage),
		]);
		$this->rootFolder->method('getUserFolder')->with('alice')->willReturn($userFolder);
		$this->userConfigService->method('getConfigForUser')->willReturn('["/Photos"]');

		$result = $this->filtersManager->getFilesBasedOnFilters('alice', ['name' => ['dog']]);

		$this->assertSame([10, 20], array_map(fn ($file) => $file->getFileId(), $result));
	}

	public function testGetFilesBasedOnFiltersKeepsAFileReachableThroughAnAllowedMount(): void {
		$userFolder = $this->createMock(IUserFolder::class);
		$userFolder->method('search')->willReturn([
			$this->searchResult(10, 'shared.jpg', $this->sharedStorage(false)),
			$this->searchResult(10, 'shared.jpg', $this->sharedStorage(true)),
		]);
		$this->rootFolder->method('getUserFolder')->with('alice')->willReturn($userFolder);
		$this->userConfigService->method('getConfigForUser')->willReturn('["/Photos"]');

		$result = $this->filtersManager->getFilesBasedOnFilters('alice', ['name' => ['shared']]);

		$this->assertSame([10], array_map(fn ($file) => $file->getFileId(), $result));
	}

	private function nodeWithStorage(IStorage $storage): Node {
		$node = $this->createMock(Node::class);
		$node->method('getStorage')->willReturn($storage);
		return $node;
	}

	private function receivedShareNode(bool $canDownload): Node {
		return $this->nodeWithStorage($this->sharedStorage($canDownload));
	}

	private function sharedStorage(bool $canDownload): ISharedStorage {
		$share = $this->createMock(IShare::class);
		$share->method('canDownload')->willReturn($canDownload);

		$storage = $this->createMock(ISharedStorage::class);
		$storage->method('instanceOfStorage')->with(ISharedStorage::class)->willReturn(true);
		$storage->method('getShare')->willReturn($share);
		return $storage;
	}

	private function searchResult(int $id, string $name, IStorage $storage): Node {
		$node = $this->createMock(Node::class);
		$node->method('getId')->willReturn($id);
		$node->method('getName')->willReturn($name);
		$node->method('getMimetype')->willReturn('image/jpeg');
		$node->method('getSize')->willReturn(1024);
		$node->method('getMTime')->willReturn(0);
		$node->method('getEtag')->willReturn('etag');
		$node->method('getStorage')->willReturn($storage);
		return $node;
	}
}
