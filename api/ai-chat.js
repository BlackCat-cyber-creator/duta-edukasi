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
let cachedWorkingModel = null;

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

const PRIMARY_MODEL = 'gemini-4-hydrogen';
const LITE_MODEL = 'gemini-3.5-flash-lite';
const FALLBACK_MODELS = [LITE_MODEL, 'gemini-3.1-flash-lite'];

/**
 * Cooldown per model: setelah model gagal, model itu dilewati sementara agar
 * request berikutnya tidak membayar timeout yang sama, TAPI model utama tetap
 * dicoba lagi setelah cooldown (tidak "terpaku" ke fallback selamanya).
 */
const modelCooldownUntil = new Map();

function cooldownMsForStatus(status) {
  if (status === 404 || status === 401 || status === 403) return 30 * 60 * 1000;
  if (status === 429) return 2 * 60 * 1000;
  // 503 "high demand" biasanya pulih dalam hitungan menit; beri jeda lebih panjang
  // agar request berikutnya tidak ikut menunggu timeout model yang sedang penuh.
  if (status >= 500) return 2 * 60 * 1000;
  return 5 * 60 * 1000;
}

/** Hanya untuk tes: bersihkan state model antar-skenario. */
export function __resetAiModelState() {
  modelCooldownUntil.clear();
  cachedWorkingModel = null;
}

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

const TOTAL_GEMINI_BUDGET_MS = 17000;

function buildGenerationConfig(model, includeThinking = true) {
  if (/^gemini-4/i.test(model)) {
    return {
      temperature: 0.4,
      maxOutputTokens: 2048,
      ...(includeThinking ? { thinkingConfig: { thinkingLevel: 'low' } } : {})
    };
  }
  if (/^gemini-3\./i.test(model)) {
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
  // `GEMINI_MODEL` adalah override manual. Jika isinya sama dengan model utama
  // bawaan, anggap tidak diisi agar routing dua tingkat tetap berjalan.
  const envOverridesDefault = envModel && envModel !== PRIMARY_MODEL && envModel !== 'gemini-2.5-flash-lite';
  const preferred = envOverridesDefault ? [envModel] : [];

  // Routing dua tingkat: pertanyaan bagian soal butuh penalaran model utama;
  // pertanyaan konsep/rekomendasi cukup Lite (lebih cepat & tidak ikut antre 503).
  const isPaperPath = /^\/paket-soal\//.test(safeContext.currentPath);
  const mentionsPart = /\b\d+\s*\([a-f]\)|\b(part|bagian)\s*\(?[a-f]\)?\b/i.test(latestUserMsg);
  const prefersPrimary = isPaperPath || mentionsPart;
  const tierChain = prefersPrimary ? [PRIMARY_MODEL, LITE_MODEL] : [LITE_MODEL, PRIMARY_MODEL];

  const primaryChain = [...new Set([...preferred, ...tierChain])];
  const secondaryChain = [...new Set([
    ...(cachedWorkingModel ? [cachedWorkingModel] : []),
    ...FALLBACK_MODELS
  ])];
  const now = Date.now();
  const fullChain = [...new Set([...primaryChain, ...secondaryChain])];
  let candidateModels = fullChain.filter((model) => !(modelCooldownUntil.get(model) > now));
  if (!candidateModels.length) candidateModels = fullChain;
  const systemInstruction = buildAiSystemInstruction({
    catalog,
    matches,
    formulaMatches,
    contentChunks,
    userContext: safeContext,
    userMessage: latestUserMsg,
    displayName: safeContext.displayName
  });

  const deadline = Date.now() + TOTAL_GEMINI_BUDGET_MS;
  let lastFailureReason = 'upstream-error';
  let abortAll = false;

  for (const model of candidateModels) {
    if (abortAll) break;
    const remainingMs = deadline - Date.now();
    if (remainingMs < 1200) break;

    const perModelCap = model.startsWith('gemini-4') ? 9000 : 5500;
    const timeoutMs = Math.min(perModelCap, remainingMs);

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
              generationConfig: buildGenerationConfig(model, includeThinking)
            })
          },
          timeoutMs
        );

        if (!geminiRes.ok) {
          const errData = await geminiRes.json().catch(() => null);
          const errMsg = errData?.error?.message || '';
          console.warn('Gemini API error:', model, geminiRes.status, errMsg);
          if (cachedWorkingModel === model) cachedWorkingModel = null;
          if (geminiRes.status === 400 && includeThinking) {
            continue;
          }
          const cooldownMs = cooldownMsForStatus(geminiRes.status);
          modelCooldownUntil.set(model, Date.now() + cooldownMs);
          console.warn('Gemini model cooldown:', model, geminiRes.status, `${Math.round(cooldownMs / 1000)}s`);
          if (geminiRes.status === 401 || geminiRes.status === 403) {
            lastFailureReason = 'auth-error';
            abortAll = true;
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
          modelCooldownUntil.delete(model);
          cachedWorkingModel = model;
          res.status(200).json({ reply, recommendations: geminiRecommendations, mode: 'gemini', model });
          return;
        }
        break;
      } catch (err) {
        const isTimeout = err?.name === 'AbortError' || err?.name === 'TimeoutError';
        lastFailureReason = isTimeout ? 'timeout' : 'upstream-error';
        modelCooldownUntil.set(model, Date.now() + 60 * 1000);
        console.warn('Gemini API fetch failed:', model, err?.message || err);
        break;
      }
    }
  }

  res.status(200).json({
    reply: buildFallbackReply(latestUserMsg, matches, safeContext, formulaMatches, contentChunks),
    recommendations: fallbackRecommendations,
    mode: 'catalog-fallback',
    fallbackReason: lastFailureReason
  });
}
