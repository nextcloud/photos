<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Tests\Filters;

use OCA\Photos\Filters\TagsFilter;
use OCP\Files\Search\ISearchBinaryOperator;
use OCP\Files\Search\ISearchComparison;
use OCP\SystemTag\ISystemTag;
use OCP\SystemTag\ISystemTagManager;
use OCP\SystemTag\TagNotFoundException;
use PHPUnit\Framework\MockObject\MockObject;
use Test\TestCase;

class TagsFilterTest extends TestCase {
	private ISystemTagManager&MockObject $systemTagManager;
	private TagsFilter $filter;

	protected function setUp(): void {
		parent::setUp();

		$this->systemTagManager = $this->createMock(ISystemTagManager::class);
		$this->filter = new TagsFilter($this->systemTagManager);
	}

	public function testMatchesAnyOfTheTagsByName(): void {
		$this->systemTagManager->method('getTagsByIds')
			->with(['1', '2'])
			->willReturn(['1' => $this->tag('Dog'), '2' => $this->tag('Beach')]);

		$operator = $this->filter->getSearchOperator(['1', '2']);

		$this->assertEquals(ISearchBinaryOperator::OPERATOR_OR, $operator->getType());
		foreach ($operator->getArguments() as $comparison) {
			$this->assertEquals(ISearchComparison::COMPARE_LIKE, $comparison->getType());
			$this->assertEquals('systemtag', $comparison->getField());
		}
		$this->assertEquals(['Dog', 'Beach'], $this->comparedValues($operator));
	}

	public function testEscapesTheLikeWildcardsOfTheNames(): void {
		$this->systemTagManager->method('getTagsByIds')
			->willReturn(['1' => $this->tag('100%_sure\\')]);

		$this->assertEquals(['100\\%\\_sure\\\\'], $this->comparedValues($this->filter->getSearchOperator(['1'])));
	}

	public function testComparesTagsSharingANameOnce(): void {
		$this->systemTagManager->method('getTagsByIds')
			->willReturn(['1' => $this->tag('Dog'), '2' => $this->tag('Dog')]);

		$this->assertEquals(['Dog'], $this->comparedValues($this->filter->getSearchOperator(['1', '2'])));
	}

	public function testIgnoresValuesWhichAreNotTagIds(): void {
		$this->systemTagManager->expects($this->once())
			->method('getTagsByIds')
			->with(['3', '4'])
			->willReturn(['3' => $this->tag('Dog'), '4' => $this->tag('Cat')]);

		$this->filter->getSearchOperator(['3', 4, '3', 'dog', '', '007', null, ['5']]);
	}

	public function testIgnoresDeletedTags(): void {
		$this->systemTagManager->method('getTagsByIds')
			->willReturnCallback(function (array $tagIds) {
				if (in_array('2', $tagIds, true)) {
					throw new TagNotFoundException('', 0, null, ['2']);
				}
				return ['1' => $this->tag('Dog')];
			});

		$this->assertEquals(['Dog'], $this->comparedValues($this->filter->getSearchOperator(['1', '2'])));
	}

	public function testMatchesNothingWhenNoTagExists(): void {
		$this->systemTagManager->method('getTagsByIds')
			->willThrowException(new TagNotFoundException('', 0, null, ['1']));

		$operator = $this->filter->getSearchOperator(['1']);

		$this->assertCount(1, $operator->getArguments());
		$comparison = $operator->getArguments()[0];
		$this->assertEquals(ISearchComparison::COMPARE_IN, $comparison->getType());
		$this->assertEquals('fileid', $comparison->getField());
		$this->assertEquals([], $comparison->getValue());
	}

	public function testMatchesNothingWithoutTagId(): void {
		$this->systemTagManager->expects($this->never())->method('getTagsByIds');

		$operator = $this->filter->getSearchOperator(['dog']);

		$this->assertEquals([[]], $this->comparedValues($operator));
	}

	private function tag(string $name): ISystemTag {
		$tag = $this->createMock(ISystemTag::class);
		$tag->method('getName')->willReturn($name);
		return $tag;
	}

	private function comparedValues(ISearchBinaryOperator $operator): array {
		return array_map(fn (ISearchComparison $comparison) => $comparison->getValue(), $operator->getArguments());
	}
}
