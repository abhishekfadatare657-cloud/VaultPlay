VAULTPLAY — THE QUEEN'S SECRET VAULT
Version 23.0 — Royal Queen startup and cache repair

Publish by uploading every file and folder inside this ZIP directly to the root of the existing GitHub repository's main branch, replacing matching files. Wait for GitHub Pages to finish deploying, then open the live app and refresh it.

Version 23 fixes:
- Fixed a JavaScript startup crash caused by old Settings code accessing Royal Queen controls that had already been removed from the page.
- Removed unused Royal Splash JavaScript and obsolete Splash CSS that referenced deleted controls.
- Kept the independent Royal Queen page and navigation.
- Kept the Make Here Royal Queen action on profile cards and profile details.
- Kept the single-winner crown transfer, profile crown badge, winner history, saved winner ID, current Queen portrait and assigned-video playback.
- Updated HTML asset URLs and service-worker cache to v23 to avoid continuing to load old v19/v22 files.
- Removed duplicate service-worker registration and use a network-first update strategy for app documents and assets.
- Preserved the existing local storage key, profiles, profile images, IndexedDB video store, PIN, battery lock, settings and Queen's Guess game.

The Queen award is saved locally in the existing vault data record on the same browser/device. Existing videos remain stored locally in IndexedDB. No media is uploaded to a server.

Testing note: this archive is statically validated and browser-tested in a local Chromium session. GitHub Pages deployment and testing on your Android phone still require publishing this ZIP to the repository.


VAULTPLAY v24 — MANUAL LOAD LATEST CHANGES

PUBLISHING THIS VERSION
1. Extract this ZIP.
2. Upload every file and the assets folder directly into the GitHub repository root (main branch), replacing the old versions. Keep version.json at the repository root.
3. Commit the changes and wait until GitHub Pages has finished deploying.
4. Open the published VAULTPLAY site online. Settings > Load Latest Changes checks the deployed version.json; it does not fetch unpublished ZIP files or private repository files.

HOW THE UPDATE BUTTON WORKS
- The button checks the public GitHub Pages version.json with a fresh network request.
- If a newer version is published, it asks the service worker to install the published app shell and reloads after activation.
- If the check or installation fails, it reports the error and leaves the currently installed app available.
- It does not clear localStorage or IndexedDB and does not delete profiles, images, videos, PIN or preferences.
- This is a manual check only; it does not automatically check on every app launch.

FOR FUTURE RELEASES
When preparing a later release, update the app version constant in app.js, version/build fields in version.json, the cache name and asset query versions in sw.js, and the displayed version in index.html. Keep the precache file list aligned with the files actually shipped. Publish all files together to GitHub Pages.

Note: Updates depend on network access, successful GitHub Pages deployment and browser service-worker support. No browser-based updater can guarantee installation on every device or browser.


VAULTPLAY v26 change-only update:
- Royal Splash animation section/settings are absent in the v24 source baseline; no unrelated Queen features were removed.
- Performer Image search query now uses the performer name plus 'xxx portrait' and opens Google Images.
- Other app files and local-storage/database keys are preserved.
