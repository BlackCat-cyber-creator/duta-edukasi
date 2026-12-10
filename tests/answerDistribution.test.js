import { describe, it, expect } from 'vitest';
import { grade4Data } from '../src/data/matematika/grade4';
import { grade5Data } from '../src/data/matematika/grade5';
import { grade6Data } from '../src/data/matematika/grade6';
import { grade7Data } from '../src/data/matematika/grade7';
import { grade8Data } from '../src/data/matematika/grade8';
import { grade9Data } from '../src/data/matematika/grade9';
import { grade10Data } from '../src/data/matematika/grade10';
import { grade11Data } from '../src/data/matematika/grade11';
import { grade12Data } from '../src/data/matematika/grade12';

describe('Answer Distribution and Mathematical Integrity Tests', () => {
  const allGradeData = [
    grade4Data,
    grade5Data,
    grade6Data,
    grade7Data,
    grade8Data,
    grade9Data,
    grade10Data,
    grade11Data,
    grade12Data
  ];

  // Semua angka diturunkan dari data yang diimpor; tidak ada total yang
  // di-hardcode agar ekspansi konten tidak mematahkan tes ini.
  const chapterRows = allGradeData.flatMap((gradeData) =>
    (gradeData.chapters || []).map((chapter) => ({ gradeData, chapter }))
  );
  const questionRows = chapterRows.flatMap(({ gradeData, chapter }) =>
    (chapter.questions || []).map((question) => ({ gradeData, chapter, question }))
  );
  const totalQuestions = questionRows.length;

  it('derives chapter and question totals from the imported grade data', () => {
    const chaptersFromGrades = allGradeData.reduce(
      (sum, gradeData) => sum + (gradeData.chapters || []).length,
      0
    );
    const questionsFromChapters = chapterRows.reduce(
      (sum, { chapter }) => sum + (chapter.questions || []).length,
      0
    );

    expect(chapterRows).toHaveLength(chaptersFromGrades);
    expect(totalQuestions).toBe(questionsFromChapters);
    expect(chapterRows.length).toBeGreaterThan(0);
    expect(totalQuestions).toBeGreaterThan(0);

    // Setiap bab menyumbang soal tepat satu kali dan tidak ada bab kosong.
    for (const { gradeData, chapter } of chapterRows) {
      expect(Array.isArray(chapter.questions), `Grade ${gradeData.grade} ${chapter.id}`).toBe(true);
      expect(chapter.questions.length, `Grade ${gradeData.grade} ${chapter.id}`).toBeGreaterThan(0);
    }
  });

  it('gives every question four ABCD options and an existing correct answer', () => {
    for (const { gradeData, chapter, question } of questionRows) {
      const where = `Grade ${gradeData.grade} ${chapter.id} ${question.id}`;

      expect(Array.isArray(question.options), `${where} options`).toBe(true);
      expect(question.options.map((option) => option.key), `${where} option keys`).toEqual([
        'A',
        'B',
        'C',
        'D'
      ]);

      for (const option of question.options) {
        expect(
          typeof option.text === 'string' && option.text.trim().length > 0,
          `${where} option ${option.key} text`
        ).toBe(true);
      }

      const correctOption = question.options.find((option) => option.key === question.correctAnswer);
      expect(correctOption, `${where} missing correct option`).toBeDefined();
      expect(correctOption.text.trim().length, `${where} correct option text`).toBeGreaterThan(0);

      // Bila pembahasan menyebut "Opsi X", hurufnya harus sama dengan kunci.
      const solution = question.bestSolution || '';
      const match = solution.match(/Opsi\s+([A-D])/i);
      if (match) {
        expect(match[1].toUpperCase(), `${where} bestSolution mismatch`).toBe(question.correctAnswer);
      }
    }
  });

  it('keeps each chapter answer distribution within ±1 of 25% and avoids three identical keys in a row', () => {
    for (const { gradeData, chapter } of chapterRows) {
      const where = `Grade ${gradeData.grade} ${chapter.id}`;
      const keys = chapter.questions.map((question) => question.correctAnswer);
      const counts = { A: 0, B: 0, C: 0, D: 0 };
      for (const key of keys) counts[key] = (counts[key] || 0) + 1;

      const expectedPerLetter = keys.length / 4;
      for (const letter of ['A', 'B', 'C', 'D']) {
        expect(
          Math.abs(counts[letter] - expectedPerLetter),
          `${where} count of ${letter}`
        ).toBeLessThanOrEqual(1);
      }

      for (let index = 2; index < keys.length; index += 1) {
        const threeInRow =
          keys[index] === keys[index - 1] && keys[index] === keys[index - 2];
        expect(threeInRow, `${where} run of 3 identical keys at Q#${index + 1}`).toBe(false);
      }
    }
  });

  it('keeps the overall answer distribution within ±3 percentage points of 25% per letter', () => {
    const counts = { A: 0, B: 0, C: 0, D: 0 };
    for (const { question } of questionRows) {
      counts[question.correctAnswer] = (counts[question.correctAnswer] || 0) + 1;
    }

    expect(counts.A + counts.B + counts.C + counts.D).toBe(totalQuestions);
    for (const letter of ['A', 'B', 'C', 'D']) {
      const percentage = (counts[letter] / totalQuestions) * 100;
      expect(Math.abs(percentage - 25), `${letter} share is ${percentage.toFixed(2)}%`).toBeLessThanOrEqual(3);
    }
  });
});
