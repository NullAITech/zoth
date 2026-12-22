import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy } from 'lucide-react';

export function GetPage() {
  const [copiedKey, setCopiedKey] = useState('');

  const copy = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  const startCmd = 'npx @nullaitech/zoth studio';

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
            Run the studio on the computer you already have, or open the browser workspace on this site.
          </p>
          <div className="code-box">
            <code>{startCmd}</code>
            <button type="button" className="icon-btn" onClick={() => copy('start', startCmd)} aria-label="Copy start command">
              {copiedKey === 'start' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            </button>
          </div>
          <div>
            <Link to="/projects" className="btn btn-primary">Open Browser Workspace</Link>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span className="badge" style={{ alignSelf: 'flex-start' }}>2 · Dedicated &amp; Portable</span>
          <h2 style={{ margin: 0 }}>Workstation, USB, and mesh</h2>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-muted)' }}>
            The install for the workstation, the USB, and the mesh is on each product page.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link to="/os#install" className="btn btn-sm">ZothOS image</Link>
            <Link to="/lite#install" className="btn btn-sm">ZothOS Lite</Link>
            <Link to="/net#install" className="btn btn-sm">ZothNet</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
