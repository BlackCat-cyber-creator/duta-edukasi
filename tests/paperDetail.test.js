import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import {
  buildPartIndex,
  nextUnansweredPart,
  progressIdSets,
  relatedPapersBySharedTags,
  summarizePaperProgress
} from '../src/utils/paperStudy.js';
import { PaperDetailPage } from '../src/components/PaperDetailPage.jsx';
import { MathText } from '../src/components/MathRenderer.jsx';
import { getStudyState, toggleBookmark } from '../src/utils/progress.js';

const clean = (html) => html.replace(/<!--[\s\S]*?-->/g, '');

const PAPER = {
  id: 'demo-fisika',
  slug: 'demo-fisika-paket',
  subject: 'fisika',
  competition: 'Fisika SMA',
  grade: 10,
  year: 2024,
  title: 'Demo Fisika Kelas 10',
  totalMarks: 8,
  tags: ['mekanika', 'energi', 'gelombang-optik'],
  questions: [
    {
      no: 1,
      title: 'Soal pilihan ganda dan isian',
      marks: 5,
      parts: [
        {
          label: 'a',
          marks: 2,
          prompt: 'Pilih satu jawaban yang benar.\nA. 10\nB. 20\nC. 30\nD. 40',
          answer: 'B',
          principle: 'Prinsip demo.',
          solution: 'Pembahasan demo.',
          rubric: [{ code: 'A1', text: 'Jawaban benar' }]
        },
        {
          label: 'b',
          marks: 1,
          prompt: 'Berapa nilai percepatan gravitasi yang dipakai?',
          answer: '10',
          principle: 'Prinsip demo.',
          solution: 'Pembahasan demo.',
          rubric: [{ code: 'A1', text: 'Jawaban benar' }]
        },
        {
          label: 'c',
          marks: 2,
          prompt: 'Buktikan bahwa lintasan proyektil berbentuk parabola.',
          answer: 'Uraian pembuktian lengkap dengan persamaan gerak parabola.',
          principle: 'Prinsip demo.',
          solution: 'Pembahasan demo.',
          rubric: [{ code: 'M1', text: 'Langkah pembuktian' }]
        }
      ]
    },
    {
      no: 2,
      title: 'Soal pilihan ganda kedua',
      marks: 3,
      parts: [
        {
          label: 'a',
          marks: 2,
          prompt: 'Pilih pernyataan yang tepat.\nA. Salah\nB. Salah\nC. Benar\nD. Salah',
          answer: 'C',
          principle: 'Prinsip demo.',
          solution: 'Pembahasan demo.',
          rubric: [{ code: 'A1', text: 'Jawaban benar' }]
        },
        {
          label: 'b',
          marks: 1,
          prompt: 'Tuliskan satuan usaha dalam SI.',
          answer: 'joule',
          principle: 'Prinsip demo.',
          solution: 'Pembahasan demo.',
          rubric: [{ code: 'A1', text: 'Jawaban benar' }]
        }
      ]
    }
  ]
};

const ROUTE = `${PAPER.subject}/${PAPER.slug}`;
const partKey = (questionNo, label) => `${ROUTE}::${questionNo}-${label}`;

