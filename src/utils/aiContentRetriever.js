/**
 * Retriever BM25 untuk indeks chunk materi (`api/_content-index.json`).
 *
 * Berbeda dari `retrieveCatalogContext` yang hanya mencari *judul* bab/paket,
 * retriever ini mencari *isi* materi: pengantar, subbab, rumus, contoh soal,
 * kesalahan umum, tips, serta batang soal latihan/paket. Dipakai server
 * (`/api/ai-chat`) agar tutor menjawab dari materi Duta e-dukasi sendiri,
 * bukan dari pengetahuan umum model.
 *
 * Prinsip:
 * - Indeks dibangun sekali per objek indeks (WeakMap), bukan per request.
 * - Skor BM25 (k1=1.2, b=0.75) + ekspansi prefix untuk kata berimbuhan/typo ringan.
 * - Rerank: bonus frasa, judul/heading, jenjang, halaman aktif, dan cakupan token.
 * - Diversitas: maksimal 2 chunk per path agar satu bab tidak mendominasi.
 */
import {
  normalizeText,
  canonicalToken,
  tokenizeQuery,
  isGreetingOrSmallTalk
} from './aiRetriever.js';

const K1 = 1.2;
const B = 0.75;
const PREFIX_WEIGHT = 0.55;
const MAX_PER_PATH = 2;
const MAX_PREFIX_TERMS = 40;
const MAX_RERANK_CANDIDATES = 80;

const INDEX_CACHE = new WeakMap();

function buildBm25(index) {
  const chunks = index.chunks;
  const postings = new Map();
  const normalized = new Array(chunks.length);
  const lengths = new Float32Array(chunks.length);
  let totalLength = 0;

  for (let i = 0; i < chunks.length; i += 1) {
    const chunk = chunks[i];
    const combined = normalizeText(
      [chunk.title, chunk.heading, chunk.subject, chunk.topic, chunk.text]
        .filter(Boolean)
        .join(' ')
    );
    normalized[i] = combined;

    const words = combined.split(' ').filter(Boolean);
    lengths[i] = words.length;
    totalLength += words.length;

    const termFreq = new Map();
    for (const word of words) {
      const token = canonicalToken(word);
      if (!token || token.length < 2) continue;
      termFreq.set(token, (termFreq.get(token) || 0) + 1);
    }

    for (const [term, tf] of termFreq) {
      let entry = postings.get(term);
      if (!entry) {
        entry = { docs: [], tfs: [] };
        postings.set(term, entry);
      }
      entry.docs.push(i);
      entry.tfs.push(tf);
    }
  }

  const df = new Map();
  for (const [term, entry] of postings) df.set(term, entry.docs.length);

  return {
    chunks,
    postings,
    df,
    lengths,
    normalized,
    vocabulary: [...postings.keys()],
    size: chunks.length,
    avgdl: chunks.length ? totalLength / chunks.length : 1
  };
}

function getBm25(index) {
  if (!index || !Array.isArray(index.chunks) || index.chunks.length === 0) return null;
  let bm25 = INDEX_CACHE.get(index);
  if (!bm25) {
    bm25 = buildBm25(index);
    INDEX_CACHE.set(index, bm25);
  }
  return bm25;
}

function idfFor(bm25, term) {
  const docFreq = bm25.df.get(term) || 0;
  return Math.log(1 + (bm25.size - docFreq + 0.5) / (docFreq + 0.5));
}

/**
 * Token kueri + istilah yang berawalan sama (mis. "fotosintesis" -> "fotosintesisnya").
 * Istilah prefix diberi bobot lebih rendah dan diambil dari yang paling spesifik (df kecil).
 */
function expandTerm(bm25, token) {
  const terms = [];
  if (bm25.postings.has(token)) terms.push({ term: token, weight: 1 });

  if (token.length >= 4) {
    const prefixMatches = [];
    for (const term of bm25.vocabulary) {
      if (term === token || term.length <= token.length) continue;
      if (!term.startsWith(token)) continue;
      prefixMatches.push(term);
      if (prefixMatches.length >= MAX_PREFIX_TERMS * 4) break;
    }
    prefixMatches
      .sort((a, b) => (bm25.df.get(a) || 0) - (bm25.df.get(b) || 0))
      .slice(0, MAX_PREFIX_TERMS)
      .forEach((term) => terms.push({ term, weight: PREFIX_WEIGHT }));
  }

  return terms;
}

