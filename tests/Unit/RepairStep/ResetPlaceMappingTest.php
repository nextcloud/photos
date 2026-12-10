<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Tests\RepairStep;

use OCA\Photos\Jobs\AutomaticPlaceMapperJob;
use OCA\Photos\RepairStep\ResetPlaceMapping;
use OCA\Photos\Service\ReverseGeoCoderService;
use OCP\IConfig;
use OCP\Migration\IOutput;
use PHPUnit\Framework\MockObject\MockObject;
use Test\TestCase;

class ResetPlaceMappingTest extends TestCase {
	private IConfig&MockObject $config;
	private ReverseGeoCoderService&MockObject $rgcService;
	private IOutput&MockObject $output;
	private ResetPlaceMapping $step;

	protected function setUp(): void {
		parent::setUp();

		$this->config = $this->createMock(IConfig::class);
		$this->rgcService = $this->createMock(ReverseGeoCoderService::class);
		$this->output = $this->createMock(IOutput::class);

		$this->step = new ResetPlaceMapping($this->config, $this->rgcService);
	}

	private function expectReset(): void {
		$deleted = [];
		$this->config->expects($this->exactly(2))
			->method('deleteAppValue')
			->willReturnCallback(function (string $app, string $key) use (&$deleted): void {
				$deleted[] = $key;
			});
		$this->config->expects($this->once())
			->method('setAppValue')
			->with('photos', ResetPlaceMapping::CONFIG_DONE, 'true');

		$this->step->run($this->output);

		$this->assertSame([
			AutomaticPlaceMapperJob::CONFIG_MAPPING_DONE,
			AutomaticPlaceMapperJob::CONFIG_LAST_MAPPED_USER,
		], $deleted);
	}

	public function testRemovesTheLegacyCitiesListAndRestartsThePlaceMapping(): void {
		$this->config->method('getAppValue')->willReturn('false');
		$this->rgcService->expects($this->once())->method('removeLegacyFiles');

		$this->expectReset();
	}

	public function testRestartsThePlaceMappingWhenTheLegacyCitiesListCannotBeRemoved(): void {
		$this->config->method('getAppValue')->willReturn('false');
		$this->rgcService->method('removeLegacyFiles')->willThrowException(new \Exception('not permitted'));
		$this->output->expects($this->once())->method('warning');

		$this->expectReset();
	}

	public function testDoesNothingOnceDone(): void {
		$this->config->method('getAppValue')
			->with('photos', ResetPlaceMapping::CONFIG_DONE, 'false')
			->willReturn('true');
		$this->rgcService->expects($this->never())->method('removeLegacyFiles');
		$this->config->expects($this->never())->method('deleteAppValue');
		$this->config->expects($this->never())->method('setAppValue');

		$this->step->run($this->output);
	}
}