describe('paperStudy: buildPartIndex', () => {
  it('membangun indeks bagian dengan anchor dan status awal', () => {
    const index = buildPartIndex(PAPER, {}, {});

    expect(index).toHaveLength(5);
    expect(index[0]).toEqual({
      key: '1-a',
      questionNo: 1,
      label: 'a',
      anchor: 'soal-1-a',
      kind: 'mcq',
      status: 'unanswered'
    });
    expect(index[1]).toMatchObject({ key: '1-b', kind: 'short_answer', status: 'unanswered' });
    expect(index[2]).toMatchObject({ key: '1-c', kind: 'essay', status: 'essay' });
  });

  it('membedakan terjawab, benar, salah, dan esai', () => {
    const responses = {
      [partKey(1, 'a')]: 'B',
      [partKey(1, 'b')]: '9',
      [partKey(2, 'a')]: 'C'
    };
    const checkedParts = {
      [partKey(1, 'a')]: true,
      [partKey(1, 'b')]: true
    };

    const statuses = buildPartIndex(PAPER, responses, checkedParts).map((entry) => entry.status);

    expect(statuses).toEqual(['correct', 'incorrect', 'essay', 'answered', 'unanswered']);
  });

  it('menerima kunci ringkas no-label selain kunci halaman', () => {
    const index = buildPartIndex(PAPER, { '1-b': '10' }, { '1-b': true });
    const shortAnswer = index.find((entry) => entry.key === '1-b');

    expect(shortAnswer.status).toBe('correct');
  });

  it('mengembalikan indeks kosong untuk paket tanpa pertanyaan', () => {
    expect(buildPartIndex(null, {}, {})).toEqual([]);
    expect(buildPartIndex({ questions: [] }, {}, {})).toEqual([]);
  });

  it('tetap menandai bagian kosong sebagai belum dijawab walau tombol periksa semua ditekan', () => {
    const checkedAll = { [partKey(1, 'a')]: true, [partKey(1, 'b')]: true, [partKey(2, 'a')]: true, [partKey(2, 'b')]: true };
    const index = buildPartIndex(PAPER, {}, checkedAll);

    expect(index.map((entry) => entry.status)).toEqual(['unanswered', 'unanswered', 'essay', 'unanswered', 'unanswered']);
    expect(summarizePaperProgress(PAPER, {}, checkedAll).checked).toBe(0);
  });
});

describe('paperStudy: summarizePaperProgress', () => {
  it('memulai dari nol saat belum ada respons dan menghitung esai terpisah', () => {
    expect(summarizePaperProgress(PAPER, {}, {})).toEqual({
      total: 5,
      answered: 0,
      checked: 0,
      correct: 0,
      incorrect: 0,
      essay: 1,
      remaining: 4,
      percent: 0
    });
    expect(summarizePaperProgress(null)).toEqual({
      total: 0,
      answered: 0,
      checked: 0,
      correct: 0,
      incorrect: 0,
      essay: 0,
      remaining: 0,
      percent: 0
    });
  });

  it('menghitung progres sebagian dan mengabaikan jawaban berisi spasi', () => {
    const summary = summarizePaperProgress(
      PAPER,
      { [partKey(1, 'a')]: '   ', [partKey(1, 'b')]: '10' },
      {}
    );

    expect(summary).toEqual({
      total: 5,
      answered: 1,
      checked: 0,
      correct: 0,
      incorrect: 0,
      essay: 1,
      remaining: 3,
      percent: 25
    });
  });

  it('meringkas semua jawaban yang sudah diperiksa', () => {
    const responses = {
      [partKey(1, 'a')]: 'B',
      [partKey(1, 'b')]: '9',
      [partKey(2, 'a')]: 'C',
      [partKey(2, 'b')]: 'joule'
    };
    const checkedParts = {
      [partKey(1, 'a')]: true,
      [partKey(1, 'b')]: true,
      [partKey(2, 'a')]: true
    };

    expect(summarizePaperProgress(PAPER, responses, checkedParts)).toEqual({
      total: 5,
      answered: 4,
      checked: 3,
      correct: 2,
      incorrect: 1,
      essay: 1,
      remaining: 0,
      percent: 100
    });
  });

  it('tidak menghitung esai sebagai terjawab walau ada respons', () => {
    const summary = summarizePaperProgress(PAPER, { [partKey(1, 'c')]: 'uraian' }, {});

    expect(summary.answered).toBe(0);
    expect(summary.essay).toBe(1);
    expect(summary.remaining).toBe(4);
  });
});

