import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Copy, ExternalLink, Activity, Bot } from 'lucide-react';
import registry from '../data/tools.json';
import { TOOL_BRIEFS, publicDescription } from '../data/toolBriefs.js';
import { getAgentsForTool } from '../data/toolAgents.js';
import { ToolShowcasePlayer } from '../components/ToolShowcasePlayer';

const WHERE = {
  browser: 'In the browser',
  local_cli: 'On your machine',
  'local-daemon': 'Local daemon',
  hybrid: 'Browser and machine',
  webgpu: 'In the browser',
};

const DEFAULT_TITLE = 'Zoth — Build with AI on your own machine | by NullAI';

export function ToolDetailPage() {
  const { id } = useParams();
  const tool = useMemo(() => (registry.tools || []).find((t) => t.id === id), [id]);
  const [copied, setCopied] = useState(false);
  const [probe, setProbe] = useState(null);

  useEffect(() => {
    if (!tool) {
      document.title = `Tool not found — Zoth`;
      return () => {
        document.title = DEFAULT_TITLE;
      };
    }
    document.title = `${tool.name} — Zoth`;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [tool]);

  if (!tool) {
    return (
      <div className="container">
        <Link to="/tools" className="btn btn-sm"><ArrowLeft size={14} aria-hidden="true" /> All Tools</Link>
        <h1 className="h1" style={{ marginTop: 20 }}>Tool not found</h1>
        <p className="lead">No tool with id <code>{id}</code> exists in the registry.</p>
      </div>
    );
  }

  const brief = TOOL_BRIEFS[tool.id];
  const agents = getAgentsForTool(tool);
  const examples = brief?.examples || [];
  const where = WHERE[tool.execution_type] || 'Local';
  const related = (registry.tools || [])
    .filter((t) => t.id !== tool.id && t.category === tool.category)
    .slice(0, 3);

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
      setProbe(`OFFLINE on ${tool.local_url} — run the command below to start it locally`);
    } finally {
      clearTimeout(timer);
    }
  };

  return (
    <article className="container specimen">
      <header className="specimen-head">
        <Link to="/tools" className="btn btn-sm">
          <ArrowLeft size={14} aria-hidden="true" /> All {registry.tool_count || 88} Tools
        </Link>
        <p className="eyebrow">{tool.category} · {where}</p>
        <h1 className="h1">{tool.name}</h1>
        <p className="lead">{brief?.does || tool.description}</p>
        <div className="specimen-meta">
          {tool.port && <span className="badge">:{tool.port}</span>}
          {tool.version && <span className="badge">v{tool.version}</span>}
        </div>
        <div className="specimen-actions">
          {tool.local_url && (
            <button type="button" className="btn" onClick={probeLocal}>
              <Activity size={15} aria-hidden="true" /> Check daemon
            </button>
          )}
          {tool.github && (
            <a href={tool.github} target="_blank" rel="noopener noreferrer" className="btn">
              GitHub <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
        </div>
        {probe && <p className="probe-line" role="status">{probe}</p>}

        {(agents.core.length > 0 || agents.pantheon.length > 0) && (
          <div className="agents-tied" aria-label="Zoth agents tied to this tool">
            <span className="agents-label">
              <Bot size={13} aria-hidden="true" /> Tied to Zoth agents
            </span>
            <div className="agents-row">
              {agents.core.map((a) => (
                <Link key={a.id} to={`/tools/${a.id}`} className="agent-chip agent-chip-core" title={a.role}>
                  <strong>{a.name}</strong>
                  <span>{a.role}</span>
                </Link>
              ))}
              {agents.pantheon.map((p) => (
                <span key={p.name} className="agent-chip agent-chip-pantheon" title={`${p.cadre} · ${p.role}`}>
                  <strong>{p.name}</strong>
                  <span>{p.role}</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </header>

      <ToolShowcasePlayer tool={tool} brief={brief} />

      {examples.length > 0 && (
        <section className="specimen-section" aria-labelledby="uses-heading">
          <h2 id="uses-heading" className="h2">What it is for</h2>
          <p className="eyebrow">{examples.length} uses</p>
          <ol className="example-grid">
            {examples.map((example, index) => (
              <li key={example}>
                <span className="example-n" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <p>{example}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="specimen-section specimen-run" aria-labelledby="run-heading">
        <h2 id="run-heading" className="h2">Run it</h2>
        <p className="eyebrow">Ships with</p>
        <p className="specimen-spec">{publicDescription(tool.description)}</p>
        <div className="code-box">
          <code>{tool.pull || `${tool.id} --help`}</code>
          <button type="button" className="btn btn-sm" onClick={copyPull}>
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        {tool.local_url && (
          <a href={tool.local_url} target="_blank" rel="noopener noreferrer" className="btn">
            Open {tool.local_url} <ExternalLink size={14} aria-hidden="true" />
          </a>
        )}
      </section>

      {related.length > 0 && (
        <section className="specimen-section" aria-labelledby="related-heading">
          <h2 id="related-heading" className="h2">Also in {tool.category}</h2>
          <div className="related-grid">
            {related.map((item) => (
              <Link key={item.id} to={`/tools/${item.id}`} className="card card-link">
                <h3>{item.name}</h3>
                <p>{TOOL_BRIEFS[item.id]?.does || item.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
