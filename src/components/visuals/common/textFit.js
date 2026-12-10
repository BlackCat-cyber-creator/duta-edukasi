/**
 * textFit.js
 * ---------------------------------------------------------------------------
 * Utilitas murni (tanpa dependensi, tanpa DOM) untuk mengukur, memotong, dan
 * menyesuaikan teks di dalam SVG. Semua perhitungan memakai satuan px pada
 * viewBox SVG sehingga bisa diuji tanpa browser (renderToStaticMarkup / vitest).
 *
 * Prinsip:
 *  - Estimasi lebar teks dibuat KONSERVATIF (cenderung lebih lebar dari aslinya)
 *    karena SVG tidak bisa mengukur font saat SSR/prerender. Font aktual bisa
 *    Inter, Segoe UI, atau fallback sistem yang lebih lebar.
 *  - Label yang tidak muat akan dibungkus (wrap) atau diperkecil (shrink),
 *    bukan dibiarkan meluber keluar kotaknya.
 */

/**
 * Faktor pengaman global. Menutup selisih font fallback (Segoe UI/Quicksand)
 * dan faux-bold saat weight 800/900 tidak tersedia.
 */
const SAFETY_FACTOR = 1.07;

/**
 * Lebar karakter dalam satuan em (font Inter, weight 400).
 * Nilai dibulatkan ke atas agar tetap konservatif.
 */
const CHAR_EM = {
  ' ': 0.27,
  '\u00A0': 0.27,
  '\u2009': 0.18,
  '.': 0.28,
  ',': 0.28,
  ':': 0.30,
  ';': 0.30,
  '!': 0.30,
  '?': 0.52,
  "'": 0.24,
  '"': 0.42,
  '`': 0.30,
  '|': 0.30,
  '(': 0.36,
  ')': 0.36,
  '[': 0.36,
  ']': 0.36,
  '{': 0.38,
  '}': 0.38,
  '-': 0.38,
  '\u2212': 0.55, // minus
  '\u2013': 0.50, // en dash
  '\u2014': 0.90, // em dash
  '/': 0.44,
  '\\': 0.44,
  '+': 0.60,
  '=': 0.60,
  '*': 0.46,
  '\u00D7': 0.62, // ×
  '\u00F7': 0.62, // ÷
  '\u00B7': 0.30, // ·
  '\u2022': 0.50, // •
  '\u00B0': 0.42, // °
  '\u2220': 0.62, // ∠
  '\u00B2': 0.36,
  '\u00B3': 0.36,
  '\u00B9': 0.36,
  '\u2080': 0.36,
  '\u2081': 0.36,
  '\u2082': 0.36,
  '\u2083': 0.36,
  '%': 0.88,
  '@': 0.92,
  '#': 0.58,
  '&': 0.68
};

const NARROW_LOWER = new Set(['i', 'j', 'l']);
const THIN_LOWER = new Set(['f', 't', 'r']);
const WIDE_LOWER = new Set(['m', 'w']);
const MEDIUM_LOWER = new Set(['s', 'c', 'z', 'v', 'x', 'y', 'k']);

function charEm(ch) {
  const known = CHAR_EM[ch];
  if (known !== undefined) return known;

  const code = ch.codePointAt(0);
  // CJK, emoji, dan simbol lebar: aman pakai 1em.
  if (code >= 0x2E80) return 1;

  if (ch >= '0' && ch <= '9') return 0.6;
  if (ch >= 'A' && ch <= 'Z') return 0.7;
  if (ch >= 'a' && ch <= 'z') {
    if (NARROW_LOWER.has(ch)) return 0.28;
    if (THIN_LOWER.has(ch)) return 0.38;
    if (WIDE_LOWER.has(ch)) return 0.88;
    if (MEDIUM_LOWER.has(ch)) return 0.54;
    return 0.57;
  }
  // Simbol / aksara non-Latin lain: sedikit lebih lebar dari huruf biasa.
  return 0.62;
}

function weightFactor(fontWeight) {
  const w = Number(fontWeight);
  if (!Number.isFinite(w) || w <= 400) return 1;
  const bold = Math.min(w, 900) - 400;
  return 1 + bold * 0.00022; // 700 -> 1.066, 800 -> 1.088, 900 -> 1.110
}

function toFontSize(fontSize) {
  const size = parseFloat(fontSize);
  return Number.isFinite(size) && size > 0 ? size : 12;
}

/**
 * Estimasi lebar teks (px) untuk satu baris.
 * @param {string|number} text
 * @param {{ fontSize?: number, fontWeight?: number, letterSpacing?: number }} [options]
 * @returns {number} lebar dalam px (dibulatkan ke atas, konservatif)
 */
