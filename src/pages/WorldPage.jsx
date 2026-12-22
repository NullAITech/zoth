import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { WORLDS } from '../data/worlds';

export function WorldPage() {
  return (
    <div className="container">
      <p className="eyebrow">Worlds</p>
      <h1 className="h1">Play the lattice. Watch the pantheon.</h1>
      <p className="lead">
        Two games, already live on their own sites. This page shows what is there and sends you to it.
      </p>

      {WORLDS.map((world) => (
        <section className="world" key={world.id} aria-labelledby={`${world.id}-title`}>
          <div className="world-stage">
            <img src={world.image} alt={world.imageAlt} width="960" height="540" />
            <div>
              <p className="eyebrow">{world.index} · {world.kicker}</p>
              <h2 className="h2" id={`${world.id}-title`}>{world.title}</h2>
              <p className="lead">{world.line}</p>
              <a className="btn btn-primary" href={world.play.href} target="_blank" rel="noopener noreferrer">
                {world.play.label} <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <ol className="scene-grid">
            {world.scenes.map((scene, index) => {
              const inner = (
                <>
                  <span className="example-n" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <strong>{scene.title}</strong>
                  <span>{scene.body}</span>
                </>
              );
              return (
                <li key={scene.to || scene.href}>
                  {scene.to
                    ? <Link to={scene.to}>{inner}</Link>
                    : <a href={scene.href} target="_blank" rel="noopener noreferrer">{inner}</a>}
                </li>
              );
            })}
          </ol>
        </section>
      ))}

      <p className="showcase-back">
        <Link to="/">Back to the four products</Link>
      </p>
    </div>
  );
}
