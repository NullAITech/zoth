import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy, Cpu, Globe, HardDrive, Laptop, Smartphone, Glasses } from 'lucide-react';
import { ZothLogo } from '../components/ZothLogo';

const SURFACES = [
  { icon: Globe, title: 'Browser', desc: 'Open Zoth immediately with zero install. Projects stay local in your browser.', to: '/projects' },
  { icon: Laptop, title: 'Desktop', desc: 'Run Zoth on your existing Linux, macOS, or Windows computer with local models and CLI tools.', to: '/get' },
  { icon: Cpu, title: 'Workstation', desc: 'Boot directly into ZothOS — a hardened Debian 13 + KDE Plasma environment.', to: '/devices' },
  { icon: HardDrive, title: 'Portable', desc: 'Carry ZothOS-Lite on a RAM-only USB drive that leaves zero disk trace on shutdown.', to: '/devices' },
  { icon: Smartphone, title: 'Mobile', desc: 'Control your phone and run local shell tools with ZothTerm and Zoth Cursorz.', to: '/devices' },
  { icon: Glasses, title: 'Spatial', desc: 'Work across multi-window spatial surfaces with Zoth Spatial Desk and FieldKit.', to: '/devices' },
];

export function HomePage() {
  const [copied, setCopied] = useState(false);
  const cmd = 'git clone https://github.com/1nc0gn30/zoth.git && cd zoth && npm install && npm run dev';

  const copyCmd = () => {
    navigator.clipboard?.writeText(cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="container">
      <section className="grid-2" style={{ alignItems: 'center', gap: 32, padding: '16px 0 48px' }}>
        <div>
          <ZothLogo size={24} showWordmark showByline />
          <h1 className="h1">Build with AI on your own machine.</h1>
          <p className="lead">
            Intelligence you control. Computing you own. Your projects, 88 local tools, autonomous agents,
            and devices together in one calm, local-first environment — 100% open access with zero paywalls.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link to="/projects" className="btn btn-primary">
              Open Zoth <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/get" className="btn">Get Zoth</Link>
            <Link to="/tools" className="btn">Browse 88 Tools</Link>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              background: '#08080B',
              borderRadius: 12,
              padding: '32px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              border: '1px solid #2A251A',
            }}
          >
            <img src="/brand-kit/zoth-mark.svg" alt="Zoth official aperture-Z emblem" width={56} height={56} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.18em', color: '#D4AF37' }}>
              INTELLIGENCE YOU CONTROL
            </span>
          </div>

          <div className="code-box">
            <code style={{ whiteSpace: 'nowrap' }}>git clone https://github.com/1nc0gn30/zoth.git</code>
            <button type="button" className="icon-btn" onClick={copyCmd} aria-label="Copy quickstart command">
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: 'var(--ink-muted)' }}>
            <span>Free · Open access · Zero paywalls</span>
            <Link to="/brand" style={{ color: 'var(--gold)', fontWeight: 700, textDecoration: 'none' }}>
              Brand kit →
            </Link>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 24 }}>
        <div className="eyebrow">One Product · Multiple Surfaces</div>
        <h2 className="h2" style={{ marginTop: 6, marginBottom: 20 }}>Run Zoth wherever you work.</h2>
        <div className="grid-3">
          {SURFACES.map(({ icon: Icon, title, desc, to }) => (
            <Link key={title} to={to} className="card card-link">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <Icon size={18} color="var(--gold)" aria-hidden="true" />
                <strong style={{ fontSize: 16 }}>{title}</strong>
              </div>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-muted)' }}>{desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
