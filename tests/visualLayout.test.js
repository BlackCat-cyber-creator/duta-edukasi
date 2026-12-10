import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { QuestionVisual } from '../src/components/QuestionVisual.jsx';
import { Solid3DVisual, QuadrilateralVisual } from '../src/components/visuals/engines/GeometryVisuals.jsx';
import { computeBarModelLayout } from '../src/components/visuals/common/barModelLayout.js';
import { estimateTextWidth, fitLabel, wrapLabel } from '../src/components/visuals/common/textFit.js';
import { grade4Data } from '../src/data/matematika/grade4';
import { grade5Data } from '../src/data/matematika/grade5';
import { grade6Data } from '../src/data/matematika/grade6';
import { grade7Data } from '../src/data/matematika/grade7';
import { grade8Data } from '../src/data/matematika/grade8';
import { grade9Data } from '../src/data/matematika/grade9';
import { grade10Data } from '../src/data/matematika/grade10';
import { grade11Data } from '../src/data/matematika/grade11';
import { grade12Data } from '../src/data/matematika/grade12';

const ALL_GRADES = [
  grade4Data, grade5Data, grade6Data, grade7Data, grade8Data,
  grade9Data, grade10Data, grade11Data, grade12Data
];

const visualQuestions = ALL_GRADES.flatMap((data) =>
  data.chapters.flatMap((chapter) =>
    (chapter.questions || [])
      .filter((q) => q.visual && q.visual.type)
      .map((q) => ({ grade: data.grade, chapterId: chapter.id, question: q, visual: q.visual }))
  )
);

const barModelQuestions = visualQuestions.filter((entry) => entry.visual.type === 'bar-model');

function layoutFor(entry, overrides = {}) {
  return computeBarModelLayout({ ...(entry.visual.props || {}), ...overrides });
}

describe('Text fitting helpers (pure, no DOM)', () => {
  it('estimates wider text for longer strings and bold weights', () => {
    expect(estimateTextWidth('Motor (m)', { fontSize: 10, fontWeight: 800 }))
      .toBeGreaterThan(estimateTextWidth('Motor', { fontSize: 10, fontWeight: 800 }));
    expect(estimateTextWidth('Kendaraan', { fontSize: 10, fontWeight: 900 }))
      .toBeGreaterThan(estimateTextWidth('Kendaraan', { fontSize: 10, fontWeight: 400 }));
    expect(estimateTextWidth('', { fontSize: 10 })).toBe(0);
    expect(estimateTextWidth('Pendapatan = ?', { fontSize: 9, fontWeight: 700 })).toBeGreaterThan(60);
  });

  it('never returns a wrapped line wider than maxWidth', () => {
    for (const maxWidth of [24, 38, 52, 76, 120]) {
      const lines = wrapLabel('Pendapatan kendaraan bermotor dan mobil', maxWidth, 10);
      expect(lines.length).toBeGreaterThan(0);
      for (const line of lines) {
        expect(estimateTextWidth(line, { fontSize: 10 })).toBeLessThanOrEqual(maxWidth);
      }
    }
  });

  it('shrinks the font until the label fits its box', () => {
    const tight = fitLabel('Kendaraan bermotor', 40, { fontSize: 11, minFontSize: 7, fontWeight: 800 });
    expect(tight.fontSize).toBeLessThan(11);
    expect(tight.fontSize).toBeGreaterThanOrEqual(7);
    expect(tight.lines.every((line) => estimateTextWidth(line, { fontSize: tight.fontSize, fontWeight: 800 }) <= 40)).toBe(true);
  });

  it('does not end a wrapped line with a dangling operator', () => {
    const lines = wrapLabel('Pendapatan = ?', 78, 12, { fontWeight: 900 });
    for (const line of lines) {
      expect(line.trim().endsWith('=')).toBe(false);
    }
  });
});