export function estimateTextWidth(text, options = {}) {
  const str = text === null || text === undefined ? '' : String(text);
  if (!str) return 0;

  const fontSize = toFontSize(options.fontSize);
  const factor = weightFactor(options.fontWeight);
  const letterSpacing = Math.max(0, Number(options.letterSpacing) || 0);

  let em = 0;
  for (const ch of str) em += charEm(ch);

  const width = em * factor * fontSize * SAFETY_FACTOR + letterSpacing * str.length;
  return Math.ceil(width);
}

/**
 * Tinggi baris standar untuk sebuah ukuran font.
 * @param {number} fontSize
 * @returns {number}
 */
export function lineHeightFor(fontSize) {
  return Math.round(toFontSize(fontSize) * 1.18 * 10) / 10;
}

function splitLongToken(token, maxWidth, fontSize, fontWeight) {
  const chunks = [];
  let chunk = '';
  for (const ch of token) {
    const next = chunk + ch;
    if (chunk && estimateTextWidth(next, { fontSize, fontWeight }) > maxWidth) {
      chunks.push(chunk);
      chunk = ch;
    } else {
      chunk = next;
    }
  }
  if (chunk) chunks.push(chunk);
  return chunks;
}

/**
 * Seperti wrapLabel, tetapi juga melaporkan apakah ada kata yang harus
 * dipotong di tengah (brokeWord). Dipakai fitLabel untuk memilih mengecilkan
 * font daripada memotong kata.
 */
function wrapLabelDetailed(text, maxWidth, fontSize, fontWeight) {
  const str = text === null || text === undefined ? '' : String(text).trim();
  if (!str) return { lines: [], brokeWord: false };

  const limit = Number.isFinite(maxWidth) ? Math.max(1, maxWidth) : Infinity;
  const lines = [];
  let brokeWord = false;

  for (const paragraph of str.split(/\r?\n/)) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    if (!words.length) continue;

    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (estimateTextWidth(candidate, { fontSize, fontWeight }) <= limit) {
        current = candidate;
        continue;
      }
      if (current) {
        lines.push(current);
        current = '';
      }
      if (estimateTextWidth(word, { fontSize, fontWeight }) <= limit) {
        current = word;
        continue;
      }
      brokeWord = true;
      const chunks = splitLongToken(word, limit, fontSize, fontWeight);
      for (let i = 0; i < chunks.length - 1; i += 1) lines.push(chunks[i]);
      current = chunks[chunks.length - 1] || '';
    }
    if (current) lines.push(current);
  }

  // Jangan biarkan baris berakhir dengan operator menggantung ("Pendapatan =").
  // Pindahkan operator ke awal baris berikutnya bila tetap muat.
  const operatorTail = /(?:^|\s)(=|≈|≤|≥|\+|−|-|×|÷|:)$/;
  for (let i = 0; i < lines.length - 1; i += 1) {
    const match = operatorTail.exec(lines[i]);
    if (!match) continue;
    const operator = match[1];
    const trimmed = lines[i].slice(0, lines[i].length - operator.length).trim();
    if (!trimmed) continue;
    const merged = `${operator} ${lines[i + 1]}`;
    if (estimateTextWidth(merged, { fontSize, fontWeight }) > limit) continue;
    lines[i] = trimmed;
    lines[i + 1] = merged;
  }

  return { lines: lines.length ? lines : [str], brokeWord };
}

/**
 * Bungkus teks menjadi beberapa baris yang lebarnya <= maxWidth.
 * Kata yang lebih panjang dari maxWidth akan dipotong per karakter sehingga
 * tidak pernah menghasilkan baris yang lebih lebar dari batas.
 *
 * @param {string|number} text
 * @param {number} maxWidth
 * @param {number} [fontSize=11]
 * @param {{ fontWeight?: number }} [options]
 * @returns {string[]}
 */
export function wrapLabel(text, maxWidth, fontSize = 11, options = {}) {
  const size = toFontSize(fontSize);
  const { lines } = wrapLabelDetailed(text, maxWidth, size, options.fontWeight);
  return lines;
}

/**
 * Cari ukuran font terbesar (<= fontSize, >= minFontSize) yang membuat teks
 * muat dalam maxWidth, tidak melebihi maxLines, dan (opsional) tidak melebihi
 * maxHeight. Kata yang harus dipotong di tengah hanya dipakai sebagai upaya
 * terakhir setelah font mencapai batas minimum.
 *
 * @param {string|number} text
 * @param {number} maxWidth
 * @param {{ fontSize?: number, minFontSize?: number, fontWeight?: number,
 *           maxLines?: number, maxHeight?: number, step?: number }} [options]
 * @returns {{ fontSize: number, lines: string[], fits: boolean, width: number, lineHeight: number }}
 */
