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
