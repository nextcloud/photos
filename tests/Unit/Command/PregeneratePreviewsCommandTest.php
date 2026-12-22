<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Tests\Command;

use OCA\Photos\AppInfo\Application;
use OCA\Photos\Command\PregeneratePreviewsCommand;
use OCA\Photos\Jobs\PregeneratePreviewsJob;
use OCP\BackgroundJob\IJobList;
use OCP\Files\File;
use OCP\Files\IRootFolder;
use OCP\Files\IUserFolder;
use OCP\IAppConfig;
use OCP\IPreview;
use OCP\IUser;
use OCP\IUserManager;
use PHPUnit\Framework\MockObject\MockObject;
use Symfony\Component\Console\Tester\CommandTester;
use Test\TestCase;

class PregeneratePreviewsCommandTest extends TestCase {
	private IRootFolder&MockObject $rootFolder;
	private IUserManager&MockObject $userManager;
	private IJobList&MockObject $jobList;
	private IPreview&MockObject $preview;
	private IAppConfig&MockObject $appConfig;
	private IUserFolder&MockObject $userFolder;
	private PregeneratePreviewsCommand $command;

	protected function setUp(): void {
		parent::setUp();

		$this->rootFolder = $this->createMock(IRootFolder::class);
		$this->userManager = $this->createMock(IUserManager::class);
		$this->jobList = $this->createMock(IJobList::class);
		$this->preview = $this->createMock(IPreview::class);
		$this->appConfig = $this->createMock(IAppConfig::class);
		$this->userFolder = $this->createMock(IUserFolder::class);

		$user = $this->createMock(IUser::class);
		$this->userManager->method('get')->with('alice')->willReturn($user);
		$this->appConfig->method('getValueBool')
			->with(Application::APP_ID, PregeneratePreviewsJob::CONFIG_KEY, true)
			->willReturn(true);
		$this->rootFolder->method('getUserFolder')->with('alice')->willReturn($this->userFolder);
		$this->jobList->method('has')->willReturn(false);

		$this->command = new PregeneratePreviewsCommand(
			$this->rootFolder,
			$this->userManager,
			$this->jobList,
			$this->preview,
			$this->appConfig,
		);
	}

	private function mediaFile(int $id): File&MockObject {
		$file = $this->createMock(File::class);
		$file->method('getId')->willReturn($id);
		return $file;
	}

	public function testQueuesAllImagesAndVideosForUser(): void {
		$photo1 = $this->mediaFile(42);
		$photo2 = $this->mediaFile(43);
		$video = $this->mediaFile(44);
		$noPreview = $this->mediaFile(45);

		$this->userFolder->method('searchByMime')->willReturnCallback(fn (string $mimetype): array => match ($mimetype) {
			'image/jpeg' => [$photo1, $noPreview],
			'image/png' => [$photo1, $photo2],
			'video/mp4' => [$video],
			default => [],
		});
		$this->preview->method('isAvailable')->willReturnCallback(fn ($node): bool => $node !== $noPreview);

		$added = [];
		$this->jobList->expects($this->exactly(3))
			->method('add')
			->willReturnCallback(function (string $job, array $argument) use (&$added): void {
				$this->assertSame(PregeneratePreviewsJob::class, $job);
				$added[] = $argument;
			});

		$tester = new CommandTester($this->command);
		$status = $tester->execute(['user' => 'alice']);

		$this->assertSame(0, $status);
		$this->assertStringContainsString('Queued 3 preview pregeneration job(s)', $tester->getDisplay());
		$this->assertSame([
			['userId' => 'alice', 'fileId' => 42],
			['userId' => 'alice', 'fileId' => 43],
			['userId' => 'alice', 'fileId' => 44],
		], $added);
	}

	public function testHonoursLimit(): void {
		$photos = [$this->mediaFile(42), $this->mediaFile(43)];
		$this->userFolder->method('searchByMime')->willReturnCallback(fn (string $mimetype): array => $mimetype === 'image/jpeg' ? $photos : []);
		$this->preview->method('isAvailable')->willReturn(true);
		$this->jobList->expects($this->once())->method('add');

		$tester = new CommandTester($this->command);
		$status = $tester->execute(['user' => 'alice', '--limit' => '1']);

		$this->assertSame(0, $status);
		$this->assertStringContainsString('Queued 1 preview pregeneration job(s)', $tester->getDisplay());
	}

	public function testReportsUnknownUser(): void {
		$this->userManager = $this->createMock(IUserManager::class);
		$this->userManager->method('get')->willReturn(null);
		$this->rootFolder->expects($this->never())->method('getUserFolder');
		$this->jobList->expects($this->never())->method('add');
		$command = new PregeneratePreviewsCommand(
			$this->rootFolder,
			$this->userManager,
			$this->jobList,
			$this->preview,
			$this->appConfig,
		);

		$tester = new CommandTester($command);
		$status = $tester->execute(['user' => 'missing']);

		$this->assertSame(1, $status);
		$this->assertStringContainsString('was not found', $tester->getDisplay());
	}

	public function testReportsDisabledPregeneration(): void {
		$appConfig = $this->createMock(IAppConfig::class);
		$appConfig->method('getValueBool')->willReturn(false);
		$this->rootFolder->expects($this->never())->method('getUserFolder');
		$this->jobList->expects($this->never())->method('add');
		$command = new PregeneratePreviewsCommand(
			$this->rootFolder,
			$this->userManager,
			$this->jobList,
			$this->preview,
			$appConfig,
		);

		$tester = new CommandTester($command);
		$status = $tester->execute(['user' => 'alice']);

		$this->assertSame(1, $status);
		$this->assertStringContainsString('disabled', $tester->getDisplay());
	}
}
