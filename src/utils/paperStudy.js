/**
 * paperStudy:
 * Helper murni untuk halaman detail Paket Soal (`/paket-soal/:subject/:slug`).
 * Semua fungsi di sini tidak menyentuh DOM, React, atau penyimpanan browser sehingga
 * aman dipakai di SSR maupun tes Node. klasifikasi MCQ/isian/esai tetap memakai
 * `paperInteractive` agar status di toolbar sama dengan perilaku pemeriksaan jawaban.
 */
import { parsePaperPart, evaluatePaperPartAnswer } from './paperInteractive.js';

const EMPTY_SUMMARY = Object.freeze({
  total: 0,
  answered: 0,
  checked: 0,
  correct: 0,
  incorrect: 0,
  essay: 0,
  remaining: 0,
  percent: 0
});

function routeKeyOf(paper) {
  if (!paper || !paper.subject || !paper.slug) return '';
  return `${paper.subject}/${paper.slug}`;
}

function hasOwn(map, key) {
  return Boolean(map) && Object.prototype.hasOwnProperty.call(map, key);
}

/**
 * Ambil nilai dari `responses`/`checkedParts` dengan dua bentuk kunci:
 * kunci halaman (`subject/slug::no-label`) lalu kunci ringkas (`no-label`).
 * Bentuk pertama adalah format `updatePaperProgress` yang dipakai halaman.
 */
function lookupPart(map, keys) {
  if (!map || typeof map !== 'object') return undefined;
  for (const key of keys) {
    if (hasOwn(map, key)) return map[key];
  }
  return undefined;
}

function partKeys(routeKey, questionNo, label) {
  const shortKey = `${questionNo}-${label}`;
  return routeKey ? [`${routeKey}::${shortKey}`, shortKey] : [shortKey];
}

function statusOfPart(parsedKind, rawResponse, isChecked, part) {
  if (parsedKind === 'essay') return 'essay';
  // "Periksa Semua Jawaban" menandai semua bagian, termasuk yang masih kosong.
  // Bagian kosong tetap "belum dijawab" agar tidak tampil sebagai salah.
  if (!String(rawResponse ?? '').trim()) return 'unanswered';
  if (isChecked) {
    return evaluatePaperPartAnswer(part, rawResponse).isCorrect ? 'correct' : 'incorrect';
  }
  return 'answered';
}

/**
 * Indeks semua bagian soal beserta status belajarnya.
 *
 * @param {object} paper Paket soal lengkap (punya `questions[].parts[]`).
 * @param {object} [responses] Peta jawaban, kunci `subject/slug::no-label` atau `no-label`.
 * @param {object} [checkedParts] Peta bagian yang sudah diperiksa.
 * @returns {Array<{
 *   key: string,
 *   questionNo: number|string,
 *   label: string,
 *   anchor: string,
 *   kind: 'mcq'|'short_answer'|'essay',
 *   status: 'unanswered'|'answered'|'correct'|'incorrect'|'essay'
 * }>}
 */
export function buildPartIndex(paper, responses = {}, checkedParts = {}) {
  if (!paper || !Array.isArray(paper.questions)) return [];
  const routeKey = routeKeyOf(paper);
  const index = [];

  for (const question of paper.questions) {
    const questionNo = question?.no;
    for (const part of question?.parts || []) {
      const label = String(part?.label ?? '');
      const keys = partKeys(routeKey, questionNo, label);
      const parsed = parsePaperPart(part);
      const rawResponse = lookupPart(responses, keys);
      const isChecked = Boolean(lookupPart(checkedParts, keys));

      index.push({
        key: `${questionNo}-${label}`,
        questionNo,
        label,
        anchor: `soal-${questionNo}-${label}`,
        kind: parsed.kind,
        status: statusOfPart(parsed.kind, rawResponse, isChecked, part)
      });
    }
  }

  return index;
}

/**
 * Ringkas progres belajar satu paket. Bagian esai dihitung terpisah dan tidak
 * dianggap "terjawab" karena dinilai mandiri lewat rubrik, bukan input jawaban.
 * `percent` mengukur bagian yang dapat dijawab (total dikurangi esai).
 *
 * Invarian: `total = answered + remaining + essay` dan `checked = correct + incorrect`.
 *
 * @param {object} paper
 * @param {object} [responses]
 * @param {object} [checkedParts]
 * @returns {{
 *   total: number, answered: number, checked: number, correct: number,
 *   incorrect: number, essay: number, remaining: number, percent: number
 * }}
 */
