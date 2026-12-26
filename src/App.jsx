import React, { lazy, Suspense, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HoneycombBrailleBg } from './components/HoneycombBrailleBg';
import { HomePage } from './pages/HomePage';

const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const ToolsPage = lazy(() =>
  import('./pages/ToolsPage').then((m) => ({ default: m.ToolsPage }))
);
const ToolDetailPage = lazy(() =>
  import('./pages/ToolDetailPage').then((m) => ({ default: m.ToolDetailPage }))
);
const AgentsPage = lazy(() =>
  import('./pages/AgentsPage').then((m) => ({ default: m.AgentsPage }))
);
const DevicesPage = lazy(() =>
  import('./pages/DevicesPage').then((m) => ({ default: m.DevicesPage }))
);
const GetPage = lazy(() =>
  import('./pages/GetPage').then((m) => ({ default: m.GetPage }))
);
const BrandPage = lazy(() =>
  import('./pages/BrandPage').then((m) => ({ default: m.BrandPage }))
);
const ProductPage = lazy(() =>
  import('./pages/ProductPage').then((m) => ({ default: m.ProductPage }))
);
const WorldPage = lazy(() =>
  import('./pages/WorldPage').then((m) => ({ default: m.WorldPage }))
);
const GuidesPage = lazy(() =>
  import('./pages/GuidesPage').then((m) => ({ default: m.GuidesPage }))
);
const GuideDetailPage = lazy(() =>
  import('./pages/GuideDetailPage').then((m) => ({ default: m.GuideDetailPage }))
);

const ALIASES = [
  ['/arsenal', '/tools'],
  ['/templates', '/tools'],
  ['/zothos', '/os'],
  ['/zoth-os', '/os'],
  ['/webgen', '/tools/zoth-webgen'],
  ['/swarm', '/tools/zoth-swarm-multiplexer'],
  ['/memory', '/tools/zoth-memory-vault'],
  ['/hexstrike', '/tools/hexstrike-arsenal'],
  ['/autobot', '/tools/zoth-autobot'],
];

const ALIAS_SPLATS = [
  ['/zoth-os/*', '/os'],
  ['/webgen/*', '/tools/zoth-webgen'],
  ['/swarm/*', '/tools/zoth-swarm-multiplexer'],
  ['/memory/*', '/tools/zoth-memory-vault'],
  ['/hexstrike/*', '/tools/hexstrike-arsenal'],
];

const ON_SITE = [
  ['/workstations', '/studio'],
  ['/workstations/*', '/studio'],
  ['/voice', '/studio'],
  ['/bridges', '/agents'],
  ['/consensus', '/agents'],
  ['/faqs', '/get'],
  ['/gallery', '/world'],
  ['/agora', '/studio'],
  ['/vaelor', '/net'],
  ['/ui-kit', '/brand'],
  ['/docs', '/get'],
  ['/docs/*', '/get'],
  ['/ax', '/agents'],
  ['/ax/*', '/agents'],
  ['/adytum', '/world'],
  ['/adytum/*', '/world'],
];

const COMPACT_TOOL_TITLES = {
  'pwa-manifest-builder': 'PWA Manifest Generator & Service Worker Builder — Free Local Tool | Zoth',
  'zoth-webgen': 'Free Local Bolt.diy Fork Online — Zoth Bolt AI Full-Stack Workbench | Zoth',
  'ghidra-mcp-bridge': 'Ghidra MCP & RPC Bridge — Local Binary Reverse Engineering Server | Zoth',
  'aeo-graph-engine': 'AEO Schema.org JSON-LD @graph Generator & AI SEO Studio — Free | Zoth',
  'cwv-speed-engine': 'Core Web Vitals Optimizer & Speed Diagnostic Engine — Free Local Tool | Zoth',
};