function buildContext(query, userContext) {
  const ctx = userContext && typeof userContext === 'object' ? userContext : {};
  return {
    targetLevel: normalizeText(ctx.targetLevel),
    currentPath: typeof ctx.currentPath === 'string' ? ctx.currentPath.trim() : '',
    wantsMaterial: /\b(materi|bab|belajar|konsep|rumus|jelaskan|kenapa|mengapa|bagaimana|cara)\b/i.test(query),
    wantsPapers: /\b(paket|soal|latihan|olimpiade|osn|amc|utbk|snbt|try\s*out)\b/i.test(query)
  };
}

function countBits(value) {
  let n = value;
  let count = 0;
  while (n) {
    n &= n - 1;
    count += 1;
  }
  return count;
}

/**
 * Ambil chunk materi paling relevan untuk satu pertanyaan.
 *
 * @param {string} query Pertanyaan terakhir pelajar.
 * @param {{chunks: Array}} index Isi `api/_content-index.json`.
 * @param {object} userContext Konteks profil/halaman (opsional).
 * @param {number} limit Jumlah chunk maksimum (1-8).
 * @returns {Array<{id:string,path:string,kind:string,title:string,heading:string,subject:string,level:string,topic:string,text:string,anchor?:string}>}
 */
export function retrieveContentContext(query, index, userContext = {}, limit = 5, options = {}) {
  if (!index || !Array.isArray(index.chunks) || index.chunks.length === 0) return [];
  if (isGreetingOrSmallTalk(query)) return [];

  const tokens = tokenizeQuery(query);
  if (tokens.length === 0) return [];

  const bm25 = getBm25(index);
  if (!bm25) return [];

  const filterFn = typeof options?.filter === 'function' ? options.filter : null;
  const maxCap = Math.max(8, Number(options?.maxResultsCap) || 8);
  const maxResults = Math.max(1, Math.min(maxCap, Number(limit) || 5));
  const context = buildContext(query, userContext);
  const phrase = tokens.join(' ');

  const scores = new Map();
  const coverage = new Map();

  for (let t = 0; t < tokens.length; t += 1) {
    const token = tokens[t];
    for (const { term, weight } of expandTerm(bm25, token)) {
      const posting = bm25.postings.get(term);
      if (!posting) continue;
      const idf = idfFor(bm25, term);
      const docLengths = bm25.lengths;
      const avgdl = bm25.avgdl || 1;

      for (let i = 0; i < posting.docs.length; i += 1) {
        const docId = posting.docs[i];
        const tf = posting.tfs[i];
        const norm = tf + K1 * (1 - B + (B * docLengths[docId]) / avgdl);
        const add = (idf * (tf * (K1 + 1))) / norm * weight;
        scores.set(docId, (scores.get(docId) || 0) + add);
        if (weight === 1) coverage.set(docId, (coverage.get(docId) || 0) | (1 << t));
      }
    }
  }

  if (scores.size === 0) return [];

  const ranked = [...scores.entries()]
    .filter(([docId]) => !filterFn || filterFn(bm25.chunks[docId]))
    .sort((a, b) => b[1] - a[1])
    .slice(0, MAX_RERANK_CANDIDATES);

  const reranked = ranked.map(([docId, base]) => {
    const chunk = bm25.chunks[docId];
    let score = base;

    const matched = countBits(coverage.get(docId) || 0);
    if (matched > 1) score *= 1 + 0.3 * (matched - 1);

    if (tokens.length >= 2) {
      const heading = normalizeText(chunk.heading);
      const title = normalizeText(chunk.title);
      if (heading && ` ${heading} `.includes(` ${phrase} `)) score += 2.5;
      else if (title && ` ${title} `.includes(` ${phrase} `)) score += 1.5;
      if (bm25.normalized[docId].includes(phrase)) score += 1.5;
    }

    if (context.currentPath && chunk.path === context.currentPath) score += 6;
    if (context.targetLevel && normalizeText(chunk.level) === context.targetLevel) score += 1.5;
    if (context.wantsMaterial && chunk.kind === 'chapter') score += 1;
    if (context.wantsPapers && chunk.kind === 'paper') score += 1;

    return { chunk, score };
  });

  reranked.sort((a, b) => b.score - a.score || String(a.chunk.id).localeCompare(String(b.chunk.id)));

  const picked = [];
  const perPath = new Map();
  for (const { chunk, score } of reranked) {
    if (picked.length >= maxResults) break;
    if (score <= 0) break;
    const count = perPath.get(chunk.path) || 0;
    if (count >= MAX_PER_PATH) continue;
    perPath.set(chunk.path, count + 1);
    picked.push(chunk);
  }

  return picked;
}
