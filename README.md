# VaultPlay — The Queen's Secret Vault

A free, local-first web app starter for Android Chrome. It can be published with GitHub Pages and later wrapped as an Android APK.

## Files
Upload these six files directly into the **root** of your GitHub repository:
- `index.html`
- `styles.css`
- `app.js`
- `manifest.json`
- `sw.js`
- `README.md`

## Publish with GitHub Pages
1. Open your repository on GitHub.
2. Choose **Add file → Upload files**.
3. Extract this ZIP on your phone first, then upload the six files (not the ZIP itself) into the repository root.
4. Commit the changes to the `main` branch.
5. Open **Settings → Pages**.
6. Under Build and deployment, choose **Deploy from a branch**, branch `main`, folder `/(root)`, then Save.
7. Wait for the Pages deployment to finish, then open your GitHub Pages URL in Chrome.

## Features in this starter
- Matte black, crimson and antique-gold interface
- Home dashboard and navigation
- 50 editable female performer profile slots (neutral placeholders)
- Add unlimited custom profiles
- Choose profile portrait from device; clipboard image paste where browser supports it
- Google Images search link for each profile
- Add multiple image/video files from device
- Assign media to a profile, reassign, rename, favorite, and remove from VaultPlay
- Media and profile records stored locally in browser IndexedDB
- Optional 4-digit PIN screen
- JSON backup of profile names and media details

## Important limitations
- This is a web app prototype, not a native Android APK.
- Browser storage is local to this browser and device. Clearing browser data can remove VaultPlay's stored media.
- The JSON backup contains names and media metadata, not the actual media files.
- The PIN is a basic convenience lock, not strong encryption. Do not treat it as a secure vault for highly sensitive material.
- The app does not upload media to a VaultPlay server. Browser features and storage limits vary by device.
- The service worker is included as a starter; GitHub Pages serves the app over HTTPS.
