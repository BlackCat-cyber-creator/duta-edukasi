/**
 * Membangkitkan indeks chunk materi (`api/_content-index.json`) untuk RAG
 * Asisten Belajar AI (`/api/ai-chat`).
 *
 * Isi chunk HANYA materi ajar yang memang tampil publik di halaman:
 * pengantar, subbab, rumus kunci, contoh soal + pembahasan (materi ajar),
 * kesalahan umum, tips, dan batang soal latihan untuk pencocokan topik.
 *
 * SENGAJA TIDAK menyertakan kunci jawaban, pembahasan soal latihan, rubrik,
 * `answerNumeric`, atau `principle` agar tutor tetap Socratic dan tidak bocor.
 *
 * Output deterministik (tanpa timestamp) supaya build berulang tidak menimbulkan
 * diff palsu di git.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { PUBLISHED_PAPERS, PAPER_SUBJECT_META, paperPath } from '../src/data/papers/index.js';
import { getGradeData } from '../src/data/curriculumData.js';
import { getAmcModuleData } from '../src/data/amc/amcData.js';
import { chapterPath, amcChapterPath } from '../src/utils/seoRoutes.js';
import { subjectDisplayName, levelLabel } from '../src/utils/seoMeta.js';
import { splitSubbab } from '../src/utils/chapterOutline.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_PATH = path.join(ROOT, 'api/_content-index.json');

const MAX_CHUNK_CHARS = 1400;
const MAX_LABEL_CHARS = 90;

/**
 * Rencana mapel -> kelas. Fisika SMA 10-12 sengaja dibaca lewat mapel `ipa`
 * karena `getGradeData` tidak punya loader `fisika` (loader `ipa` 10-12 sudah
 * memuat data Fisika). `subjectDisplayName('ipa', 10..12)` menghasilkan "Fisika".
 */
const CHAPTER_PLAN = [
  ['matematika', [4, 5, 6, 7, 8, 9, 10, 11, 12]],
  ['ipa', [4, 5, 6, 7, 8, 9, 10, 11, 12]],
  ['kimia', [10, 11, 12]],
  ['biologi', [10, 11, 12]]
];

