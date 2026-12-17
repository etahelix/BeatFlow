<p align="center">
  <strong>BeatFlow Desktop</strong>
</p>

<p align="center">
  Official native desktop client for <strong>BeatFlow</strong>, built in Go with hardware-accelerated rendering and zero Electron overhead.
</p>

<p align="center">
  <a href="https://beatflow.srecieee.org/">Website</a> ·
  <a href="https://beatflow.srecieee.org/#download-mac">macOS</a> ·
  <a href="https://beatflow.srecieee.org/#download-linux">Linux</a> ·
  <a href="https://beatflow.srecieee.org/#download-windows">Windows</a> ·
  Maintainer: <strong>main</strong>
</p>

---

## Overview

**BeatFlow Desktop** brings the ad-free music experience from BeatFlow natively to **macOS**, **Windows**, and **Linux**. Written in Go using `mygo`, it launches quickly, uses minimal memory, and integrates deeply with desktop surfaces like the MacBook notch, menu bar / system tray, Discord Rich Presence, and a local MCP server.

### Screenshots

| Full-Screen 3D Album Art | Full-Screen Synced Lyrics |
| :---: | :---: |
| ![Full-Screen 3D Album Art](./assets/full%20screen%20art.png) | ![Full-Screen Synced Lyrics](./assets/full%20screen%20lyrics.png) |

---

## Features

