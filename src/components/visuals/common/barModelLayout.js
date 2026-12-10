/**
 * barModelLayout.js
 * ---------------------------------------------------------------------------
 * Fungsi murni (tanpa DOM, tanpa React) untuk menghitung geometri
 * BarModelVisual: lebar lencana target, lebar kotak label total, alokasi area
 * bar, ukuran font label segmen, dan tinggi SVG yang dinamis.
 *
 * Dipakai oleh src/components/visuals/engines/AlgebraVisuals.jsx dan diuji
 * langsung oleh tests/visualLayout.test.js.
 */
import { estimateTextWidth, fitLabel, measureLabel } from './textFit';

const BAR_HEIGHT = 28;
const DEFAULT_SEGMENT_GAP = 6;
const MIN_SEGMENT_WIDTH = 18;
const MAX_UPSCALE = 1.5;
const ROW_GAP = 16;
const CONTENT_LEFT = 20;
const CONTENT_TOP = 22;
const CONTENT_BOTTOM_PAD = 12;
const SEGMENT_TEXT_PADDING = 3;
const TOTAL_LABEL_GAP = 6;
const TARGET_FONT_SIZE = 12;
const TARGET_LABEL_FONT_SIZE = 8.5;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function segmentBaseWidth(segment) {
  const raw = Number(segment?.width);
  return Number.isFinite(raw) && raw > 0 ? raw : 60;
}

function segmentGap(segment) {
  const raw = Number(segment?.gap);
  return Number.isFinite(raw) && raw >= 0 ? raw : DEFAULT_SEGMENT_GAP;
}

function totalGaps(segments) {
  let gap = 0;
  for (let i = 0; i < segments.length - 1; i += 1) gap += segmentGap(segments[i]);
  return gap;
}

/**
 * Cari skala terbesar (0..maxScale) sehingga total lebar segmen - dengan
 * lebar minimum per segmen - tetap muat di `maxBar`.
 */
function solveScale(baseWidths, gaps, maxBar, minSegment, maxScale) {
  const count = baseWidths.length;
  const usable = Math.max(1, maxBar - gaps);
  const segmentMin = Math.max(1, Math.min(minSegment, Math.floor(usable / count)));
  const totalAt = (scale) => baseWidths.reduce((sum, width) => sum + Math.max(width * scale, segmentMin), 0);

  if (totalAt(0) >= usable) return { scale: 0, segmentMin };
  if (totalAt(maxScale) <= usable) return { scale: maxScale, segmentMin };

  let low = 0;
  let high = maxScale;
  for (let i = 0; i < 28; i += 1) {
    const mid = (low + high) / 2;
    if (totalAt(mid) <= usable) low = mid;
    else high = mid;
  }
  return { scale: low, segmentMin };
}

/**
 * computeBarModelLayout:
 * Menghitung seluruh geometri BarModelVisual beserta daftar pelanggaran tata
 * letak (teks lebih lebar dari kotaknya / bertabrakan dengan lencana target).
 *
 * @returns {{
 *   width: number, height: number, scale: number, segmentMin: number,
 *   rows: Array<object>, badge: object|null, violations: Array<object>, overflowCount: number
 * }}
 */