describe('paperStudy: nextUnansweredPart', () => {
  it('mengembalikan bagian pertama yang belum dijawab dan melewati esai', () => {
    const index = buildPartIndex(PAPER, { [partKey(1, 'a')]: 'B' }, {});
    const next = nextUnansweredPart(index);

    expect(next).toMatchObject({ key: '1-b', status: 'unanswered' });
  });

  it('mengembalikan null saat semua bagian yang dapat dijawab sudah terisi', () => {
    const responses = {
      [partKey(1, 'a')]: 'B',
      [partKey(1, 'b')]: '10',
      [partKey(2, 'a')]: 'C',
      [partKey(2, 'b')]: 'joule'
    };

    expect(nextUnansweredPart(buildPartIndex(PAPER, responses, {}))).toBeNull();
    expect(nextUnansweredPart([])).toBeNull();
    expect(nextUnansweredPart(null)).toBeNull();
  });
});

describe('paperStudy: relatedPapersBySharedTags', () => {
  const self = {
    id: 'self',
    subject: 'fisika',
    competition: 'Fisika SMA',
    year: 2024,
    title: 'Paket aktif',
    tags: ['mekanika', 'energi']
  };

  const manifest = [
    self,
    { id: 'same-subject', subject: 'fisika', competition: 'SASMO', year: 2026, title: 'Mapel sama', tags: ['mekanika', 'energi', 'gelombang-optik'] },
    { id: 'same-competition', subject: 'kimia', competition: 'Fisika SMA', year: 2026, title: 'Kompetisi sama', tags: ['mekanika'] },
    { id: 'two-old', subject: 'olimpiade-sains', competition: 'OSN-K', year: 2022, title: 'Dua tag lama', tags: ['mekanika', 'energi'] },
    { id: 'two-new', subject: 'olimpiade-sains', competition: 'OSN-K', year: 2025, title: 'Dua tag baru', tags: ['energi', 'mekanika'] },
    { id: 'one-new', subject: 'biologi', competition: 'OSN-K', year: 2026, title: 'Satu tag baru', tags: ['mekanika'] },
    { id: 'one-title-year', subject: 'biologi', competition: 'OSN-K', year: null, title: 'Latihan 2021', tags: ['energi'] },
    { id: 'no-shared', subject: 'biologi', competition: 'OSN-K', year: 2026, title: 'Tidak berbagi', tags: ['sel'] }
  ];

  it('mengurutkan berdasarkan jumlah tag lalu tahun terbaru', () => {
    const result = relatedPapersBySharedTags(self, manifest);

    expect(result.map((entry) => entry.paper.id)).toEqual([
      'two-new',
      'two-old',
      'one-new',
      'one-title-year'
    ]);
    expect(result[0].sharedTags).toEqual(['mekanika', 'energi']);
    expect(result[0].sharedTagCount).toBe(2);
    expect(result[3].sharedTags).toEqual(['energi']);
  });

  it('mengecualikan diri sendiri, mapel sama, dan kompetisi sama', () => {
    const ids = relatedPapersBySharedTags(self, manifest, 10).map((entry) => entry.paper.id);

    expect(ids).not.toContain('self');
    expect(ids).not.toContain('same-subject');
    expect(ids).not.toContain('same-competition');
    expect(ids).not.toContain('no-shared');
  });

  it('menghormati batas hasil dan input kosong', () => {
    expect(relatedPapersBySharedTags(self, manifest, 2)).toHaveLength(2);
    expect(relatedPapersBySharedTags(self, manifest, 0)).toEqual([]);
    expect(relatedPapersBySharedTags(self, manifest, -1)).toEqual([]);
    expect(relatedPapersBySharedTags({ ...self, tags: [] }, manifest)).toEqual([]);
    expect(relatedPapersBySharedTags(self, null)).toEqual([]);
  });

  it('memakai tahun dari judul bila field year kosong', () => {
    const titleYearManifest = [
      { id: 'old', subject: 'kimia', competition: 'OSN-K', title: 'Latihan 2020', tags: ['mekanika'], year: null },
      { id: 'new', subject: 'biologi', competition: 'OSN-K', title: 'Latihan 2022', tags: ['mekanika'], year: null }
    ];

    expect(relatedPapersBySharedTags(self, titleYearManifest).map((entry) => entry.paper.id)).toEqual(['new', 'old']);
  });
});

