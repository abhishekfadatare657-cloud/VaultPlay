VAULTPLAY — THE QUEEN'S SECRET VAULT
PROFILE GALLERY UPDATE v7

This ZIP contains the website files. Upload the contents of this folder directly into the root of your existing GitHub repository (replace the old files), commit to the existing main branch, and wait for GitHub Pages to deploy.

Included updates:
- Updated 50 preset female performer profile names.
- Five taps on the battery ring reveal the PIN panel.
- Profile cards open a dedicated full-screen profile page.
- Profile image search opens Google Images with the profile name and a neutral portrait query.
- Choose Image and Paste Image controls remain available on each profile card.
- Clipboard image paste uses the currently selected profile; Android/browser clipboard permissions may limit access.
- Profile-specific video attachment, large video player, playback speed and fullscreen.
- Video counts refresh when videos are assigned, added, or removed.

Important limitations:
- Videos are temporary session items and must be selected again after the browser session ends.
- Profile images and settings are stored locally in this browser. Back up settings before clearing browser data.
- Google Images and clipboard access require an internet connection / supported browser permissions respectively.
- This is a web app, not an Android APK.

Version 9 update: Performer Image search now sends the exact Google Images query: performer name + ' xxx hot pic'. Service worker cache updated to force refreshed assets.


VERSION 10 FIX:
- Search Image uses the selected performer's name plus ' glamour portrait' for a non-explicit Google Images search.
- Service worker cache key changed to vaultplay-static-v10 so previously cached app assets are discarded on activation.
- Existing profile, paste, video, and settings code is otherwise unchanged.


VERSION 11 UPDATE:
- Every profile's Search Image button now opens Google Images with the exact query: performer name + ' intimate portrait'.
- Service worker cache key changed to vaultplay-static-v11 to refresh previously cached assets.
- Other app features are preserved from version 10.
