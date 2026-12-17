# BeatFlow Backend Services

All backend and server-side components for the **BeatFlow** ecosystem:

## Modules
1. **`server/`**:
   - Central Node.js HTTP/Express API server for `beatflow.srecieee.org`.
   - Handles in-app update checks (`/api/updates/latest.json`, `/api/updates/releases.json`).
   - Resolves music sharing deep links (`/watch?v=...`, `/playlist?list=...`).
   - Serves dynamic canvas video artwork (`/api/canvas.json`).
2. **`extensions/`**:
   - `320kbs-extension/`: Cloudflare Worker audio resolver for 320 kbps streaming.
   - `lossless-extension/`: Multi-provider lossless FLAC audio streaming server.

## Quick Start
```bash
cd backend
npm install
npm start
```
Runs on `http://localhost:3000` (serving `beatflow.srecieee.org`).
