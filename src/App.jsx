import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ToolsPage } from './pages/ToolsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { AgentsPage } from './pages/AgentsPage';
import { DevicesPage } from './pages/DevicesPage';
import { GetPage } from './pages/GetPage';
import { BrandPage } from './pages/BrandPage';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('zoth_theme') || 'light');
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
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <main className="page">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/app" element={<Navigate to="/projects" replace />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/tools/zoth-bolt" element={<Navigate to="/tools/zoth-webgen" replace />} />
          <Route path="/tools/:id" element={<ToolDetailPage />} />
          <Route path="/agents" element={<AgentsPage />} />
          <Route path="/devices" element={<DevicesPage />} />
          <Route path="/get" element={<GetPage />} />
          <Route path="/brand" element={<BrandPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
