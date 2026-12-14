#!/usr/bin/env node
/**
 * Audit konten Paket Soal + bank soal Matematika (kelas 4–12).
 *
 * Pemakaian:
 *   node scripts/audit-content.mjs
 *   node scripts/audit-content.mjs --json
 *   node scripts/audit-content.mjs --limit=50
 *
 * Keluaran manusia dikelompokkan per severity (ERROR / WARN / INFO), dengan
 * jumlah penuh per kategori dan hanya `--limit` detail pertama per kategori.
 * `--json` mencetak laporan mesin saja. Exit code 1 bila ada ERROR.
 *
 * Skrip ini murni Node (tanpa dependensi baru) dan deterministik: tidak ada
 * timestamp, seluruh detail diurutkan dengan kunci stabil.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { ALL_PAPERS, PUBLISHED_PAPERS } from '../src/data/papers/index.js';
import { PAPER_MANIFEST } from '../src/data/papers/manifest.js';
import {
  COMPETITION_FAMILIES,
  CONTEXTS,
  DIFFICULTY_BANDS,
  LANGUAGES,
  SUBJECT_GROUPS,
  TOPIC_TAGS,
  extractPaperYear,
  normalizeKey,
  normalizePaperFacets
} from '../src/data/papers/meta.js';
import { parsePaperPart } from '../src/utils/paperInteractive.js';
import { grade4Data } from '../src/data/matematika/grade4.js';
import { grade5Data } from '../src/data/matematika/grade5.js';
import { grade6Data } from '../src/data/matematika/grade6.js';
import { grade7Data } from '../src/data/matematika/grade7.js';
import { grade8Data } from '../src/data/matematika/grade8.js';
import { grade9Data } from '../src/data/matematika/grade9.js';
import { grade10Data } from '../src/data/matematika/grade10.js';
import { grade11Data } from '../src/data/matematika/grade11.js';
import { grade12Data } from '../src/data/matematika/grade12.js';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const DEFAULT_DETAIL_LIMIT = 20;
const MIN_PROMPT_WORDS = 12;
const SHINGLE_SIZE = 5;
const DUPLICATE_THRESHOLD = 0.55;

const SEVERITIES = ['ERROR', 'WARN', 'INFO'];
const CATEGORY_ORDER = [
  'paper-id',
  'paper-route',
  'paper-structure',
  'paper-counts',
  'paper-marks',
  'paper-mcq',
  'paper-mcq-unparsed',
  'paper-figure',
  'paper-source',
  'paper-instructions',
  'paper-competition',
  'paper-facets',
  'manifest-sync',
  'handbook-count',
  'handbook-options',
  'handbook-id',
  'handbook-duplicate-text',
  'handbook-answer-run',
  'duplicate-prompt',
  'duplicate-whitelisted',
  'dataset',
  'duplicate-scan'
];
const CATEGORY_RANK = new Map(CATEGORY_ORDER.map((category, index) => [category, index]));

const VALID_SUBJECT_GROUPS = new Set(SUBJECT_GROUPS.map((group) => group.id));
const VALID_CONTEXTS = new Set(CONTEXTS.map((context) => context.id));
const VALID_DIFFICULTIES = new Set(DIFFICULTY_BANDS.map((band) => band.id));
const VALID_LANGUAGES = new Set(LANGUAGES.map((language) => language.id));
const VALID_LEVELS = new Set(['SD', 'SMP', 'SMA']);
const VALID_TAGS = new Set(Object.values(TOPIC_TAGS).flatMap((tags) => tags.map((tag) => tag.id)));
const INTERNAL_NOTE_LEAK_RE =
  /dilewati|\bskip(?:s|ped)?\b|omitted|dropped|excluded|gambar hilang|tidak tersedia pada arsip|arsip pdf|arsip mentah|arsip sumber|naskah sumber|naskah asli .{0,80}terdiri atas|teks rumus rusak|kontradiktif|tanpa kunci bawaan|terverifikasi|scraped|written independently|figure-dependent|marking points printed|notasi pangkat terdatarkan|\bocr\b|transkrip|dinomori ulang|missing diagram|missing grid|missing figure|from the \d+-problem|from the original|out of \d+ in the source|source sheet|source paper|source worksheet|pdf extraction|original cover header|dipulihkan bersama|curated svg|rekonstruksi|1 duplikat|item arsip|text-complete|teks-lengkap|teks lengkap|self-contained problems|soal mandiri disertakan/i;

const COMPETITION_BY_ALIAS = new Map();
for (const family of COMPETITION_FAMILIES) {
  for (const alias of family.aliases) {
    const key = normalizeKey(alias);
    if (!COMPETITION_BY_ALIAS.has(key)) COMPETITION_BY_ALIAS.set(key, family);
  }
}

const HANDBOOK_GRADES = [
  { grade: 4, data: grade4Data },
  { grade: 5, data: grade5Data },
  { grade: 6, data: grade6Data },
  { grade: 7, data: grade7Data },
  { grade: 8, data: grade8Data },
  { grade: 9, data: grade9Data },
  { grade: 10, data: grade10Data },
  { grade: 11, data: grade11Data },
  { grade: 12, data: grade12Data }
];

/**
 * Overlap yang disengaja dan tidak boleh dilaporkan sebagai duplikat yang
 * perlu ditindaklanjuti. Daftar ini sengaja sempit; jangan menambahkan
 * pengecualian umum seperti "semua paket CEMC" karena akan menyembunyikan
 * duplikasi yang benar-benar perlu diperiksa.
 *
 * - AMC 10 vs AMC 12 pada tahun yang sama berbagi sebagian besar bank soal.
 * - Set jenjang bersebelahan pada keluarga yang sama sering memakai soal
 *   pemanasan/scaffolding yang sama (SASMO, Gauss, Kangaroo/IKMC, SIMOC,
 *   HKIMO, TIMO).
 * - Cayley (kelas 10) dan Fermat (kelas 11) memakai beberapa soal bersama.
 */
