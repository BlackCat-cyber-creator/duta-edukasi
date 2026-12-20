import React from 'react';
import { Link } from 'react-router-dom';
import { AI_GUIDE_META } from '../utils/seoMeta';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  AI_GUIDE_CITATION,
  AI_GUIDE_ENDPOINTS,
  AI_GUIDE_EXAMPLES,
  AI_GUIDE_LAYERS,
  AI_GUIDE_LICENSE,
  AI_GUIDE_LICENSE_URL,
  AI_GUIDE_REST,
  AI_GUIDE_RULES,
  AI_GUIDE_TOOLS
} from '../data/aiGuide';

export function AiGuidePage() {
  useDocumentMeta(AI_GUIDE_META);

  return (
    <div className="handbook-container seo-page ai-guide-page">
      <nav className="seo-breadcrumb" aria-label="Navigasi">
        <Link to="/">Beranda</Link> › <span>Untuk AI &amp; Developer</span>
      </nav>

      <section className="info-hero">
        <h1>Untuk AI &amp; Developer</h1>
        <p style={{ margin: 0 }}>
          Panduan resmi memakai konten publik <strong>Duta e-dukasi</strong> di dalam AI: lewat MCP, REST/OpenAPI,
          korpus <code>llms.txt</code>, dan penjelajahan web biasa. Semua konten berlisensi{' '}
          <a href={AI_GUIDE_LICENSE_URL} target="_blank" rel="noopener noreferrer">{AI_GUIDE_LICENSE}</a>, dan
          endpoint publik bersifat <strong>student-safe</strong>.
        </p>
        <div className="ai-guide-links">
          <a className="hub-grade-chip" href={`${AI_GUIDE_ENDPOINTS[0].href}`}>MCP /mcp</a>
          <a className="hub-grade-chip" href={`${AI_GUIDE_ENDPOINTS[1].href}`}>OpenAPI</a>
          <a className="hub-grade-chip" href={`${AI_GUIDE_ENDPOINTS[3].href}`}>llms.txt</a>
          <a className="hub-grade-chip" href="#tools">Tools MCP</a>
          <a className="hub-grade-chip" href="#aturan">Aturan kutipan</a>
        </div>
      </section>

      <section id="tiga-pintu" aria-labelledby="tiga-pintu-heading">
        <h2 id="tiga-pintu-heading">robots.txt, llms.txt, dan /untuk-ai: apa bedanya?</h2>
        <p>
          Ketiganya saling melengkapi, bukan pengganti. <code>robots.txt</code> mengatur izin crawl,{' '}
          <code>llms.txt</code> menjadi indeks/korpus untuk LLM, sedangkan <code>/untuk-ai</code> adalah halaman
          panduan publik yang dibaca manusia maupun agen.
        </p>
        <div className="info-grid">
          {AI_GUIDE_LAYERS.map((layer) => (
            <article key={layer.name} className="info-card">
              <h3 style={{ marginBottom: '0.25rem' }}>
                <a href={layer.href}><code>{layer.name}</code></a>
              </h3>
              <span className="ai-guide-role">{layer.role}</span>
              <p style={{ fontSize: '0.88rem', margin: '0.65rem 0 0.45rem' }}>{layer.detail}</p>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
                Untuk: {layer.audience} · Format: {layer.format}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="endpoint" aria-labelledby="endpoint-heading">
        <h2 id="endpoint-heading">Endpoint resmi</h2>
        <p>
          Untuk integrasi langsung, gunakan MCP (tool calling) atau REST API di bawah OpenAPI. Keduanya membaca
          data yang sama dan tidak memerlukan login untuk konten publik.
        </p>
        <div className="ai-guide-table-wrap">
          <table className="ai-guide-table">
            <thead>
              <tr>
                <th>Endpoint</th>
                <th>Metode</th>
                <th>Fungsi</th>
              </tr>
            </thead>
            <tbody>
              {AI_GUIDE_ENDPOINTS.map((endpoint) => (
                <tr key={endpoint.id}>
                  <td>
                    <a href={endpoint.href}><code>{endpoint.display}</code></a>
                    <div style={{ fontWeight: 700, marginTop: '0.2rem' }}>{endpoint.label}</div>
                  </td>
                  <td><span className="ai-guide-endpoint-method">{endpoint.method}</span></td>
                  <td>{endpoint.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="tools" aria-labelledby="tools-heading">
        <h2 id="tools-heading">Tools MCP</h2>
        <p>
          Enam tools read-only di <code>/mcp</code>. Semua hasil menyertakan <code>citation</code>, URL kanonik, dan
          lisensi; tidak ada kunci jawaban, pilihan jawaban, rubrik, atau rute privat.
        </p>
        <div className="ai-guide-table-wrap">
          <table className="ai-guide-table">
            <thead>
              <tr>
                <th>Tool</th>
                <th>Argumen</th>
                <th>Fungsi</th>
              </tr>
            </thead>
            <tbody>
              {AI_GUIDE_TOOLS.map((tool) => (
                <tr key={tool.name}>
                  <td>
                    <code>{tool.name}</code>
                    <div style={{ fontWeight: 700, marginTop: '0.2rem' }}>{tool.title}</div>
                  </td>
                  <td><code>{tool.args}</code></td>
                  <td>{tool.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="rest" aria-labelledby="rest-heading">
        <h2 id="rest-heading">REST API</h2>
        <p>
          Kontrak lengkap tersedia di <a href={`${AI_GUIDE_ENDPOINTS[1].href}`}><code>/openapi.json</code></a>{' '}
          (OpenAPI 3.1.0). Semua endpoint memakai <code>GET</code>, mendukung CORS, dan mengembalikan JSON.
        </p>
        <div className="ai-guide-table-wrap">
          <table className="ai-guide-table">
            <thead>
              <tr>
                <th>Endpoint</th>
                <th>Parameter</th>
                <th>Fungsi</th>
              </tr>
            </thead>
            <tbody>
              {AI_GUIDE_REST.map((endpoint) => (
                <tr key={endpoint.path}>
                  <td>
                    <span className="ai-guide-endpoint-method">{endpoint.method}</span>
                    <a href={endpoint.href}><code>{endpoint.path}</code></a>
                  </td>
                  <td><code>{endpoint.params}</code></td>
                  <td>{endpoint.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="aturan" aria-labelledby="aturan-heading">
        <h2 id="aturan-heading">Aturan kutipan &amp; keamanan</h2>
        <p>
          Format sitasi standar: <code>{AI_GUIDE_CITATION}</code> beserta URL halaman sumber. Contoh:{' '}
          <code>Duta e-dukasi — Bab 2: Pecahan (https://dutaedukasi.vercel.app/matematika/kelas-4/bab2-pecahan)</code>.
        </p>
        <ul className="ai-guide-list">
          {AI_GUIDE_RULES.map((rule) => <li key={rule}>{rule}</li>)}
        </ul>
      </section>

      <section id="contoh" aria-labelledby="contoh-heading">
        <h2 id="contoh-heading">Contoh penggunaan</h2>
        {AI_GUIDE_EXAMPLES.map((example) => (
          <div key={example.label}>
            <h3>{example.label}</h3>
            <pre className="ai-guide-code"><code>{example.code}</code></pre>
          </div>
        ))}
      </section>

      <section aria-labelledby="agen-heading">
        <h2 id="agen-heading">Untuk computer-use agent</h2>
        <p>
          Agen yang menjelajahi web secara visual—seperti agen browser atau mode computer-use—tidak memerlukan konektor
          khusus. Semua halaman materi publik dapat dibuka tanpa login, memiliki URL stabil, dan dapat ditelusuri dari{' '}
          <Link to="/">beranda</Link>, <Link to="/daftar-isi">daftar isi</Link>, atau{' '}
          <Link to="/paket-soal">paket soal</Link>. Jangan membuka atau meminta akses ke rute privat seperti{' '}
          <code>/kelas</code>, <code>/akun</code>, atau <code>/solution</code>.
        </p>
      </section>
    </div>
  );
}

export default AiGuidePage;