describe('Every Matematika visual renders a valid responsive SVG', () => {
  it('collects a meaningful number of visuals (Kelas 4-12)', () => {
    expect(visualQuestions.length).toBeGreaterThan(100);
    expect(barModelQuestions.length).toBeGreaterThanOrEqual(20);
  });

  it('renders each visual without throwing, with role="img", title/desc, and a valid viewBox', () => {
    const failures = [];

    for (const entry of visualQuestions) {
      const { grade, question } = entry;
      let markup = '';
      try {
        markup = renderToStaticMarkup(React.createElement(QuestionVisual, { question }));
      } catch (error) {
        failures.push(`${grade}/${question.id}: render threw ${error?.message || error}`);
        continue;
      }

      if (!/<svg[\s>]/.test(markup)) {
        failures.push(`${grade}/${question.id}: no <svg> in output`);
        continue;
      }
      if (markup.includes('NaN') || markup.includes('undefined')) {
        failures.push(`${grade}/${question.id}: markup contains NaN/undefined`);
        continue;
      }

      const viewBox = /viewBox="([^"]+)"/.exec(markup);
      if (!viewBox) {
        failures.push(`${grade}/${question.id}: missing viewBox`);
        continue;
      }
      const parts = viewBox[1].trim().split(/\s+/).map(Number);
      if (parts.length !== 4 || parts.some((n) => !Number.isFinite(n)) || parts[2] <= 0 || parts[3] <= 0) {
        failures.push(`${grade}/${question.id}: invalid viewBox "${viewBox[1]}"`);
      }

      if (!/role="img"/.test(markup) || !/aria-labelledby="[^"]+"/.test(markup)) {
        failures.push(`${grade}/${question.id}: missing role="img"/aria-labelledby`);
      }
      if (!/<title[^>]*>[^<]+<\/title>/.test(markup) || !/<desc[^>]*>[^<]+<\/desc>/.test(markup)) {
        failures.push(`${grade}/${question.id}: missing <title>/<desc>`);
      }
    }

    expect(failures).toEqual([]);
  });
});

