import React, { useEffect, useMemo, useState } from 'react';
import { Download, Plus, Trash2, Upload } from 'lucide-react';

const STORAGE_KEY = 'zoth_local_projects_v1';

function hexToRgb(hex) {
  const clean = String(hex || '').replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return [17, 17, 17];
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function luminance([r, g, b]) {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(hexA, hexB) {
  const l1 = luminance(hexToRgb(hexA));
  const l2 = luminance(hexToRgb(hexB));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const DEFAULT_PROJECTS = [
  {
    id: 'proj-default',
    name: 'My Zoth App',
    accent: '#D4AF37',
    background: '#08080B',
    notes: 'Local-first project stored strictly in this browser.',
    updatedAt: new Date().toISOString(),
  },
];

export function ProjectsPage() {
  const [projects, setProjects] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      return Array.isArray(saved) && saved.length > 0 ? saved : DEFAULT_PROJECTS;
    } catch {
      return DEFAULT_PROJECTS;
    }
  });
  const [activeId, setActiveId] = useState(() => projects[0]?.id || 'proj-default');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  const active = useMemo(
    () => projects.find((p) => p.id === activeId) || projects[0],
    [projects, activeId]
  );

  const ratio = useMemo(
    () => (active ? contrastRatio(active.accent, active.background) : 1),
    [active]
  );

  const manifestJson = useMemo(() => {
    if (!active) return '{}';
    return JSON.stringify(
      {
        name: active.name,
        short_name: active.name.slice(0, 12),
        start_url: '/',
        display: 'standalone',
        theme_color: active.accent,
        background_color: active.background,
      },
      null,
      2
    );
  }, [active]);

  const updateActive = (patch) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === active.id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p
      )
    );
  };

  const addProject = () => {
    const id = `proj-${Date.now()}`;
    const next = {
      id,
      name: `Project ${projects.length + 1}`,
      accent: '#D4AF37',
      background: '#08080B',
      notes: '',
      updatedAt: new Date().toISOString(),
    };
    setProjects((prev) => [next, ...prev]);
    setActiveId(id);
  };

  const removeProject = (id) => {
    if (projects.length <= 1) return;
    const next = projects.filter((p) => p.id !== id);
    setProjects(next);
    if (activeId === id) setActiveId(next[0].id);
  };

  const exportBundle = () => {
    const payload = { schema: 'zoth-project/v1', project: active, manifest: JSON.parse(manifestJson) };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${active.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'zoth-project'}.zoth-project.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBundle = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const proj = parsed.project || parsed;
        if (!proj.name) return;
        const imported = {
          id: `proj-${Date.now()}`,
          name: String(proj.name),
          accent: proj.accent || '#D4AF37',
          background: proj.background || '#08080B',
          notes: String(proj.notes || ''),
          updatedAt: new Date().toISOString(),
        };
        setProjects((prev) => [imported, ...prev]);
        setActiveId(imported.id);
      } catch {
        // ignore invalid json
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="container">
      <div className="eyebrow">Zoth · Projects Workspace</div>
      <h1 className="h1">One project. Every tool connected.</h1>
      <p className="lead">
        Work stays locally in this browser with zero sign-up. Check live WCAG contrast, generate a synced
        web app manifest, and export portable <code>.zoth-project.json</code> bundles.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
        <button type="button" className="btn btn-primary" onClick={addProject}>
          <Plus size={16} aria-hidden="true" /> New Project
        </button>
        <button type="button" className="btn" onClick={exportBundle}>
          <Download size={16} aria-hidden="true" /> Export .zoth-project.json
        </button>
        <label className="btn" style={{ cursor: 'pointer' }}>
          <Upload size={16} aria-hidden="true" /> Import Bundle
          <input type="file" accept=".json" onChange={importBundle} style={{ display: 'none' }} />
        </label>
      </div>

      <div className="grid-2">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="eyebrow">Saved in this browser ({projects.length})</div>
          {projects.map((p) => (
            <div
              key={p.id}
              onClick={() => setActiveId(p.id)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '12px 14px', borderRadius: 12, cursor: 'pointer',
                border: `1.5px solid ${p.id === active.id ? 'var(--gold)' : 'var(--border)'}`,
                background: p.id === active.id ? 'var(--gold-bg)' : 'var(--surface-2)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 14, height: 14, borderRadius: '50%', background: p.accent, border: '1px solid var(--border-strong)' }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{p.name}</div>
                  <div style={{ fontSize: 11.5, fontFamily: 'var(--font-mono)', color: 'var(--ink-muted)' }}>
                    {p.accent} on {p.background}
                  </div>
                </div>
              </div>
              {projects.length > 1 && (
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Delete ${p.name}`}
                  onClick={(e) => { e.stopPropagation(); removeProject(p.id); }}
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          ))}
        </div>

        {active && (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="eyebrow">Active Project · Live WCAG Contrast &amp; Manifest</div>
            <label style={{ fontSize: 12.5, fontWeight: 700 }}>
              Project Name
              <input
                className="input"
                style={{ marginTop: 6 }}
                value={active.name}
                onChange={(e) => updateActive({ name: e.target.value })}
              />
            </label>

            <div className="grid-2">
              <label style={{ fontSize: 12.5, fontWeight: 700 }}>
                Accent Color
                <input
                  type="color"
                  className="input"
                  style={{ marginTop: 6, padding: 4 }}
                  value={active.accent}
                  onChange={(e) => updateActive({ accent: e.target.value })}
                />
              </label>
              <label style={{ fontSize: 12.5, fontWeight: 700 }}>
                Background Color
                <input
                  type="color"
                  className="input"
                  style={{ marginTop: 6, padding: 4 }}
                  value={active.background}
                  onChange={(e) => updateActive({ background: e.target.value })}
                />
              </label>
            </div>

            <div
              style={{
                padding: '14px 16px', borderRadius: 12,
                background: active.background, color: active.accent,
                border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}
            >
              <strong>Live Contrast Preview ({ratio.toFixed(2)}:1)</strong>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                {ratio >= 7 ? 'AAA PASS' : ratio >= 4.5 ? 'AA PASS' : 'LOW CONTRAST'}
              </span>
            </div>

            <label style={{ fontSize: 12.5, fontWeight: 700 }}>
              Project Notes
              <textarea
                className="input"
                rows={3}
                style={{ marginTop: 6, resize: 'vertical' }}
                value={active.notes}
                onChange={(e) => updateActive({ notes: e.target.value })}
              />
            </label>

            <div>
              <div className="eyebrow" style={{ marginBottom: 6 }}>Synced manifest.json</div>
              <pre style={{ margin: 0, padding: 12, borderRadius: 10, background: 'var(--surface-2)', fontSize: 12, fontFamily: 'var(--font-mono)', overflowX: 'auto' }}>
                {manifestJson}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
