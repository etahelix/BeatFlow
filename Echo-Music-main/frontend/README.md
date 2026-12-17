# BeatFlow Frontend Clients

All client applications and user interfaces for **BeatFlow**:

## Client Applications

1. **`web/`**:
   - Modern AMOLED Black UI (`#000000`) web client for `beatflow.srecieee.org`.
   - Download hub for Android APK, macOS (Apple Silicon & Intel), Linux, and Windows.
   - Browser audio preview player for shared track links.
2. **`desktop/`**:
   - Native hardware-accelerated desktop client built in Go for **Apple Mac (macOS)**, **Linux**, and **Windows**.
   - Integrates with MacBook notch, system tray, Discord Rich Presence, and local MCP server.
3. **`android/`**:
   - Mobile Android application built in Kotlin & Jetpack Compose (located in root modules `:app`, `:core`, `:playback`, `:innertube`, `:lyrics`).
   - Bit-perfect USB DAC audio routing, Axion DSP, AutoEq, synced lyrics, and BeatFlow Brain offline recommendations.

## Running the Web Frontend Locally
```bash
cd frontend
npm start
```
Runs at `http://localhost:3000`.
