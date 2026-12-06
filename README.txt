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
