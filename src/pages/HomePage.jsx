import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProductShowcase } from '../components/ProductShowcase';
import { PRODUCTS } from '../data/showcases';
import { WORLDS } from '../data/worlds';

export function HomePage() {
  return (
    <div className="container">
      <section className="epic-hero">
        <div>
          <p className="eyebrow">Studio · ZothOS · Lite · ZothNet</p>
          <h1 className="h1">Four products. One Zoth.</h1>
          <p className="lead">
            The workspace, the workstation, the RAM-only USB, and the mesh are one product.
            Start a project here. Boot, carry, or connect when you need the machine.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link to="/studio" className="btn btn-primary">
              Open Studio <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/os" className="btn">See ZothOS</Link>
            <Link to="/get" className="btn">Get Zoth</Link>
          </div>
          <ul className="proof">
            <li><strong>88</strong> local tools</li>
            <li><strong>Debian 13</strong> workstation</li>
            <li><strong>RAM-only</strong> USB</li>
            <li><strong>Opt-in</strong> mesh</li>
            <li>by <strong>NullAI</strong></li>
          </ul>
        </div>

        <div className="epic-mark">
          <div className="epic-halo" aria-hidden="true" />
          <div className="epic-ring" aria-hidden="true" />
          <img src="/brand-kit/zoth-mark.svg" alt="Zoth aperture mark" width="128" height="128" />
          <p className="mark-caption">Studio · OS · Lite · Net</p>
        </div>
      </section>

      {PRODUCTS.map((product) => (
        <ProductShowcase key={product.id} product={product} />
      ))}

      <section className="world-band" aria-labelledby="worlds-title">
        <p className="eyebrow">Worlds</p>
        <h2 className="h2" id="worlds-title">The lattice and the pantheon.</h2>
        <div className="world-pair">
          {WORLDS.map((world) => (
            <a key={world.id} className="card card-link world-tease" href={world.play.href} target="_blank" rel="noopener noreferrer">
              <img src={world.image} alt={world.imageAlt} width="640" height="360" loading="lazy" decoding="async" />
              <span className="eyebrow">{world.kicker}</span>
              <strong>{world.title}</strong>
              <span>{world.line}</span>
            </a>
          ))}
        </div>
        <Link to="/world" className="btn btn-primary">
          See both worlds <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
