<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2022 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\DB\Place;

class PlaceInfo {
	public function __construct(
		private readonly string $userId,
		private readonly string $placeId,
		private readonly string $placeName,
		private readonly string $countryCode = '',
	) {
	}

	public function getUserId(): string {
		return $this->userId;
	}

	/**
	 * GeoNames id of the place, used as the DAV collection name.
	 */
	public function getPlaceId(): string {
		return $this->placeId;
	}

	/**
	 * Display name of the place (city).
	 */
	public function getPlace(): string {
		return $this->placeName;
	}

	/**
	 * ISO 3166-1 alpha-2 code of the country, empty when unknown.
	 */
	public function getCountryCode(): string {
		return $this->countryCode;
	}
}
