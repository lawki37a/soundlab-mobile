# SoundLab Mobile (Offline PWA)

A 100% offline, zero-dependency browser DAW inspired by FL Studio Mobile—built with pure HTML, CSS, JavaScript, and the Web Audio API.

## Important: One Quick Rename Before Uploading

Gmail blocks `.js` files inside ZIP archives, so the service worker file is named `sw.txt` in this package.
**Rename `sw.txt` to `sw.js`** after unzipping.

## Included Files

- `index.html` — Complete SoundLab Mobile DAW with PWA manifest & service worker pre-wired
- `manifest.json` — PWA install metadata
- `sw.txt` — Rename to `sw.js` (offline caching service worker)
- `icon-192.png` / `icon-512.png` — Home screen & app icons
- `README.md` — Deployment guide

## Deploy to GitHub & Cloudflare Pages

1. Unzip `soundlab-mobile-pwa-gmail.zip`.
2. Rename `sw.txt` to `sw.js`.
3. Create a new repository at https://github.com/new and upload all 6 files directly to the root of the repo.
4. In Cloudflare Dashboard, go to **Workers & Pages -> Create -> Pages -> Connect to Git**, select your repo, leave **Build command** blank, set **Build output directory** to `.`, and click **Save and Deploy**.
5. Open your live `.pages.dev` URL on mobile or desktop and tap **Install App** / **Add to Home Screen** to run SoundLab Mobile completely offline.
