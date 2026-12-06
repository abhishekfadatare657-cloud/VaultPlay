VAULTPLAY — THE QUEEN'S SECRET VAULT
Rebuilt web-app prototype ZIP

INCLUDED
- Home screen and clearly visible GAMES section.
- Game 01: QUEEN'S GUESS, a playable three-question multiple-choice quiz with fictional character names.
- Game 02: QUEEN'S FASHION STUDIO with a fictional adult CSS fashion avatar.
- Battery Monitor-style screen appears on every open/reload.
- Tap battery ring five times, then enter PIN.
- First use: create and confirm a 4-digit PIN.
- Later opens: PIN required before home screen.
- Settings: secret target percentage, change PIN, lock now, export backup.
- Wardrobe presets; tap individual garment chips to remove; undo/reset.
- Beauty colour, hair length/volume controls; body proportion sliders; pose/action choices.
- Landscape orientation preference.

OPEN ON ANDROID
1. Extract the ZIP.
2. Open the VAULTPLAY_Rebuilt folder.
3. Open index.html in Chrome or another modern browser.
4. Tap the battery ring five times.
5. First launch: create and confirm a 4-digit PIN.
6. Every later launch/reload: tap five times and enter your PIN.

LIMITATIONS
- This is a local-first web prototype, not a native APK.
- PIN is stored in browser localStorage; it is an app-level gate, not Android system security. Browser data clearing can erase it; a technically skilled person may bypass it.
- Actual battery percentage is shown only if the browser exposes Battery Status API; otherwise --%.
- Secret target is stored as a setting but does not prevent PIN unlock based on physical battery level, so the app remains unlockable at any battery level.
- Fashion avatar is CSS illustration, not a full 3D rig. Pose controls are basic visual states, not full animation.
- Clipboard image paste, full profile library, advanced skeletal animation, and 50 performer profiles are not included in this rebuild.
- Test on your Android device; browser orientation and battery API support vary.
