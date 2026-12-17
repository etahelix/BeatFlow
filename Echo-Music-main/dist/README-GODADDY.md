# BeatFlow — GoDaddy Deployment Guide

Upload the entire contents of this `dist/` folder directly into your GoDaddy **cPanel -> File Manager -> `public_html/`** (or the document root for `beatflow.srecieee.org`).

## Included Files
- `index.html`, `styles.css`, `app.js`, `assets/` — Black UI BeatFlow Web Portal & BeatLink Player
- `.htaccess` — Apache rules for CORS, deep links (`/watch`, `/playlist`, `/channel`), and `.apk`/`.exe`/`.dmg`/`.deb`/`.AppImage` MIME types
- `api/updates/latest.json`, `api/updates/releases.json`, `api/canvas.json` — In-app update & canvas endpoints
- `downloads/` — Place or replace release binaries here:
  - `beatflow-v1.4.10.apk`
  - `beatflow-v1.4.10-arm64.apk`
  - `beatflow-desktop-windows-x64.exe`
  - `beatflow-desktop-windows-portable.zip`
  - `beatflow-desktop-macos-arm64.dmg`
  - `beatflow-desktop-macos-x64.dmg`
  - `beatflow-desktop-linux-x86_64.AppImage`
  - `beatflow-desktop-linux.deb`
  - `beatflow-ios.ipa`