const DUPLICATE_WHITELIST = {
  adjacentGradeFamilies: new Set(['sasmo', 'simoc', 'timo', 'hkimo', 'ikmc']),
  rules: [
    {
      id: 'amc-10-12-same-year',
      matches: (left, right) =>
        isAmcLevel(left.competition, '10') &&
        isAmcLevel(right.competition, '12') &&
        sameYear(left, right)
    },
    {
      id: 'amc-12-10-same-year',
      // Urutan pasangan dibalik; tetap dianggap overlap yang sama.
      matches: (left, right) =>
        isAmcLevel(left.competition, '12') &&
        isAmcLevel(right.competition, '10') &&
        sameYear(left, right)
    },
    {
      id: 'adjacent-grade-siblings',
      matches: (left, right) => {
        if (!Number.isFinite(left.grade) || !Number.isFinite(right.grade)) return false;
        if (Math.abs(left.grade - right.grade) !== 1) return false;
        if (left.competition === 'Gauss' && right.competition === 'Gauss') return true;
        return (
          left.competitionId === right.competitionId &&
          DUPLICATE_WHITELIST.adjacentGradeFamilies.has(left.competitionId)
        );
      }
    },
    {
      id: 'cayley-fermat-same-year',
      matches: (left, right) => {
        const pair = [left.competition, right.competition].sort().join('|');
        return pair === 'Cayley|Fermat' && sameYear(left, right);
      }
    }
  ]
};

const findings = [];
const stats = {
  papers: 0,
  publishedPapers: 0,
  questions: 0,
  parts: 0,
  handbookChapters: 0,
  handbookQuestions: 0,
  expectedQuestionsPerChapter: 0,
  duplicateEligibleParts: 0,
  duplicatePairs: 0,
  whitelistedDuplicatePairs: 0,
  actionableDuplicatePairs: 0
};

function addFinding(severity, category, message, extra = {}) {
  findings.push({ severity, category, message, ...extra });
}

function parseArgs(argv) {
  const options = { json: false, limit: DEFAULT_DETAIL_LIMIT, help: false };
  for (const arg of argv) {
    if (arg === '--json') {
      options.json = true;
      continue;
    }
    if (arg === '--help' || arg === '-h') {
      options.help = true;
      continue;
    }
    if (arg.startsWith('--limit=')) {
      const raw = arg.slice('--limit='.length);
      const value = Number(raw);
      if (!Number.isInteger(value) || value < 0) {
        throw new Error(`Nilai --limit tidak valid: ${raw}`);
      }
      options.limit = value;
      continue;
    }
    throw new Error(`Argumen tidak dikenal: ${arg}`);
  }
  return options;
}

function isAmcLevel(competition, level) {
  return String(competition) === `AMC ${level}`;
}

