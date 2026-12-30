import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');

test('dist/index.html exists, uses subpath-safe relative assets, and sets mobile viewport-fit=cover', () => {
  const entry = path.join(distDir, 'index.html');
  assert.ok(fs.existsSync(entry), 'Expected dist/index.html to exist');

  const html = fs.readFileSync(entry, 'utf8');
  assert.match(html, /<html[^>]+lang="zh-CN"/i);
  assert.match(html, /<title>[^<]*十年风云[^<]*<\/title>/);
  assert.match(html, /viewport-fit=cover/i, 'Missing viewport-fit=cover for iOS notch / Dynamic Island');
  assert.doesNotMatch(html, /user-scalable=no|maximum-scale=1/i, 'Must never disable accessibility zoom');
  assert.doesNotMatch(html, /(src|href)="\/assets\//i, 'Assets must be relative for GitHub Pages subpath hosting');
  assert.match(html, /href="\.\/manifest\.webmanifest"/i, 'Manifest link must be subpath-safe');
});

test('PWA manifest, service worker, 404 fallback, and icons exist in dist/', () => {
  const manifestPath = path.join(distDir, 'manifest.webmanifest');
  const swPath = path.join(distDir, 'sw.js');
  const fallback404 = path.join(distDir, '404.html');

  assert.ok(fs.existsSync(manifestPath), 'Expected dist/manifest.webmanifest');
  assert.ok(fs.existsSync(swPath), 'Expected dist/sw.js');
  assert.ok(fs.existsSync(fallback404), 'Expected dist/404.html');

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.start_url, './');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);

  for (const icon of manifest.icons) {
    const cleanRel = icon.src.replace(/^\.\//, '');
    const iconFile = path.join(distDir, cleanRel);
    assert.ok(fs.existsSync(iconFile), `Expected icon file to exist: ${iconFile}`);
    assert.ok(fs.statSync(iconFile).size > 200, `Icon file appears empty: ${iconFile}`);
  }

  const swCode = fs.readFileSync(swPath, 'utf8');
  assert.match(swCode, /CACHE_VERSION/);
  assert.match(swCode, /SKIP_WAITING/);
  assert.match(swCode, /caches\.open/);
});
