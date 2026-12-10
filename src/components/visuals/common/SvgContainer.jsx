import React from 'react';
import { VISUAL_THEME } from '../theme';

function sanitizeId(value) {
  return String(value || '').replace(/[^A-Za-z0-9_-]/g, '');
}

function plainText(value) {
  return String(value || '').replace(/^\*+\s*/, '').replace(/\s+/g, ' ').trim();
}

/**
 * SvgContainer:
 * Wrapper standar untuk semua SVG soal.
 * Memberikan padding, border halus, responsivitas viewBox, caption edukatif,
 * serta label aksesibilitas (role="img", aria-labelledby, <title>/<desc>).
 */
export function SvgContainer({
  width = 340,
  height = 150,
  title,
  caption = "*Gambar ilustrasi penunjang soal (skala proporsional)",
  children
}) {
  const reactId = React.useId();
  const baseId = `visual-${sanitizeId(reactId)}`;
  const titleId = `${baseId}-title`;
  const descId = `${baseId}-desc`;

  const accessibleTitle = plainText(title) || 'Diagram penunjang soal';
  const accessibleDesc = plainText(caption) || `Ilustrasi untuk ${accessibleTitle}`;

  return (
    <div
      className="question-visual-container"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0.85rem auto 1.15rem',
        padding: '0.75rem',
        backgroundColor: VISUAL_THEME.bgContainer,
        borderRadius: 'var(--radius-sm, 8px)',
        border: `1px solid ${VISUAL_THEME.borderSubtle}`,
        maxWidth: 420,
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      {title && (
        <span style={{
          fontSize: '0.75rem',
          fontWeight: 700,
          color: VISUAL_THEME.textSecondary,
          marginBottom: '0.4rem',
          letterSpacing: '0.02em',
          textTransform: 'uppercase'
        }}>
          {title}
        </span>
      )}

      <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
        <svg
          id={baseId}
          role="img"
          aria-labelledby={`${titleId} ${descId}`}
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="xMidYMid meet"
          style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
        >
          <title id={titleId}>{accessibleTitle}</title>
          <desc id={descId}>{accessibleDesc}</desc>
          {children}
        </svg>
      </div>

      {caption && (
        <span style={{ fontSize: '0.72rem', color: VISUAL_THEME.textMuted, marginTop: '0.4rem', fontStyle: 'italic' }}>
          {caption}
        </span>
      )}
    </div>
  );
}
