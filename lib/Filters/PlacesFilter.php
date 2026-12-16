<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2025 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Filters;

use OC\Files\Search\SearchBinaryOperator;
use OC\Files\Search\SearchComparison;
use OCA\Photos\Listener\PlaceMetadataProvider;
use OCP\Files\Search\ISearchBinaryOperator;
use OCP\Files\Search\ISearchComparison;
use OCP\FilesMetadata\IMetadataQuery;

class PlacesFilter implements IFilter {
	public const ID = 'places';

	#[\Override]
	public function getId(): string {
		return self::ID;
	}

	#[\Override]
	public function getSearchOperator(array $filterValues): ISearchBinaryOperator {
		$places = array_values(array_filter(
			array_map(fn ($place) => is_string($place) ? $place : null, $filterValues),
			fn ($place) => $place !== null && $place !== '',
		));

		return new SearchBinaryOperator(
			ISearchBinaryOperator::OPERATOR_OR,
			array_map($this->comparisonForPlace(...), $places),
		);
	}

	/**
	 * GeoNames ids match photos-place-id; older smart albums stored the city
	 * name and still match photos-place.
	 */
	private function comparisonForPlace(string $place): SearchComparison {
		$metadataKey = self::isPlaceId($place)
			? PlaceMetadataProvider::METADATA_KEY_ID
			: PlaceMetadataProvider::METADATA_KEY;

		return new SearchComparison(
			ISearchComparison::COMPARE_EQUAL,
			$metadataKey,
			$place,
			IMetadataQuery::EXTRA,
		);
	}

	/**
	 * Whether the filter value is a GeoNames id rather than a legacy city name.
	 */
	private static function isPlaceId(string $place): bool {
		return preg_match('/^\d+$/', $place) === 1;
	}
}
