# BeatFlow

<div align="center">
  <img src="assets/banner.png" alt="BeatFlow Banner" width="100%"/>

  <p><b>A modern, high-fidelity music streaming ecosystem with ad-free playback, real-time synced lyrics, lossless audio extensions, and dedicated multi-platform clients.</b></p>
  <p><b>Owner & Maintainer:</b> main Â· <b>Official Portal:</b> <a href="https://beatflow.srecieee.org">beatflow.srecieee.org</a></p>
</div>

---

## 🏛️ Architecture: Frontend & Backend Separation

The entire BeatFlow ecosystem is organized into dedicated **Frontend** and **Backend** directories:

```
BeatFlow-Music-main/
├── backend/                  # ALL BACKEND & SERVER-SIDE SERVICES
│   ├── server/               # API & Web Server (Node.js/Express for beatflow.srecieee.org)
│   │   ├── api/updates/      # In-app update manifests (latest.json, releases.json)
│   │   ├── api/canvas.json   # Video canvas artwork provider
│   │   └── server.js         # HTTP/API server with music sharing deep link resolver
│   └── extensions/           # Audio Resolver Backend Services
│       ├── 320kbs-extension/ # Cloudflare Worker high-quality 320 kbps streaming server
│       └── lossless-extension/# High-resolution lossless audio extension
│
├── frontend/                 # ALL USER-FACING CLIENT APPLICATIONS
│   ├── web/                  # Black UI Portal & Web Player (HTML, CSS, JavaScript)
│   ├── desktop/              # Native Go Desktop Client (Apple macOS, Linux, Windows)
│   └── android/              # Native Android Client guide & architecture map
│
├── app/                      # Android Mobile Client Module (Jetpack Compose, Media3)
├── core/                     # Shared database (Room SQLite), repositories
├── innertube/                # YouTube Music catalog extractor & streaming resolver
├── lyrics/                   # Synced lyrics subsystem (LRCLIB, Kugou, etc.)
└── playback/                 # Audio playback service, caching, queues, USB DSP
```

---

## 🌟 Multi-Platform Ecosystem

All downloads, in-app updates, and song sharing are centralized through **[beatflow.srecieee.org](https://beatflow.srecieee.org)**:

| Platform | Software Type | Description | Link |
| :--- | :--- | :--- | :--- |
| **Android** | Native Mobile APK | Bit-perfect USB DAC, Axion DSP, AutoEq, synced lyrics, offline downloads | [Download APK](https://beatflow.srecieee.org/#download-android) |
| **Apple iOS / iPadOS** | Web App (PWA) & IPA | Fullscreen lockscreen player, PWA home-screen app, and sideload package | [Open iOS Portal](https://beatflow.srecieee.org/#download-apple) |
| **Apple Mac (macOS)** | Native Desktop DMG | Hardware accelerated Go client for Apple Silicon (M1â€“M4) & Intel with notch visualizer | [Download Mac App](https://beatflow.srecieee.org/#download-mac) |
| **Linux** | AppImage / DEB | Universal AppImage & Debian/Ubuntu package with MPRIS media control | [Download Linux](https://beatflow.srecieee.org/#download-linux) |
| **Windows** | 64-bit EXE / Portable | Windows 10 & 11 native desktop player with system media transport | [Download Windows](https://beatflow.srecieee.org/#download-windows) |
| **Web Portal** | Node.js / HTML5 Web Player | Official website with deep-link music sharing player and update APIs | [Visit Portal](https://beatflow.srecieee.org) |

---

## 🚀 Quick Start Guides

### 1. Launching Backend Services
```bash
cd backend
npm install
npm start
```
Runs the API server and serves `beatflow.srecieee.org` endpoints at `http://localhost:3000`.

### 2. Running Frontend Web Client
```bash
cd frontend
npm start
```
Launches the frontend portal with the black AMOLED UI.

### 3. Building Android Client APK
```bash
./gradlew assembleDebug
```
Output APK is generated at `app/build/outputs/apk/debug/app-debug.apk`.

### 4. Running Native Desktop Client (macOS, Linux, Windows)
```bash
cd frontend/desktop
go run main.go
```

---

## 👤 Owner & Maintainer

- **Owner**: `main`
- **Domain**: [beatflow.srecieee.org](https://beatflow.srecieee.org)
- **License**: [GPL-3.0](LICENSE)