const ROUTE_TITLES = {
  '/': 'Zoth — Build with AI on your own machine | by NullAI',
  '/studio': 'Zoth Studio — Local AI Workspace & 88 Open-Access Tools | NullAI',
  '/os': 'ZothOS — Debian 13 Local-First AI Workstation | by NullAI',
  '/lite': 'ZothOS-Lite — RAM-Only Amnesic USB AI Distribution | NullAI',
  '/net': 'ZothNet — Zero-Cloud Sovereign P2P Onion Mixnet in Go | NullAI',
  '/world': 'World of Zoth — 3D Cyber-RPG & Spatial Worlds | NullAI',
  '/projects': 'Zoth Projects — Open-Source AI, OS, Mesh & VR Releases | NullAI',
  '/tools': 'Zoth Tools — 88 Free Local Developer, AI & Security Tools | NullAI',
  '/agents': 'Zoth Agents — Multi-Agent Orchestration, AutoBot & MCP | NullAI',
  '/devices': 'Zoth Devices — Linux, Mac, Windows, Android & Quest 3S | NullAI',
  '/get': 'Get Zoth — Install CLI, Download ZothOS ISO & Quickstart | NullAI',
  '/brand': 'Zoth Brand Kit & Design System Tokens | NullAI',
  '/guides': 'Compact Developer Guides — Local AI, Bolt.diy & PWA Checklists | Zoth',
  '/guides/free-local-ai-developer-tools': 'Free Local AI Developer Tools (Zero Cloud, Open Source) | Zoth',
  '/guides/bolt-diy-local-fork-ollama': 'Run a Free Local Bolt.diy Fork with Ollama & Open Models | Zoth',
  '/guides/pwa-manifest-service-worker-checklist': 'Free PWA Manifest & Service Worker Checklist (100 Lighthouse) | Zoth',
};

export default function App() {
  const location = useLocation();
  const [theme, setTheme] = useState(() => {
    const requested = new URLSearchParams(window.location.search).get('theme');
    if (requested === 'dark' || requested === 'light') return requested;
    return localStorage.getItem('zoth_theme') || 'light';
  });
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    let active = true;
    const cleanPath = location.pathname.replace(/\/+$/, '') || '/';
    const canonicalUrl = cleanPath === '/' ? 'https://zoth.tech/' : `https://zoth.tech${cleanPath}`;
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute('href', canonicalUrl);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);

    const staticTitle = ROUTE_TITLES[cleanPath];
    if (staticTitle) {
      document.title = staticTitle;
    } else if (cleanPath.startsWith('/tools/')) {
      const slug = cleanPath.slice('/tools/'.length);
      if (COMPACT_TOOL_TITLES[slug]) {
        document.title = COMPACT_TOOL_TITLES[slug];
      } else {
        import('./data/tools.json').then((mod) => {
          if (!active) return;
          const list = mod.default?.tools || [];
          const tool = list.find((t) => t.id === slug);
          if (tool) document.title = `${tool.name} (${tool.category}) — Free Local Tool | Zoth`;
        });
      }
    }
    return () => { active = false; };
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('zoth_theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <HoneycombBrailleBg theme={theme} />
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenSearch={() => setSearchOpen(true)}
      />
      {searchOpen && (
        <Suspense fallback={null}>
          <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
      <main className="page">
        <Suspense fallback={<div className="container" style={{ minHeight: '60vh' }} />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/studio" element={<ProductPage id="studio" />} />
            <Route path="/os" element={<ProductPage id="os" />} />
            <Route path="/lite" element={<ProductPage id="lite" />} />
            <Route path="/net" element={<ProductPage id="net" />} />
            <Route path="/world" element={<WorldPage />} />
            <Route path="/games" element={<Navigate to="/world" replace />} />
            <Route path="/app" element={<Navigate to="/projects" replace />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/tools/zoth-bolt" element={<Navigate to="/tools/zoth-webgen" replace />} />
            <Route path="/tools/:id" element={<ToolDetailPage />} />
            <Route path="/agents" element={<AgentsPage />} />
            <Route path="/devices" element={<DevicesPage />} />
            <Route path="/get" element={<GetPage />} />
            <Route path="/brand" element={<BrandPage />} />
            <Route path="/guides" element={<GuidesPage />} />
            <Route path="/guides/:slug" element={<GuideDetailPage />} />
            {ALIASES.map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            {ALIAS_SPLATS.map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            {ON_SITE.map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
