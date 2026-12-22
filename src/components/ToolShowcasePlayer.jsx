import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Film, Layers, Terminal } from 'lucide-react';
import terminalVideos from '../data/terminalVideos.json';

// Real MP4 showcase reels bundled in /public/videos/
const REAL_VIDEOS = {
  'zoth-autobot': '/videos/zoth-autobot.mp4',
  'promptmaster-studio': '/videos/promptmaster-studio.mp4',
  'adytum-alchemist-ai-workflow': '/videos/adytum.mp4',
  'hexstrike-arsenal': '/videos/hexstrike.mp4',
  'zoth-memory-vault': '/videos/memory.mp4',
  'zoth-civilization': '/videos/civilization.mp4',
  'zoth-swarm-multiplexer': '/videos/swarm.mp4',
  'zoth-webgen': '/videos/webgen.mp4',
  'zoth-bolt': '/videos/webgen.mp4',
};

const BRAILLE = ['⠀', '⠁', '⠃', '⠇', '⠏', '⠟', '⠿', '⣿'];
const STEP_MS = 4200;

function buildSteps(tool, brief) {
  const pullCmd = tool.pull || `${tool.id} --help`;
  const firstUse = brief?.examples?.[0] || `Run ${tool.name} locally with zero cloud dependency.`;
  const secondUse = brief?.examples?.[1] || `Inspect structured output or open the local workspace.`;
  const endpoint = tool.local_url || (tool.port ? `http://127.0.0.1:${tool.port}` : 'Local CLI / Browser');
  return [
    {
      index: '01',
      label: 'Get / Install',
      title: `Pull ${tool.name}`,
      detail: tool.execution_type === 'browser' || tool.execution_type === 'webgpu'
        ? 'Runs directly in your browser or install locally from source.'
        : 'Clone or launch via Zoth Studio with zero accounts or paywalls.',
      code: pullCmd,
    },
    {
      index: '02',
      label: 'Launch',
      title: tool.port ? `Start on :${tool.port}` : 'Open workspace',
      detail: tool.local_url
        ? `Binds strictly to loopback (${tool.local_url}) for zero telemetry.`
        : `Executes in ${tool.execution_type || 'local'} mode on your machine.`,
      code: tool.local_url ? `curl -s ${tool.local_url}/health` : `${tool.id} --status --json`,
    },
    {
      index: '03',
      label: 'Use Case',
      title: 'Run primary workflow',
      detail: firstUse,
      code: tool.id ? `${tool.id} --help` : 'zoth tools',
    },
    {
      index: '04',
      label: 'Verify',
      title: 'Inspect & repeat',
      detail: secondUse,
      code: `Target: ${endpoint}`,
    },
  ];
}

