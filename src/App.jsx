import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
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

export default function App() {
  const [theme, setTheme] = useState(() => {
    const requested = new URLSearchParams(window.location.search).get('theme');
    if (requested === 'dark' || requested === 'light') return requested;
    return localStorage.getItem('zoth_theme') || 'light';
  });
  const [searchOpen, setSearchOpen] = useState(false);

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
