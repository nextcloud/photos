<?php

declare(strict_types=1);
/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Photos\Command;

use OCA\Photos\AppInfo\Application;
use OCA\Photos\Jobs\PregeneratePreviewsJob;
use OCP\BackgroundJob\IJobList;
use OCP\Files\File;
use OCP\Files\IRootFolder;
use OCP\IAppConfig;
use OCP\IPreview;
use OCP\IUser;
use OCP\IUserManager;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;

class PregeneratePreviewsCommand extends Command {
	public function __construct(
		private readonly IRootFolder $rootFolder,
		private readonly IUserManager $userManager,
		private readonly IJobList $jobList,
		private readonly IPreview $preview,
		private readonly IAppConfig $appConfig,
	) {
		parent::__construct();
	}

	#[\Override]
	protected function configure(): void {
		$this->setName('photos:pregenerate-previews')
			->setDescription('Queue timeline preview generation for existing photos and videos of a user')
			->addArgument('user', InputArgument::OPTIONAL, 'User ID whose media library should be warmed')
			->addOption('all', null, InputOption::VALUE_NONE, 'Warm all users instead of one user')
			->addOption('limit', null, InputOption::VALUE_REQUIRED, 'Maximum number of files to queue in total (0 = all)', '0');
	}

	#[\Override]
	protected function execute(InputInterface $input, OutputInterface $output): int {
		$userId = $input->getArgument('user');
		$allUsers = (bool)$input->getOption('all');
		if ($allUsers && \is_string($userId) && $userId !== '') {
			$output->writeln('<error>Use either a user or --all, not both</error>');
			return 1;
		}
		if (!$allUsers && (!\is_string($userId) || $userId === '')) {
			$output->writeln('<error>Specify a user or use --all</error>');
			return 1;
		}

		if (!PregeneratePreviewsJob::isEnabled($this->appConfig)) {
			$output->writeln('<error>Preview pregeneration is disabled (photos.pregenerate_previews)</error>');
			return 1;
		}

		$limit = max(0, (int)$input->getOption('limit'));

		if ($allUsers) {
			$totalQueued = 0;
			$totalScanned = 0;
			$usersScanned = 0;
			$this->userManager->callForAllUsers(function (IUser $user) use (&$totalQueued, &$totalScanned, &$usersScanned, $limit, $output): void {
				if ($limit > 0 && $totalQueued >= $limit) {
					return;
				}
				$uid = $user->getUID();
				$remaining = $limit > 0 ? $limit - $totalQueued : 0;
				try {
					[$queued, $scanned] = $this->queueForUser($uid, $remaining);
				} catch (\Throwable $e) {
					$output->writeln(\sprintf('<warning>Skipped user "%s": %s</warning>', $uid, $e->getMessage()));
					return;
				}
				$usersScanned++;
				$totalQueued += $queued;
				$totalScanned += $scanned;
				if ($queued > 0) {
					$output->writeln(\sprintf('Queued %d preview pregeneration job(s) for user "%s".', $queued, $uid));
				}
			});

			$output->writeln(\sprintf(
				'Queued %d preview pregeneration job(s) for %d user(s) (%d media file(s) scanned).',
				$totalQueued,
				$usersScanned,
				$totalScanned,
			));
			if ($totalQueued > 0) {
				$output->writeln('The background job runner (cron) will generate the previews.');
			}

			return 0;
		}

		if ($this->userManager->get($userId) === null) {
			$output->writeln("<error>User $userId was not found</error>");
			return 1;
		}

		[$queued, $scanned] = $this->queueForUser($userId, $limit);
		$output->writeln(\sprintf(
			'Queued %d preview pregeneration job(s) for user "%s" (%d media file(s) scanned).',
			$queued,
			$userId,
			$scanned,
		));
		if ($queued > 0) {
			$output->writeln('The background job runner (cron) will generate the previews.');
		}

		return 0;
	}

	/**
	 * Queue preview jobs for one user's media files.
	 *
	 * @return array{0: int, 1: int} Number of queued jobs and scanned media files.
	 */
	private function queueForUser(string $userId, int $limit): array {
		$userFolder = $this->rootFolder->getUserFolder($userId);
		$seenFileIds = [];
		$queued = 0;

		foreach ([...Application::IMAGE_MIMES, ...Application::VIDEO_MIMES] as $mimetype) {
			foreach ($userFolder->searchByMime($mimetype) as $node) {
				if (!$node instanceof File) {
					continue;
				}

				$fileId = $node->getId();
				if (isset($seenFileIds[$fileId])) {
					continue;
				}
				$seenFileIds[$fileId] = true;

				if (!$this->preview->isAvailable($node)) {
					continue;
				}

				$argument = ['userId' => $userId, 'fileId' => $fileId];
				if ($this->jobList->has(PregeneratePreviewsJob::class, $argument)) {
					continue;
				}

				$this->jobList->add(PregeneratePreviewsJob::class, $argument);
				$queued++;
				if ($limit > 0 && $queued >= $limit) {
					return [$queued, \count($seenFileIds)];
				}
			}
		}

		return [$queued, \count($seenFileIds)];
	}
}
