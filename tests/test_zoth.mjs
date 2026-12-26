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

test('every tool has 10–20 unique real-use examples', () => {
  const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/tools.json'), 'utf8'));
  const src = fs.readFileSync(path.join(ROOT, 'src/data/toolBriefs.js'), 'utf8');
  assert.doesNotMatch(src, /password zoth/i);
  const ids = reg.tools.map((t) => t.id);
  for (const id of ids) {
    assert.match(src, new RegExp(`"${id}": \\{`), `missing brief for ${id}`);
  }
  const blocks = src.split(/\n  "[^"]+": \{/).slice(1);
  assert.equal(blocks.length, ids.length);
  for (const block of blocks) {
    const does = block.match(/does: "([^"]+)"/);
    assert.ok(does && does[1].length > 40, 'brief is missing a plain-language lead');
    const exampleBlock = block.split('examples:')[1].split(']')[0];
    const examples = [...exampleBlock.matchAll(/"((?:\\.|[^"\\])*)"/g)].map((m) => m[1]);
    assert.ok(examples.length >= 10 && examples.length <= 20, `example count ${examples.length}`);
    assert.equal(new Set(examples).size, examples.length, 'duplicate example inside a tool');
  }
});

test('the specimen hides the live-image default password', async () => {
  const { publicDescription } = await import('../src/data/toolBriefs.js');
  const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/tools.json'), 'utf8'));
  const os = reg.tools.find((t) => t.id === 'zoth-os');
  const shown = publicDescription(os.description);
  assert.doesNotMatch(shown, /password/i);
  assert.match(shown, /Debian 13/);
  assert.match(shown, /KDE Plasma/);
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
  assert.match(sitemap, /https:\/\/zoth\.tech\/world/);
  assert.match(sitemap, /https:\/\/zoth\.tech\/guides\/free-local-ai-developer-tools/);
  assert.match(sitemap, /https:\/\/zoth\.tech\/guides\/bolt-diy-local-fork-ollama/);
  assert.match(sitemap, /https:\/\/zoth\.tech\/guides\/pwa-manifest-service-worker-checklist/);

  for (const slug of [
    'free-local-ai-developer-tools',
    'bolt-diy-local-fork-ollama',
    'pwa-manifest-service-worker-checklist',
  ]) {
    const shell = fs.readFileSync(path.join(ROOT, 'dist/guides', `${slug}.html`), 'utf8');
    assert.match(shell, new RegExp(`rel="canonical"\\s+href="https://zoth\\.tech/guides/${slug}"`));
    assert.match(shell, /"@type":"Article"/);
    assert.match(shell, /"@type":"FAQPage"/);
  }

  const netlify = fs.readFileSync(path.join(ROOT, 'netlify.toml'), 'utf8');
  assert.match(netlify, /X-Frame-Options/);
  assert.match(netlify, /X-Content-Type-Options/);
  assert.match(netlify, /Referrer-Policy/);
  assert.match(netlify, /from\s*=\s*"\/tools\/zoth-bolt"/);
  assert.doesNotMatch(netlify, /\/workstations\/\*/);

  const ids = new Set(
    JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/tools.json'), 'utf8')).tools.map((t) => t.id),
  );
  for (const to of netlify.matchAll(/to\s*=\s*"(\/tools\/[^":]+)"/g)) {
    assert.ok(ids.has(to[1].slice('/tools/'.length)), `redirect target missing tool ${to[1]}`);
  }

  const html = fs.readFileSync(path.join(ROOT, 'dist/index.html'), 'utf8');
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /FAQPage/);
  assert.match(html, /WebApplication/);
  assert.match(html, /https:\/\/zoth\.tech/);
  assert.match(html, /nullai\.sns/);
  assert.match(html, /og:image/);
  assert.match(html, /twitter:card/);
  assert.doesNotMatch(html, /zoth\.nullai\.tech|zothos\.nullai\.tech|zothos-lite\.nullai\.tech|zothnet\.nullai\.tech/);
});

test('pages do not send visitors to the four old product hosts', () => {
  const banned = /zoth\.nullai\.tech|zothos\.nullai\.tech|zothos-lite\.nullai\.tech|zothnet\.nullai\.tech/;
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.name === 'tools.json') continue;
      if (entry.isDirectory()) walk(full);
      else if (/\.(jsx|js|css|html|md)$/.test(entry.name)) files.push(full);
    }
  };
  walk(path.join(ROOT, 'src'));
  files.push(path.join(ROOT, 'index.html'), path.join(ROOT, 'README.md'));
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    assert.doesNotMatch(text, banned, path.relative(ROOT, file));
  }
  const showcases = fs.readFileSync(path.join(ROOT, 'src/data/showcases.js'), 'utf8');
  assert.match(showcases, /npx @nullaitech\/zoth studio/);
  assert.match(showcases, /sudo bash build\/build-iso\.sh/);
  assert.match(showcases, /node server\.js/);
  assert.match(showcases, /make build/);
});
