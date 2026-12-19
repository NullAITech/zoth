import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Copy, ExternalLink, Activity } from 'lucide-react';
import registry from '../data/tools.json';

export function ToolDetailPage() {
  const { id } = useParams();
  const tool = useMemo(() => (registry.tools || []).find((t) => t.id === id), [id]);
  const [copied, setCopied] = useState(false);
  const [probe, setProbe] = useState(null);

  if (!tool) {
    return (
      <div className="container">
        <Link to="/tools" className="btn btn-sm"><ArrowLeft size={14} aria-hidden="true" /> All Tools</Link>
        <h1 className="h1" style={{ marginTop: 20 }}>Tool not found</h1>
        <p className="lead">No tool with id <code>{id}</code> exists in the registry.</p>
      </div>
    );
  }

  const copyPull = () => {
    navigator.clipboard?.writeText(tool.pull || `${tool.id} --help`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const probeLocal = async () => {
    if (!tool.local_url) return;
    setProbe('Checking local daemon...');
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 2000);
    try {
      const res = await fetch(`${tool.local_url}/health`, { signal: ctrl.signal });
      setProbe(res.ok ? `ONLINE (${tool.local_url} · HTTP ${res.status})` : `HTTP ${res.status} at ${tool.local_url}`);
    } catch {
      setProbe(`OFFLINE on ${tool.local_url} — run CLI command below to start locally`);
    } finally {
      clearTimeout(timer);
    }
  };

  return (
    <div className="container">
      <Link to="/tools" className="btn btn-sm" style={{ marginBottom: 20 }}>
        <ArrowLeft size={14} aria-hidden="true" /> All {registry.tool_count || 88} Tools
      </Link>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <span className="badge">{tool.category}</span>
          <span className="badge">100% Open Access</span>
          {tool.port && <span className="badge">Local Daemon :{tool.port}</span>}
          {tool.version && <span className="badge">v{tool.version}</span>}
        </div>

        <h1 className="h1" style={{ margin: 0 }}>{tool.name}</h1>
        <p className="lead" style={{ margin: 0 }}>{tool.description}</p>

        <div className="code-box">
          <code>{tool.pull || `${tool.id} --help`}</code>
          <button type="button" className="btn btn-sm" onClick={copyPull}>
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy CLI'}
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {tool.local_url && (
            <>
              <button type="button" className="btn btn-primary" onClick={probeLocal}>
                <Activity size={15} aria-hidden="true" /> Check Local Daemon
              </button>
              <a href={tool.local_url} target="_blank" rel="noopener noreferrer" className="btn">
                Open {tool.local_url} <ExternalLink size={14} aria-hidden="true" />
              </a>
            </>
          )}
          {tool.github && (
            <a href={tool.github} target="_blank" rel="noopener noreferrer" className="btn">
              GitHub Repository <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
        </div>

        {probe && (
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, padding: '10px 14px', borderRadius: 10, background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
            {probe}
          </div>
        )}
      </div>
    </div>
  );
}
