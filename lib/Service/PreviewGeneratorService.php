<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Service;

use OCA\Photos\Jobs\PregeneratePreviewsJob;
use OCP\App\IAppManager;
use OCP\IConfig;
use OCP\IPreview;
use OCP\IUser;

class PreviewGeneratorService {
	private const PREVIEW_GENERATOR_APP_ID = 'previewgenerator';
	private const UNSET_CONFIG_VALUE = '__photos_unset__';

	public function __construct(
		private readonly IAppManager $appManager,
		private readonly IConfig $config,
	) {
	}

	public function handlesTimelinePreviews(?IUser $owner): bool {
		if ($owner === null || !$this->appManager->isEnabledForUser(self::PREVIEW_GENERATOR_APP_ID, $owner)) {
			return false;
		}

		$jobDisabled = filter_var(
			$this->config->getAppValue(self::PREVIEW_GENERATOR_APP_ID, 'job_disabled', 'false'),
			FILTER_VALIDATE_BOOLEAN,
			FILTER_NULL_ON_FAILURE,
		);
		if ($jobDisabled !== false) {
			return false;
		}

		$fillSizes = $this->getFillSizes();
		$maxWidth = $this->config->getSystemValueInt('preview_max_x', 4096);
		$maxHeight = $this->config->getSystemValueInt('preview_max_y', 4096);

		/** @var list<array{width: int, height: int, crop: bool, mode: string}> $specifications */
		$specifications = PregeneratePreviewsJob::SPECIFICATIONS;
		foreach ($specifications as $specification) {
			$size = $specification['width'];
			if ($specification['width'] !== $specification['height']
				|| $specification['crop'] !== false
				|| $specification['mode'] !== IPreview::MODE_FILL
				|| $size > $maxWidth
				|| $size > $maxHeight
				|| !in_array($size, $fillSizes, true)) {
				return false;
			}
		}

		return true;
	}

	/** @return int[] */
	private function getFillSizes(): array {
		$fillSizes = $this->config->getAppValue(
			self::PREVIEW_GENERATOR_APP_ID,
			'fillWidthHeightSizes',
			self::UNSET_CONFIG_VALUE,
		);
		if ($fillSizes === self::UNSET_CONFIG_VALUE) {
			$fillSizes = $this->config->getAppValue(
				self::PREVIEW_GENERATOR_APP_ID,
				'squareUncroppedSizes',
				'256',
			);
		}

		return array_map('intval', array_filter(explode(' ', trim($fillSizes)), 'ctype_digit'));
	}
}