export function computeBarModelLayout({
  rows = [],
  target = '',
  targetLabel = '',
  width = 350,
  height = 150
} = {}) {
  const safeWidth = Number.isFinite(Number(width)) && Number(width) > 0 ? Number(width) : 350;
  const safeHeight = Number.isFinite(Number(height)) && Number(height) > 0 ? Number(height) : 150;
  const sourceRows = Array.isArray(rows) ? rows : [];
  const targetText = target === null || target === undefined ? '' : String(target).trim();
  const hasTarget = targetText.length > 0;
  const targetLabelText = targetLabel === null || targetLabel === undefined ? '' : String(targetLabel).trim();

  // ---- 1. Lencana target: lebar dihitung dari targetLabel DAN teks target ----
  const badgeMaxWidth = clamp(Math.round(safeWidth * 0.3), 74, 140);
  const targetNatural = hasTarget ? estimateTextWidth(targetText, { fontSize: TARGET_FONT_SIZE, fontWeight: 900 }) : 0;
  const labelNatural = hasTarget && targetLabelText
    ? estimateTextWidth(targetLabelText, { fontSize: TARGET_LABEL_FONT_SIZE, fontWeight: 700 })
    : 0;
  const badgeWidth = hasTarget
    ? clamp(Math.ceil(Math.max(54, targetNatural, labelNatural)) + 14, 54, badgeMaxWidth)
    : 0;
  const labelMeasure = hasTarget && targetLabelText
    ? measureLabel(targetLabelText, {
      maxWidth: badgeWidth,
      paddingX: 7,
      paddingY: 0,
      fontSize: TARGET_LABEL_FONT_SIZE,
      minFontSize: 7,
      fontWeight: 700,
      maxLines: 2
    })
    : null;
  const targetMeasure = hasTarget
    ? measureLabel(targetText, {
      maxWidth: badgeWidth,
      paddingX: 7,
      paddingY: 0,
      fontSize: TARGET_FONT_SIZE,
      minFontSize: 8,
      fontWeight: 900,
      maxLines: 3
    })
    : null;

  const badgePaddingY = 5;
  const labelBlockHeight = labelMeasure ? labelMeasure.lines.length * labelMeasure.lineHeight : 0;
  const targetBlockHeight = targetMeasure ? targetMeasure.lines.length * targetMeasure.lineHeight : 0;
  const badgeHeight = hasTarget
    ? badgePaddingY * 2 + labelBlockHeight + (labelMeasure ? 2 : 0) + targetBlockHeight
    : 0;

  // ---- 2. Kotak label total per baris (lebar dari teks sebenarnya) ----
  const totalMaxWidth = clamp(Math.round(safeWidth * 0.27), 60, 104);
  const preparedRows = sourceRows.map((row) => {
    const segments = Array.isArray(row?.segments) ? row.segments : [];
    const totalText = row?.totalLabel ? `= ${row.totalLabel}` : '';
    const totalMeasure = totalText
      ? measureLabel(totalText, {
        maxWidth: totalMaxWidth,
        paddingX: 6,
        paddingY: 4,
        fontSize: 10,
        minFontSize: 8,
        fontWeight: 800,
        maxLines: 3
      })
      : null;
    const noteText = row?.note ? String(row.note) : '';
    return {
      raw: row,
      segments,
      baseWidths: segments.map(segmentBaseWidth),
      gaps: totalGaps(segments),
      totalText,
      totalMeasure,
      noteText
    };
  });

  // ---- 3. Alokasi area bar dari sisa lebar ----
  const contentRight = hasTarget ? safeWidth - 10 - badgeWidth - 12 : safeWidth - 12;
  const available = Math.max(60, contentRight - CONTENT_LEFT);

  let scale = MAX_UPSCALE;
  let segmentMin = MIN_SEGMENT_WIDTH;
  for (const row of preparedRows) {
    if (!row.baseWidths.length) continue;
    const reserved = row.totalMeasure ? row.totalMeasure.width + TOTAL_LABEL_GAP : 0;
    const solved = solveScale(row.baseWidths, row.gaps, available - reserved, MIN_SEGMENT_WIDTH, MAX_UPSCALE);
    if (solved.scale < scale) scale = solved.scale;
    if (solved.segmentMin < segmentMin) segmentMin = solved.segmentMin;
  }

  for (const row of preparedRows) {
    row.noteMeasure = row.noteText
      ? measureLabel(row.noteText, {
        maxWidth: available,
        paddingX: 0,
        paddingY: 0,
        fontSize: 9,
        minFontSize: 7,
        fontWeight: 700,
        maxLines: 2
      })
      : null;
  }

  // ---- 4. Tinggi dinamis berdasarkan jumlah baris ----
  let cursorY = CONTENT_TOP;
  for (const row of preparedRows) {
    row.y = cursorY;
    row.rowHeight = Math.max(
      BAR_HEIGHT,
      row.totalMeasure ? row.totalMeasure.height : 0,
      row.noteMeasure ? BAR_HEIGHT + row.noteMeasure.height + 3 : 0
    );
    row.barOffset = (row.rowHeight - BAR_HEIGHT) / 2;
    cursorY += row.rowHeight;
    if (row.noteMeasure) {
      row.noteTop = cursorY + 3;
      cursorY += row.noteMeasure.height + 3;
    }
    cursorY += ROW_GAP;
  }
  const rowsBottom = preparedRows.length ? cursorY - ROW_GAP : CONTENT_TOP;

  const computedHeight = Math.max(rowsBottom + CONTENT_BOTTOM_PAD, hasTarget ? badgeHeight + 26 : 0, 66);
  const finalHeight = Math.max(computedHeight, safeHeight);
  const offsetY = (finalHeight - computedHeight) / 2;

  // ---- 5. Susun segmen, label, dan kotak total ----
  const violations = [];
  const laidRows = preparedRows.map((row) => {
    const y = row.y + offsetY;
    const barY = y + row.barOffset;
    let x = CONTENT_LEFT;
    let previousSegment = null;

    const segments = row.segments.map((segment, index) => {
      if (previousSegment) x += segmentGap(previousSegment);
      const segWidth = Math.max(1, Math.max(row.baseWidths[index] * scale, segmentMin));
      const innerWidth = Math.max(4, segWidth - SEGMENT_TEXT_PADDING * 2);
      const label = segment?.label === null || segment?.label === undefined ? '' : String(segment.label);
      const fit = fitLabel(label, innerWidth, {
        fontSize: segWidth < 34 ? 9.5 : 10.5,
        minFontSize: 7,
        fontWeight: 800,
        maxLines: 3,
        maxHeight: BAR_HEIGHT
      });
      const lineWidths = fit.lines.map((line) => estimateTextWidth(line, { fontSize: fit.fontSize, fontWeight: 800 }));

      if (!fit.fits || lineWidths.some((lineWidth) => lineWidth > segWidth - 2)) {
        violations.push({
          kind: 'segment',
          text: label,
          available: segWidth - SEGMENT_TEXT_PADDING * 2,
          needed: Math.max(0, ...lineWidths)
        });
      }

      const item = {
        x,
        y: barY,
        width: Math.round(segWidth * 100) / 100,
        height: BAR_HEIGHT,
        color: segment?.color || 'blue',
        dashed: Boolean(segment?.dashed),
        label,
        lines: fit.lines,
        lineWidths,
        fontSize: fit.fontSize,
        lineHeight: fit.lineHeight,
        fits: fit.fits
      };
      x += segWidth;
      previousSegment = segment;
      return item;
    });

    const barRight = x;
    let total = null;
    if (row.totalMeasure) {
      const totalWidth = row.totalMeasure.width;
      const totalHeight = row.totalMeasure.height;
      const totalX = barRight + TOTAL_LABEL_GAP;
      total = {
        x: totalX,
        y: y + (row.rowHeight - totalHeight) / 2,
        width: totalWidth,
        height: totalHeight,
        right: totalX + totalWidth,
        text: row.totalText,
        lines: row.totalMeasure.lines.map((line) => line.text),
        fontSize: row.totalMeasure.fontSize,
        lineHeight: row.totalMeasure.lineHeight,
        fits: row.totalMeasure.fits
      };
      if (total.right > contentRight + 0.5) {
        violations.push({
          kind: 'total',
          text: row.totalText,
          available: contentRight - totalX,
          needed: total.width
        });
      }
      if (!total.fits) {
        violations.push({ kind: 'total-lines', text: row.totalText, available: totalMaxWidth, needed: total.width });
      }
    }

    const note = row.noteMeasure
      ? {
        x: CONTENT_LEFT,
        y: row.noteTop + offsetY,
        height: row.noteMeasure.height,
        lines: row.noteMeasure.lines.map((line) => line.text),
        fontSize: row.noteMeasure.fontSize,
        lineHeight: row.noteMeasure.lineHeight,
        fits: row.noteMeasure.fits
      }
      : null;

    return {
      y,
      height: row.rowHeight,
      barY,
      segments,
      barRight,
      total,
      note,
      rightEdge: total ? total.right : barRight
    };
  });

  // ---- 6. Posisi lencana target (di kolom kanan, tidak pernah menabrak baris) ----
  let badge = null;
  if (hasTarget) {
    const rowsTop = CONTENT_TOP + offsetY;
    const rowsAreaBottom = rowsBottom + offsetY;
    const badgeY = Math.max(
      12,
      rowsAreaBottom > rowsTop
        ? rowsTop + (rowsAreaBottom - rowsTop - badgeHeight) / 2
        : (finalHeight - badgeHeight) / 2
    );
    const badgeX = safeWidth - 10 - badgeWidth;
    badge = {
      x: badgeX,
      y: badgeY,
      width: badgeWidth,
      height: badgeHeight,
      label: targetLabelText,
      target: targetText,
      labelLines: labelMeasure ? labelMeasure.lines.map((line) => line.text) : [],
      labelFontSize: labelMeasure ? labelMeasure.fontSize : TARGET_LABEL_FONT_SIZE,
      labelLineHeight: labelMeasure ? labelMeasure.lineHeight : 0,
      labelTop: badgeY + badgePaddingY,
      targetLines: targetMeasure.lines.map((line) => line.text),
      targetFontSize: targetMeasure.fontSize,
      targetLineHeight: targetMeasure.lineHeight,
      targetTop: badgeY + badgePaddingY + labelBlockHeight + (labelMeasure ? 2 : 0),
      fits: (!labelMeasure || labelMeasure.fits) && targetMeasure.fits
    };

    if (!badge.fits) {
      const needed = Math.max(
        0,
        ...(labelMeasure ? labelMeasure.lines.map((l) => estimateTextWidth(l, { fontSize: labelMeasure.fontSize, fontWeight: 700 })) : []),
        ...targetMeasure.lines.map((l) => estimateTextWidth(l, { fontSize: targetMeasure.fontSize, fontWeight: 900 }))
      );
      violations.push({ kind: 'badge', text: targetLabelText || targetText, available: badgeWidth - 14, needed });
    }
    for (const row of laidRows) {
      if (row.total && row.total.right > badge.x - 2) {
        violations.push({ kind: 'total-badge-collision', text: row.total.text, available: badge.x - 2 - row.total.x, needed: row.total.width });
      }
    }
  }

  return {
    width: safeWidth,
    height: finalHeight,
    frame: { x: 8, y: 6, width: safeWidth - 16, height: finalHeight - 12 },
    contentRight,
    available,
    scale,
    segmentMin,
    rows: laidRows,
    badge,
    violations,
    overflowCount: violations.length
  };
}

export default computeBarModelLayout;
