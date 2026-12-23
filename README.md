<!--
  - SPDX-FileCopyrightText: 2016-2024 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: CC0-1.0
-->
# Nextcloud Photos

[![REUSE status](https://api.reuse.software/badge/github.com/nextcloud/photos)](https://api.reuse.software/info/github.com/nextcloud/photos)

**📸 Your memories under your control**

![Work in progress screenshot of Nextcloud Photos App](screenshots/screenshot1.png)

![Nextcloud Photos timeline in light mode](screenshots/screenshot2.png)

## Why is this so awesome?

* **📰 Timeline:** Browse photos and videos together or separately, and search by filename or filter by date and place.
* **⭐ Favorites and tags:** Mark favorites and organize photos with tags.
* **📁 Albums and sharing:** Create albums, collaborate with others, and share albums publicly.
* **🖼️ Slideshows:** Play slideshows and show off your photos one at a time.
* **🗺️ Places and map:** Explore geotagged photos by place or on a map.
* **📅 Memories:** Revisit photos "On this day" and view highlights from specific trips and years.
* **🔍 Metadata:** View and edit a photo's date and location.
* **🤓 People:** Group photos by recognized faces with the optional Recognize app.

Some features depend on permissions, configuration, enabled apps, or available photo metadata.

## 🚀 Installation

The Nextcloud Photos app has been included since Nextcloud 18 (replacing the former Gallery app).

1. Enable Photos in Nextcloud's App management.

For this branch's compatible Nextcloud versions, see [`appinfo/info.xml`](./appinfo/info.xml).

Optional add-ons that make the Photos app even better:

* Install [Imaginary](https://docs.nextcloud.com/server/latest/admin_manual/installation/server_tuning.html#previews) to speed up preview generation.
* Install [Recognize for Nextcloud](https://github.com/nextcloud/recognize) for AI-powered automatic face and object recognition and tagging.
* Install [Preview Generator](https://github.com/nextcloud/previewgenerator) to pre-generate thumbnails in the background.
* Install [Memories](https://github.com/pulsejet/memories) for an additional photo-management interface that integrates with Photos albums.
* Install [Maps](https://github.com/nextcloud/maps) to open the Maps app from Photos and explore geotagged photos there.

## Mobile Photos

Use the [Nextcloud mobile apps](https://nextcloud.com/install/) to view your photos and configure automatic photo and video uploads.

## Maintainers

* [John Molakvoæ](https://github.com/skjnldsv)

If you'd like to join, just go through the [issues list](https://github.com/nextcloud/photos/issues) and fix some!

## 🏗 Development setup

The app requires the [Viewer app](https://github.com/nextcloud/viewer) to be installed and enabled. Follow the Viewer development setup before continuing here.

Prerequisites:

* A compatible Nextcloud development server
* Node.js and npm versions matching the `engines` field in [`package.json`](./package.json)
* Composer

1. ☁ Clone this repository into your Nextcloud server's `apps` folder.
2. 👩‍💻 In a terminal window, change into the cloned repository's folder and run `make dev-setup` to install the npm and Composer dependencies. This removes any existing assets in `js` and `node_modules` before installing dependencies.
3. 🏗 Build the JavaScript with `make build-js` (for a development build) or use `make watch-js` to rebuild as files change.
4. Optionally, use `make build-js-production` to check a production build locally.
5. ✅ Enable the app in Nextcloud's App management.
6. 🎉 Partytime!

Do not commit generated files in `js/` or `css/`. CI creates production builds for relevant changes, and the build bot commits the assets after a pull request is merged.

To fix linting issues, run `npm run lint:fix`.

### Tests

Run the frontend unit tests with `npm run test` and the PHP unit tests with `composer test:unit`.

Additional frontend checks:

```bash
npm run lint
npm run stylelint
npm run ts:check
```

End-to-end tests require Docker. Install Playwright's Chromium browser once and run the tests:

```bash
npm run playwright:install
npm run playwright
```

When adding a feature, add at least an end-to-end test for it. See [the Playwright documentation](./tests/playwright/README.md) for the test setup, running individual specs, and test-writing conventions.