describe('Bar model layout keeps every label inside its own box', () => {
  it('has no overflow and no row/target collision in any Kelas 4-12 bar model', () => {
    const problems = [];

    for (const entry of barModelQuestions) {
      const layout = layoutFor(entry);

      for (const row of layout.rows) {
        for (const segment of row.segments) {
          for (const line of segment.lines) {
            const lineWidth = estimateTextWidth(line, { fontSize: segment.fontSize, fontWeight: 800 });
            if (lineWidth > segment.width - 2) {
              problems.push(`${entry.question.id}: "${line}" ${lineWidth}px > segmen ${Math.round(segment.width)}px`);
            }
          }
          if (!segment.fits) {
            problems.push(`${entry.question.id}: label "${segment.label}" tidak muat (fits=false)`);
          }
        }

        if (row.total) {
          for (const line of row.total.lines) {
            const lineWidth = estimateTextWidth(line, { fontSize: row.total.fontSize, fontWeight: 800 });
            if (lineWidth > row.total.width - 2) {
              problems.push(`${entry.question.id}: total "${line}" ${lineWidth}px > kotak ${Math.round(row.total.width)}px`);
            }
          }
          if (layout.badge && row.total.right > layout.badge.x - 2) {
            problems.push(`${entry.question.id}: total "${row.total.text}" bertabrakan dengan lencana target`);
          }
          if (row.total.right > layout.contentRight + 0.5) {
            problems.push(`${entry.question.id}: total "${row.total.text}" keluar dari area konten`);
          }
        }

        if (row.note) {
          for (const line of row.note.lines) {
            const lineWidth = estimateTextWidth(line, { fontSize: row.note.fontSize, fontWeight: 700 });
            if (lineWidth > layout.available) {
              problems.push(`${entry.question.id}: catatan "${line}" ${lineWidth}px > area ${Math.round(layout.available)}px`);
            }
          }
        }
      }

      if (layout.badge) {
        for (const line of [...layout.badge.labelLines, ...layout.badge.targetLines]) {
          const isTarget = layout.badge.targetLines.includes(line);
          const width = estimateTextWidth(line, {
            fontSize: isTarget ? layout.badge.targetFontSize : layout.badge.labelFontSize,
            fontWeight: isTarget ? 900 : 700
          });
          if (width > layout.badge.width - 2) {
            problems.push(`${entry.question.id}: lencana "${line}" ${width}px > lencana ${Math.round(layout.badge.width)}px`);
          }
        }
        if (layout.badge.y < 0 || layout.badge.y + layout.badge.height > layout.height) {
          problems.push(`${entry.question.id}: lencana keluar dari tinggi SVG`);
        }
      }

      if (layout.overflowCount !== 0) {
        problems.push(`${entry.question.id}: overflowCount=${layout.overflowCount} ${JSON.stringify(layout.violations)}`);
      }
    }

    expect(problems).toEqual([]);
  });

  it('labels never render wider than the SVG width (no clipped text)', () => {
    const problems = [];
    for (const entry of barModelQuestions) {
      const layout = layoutFor(entry);
      for (const row of layout.rows) {
        for (const segment of row.segments) {
          if (segment.x < 0 || segment.x + segment.width > layout.width) {
            problems.push(`${entry.question.id}: segmen keluar kanvas`);
          }
        }
      }
      if (layout.badge && layout.badge.x + layout.badge.width > layout.width) {
        problems.push(`${entry.question.id}: lencana keluar kanvas`);
      }
    }
    expect(problems).toEqual([]);
  });

  it('grows the SVG height when rows are added (dynamic height)', () => {
    const baseRow = (label, width) => ({ segments: [{ label, width }] });
    const twoRows = computeBarModelLayout({
      rows: [baseRow('x', 80), baseRow('y', 80)],
      target: '( ? , ? )',
      targetLabel: 'Nilai'
    });
    const fiveRows = computeBarModelLayout({
      rows: [baseRow('x', 80), baseRow('y', 80), baseRow('x', 60), baseRow('y', 40), baseRow('x + y', 100)],
      target: '( ? , ? )',
      targetLabel: 'Nilai'
    });
    expect(twoRows.height).toBe(150);
    expect(fiveRows.height).toBeGreaterThan(twoRows.height);
    expect(fiveRows.rows).toHaveLength(5);
    expect(fiveRows.height).toBeGreaterThanOrEqual(fiveRows.rows[4].y + fiveRows.rows[4].height + 6);
  });

  it('stays safe with pathologically long labels and a narrow canvas', () => {
    const layout = computeBarModelLayout({
      width: 300,
      height: 120,
      targetLabel: 'Pendapatan parkir kendaraan bermotor',
      target: 'Pendapatan = ?',
      rows: [
        {
          segments: [
            { label: 'Motor roda dua (m)', width: 90 },
            { label: 'Mobil roda empat (c)', width: 90 }
          ],
          totalLabel: '40 Kendaraan Bermotor'
        }
      ]
    });

    expect(layout.overflowCount).toBe(0);
    for (const row of layout.rows) {
      for (const segment of row.segments) {
        expect(segment.fits).toBe(true);
        for (const line of segment.lines) {
          expect(estimateTextWidth(line, { fontSize: segment.fontSize, fontWeight: 800 }))
            .toBeLessThanOrEqual(segment.width - 2);
        }
      }
      if (row.total) {
        expect(row.total.right).toBeLessThanOrEqual(layout.contentRight + 0.5);
        expect(layout.badge ? row.total.right <= layout.badge.x - 2 : true).toBe(true);
      }
    }
  });
});

