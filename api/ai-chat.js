import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  retrieveCatalogContext,
  buildAiSystemInstruction,
  buildFallbackReply,
  isGreetingOrSmallTalk,
  sanitizeUserContext
} from './_retriever.js';
import { verifyFirebaseIdToken } from './_firebaseAuth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CATALOG_PATH = path.join(__dirname, '_catalog.json');
let cachedCatalog = null;
let cachedWorkingModel = null;

function getCatalog() {
  if (!cachedCatalog) {
    const raw = fs.readFileSync(CATALOG_PATH, 'utf8');
    cachedCatalog = JSON.parse(raw);
  }
  return cachedCatalog;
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
  const recommendations = isGreeting
    ? []
    : matches.slice(0, 5).map(({ id, type, title, path: p, subject, level, count }) => ({
      id, type, title, path: p, subject, level, count
    }));

  const geminiKey = process.env.GEMINI_API_KEY;
  if (!geminiKey) {
    res.status(200).json({
      reply: buildFallbackReply(latestUserMsg, matches, safeContext),
      recommendations,
      mode: 'catalog-fallback'
    });
    return;
  }

  const envModel = String(process.env.GEMINI_MODEL || '').trim();
  const preferred = envModel && envModel !== 'gemini-2.5-flash-lite' ? [envModel] : [];
  const candidateModels = [...new Set([
    ...(cachedWorkingModel ? [cachedWorkingModel] : []),
    ...preferred,
    'gemini-3.5-flash-lite',
    'gemini-3.8-flash',
    'gemini-3.1-flash-lite',
    ...(envModel === 'gemini-2.5-flash-lite' ? ['gemini-2.5-flash-lite'] : [])
  ])];
  const systemInstruction = buildAiSystemInstruction({
    catalog,
    matches,
    userContext: safeContext,
    displayName: safeContext.displayName
  });

  for (const model of candidateModels) {
    try {
      const geminiRes = await fetch(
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
            generationConfig: { temperature: 0.4, maxOutputTokens: 650 }
          })
        }
      );

      if (!geminiRes.ok) {
        const errData = await geminiRes.json().catch(() => null);
        const errMsg = errData?.error?.message || '';
        console.warn('Gemini API error:', model, geminiRes.status, errMsg);
        if (cachedWorkingModel === model) cachedWorkingModel = null;
        if (geminiRes.status === 401 || geminiRes.status === 403) break;
        continue;
      }

      const payload = await geminiRes.json();
      const reply = payload?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
      if (reply) {
        cachedWorkingModel = model;
        res.status(200).json({ reply, recommendations, mode: 'gemini', model });
        return;
      }
    } catch (err) {
      console.warn('Gemini API fetch failed:', model, err?.message || err);
    }
  }

  res.status(200).json({
    reply: buildFallbackReply(latestUserMsg, matches, safeContext),
    recommendations,
    mode: 'catalog-fallback'
  });
}
