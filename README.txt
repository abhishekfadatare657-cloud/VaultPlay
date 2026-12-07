VAULTPLAY — THE QUEEN'S SECRET VAULT
Version 22.0 — Royal Queen Award section

Publish by uploading every file and folder inside this ZIP directly to the root of the existing GitHub repository's main branch, replacing matching files. Wait for GitHub Pages to finish deploying, then refresh the app.

Version 22 changes:
- Added a dedicated Royal Queen section and navigation item.
- Added “Make Here Royal Queen” to every profile card and profile details. Selecting a new Queen transfers the single crown from the previous winner.
- The Royal Queen section automatically displays the current winner's saved profile photo and assigned videos.
- The Play button opens the app's existing video player for the Queen's assigned video. Assign videos through Profile Details or the Media Library.
- Current Queen crown badge remains visible on her profile card. Winner history remains on Home and in the new Royal Queen section.
- Removed the previous Royal Splash controls and history panel from Settings, plus the old splash overlay from the page.
- Preserved existing profile IDs, localStorage data key, PIN, battery lock, profile photos, media IndexedDB, video assignments, Queen winner ID/history, customization settings and Queen's Guess game.
- Updated service-worker cache to v22.

The Queen award is saved locally in the existing vault data record on the same browser/device. Existing videos remain stored locally in IndexedDB. No media is uploaded to a server.
