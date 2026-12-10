import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { PapersHubPage } from '../src/components/PapersHubPage.jsx';
import { PUBLISHED_PAPER_MANIFEST, filterPapers } from '../src/data/papers/manifest.js';

const clean = (html) => html.replace(/<!--[\s\S]*?-->/g, '');

const renderAt = (path) => clean(renderToString(
  React.createElement(
    MemoryRouter,
    { initialEntries: [path] },
    React.createElement(
      Routes,
      null,
      React.createElement(Route, { path: '/paket-soal', element: React.createElement(PapersHubPage) }),
      React.createElement(Route, { path: '/paket-soal/:subject', element: React.createElement(PapersHubPage) })
    )
  )
));

describe('Papers Hub berbasis taksonomi', () => {
  it('menampilkan baris facet mapel, konteks, bahasa, dan jenjang dengan label "Semua"', () => {
    const html = renderAt('/paket-soal');
    for (const legend of ['Mata pelajaran', 'Konteks', 'Bahasa', 'Jenjang']) {
      expect(html, legend).toContain(legend);
    }
    for (const label of ['Matematika', 'Fisika', 'Kimia', 'Biologi', 'IPA (Sains Sekolah)']) {
      expect(html, label).toContain(label);
    }
    for (const context of ['Sekolah / Kurikulum', 'Olimpiade &amp; Kompetisi', 'Tes Masuk', 'Kurikulum Internasional']) {
      expect(html, context).toContain(context);
    }
    expect((html.match(/>Semua </g) || []).length).toBeGreaterThanOrEqual(3);
    expect(html).toContain('aria-pressed="true"');
  });

  it('?lang=bilingual hanya menampilkan paket dwibahasa dan menghitungnya sekali', () => {
    const bilingualPapers = filterPapers(PUBLISHED_PAPER_MANIFEST, { language: 'bilingual' });
    const html = renderAt('/paket-soal?lang=bilingual');

    expect(bilingualPapers.length).toBeGreaterThan(0);
    expect(html).toContain(`<strong>${bilingualPapers.length}</strong>`);
    expect(html).toContain(bilingualPapers[0].title);
    expect(html).toContain('Dwibahasa (ID / EN)');

    const englishOnly = PUBLISHED_PAPER_MANIFEST.find(
      (paper) => paper.language === 'en' && !bilingualPapers.some((bilingual) => bilingual.id === paper.id)
    );
    expect(englishOnly).toBeTruthy();
    expect(html).not.toContain(englishOnly.title);
  });

  it('?q=... memfilter kartu dan menyediakan chip pencarian yang bisa dihapus', () => {
    const html = renderAt('/paket-soal?q=fluida');

    expect(html).toContain('OSN-P Fisika SMA 2024');
    expect(html).toContain('Pencarian: “fluida”');
    expect(html).toContain('aria-label="Hapus filter Pencarian"');
    expect(html).not.toContain('SASMO 2015 Grade 8');
  });

  it('kombinasi filter tanpa hasil menampilkan empty state dengan saran hapus filter', () => {
    const html = renderAt('/paket-soal?q=zzzznotfound');

    expect(html).toContain('Belum ada paket soal yang cocok');
    expect(html).toContain('Hapus filter Pencarian');
    expect(html).toContain('Hapus semua filter');
    expect(html).toContain('Lihat semua paket soal');
  });

  it('/paket-soal/english tetap memakai hero English dan hanya berisi paket English/Bilingual', () => {
    const englishPapers = filterPapers(PUBLISHED_PAPER_MANIFEST, { language: ['en', 'bilingual'] });
    const html = renderAt('/paket-soal/english');

    expect(html).toContain('International &amp; English Practice Papers');
    expect(html).toContain('lang="en"');
    expect(html).toContain(`<strong>${englishPapers.length}</strong>`);
    expect(html).toContain('Physics Grade 10 – Kinematics II (Projectile Motion) – Paket 1');
    expect(html).not.toContain('Simulasi Olimpiade Sains Kabupaten (OSK) IPA SMP – Paket 1');
  });

  it('path legacy tetap sub-bank terpisah dan tidak menjadi halaman duplikat', () => {
    const school = renderAt('/paket-soal/matematika');
    const olympiad = renderAt('/paket-soal/olimpiade-mat');
    const schoolCount = filterPapers(PUBLISHED_PAPER_MANIFEST, { subject: 'matematika' }).length;
    const olympiadCount = filterPapers(PUBLISHED_PAPER_MANIFEST, { subject: 'olimpiade-mat' }).length;

    expect(schoolCount).toBeGreaterThan(0);
    expect(olympiadCount).toBeGreaterThan(schoolCount);

    expect(school).toContain(`<strong>${schoolCount}</strong>`);
    expect(olympiad).toContain(`<strong>${olympiadCount}</strong>`);
    expect(school).toContain('Sub-bank: Matematika');
    expect(olympiad).toContain('Sub-bank: Olimpiade Matematika');

    expect(school).toContain('Latihan Persamaan Kuadrat');
    expect(school).not.toContain('Bilangan Olimpiade Matematika SD Kelas 4–5 – Basic 1');
    expect(olympiad).toContain('Bilangan Olimpiade Matematika SD Kelas 4–5 – Basic 1');
    expect(olympiad).not.toContain('Latihan Persamaan Kuadrat');
  });

  it('?subjek memilih grup lintas sub-bank', () => {
    const querySubject = renderAt('/paket-soal?subjek=informatika');
    expect(querySubject).toContain('Grup mapel: Informatika');
    expect(querySubject).toContain('Informatika');
  });

  it('/paket-soal/fisika mempertahankan subset Fisika dari path lama', () => {
    const fisikaPapers = filterPapers(PUBLISHED_PAPER_MANIFEST, { subject: 'fisika' });
    const html = renderAt('/paket-soal/fisika');

    expect(fisikaPapers.length).toBeGreaterThan(0);
    expect(html).toContain(`<strong>${fisikaPapers.length}</strong>`);
    expect(html).toContain('Physics Grade 10 – Kinematics II (Projectile Motion) – Paket 1');
    expect(html).not.toContain('SASMO 2015 Grade 8');
  });
});
