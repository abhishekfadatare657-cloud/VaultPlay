# VAULTPLAY — The Queen's Secret Vault (Version 2.0)

A mobile-first, installable local media organizer with a royal black, crimson and gold interface.

## Included
- Royal Crimson theme with Black & Gold and Queen's Empire alternatives
- Home dashboard, female preset profiles (50), custom profiles and profile detail pages
- Profile portrait upload, clipboard paste where supported, and Google Images search shortcut
- Add videos, images and GIFs from a phone; assign or reassign profiles
- Media preview, search, favorites and remove-from-library action
- Settings for appearance, optional PIN gate, backup/restore and storage estimate
- IndexedDB media storage and local profile settings; no media upload to a server
- PWA manifest and service worker for offline app shell caching

## Run
Open `index.html` in a modern browser, or host the folder on HTTPS (for example GitHub Pages). Install from the browser menu if supported. The service worker requires HTTPS or localhost.

## Important storage notes
Media and profile settings are stored locally in the browser on this device. They do not sync automatically between devices. Clearing browser/site data can erase the library. Export backups regularly. A PIN is a convenience access gate only; it does not encrypt media files. Browser clipboard image reading requires browser support and permission.

## Android
Use Chrome or another modern Android browser. Add media using the system file picker. Large videos consume device/browser storage; if an item cannot be saved, free storage and retry.
