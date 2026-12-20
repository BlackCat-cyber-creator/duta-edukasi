import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  retrieveCatalogContext,
  retrieveFormulaContext,
  retrieveContentContext,
  shouldShowRecommendations,
  buildAiSystemInstruction,
  buildFallbackReply,
  isGreetingOrSmallTalk,
  sanitizeUserContext
} from './_retriever.js';
import { verifyFirebaseIdToken } from './_firebaseAuth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CATALOG_PATH = path.join(__dirname, '_catalog.json');
const CONTENT_INDEX_PATH = path.join(__dirname, '_content-index.json');
let cachedCatalog = null;
let cachedContentIndex = null;

function getCatalog() {
  if (!cachedCatalog) {
    const raw = fs.readFileSync(CATALOG_PATH, 'utf8');
    cachedCatalog = JSON.parse(raw);
  }
  return cachedCatalog;
}

function getContentIndex() {
  if (!cachedContentIndex) {
    try {
      const raw = fs.readFileSync(CONTENT_INDEX_PATH, 'utf8');
      cachedContentIndex = JSON.parse(raw);
    } catch (err) {
      // Indeks materi bersifat pelengkap: tutor tetap jalan dari katalog + rumus.
      console.warn('Content index unavailable:', err?.message || err);
      cachedContentIndex = { chunks: [] };
    }
  }
  return cachedContentIndex;
}

const FILTERABLE_SCHOOL_SUBJECTS = new Set(['matematika', 'ipa', 'fisika', 'kimia', 'biologi']);

/** Samakan label mapel dari halaman ("fisika", "Fisika", "IPA / Fisika") untuk filter chip. */
function subjectKey(value) {
  const s = String(value || '').toLowerCase();
  if (s.includes('matematika') || s.includes('math')) return 'matematika';
  if (s.includes('kimia')) return 'kimia';
  if (s.includes('biologi')) return 'biologi';
  // Cek "ipa" lebih dulu: label katalog TKA "IPA / Fisika" harus tetap dianggap IPA.
  if (s.includes('ipa')) return 'ipa';
  if (s.includes('fisika') || s.includes('fis')) return 'fisika';
  return s;
}

const DEFAULT_MODEL = 'gemini-helium';
const LEGACY_DEFAULT_MODELS = new Set(['gemini-2.5-flash-lite', 'gemini-4-hydrogen']);
const GEMINI_TIMEOUT_MS = 12000;

/** No-op: dipertahankan agar impor lama dari tes tetap aman setelah rantai fallback dihapus. */
export function __resetAiModelState() {}

const RATE_LIMIT_MAX = 25;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
// Rate limit in-memory bersifat per instance Vercel dan reset saat cold start.
// Sengaja tidak memakai Firestore/Redis agar endpoint tetap ringan.
const rateBuckets = new Map();