function sameYear(left, right) {
  return Number.isInteger(left.year) && left.year === right.year;
}

function paperRef(paper) {
  return paper?.id || '(tanpa id)';
}

function paperPartRef(paper, question, part) {
  const questionNo = question?.no ?? '?';
  const label = part?.label ? `(${part.label})` : '';
  return `${paperRef(paper)} Q${questionNo}${label}`;
}

function rubricMarks(code) {
  const match = String(code ?? '').match(/^[BMA](\d+(?:\.\d+)?)$/i);
  return match ? Number(match[1]) : 0;
}

function isPathInside(parent, child) {
  const relative = path.relative(parent, child);
  return relative !== '' && !relative.startsWith('..') && !path.isAbsolute(relative);
}

function collectFigures(paper, question) {
  const figures = [];
  for (const figure of question?.figures || []) {
    figures.push({ figure, location: `${paperRef(paper)} Q${question?.no ?? '?'} figure` });
  }
  for (const part of question?.parts || []) {
    for (const figure of part?.figures || []) {
      figures.push({
        figure,
        location: `${paperRef(paper)} Q${question?.no ?? '?'}(${part?.label ?? '?'}) figure`
      });
    }
  }
  return figures;
}

function mostCommonPositive(values) {
  const counts = new Map();
  for (const value of values) {
    if (value > 0) counts.set(value, (counts.get(value) || 0) + 1);
  }
  let best = 0;
  let bestCount = -1;
  for (const [value, count] of [...counts.entries()].sort((left, right) => left[0] - right[0])) {
    if (count > bestCount) {
      best = value;
      bestCount = count;
    }
  }
  return best;
}

