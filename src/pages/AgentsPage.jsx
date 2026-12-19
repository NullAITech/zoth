import React from 'react';
import { Link } from 'react-router-dom';

const AGENT_PILLARS = [
  { id: 'zoth-autobot', role: 'Agent Intelligence', title: 'Zoth AutoBot', desc: 'Routes tasks to specialist project bots, tracks continuity across runtimes, and forges new specialists automatically.' },
  { id: 'zoth-bot-os', role: 'Agent Management', title: 'Zoth Bot OS', desc: 'Unified local orchestration gateway for AGY, Hermes, Muse, and Ollama with streaming SSE and fleet telemetry.' },
  { id: 'zoth-memory-vault', role: 'Memory', title: 'Chronicle Vault', desc: 'Local conversation consolidation, friction analysis, and cross-session continuity recall.' },
  { id: 'neuro-memory-daemon', role: 'Long-Term Knowledge', title: 'Neuro-Memory Daemon', desc: 'Local STDP engram memory store synchronized across agents with zero cloud lock-in.' },
  { id: 'zoth-webgen', role: 'Application Development', title: 'Zoth Bolt', desc: 'Local AI application builder integrated into the Zoth workspace.' },
  { id: 'vision-gesture-control', role: 'Computer Automation', title: 'Zoth Cursorz', desc: 'Autonomous desktop and Android computer-use agent with Accessibility UI trees and zero-LLM fast paths.' },
];

export function AgentsPage() {
  return (
    <div className="container">
      <div className="eyebrow">Zoth · Agents &amp; Memory</div>
      <h1 className="h1">Autonomous agents that work locally.</h1>
      <p className="lead">
        Instead of juggling separate agent dashboards, Zoth brings orchestration, specialist routing,
        long-term memory, and computer-use automation into one coherent layer.
      </p>

      <div className="grid-3">
        {AGENT_PILLARS.map((item) => (
          <Link key={item.id} to={`/tools/${item.id}`} className="card card-link">
            <span className="badge" style={{ marginBottom: 10 }}>{item.role}</span>
            <h2 style={{ margin: '0 0 8px', fontSize: 18 }}>{item.title}</h2>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-muted)' }}>{item.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
