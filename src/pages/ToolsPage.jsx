import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import registry from '../data/tools.json';
import { publicDescription } from '../data/toolBriefs.js';

export function ToolsPage() {
  const tools = useMemo(() => registry.tools || [], []);
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(tools.map((t) => t.category || 'General'))).sort()],
    [tools]
  );
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((t) => {
      if (cat !== 'All' && (t.category || 'General') !== cat) return false;
      if (!q) return true;
      return (
        t.id.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        String(t.description || '').toLowerCase().includes(q) ||
        String(t.category || '').toLowerCase().includes(q)
      );
    });
  }, [tools, query, cat]);

  return (
    <div className="container">
      <div className="eyebrow">Unified Registry · {tools.length} Local-First Tools</div>
      <h1 className="h1">Tools</h1>
      <p className="lead">
        Every Zoth application in one index. Open a tool for what it does and the jobs it is for.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
        <Link to="/guides/free-local-ai-developer-tools" className="btn btn-sm">
          Guide: Free Local AI Dev Tools
        </Link>
        <Link to="/guides/bolt-diy-local-fork-ollama" className="btn btn-sm">
          Guide: Local Bolt.diy Fork + Ollama
        </Link>
        <Link to="/guides/pwa-manifest-service-worker-checklist" className="btn btn-sm">
          Guide: 100 Lighthouse PWA Checklist
        </Link>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
        <div style={{ position: 'relative', flex: '1 1 280px' }}>
          <Search size={16} aria-hidden="true" style={{ position: 'absolute', left: 14, top: 14, color: 'var(--ink-faint)' }} />
          <input
            className="input"
            style={{ paddingLeft: 40 }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search all ${tools.length} tools...`}
            aria-label="Search tools"
          />
        </div>
        <select
          className="input"
          style={{ width: 'auto', minWidth: 200 }}
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          aria-label="Filter by category"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 14 }}>
        Showing <strong>{filtered.length}</strong> of {tools.length} tools
      </div>

      <div className="grid-3">
        {filtered.map((t) => (
          <Link key={t.id} to={`/tools/${t.id}`} className="card card-link">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <span className="badge">{t.category || 'Tool'}</span>
              {t.port && (
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-faint)' }}>
                  :{t.port}
                </span>
              )}
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: 17, fontWeight: 700 }}>{t.name}</h2>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-muted)' }}>{publicDescription(t.description)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
