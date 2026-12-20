'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');

// Strict whitelist — NEVER deploy the workspace root (contains personal files).
const PUBLIC_FILES = [
  'CNAME',
  '.nojekyll',
  'index.html',
  'trip.html',
  'style.css',
  'app.js',
  'firebase-config.js',
  'manifest.json',
  'service-worker.js',
  'logo-basket.png',
  'icon-192.png',
  'icon-512.png'
];

// Clean and recreate public/
if (fs.existsSync(PUBLIC_DIR)) {
  fs.rmSync(PUBLIC_DIR, { recursive: true, force: true });
}
fs.mkdirSync(PUBLIC_DIR, { recursive: true });

let totalBytes = 0;
console.log('Building clean Firebase Hosting bundle in public/:\n');
for (const file of PUBLIC_FILES) {
  const src = path.join(ROOT, file);
  const dst = path.join(PUBLIC_DIR, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required public file: ${file}`);
  }
  fs.copyFileSync(src, dst);
  const stat = fs.statSync(dst);
  totalBytes += stat.size;
  console.log(`  + ${file} (${(stat.size / 1024).toFixed(1)} KB)`);
}

console.log(`\nDone: ${PUBLIC_FILES.length} files, ${(totalBytes / 1024).toFixed(1)} KB total.`);
