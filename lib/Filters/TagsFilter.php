<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Filters;

use OC\Files\Search\SearchBinaryOperator;
use OC\Files\Search\SearchComparison;
use OCP\Files\Search\ISearchBinaryOperator;
use OCP\Files\Search\ISearchComparison;
use OCP\SystemTag\ISystemTag;
use OCP\SystemTag\ISystemTagManager;
use OCP\SystemTag\TagNotFoundException;

class TagsFilter implements IFilter {
	public const string ID = 'tags';

	public function __construct(
		private readonly ISystemTagManager $systemTagManager,
	) {
	}

	#[\Override]
	public function getId(): string {
		return self::ID;
	}

	/**
	 * Match the files carrying any of the system tags, given by id.
	 *
	 * The file cache compares tags by name and only joins the tags the
	 * searching user can see, so the search query needs a user.
	 */
	#[\Override]
	public function getSearchOperator(array $filterValues): ISearchBinaryOperator {
		$tagIds = array_map(fn ($tagId) => is_int($tagId) ? (string)$tagId : $tagId, $filterValues);
		$tagIds = array_filter($tagIds, fn ($tagId) => is_string($tagId) && (string)(int)$tagId === $tagId);
		$tagNames = $this->getTagNames(array_values(array_unique($tagIds)));

		if ($tagNames === []) {
			// An `or` without arguments would match every file, an empty set matches none.
			return new SearchBinaryOperator(
				ISearchBinaryOperator::OPERATOR_OR,
				[new SearchComparison(ISearchComparison::COMPARE_IN, 'fileid', [])],
			);
		}

		// Compared with `like` as the search optimizer turns an `or` of `eq` into
		// an `in`, which the file cache does not support for system tags.
		return new SearchBinaryOperator(
			ISearchBinaryOperator::OPERATOR_OR,
			array_map(
				fn (string $tagName) => new SearchComparison(
					ISearchComparison::COMPARE_LIKE,
					'systemtag',
					SearchComparison::escapeLikeParameter($tagName),
				),
				$tagNames,
			),
		);
	}

	/**
	 * @param list<string> $tagIds
	 * @return list<string> The names of the tags that still exist
	 */
	private function getTagNames(array $tagIds): array {
		if ($tagIds === []) {
			return [];
		}

		try {
			$tags = $this->systemTagManager->getTagsByIds($tagIds);
		} catch (TagNotFoundException $e) {
			$existingTagIds = array_values(array_diff($tagIds, $e->getMissingTags()));
			if (count($existingTagIds) === count($tagIds)) {
				return [];
			}

			return $this->getTagNames($existingTagIds);
		}

		return array_values(array_unique(array_map(fn (ISystemTag $tag) => $tag->getName(), $tags)));
	}
}