describe('Shared SvgBadge keeps other engines text-safe', () => {
  const badgeRectBefore = (markup, needle) => {
    const index = markup.indexOf(needle);
    expect(index).toBeGreaterThan(0);
    const rects = [...markup.slice(0, index).matchAll(/<rect\b([^>]*?)\/?>/g)];
    expect(rects.length).toBeGreaterThan(0);
    const attrs = rects[rects.length - 1][1];
    const attr = (name) => Number(new RegExp(`(?:^|\\s)${name}="([\\d.]+)"`).exec(attrs)?.[1]);
    return { width: attr('width'), height: attr('height') };
  };

  it('sizes the Solid3D target badge from the label text', () => {
    const label = 'Volume = ? m³';
    const markup = renderToStaticMarkup(React.createElement(Solid3DVisual, {
      solid: 'box', targetLabel: label, width: 340, heightSvg: 160
    }));
    const { width, height } = badgeRectBefore(markup, 'Volume =');
    expect(width).toBeGreaterThanOrEqual(estimateTextWidth(label, { fontSize: 9.5, fontWeight: 800 }));
    expect(height).toBeGreaterThanOrEqual(18);
  });

  it('sizes the Quadrilateral target badge from the label text', () => {
    const label = 'Keliling = ? cm';
    const markup = renderToStaticMarkup(React.createElement(QuadrilateralVisual, {
      type: 'rectangle', targetBadge: label, width: 330, heightSvg: 155
    }));
    const { width } = badgeRectBefore(markup, 'Keliling');
    expect(width).toBeGreaterThanOrEqual(estimateTextWidth(label, { fontSize: 10.5, fontWeight: 800 }));
  });

  it('wraps instead of clipping when a badge label is very long', () => {
    const label = 'Luas Permukaan Bangun Ruang Gabungan = ? cm²';
    const markup = renderToStaticMarkup(React.createElement(QuadrilateralVisual, {
      type: 'rectangle', targetBadge: label, width: 330, heightSvg: 155
    }));
    const { width, height } = badgeRectBefore(markup, 'Luas');
    expect(width).toBeLessThanOrEqual(139);
    expect(height).toBeGreaterThan(30); // dua baris teks = kotak lebih tinggi
    expect(markup).not.toContain('NaN');
  });
});

describe('Regression: smp9-b1-4 ("Pendapatan = ?" / "= 40 Kendaraan")', () => {
  const entry = barModelQuestions.find((item) => item.question.id === 'smp9-b1-4');

  it('exists with the reported labels', () => {
    expect(entry).toBeDefined();
    expect(entry.visual.props.target).toBe('Pendapatan = ?');
    expect(entry.visual.props.rows[0].totalLabel).toBe('40 Kendaraan');
  });

  it('grows the target badge instead of clipping the 102px label', () => {
    const layout = layoutFor(entry);
    const { badge } = layout;

    expect(badge).toBeTruthy();
    // Badge lama hanya 70px; sekarang harus cukup lebar untuk teks target.
    expect(badge.width).toBeGreaterThan(70);
    expect(badge.targetLines.length).toBeGreaterThan(0);
    for (const line of badge.targetLines) {
      expect(estimateTextWidth(line, { fontSize: badge.targetFontSize, fontWeight: 900 }))
        .toBeLessThanOrEqual(badge.width - 2);
    }
    expect(badge.fits).toBe(true);
    expect(badge.x + badge.width).toBeLessThanOrEqual(layout.width);
    expect(badge.y).toBeGreaterThanOrEqual(0);
    expect(badge.y + badge.height).toBeLessThanOrEqual(layout.height);
  });

  it('sizes the "= 40 Kendaraan" total box from its text (no 64px clipping)', () => {
    const layout = layoutFor(entry);
    const row = layout.rows[0];
    expect(row.total).toBeTruthy();
    expect(row.total.width).toBeGreaterThan(64);
    expect(row.total.text).toBe('= 40 Kendaraan');
    for (const line of row.total.lines) {
      expect(estimateTextWidth(line, { fontSize: row.total.fontSize, fontWeight: 800 }))
        .toBeLessThanOrEqual(row.total.width - 2);
    }
    expect(row.total.right).toBeLessThanOrEqual(layout.badge.x - 2);
    expect(layout.overflowCount).toBe(0);
  });
});
