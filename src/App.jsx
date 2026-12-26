import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import toolsData from './data/tools.json';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { HoneycombBrailleBg } from './components/HoneycombBrailleBg';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ToolsPage } from './pages/ToolsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { AgentsPage } from './pages/AgentsPage';
import { DevicesPage } from './pages/DevicesPage';
import { GetPage } from './pages/GetPage';
import { BrandPage } from './pages/BrandPage';
import { ProductPage } from './pages/ProductPage';
import { WorldPage } from './pages/WorldPage';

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

const TOOL_BY_ID = new Map((toolsData.tools || []).map((t) => [t.id, t]));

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
    const cleanPath = location.pathname.replace(/\/+$/, '') || '/';
    const canonicalUrl = cleanPath === '/' ? 'https://zoth.tech/' : `https://zoth.tech${cleanPath}`;
    let title = ROUTE_TITLES[cleanPath];
    if (!title && cleanPath.startsWith('/tools/')) {
      const tool = TOOL_BY_ID.get(cleanPath.slice('/tools/'.length));
      if (tool) title = `${tool.name} (${tool.category}) — Free Local Tool | Zoth`;
    }
    if (title) document.title = title;
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute('href', canonicalUrl);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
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
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <main className="page">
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
      </main>
      <Footer />
    </>
  );
}
