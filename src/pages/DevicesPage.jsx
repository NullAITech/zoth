import React from 'react';
import { ProductShowcase } from '../components/ProductShowcase';
import { PRODUCTS } from '../data/showcases';

const ELSEWHERE = [
  { title: 'ZothTerm & Zoth Cursorz', body: 'Android terminal and the on-device computer-use agent.', href: 'https://github.com/1nc0gn30/zoth-cursorz', action: 'View mobile stack' },
  { title: 'Zoth Spatial Desk', body: 'Headset and multi-display workspace.', href: 'https://github.com/NullAITech/zoth-vr-desk', action: 'Open Spatial Desk' },
  { title: 'FieldKit', body: 'Physical AI standard. It stays on the NullAI lab site.', href: 'https://nullai.tech/fieldkit', action: 'Open FieldKit' },
];

export function DevicesPage() {
  const machines = PRODUCTS.filter((product) => product.id !== 'studio');
  return (
    <div className="container">
      <p className="eyebrow">Zoth · the machine</p>
      <h1 className="h1">Workstation, USB, and mesh.</h1>
      <p className="lead">
        Three parts of the same product. Each one opens as a short showcase. The live build stays one click away.
      </p>
      {machines.map((product) => (
        <ProductShowcase key={product.id} product={product} />
      ))}
      <section className="showcase">
        <p className="eyebrow">Also</p>
        <div className="parts">
          {ELSEWHERE.map((item) => (
            <article className="card part" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <a className="btn btn-sm" href={item.href} target="_blank" rel="noopener noreferrer">{item.action}</a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
