import React from 'react';

export function ZothLogo({ size = 22, showWordmark = true, showByline = false }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, textDecoration: 'none' }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        role="img"
        aria-label="Zoth"
        viewBox="0 0 100 100"
      >
        <title>Zoth</title>
        <path
          fill="#D4AF37"
          d="M20 6H69L46 27H2ZM77 6H98V25L23 94H2V75ZM54 73H98L80 94H31Z"
        />
      </svg>
      {showWordmark && (
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, letterSpacing: '0.04em' }}>
          ZOTH
        </span>
      )}
      {showByline && (
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.1em', color: 'var(--ink-faint)' }}>
          BY NULLAI
        </span>
      )}
    </span>
  );
}
