#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GUIDES, GUIDE_BY_SLUG } from '../src/data/guides.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SITEMAP_PATH = path.join(ROOT, 'public', 'sitemap.xml');
const TOOLS_PATH = path.join(ROOT, 'src', 'data', 'tools.json');
const BASE_URL = 'https://zoth.tech';

const STATIC_META = {
  '/studio': {
    title: 'Zoth Studio — Local AI Workspace & 88 Open-Access Tools | NullAI',
    description: 'Run Zoth Studio in your browser or on your own machine: 88 free local developer, AI, security, and creative tools with zero paywalls.',
  },
  '/os': {
    title: 'ZothOS — Debian 13 Local-First AI Workstation | by NullAI',
    description: 'Reproducible Debian 13 KDE Plasma 6 Linux workstation pre-wired with local LLMs, MCP servers, security labs, and 88 developer tools.',
  },
  '/lite': {
    title: 'ZothOS-Lite — RAM-Only Amnesic USB AI Distribution | NullAI',
    description: 'Bootable RAM-only amnesic Linux USB built for private offline AI inference, 56 open-weight model presets, and zero persistent disk traces.',
  },
  '/net': {
    title: 'ZothNet — Zero-Cloud Sovereign P2P Onion Mixnet in Go | NullAI',
    description: '3/5-hop Sphinx onion circuits, RFC 1928 SOCKS5 proxy, cover traffic, Vaelor L1 DAG, and 15 MCP tools built in Go with zero cloud relays.',
  },
  '/world': {
    title: 'World of Zoth — 3D Cyber-RPG & Spatial Worlds | NullAI',
    description: 'Explore World of Zoth in the browser, Android, and Meta Quest 3S VR alongside interactive 3D worlds built by NullAI.',
  },
  '/projects': {
    title: 'Zoth Projects — Open-Source AI, OS, Mesh & VR Releases | NullAI',
    description: 'Browse all live Zoth and NullAI projects: Zoth Studio, ZothOS, ZothOS-Lite, ZothNet, FieldKit, and Quest 3S VR releases.',
  },
  '/tools': {
    title: 'Zoth Tools — 88 Free Local Developer, AI & Security Tools | NullAI',
    description: 'Explore all 88 open-access Zoth Studio tools: MCP inspectors, OSINT workbenches, AEO compilers, Core Web Vitals, POD calculators, and AI security proxies.',
  },
  '/agents': {
    title: 'Zoth Agents — Multi-Agent Orchestration, AutoBot & MCP | NullAI',
    description: 'Coordinate Antigravity, Hermes Agent, Claude Code, and local Ollama models with AutoBot hysteresis, Neuro-Memory STDP, and stdio MCP.',
  },
  '/devices': {
    title: 'Zoth Devices — Linux, Mac, Windows, Android & Quest 3S | NullAI',
    description: 'Run Zoth across Linux workstations, RAM-only USB drives, Android phones, Ray-Ban Meta FieldKit, and Meta Quest 3S VR headsets.',
  },
  '/get': {
    title: 'Get Zoth — Install CLI, Download ZothOS ISO & Quickstart | NullAI',
    description: 'Install Zoth locally, download verified ZothOS and ZothOS-Lite ISOs, or launch browser tools immediately with zero account required.',
  },
  '/brand': {
    title: 'Zoth Brand Kit & Design System Tokens | NullAI',
    description: 'Official Zoth visual identity, sovereign gold and editorial ivory tokens, SVG marks, and shared @zoth/ui design guidelines.',
  },
  '/guides': {
    title: 'Compact Developer Guides — Local AI, Bolt.diy & PWA Checklists | Zoth',
    description: 'Copy-paste playbooks for free local AI developer tools, running a local Bolt.diy fork with Ollama, and shipping 100 Lighthouse Progressive Web Apps.',
  },
};

// Edward Sturm Compact Keyword refinements for high-signal tool routes in Search Console
const COMPACT_TOOL_META = {
  'pwa-manifest-builder': {
    title: 'PWA Manifest Generator & Service Worker Builder — Free Local Tool | Zoth',
    description: 'Free in-browser PWA Manifest Generator, Service Worker compiler, offline cache architect, and ZIP bundle exporter. Runs 100% locally with zero signups or paywalls.',
  },
  'zoth-webgen': {
    title: 'Free Local Bolt.diy Fork Online — Zoth Bolt AI Full-Stack Workbench | Zoth',
    description: 'Free local Bolt.diy fork and AI full-stack web app generator with 19+ LLM providers, local Ollama models, MCP tools, and 1-click Netlify deploy. Zero paywalls.',
  },
  'ghidra-mcp-bridge': {
    title: 'Ghidra MCP & RPC Bridge — Local Binary Reverse Engineering Server | Zoth',
    description: 'Local Ghidra MCP & JSON-RPC 2.0 binary reverse engineering bridge for ELF, PE, Mach-O, and WASM files. Disassemble, decompile, and inspect Shannon entropy locally.',
  },
  'aeo-graph-engine': {
    title: 'AEO Schema.org JSON-LD @graph Generator & AI SEO Studio — Free | Zoth',
    description: 'Free in-browser Answer Engine Optimization (AEO/GEO) compiler and Schema.org JSON-LD @graph validator with live semantic auditing and MCP export.',
  },
  'cwv-speed-engine': {
    title: 'Core Web Vitals Optimizer & Speed Diagnostic Engine — Free Local Tool | Zoth',
    description: 'Free in-browser Core Web Vitals speed diagnostic engine and DOM AST optimizer for LCP, INP, TBT, and CLS with PWA manifest export. Zero telemetry.',
  },
};

function escHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function patchHtml(template, url, title, description, extraLd = '', replaceLd = false, staticBody = '') {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escHtml(description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escHtml(url)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escHtml(url)}" />`
  );
  if (extraLd) {
    if (replaceLd && /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i.test(html)) {
      html = html.replace(
        /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
        `<script type="application/ld+json">${extraLd}</script>`
      );
    } else {
      html = html.replace('</head>', `  <script type="application/ld+json">${extraLd}</script>\n</head>`);
    }
  }
  if (staticBody) {
    html = html.replace('<div id="root"></div>', `<div id="root"></div>\n  <noscript>${staticBody}</noscript>`);
  }
  return html;
}

function buildGuideShellHtml(guide) {
  const toolLinks = guide.featuredTools
    .map((t) => `<li><a href="/tools/${escHtml(t.id)}">${escHtml(t.label)}</a></li>`)
    .join('');
  const sectionHtml = guide.sections
    .map((sec) => {
      const paras = (sec.paragraphs || []).map((p) => `<p>${escHtml(p)}</p>`).join('');
      const bullets = sec.bullets?.length
        ? `<ul>${sec.bullets.map((b) => `<li>${escHtml(b)}</li>`).join('')}</ul>`
        : '';
      const code = sec.code ? `<pre><code>${escHtml(sec.code)}</code></pre>` : '';
      return `<section><h2>${escHtml(sec.heading)}</h2>${paras}${bullets}${code}</section>`;
    })
    .join('');
  const faqHtml = guide.faq
    .map((f) => `<div><h3>${escHtml(f.question)}</h3><p>${escHtml(f.answer)}</p></div>`)
    .join('');
  return `<main class="container"><h1>${escHtml(guide.h1)}</h1><p>${escHtml(guide.lead)}</p><nav aria-label="Referenced tools"><ul>${toolLinks}</ul></nav>${sectionHtml}<section><h2>Frequently Asked Questions</h2>${faqHtml}</section><nav aria-label="All tools"><a href="/tools">Browse all 88 local tools</a> · <a href="/guides">All Zoth guides</a></nav></main>`;
}

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const toolsRaw = JSON.parse(fs.readFileSync(TOOLS_PATH, 'utf8'));
const toolById = new Map((toolsRaw.tools || []).map((t) => [t.id, t]));
const sitemap = fs.readFileSync(SITEMAP_PATH, 'utf8');
const locs = [...sitemap.matchAll(/<loc>(https:\/\/zoth\.tech[^<]*)<\/loc>/g)].map((m) => m[1]);

let generated = 0;
for (const loc of locs) {
  const pathname = new URL(loc).pathname.replace(/\/+$/, '') || '/';
  if (pathname === '/') continue;

  let title = `Zoth — ${pathname.slice(1)} | by NullAI`;
  let description = 'Open-access local-first AI developer tool built by Neal Frazier Tech & NullAI.';
  let extraLd = '';
  let replaceLd = false;
  let staticBody = '';

  if (STATIC_META[pathname]) {
    title = STATIC_META[pathname].title;
    description = STATIC_META[pathname].description;
    if (pathname === '/guides') {
      const links = GUIDES.map((g) => `<li><a href="/guides/${escHtml(g.slug)}">${escHtml(g.h1)}</a></li>`).join('');
      staticBody = `<main class="container"><h1>Compact Developer Guides</h1><p>${escHtml(description)}</p><ul>${links}</ul></main>`;
    }
  } else if (pathname.startsWith('/guides/')) {
    const slug = pathname.slice('/guides/'.length);
    const guide = GUIDE_BY_SLUG[slug];
    if (guide) {
      title = guide.title;
      description = guide.description;
      replaceLd = true;
      staticBody = buildGuideShellHtml(guide);
      extraLd = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            headline: guide.h1,
            description: guide.description,
            url: loc,
            datePublished: guide.datePublished,
            dateModified: guide.datePublished,
            image: `${BASE_URL}/brand-kit/zoth-og.png`,
            author: {
              '@type': 'Person',
              name: 'Neal Frazier',
              url: 'https://www.nealfrazier.tech/',
            },
            publisher: {
              '@type': 'Organization',
              name: 'Neal Frazier Tech • NullAI Platform',
              url: BASE_URL,
              logo: {
                '@type': 'ImageObject',
                url: `${BASE_URL}/brand-kit/zoth-icon-512.png`,
              },
            },
            mainEntityOfPage: { '@type': 'WebPage', '@id': loc },
          },
          {
            '@type': 'FAQPage',
            mainEntity: guide.faq.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Zoth', item: `${BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BASE_URL}/guides` },
              { '@type': 'ListItem', position: 3, name: guide.h1, item: loc },
            ],
          },
        ],
      });
    }
  } else if (pathname.startsWith('/tools/')) {
    const slug = pathname.slice('/tools/'.length);
    const tool = toolById.get(slug);
    if (tool) {
      const compact = COMPACT_TOOL_META[slug];
      title = compact ? compact.title : `${tool.name} (${tool.category}) — Free Local Tool | Zoth`;
      description = compact ? compact.description : (tool.description || description).slice(0, 160);
      extraLd = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: tool.name,
        url: loc,
        applicationCategory: tool.category || 'DeveloperApplication',
        operatingSystem: 'Linux, macOS, Windows, Web',
        description: tool.description,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        sameAs: tool.github ? [tool.github] : undefined,
      });
    }
  }

  // Write dist/<route>.html so Netlify serves HTTP 200 with zero trailing-slash redirect
  const outPath = path.join(DIST, `${pathname.slice(1)}.html`);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, patchHtml(template, loc, title, description, extraLd, replaceLd, staticBody), 'utf8');
  generated++;
}

console.log(`[zoth-seo] Generated ${generated} self-canonical HTML route shells in dist/`);