export function ToolShowcasePlayer({ tool, brief }) {
  const realVideo = REAL_VIDEOS[tool.id] || null;
  const termEntry = terminalVideos[tool.id] || null;
  const steps = useMemo(() => buildSteps(tool, brief), [tool, brief]);
  const defaultMode = realVideo ? 'video' : termEntry ? 'terminal' : 'steps';
  const [mode, setMode] = useState(defaultMode);
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isDarkTheme, setIsDarkTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') === 'dark'
  );
  const canvasRef = useRef(null);

  useEffect(() => {
    const obs = new MutationObserver(() => {
      setIsDarkTheme(document.documentElement.getAttribute('data-theme') === 'dark');
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const rv = REAL_VIDEOS[tool.id] || null;
    const tv = terminalVideos[tool.id] || null;
    setMode(rv ? 'video' : tv ? 'terminal' : 'steps');
    setActiveStep(0);
    setProgress(0);
    setPlaying(true);
  }, [tool.id]);

  // Step auto-advance timer when in interactive step showcase mode
  useEffect(() => {
    if (mode !== 'steps' || !playing) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;

    const start = performance.now();
    const id = setInterval(() => {
      const elapsed = performance.now() - start;
      const pct = Math.min(1, elapsed / STEP_MS);
      setProgress(pct);
      if (elapsed >= STEP_MS) {
        setActiveStep((s) => (s + 1) % steps.length);
        setProgress(0);
      }
    }, 100);
    return () => clearInterval(id);
  }, [mode, playing, activeStep, steps.length]);

  // Draw live lightweight gold-honeycomb + Braille canvas stage for the active step
  useEffect(() => {
    if (mode !== 'steps') return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const step = steps[activeStep];
    const isDark = isDarkTheme;

    const W = 960;
    const H = 420;
    canvas.width = W;
    canvas.height = H;

    // Backdrop
    ctx.fillStyle = isDark ? '#0B0B10' : '#F8F4EA';
    ctx.fillRect(0, 0, W, H);

    // Subtle gold honeycomb Braille matrix inside stage
    const stepX = 42;
    const stepY = 36;
    ctx.font = '13px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const seed = activeStep * 1.4 + progress * 2.2;
    for (let y = 24; y < H; y += stepY) {
      const rowOff = (Math.floor(y / stepY) % 2) * (stepX / 2);
      for (let x = 24 + rowOff; x < W; x += stepX) {
        const wave = Math.sin(x * 0.012 + y * 0.015 - seed) * 0.5 + 0.5;
        if (wave < 0.35) continue;
        const gi = Math.min(BRAILLE.length - 1, Math.floor(wave * BRAILLE.length));
        ctx.fillStyle = isDark
          ? `rgba(212, 175, 55, ${(0.06 + wave * 0.14).toFixed(3)})`
          : `rgba(154, 107, 19, ${(0.07 + wave * 0.13).toFixed(3)})`;
        ctx.fillText(BRAILLE[gi], x, y);
      }
    }

    // Framing corner ticks
    const gold = isDark ? '#D4AF37' : '#9A6B13';
    const ink = isDark ? '#EDE6D6' : '#111111';
    const muted = isDark ? '#A69D8B' : '#4E4940';
    ctx.strokeStyle = isDark ? 'rgba(212,175,55,0.45)' : 'rgba(154,107,19,0.42)';
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, W - 40, H - 40);

    // Step eyebrow
    ctx.textAlign = 'left';
    ctx.fillStyle = gold;
    ctx.font = '700 13px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillText(`STEP ${step.index} / 04  ·  ${step.label.toUpperCase()}`, 52, 68);

    // Tool category pill top-right
    ctx.textAlign = 'right';
    ctx.fillStyle = muted;
    ctx.fillText(`${tool.category || 'TOOL'}${tool.port ? `  ·  :${tool.port}` : ''}`, W - 52, 68);

    // Headline
    ctx.textAlign = 'left';
    ctx.fillStyle = ink;
    ctx.font = '700 38px "Syne", "Space Grotesk", sans-serif';
    ctx.fillText(step.title.slice(0, 34), 52, 146);

    // Wrapped detail line
    ctx.fillStyle = muted;
    ctx.font = '500 20px "Space Grotesk", system-ui, sans-serif';
    const words = step.detail.split(' ');
    let line = '';
    let ly = 198;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > W - 110 && line) {
        ctx.fillText(line, 52, ly);
        line = w;
        ly += 30;
        if (ly > 268) break;
      } else {
        line = test;
      }
    }
    if (line && ly <= 268) ctx.fillText(line, 52, ly);

    // Animated terminal code bar at bottom of showcase
    ctx.fillStyle = isDark ? 'rgba(23,23,30,0.92)' : 'rgba(255,255,255,0.92)';
    ctx.fillRect(52, 298, W - 104, 62);
    ctx.strokeStyle = isDark ? 'rgba(212,175,55,0.38)' : 'rgba(154,107,19,0.32)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(52, 298, W - 104, 62);

    const typedLen = Math.max(1, Math.floor(step.code.length * Math.min(1, progress * 2.2 + 0.12)));
    const shownCmd = `$ ${step.code.slice(0, typedLen)}${progress < 0.85 ? '▍' : ''}`;
    ctx.fillStyle = gold;
    ctx.font = '600 17px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillText(shownCmd.slice(0, 68), 72, 330);

    // Progress seam along bottom edge
    ctx.fillStyle = isDark ? 'rgba(212,175,55,0.18)' : 'rgba(154,107,19,0.14)';
    ctx.fillRect(20, H - 25, W - 40, 5);
    ctx.fillStyle = gold;
    const totalPct = (activeStep + progress) / steps.length;
    ctx.fillRect(20, H - 25, (W - 40) * totalPct, 5);
  }, [mode, activeStep, progress, steps, tool, isDarkTheme]);

  return (
    <section className="specimen-section showcase-block" aria-labelledby="showcase-heading">
      <div className="showcase-top">
        <div>
          <h2 id="showcase-heading" className="h2">Showcase &amp; Walkthrough</h2>
          <p className="eyebrow">
            {[
              realVideo ? 'MP4 reel' : null,
              termEntry ? 'Live terminal capture' : null,
              '4-step walkthrough',
            ].filter(Boolean).join(' + ')}
          </p>
        </div>
        <div className="showcase-tabs" role="tablist" aria-label="Showcase view mode">
          {realVideo && (
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'video'}
              className={`btn btn-sm ${mode === 'video' ? 'btn-primary' : ''}`}
              onClick={() => setMode('video')}
            >
              <Film size={14} aria-hidden="true" /> Showcase Reel
            </button>
          )}
          {termEntry && (
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'terminal'}
              className={`btn btn-sm ${mode === 'terminal' ? 'btn-primary' : ''}`}
              onClick={() => setMode('terminal')}
            >
              <Terminal size={14} aria-hidden="true" /> Live Terminal
            </button>
          )}
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'steps'}
            className={`btn btn-sm ${mode === 'steps' ? 'btn-primary' : ''}`}
            onClick={() => setMode('steps')}
          >
            <Layers size={14} aria-hidden="true" /> Interactive Steps
          </button>
        </div>
      </div>

      <div className="showcase-frame">
        {mode === 'video' && realVideo ? (
          <video
            key={realVideo}
            src={realVideo}
            controls
            playsInline
            preload="metadata"
            className="showcase-video"
            aria-label={`${tool.name} showcase video`}
          />
        ) : mode === 'terminal' && termEntry ? (
          <div>
            <video
              key={termEntry.src}
              src={termEntry.src}
              poster={termEntry.poster || undefined}
              controls
              playsInline
              preload="metadata"
              className="showcase-video"
              aria-label={`${tool.name} live terminal execution recording`}
            />
            <div className="showcase-controls">
              <span className="mono" style={{ fontSize: 12 }}>
                $ {termEntry.command}
              </span>
              <span className="mono showcase-step-readout">
                exit {termEntry.exitCode} · {termEntry.durationMs}ms · real host stdout
              </span>
            </div>
          </div>
        ) : (
          <div className="showcase-canvas-wrap">
            <canvas
              ref={canvasRef}
              className="showcase-canvas"
              role="img"
              aria-label={`${tool.name} interactive step ${steps[activeStep].index}: ${steps[activeStep].title}`}
            />
            <div className="showcase-controls">
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
                {playing ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => { setActiveStep(0); setProgress(0); setPlaying(true); }}
              >
                <RotateCcw size={13} aria-hidden="true" /> Restart
              </button>
              <span className="mono showcase-step-readout">
                Step {steps[activeStep].index} of 0{steps.length}
              </span>
            </div>
          </div>
        )}
      </div>

      <ol className="showcase-steps" aria-label="Tool walkthrough steps">
        {steps.map((s, idx) => (
          <li key={s.index}>
            <button
              type="button"
              className={`step-card ${mode === 'steps' && activeStep === idx ? 'active' : ''}`}
              onClick={() => {
                setMode('steps');
                setActiveStep(idx);
                setProgress(0);
                setPlaying(true);
              }}
            >
              <span className="step-n">{s.index} · {s.label}</span>
              <strong>{s.title}</strong>
              <span className="step-detail">{s.detail}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
