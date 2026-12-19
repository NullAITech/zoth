import React from 'react';
import { Download } from 'lucide-react';

const PALETTE = [
  { name: 'Obsidian Void', hex: '#08080B', ink: '#FAF8F3' },
  { name: 'Editorial Ivory', hex: '#FAF8F3', ink: '#111111' },
  { name: 'Aperture Gold', hex: '#D4AF37', ink: '#08080B' },
  { name: 'Antique Gold', hex: '#9A6B13', ink: '#FAF8F3' },
];

const ASSETS = [
  { label: 'Aperture-Z Mark (SVG)', file: '/brand-kit/zoth-mark.svg', bg: '#08080B' },
  { label: 'Lockup Dark (PNG)', file: '/brand-kit/zoth-lockup-dark-1200.png', bg: '#08080B' },
  { label: 'Lockup Light (PNG)', file: '/brand-kit/zoth-lockup-light-1200.png', bg: '#FAF8F3' },
  { label: 'App Icon 512 (PNG)', file: '/brand-kit/zoth-icon-512.png', bg: '#08080B' },
];

export function BrandPage() {
  return (
    <div className="container">
      <div className="eyebrow">Official Identity · Zoth by NullAI</div>
      <h1 className="h1">Brand Kit</h1>
      <p className="lead">
        Official aperture-Z marks, lockups, OpenGraph cards, and palette tokens for Zoth by NullAI.
      </p>

      <div style={{ marginBottom: 24 }}>
        <a href="/brand-kit/zoth.zip" download className="btn btn-primary">
          <Download size={16} aria-hidden="true" /> Download Complete Kit (zoth.zip · 17 files)
        </a>
      </div>

      <div className="grid-2" style={{ marginBottom: 28 }}>
        {ASSETS.map((a) => (
          <div key={a.file} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ background: a.bg, borderRadius: 12, padding: 24, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 130, border: '1px solid var(--border)' }}>
              <img src={a.file} alt={a.label} style={{ maxHeight: 84, maxWidth: '100%', objectFit: 'contain' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: 14 }}>{a.label}</strong>
              <a href={a.file} download className="btn btn-sm">Download</a>
            </div>
          </div>
        ))}
      </div>

      <div className="eyebrow" style={{ marginBottom: 10 }}>Core Palette</div>
      <div className="grid-2">
        {PALETTE.map((c) => (
          <div
            key={c.hex}
            style={{
              background: c.hex, color: c.ink, padding: '18px 20px', borderRadius: 14,
              border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}
          >
            <strong>{c.name}</strong>
            <code style={{ fontFamily: 'var(--font-mono)' }}>{c.hex}</code>
          </div>
        ))}
      </div>
    </div>
  );
}
