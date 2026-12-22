import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, Layers, Pause, Play, RotateCcw, Terminal } from 'lucide-react';
import terminalVideos from '../data/terminalVideos.json';

const BRAILLE = ['⠀', '⠁', '⠃', '⠇', '⠏', '⠟', '⠿', '⣿'];
const STEP_MS = 4200;

function buildSteps(tool, brief, termEntry) {
  const cmds = termEntry?.commands || [];
  const pullCmd = tool.pull || `${tool.id} --help`;
  const firstRun = cmds[0]?.command || pullCmd;
  const secondRun = cmds[1]?.command || (tool.local_url ? `curl -s ${tool.local_url}/health` : `${tool.id} --status --json`);
  const thirdRun = cmds[2]?.command || `${tool.id} --help`;
  const firstUse = brief?.examples?.[0] || `Run ${tool.name} locally with zero cloud dependency.`;
  const secondUse = brief?.examples?.[1] || `Inspect structured output or open the local workspace.`;
  const endpoint = tool.local_url || (tool.port ? `http://127.0.0.1:${tool.port}` : 'Local CLI / Browser');
  return [
    {
      index: '01',
      label: 'Get / Verify',
      title: `Verify ${tool.name}`,
      detail: tool.execution_type === 'browser' || tool.execution_type === 'webgpu'
        ? 'Runs directly in your browser or install locally from Zoth dualboot.'
        : 'Pre-installed on Zoth dualboot — zero accounts or paywalls.',
      code: firstRun,
    },
    {
      index: '02',
      label: 'Inspect',
      title: tool.port ? `Check status (:${tool.port})` : 'Inspect live state',
      detail: tool.local_url
        ? `Binds strictly to loopback (${tool.local_url}) for zero telemetry.`
        : `Executes in ${tool.execution_type || 'local'} mode on your machine.`,
      code: secondRun,
    },
    {
      index: '03',
      label: 'Run Workflow',
      title: 'Execute core command',
      detail: firstUse,
      code: thirdRun,
    },
    {
      index: '04',
      label: 'Target',
      title: 'Integrate & repeat',
      detail: secondUse,
      code: `Target: ${endpoint}`,
    },
  ];
}

