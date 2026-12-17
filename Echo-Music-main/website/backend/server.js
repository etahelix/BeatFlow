const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// Resolve Frontend Directory flexibly
let FRONTEND_DIR = path.join(__dirname, '..', '..', 'frontend', 'web');
if (!fs.existsSync(FRONTEND_DIR)) {
  FRONTEND_DIR = path.join(__dirname, '..', 'frontend');
}
if (!fs.existsSync(FRONTEND_DIR)) {
  FRONTEND_DIR = path.join(__dirname, 'frontend');
}

const API_DIR = path.join(__dirname, 'api');

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.apk': 'application/vnd.android.package-archive',
  '.dmg': 'application/x-apple-diskimage',
  '.deb': 'application/vnd.debian.binary-package',
  '.AppImage': 'application/x-executable'
};

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  let pathname = parsedUrl.pathname;

  // 1. API routes
  if (pathname.startsWith('/api/')) {
    const apiSubPath = pathname.replace(/^\/api\//, '');
    let apiFilePath = path.join(API_DIR, apiSubPath);

    if (!path.extname(apiFilePath) && fs.existsSync(apiFilePath + '.json')) {
      apiFilePath += '.json';
    }

    if (fs.existsSync(apiFilePath) && fs.statSync(apiFilePath).isFile()) {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
      fs.createReadStream(apiFilePath).pipe(res);
      return;
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'API endpoint not found', requested: pathname }));
      return;
    }
  }

  // 2. SPA & Deep links routing
  if (pathname === '/watch' || pathname === '/playlist' || pathname === '/channel' || pathname === '/') {
    pathname = '/index.html';
  }

  // 3. Static frontend files
  let filePath = path.join(FRONTEND_DIR, pathname);

  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    const ext = path.extname(pathname);
    if (!ext || ext === '.html') {
      filePath = path.join(FRONTEND_DIR, 'index.html');
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  res.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`⚡ BeatFlow Backend & API Server Running`);
  console.log(`🌐 Local:    http://localhost:${PORT}`);
  console.log(`🔗 Domain:   https://beatflow.srecieee.org`);
  console.log(`👤 Owner:    main`);
  console.log(`📁 Frontend: ${FRONTEND_DIR}`);
  console.log(`📁 APIs:     ${API_DIR}`);
  console.log(`======================================================\n`);
});
