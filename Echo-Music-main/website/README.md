# BeatFlow Web Portal & Sharing Server

Official website and web player for **BeatFlow** (`beatflow.srecieee.org`).
Owner & Maintainer: **main**.

---

## Features
- **Pure AMOLED Black UI** (`#000000`) with glassmorphic accents and fluent animations.
- **Dedicated Multi-Platform Downloads**:
  - Android APK (Universal & ARM64)
  - Apple iOS / iPadOS Web App (PWA) & Sideload IPA
  - Apple Mac (macOS Apple Silicon & Intel DMG)
  - Linux (AppImage & Debian/Ubuntu .deb)
  - Windows (64-bit EXE & Portable ZIP)
  - Audio Extensions (320 kbps & Lossless FLAC)
- **Centralized Music Sharing**: Handles shared track deep links (`/watch?v=...`, `/playlist?list=...`) with an in-browser audio preview player and instant intent redirect to the BeatFlow Android app.
- **In-App Update APIs**: Serves `/api/updates/latest.json` and `/api/updates/releases.json` for seamless self-updates in the Android and Desktop apps.

---

## Running Locally

```bash
cd website
npm install
npm start
```

Open your browser at `http://localhost:3000`.

---

## Deployment to `beatflow.srecieee.org`

This website can be deployed to:
1. **Cloudflare Pages / Vercel / Netlify**: Deploy `website/` as a static directory or Node.js server.
2. **VPS / Nginx**: Reverse proxy to `node server.js` running with PM2:
   ```bash
   pm2 start server.js --name "beatflow-portal"
   ```
