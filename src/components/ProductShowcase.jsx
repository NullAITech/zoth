import React from 'react';
import { Link } from 'react-router-dom';

function Difference({ difference }) {
  return (
    <section className="diff" aria-label="What makes this different">
      <p className="diff-claim">{difference.claim}</p>
      <div className="diff-heads" aria-hidden="true">
        <span>The usual</span>
        <span>Zoth</span>
      </div>
      {difference.rows.map((row) => (
        <div className="diff-row" key={row.here}>
          <p><span className="diff-tag">The usual</span>{row.usual}</p>
          <p><span className="diff-tag">Zoth</span>{row.here}</p>
        </div>
      ))}
    </section>
  );
}

function PartAction({ part }) {
  if (!part.action) return null;
  if (part.to) {
    return <Link to={part.to} className="btn btn-sm">{part.action}</Link>;
  }
  return (
    <a href={part.href} className="btn btn-sm" target="_blank" rel="noopener noreferrer">
      {part.action}
    </a>
  );
}

function Install({ install }) {
  return (
    <section className="install" id="install" aria-labelledby="install-title">
      <p className="eyebrow">Install</p>
      <h2 className="h2" id="install-title">{install.title}</h2>
      <p className="lead">{install.lead}</p>
      <ol className="install-steps">
        {install.steps.map((step) => (
          <li key={step.label}>
            <span className="eyebrow">{step.label}</span>
            <div className="code-box"><code>{step.code}</code></div>
            {step.note && <p>{step.note}</p>}
          </li>
        ))}
      </ol>
      <div className="install-links">
        <a className="btn btn-primary" href={install.href} target="_blank" rel="noopener noreferrer">
          {install.action}
        </a>
        {install.more && (
          <a className="btn" href={install.more.href} target="_blank" rel="noopener noreferrer">
            {install.more.label}
          </a>
        )}
      </div>
    </section>
  );
}

export function ProductShowcase({ product, depth = 'band' }) {
  const page = depth === 'page';
  const parts = product.parts.filter((part) => !(page && part.bandOnly));

  return (
    <section className="showcase" id={product.anchor} aria-labelledby={`${product.id}-title`}>
      <div className="showcase-head">
        <p className="eyebrow">{product.index} · {product.kicker}</p>
        {page ? (
          <h1 className="h1" id={`${product.id}-title`}>{product.title}</h1>
        ) : (
          <h2 className="h2" id={`${product.id}-title`}>{product.title}</h2>
        )}
        <p className="lead">{product.line}</p>
        {!page && (
          <Link className="btn btn-primary" to={`/${product.id}`}>Open {product.title}</Link>
        )}
      </div>

      {product.difference && (page
        ? <Difference difference={product.difference} />
        : (
          <p className="diff-line">
            <span>The difference</span>
            {product.difference.claim}
          </p>
        ))}

      {page && product.desktops && (
        <div className="desks" aria-label="Eight ZothOS desktops">
          {product.desktops.map((desk, index) => (
            <article className="desk" key={desk.name}>
              <span className="eyebrow">{String(index + 1).padStart(2, '0')}</span>
              <strong>{desk.name}</strong>
              <span>{desk.key}</span>
              <span>{desk.apps}</span>
            </article>
          ))}
        </div>
      )}

      <div className="parts">
        {parts.map((part) => (
          <article className="card part" key={part.title}>
            {!(page && product.desktops) && <span className="eyebrow">{part.index}</span>}
            <h3>{part.title}</h3>
            <p>{part.body}</p>
            {page && <PartAction part={part} />}
          </article>
        ))}
      </div>

      {page && product.chips && (
        <div className="chip-block">
          <p className="eyebrow">{product.chipLabel}</p>
          <ul className="chip-row">
            {product.chips.map((chip) => <li key={chip}>{chip}</li>)}
          </ul>
        </div>
      )}

      {page && product.install && <Install install={product.install} />}
    </section>
  );
}
