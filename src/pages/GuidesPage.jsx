import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { GUIDES } from '../data/guides.js';

export function GuidesPage() {
  return (
    <div className="container">
      <div className="eyebrow">Developer Playbooks · Local-First Engineering</div>
      <h1 className="h1">Compact Developer Guides</h1>
      <p className="lead">
        Concrete, copy-paste playbooks for running local AI tools, Ollama-backed Bolt.diy forks, and 100-Lighthouse Progressive Web Apps with zero cloud lock-in.
      </p>

      <div className="grid-3">
        {GUIDES.map((guide) => (
          <Link key={guide.slug} to={`/guides/${guide.slug}`} className="card card-link">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <span className="badge">
                <BookOpen size={12} aria-hidden="true" /> Guide
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-faint)' }}>
                {guide.readTime}
              </span>
            </div>
            <h2 style={{ margin: '0 0 10px', fontSize: 18, fontWeight: 700, lineHeight: 1.25 }}>
              {guide.h1}
            </h2>
            <p style={{ margin: '0 0 14px', fontSize: 13.5, color: 'var(--ink-muted)' }}>
              {guide.description}
            </p>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: 'var(--gold)' }}>
              Read guide <ArrowRight size={14} aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>

      <section className="specimen-section" style={{ marginTop: 40 }}>
        <div className="card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <h2 className="h2" style={{ marginBottom: 6 }}>Explore All 88 Local Tools</h2>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-muted)' }}>
              Every guide connects directly to open-access Zoth browser studios, CLI utilities, and MCP servers.
            </p>
          </div>
          <Link to="/tools" className="btn btn-primary">
            Browse All 88 Tools <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
