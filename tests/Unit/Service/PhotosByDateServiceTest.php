<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Tests\Service;

use OCA\Photos\Listener\OriginalDateTimeMetadataProvider;
use OCA\Photos\Service\PhotosByDateService;
use OCA\Photos\Service\UserConfigService;
use OCP\Files\File;
use OCP\Files\Folder;
use OCP\Files\IRootFolder;
use OCP\Files\IUserFolder;
use OCP\Files\NotFoundException;
use OCP\IUser;
use PHPUnit\Framework\MockObject\MockObject;
use Test\TestCase;

class PhotosByDateServiceTest extends TestCase {
	private IUser&MockObject $user;
	private IUserFolder&MockObject $userFolder;
	private UserConfigService&MockObject $userConfig;
	private PhotosByDateService $service;

	protected function setUp(): void {
		parent::setUp();

		$this->user = $this->createMock(IUser::class);
		$this->user->method('getUID')->willReturn('alice');

		$this->userFolder = $this->createMock(IUserFolder::class);
		$this->userFolder->method('getRelativePath')->willReturnCallback(fn (string $path) => substr($path, strlen('/alice/files')));
		$rootFolder = $this->createMock(IRootFolder::class);
		$rootFolder->method('getUserFolder')->with('alice')->willReturn($this->userFolder);

		$this->userConfig = $this->createMock(UserConfigService::class);

		$this->service = new PhotosByDateService($rootFolder, $this->userConfig);
	}

	private function photo(int $id, string $path, int $takenAt): File&MockObject {
		$file = $this->createMock(File::class);
		$file->method('getId')->willReturn($id);
		$file->method('getPath')->willReturn('/alice/files' . $path);
		$file->method('getName')->willReturn(basename($path));
		$file->method('getMimetype')->willReturn('image/jpeg');
		$file->method('getEtag')->willReturn('etag' . $id);
		$file->method('getMetadata')->willReturn([OriginalDateTimeMetadataProvider::METADATA_KEY => $takenAt]);
		return $file;
	}

	public function testGetPhotosTakenBetweenSortsAndMergesSourceFolders(): void {
		$this->userConfig->method('getConfigForUser')->with('alice', 'photosSourceFolders')->willReturn('["/Photos","/Photos/Events","/Missing"]');

		$late = $this->photo(2, '/Photos/Events/b.jpg', 200);
		$photos = $this->createMock(Folder::class);
		$photos->method('search')->willReturn([$late, $this->photo(1, '/Photos/a.jpg', 100)]);
		$events = $this->createMock(Folder::class);
		$events->method('search')->willReturn([$late]);
		$this->userFolder->method('get')->willReturnCallback(fn (string $path) => match ($path) {
			'/Photos' => $photos,
			'/Photos/Events' => $events,
			default => throw new NotFoundException(),
		});

		$this->assertSame([
			['fileid' => 1, 'filename' => '/Photos/a.jpg', 'basename' => 'a.jpg', 'mime' => 'image/jpeg', 'etag' => 'etag1', 'takenAt' => 100],
			['fileid' => 2, 'filename' => '/Photos/Events/b.jpg', 'basename' => 'b.jpg', 'mime' => 'image/jpeg', 'etag' => 'etag2', 'takenAt' => 200],
		], $this->service->getPhotosTakenBetween($this->user, 0, 1000));
	}

	public function testGetPhotosTakenBetweenSearchesTheTimeRange(): void {
		$this->userConfig->method('getConfigForUser')->willReturn('["/Photos"]');
		$photos = $this->createMock(Folder::class);
		$this->userFolder->method('get')->willReturn($photos);

		$photos->expects($this->once())
			->method('search')
			->willReturnCallback(function ($query) {
				$comparisons = $query->getSearchOperation()->getArguments();
				$this->assertSame([OriginalDateTimeMetadataProvider::METADATA_KEY, 'gte', 100], [$comparisons[1]->getField(), $comparisons[1]->getType(), $comparisons[1]->getValue()]);
				$this->assertSame([OriginalDateTimeMetadataProvider::METADATA_KEY, 'lt', 200], [$comparisons[2]->getField(), $comparisons[2]->getType(), $comparisons[2]->getValue()]);
				return [];
			});

		$this->assertSame([], $this->service->getPhotosTakenBetween($this->user, 100, 200));
	}
}
