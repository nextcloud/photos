<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Service;

use OC\Files\Search\SearchBinaryOperator;
use OC\Files\Search\SearchComparison;
use OC\Files\Search\SearchQuery;
use OCA\Photos\AppInfo\Application;
use OCA\Photos\Listener\OriginalDateTimeMetadataProvider;
use OCP\Files\Folder;
use OCP\Files\IRootFolder;
use OCP\Files\NotFoundException;
use OCP\Files\Search\ISearchBinaryOperator;
use OCP\Files\Search\ISearchComparison;
use OCP\FilesMetadata\IMetadataQuery;
use OCP\IUser;

/**
 * Photos of a user by the date they were taken, for example to show them in the Calendar app.
 *
 * @psalm-type PhotosTakenPhoto = array{fileid: int, filename: string, basename: string, mime: string, etag: string, takenAt: int}
 */
class PhotosByDateService {
	public function __construct(
		private readonly IRootFolder $rootFolder,
		private readonly UserConfigService $userConfig,
	) {
	}

	/**
	 * Photos in the user's media folders taken from $start (included) to $end (excluded), sorted by date
	 *
	 * @param int $start Unix timestamp
	 * @param int $end Unix timestamp
	 * @return list<PhotosTakenPhoto>
	 */
	public function getPhotosTakenBetween(IUser $user, int $start, int $end): array {
		$userFolder = $this->rootFolder->getUserFolder($user->getUID());
		$query = new SearchQuery(
			new SearchBinaryOperator(ISearchBinaryOperator::OPERATOR_AND, [
				new SearchBinaryOperator(
					ISearchBinaryOperator::OPERATOR_OR,
					array_map(
						fn (string $mime) => new SearchComparison(ISearchComparison::COMPARE_EQUAL, 'mimetype', $mime),
						Application::IMAGE_MIMES,
					),
				),
				new SearchComparison(ISearchComparison::COMPARE_GREATER_THAN_EQUAL, OriginalDateTimeMetadataProvider::METADATA_KEY, $start, IMetadataQuery::EXTRA),
				new SearchComparison(ISearchComparison::COMPARE_LESS_THAN, OriginalDateTimeMetadataProvider::METADATA_KEY, $end, IMetadataQuery::EXTRA),
			]),
			0, 0, [], $user,
		);

		$photos = [];
		$sourceFolders = json_decode($this->userConfig->getConfigForUser($user->getUID(), 'photosSourceFolders'), true) ?: [];
		foreach ($sourceFolders as $path) {
			try {
				$folder = $userFolder->get($path);
			} catch (NotFoundException) {
				continue;
			}
			if (!$folder instanceof Folder) {
				continue;
			}
			// Keyed by file id, as source folders can contain each other
			foreach ($folder->search($query) as $node) {
				$photos[$node->getId()] = [
					'fileid' => $node->getId(),
					'filename' => $userFolder->getRelativePath($node->getPath()) ?? '/' . $node->getName(),
					'basename' => $node->getName(),
					'mime' => $node->getMimetype(),
					'etag' => $node->getEtag(),
					'takenAt' => (int)($node->getMetadata()[OriginalDateTimeMetadataProvider::METADATA_KEY] ?? 0),
				];
			}
		}

		usort($photos, fn (array $a, array $b) => $a['takenAt'] <=> $b['takenAt']);
		return $photos;
	}
}