- **Native Go + Hardware UI**: Compiled native binary with GPU-accelerated rendering and fast cold starts across macOS, Windows, and Linux.
- **MacBook Notch & Menu Bar Players**: Compact dynamic notch island with a wavy progress scrubber and live lyric line, plus a menu bar / tray mini player with Up Next queue controls.
- **Full-Screen 3D Art & Synced Lyrics**: Switch between cursor-reactive 3D tilted album art with specular highlight and big left-aligned synced lyrics with click-to-seek navigation.
- **Podcasts & Library Workspace**: Browse podcast shows, episodes, Explore, Home, Library, and Downloads from a unified left navigation rail and `⌘K` search bar.
- **10-Band Equalizer & Audio Controls**: Real-time 10-band EQ (`31 Hz – 16 kHz`) with presets, loudness normalization, configurable track crossfade, playback speed, and audio output switching.
- **Material You & Dynamic Themes**: Monochrome, Tonal Spot, Vibrant, Expressive, and Gradient Aurora palettes with album artwork color extraction and Matugen support.
- **Offline Cache, Downloads & Listening Stats**: Automatic song caching, offline track downloads, on-device listening history & stats, Discord Rich Presence, and local MCP AI control.
- **BeatFlow Connect (LAN Continuity & Sync)**: Pair with BeatFlow Music Android via a 6-digit code to hand off playback at the exact millisecond, remote-control either device, auto-login your Google account, and sync local playlists, Spotify playlists, and podcast progress every 5 minutes.
- **Release Update Notifications**: Checks `BeatFlowMusicApp/Desktop` release tags and opens [`desktop.BeatFlowmusic.fun/update`](https://desktop.BeatFlowmusic.fun/update) when a newer version is available.

---

## BeatFlow Connect (LAN Continuity & Sync)

**BeatFlow Connect** pairs **BeatFlow Music Desktop** with **[BeatFlow Music (Android)](https://github.com/BeatFlowMusicApp/BeatFlow-Music)** over your local Wi-Fi network using mDNS (`_BeatFlowmusic._tcp.`) and a local HTTP/1.1 JSON API — no external servers required.

### Highlights
- **Bidirectional 6-Digit Pairing**: Pair from **Settings → BeatFlow Connect** on either Desktop or Android using a 60-second auto-refreshing 6-digit verification code.
- **Automatic Google Account Sync**: Signs Desktop into your YouTube Music Google account automatically once paired.
- **Local & Spotify Playlist Sync**: Syncs locally created playlists bidirectionally and brings your Android Spotify playlists into **Library → Spotify Playlists** (with on-demand YouTube Music playback resolution).
- **5-Minute Background Sync & Force Sync**: Automatically syncs every 5 minutes and includes a **Force Sync** button plus timestamped **Sync Activity** logs.
- **Live Playback Handoff & Remote Control**: Switch between **This Mac** and your paired phone directly from the playerbar **BeatFlow Connect** button or **Now Playing** device picker, with live track mirroring, seeking, transport controls, and volume sync.

📖 **Full Documentation**: See [docs/BeatFlow_CONNECT.md](./docs/BeatFlow_CONNECT.md) for setup instructions, sync behavior, API endpoints, and troubleshooting.

---

## Downloads

Prebuilt installers and packages are published directly on [GitHub Releases](https://github.com/BeatFlowMusicApp/Desktop/releases/latest) and on [desktop.BeatFlowmusic.fun](https://desktop.BeatFlowmusic.fun/):

| Platform | Architecture | Formats |
| --- | --- | --- |
| **macOS** | Apple Silicon (`arm64`) / Intel (`amd64`) | `.dmg` |
| **Windows** | `x64` (`amd64`) | `-setup-.exe`, `.zip` (Portable) |
| **Linux** | `x86_64` (`amd64`) / `arm64` | `.AppImage`, `.deb`, `.rpm`, `.tar.gz`, `.flatpak` |

---

## Keyboard Shortcuts

| Action | Shortcut |
| --- | --- |
| Search songs, albums, artists, podcasts | `⌘K` / `⌘F` (or `Ctrl+K` / `Ctrl+F`) |
| Home / Explore / Library | `⌘1` / `⌘2` / `⌘3` |
| Open Settings | `⌘,` |
| Refresh view | `⌘R` |
| Close player panel / Full screen | `Esc` |
| Zoom in / out / reset | `⌘=` / `⌘-` / `⌘0` |

---

## Building from Source

### Prerequisites

- **Go** `1.27+` (see [go.mod](./go.mod))
- `curl`, `tar`, and `unzip` for fetching bundled playback tools (`yt-dlp`, `ffmpeg`, `QuickJS`)

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/BeatFlowMusicApp/Desktop.git
   cd Desktop
   ```

2. **Fetch platform media tools** *(optional for minimal builds that rely on system `PATH`)*
   ```bash
   ./scripts/fetch-tools.sh darwin-arm64
   # Supported: darwin-arm64, darwin-amd64, windows-amd64, linux-amd64, linux-arm64
   ```

3. **Run tests**
   ```bash
   go test ./...
   ```

4. **Build the desktop bundle**
   ```bash
   go tool mygo build -platform darwin/arm64
   ```
   Output artifacts are written to `build/` (configured in [mygo.json](./mygo.json)).

---

## Privacy & Security

- **Privacy**: See [docs/PRIVACY.md](./docs/PRIVACY.md) for details on what stays local on your device and how the optional anonymous install ping works.
- **Security**: See [SECURITY.md](./SECURITY.md) for vulnerability reporting instructions.
- **Contributing**: See [CONTRIBUTING.md](./CONTRIBUTING.md) for development setup and pull request guidelines.

---

## Support

- **Support development**: [support.iad1tya.cyou](https://support.iad1tya.cyou/) · [Buy Me a Coffee](https://buymeacoffee.com/iad1tya) · [GitHub Sponsors](https://github.com/sponsors/iad1tya)

---

## Credits & Upstream

**BeatFlow Music Desktop** is forked from and built upon **[Meiro](https://github.com/elianiva/meiro)** by **[Dicha Zelianivan Arkana (`elianiva`)](https://github.com/elianiva)**. Special thanks to `@elianiva` for creating Meiro and the native Go + `mygo` desktop foundation that made this project possible.

- **Upstream Desktop Base**: [github.com/elianiva/meiro](https://github.com/elianiva/meiro)
- **BeatFlow Music Mobile App**: [github.com/BeatFlowMusicApp/BeatFlow-Music](https://github.com/BeatFlowMusicApp/BeatFlow-Music)

---

## License & Legal

- **License**: This project is licensed under the **GNU General Public License v3.0 (GPL-3.0)** — see [LICENSE](./LICENSE). In accordance with GPL-3.0, upstream copyright and license notices are preserved, and any redistributed or modified versions must also be licensed under GPL-3.0.
- **No Affiliation / Trademark Notice**: BeatFlow Music Desktop is an independent open-source project and is **not affiliated with, endorsed by, or sponsored by YouTube, YouTube Music, Google LLC, or Alphabet Inc.** "YouTube" and "YouTube Music" are trademarks of Google LLC; all album artwork, audio streams, and metadata belong to their respective copyright holders.
- **User Responsibility**: By using this software, you agree to comply with YouTube's Terms of Service and all applicable copyright laws in your jurisdiction.
- **Third-Party Tools**: Optional bundled media utilities include `yt-dlp` (Unlicense), `FFmpeg` (LGPL/GPL), and `QuickJS` (MIT).
