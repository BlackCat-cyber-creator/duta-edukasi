import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import TestRenderer, { act } from 'react-test-renderer';
import { ChapterQuiz } from '../src/components/handbook/ChapterQuiz.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const makeQuestions = (prefix) => [
  {
    id: `${prefix}-1`,
    difficulty: 'Dasar',
    question: `Soal pertama ${prefix}`,
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '2' },
      { key: 'C', text: '3' },
      { key: 'D', text: '4' }
    ],
    correctAnswer: 'A',
    hint: 'Petunjuk',
    bestSolution: 'Pembahasan'
  },
  {
    id: `${prefix}-2`,
    difficulty: 'Dasar',
    question: `Soal kedua ${prefix}`,
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '2' },
      { key: 'C', text: '3' },
      { key: 'D', text: '4' }
    ],
    correctAnswer: 'B',
    hint: 'Petunjuk',
    bestSolution: 'Pembahasan'
  }
];

const renderQuiz = (chapterId, prefix) => React.createElement(ChapterQuiz, {
  questions: makeQuestions(prefix),
  chapterTitle: `Bab ${prefix}`,
  chapterId,
  grade: 11,
  onPrintQuest: () => {}
});

const collectText = (node) => {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(collectText).join('');
  return collectText(node.children);
};

const textOf = (renderer) => collectText(renderer.toJSON());

describe('ChapterQuiz reset antar bab/paket', () => {
  let renderer;

  beforeEach(() => {
    renderer = null;
  });

  afterEach(() => {
    if (renderer) {
      act(() => renderer.unmount());
    }
  });

  it('tidak menampilkan hasil evaluasi bab sebelumnya saat pindah ke bab berikutnya', () => {
    act(() => {
      renderer = TestRenderer.create(renderQuiz('bab-a', 'a'));
    });

    // Jawab satu soal di bab A lalu tekan Periksa Jawaban.
    act(() => {
      renderer.root.findByProps({ id: 'btn-option-a-1-B' }).props.onClick();
    });
    act(() => {
      renderer.root.findByProps({ id: 'btn-evaluate-public-quiz' }).props.onClick();
    });
    expect(textOf(renderer)).toContain('Hasil Evaluasi Latihan Mandiri');

    // Pindah ke bab B memakai instance komponen yang sama (tanpa remount).
    act(() => {
      renderer.update(renderQuiz('bab-b', 'b'));
    });

    const textB = textOf(renderer);
    expect(textB).not.toContain('Hasil Evaluasi Latihan Mandiri');
    expect(textB).not.toContain('soal terjawab');
    expect(textB).toContain('Periksa Jawaban (0/2)');

    // Pilihan di bab B masih bisa diklik dan hitungannya hanya dari bab B.
    const optionB = renderer.root.findByProps({ id: 'btn-option-b-1-A' });
    expect(optionB.props.disabled).toBe(false);
    act(() => {
      optionB.props.onClick();
    });

    const submitB = renderer.root.findByProps({ id: 'btn-evaluate-public-quiz' });
    expect(collectText(submitB.children)).toContain('Periksa Jawaban (1/2)');
    act(() => {
      submitB.props.onClick();
    });
    const resultB = textOf(renderer);
    expect(resultB).toContain('Hasil Evaluasi Latihan Mandiri');
    expect(resultB).toContain('1 soal terjawab');
    expect(resultB).toContain('50/100');
  });

  it('pindah paket TKA (chapterId berbeda) juga mengosongkan jawaban dan hasil', () => {
    act(() => {
      renderer = TestRenderer.create(renderQuiz('tka-a', 'tka-a'));
    });
    act(() => {
      renderer.root.findByProps({ id: 'btn-option-tka-a-2-B' }).props.onClick();
    });
    act(() => {
      renderer.root.findByProps({ id: 'btn-evaluate-public-quiz' }).props.onClick();
    });
    expect(textOf(renderer)).toContain('50/100');

    act(() => {
      renderer.update(renderQuiz('tka-b', 'tka-b'));
    });
    const text = textOf(renderer);
    expect(text).not.toContain('Hasil Evaluasi Latihan Mandiri');
    expect(text).toContain('Periksa Jawaban (0/2)');
    expect(renderer.root.findByProps({ id: 'btn-option-tka-b-2-B' }).props.disabled).toBe(false);
  });
});