function cleanText(value) {
  return String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function capText(value, max = MAX_CHUNK_CHARS) {
  const text = cleanText(value).replace(/\s+/g, ' ');
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > max * 0.6 ? lastSpace : max).trimEnd()}…`;
}

function capLabel(value) {
  return capText(value, MAX_LABEL_CHARS);
}

const chunks = [];
const stats = { chapters: 0, papers: 0 };

function pushChunk(chunk) {
  const text = capText(chunk.text);
  if (!text || text.length < 24) return;
  chunks.push({ ...chunk, text });
}

function chapterChunks({ chapter, path: chapterUrl, subject, grade }) {
  const s = chapter.summary || {};
  const level = levelLabel(grade);
  const base = {
    kind: 'chapter',
    path: chapterUrl,
    title: chapter.title,
    subject,
    level,
    grade,
    topic: capLabel(chapter.element || chapter.domain || '')
  };

  if (s.overview) {
    pushChunk({
      ...base,
      id: `ch:${chapter.id}:overview`,
      heading: 'Pengantar',
      text: `${chapter.title}. ${s.overview}`
    });
  }

  (s.coreConcepts || []).forEach((concept, i) => {
    const { title, body } = splitSubbab(concept);
    pushChunk({
      ...base,
      id: `ch:${chapter.id}:materi-${i + 1}`,
      heading: capLabel(title || `Materi ${i + 1}`),
      text: body || concept
    });
  });

  if (s.keyFormulas?.length) {
    pushChunk({
      ...base,
      id: `ch:${chapter.id}:rumus`,
      heading: 'Rumus Kunci',
      text: s.keyFormulas
        .filter((f) => f?.label && f?.formula)
        .map((f) => `${f.label}: $${f.formula}$`)
        .join('; ')
    });
  }

  (s.workedExamples || []).forEach((ex, i) => {
    if (!ex?.problem) return;
    pushChunk({
      ...base,
      id: `ch:${chapter.id}:contoh-${i + 1}`,
      heading: capLabel(`Contoh: ${ex.title || `Contoh ${i + 1}`}`),
      text: `Soal: ${ex.problem} Pembahasan: ${ex.solution || ''}`
    });
  });

  if (s.misconceptions?.length) {
    pushChunk({
      ...base,
      id: `ch:${chapter.id}:kesalahan`,
      heading: 'Kesalahan yang Sering Terjadi',
      text: s.misconceptions.join(' ')
    });
  }

  if (s.tutorTip) {
    pushChunk({
      ...base,
      id: `ch:${chapter.id}:tips`,
      heading: 'Tips',
      text: s.tutorTip
    });
  }

  // Batang soal latihan (tanpa pilihan, kunci, atau pembahasan) agar kueri
  // bertema "soal tentang ..." tetap menemukan bab yang tepat.
  const stems = (chapter.questions || [])
    .map((q) => cleanText(q.question || q.problem || '').replace(/\s+/g, ' '))
    .filter(Boolean)
    .slice(0, 10)
    .map((stem, i) => `(${i + 1}) ${stem.slice(0, 110)}`);
  if (stems.length) {
    pushChunk({
      ...base,
      id: `ch:${chapter.id}:latihan`,
      heading: `Latihan Soal (${chapter.questions.length} soal)`,
      text: stems.join(' ')
    });
  }
}

async function buildChapterChunks() {
  const seen = new Set();
  for (const [subjectKey, grades] of CHAPTER_PLAN) {
    for (const grade of grades) {
      const data = await getGradeData(grade, subjectKey);
      const subject = subjectDisplayName(subjectKey, grade);
      for (const chapter of data?.chapters || []) {
        if (!chapter?.id || !chapter?.title || seen.has(chapter.id)) continue;
        seen.add(chapter.id);
        stats.chapters += 1;
        chapterChunks({
          chapter,
          path: chapterPath(grade, chapter.id),
          subject,
          grade
        });
      }
    }
  }
}

async function buildAmcChunks() {
  for (const lvl of [8, 10, 12]) {
    const data = await getAmcModuleData(lvl);
    for (const chapter of data?.chapters || []) {
      if (!chapter?.id || !chapter?.title) continue;
      stats.chapters += 1;
      chapterChunks({
        chapter,
        path: amcChapterPath(lvl, chapter.id),
        subject: `AMC ${lvl}`,
        grade: lvl === 8 ? 8 : 12
      });
    }
  }
}

function buildPaperChunks() {
  for (const paper of PUBLISHED_PAPERS) {
    if (!paper?.id || !paper?.title) continue;
    stats.papers += 1;
    const paperUrl = paperPath(paper);
    const subject = PAPER_SUBJECT_META[paper.subject]?.label || paper.subject;
    const grade = Number(paper.grade) || 0;
    const level = grade <= 6 ? 'SD' : grade <= 9 ? 'SMP' : 'SMA';
    const base = {
      kind: 'paper',
      path: paperUrl,
      title: paper.title,
      subject,
      level,
      grade,
      topic: capLabel([paper.topic, paper.competition].filter(Boolean).join(' · '))
    };

    const header = [
      paper.title,
      paper.instructions,
      paper.constants?.length ? `Konstanta: ${paper.constants.map((c) => `$${c}$`).join(', ')}` : '',
      `Jumlah soal: ${(paper.questions || []).length}.`
    ].filter(Boolean).join(' ');
    pushChunk({ ...base, id: `paper:${paper.id}:info`, heading: 'Petunjuk Paket', text: header });

    // Per soal: stem dan prompt bagian dipisah agar tidak ada data yang terpotong
    // (stem panjang sering menyimpan angka penting di kalimat terakhir).
    // Hanya stem + prompt: tidak pernah answer/principle/solution/rubric.
    for (const q of paper.questions || []) {
      const anchor = `#soal-${q.no}`;
      const heading = capLabel(`Soal ${q.no}${q.title ? `: ${q.title}` : ''}`);
      const stem = cleanText(q.stem || '');
      if (stem) {
        pushChunk({
          ...base,
          id: `paper:${paper.id}:q${q.no}:stem`,
          heading,
          text: stem,
          anchor
        });
      }

      const partPrompts = (q.parts || [])
        .map((pt) => `(${pt.label}) ${cleanText(pt.prompt || '')}`)
        .filter((line) => line.length > 4)
        .join(' ');
      if (partPrompts) {
        pushChunk({
          ...base,
          id: `paper:${paper.id}:q${q.no}:parts`,
          heading: capLabel(`${heading} — pertanyaan`),
          text: partPrompts,
          anchor
        });
      }
    }
  }
}

await buildChapterChunks();
await buildAmcChunks();
buildPaperChunks();

const index = {
  version: 1,
  stats: {
    chapters: stats.chapters,
    papers: stats.papers,
    chunks: chunks.length
  },
  chunks
};

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, JSON.stringify(index));
const sizeKb = Math.round(fs.statSync(OUT_PATH).size / 1024);
console.log(`Generated AI content index: ${chunks.length} chunks (${stats.chapters} chapters, ${stats.papers} papers) -> api/_content-index.json (${sizeKb} KB)`);