export function ToolShowcasePlayer({ tool, brief }) {
  const termEntry = terminalVideos[tool.id] || null;
  const steps = useMemo(() => buildSteps(tool, brief, termEntry), [tool, brief, termEntry]);
  const defaultMode = termEntry ? 'terminal' : 'steps';
  const [mode, setMode] = useState(defaultMode);
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [copiedCmd, setCopiedCmd] = useState(null);
  const [openLog, setOpenLog] = useState(false);
  const [rawLog, setRawLog] = useState(null);
  const [logLoading, setLogLoading] = useState(false);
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
    const tv = terminalVideos[tool.id] || null;
    setMode(tv ? 'terminal' : 'steps');
    setActiveStep(0);
    setProgress(0);
    setPlaying(true);
    setOpenLog(false);
    setRawLog(null);
    setCopiedCmd(null);
  }, [tool.id]);

  // Lazy-fetch verbatim stdout log only when the user expands it
  useEffect(() => {
    if (!openLog || rawLog || !termEntry?.log) return undefined;
    let cancelled = false;
    setLogLoading(true);
    fetch(termEntry.log)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled) setRawLog(d);
      })
      .catch(() => {
        if (!cancelled) setRawLog(null);
      })
      .finally(() => {
        if (!cancelled) setLogLoading(false);
      });
    return () => { cancelled = true; };
  }, [openLog, rawLog, termEntry?.log]);

  const handleCopy = (cmd, idx) => {
    navigator.clipboard?.writeText(cmd).then(() => {
      setCopiedCmd(idx);
      setTimeout(() => setCopiedCmd((cur) => (cur === idx ? null : cur)), 1600);
    }).catch(() => {});
  };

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

    ctx.fillStyle = isDark ? '#0B0B10' : '#F8F4EA';
    ctx.fillRect(0, 0, W, H);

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

    const gold = isDark ? '#D4AF37' : '#9A6B13';
    const ink = isDark ? '#EDE6D6' : '#111111';
    const muted = isDark ? '#A69D8B' : '#4E4940';
    ctx.strokeStyle = isDark ? 'rgba(212,175,55,0.45)' : 'rgba(154,107,19,0.42)';
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, W - 40, H - 40);

    ctx.textAlign = 'left';
    ctx.fillStyle = gold;
    ctx.font = '700 13px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillText(`STEP ${step.index} / 04  ·  ${step.label.toUpperCase()}`, 52, 68);

    ctx.textAlign = 'right';
    ctx.fillStyle = muted;
    ctx.fillText(`${tool.category || 'TOOL'}${tool.port ? `  ·  :${tool.port}` : ''}`, W - 52, 68);

    ctx.textAlign = 'left';
    ctx.fillStyle = ink;
    ctx.font = '700 38px "Syne", "Space Grotesk", sans-serif';
    ctx.fillText(step.title.slice(0, 34), 52, 146);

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

    ctx.fillStyle = isDark ? 'rgba(212,175,55,0.18)' : 'rgba(154,107,19,0.14)';
    ctx.fillRect(20, H - 25, W - 40, 5);
    ctx.fillStyle = gold;
    const totalPct = (activeStep + progress) / steps.length;
    ctx.fillRect(20, H - 25, (W - 40) * totalPct, 5);
  }, [mode, activeStep, progress, steps, tool, isDarkTheme]);

  const cmdList = termEntry?.commands || [];

  return (
    <section className="specimen-section showcase-block" aria-labelledby="showcase-heading">
      <div className="showcase-top">
        <div>
          <h2 id="showcase-heading" className="h2">Live Terminal Execution</h2>
          <p className="eyebrow">
            {termEntry
              ? `${termEntry.commandCount} real commands captured on Zoth dualboot · ${termEntry.durationSec}s · 1280×720`
              : '4-step interactive walkthrough'}
          </p>
        </div>
        <div className="showcase-tabs" role="tablist" aria-label="Showcase view mode">
          {termEntry && (
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'terminal'}
              className={`btn btn-sm ${mode === 'terminal' ? 'btn-primary' : ''}`}
              onClick={() => setMode('terminal')}
            >
              <Terminal size={14} aria-hidden="true" /> Live Terminal ({termEntry.commandCount})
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
        {mode === 'terminal' && termEntry ? (
          <div>
            <video
              key={termEntry.src}
              src={termEntry.src}
              poster={termEntry.poster || undefined}
              controls
              playsInline
              preload="metadata"
              className="showcase-video"
              aria-label={`${tool.name} live dualboot execution recording (${termEntry.commandCount} commands)`}
            />
            {cmdList.length > 0 && (
              <div className="term-cmd-log">
                <div className="term-cmd-list">
                  {cmdList.map((c, idx) => (
                    <div className="term-cmd-row" key={`${c.command}-${idx}`}>
                      <span className="term-cmd-idx mono">{idx + 1}</span>
                      <code className="term-cmd-code">$ {c.command}</code>
                      <span className="term-cmd-meta mono">
                        exit {c.exitCode} · {c.durationMs}ms · {c.totalLines} {c.totalLines === 1 ? 'line' : 'lines'}
                      </span>
                      <button
                        type="button"
                        className="btn btn-sm term-cmd-copy"
                        onClick={() => handleCopy(c.command, idx)}
                        aria-label={`Copy command ${c.command}`}
                      >
                        {copiedCmd === idx ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                        {copiedCmd === idx ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  ))}
                </div>
                {termEntry.log && (
                  <div className="term-raw-wrap">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => setOpenLog((o) => !o)}
                      aria-expanded={openLog}
                    >
                      {openLog ? <ChevronUp size={14} aria-hidden="true" /> : <ChevronDown size={14} aria-hidden="true" />}
                      {openLog ? 'Hide raw stdout' : 'Inspect verbatim raw stdout'}
                    </button>
                    {openLog && (
                      <div className="term-raw-panel">
                        {logLoading && <p className="mono muted" style={{ fontSize: 12 }}>Loading raw capture…</p>}
                        {!logLoading && rawLog?.commands?.map((rc, i) => (
                          <div key={i} className="term-raw-block">
                            <div className="term-raw-head mono">
                              <span>$ {rc.command}</span>
                              <span>exit {rc.exitCode} · {rc.durationMs}ms · {rc.totalLines} {rc.totalLines === 1 ? 'line' : 'lines'}</span>
                            </div>
                            <pre className="term-raw-pre">{rc.stdout}</pre>
                          </div>
                        ))}
                        {!logLoading && !rawLog && (
                          <p className="mono muted" style={{ fontSize: 12 }}>Raw stdout log unavailable.</p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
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
