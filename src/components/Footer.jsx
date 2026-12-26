import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Check, Copy } from 'lucide-react';
import { ZothLogo } from './ZothLogo';

const SOL_ADDR = 'GG2eQbVh8ut1BK6j1A2tz7pSySdLpD38BgyEhGcxdXoK';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const copySol = () => {
    navigator.clipboard?.writeText(SOL_ADDR);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <ZothLogo size={18} showWordmark showByline />
            <span>
              Engineered by{' '}
              <a href="https://github.com/1nc0gn30" target="_blank" rel="noopener noreferrer">
                Neal Frazier Tech (@1nc0gn30)
              </a>{' '}
              •{' '}
              <a href="https://nullai.tech" target="_blank" rel="noopener noreferrer">
                NullAI Platform
              </a>{' '}
              · <span className="badge" title="NullAI Web3 Domain">nullai.sns</span> ·{' '}
              <a href="https://www.nealfrazier.tech" target="_blank" rel="noopener noreferrer">
                nealfrazier.tech
              </a>{' '}
              ·{' '}
              <a href="https://1nc0gn30.si" target="_blank" rel="noopener noreferrer">
                1nc0gn30.si
              </a>{' '}
              ·{' '}
              <a href="https://zoth.tech" target="_blank" rel="noopener noreferrer">
                zoth.tech
              </a>
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
            <Link to="/world" className="btn btn-sm">World</Link>
            <Link to="/guides/free-local-ai-developer-tools" className="btn btn-sm">Guides</Link>
            <Link to="/brand" className="btn btn-sm">Brand Kit</Link>
            <a href="https://www.nealfrazier.tech/learn" target="_blank" rel="noopener noreferrer" className="btn btn-sm">Free Courses</a>
            <a
              href="https://buy.stripe.com/3cIfZg27PdKo2D64Ocfw40X"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-primary"
            >
              <Coffee size={14} aria-hidden="true" />
              Buy Us a Coffee
            </a>
            <button type="button" className="btn btn-sm" onClick={copySol} title={SOL_ADDR}>
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copied ? 'Copied SOL' : 'SOL Tip'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
