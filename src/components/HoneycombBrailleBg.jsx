import React, { useEffect, useRef } from 'react';

// 8x8 Ordered Bayer threshold matrix (normalized 0..1)
const BAYER_8 = [
  0, 32, 8, 40, 2, 34, 10, 42,
  48, 16, 56, 24, 50, 18, 58, 26,
  12, 44, 4, 36, 14, 46, 6, 38,
  60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25,
  15, 47, 7, 39, 13, 45, 5, 37,
  63, 31, 55, 23, 61, 29, 53, 21,
].map((v) => v / 64);

// Sparse Unicode U+2800 Braille density ramp for crisp pixelated dither
const BRAILLE_RAMP = ['⠀', '⠁', '⠃', '⠇', '⠏', '⠟', '⠿', '⣿'];

// Draw subtle flat-top hexagon outline
function hexPath(ctx, cx, cy, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export function HoneycombBrailleBg({ theme = 'light' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isDark = theme === 'dark';
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastDraw = 0;
    let width = 0;
    let height = 0;

    // Keep DPR at 1 for ultra-low CPU/GPU footprint on high-DPI laptops
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();

    const drawFrame = (tSec) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle gold honeycomb wireframe lattice
      const hexR = width < 640 ? 28 : 34;
      const dx = hexR * 1.5;
      const dy = hexR * Math.sqrt(3);

      ctx.lineWidth = 1;
      for (let col = -1; col < width / dx + 2; col++) {
        for (let row = -1; row < height / dy + 2; row++) {
          const cx = col * dx;
          const cy = row * dy + (col % 2 ? dy / 2 : 0);
          // Very gentle traveling gold wave
          const wave = Math.sin(cx * 0.0055 + cy * 0.0045 - tSec * 0.65) * 0.5 + 0.5;
          const bayer = BAYER_8[((Math.abs(row) & 7) << 3) | (Math.abs(col) & 7)];
          if (wave + 0.14 < bayer * 0.85) continue;

          const alpha = isDark
            ? 0.045 + wave * 0.075
            : 0.055 + wave * 0.085;
          ctx.strokeStyle = isDark
            ? `rgba(212, 175, 55, ${alpha.toFixed(3)})`
            : `rgba(176, 134, 34, ${alpha.toFixed(3)})`;
          hexPath(ctx, cx, cy, hexR - 1.5);
          ctx.stroke();

          // Pixelated Braille accent glyph inside active honeycomb centers
          const pulse = Math.sin(cx * 0.008 - cy * 0.006 + tSec * 0.9) * 0.5 + 0.5;
          if (pulse > 0.42 && pulse > bayer + 0.08) {
            const gIdx = Math.min(
              BRAILLE_RAMP.length - 1,
              Math.max(1, Math.floor((pulse - 0.35) * 9.5))
            );
            ctx.font = '11px "JetBrains Mono", ui-monospace, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const gAlpha = isDark
              ? 0.08 + (pulse - 0.4) * 0.18
              : 0.09 + (pulse - 0.4) * 0.16;
            ctx.fillStyle = isDark
              ? `rgba(240, 203, 99, ${gAlpha.toFixed(3)})`
              : `rgba(154, 107, 19, ${gAlpha.toFixed(3)})`;
            ctx.fillText(BRAILLE_RAMP[gIdx], cx, cy);
          }
        }
      }

      // 2. Soft edge fade so text containers remain crisp and effortless to read
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.38,
        Math.min(width, height) * 0.12,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.78
      );
      if (isDark) {
        grad.addColorStop(0, 'rgba(8, 8, 11, 0.38)');
        grad.addColorStop(1, 'rgba(8, 8, 11, 0.08)');
      } else {
        grad.addColorStop(0, 'rgba(250, 248, 243, 0.48)');
        grad.addColorStop(1, 'rgba(250, 248, 243, 0.12)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    };

    // Draw first frame immediately
    drawFrame(0);
    if (reduceMotion) {
      const onResizeStatic = () => { resize(); drawFrame(0); };
      window.addEventListener('resize', onResizeStatic, { passive: true });
      return () => window.removeEventListener('resize', onResizeStatic);
    }

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) return;
      // Throttle strictly to ~12fps to keep laptop fans whisper-quiet
      if (now - lastDraw < 82) return;
      lastDraw = now;
      drawFrame(now * 0.001);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="honeycomb-braille-bg"
      aria-hidden="true"
    />
  );
}