function runPaperChecks() {
  const manifestById = new Map(PAPER_MANIFEST.map((entry) => [entry.id, entry]));
  const seenIds = new Set();
  const seenRoutes = new Set();
  const facetsById = new Map();
  let totalQuestions = 0;
  let totalParts = 0;

  for (const paper of ALL_PAPERS) {
    const id = paperRef(paper);
    const questions = Array.isArray(paper?.questions) ? paper.questions : [];
    totalQuestions += questions.length;

    if (!paper?.id) {
      addFinding('ERROR', 'paper-id', `${id}: field id kosong`);
    } else if (seenIds.has(paper.id)) {
      addFinding('ERROR', 'paper-id', `${id}: id duplikat`);
    } else {
      seenIds.add(paper.id);
    }

    const route = `${paper?.subject ?? ''}/${paper?.slug ?? ''}`;
    if (!paper?.subject || !paper?.slug) {
      addFinding('ERROR', 'paper-route', `${id}: subject/slug kosong`);
    } else if (seenRoutes.has(route)) {
      addFinding('ERROR', 'paper-route', `${id}: rute ${route} duplikat`);
    } else {
      seenRoutes.add(route);
    }

    if (!questions.length) {
      addFinding('ERROR', 'paper-structure', `${id}: questions[] kosong`);
    }

    let paperPartSumCents = 0;
    let realPartCount = 0;

    for (const question of questions) {
      const parts = Array.isArray(question?.parts) ? question.parts : [];
      if (!parts.length) {
        addFinding('ERROR', 'paper-structure', `${id} Q${question?.no ?? '?'}: parts[] kosong`);
      }

      let questionPartSumCents = 0;

      for (const part of parts) {
        realPartCount += 1;
        const location = paperPartRef(paper, question, part);
        const marks = Number(part?.marks);

        if (!Number.isFinite(marks) || marks <= 0) {
          addFinding('ERROR', 'paper-marks', `${location}: marks harus angka > 0 (didapat ${part?.marks})`);
        }
        questionPartSumCents += Number.isFinite(marks) ? Math.round(marks * 100) : 0;

        const rubric = Array.isArray(part?.rubric) ? part.rubric : [];
        if (!rubric.length) {
          addFinding('ERROR', 'paper-marks', `${location}: rubric[] kosong`);
        }

        let rubricSumCents = 0;
        for (const item of rubric) {
          const code = String(item?.code ?? '');
          if (!/^[BMA]\d+(?:\.\d+)?$/i.test(code)) {
            addFinding('ERROR', 'paper-marks', `${location}: kode rubrik tidak valid "${code}"`);
          } else {
            rubricSumCents += Math.round(rubricMarks(code) * 100);
          }
        }
        if (rubricSumCents !== Math.round(marks * 100)) {
          addFinding(
            'ERROR',
            'paper-marks',
            `${location}: jumlah rubrik ${rubricSumCents / 100} != marks ${marks}`
          );
        }

        const prompt = String(part?.prompt ?? '');
        const parsed = parsePaperPart(part);
        if (parsed.kind === 'mcq') {
          if (!parsed.correctKey || !parsed.options.some((option) => option.key === parsed.correctKey)) {
            addFinding(
              'ERROR',
              'paper-mcq',
              `${location}: kunci ${parsed.correctKey || '(kosong)'} tidak ada di opsi`
            );
          }
          const answerLetter = String(part?.answer ?? '').trim().match(/^(?:\*\*)?\(?([A-E])\)?/i);
          if (answerLetter && answerLetter[1].toUpperCase() !== parsed.correctKey) {
            addFinding(
              'ERROR',
              'paper-mcq',
              `${location}: answer "${part?.answer}" tidak cocok dengan opsi ${parsed.correctKey}`
            );
          }
        } else if (/(?:^|\r?\n)\s*A\.\s+/.test(prompt)) {
          addFinding(
            'WARN',
            'paper-mcq-unparsed',
            `${location}: blok opsi A–E terdeteksi tetapi tidak terurai sebagai MCQ (answer "${part?.answer ?? ''}")`
          );
        }
      }

      paperPartSumCents += questionPartSumCents;
      if (questionPartSumCents !== Math.round(Number(question?.marks) * 100)) {
        addFinding(
          'ERROR',
          'paper-marks',
          `${id} Q${question?.no ?? '?'}: jumlah marks bagian ${questionPartSumCents / 100} != question.marks ${question?.marks}`
        );
      }
    }

    totalParts += realPartCount;

    if (paper?.itemCount !== undefined && paper.itemCount !== realPartCount) {
      addFinding(
        'ERROR',
        'paper-counts',
        `${id}: itemCount ${paper.itemCount} != jumlah bagian nyata ${realPartCount}`
      );
    }
    if (paper?.questionCount !== undefined && paper.questionCount !== questions.length) {
      addFinding(
        'ERROR',
        'paper-counts',
        `${id}: questionCount ${paper.questionCount} != questions.length ${questions.length}`
      );
    }

    const manifestEntry = manifestById.get(paper?.id);
    if (!manifestEntry) {
      addFinding('ERROR', 'manifest-sync', `${id}: tidak ada di PAPER_MANIFEST (jalankan generate-paper-manifest.mjs)`);
    } else {
      if (manifestEntry.itemCount !== realPartCount) {
        addFinding(
          'ERROR',
          'manifest-sync',
          `${id}: manifest itemCount ${manifestEntry.itemCount} != jumlah bagian nyata ${realPartCount}`
        );
      }
      if (manifestEntry.questionCount !== questions.length) {
        addFinding(
          'ERROR',
          'manifest-sync',
          `${id}: manifest questionCount ${manifestEntry.questionCount} != questions.length ${questions.length}`
        );
      }
    }

    if (
      !Number.isFinite(Number(paper?.totalMarks)) ||
      Math.round(Number(paper.totalMarks) * 100) !== paperPartSumCents
    ) {
      addFinding(
        'ERROR',
        'paper-marks',
        `${id}: totalMarks ${paper?.totalMarks} != jumlah marks bagian ${paperPartSumCents / 100}`
      );
    }

    const facets = normalizePaperFacets(paper);
    facetsById.set(paper.id, facets);

    if (!VALID_SUBJECT_GROUPS.has(facets.subjectGroup)) {
      addFinding('ERROR', 'paper-facets', `${id}: subjectGroup tidak valid "${facets.subjectGroup}"`);
    }
    if (!VALID_CONTEXTS.has(facets.context)) {
      addFinding('ERROR', 'paper-facets', `${id}: context tidak valid "${facets.context}"`);
    }
    if (!VALID_DIFFICULTIES.has(facets.difficulty)) {
      addFinding('ERROR', 'paper-facets', `${id}: difficulty tidak valid "${facets.difficulty}"`);
    }
    if (!VALID_LANGUAGES.has(facets.language)) {
      addFinding('ERROR', 'paper-facets', `${id}: language tidak valid "${facets.language}"`);
    }
    if (!VALID_LEVELS.has(facets.level)) {
      addFinding('ERROR', 'paper-facets', `${id}: level tidak valid "${facets.level}"`);
    }
    if (!Array.isArray(facets.tags) || facets.tags.length === 0) {
      addFinding('ERROR', 'paper-facets', `${id}: tags kosong`);
    } else {
      for (const tag of facets.tags) {
        if (!VALID_TAGS.has(tag)) {
          addFinding('ERROR', 'paper-facets', `${id}: tag tidak dikenal "${tag}"`);
        }
      }
    }

    if (!COMPETITION_BY_ALIAS.has(normalizeKey(paper?.competition))) {
      addFinding(
        'ERROR',
        'paper-competition',
        `${id}: competition "${paper?.competition ?? ''}" tidak dipetakan ke keluarga kompetisi`
      );
    }

    for (const field of ['org', 'file', 'license']) {
      const value = paper?.source?.[field];
      if (typeof value !== 'string' || !value.trim()) {
        addFinding('ERROR', 'paper-source', `${id}: source.${field} kosong`);
      }
    }

    const instrLeakMatch = String(paper?.instructions ?? '').match(INTERNAL_NOTE_LEAK_RE);
    if (instrLeakMatch) {
      addFinding(
        'ERROR',
        'paper-instructions',
        `${id}: instructions memuat catatan internal/ingesti ("${instrLeakMatch[0]}")`
      );
    }

    for (const question of questions) {
      for (const { figure, location } of collectFigures(paper, question)) {
        const src = typeof figure?.src === 'string' ? figure.src.trim() : '';
        if (!src) {
          addFinding('ERROR', 'paper-figure', `${location}: src kosong`);
        } else if (!src.startsWith('/')) {
          addFinding('ERROR', 'paper-figure', `${location}: src harus diawali "/" (didapat "${src}")`);
        } else {
          const absolute = path.resolve(PUBLIC_DIR, src.replace(/^[/\\]+/, ''));
          if (!isPathInside(PUBLIC_DIR, absolute)) {
            addFinding('ERROR', 'paper-figure', `${location}: src keluar dari public/ ("${src}")`);
          } else if (!fs.existsSync(absolute)) {
            addFinding('ERROR', 'paper-figure', `${location}: berkas tidak ditemukan ("${src}")`);
          }
        }
        if (typeof figure?.alt !== 'string' || !figure.alt.trim()) {
          addFinding('ERROR', 'paper-figure', `${location}: alt kosong`);
        }
        if (typeof figure?.caption !== 'string' || !figure.caption.trim()) {
          addFinding('ERROR', 'paper-figure', `${location}: caption kosong`);
        }
      }
    }
  }

  for (const entry of PAPER_MANIFEST) {
    if (!seenIds.has(entry.id)) {
      addFinding('ERROR', 'manifest-sync', `${entry.id}: ada di manifest tetapi tidak ada di ALL_PAPERS`);
    }
  }

  stats.papers = ALL_PAPERS.length;
  stats.publishedPapers = PUBLISHED_PAPERS.length;
  stats.questions = totalQuestions;
  stats.parts = totalParts;

  return facetsById;
}

