import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, ExternalLink } from 'lucide-react';

export function GetPage() {
  const [copiedKey, setCopiedKey] = useState('');

  const copy = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  const cloneCmd = 'git clone https://github.com/1nc0gn30/zoth.git && cd zoth && npm install && npm run dev';

  return (
    <div className="container">
      <div className="eyebrow">Get Zoth</div>
      <h1 className="h1">Start on your existing computer.</h1>
      <p className="lead">
        You do not need a new operating system to use Zoth. Start right in your browser or run Zoth locally
        on Linux, macOS, or Windows — then step up to ZothOS or ZothOS-Lite whenever you want dedicated hardware.
      </p>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span className="badge" style={{ alignSelf: 'flex-start' }}>1 · Fastest Start</span>
          <h2 style={{ margin: 0 }}>Use your existing computer</h2>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-muted)' }}>
            Clone and launch Zoth locally in seconds, or open the browser-local Projects workspace immediately.
          </p>
          <div className="code-box">
            <code>{cloneCmd}</code>
            <button type="button" className="icon-btn" onClick={() => copy('clone', cloneCmd)} aria-label="Copy clone command">
              {copiedKey === 'clone' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            </button>
          </div>
          <div>
            <Link to="/projects" className="btn btn-primary">Open Browser Workspace</Link>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span className="badge" style={{ alignSelf: 'flex-start' }}>2 · Dedicated &amp; Portable</span>
          <h2 style={{ margin: 0 }}>Workstation, USB &amp; Android</h2>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-muted)' }}>
            Run Zoth as a dedicated Debian 13 workstation, a RAM-only amnesic USB drive, or an Android mobile companion.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a href="https://zothos.nullai.tech" target="_blank" rel="noopener noreferrer" className="btn btn-sm">
              ZothOS Workstation <ExternalLink size={13} aria-hidden="true" />
            </a>
            <a href="https://zothos-lite.nullai.tech" target="_blank" rel="noopener noreferrer" className="btn btn-sm">
              ZothOS-Lite USB <ExternalLink size={13} aria-hidden="true" />
            </a>
            <a href="https://zothnet.nullai.tech" target="_blank" rel="noopener noreferrer" className="btn btn-sm">
              ZothNet Mesh <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
