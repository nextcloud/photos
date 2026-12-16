<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Tests\Service;

use OCA\Photos\Listener\ExifMetadataProvider;
use OCA\Photos\Listener\PlaceMetadataProvider;
use OCA\Photos\Service\MediaPlaceManager;
use OCA\Photos\Service\ReverseGeoCoderService;
use OCP\FilesMetadata\IFilesMetadataManager;
use OCP\FilesMetadata\Model\IFilesMetadata;
use PHPUnit\Framework\MockObject\MockObject;
use Test\TestCase;

class MediaPlaceManagerTest extends TestCase {
	private ReverseGeoCoderService&MockObject $rgcService;
	private IFilesMetadataManager&MockObject $filesMetadataManager;
	private IFilesMetadata&MockObject $metadata;
	private MediaPlaceManager $manager;

	protected function setUp(): void {
		parent::setUp();

		$this->rgcService = $this->createMock(ReverseGeoCoderService::class);
		$this->rgcService->method('arePlacesEnabled')->willReturn(true);
		$this->filesMetadataManager = $this->createMock(IFilesMetadataManager::class);
		$this->metadata = $this->createMock(IFilesMetadata::class);

		$this->manager = new MediaPlaceManager(
			$this->filesMetadataManager,
			$this->rgcService,
		);
	}

	private function withCoordinates(): void {
		$this->metadata->method('hasKey')->willReturnCallback(
			fn (string $key): bool => $key === ExifMetadataProvider::METADATA_KEY_GPS,
		);
		$this->metadata->method('getArray')
			->with(ExifMetadataProvider::METADATA_KEY_GPS)
			->willReturn(['latitude' => 48.8583, 'longitude' => 2.2945]);
	}

	public function testStoresThePlaceIdNameAndCountry(): void {
		$this->withCoordinates();
		$this->rgcService->method('getPlaceForCoordinates')
			->with(48.8583, 2.2945)
			->willReturn(['id' => 2988507, 'name' => 'Paris', 'countryCode' => 'FR']);

		$stored = [];
		$this->metadata->expects($this->exactly(3))
			->method('setString')
			->willReturnCallback(function (string $key, string $value, bool $index) use (&$stored): IFilesMetadata {
				$stored[$key] = [$value, $index];
				return $this->metadata;
			});
		$this->metadata->expects($this->never())->method('unset');

		$this->assertTrue($this->manager->setPlaceForMetadata($this->metadata));
		$this->assertSame([
			PlaceMetadataProvider::METADATA_KEY_ID => ['2988507', true],
			PlaceMetadataProvider::METADATA_KEY => ['Paris', true],
			PlaceMetadataProvider::METADATA_KEY_COUNTRY => ['FR', true],
		], $stored);
	}

	public function testDropsAStaleCountryWhenTheCityHasNone(): void {
		$this->withCoordinates();
		$this->rgcService->method('getPlaceForCoordinates')
			->willReturn(['id' => 2988507, 'name' => 'Paris', 'countryCode' => '']);

		$stored = [];
		$this->metadata->method('setString')
			->willReturnCallback(function (string $key, string $value, bool $index) use (&$stored): IFilesMetadata {
				$stored[$key] = [$value, $index];
				return $this->metadata;
			});
		$this->metadata->expects($this->once())
			->method('unset')
			->with(PlaceMetadataProvider::METADATA_KEY_COUNTRY);

		$this->assertTrue($this->manager->setPlaceForMetadata($this->metadata));
		$this->assertArrayHasKey(PlaceMetadataProvider::METADATA_KEY_ID, $stored);
		$this->assertArrayHasKey(PlaceMetadataProvider::METADATA_KEY, $stored);
		$this->assertArrayNotHasKey(PlaceMetadataProvider::METADATA_KEY_COUNTRY, $stored);
	}

	public function testLeavesTheMetadataAloneWithoutCoordinates(): void {
		$this->metadata->method('hasKey')->willReturn(false);
		$this->rgcService->expects($this->never())->method('getPlaceForCoordinates');
		$this->metadata->expects($this->never())->method('setString');
		$this->metadata->expects($this->never())->method('unset');

		$this->assertFalse($this->manager->setPlaceForMetadata($this->metadata));
	}

	public function testClearsThePlaceIdNameAndCountry(): void {
		$unset = [];
		$this->metadata->expects($this->exactly(3))
			->method('unset')
			->willReturnCallback(function (string $key) use (&$unset): IFilesMetadata {
				$unset[] = $key;
				return $this->metadata;
			});

		$this->manager->unsetPlaceForMetadata($this->metadata);

		$this->assertSame([
			PlaceMetadataProvider::METADATA_KEY_ID,
			PlaceMetadataProvider::METADATA_KEY,
			PlaceMetadataProvider::METADATA_KEY_COUNTRY,
		], $unset);
	}

	public function testPersistsAPlaceDerivedForAFile(): void {
		$this->filesMetadataManager->method('getMetadata')->with(42, true)->willReturn($this->metadata);
		$this->withCoordinates();
		$this->rgcService->method('getPlaceForCoordinates')
			->willReturn(['id' => 2988507, 'name' => 'Paris', 'countryCode' => 'FR']);
		$this->metadata->method('setString')->willReturn($this->metadata);

		$this->filesMetadataManager->expects($this->once())
			->method('saveMetadata')
			->with($this->metadata);

		$this->manager->setPlaceForFile(42);
	}

	public function testSkipsAFileThatAlreadyHasAPlaceId(): void {
		$this->filesMetadataManager->method('getMetadata')->with(42, true)->willReturn($this->metadata);
		$this->metadata->method('hasKey')->willReturnCallback(
			fn (string $key): bool => in_array($key, [PlaceMetadataProvider::METADATA_KEY_ID, ExifMetadataProvider::METADATA_KEY_GPS], true),
		);

		$this->rgcService->expects($this->never())->method('getPlaceForCoordinates');
		$this->filesMetadataManager->expects($this->never())->method('saveMetadata');

		$this->manager->setPlaceForFile(42);
	}
}