function runHandbookChecks() {
  const chapterRows = [];
  for (const entry of HANDBOOK_GRADES) {
    const chapters = Array.isArray(entry.data?.chapters) ? entry.data.chapters : [];
    if (!chapters.length) {
      addFinding('ERROR', 'handbook-count', `Kelas ${entry.grade}: chapters[] kosong`);
    }
    for (const chapter of chapters) {
      chapterRows.push({ grade: entry.grade, chapter });
    }
  }

  const chapterSizes = chapterRows.map((row) =>
    Array.isArray(row.chapter?.questions) ? row.chapter.questions.length : 0
  );
  const expectedQuestions = mostCommonPositive(chapterSizes);
  const totalQuestions = chapterSizes.reduce((sum, size) => sum + size, 0);

  stats.handbookChapters = chapterRows.length;
  stats.handbookQuestions = totalQuestions;
  stats.expectedQuestionsPerChapter = expectedQuestions;

  if (!chapterRows.length) {
    addFinding('ERROR', 'handbook-count', 'Tidak ada bab Matematika kelas 4–12 yang ditemukan');
  }
  if (!totalQuestions) {
    addFinding('ERROR', 'handbook-count', 'Tidak ada soal Matematika kelas 4–12 yang ditemukan');
  }

  const seenQuestionIds = new Map();

  for (const { grade, chapter } of chapterRows) {
    const chapterId = chapter?.id ?? '(tanpa id)';
    const chapterRef = `Kelas ${grade} ${chapterId}`;
    const questions = Array.isArray(chapter?.questions) ? chapter.questions : [];

    if (questions.length !== expectedQuestions) {
      addFinding(
        'ERROR',
        'handbook-count',
        `${chapterRef}: ${questions.length} soal, expected ${expectedQuestions} (mode data)`
      );
    }

    const seenTexts = new Map();

    for (const question of questions) {
      const questionId = question?.id ?? '(tanpa id)';
      const questionRef = `${chapterRef} ${questionId}`;

      if (!question?.id) {
        addFinding('ERROR', 'handbook-id', `${questionRef}: id soal kosong`);
      } else if (seenQuestionIds.has(question.id)) {
        addFinding(
          'ERROR',
          'handbook-id',
          `${questionRef}: id duplikat dengan ${seenQuestionIds.get(question.id)}`
        );
      } else {
        seenQuestionIds.set(question.id, questionRef);
      }

      const options = Array.isArray(question?.options) ? question.options : [];
      const keys = options.map((option) => String(option?.key ?? '').toUpperCase());
      if (keys.length !== 4 || keys.join('') !== 'ABCD') {
        addFinding(
          'ERROR',
          'handbook-options',
          `${questionRef}: opsi harus ABCD, didapat [${keys.join(', ')}]`
        );
      } else {
        for (const option of options) {
          if (typeof option?.text !== 'string' || !option.text.trim()) {
            addFinding('ERROR', 'handbook-options', `${questionRef}: opsi ${option?.key ?? '?'} kosong`);
          }
        }
      }

      const answer = String(question?.correctAnswer ?? '').toUpperCase();
      if (!options.some((option) => String(option?.key ?? '').toUpperCase() === answer)) {
        addFinding(
          'ERROR',
          'handbook-options',
          `${questionRef}: correctAnswer "${question?.correctAnswer ?? ''}" tidak ada di opsi`
        );
      }

      const normalizedText = normalizeKey(question?.question);
      if (normalizedText) {
        if (seenTexts.has(normalizedText)) {
          addFinding(
            'WARN',
            'handbook-duplicate-text',
            `${questionRef}: teks soal duplikat dengan ${seenTexts.get(normalizedText)} di bab yang sama`
          );
        } else {
          seenTexts.set(normalizedText, questionId);
        }
      }
    }

    const answers = questions.map((question) => String(question?.correctAnswer ?? '').toUpperCase());
    for (let index = 2; index < answers.length; index += 1) {
      const key = answers[index];
      if (key && key === answers[index - 1] && key === answers[index - 2]) {
        addFinding(
          'ERROR',
          'handbook-answer-run',
          `${chapterRef}: kunci ${key} muncul 3 kali berurutan pada soal #${index - 1}–#${index + 1}`
        );
      }
    }
  }
}

