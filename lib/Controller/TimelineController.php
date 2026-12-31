<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Controller;

use OCA\Photos\AppInfo\Application;
use OCA\Photos\DB\Timeline\TimelineMapper;
use OCA\Photos\Service\UserConfigService;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\DataResponse;
use OCP\AppFramework\OCS\OCSBadRequestException;
use OCP\AppFramework\OCS\OCSForbiddenException;
use OCP\AppFramework\OCSController;
use OCP\Files\IMimeTypeLoader;
use OCP\Files\IRootFolder;
use OCP\IDateTimeZone;
use OCP\IRequest;
use OCP\IUserSession;

class TimelineController extends OCSController {
	public function __construct(
		IRequest $request,
		private readonly IUserSession $userSession,
		private readonly IRootFolder $rootFolder,
		private readonly IMimeTypeLoader $mimeTypeLoader,
		private readonly UserConfigService $userConfigService,
		private readonly TimelineMapper $timelineMapper,
		private readonly IDateTimeZone $dateTimeZone,
	) {
		parent::__construct(Application::APP_ID, $request);
	}

	/**
	 * Get the number of photos and videos per day in the user's photo source
	 * folders, newest day first
	 *
	 * Days are calendar days in the user's time zone, at its current offset
	 * from UTC, of the capture time, or of the modification time for files
	 * without one. Only files in the user's own storage are counted,
	 * not those in shares or external storages, nor those in folders holding a
	 * .nomedia or .noimage file.
	 *
	 * @param 'all'|'photos'|'videos' $mediaType Kind of media to count
	 * @return DataResponse<Http::STATUS_OK, list<array{day: string, count: int}>, array{}>
	 * @throws OCSBadRequestException Unknown media type
	 * @throws OCSForbiddenException No user is logged in
	 *
	 * 200: Days with at least one file, as YYYY-MM-DD
	 */
	#[NoAdminRequired]
	public function days(string $mediaType = 'all'): DataResponse {
		$user = $this->userSession->getUser();
		if ($user === null) {
			throw new OCSForbiddenException();
		}

		$mimetypes = match ($mediaType) {
			'all' => [...Application::IMAGE_MIMES, ...Application::VIDEO_MIMES],
			'photos' => Application::IMAGE_MIMES,
			'videos' => Application::VIDEO_MIMES,
			default => throw new OCSBadRequestException('Unknown media type'),
		};

		$storageId = $this->rootFolder
			->getUserFolder($user->getUID())
			->getMountPoint()
			->getNumericStorageId();
		if ($storageId === null) {
			return new DataResponse([]);
		}

		return new DataResponse($this->timelineMapper->countFilesPerDay(
			$storageId,
			$this->getSourceFolderPaths($user->getUID()),
			$this->getMimetypeIds($mimetypes),
			$this->dateTimeZone->getTimeZone(false, $user->getUID())->getOffset(new \DateTimeImmutable()),
		));
	}

	/**
	 * Ids of the mimetypes known to the instance. Unknown mimetypes are left
	 * out rather than added to the database, as no file has them.
	 *
	 * @param list<string> $mimetypes
	 * @return list<int>
	 */
	private function getMimetypeIds(array $mimetypes): array {
		$known = array_filter($mimetypes, $this->mimeTypeLoader->exists(...));
		return array_values(array_map($this->mimeTypeLoader->getId(...), $known));
	}

	/**
	 * Storage paths of the user's photo source folders. Entries that are not
	 * absolute paths inside the user's files are skipped.
	 *
	 * @return list<string>
	 */
	private function getSourceFolderPaths(string $userId): array {
		$folders = json_decode($this->userConfigService->getConfigForUser($userId, 'photosSourceFolders'), true);
		if (!is_array($folders)) {
			return [];
		}

		$paths = [];
		foreach ($folders as $folder) {
			if (!is_string($folder) || !str_starts_with($folder, '/') || in_array('..', explode('/', $folder), true)) {
				continue;
			}
			$paths[] = rtrim('files' . $folder, '/');
		}

		return array_values(array_unique($paths));
	}
}
