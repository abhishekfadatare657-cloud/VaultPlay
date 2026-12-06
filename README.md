# VaultPlay — Web Starter

**Your Media. Your Control.**

This is the first web version of VaultPlay, designed to be hosted with GitHub Pages and later packaged as an Android app.

## Included in this starter
- Responsive dark interface with purple accents
- Home dashboard and bottom navigation
- Add local video, image and GIF files
- Local IndexedDB storage for selected media
- Create custom profiles
- Remove an item from VaultPlay without deleting the original file in the phone's folders
- Basic PWA manifest and service worker

## Important storage note
The app stores a copy of each selected file inside this browser's local site storage (IndexedDB), so it can show it again after refresh. It does not upload files to GitHub or a server. This uses device storage and can be lost if browser/site data is cleared or the app is uninstalled. It is not yet a full file-manager that edits files in their original folders.

## Publish with GitHub Pages
1. Create a GitHub account and a new **public** repository named `VaultPlay`.
2. Upload the contents of this folder (not the ZIP file itself) to the repository's root.
3. Open repository **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site. Open the URL GitHub shows.

## Add to Android home screen
Open the published site in Chrome → menu ⋮ → **Add to Home screen** or **Install app**, if offered.

## Next development stages
1. Add profile assignment and media filtering.
2. Add favorites, search, tags, and sorting.
3. Improve video playback and profile management.
4. Add backup/export and restore.
5. Package the web app into an Android APK and test Android file access.

## Privacy
Do not upload private media files to the GitHub repository. Only upload these app source files. The GitHub repository contains the app code, not the media you add inside the running app.
