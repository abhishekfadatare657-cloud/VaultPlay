VAULTPLAY — QUEEN'S FASHION STUDIO + BATTERY-STYLE SECRET LOCK
Landscape-oriented mobile web prototype

OPEN ON ANDROID
1. Extract this ZIP in your phone's Files app.
2. Open index.html in a modern browser.
3. Rotate the phone horizontally for the intended game layout.
4. If possible, serve from HTTPS or localhost for clipboard API support. Opening as a local file may restrict clipboard access.

SECRET LOCK
- Tap the battery circle five times.
- First use: create and confirm a 4-digit PIN.
- Tap the circle five times again to show the PIN panel.
- Set a private target percentage (5–100, steps of 5) and enter the PIN.
- The target is only an extra secret setting; it does not change the real battery.
- Actual battery display uses the browser Battery Status API only when supported. Many browsers do not expose it.
- Backgrounding may lock the page, but browser lifecycle handling is not equivalent to native Android app security.

INCLUDED
- Landscape-oriented layout and manifest orientation preference.
- Battery-style opening screen, five-tap secret panel, PIN setup/unlock.
- Avatar editor with many body proportion sliders, hair length/volume/style/colour, skin, eye, lip and outfit colours.
- Wardrobe and individual garment selection/removal, undo and reset.
- An opaque base layer is assumed; removal is non-explicit and does not reveal nudity.
- Makeup, footwear and accessories.
- Pose library and saved poses.
- Action Library: hand/arm, head/face, body, walking/dancing, fashion gestures, Flirty & Glamour.
- Selectable, reorderable animation action sequences and duration setting.
- Photo studio backgrounds.
- Profile image choose-file and clipboard paste attempt with improved clipboard image detection and useful fallback message.
- Local saved creations and JSON backup export.

IMPORTANT LIMITATIONS
This is a prototype, not a completed native Android game or full 3D game.
- The avatar is a CSS illustration. Sliders approximate selected proportions; they are not a full morphable 3D body rig.
- Animation sequences are saved and previewed as action lists; full skeletal animation is not implemented.
- Battery Status API support varies by browser and device.
- Clipboard image reading requires browser support, permission, a supported image MIME item and often HTTPS/localhost. Google Images may copy a URL or format the browser cannot read. The app offers Choose Image as a fallback.
- PIN and data are stored in localStorage. Clearing browser data can erase them; this is not bank-grade security.
- A web page cannot fully hide its URL, history, app identity or screenshots.
- This ZIP is a web project; it does not include an APK.
- The ZIP has not been tested on the user's specific Android phone.

PRIVACY
No login or cloud account is required. Local saved data stays in the browser storage on this device unless exported.