function checkRateLimit(uid) {
  const now = Date.now();
  const bucket = (rateBuckets.get(uid) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (bucket.length >= RATE_LIMIT_MAX) return false;
  bucket.push(now);
  rateBuckets.set(uid, bucket);
  return true;
}

function buildGenerationConfig(model, includeThinking = true, thinkingLevel = 'low') {
  if (/^gemini-helium/i.test(model)) {
    return {
      temperature: 0.4,
      maxOutputTokens: 2048,
      ...(includeThinking ? { thinkingConfig: { thinkingLevel } } : {})
    };
  }
  if (/^gemini-4/i.test(model)) {
    return {
      temperature: 0.4,
      maxOutputTokens: 2048,
      ...(includeThinking ? { thinkingConfig: { thinkingLevel: 'low' } } : {})
    };
  }
  if (/^gemini-3\.|-latest$/i.test(model)) {
    return {
      temperature: 0.4,
      maxOutputTokens: 1200,
      ...(includeThinking ? { thinkingConfig: { thinkingLevel: 'minimal' } } : {})
    };
  }
  return { temperature: 0.4, maxOutputTokens: 1200 };
}

function extractVisibleReply(payload) {
  const parts = payload?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return '';
  return parts
    .filter((p) => !p?.thought && typeof p?.text === 'string')
    .map((p) => p.text)
    .join('')
    .trim();
}

async function fetchGeminiWithTimeout(url, options, timeoutMs) {
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    return await fetch(url, {
      ...options,
      ...(controller ? { signal: controller.signal } : {})
    });
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Metode tidak diizinkan.' });
    return;
  }

  const authHeader = String(req.headers.authorization || '');
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const verifiedUser = await verifyFirebaseIdToken(token);
  if (!verifiedUser) {
    res.status(401).json({ error: 'Silakan masuk ke akun Duta e-dukasi terlebih dahulu untuk menggunakan Asisten AI.' });
    return;
  }

  if (!checkRateLimit(verifiedUser.uid)) {
    res.status(429).json({ error: 'Batas pertanyaan AI per jam (25 pesan) tercapai. Silakan coba lagi beberapa saat lagi.' });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
  const cleanedMessages = rawMessages
    .slice(-8)
    .map((m) => ({
      role: m?.role === 'assistant' ? 'model' : 'user',
      text: String(m?.text || '').trim().slice(0, 600)
    }))
    .filter((m) => m.text.length > 0);

  while (cleanedMessages.length > 0 && cleanedMessages[0].role !== 'user') {
    cleanedMessages.shift();
  }

  const messages = [];
  for (const m of cleanedMessages) {
    const prev = messages[messages.length - 1];
    if (prev && prev.role === m.role) {
      prev.text = `${prev.text}\n${m.text}`;
    } else {
      messages.push({ role: m.role, text: m.text });
    }
  }

  const latestUserMsg = [...messages].reverse().find((m) => m.role === 'user')?.text || '';
  if (!latestUserMsg) {
    res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
    return;
  }

  const rawUserContext = body?.userContext && typeof body.userContext === 'object' ? body.userContext : {};
  const safeContext = sanitizeUserContext(
    rawUserContext,
    verifiedUser.displayName || String(rawUserContext.displayName || '')
  );
  // completedPaperIds tetap dipertahankan untuk retriever, tetapi tidak masuk instruction.
  safeContext.completedPaperIds = Array.isArray(rawUserContext.completedPaperIds)
    ? rawUserContext.completedPaperIds.slice(0, 200)
    : [];

  const isGreeting = isGreetingOrSmallTalk(latestUserMsg);
  const catalog = getCatalog();
  const matches = isGreeting ? [] : retrieveCatalogContext(latestUserMsg, catalog, safeContext, 12);
  const formulaMatches = isGreeting ? [] : retrieveFormulaContext(latestUserMsg, catalog, 6);
  const contentChunks = isGreeting
    ? []
    : retrieveContentContext(latestUserMsg, getContentIndex(), safeContext, 5);
  const showRecs = shouldShowRecommendations(latestUserMsg, matches);
  const mapRecs = (items) => items.slice(0, 5).map(({ id, type, title, path: p, subject, level, count }) => ({
    id, type, title, path: p, subject, level, count
  }));
  // Saat pelajar sedang di bab/paket mapel sekolah, chip rekomendasi dibatasi ke
  // mapel yang sama agar "Resultan Gaya" tidak memunculkan Ikatan Kimia/AIME.
  const pageKey = subjectKey(safeContext.pageSubject);
  const sameSubjectMatches = FILTERABLE_SCHOOL_SUBJECTS.has(pageKey)
    ? matches.filter((m) => subjectKey(m.subject) === pageKey)
    : matches;
  const chipMatches = sameSubjectMatches.length ? sameSubjectMatches : matches;
  const geminiRecommendations = showRecs ? mapRecs(chipMatches) : [];
  const fallbackRecommendations = (!isGreeting && (showRecs || !formulaMatches.length)) ? mapRecs(chipMatches) : [];

  const geminiKey = process.env.GEMINI_API_KEY;
  if (!geminiKey) {
    res.status(200).json({
      reply: buildFallbackReply(latestUserMsg, matches, safeContext, formulaMatches, contentChunks),
      recommendations: fallbackRecommendations,
      mode: 'catalog-fallback',
      fallbackReason: 'missing-key'
    });
    return;
  }

  const envModel = String(process.env.GEMINI_MODEL || '').trim();
  // Abaikan default lama agar deploy langsung beralih ke gemini-helium tanpa wajib edit env lama;
  // override eksplisit lain (mis. alias `gemini-flash-lite-latest`) tetap dihormati.
  const model = envModel && !LEGACY_DEFAULT_MODELS.has(envModel) ? envModel : DEFAULT_MODEL;

  const isPaperPath = /^\/paket-soal\//.test(safeContext.currentPath);
  const mentionsPart = /\b\d+\s*\([a-f]\)|\b(part|bagian)\s*\(?[a-f]\)?\b/i.test(latestUserMsg);
  const preferredThinking = (isPaperPath || mentionsPart) ? 'low' : 'minimal';

  const systemInstruction = buildAiSystemInstruction({
    catalog,
    matches,
    formulaMatches,
    contentChunks,
    userContext: safeContext,
    userMessage: latestUserMsg,
    displayName: safeContext.displayName
  });

  let lastFailureReason = 'upstream-error';

  for (const includeThinking of [true, false]) {
    try {
      const geminiRes = await fetchGeminiWithTimeout(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': geminiKey
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: messages.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
            generationConfig: buildGenerationConfig(model, includeThinking, preferredThinking)
          })
        },
        GEMINI_TIMEOUT_MS
      );

      if (!geminiRes.ok) {
        const errData = await geminiRes.json().catch(() => null);
        const errMsg = errData?.error?.message || '';
        console.warn('Gemini API error:', model, geminiRes.status, errMsg);
        if (geminiRes.status === 400 && includeThinking) {
          continue;
        }
        if (geminiRes.status === 401 || geminiRes.status === 403) {
          lastFailureReason = 'auth-error';
        } else if (geminiRes.status === 429) {
          lastFailureReason = 'rate-limit';
        } else {
          lastFailureReason = 'upstream-error';
        }
        break;
      }

      const payload = await geminiRes.json();
      const reply = extractVisibleReply(payload);
      if (reply) {
        res.status(200).json({ reply, recommendations: geminiRecommendations, mode: 'gemini', model });
        return;
      }
      break;
    } catch (err) {
      const isTimeout = err?.name === 'AbortError' || err?.name === 'TimeoutError';
      lastFailureReason = isTimeout ? 'timeout' : 'upstream-error';
      console.warn('Gemini API fetch failed:', model, err?.message || err);
      break;
    }
  }

  res.status(200).json({
    reply: buildFallbackReply(latestUserMsg, matches, safeContext, formulaMatches, contentChunks),
    recommendations: fallbackRecommendations,
    mode: 'catalog-fallback',
    fallbackReason: lastFailureReason
  });
}
