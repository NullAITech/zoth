import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import registry from '../data/tools.json';

const CORE_ROUTES = [
  { label: 'Home', sub: 'Studio, ZothOS, Lite, and ZothNet', path: '/' },
  { label: 'Zoth Studio', sub: 'Projects, tools, agents, workstations', path: '/studio' },
  { label: 'ZothOS', sub: 'Eight desktops and the Debian 13 image', path: '/os' },
  { label: 'ZothOS Lite', sub: 'RAM-only USB, agent, and enclave', path: '/lite' },
  { label: 'ZothNet', sub: 'Mesh, mixnet, Vaelor, and ZML', path: '/net' },
  { label: 'World', sub: 'World of Zoth and Zoth Civilization', path: '/world' },
  { label: 'Projects Workspace', sub: 'Browser-local workspace, contrast check & manifest export', path: '/projects' },
  { label: 'All 88 Tools', sub: 'Filter and launch local-first Zoth applications', path: '/tools' },
  { label: 'Agents', sub: 'Zoth AutoBot, Bot OS, Cursorz & Memory', path: '/agents' },
  { label: 'Get Zoth', sub: 'Run on your computer, workstation, USB, or phone', path: '/get' },
  { label: 'Brand Kit', sub: 'Official aperture-Z SVGs, PNGs & palette', path: '/brand' },
];

export function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const tools = useMemo(() => (Array.isArray(registry) ? registry : registry.tools || []), []);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const routeHits = CORE_ROUTES.filter(
      (r) => !q || r.label.toLowerCase().includes(q) || r.sub.toLowerCase().includes(q)
    );
    const toolHits = tools
      .filter((t) => {
        if (!q) return false;
        return (
          String(t.id || '').toLowerCase().includes(q) ||
          String(t.name || '').toLowerCase().includes(q) ||
          String(t.category || '').toLowerCase().includes(q) ||
          String(t.description || '').toLowerCase().includes(q)
        );
      })
      .slice(0, 12)
      .map((t) => ({
        label: t.name || t.id,
        sub: `${t.category || 'Tool'} · /tools/${t.id}`,
        path: `/tools/${t.id}`,
      }));
    return [...routeHits, ...toolHits];
  }, [query, tools]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Universal Zoth Search"
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 80,
        background: 'rgba(8, 8, 11, 0.65)', backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
        padding: '10vh 16px 16px',
      }}
    >
      <div
        className="card"
        onClick={(e) => e.stopPropagation()}
        style={{ width: '100%', maxWidth: 620, padding: 16 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <Search size={18} aria-hidden="true" />
          <input
            autoFocus
            className="input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 88 tools, routes, ZothOS, ZothNet, Cursorz..."
            aria-label="Search tools and routes"
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        <div style={{ maxHeight: 360, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {matches.map((item) => (
            <button
              key={item.path + item.label}
              type="button"
              onClick={() => {
                navigate(item.path);
                onClose();
              }}
              style={{
                textAlign: 'left', padding: '10px 12px', borderRadius: 10,
                border: '1px solid var(--border)', background: 'var(--surface-2)', color: 'var(--ink)',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 14 }}>{item.label}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{item.sub}</div>
            </button>
          ))}
          {matches.length === 0 && (
            <div style={{ padding: 16, fontSize: 13, color: 'var(--ink-muted)' }}>
              No matching tools or routes.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
