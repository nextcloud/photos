<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Tests\Service;

use OCA\Photos\Service\PreviewGeneratorService;
use OCP\App\IAppManager;
use OCP\IConfig;
use OCP\IUser;
use PHPUnit\Framework\MockObject\MockObject;
use Test\TestCase;

class PreviewGeneratorServiceTest extends TestCase {
	private IAppManager&MockObject $appManager;
	private IConfig&MockObject $config;
	private IUser&MockObject $owner;
	private bool $appEnabled = true;
	private string $fillSizes = '64 256 1024';
	private string $legacyFillSizes = '__photos_unset__';
	private string $jobDisabled = 'false';
	private int $maxWidth = 4096;
	private int $maxHeight = 4096;

	protected function setUp(): void {
		parent::setUp();

		$this->appManager = $this->createMock(IAppManager::class);
		$this->config = $this->createMock(IConfig::class);
		$this->owner = $this->createMock(IUser::class);
		$this->appManager->method('isEnabledForUser')->willReturnCallback(fn (): bool => $this->appEnabled);
		$this->config->method('getAppValue')->willReturnCallback(function (string $appId, string $key, string $default = ''): string {
			return match ($key) {
				'job_disabled' => $this->jobDisabled,
				'fillWidthHeightSizes' => $this->fillSizes,
				'squareUncroppedSizes' => $this->legacyFillSizes,
				default => $default,
			};
		});
		$this->config->method('getSystemValueInt')->willReturnCallback(fn (string $key, int $default = 0): int => $key === 'preview_max_x' ? $this->maxWidth : $this->maxHeight);
	}

	private function createService(): PreviewGeneratorService {
		return new PreviewGeneratorService($this->appManager, $this->config);
	}

	public function testDelegatesWhenGeneratorProducesEveryPhotosSize(): void {
		self::assertTrue($this->createService()->handlesTimelinePreviews($this->owner));
	}

	public function testDoesNotDelegateWithDefaultGeneratorSizes(): void {
		$this->fillSizes = '__photos_unset__';

		self::assertFalse($this->createService()->handlesTimelinePreviews($this->owner));
	}

	public function testDoesNotDelegateWhenGeneratorJobIsPaused(): void {
		$this->jobDisabled = 'true';

		self::assertFalse($this->createService()->handlesTimelinePreviews($this->owner));
	}

	public function testDoesNotDelegateWhenPreviewGeneratorIsDisabledForOwner(): void {
		$this->appEnabled = false;
		$this->config->expects($this->never())->method('getAppValue');

		self::assertFalse($this->createService()->handlesTimelinePreviews($this->owner));
	}

	public function testDoesNotDelegateWhenMaximumPreviewSizeIsTooSmall(): void {
		$this->maxWidth = 512;

		self::assertFalse($this->createService()->handlesTimelinePreviews($this->owner));
	}
}
