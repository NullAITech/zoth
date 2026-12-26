import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, Wrench } from 'lucide-react';
import { GUIDES, GUIDE_BY_SLUG } from '../data/guides.js';

export function GuideDetailPage() {
  const { slug } = useParams();
  const guide = GUIDE_BY_SLUG[slug];
  const [copiedKey, setCopiedKey] = useState(null);

  if (!guide) {
    return (
      <div className="container">
        <Link to="/guides" className="btn btn-sm">
          <ArrowLeft size={14} aria-hidden="true" /> All Guides
        </Link>
        <h1 className="h1" style={{ marginTop: 20 }}>Guide not found</h1>
        <p className="lead">No developer guide matches <code>{slug}</code>.</p>
      </div>
    );
  }

  const otherGuides = GUIDES.filter((g) => g.slug !== guide.slug);

  const copyCode = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <article className="container specimen">
      <header className="specimen-head">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          <Link to="/guides" className="btn btn-sm">
            <ArrowLeft size={14} aria-hidden="true" /> All Guides
          </Link>
          <Link to="/tools" className="btn btn-sm">
            <Wrench size={14} aria-hidden="true" /> All 88 Tools
          </Link>
        </div>
        <p className="eyebrow">{guide.eyebrow}</p>
        <h1 className="h1">{guide.h1}</h1>
        <p className="lead">{guide.lead}</p>
        <div className="specimen-meta">
          <span className="badge">{guide.readTime}</span>
          <span className="badge">Updated {guide.datePublished}</span>
          <span className="badge">100% Free · Zero Paywalls</span>
        </div>
      </header>

      <section className="specimen-section" aria-labelledby="tools-heading">
        <h2 id="tools-heading" className="h2">Direct Tools Referenced in This Guide</h2>
        <div className="grid-2" style={{ marginTop: 14 }}>
          {guide.featuredTools.map((tool) => (
            <Link key={tool.id} to={`/tools/${tool.id}`} className="card card-link" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--gold)', marginBottom: 4 }}>
                  /tools/{tool.id}
                </div>
                <strong style={{ fontSize: 15 }}>{tool.label}</strong>
              </div>
              <ArrowRight size={16} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--gold)' }} />
            </Link>
          ))}
        </div>
      </section>

      {guide.sections.map((section, idx) => (
        <section key={section.heading} className="specimen-section">
          <h2 className="h2">{section.heading}</h2>
          {section.paragraphs?.map((para) => (
            <p key={para} style={{ fontSize: 15.5, color: 'var(--ink-muted)', maxWidth: '72ch', margin: '0 0 14px' }}>
              {para}
            </p>
          ))}
          {section.bullets?.length > 0 && (
            <ul style={{ margin: '10px 0 16px', paddingLeft: 20, display: 'grid', gap: 10, maxWidth: '72ch', color: 'var(--ink-muted)', fontSize: 15 }}>
              {section.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {section.code && (
            <div className="code-box" style={{ alignItems: 'flex-start', marginTop: 14 }}>
              <pre style={{ margin: 0, overflowX: 'auto', fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.55, flex: 1 }}>
                <code>{section.code}</code>
              </pre>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => copyCode(`sec-${idx}`, section.code)}
                style={{ flexShrink: 0 }}
              >
                {copiedKey === `sec-${idx}` ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copiedKey === `sec-${idx}` ? 'Copied' : 'Copy'}
              </button>
            </div>
          )}
        </section>
      ))}

      <section className="specimen-section" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="h2">Frequently Asked Questions</h2>
        <div style={{ display: 'grid', gap: 14, marginTop: 14 }}>
          {guide.faq.map((item) => (
            <div key={item.question} className="card">
              <h3 style={{ margin: '0 0 8px', fontSize: 16.5, fontWeight: 700 }}>{item.question}</h3>
              <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink-muted)' }}>{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="specimen-section" aria-labelledby="more-guides-heading">
        <h2 id="more-guides-heading" className="h2">More Local Developer Guides</h2>
        <div className="grid-2" style={{ marginTop: 14 }}>
          {otherGuides.map((g) => (
            <Link key={g.slug} to={`/guides/${g.slug}`} className="card card-link">
              <div className="eyebrow" style={{ marginBottom: 6 }}>{g.readTime}</div>
              <h3 style={{ margin: '0 0 8px', fontSize: 16.5, fontWeight: 700 }}>{g.h1}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-muted)' }}>{g.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
