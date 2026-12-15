# LINGUA Academy — Offline-first PWA starter

## What this package does
- Caches the app shell (HTML, CSS, JavaScript, manifest) with a Service Worker.
- Stores vocabulary in the browser's localStorage.
- Provides offline course outlines and flashcards from locally stored vocabulary.
- Includes an offline center and vocabulary JSON export.

## Important
A Service Worker requires a secure context: HTTPS (or localhost for development).
Opening `index.html` directly as a `file://` URL will not enable PWA offline caching.
This package is a deployable starter, not a cloud-hosted website.

## Deploy
Upload `index.html`, `sw.js`, and `manifest.webmanifest` to the same folder on an HTTPS static host, such as GitHub Pages, Netlify, or Vercel.
Visit the HTTPS URL once while online. Wait for the Service Worker to install, then reload once.
After that, test by turning on Airplane Mode and reopening the site.

## Install on iPhone / iPad
1. Open the HTTPS site in Safari.
2. Tap Share.
3. Choose Add to Home Screen.
4. Launch LINGUA from the Home Screen once while online.
5. Test offline use after the app shell has cached.

## Current limits
- No account system or cross-device cloud sync.
- No remote AI tutor or online content downloads.
- Browser storage can be cleared by the user or the operating system; export backups regularly.
- This starter has a compact sample curriculum. The full course content can be added as local data in later versions.
