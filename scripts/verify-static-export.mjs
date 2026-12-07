import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { generateSearchIndex } from './build-search-index.mjs';

const root = process.cwd();
const publicIndexPath = path.join(root, 'public/search-index.json');
const exportRoot = path.join(root, 'out');
const exportIndexPath = path.join(exportRoot, 'search-index.json');
const sitemapPath = path.join(exportRoot, 'sitemap.xml');

assert.ok(fs.existsSync(exportRoot), 'Static export directory out/ is missing; run npm run build first.');
assert.ok(fs.existsSync(publicIndexPath), 'Generated public/search-index.json is missing.');
assert.ok(fs.existsSync(exportIndexPath), 'search-index.json was not copied into the static export.');

const sourceIndex = fs.readFileSync(publicIndexPath, 'utf8');
const exportedIndex = fs.readFileSync(exportIndexPath, 'utf8');
assert.deepEqual(JSON.parse(sourceIndex), generateSearchIndex(), 'The checked-in generated search index is stale.');
assert.equal(exportedIndex, sourceIndex, 'The exported search index differs from the generated public asset.');

assert.ok(fs.existsSync(sitemapPath), 'sitemap.xml is missing from the static export.');
const sitemap = fs.readFileSync(sitemapPath, 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url));
assert.ok(sitemapUrls.length > 0, 'sitemap.xml contains no URLs.');

for (const url of sitemapUrls) {
  const route = decodeURIComponent(url.pathname).replace(/^\/+|\/+$/g, '');
  const htmlPath = route ? path.join(exportRoot, `${route}.html`) : path.join(exportRoot, 'index.html');
  assert.ok(fs.existsSync(htmlPath), `Sitemap URL has no exported page: ${url.pathname} (expected ${htmlPath})`);
}

for (const scene of ['about-teal', 'contact-amber', 'skills-purple', 'work-blue']) {
  for (const width of [640, 1024, 1600]) {
    const asset = `images/space/${scene}-${width}.webp`;
    assert.ok(fs.existsSync(path.join(exportRoot, asset)), `Static image asset missing from export: ${asset}`);
  }
}

for (const asset of [
  'images/projects/trace_engine-640.webp',
  'images/projects/trace_engine-1200.webp',
  'images/projects/trace_engine-1920.webp',
]) {
  assert.ok(fs.existsSync(path.join(exportRoot, asset)), `Static image asset missing from export: ${asset}`);
}

console.log(`Static export verified: ${sitemapUrls.length} sitemap routes, generated search index, and responsive WebP assets.`);