function normalizePromptStem(prompt) {
  // Opsi A–E bukan bagian dari kemiripan naskah; fokus pada stem soal agar
  // dua soal dengan stem sama tetapi pilihan berbeda tetap terdeteksi.
  return String(prompt ?? '').replace(/(?:^|\r?\n)\s*A\.\s+[\s\S]*$/, '');
}

function duplicateLocation(item) {
  return `${item.paperId} Q${item.questionNo}(${item.partLabel})`;
}

function compareDuplicateLocations(left, right) {
  if (left.paperId < right.paperId) return -1;
  if (left.paperId > right.paperId) return 1;
  if (left.questionNo !== right.questionNo) return left.questionNo - right.questionNo;
  if (left.partLabel < right.partLabel) return -1;
  if (left.partLabel > right.partLabel) return 1;
  return 0;
}

function jaccard(left, right) {
  const [small, large] = left.size <= right.size ? [left, right] : [right, left];
  let intersection = 0;
  for (const value of small) {
    if (large.has(value)) intersection += 1;
  }
  const union = left.size + right.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function buildDuplicateItems(facetsById) {
  const items = [];
  for (const paper of PUBLISHED_PAPERS) {
    const facets = facetsById.get(paper.id) || normalizePaperFacets(paper);
    for (const question of paper.questions || []) {
      for (const part of question?.parts || []) {
        const normalized = normalizeKey(normalizePromptStem(part?.prompt));
        const words = normalized ? normalized.split(' ').filter(Boolean) : [];
        if (words.length < MIN_PROMPT_WORDS) continue;

        const shingles = new Set();
        for (let index = 0; index + SHINGLE_SIZE <= words.length; index += 1) {
          shingles.add(words.slice(index, index + SHINGLE_SIZE).join(' '));
        }
        if (!shingles.size) continue;

        items.push({
          paperId: paper.id,
          questionNo: Number(question?.no) || 0,
          partLabel: String(part?.label ?? ''),
          competition: paper.competition,
          competitionId: facets.competitionId,
          grade: Number(paper.grade),
          year: extractPaperYear(paper),
          shingles
        });
      }
    }
  }
  return items;
}

function runDuplicateChecks(facetsById) {
  const items = buildDuplicateItems(facetsById);
  stats.duplicateEligibleParts = items.length;

  if (items.length < 2) {
    addFinding('INFO', 'duplicate-scan', 'Duplicate scan: tidak cukup bagian eligible untuk dibandingkan');
    return;
  }

  const postings = new Map();
  items.forEach((item, index) => {
    for (const shingle of item.shingles) {
      let posting = postings.get(shingle);
      if (!posting) {
        posting = [];
        postings.set(shingle, posting);
      }
      posting.push(index);
    }
  });

  const candidateKeys = new Set();
  for (const posting of postings.values()) {
    if (posting.length < 2) continue;
    for (let left = 0; left < posting.length; left += 1) {
      for (let right = left + 1; right < posting.length; right += 1) {
        const first = posting[left];
        const second = posting[right];
        candidateKeys.add(
          first < second ? first * items.length + second : second * items.length + first
        );
      }
    }
  }

  const pairs = [];
  for (const key of candidateKeys) {
    const leftIndex = Math.floor(key / items.length);
    const rightIndex = key % items.length;
    const left = items[leftIndex];
    const right = items[rightIndex];
    const score = jaccard(left.shingles, right.shingles);
    if (score < DUPLICATE_THRESHOLD) continue;

    const ordered = compareDuplicateLocations(left, right) <= 0 ? [left, right] : [right, left];
    pairs.push({ score, first: ordered[0], second: ordered[1] });
  }

  pairs.sort(
    (left, right) =>
      right.score - left.score ||
      compareDuplicateLocations(left.first, right.first) ||
      compareDuplicateLocations(left.second, right.second)
  );

  let whitelisted = 0;
  for (const pair of pairs) {
    const reason = DUPLICATE_WHITELIST.rules.find((entry) => entry.matches(pair.first, pair.second));
    const score = pair.score.toFixed(3);
    if (reason) {
      whitelisted += 1;
      addFinding(
        'INFO',
        'duplicate-whitelisted',
        `Whitelisted (${reason.id}): ${duplicateLocation(pair.first)} ~ ${duplicateLocation(pair.second)} (Jaccard ${score})`,
        {
          whitelist: reason.id,
          similarity: Number(score),
          left: duplicateLocation(pair.first),
          right: duplicateLocation(pair.second)
        }
      );
    } else {
      addFinding(
        'WARN',
        'duplicate-prompt',
        `${duplicateLocation(pair.first)} ~ ${duplicateLocation(pair.second)} (Jaccard ${score})`,
        {
          similarity: Number(score),
          left: duplicateLocation(pair.first),
          right: duplicateLocation(pair.second)
        }
      );
    }
  }

  stats.duplicatePairs = pairs.length;
  stats.whitelistedDuplicatePairs = whitelisted;
  stats.actionableDuplicatePairs = pairs.length - whitelisted;

  addFinding(
    'INFO',
    'duplicate-scan',
    `Duplicate scan: ${items.length} bagian >= ${MIN_PROMPT_WORDS} kata; ${pairs.length} pasangan >= ${DUPLICATE_THRESHOLD}; ${whitelisted} whitelisted; ${pairs.length - whitelisted} perlu ditinjau`
  );
}

function compareCategories(left, right) {
  const leftRank = CATEGORY_RANK.has(left) ? CATEGORY_RANK.get(left) : Number.MAX_SAFE_INTEGER;
  const rightRank = CATEGORY_RANK.has(right) ? CATEGORY_RANK.get(right) : Number.MAX_SAFE_INTEGER;
  if (leftRank !== rightRank) return leftRank - rightRank;
  return left < right ? -1 : left > right ? 1 : 0;
}

function buildReport(limit) {
  const groups = {};
  for (const severity of SEVERITIES) {
    const byCategory = new Map();
    let total = 0;
    for (const finding of findings) {
      if (finding.severity !== severity) continue;
      total += 1;
      if (!byCategory.has(finding.category)) byCategory.set(finding.category, []);
      byCategory.get(finding.category).push(finding);
    }

    const categories = {};
    for (const category of [...byCategory.keys()].sort(compareCategories)) {
      const details = byCategory.get(category);
      categories[category] = {
        count: details.length,
        details: details.slice(0, limit),
        omitted: Math.max(0, details.length - limit)
      };
    }

    groups[severity] = { count: total, categories };
  }

  return {
    schemaVersion: 1,
    summary: {
      papers: stats.papers,
      publishedPapers: stats.publishedPapers,
      questions: stats.questions,
      parts: stats.parts,
      handbookChapters: stats.handbookChapters,
      handbookQuestions: stats.handbookQuestions,
      expectedQuestionsPerChapter: stats.expectedQuestionsPerChapter,
      duplicateEligibleParts: stats.duplicateEligibleParts,
      duplicatePairs: stats.duplicatePairs,
      whitelistedDuplicatePairs: stats.whitelistedDuplicatePairs,
      actionableDuplicatePairs: stats.actionableDuplicatePairs,
      errors: groups.ERROR.count,
      warnings: groups.WARN.count,
      infos: groups.INFO.count
    },
    severities: groups
  };
}

function printHumanReport(report) {
  const { summary } = report;
  const lines = [];
  lines.push('Duta e-dukasi content audit');
  lines.push(
    `Papers: ${summary.papers} (${summary.publishedPapers} published) | Question groups: ${summary.questions} | Parts: ${summary.parts}`
  );
  lines.push(
    `Handbook Matematika 4–12: ${summary.handbookChapters} chapters | ${summary.handbookQuestions} questions | expected ${summary.expectedQuestionsPerChapter}/chapter (derived)`
  );
  lines.push(
    `Duplicate scan: ${summary.duplicateEligibleParts} eligible parts | ${summary.duplicatePairs} pairs >= 0.55 | ${summary.whitelistedDuplicatePairs} whitelisted | ${summary.actionableDuplicatePairs} actionable`
  );
  lines.push('');

  for (const severity of SEVERITIES) {
    const group = report.severities[severity];
    lines.push(`${severity} (${group.count})`);
    const categories = Object.entries(group.categories);
    if (!categories.length) {
      lines.push('  none');
    } else {
      for (const [category, detail] of categories) {
        lines.push(`  ${category} (${detail.count})`);
        for (const finding of detail.details) {
          lines.push(`    - ${finding.message}`);
        }
        if (detail.omitted > 0) {
          lines.push(`    ... ${detail.omitted} more`);
        }
      }
    }
    lines.push('');
  }

  lines.push(
    `${summary.errors > 0 ? 'FAIL' : 'PASS'}: ${summary.errors} error(s), ${summary.warnings} warning(s), ${summary.infos} info item(s).`
  );
  if (summary.errors === 0 && summary.warnings > 0) {
    lines.push('Warnings do not fail the audit; review the actionable duplicate pairs before release.');
  }
  console.log(lines.join('\n'));
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    console.log('Usage: node scripts/audit-content.mjs [--json] [--limit=N]');
    return;
  }

  const facetsById = runPaperChecks();
  runHandbookChecks();
  // Facet per paket sudah dihitung di runPaperChecks; pakai ulang agar tidak
  // menormalisasi 179 paket dua kali.
  runDuplicateChecks(facetsById);

  addFinding(
    'INFO',
    'dataset',
    `${stats.papers} papers (${stats.publishedPapers} published), ${stats.questions} questions, ${stats.parts} parts; handbook ${stats.handbookChapters} chapters / ${stats.handbookQuestions} questions`
  );

  const report = buildReport(options.limit);
  if (options.json) {
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  } else {
    printHumanReport(report);
  }
  process.exitCode = report.summary.errors > 0 ? 1 : 0;
}

try {
  main();
} catch (error) {
  console.error(`audit-content: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 2;
}
