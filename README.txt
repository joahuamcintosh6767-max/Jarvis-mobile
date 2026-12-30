JARVIS PWA PACKAGE

This package is based on your uploaded JARVIS HTML dashboard.
Included:
- index.html: your dashboard, prepared for app-style installation
- manifest.webmanifest: app name, display mode, and icon references
- sw.js: basic offline cache/service worker
- icons/: 192px and 512px app icons

IMPORTANT:
A home-screen-installable PWA must be served from a secure HTTPS website (or localhost).
This ZIP does not install itself and is not an APK. First publish the contents of this folder
to a static HTTPS host. Then open the published HTTPS address in Chrome on Android and use
the browser menu's Install app or Add to Home screen option if offered.
Voice recognition depends on browser support and microphone permission. Dashboard readings
are simulated; the page does not control phone hardware.
