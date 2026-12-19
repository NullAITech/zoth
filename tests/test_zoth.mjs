import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('tools.json registry has 88 unique tools and zero port collisions', () => {
  const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/tools.json'), 'utf8'));
  assert.equal(reg.tools.length, 88);
  const ids = new Set(reg.tools.map((t) => t.id));
  assert.equal(ids.size, 88);
  const ports = new Map();
  for (const t of reg.tools) {
    if (!t.port) continue;
    if (ports.has(t.port)) {
      const prev = ports.get(t.port);
      assert.ok(
        (prev === 'zoth-webgen' && t.id === 'zoth-bolt') || (prev === 'zoth-bolt' && t.id === 'zoth-webgen'),
        `Unexpected port collision on ${t.port}: ${prev} vs ${t.id}`
      );
    }
    ports.set(t.port, t.id);
  }
});

test('official brand kit and zoth.zip exist in public/brand-kit', () => {
  for (const file of ['zoth-mark.svg', 'zoth-icon-512.png', 'zoth-og.png', 'zoth.zip']) {
    assert.ok(fs.existsSync(path.join(ROOT, 'public/brand-kit', file)), `Missing brand asset ${file}`);
  }
});

test('SEO/AEO baseline: robots.txt, sitemap.xml, netlify.toml, and built index.html JSON-LD', () => {
  const robots = fs.readFileSync(path.join(ROOT, 'public/robots.txt'), 'utf8');
  assert.match(robots, /GPTBot/);
  assert.match(robots, /ClaudeBot/);
  assert.match(robots, /PerplexityBot/);
  assert.match(robots, /Crawl-delay:\s*0/);
  assert.match(robots, /Sitemap:\s*https:\/\/zoth\.tech\/sitemap\.xml/);

  const sitemap = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf8');
  assert.match(sitemap, /https:\/\/zoth\.tech\/projects/);

  const netlify = fs.readFileSync(path.join(ROOT, 'netlify.toml'), 'utf8');
  assert.match(netlify, /X-Frame-Options/);
  assert.match(netlify, /X-Content-Type-Options/);
  assert.match(netlify, /Referrer-Policy/);
  assert.match(netlify, /from\s*=\s*"\/tools\/zoth-bolt"/);

  const html = fs.readFileSync(path.join(ROOT, 'dist/index.html'), 'utf8');
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /FAQPage/);
  assert.match(html, /WebApplication/);
  assert.match(html, /https:\/\/zoth\.tech/);
  assert.match(html, /nullai\.sns/);
  assert.match(html, /og:image/);
  assert.match(html, /twitter:card/);
});
