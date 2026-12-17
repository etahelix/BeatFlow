# BeatFlow Android Client

The native Android mobile client is configured as multi-module Gradle project:
- `:app`: Application UI, Jetpack Compose navigation, and screens
- `:core`: Room SQLite database, repositories, and preferences
- `:playback`: Media3 / ExoPlayer audio playback service and queues
- `:innertube`: YouTube Music extractor client
- `:lyrics`: Synced lyrics providers (LRCLIB, Kugou, BetterLyrics, Paxsenix)
- `:audio-dsp`: Axion Equalizer, parametric EQ, and AutoEq engine
- `:usbaudio`: Bit-perfect USB DAC hardware audio routing

## Building the APK
From the repository root:
```bash
./gradlew assembleDebug
```
Output APK: `app/build/outputs/apk/debug/app-debug.apk`
