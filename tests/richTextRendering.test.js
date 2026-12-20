import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import fs from 'node:fs';
import path from 'node:path';
import { parseInlineTokens } from '../src/utils/inlineRichText.js';
import { MathText } from '../src/components/MathRenderer.jsx';
import { FormattedAiMessage } from '../src/components/AiAssistantWidget.jsx';

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const clean = (s) => s.replace(/<!--[\s\S]*?-->/g, '');

describe('parseInlineTokens & MathText (pembahasan / soal)', () => {
  it('merender italic yang membungkus rumus LaTeX inline tanpa bintang mentah', () => {
    const html = clean(renderToString(
      React.createElement(MathText, { text: '*(Catatan: Jika $a = 1$, maka $x = 2$.)*' })
    ));
    expect(html).toContain('<em>');
    expect(html).toContain('Catatan: Jika');
    expect(html).toContain('katex');
    expect(html).not.toContain('*(');
    expect(html).not.toContain(')*');
  });

  it('merender bold yang membungkus rumus LaTeX inline', () => {
    const html = clean(renderToString(
      React.createElement(MathText, { text: '**Langkah 1: hitung $x^2 + 1$**' })
    ));
    expect(html).toContain('<strong');
    expect(html).toContain('Langkah 1: hitung');
    expect(html).toContain('katex');
    expect(html).not.toContain('**');
  });

  it('merender triple-star ***...*** sebagai bold + italic', () => {
    const html = clean(renderToString(
      React.createElement(MathText, { text: 'Contoh: ***Zea mays***' })
    ));
    expect(html).toMatch(/<strong[^>]*><em>Zea mays<\/em><\/strong>/);
    expect(html).not.toContain('***');
  });

  it('merender nested bold + italic tanpa karakter * mentah', () => {
    const html = clean(renderToString(
      React.createElement(MathText, { text: '**pendapatan total (*Total Revenue*) dan (*Marginal Revenue*)**' })
    ));
    expect(html).toContain('<strong');
    expect(html).toContain('<em>Total Revenue</em>');
    expect(html).toContain('<em>Marginal Revenue</em>');
    expect(html).not.toContain('*');

    const nestedEnd = clean(renderToString(
      React.createElement(MathText, { text: '**teks *miring***' })
    ));
    expect(nestedEnd).toContain('<em>miring</em>');
    expect(nestedEnd).not.toContain('*');
  });

  it('melindungi tanda bintang di dalam $...$ serta perkalian 2 * 3 * 4 dan r1*r2', () => {
    const starMath = clean(renderToString(
      React.createElement(MathText, { text: '$t^* = 32$ dan $Q^* = 24$' })
    ));
    expect(starMath.match(/class="katex"/g)).toHaveLength(2);
    expect(starMath).not.toContain('<em>');

    const mult = clean(renderToString(
      React.createElement(MathText, { text: 'Hitung 2 * 3 * 4 serta r1*r2 + r2*r3' })
    ));
    expect(mult).toContain('2 * 3 * 4');
    expect(mult).toContain('r1*r2 + r2*r3');
    expect(mult).not.toContain('<em>');
  });

  it('merender _italic_ dengan batas kata tanpa merusak snake_case atau kode dalam bold', () => {
    const html = clean(renderToString(
      React.createElement(MathText, { text: '_Catatan: mode katalog._ Gunakan **fungsi `send_packet`**.' })
    ));
    expect(html).toContain('<em>Catatan: mode katalog.</em>');
    expect(html).toContain('<code class="math-inline-code">send_packet</code>');
    expect(html).toContain('<strong');
    expect(html).not.toContain('_Catatan');

    const plainSnake = parseInlineTokens('panggil send_packet dan foo_bar');
    expect(plainSnake.some((t) => t.type === 'italic')).toBe(false);
  });
});

describe('FormattedAiMessage (chat Asisten Belajar AI)', () => {
  it('merender tautan internal yang bisa diklik di dalam teks miring *(Sumber: [...](...))*', () => {
    const html = clean(renderToString(
      React.createElement(
        MemoryRouter,
        null,
        React.createElement(FormattedAiMessage, {
          text: '*(Sumber: [Bab 3: Usaha](/ipa/kelas-8/bab3) dan [Bab 4: Energi](/fisika/kelas-10/bab4))*'
        })
      )
    ));
    expect(html).toContain('<em>');
    expect(html).toContain('href="/ipa/kelas-8/bab3"');
    expect(html).toContain('href="/fisika/kelas-10/bab4"');
    expect(html).toContain('class="ai-inline-link"');
    expect(html).not.toContain('](');
    expect(html).not.toContain('*(');
  });

  it('merender nested bold+italic dan blok display math multi-baris', () => {
    const html = clean(renderToString(
      React.createElement(
        MemoryRouter,
        null,
        React.createElement(FormattedAiMessage, {
          text: 'Bentuk **pendapatan total (*Total Revenue*)** adalah:\n$$\nE_k = \\frac{1}{2}mv^2\n$$\nSelesai.'
        })
      )
    ));
    expect(html).toContain('<em>Total Revenue</em>');
    expect(html).not.toContain('*');
    expect(html).toContain('katex-display');
    expect(html).toContain('Selesai.');
  });
});

const hasDist = fs.existsSync(path.join(DIST, 'sitemap.xml'));

describe.skipIf(!hasDist)('Post-build prerender inline Markdown+LaTeX', () => {
  it('merender italic dengan rumus pada paket barisan-deret-geometri tanpa *( mentah', () => {
    const html = fs.readFileSync(
      path.join(DIST, 'paket-soal/matematika/barisan-deret-geometri.html'),
      'utf8'
    );
    expect(html).toContain('<em>(Catatan: Jika');
    expect(html).not.toContain('*(Catatan: Jika');
  });

  it('merender ***Zea mays*** menjadi <strong><em>Zea mays</em></strong> pada bab IPA 7', () => {
    const html = fs.readFileSync(
      path.join(DIST, 'ipa/kelas-7/bab5-klasifikasi-makhluk-hidup.html'),
      'utf8'
    );
    expect(html).toContain('<strong><em>Zea mays</em></strong>');
    expect(html).not.toContain('***Zea mays***');
  });
});
