<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\RepairStep;

use OCA\Photos\AppInfo\Application;
use OCA\Photos\Jobs\AutomaticPlaceMapperJob;
use OCA\Photos\Service\ReverseGeoCoderService;
use OCP\IConfig;
use OCP\Migration\IOutput;
use OCP\Migration\IRepairStep;

/**
 * Have the place mapper job run again, once, so that photos mapped before
 * place ids and countries were stored get them, and remove the cities list
 * cached in the format that predates them.
 */
class ResetPlaceMapping implements IRepairStep {
	public const CONFIG_DONE = 'placeIdMappingReset';

	public function __construct(
		private readonly IConfig $config,
		private readonly ReverseGeoCoderService $rgcService,
	) {
	}

	#[\Override]
	public function getName(): string {
		return 'Map photos to places again to store their place ids and countries';
	}

	#[\Override]
	public function run(IOutput $output): void {
		if ($this->config->getAppValue(Application::APP_ID, self::CONFIG_DONE, 'false') === 'true') {
			return;
		}

		try {
			$this->rgcService->removeLegacyFiles();
		} catch (\Exception $e) {
			$output->warning('Failed to remove the outdated cities list: ' . $e->getMessage());
		}

		$this->config->deleteAppValue(Application::APP_ID, AutomaticPlaceMapperJob::CONFIG_MAPPING_DONE);
		$this->config->deleteAppValue(Application::APP_ID, AutomaticPlaceMapperJob::CONFIG_LAST_MAPPED_USER);
		$this->config->setAppValue(Application::APP_ID, self::CONFIG_DONE, 'true');
	}
}