export function summarizePaperProgress(paper, responses = {}, checkedParts = {}) {
  const index = buildPartIndex(paper, responses, checkedParts);
  if (index.length === 0) return { ...EMPTY_SUMMARY };

  let answered = 0;
  let checked = 0;
  let correct = 0;
  let incorrect = 0;
  let essay = 0;
  let remaining = 0;

  for (const entry of index) {
    switch (entry.status) {
      case 'correct':
        answered += 1;
        checked += 1;
        correct += 1;
        break;
      case 'incorrect':
        answered += 1;
        checked += 1;
        incorrect += 1;
        break;
      case 'answered':
        answered += 1;
        break;
      case 'essay':
        essay += 1;
        break;
      default:
        remaining += 1;
    }
  }

  const gradable = index.length - essay;
  const percent = gradable > 0 ? Math.round((answered / gradable) * 100) : 0;

  return {
    total: index.length,
    answered,
    checked,
    correct,
    incorrect,
    essay,
    remaining,
    percent
  };
}

/**
 * Bagian pertama yang belum dijawab, atau `null` bila semua bagian yang dapat
 * dijawab sudah terisi. Bagian esai tidak pernah menjadi target otomatis.
 *
 * @param {ReturnType<typeof buildPartIndex>} index
 * @returns {object|null}
 */
export function nextUnansweredPart(index) {
  if (!Array.isArray(index)) return null;
  return index.find((entry) => entry?.status === 'unanswered') || null;
}

function paperYearOf(paper) {
  const rawYear = paper?.year;
  const numericYear = rawYear === null || rawYear === undefined || rawYear === '' ? NaN : Number(rawYear);
  if (Number.isInteger(numericYear)) return numericYear;
  const matches = `${paper?.slug || ''} ${paper?.title || ''}`.match(/\b(20\d{2})\b/g);
  return matches && matches.length ? Number(matches[matches.length - 1]) : null;
}

function compareYearDesc(a, b) {
  const yearA = paperYearOf(a.paper);
  const yearB = paperYearOf(b.paper);
  if (yearA === yearB) return 0;
  if (yearA === null) return 1;
  if (yearB === null) return -1;
  return yearB - yearA;
}

/**
 * Paket lain dari manifest yang berbagi tag topik, untuk grup "Topik sama".
 * Paket dengan kompetisi atau mata pelajaran yang sama dilewati karena sudah
 * ditampilkan pada daftar "Paket Soal Terkait" berbasis kompetisi/mapel.
 *
 * @param {object} paper Paket aktif (butuh `subject`, `competition`, `tags`).
 * @param {Array<object>} manifest Daftar paket (mis. `PUBLISHED_PAPER_MANIFEST`).
 * @param {number} [limit=4]
 * @returns {Array<{ paper: object, sharedTags: string[], sharedTagCount: number }>}
 */
export function relatedPapersBySharedTags(paper, manifest, limit = 4) {
  if (!paper || !Array.isArray(manifest)) return [];
  const requested = Number(limit);
  const max = Number.isFinite(requested) ? Math.max(0, Math.floor(requested)) : 4;
  if (max === 0) return [];

  const ownTags = Array.isArray(paper.tags) ? [...new Set(paper.tags.filter(Boolean))] : [];
  if (ownTags.length === 0) return [];

  const ranked = [];
  for (const candidate of manifest) {
    if (!candidate || candidate === paper) continue;
    if (candidate.id && paper.id && candidate.id === paper.id) continue;
    if (paper.subject && candidate.subject === paper.subject) continue;
    if (paper.competition && candidate.competition === paper.competition) continue;

    const candidateTags = new Set(Array.isArray(candidate.tags) ? candidate.tags : []);
    const sharedTags = ownTags.filter((tag) => candidateTags.has(tag));
    if (sharedTags.length === 0) continue;

    ranked.push({ paper: candidate, sharedTags, sharedTagCount: sharedTags.length });
  }

  ranked.sort((a, b) => {
    if (a.sharedTagCount !== b.sharedTagCount) return b.sharedTagCount - a.sharedTagCount;
    const byYear = compareYearDesc(a, b);
    if (byYear !== 0) return byYear;
    const byTitle = String(a.paper.title || '').localeCompare(String(b.paper.title || ''), 'id', { sensitivity: 'base' });
    if (byTitle !== 0) return byTitle;
    return String(a.paper.id || '').localeCompare(String(b.paper.id || ''));
  });

  return ranked.slice(0, max);
}

/**
 * Ekstrak id paket yang disimpan dan yang sudah selesai dari peta progres
 * (`getStudyState().papers`). Murni, tanpa localStorage.
 *
 * @param {Record<string, {bookmarked?: boolean, completed?: boolean}>} [progressMap]
 * @returns {{ savedIds: Set<string>, completedIds: Set<string> }}
 */
export function progressIdSets(progressMap = {}) {
  const savedIds = new Set();
  const completedIds = new Set();
  for (const [id, value] of Object.entries(progressMap || {})) {
    if (!id) continue;
    if (value?.bookmarked) savedIds.add(id);
    if (value?.completed) completedIds.add(id);
  }
  return { savedIds, completedIds };
}
