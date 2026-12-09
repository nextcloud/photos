<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Tests\Filters;

use OCA\Photos\Filters\PlacesFilter;
use OCA\Photos\Listener\PlaceMetadataProvider;
use OCP\Files\Search\ISearchBinaryOperator;
use OCP\Files\Search\ISearchComparison;
use Test\TestCase;

class PlacesFilterTest extends TestCase {
	private PlacesFilter $filter;

	protected function setUp(): void {
		parent::setUp();

		$this->filter = new PlacesFilter();
	}

	public function testMatchesGeoNamesIdsOnThePlaceId(): void {
		$operator = $this->filter->getSearchOperator(['2509954', '3625549']);

		$this->assertSame(ISearchBinaryOperator::OPERATOR_OR, $operator->getType());
		$comparisons = $operator->getArguments();
		$this->assertCount(2, $comparisons);

		foreach ($comparisons as $comparison) {
			$this->assertSame(ISearchComparison::COMPARE_EQUAL, $comparison->getType());
			$this->assertSame(PlaceMetadataProvider::METADATA_KEY_ID, $comparison->getField());
		}
		$this->assertSame(
			['2509954', '3625549'],
			array_map(fn ($comparison) => $comparison->getValue(), $comparisons),
		);
	}

	public function testMatchesLegacyCityNamesOnThePlaceName(): void {
		$operator = $this->filter->getSearchOperator(['Lauris', 'Annot']);

		$comparisons = $operator->getArguments();
		$this->assertCount(2, $comparisons);
		foreach ($comparisons as $comparison) {
			$this->assertSame(PlaceMetadataProvider::METADATA_KEY, $comparison->getField());
		}
		$this->assertSame(
			['Lauris', 'Annot'],
			array_map(fn ($comparison) => $comparison->getValue(), $comparisons),
		);
	}

	public function testIgnoresEmptyAndNonStringValues(): void {
		$operator = $this->filter->getSearchOperator(['', null, 42, '2988507']);

		$comparisons = $operator->getArguments();
		$this->assertCount(1, $comparisons);
		$this->assertSame(PlaceMetadataProvider::METADATA_KEY_ID, $comparisons[0]->getField());
		$this->assertSame('2988507', $comparisons[0]->getValue());
	}
}
