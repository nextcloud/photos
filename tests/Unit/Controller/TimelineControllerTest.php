<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Tests\Controller;

use OCA\Photos\AppInfo\Application;
use OCA\Photos\Controller\TimelineController;
use OCA\Photos\DB\Timeline\TimelineMapper;
use OCA\Photos\Service\UserConfigService;
use OCP\AppFramework\OCS\OCSBadRequestException;
use OCP\AppFramework\OCS\OCSForbiddenException;
use OCP\Files\IMimeTypeLoader;
use OCP\Files\IRootFolder;
use OCP\Files\IUserFolder;
use OCP\Files\Mount\IMountPoint;
use OCP\IDateTimeZone;
use OCP\IRequest;
use OCP\IUser;
use OCP\IUserSession;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use Test\TestCase;

class TimelineControllerTest extends TestCase {
	private IUserSession&MockObject $userSession;
	private TimelineMapper&MockObject $timelineMapper;
	private IDateTimeZone&MockObject $dateTimeZone;
	private TimelineController $controller;
	private string $sourceFolders = '["/Photos"]';
	private string $timeZone = 'UTC';

	protected function setUp(): void {
		parent::setUp();

		$user = $this->createMock(IUser::class);
		$user->method('getUID')->willReturn('alice');
		$this->userSession = $this->createMock(IUserSession::class);
		$this->userSession->method('getUser')->willReturn($user);

		$mountPoint = $this->createMock(IMountPoint::class);
		$mountPoint->method('getNumericStorageId')->willReturn(7);
		$userFolder = $this->createMock(IUserFolder::class);
		$userFolder->method('getMountPoint')->willReturn($mountPoint);
		$rootFolder = $this->createMock(IRootFolder::class);
		$rootFolder->method('getUserFolder')->with('alice')->willReturn($userFolder);

		$mimeTypeLoader = $this->createMock(IMimeTypeLoader::class);
		$mimeTypeLoader->method('exists')->willReturnCallback(fn (string $mimetype): bool => $mimetype !== 'image/heic');
		$mimeTypeLoader->method('getId')->willReturnCallback(crc32(...));

		$userConfigService = $this->createMock(UserConfigService::class);
		$userConfigService->method('getConfigForUser')
			->with('alice', 'photosSourceFolders')
			->willReturnCallback(fn (): string => $this->sourceFolders);

		$this->timelineMapper = $this->createMock(TimelineMapper::class);

		$this->dateTimeZone = $this->createMock(IDateTimeZone::class);
		$this->dateTimeZone->method('getTimeZone')
			->with(false, 'alice')
			->willReturnCallback(fn (): \DateTimeZone => new \DateTimeZone($this->timeZone));

		$this->controller = new TimelineController(
			$this->createMock(IRequest::class),
			$this->userSession,
			$rootFolder,
			$mimeTypeLoader,
			$userConfigService,
			$this->timelineMapper,
			$this->dateTimeZone,
		);
	}

	public static function dataMediaType(): array {
		return [
			['all', [...Application::IMAGE_MIMES, ...Application::VIDEO_MIMES]],
			['photos', Application::IMAGE_MIMES],
			['videos', Application::VIDEO_MIMES],
		];
	}

	#[DataProvider('dataMediaType')]
	public function testDaysPerMediaType(string $mediaType, array $mimetypes): void {
		$days = [['day' => '2024-03-10', 'count' => 3]];
		$this->timelineMapper->expects($this->once())
			->method('countFilesPerDay')
			->with(7, ['files/Photos'], array_map(crc32(...), array_values(array_diff($mimetypes, ['image/heic']))), 0)
			->willReturn($days);

		$response = $this->controller->days($mediaType);

		$this->assertSame(200, $response->getStatus());
		$this->assertSame($days, $response->getData());
	}

	public function testRejectsUnknownMediaType(): void {
		$this->timelineMapper->expects($this->never())->method('countFilesPerDay');

		$this->expectException(OCSBadRequestException::class);
		$this->controller->days('documents');
	}

	public function testUsesOffsetOfUserTimeZone(): void {
		$this->timeZone = 'Asia/Kolkata';
		$this->timelineMapper->expects($this->once())
			->method('countFilesPerDay')
			->with(7, ['files/Photos'], $this->anything(), 19800)
			->willReturn([]);

		$this->controller->days();
	}

	public function testRejectsMissingUser(): void {
		$this->userSession = $this->createMock(IUserSession::class);
		$this->userSession->method('getUser')->willReturn(null);
		$controller = new TimelineController(
			$this->createMock(IRequest::class),
			$this->userSession,
			$this->createMock(IRootFolder::class),
			$this->createMock(IMimeTypeLoader::class),
			$this->createMock(UserConfigService::class),
			$this->timelineMapper,
			$this->dateTimeZone,
		);
		$this->timelineMapper->expects($this->never())->method('countFilesPerDay');

		$this->expectException(OCSForbiddenException::class);
		$controller->days();
	}

	public function testReturnsNothingWithoutStorage(): void {
		$mountPoint = $this->createMock(IMountPoint::class);
		$mountPoint->method('getNumericStorageId')->willReturn(null);
		$userFolder = $this->createMock(IUserFolder::class);
		$userFolder->method('getMountPoint')->willReturn($mountPoint);
		$rootFolder = $this->createMock(IRootFolder::class);
		$rootFolder->method('getUserFolder')->willReturn($userFolder);
		$controller = new TimelineController(
			$this->createMock(IRequest::class),
			$this->userSession,
			$rootFolder,
			$this->createMock(IMimeTypeLoader::class),
			$this->createMock(UserConfigService::class),
			$this->timelineMapper,
			$this->dateTimeZone,
		);
		$this->timelineMapper->expects($this->never())->method('countFilesPerDay');

		$this->assertSame([], $controller->days()->getData());
	}

	public static function dataSourceFolders(): array {
		return [
			'several folders' => ['["/Photos", "/Camera/2024/"]', ['files/Photos', 'files/Camera/2024']],
			'root folder' => ['["/"]', ['files']],
			'duplicates' => ['["/Photos", "/Photos/"]', ['files/Photos']],
			'invalid entries' => ['["Photos", "/../secret", "/a/../b", 5, null, "/Photos"]', ['files/Photos']],
			'dots in names' => ['["/My..Photos"]', ['files/My..Photos']],
			'object' => ['{"a": "/Photos"}', ['files/Photos']],
			'not json' => ['not json', []],
			'empty' => ['[]', []],
		];
	}

	#[DataProvider('dataSourceFolders')]
	public function testSourceFolderPaths(string $sourceFolders, array $paths): void {
		$this->sourceFolders = $sourceFolders;
		$this->timelineMapper->expects($this->once())
			->method('countFilesPerDay')
			->with(7, $paths, $this->anything(), 0)
			->willReturn([]);

		$this->controller->days();
	}
}
