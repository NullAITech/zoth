import React from 'react';
import { ExternalLink } from 'lucide-react';

const DEVICES = [
  { tag: 'Workstation', title: 'ZothOS', desc: 'Debian 13 (Trixie) + KDE Plasma workstation pre-configured with local AI tools, virtual desktops, and hardened live ISO support.', url: 'https://zothos.nullai.tech', linkLabel: 'Open ZothOS' },
  { tag: 'Portable', title: 'ZothOS-Lite', desc: 'RAM-only amnesic Linux USB edition (toram noswap) that leaves zero trace on host disks when you shut down.', url: 'https://zothos-lite.nullai.tech', linkLabel: 'Open ZothOS-Lite' },
  { tag: 'Networking', title: 'ZothNet', desc: 'Opt-in peer-to-peer mesh networking with 3-hop Sphinx onion routing, local Wi-Fi/UDP discovery, and encrypted messaging.', url: 'https://zothnet.nullai.tech', linkLabel: 'Open ZothNet' },
  { tag: 'Mobile', title: 'ZothTerm & Zoth Cursorz', desc: 'Native Android sovereign terminal (6 package bundles) and autonomous on-device Accessibility computer-use agent.', url: 'https://github.com/1nc0gn30/zoth-cursorz', linkLabel: 'View Mobile Stack' },
  { tag: 'Spatial', title: 'Zoth Spatial Desk', desc: 'Multi-surface spatial workspace for headset and multi-display computing.', url: 'https://nullai.tech', linkLabel: 'Explore Spatial' },
  { tag: 'Physical AI', title: 'FieldKit Standard', desc: 'Hardware telemetry, sensor bridges, and physical AI integration standard by NullAI.', url: 'https://nullai.tech', linkLabel: 'Explore FieldKit' },
];

export function DevicesPage() {
  return (
    <div className="container">
      <div className="eyebrow">Zoth · Devices &amp; Networking</div>
      <h1 className="h1">One product across every device.</h1>
      <p className="lead">
        Start in your browser, extend to your desktop, boot a dedicated workstation or RAM-only USB,
        and connect authorized devices privately over opt-in ZothNet mesh.
      </p>

      <div className="grid-3">
        {DEVICES.map((d) => (
          <div key={d.title} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <span className="badge" style={{ marginBottom: 10 }}>{d.tag}</span>
              <h2 style={{ margin: '0 0 8px', fontSize: 18 }}>{d.title}</h2>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-muted)' }}>{d.desc}</p>
            </div>
            <a href={d.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm" style={{ alignSelf: 'flex-start' }}>
              {d.linkLabel} <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