describe('paperStudy: progressIdSets', () => {
  it('memisahkan paket yang disimpan dan yang selesai dari peta progres', () => {
    const { savedIds, completedIds } = progressIdSets({
      a: { bookmarked: true },
      b: { completed: true },
      c: { bookmarked: true, completed: true },
      d: {},
      e: null
    });

    expect([...savedIds].sort()).toEqual(['a', 'c']);
    expect([...completedIds].sort()).toEqual(['b', 'c']);
  });

  it('aman untuk peta kosong atau tidak valid', () => {
    expect(progressIdSets()).toEqual({ savedIds: new Set(), completedIds: new Set() });
    expect(progressIdSets(null)).toEqual({ savedIds: new Set(), completedIds: new Set() });
  });
});

describe('PaperDetailPage (SSR)', () => {
  it('merender status memuat untuk slug yang dikenal tanpa error konsol', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const html = clean(renderToString(
        React.createElement(
          MemoryRouter,
          { initialEntries: ['/paket-soal/kimia/laju-reaksi-paket-1'] },
          React.createElement(
            Routes,
            null,
            React.createElement(Route, {
              path: '/paket-soal/:subject/:slug',
              element: React.createElement(PaperDetailPage)
            })
          )
        )
      ));

      expect(html).toContain('Memuat paket soal');
      expect(html).toContain('Laju Reaksi Kimia Kelas XI – Paket 1');
      expect(errorSpy).not.toHaveBeenCalled();
    } finally {
      errorSpy.mockRestore();
    }
  });
});

describe('MathRenderer: blok kode dan kode sebaris', () => {
  it('merender fenced code block sebagai <pre class="math-code-block"> dan inline code tanpa memicu KaTeX', () => {
    const html = clean(renderToString(
      React.createElement(MathText, {
        text: 'Perhatikan pseudocode:\n```\nuntuk i = 1 sampai n:\n    a = a div 5\n```\nGunakan operator `mod` dan `send_packet`.'
      })
    ));

    expect(html).toContain('<pre class="math-code-block"><code>');
    expect(html).toContain('untuk i = 1 sampai n:');
    expect(html).not.toContain('```');
    expect(html).toContain('<code class="math-inline-code">mod</code>');
    expect(html).toContain('<code class="math-inline-code">send_packet</code>');
    expect(html).not.toContain('katex-error');
  });
});

describe('progress: toggleBookmark sinkronisasi atomik', () => {
  it('menyinkronkan bookmarks dan papers[id].bookmarked dalam satu kali simpan', () => {
    const store = new Map();
    const origWindow = globalThis.window;
    const origStorage = globalThis.localStorage;
    const mockStorage = {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => { store.set(k, String(v)); },
      removeItem: (k) => { store.delete(k); }
    };
    globalThis.window = { dispatchEvent: () => {} };
    globalThis.localStorage = mockStorage;
    try {
      const saved = toggleBookmark({
        path: '/paket-soal/fisika/demo-paket',
        title: 'Demo Paket',
        type: 'paper',
        meta: 'Fisika · 10 Soal',
        paperId: 'demo-paket'
      });
      expect(saved).toBe(true);
      expect(getStudyState().bookmarks['/paket-soal/fisika/demo-paket']?.paperId).toBe('demo-paket');
      expect(progressIdSets(getStudyState().papers).savedIds.has('demo-paket')).toBe(true);

      const removed = toggleBookmark({ path: '/paket-soal/fisika/demo-paket', title: 'Demo Paket' });
      expect(removed).toBe(false);
      expect(getStudyState().bookmarks['/paket-soal/fisika/demo-paket']).toBeUndefined();
      expect(progressIdSets(getStudyState().papers).savedIds.has('demo-paket')).toBe(false);
    } finally {
      globalThis.window = origWindow;
      globalThis.localStorage = origStorage;
    }
  });
});
