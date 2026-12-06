VAULTPLAY — THE QUEEN'S SECRET VAULT
Version 3.0 • Local-first mobile web app

FILES
- index.html: app structure and screens
- styles.css: responsive black / crimson / antique-gold design
- app.js: app interactions and local storage
- manifest.json: installable web app metadata
- sw.js: offline shell cache
- .nojekyll: prevents GitHub Pages Jekyll processing

RUN
1. Extract this ZIP.
2. Keep all files together in the same folder.
3. Open index.html in a modern browser for basic local testing. Some APIs require HTTPS.
4. For GitHub Pages, upload the CONTENTS of this folder (not the folder itself) to the repository root on main.
5. Keep Settings > Pages set to Deploy from a branch / main / (root).

FEATURES
- Premium dark royal theme with mobile bottom navigation
- Battery Monitor-style lock screen, five-tap access gesture, four-digit PIN create/change
- Battery API reading when supported by the browser
- 50 fictional adult female profile presets plus custom profiles
- Profile portrait file picker and clipboard image paste where browser permissions allow
- Google Images search shortcut per fictional profile
- Video file selection, session preview and profile assignment
- Games Arcade with playable Queen's Guess quiz and Fashion Studio entry
- Fashion avatar: wardrobe presets, individual garment removal, undo/reset, opaque base bodysuit
- Beauty controls, stylized proportions and pose presets
- Save/load outfits locally
- Animation action library, sequence ordering, preview and saved sequences
- Settings backup export/import and local app-data reset
- Responsive mobile layout and offline static shell

IMPORTANT LIMITATIONS
- This is a static browser app, not a native Android APK.
- GitHub Pages is public hosting. Do not store private/sensitive media in the repository.
- Profile photos and app settings are stored in browser localStorage; storage limits vary and clearing browser data can erase them.
- Video items are session-only in this version. The original phone video is not copied, uploaded or deleted; selecting it creates a temporary playback URL.
- Clipboard image paste depends on Android browser support, HTTPS, user gesture and permission. If blocked, use Add photo to pick the image from the device.
- Battery percentage may show --% because many Android browsers do not expose navigator.getBattery(). PIN access still works.
- Five-tap gesture reveals PIN setup/access. PIN is app-level protection, not Android system security; it can be bypassed by clearing browser storage or inspecting client-side code.
- Secret target percentage is saved as a setting only; it does not gate unlock on actual battery level to prevent lockout.
- Fashion avatar is a stylized 2D CSS prototype, not a full skeletal 3D model. Animation sequences change preset poses; they are not frame-by-frame 3D motion capture.
- Only fictional adult fully clothed avatar styling is included. No real-person nude reconstruction.
- Test on the target phone after deployment. Browser support and permissions vary.

VAULTPLAY VERSION 4.0 — GAME UPDATE
==================================
Only the two games have been redesigned in this update. Existing profile, media,
PIN lock, settings, backup, saved outfit and animation-studio code/data structures
are retained. Do not delete your browser data when updating the hosted files.

QUEEN'S GUESS
- Uses the profile library already stored in this browser.
- Shows only profiles that have a saved portrait image.
- Shows four shuffled profile names, score, streak and correct/wrong feedback.
- Each photo appears once per round. Add portrait images to profiles before play.

QUEEN'S FASHION STUDIO
- New compact landscape-first studio layout with Wardrobe, Body Parts, Poses,
  Camera and quality controls.
- Uses Three.js and GLTFLoader from jsDelivr CDN; internet is required to load
  the 3D engine the first time.
- Import a rigged adult character model in .GLB format. Individual skeleton
  bones/joints can then be selected and rotated on X/Y/Z, with reset, mirror
  (when matching left/right bone names exist), undo/redo, random pose, saved
  poses, saved looks and screenshot export.
- Landscape orientation lock is requested when supported by the Android browser.
  If not supported, rotate the phone manually. Browser fullscreen/orientation
  restrictions may vary by device.
- The wardrobe includes ten dress-style reference thumbnails and additional
  tops, bottoms, hair, makeup, shoes and accessory references. These thumbnails
  are not fitted 3D garments. Actual live clothing changes require compatible
  garment GLB assets rigged/fitted to the same character skeleton. The optional
  clothing asset picker currently explains this requirement; it does not perform
  automatic garment fitting.
- No rigged character GLB is bundled. A still image cannot provide movable
  joints. The user must supply a compatible rigged .GLB/.GLTF model. A model with
  a skeleton is required; static models will not expose body-part controls.

UPDATING
- Extract the ZIP and upload the CONTENTS of VAULTPLAY_COMPLETE into the existing
  GitHub repository root on main, replacing the old project files.
- Keep the same browser profile/site storage. Do not use Clear App Data.
- GitHub Pages must deploy from main / (root).
- Test first with a portrait added to a profile and a rigged .GLB model.

LIMITATIONS
- This remains a browser/PWA-style project, not a native Android APK.
- The 3D renderer requires an internet connection for the Three.js CDN modules.
- Uploaded model files are not saved persistently by this version; reselect the
  model after a page reload. Existing app backup does not embed the GLB file.
- Fashion Studio 3D clothing references are thumbnails only until fitted 3D
  clothing assets and a garment-fitting pipeline are added.


VERSION 5.0 UPDATE
- Restores portrait-primary app orientation and removes the Fashion Studio game, its navigation and its associated animation studio screens.
- Performer cards now open a profile detail view and show videos assigned to that profile.
- Video playback now opens inside VaultPlay with native controls, fullscreen support where available, playback speed and format-error guidance.
- The existing localStorage key vaultplay_complete_v3 is intentionally unchanged so existing profile images, PIN, settings and stored data remain available.
- Video selections still use temporary browser object URLs and remain session-only; reselect videos after closing/reopening the app.
- Export a backup before updating. Never upload private media or backup files to a public GitHub repository.