export function fitLabel(text, maxWidth, options = {}) {
  const limit = Number.isFinite(maxWidth) ? Math.max(1, maxWidth) : Infinity;
  const requested = toFontSize(options.fontSize);
  const floorRaw = Number.isFinite(Number(options.minFontSize)) ? Number(options.minFontSize) : 8;
  const floor = Math.max(1, Math.min(requested, floorRaw));
  const maxLinesOption = Number(options.maxLines);
  const maxLines = Number.isFinite(maxLinesOption) && maxLinesOption > 0 ? maxLinesOption : 2;
  const maxHeight = Number.isFinite(Number(options.maxHeight)) && Number(options.maxHeight) > 0
    ? Number(options.maxHeight)
    : Infinity;
  const step = Number.isFinite(Number(options.step)) && Number(options.step) > 0 ? Number(options.step) : 0.5;
  const fontWeight = options.fontWeight;

  let fontSize = requested;
  let lines = [];
  let widths = [];
  let fits = false;

  for (;;) {
    const wrapped = wrapLabelDetailed(text, limit, fontSize, fontWeight);
    lines = wrapped.lines;
    widths = lines.map((line) => estimateTextWidth(line, { fontSize, fontWeight }));
    const tooWide = widths.some((w) => w > limit);
    const lineHeight = lineHeightFor(fontSize);
    const linesAllowed = Math.max(1, Math.min(maxLines, Math.floor(maxHeight / lineHeight)));
    const clean = !wrapped.brokeWord && !tooWide && lines.length <= linesAllowed;

    if (clean) {
      fits = true;
      break;
    }
    if (fontSize <= floor) {
      // Di batas minimum: terima selama lebar baris masih aman.
      fits = !tooWide;
      break;
    }
    fontSize = Math.max(floor, Math.round((fontSize - step) * 10) / 10);
  }

  return {
    fontSize,
    lines,
    fits,
    width: widths.length ? Math.max(...widths) : 0,
    lineHeight: lineHeightFor(fontSize)
  };
}

/**
 * Ukuran lengkap sebuah label (teks + padding) untuk kotak/lencana SVG.
 *
 * @param {string|number} text
 * @param {{ maxWidth?: number, minWidth?: number, fontSize?: number, minFontSize?: number,
 *           fontWeight?: number, maxLines?: number, paddingX?: number, paddingY?: number }} [options]
 * @returns {{ width: number, height: number, lines: Array<{ text: string, baseline: number }>,
 *             fontSize: number, lineHeight: number, textWidth: number, fits: boolean }}
 */
export function measureLabel(text, options = {}) {
  const paddingX = Number.isFinite(Number(options.paddingX)) ? Math.max(0, Number(options.paddingX)) : 8;
  const paddingY = Number.isFinite(Number(options.paddingY)) ? Math.max(0, Number(options.paddingY)) : 6;
  const minWidth = Number.isFinite(Number(options.minWidth)) ? Math.max(0, Number(options.minWidth)) : 0;
  const rawMax = Number(options.maxWidth);
  const outerMax = Number.isFinite(rawMax) ? Math.max(1, rawMax) : Infinity;
  const innerMax = Number.isFinite(outerMax) ? Math.max(4, outerMax - paddingX * 2) : Infinity;

  const fit = fitLabel(text, innerMax, {
    fontSize: options.fontSize,
    minFontSize: options.minFontSize,
    fontWeight: options.fontWeight,
    maxLines: options.maxLines,
    maxHeight: options.maxHeight
  });

  const width = Math.min(outerMax, Math.max(minWidth, Math.ceil(fit.width) + paddingX * 2));
  const height = Math.max(1, fit.lines.length) * fit.lineHeight + paddingY * 2;

  const lines = fit.lines.map((line, index) => ({
    text: line,
    baseline: -height / 2 + paddingY + fit.lineHeight * index + (fit.lineHeight + fit.fontSize * 0.7) / 2
  }));

  return {
    width,
    height,
    lines,
    fontSize: fit.fontSize,
    lineHeight: fit.lineHeight,
    textWidth: fit.width,
    fits: fit.fits
  };
}

export default {
  estimateTextWidth,
  wrapLabel,
  fitLabel,
  measureLabel,
  lineHeightFor
};
