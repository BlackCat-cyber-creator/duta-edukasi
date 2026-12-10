import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  retrieveCatalogContext,
  buildFallbackReply,
  isGreetingOrSmallTalk,
  sanitizeUserContext
} from './_retriever.js';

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

// Wajib dari environment. Sengaja tanpa fallback hardcoded agar API key tidak
// ikut tersimpan di source control.
function getFirebaseWebApiKey() {
  return String(process.env.FIREBASE_WEB_API_KEY || '').trim()
    || String(process.env.VITE_FIREBASE_API_KEY || '').trim();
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

async function verifyFirebaseIdToken(idToken, apiKey) {
  if (!idToken || !apiKey) return null;
  try {
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken })
    });
    if (!res.ok) return null;
    const data = await res.json();
    const u = data?.users?.[0];
    return u?.localId ? { uid: u.localId, email: u.email || '', displayName: u.displayName || '' } : null;
  } catch {
    return null;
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

  const firebaseWebApiKey = getFirebaseWebApiKey();
  if (!firebaseWebApiKey) {
    console.error('Konfigurasi /api/ai-chat tidak lengkap: FIREBASE_WEB_API_KEY belum diset.');
    res.status(500).json({
      error: 'Konfigurasi server belum lengkap: set FIREBASE_WEB_API_KEY atau VITE_FIREBASE_API_KEY.'
    });
    return;
  }

  const authHeader = String(req.headers.authorization || '');
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const verifiedUser = await verifyFirebaseIdToken(token, firebaseWebApiKey);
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
  const catalogLines = matches.length
    ? matches.map((m) =>
      `- [${m.title}](${m.path}) | tipe=${m.type} | mapel=${m.subject} | level=${m.level || '-'} | topik=${m.topic || '-'}`
    ).join('\n')
    : '(tidak ada katalog spesifik untuk pesan ini)';

  const systemInstruction = [
    'Kamu adalah Asisten Belajar & Tutor AI Duta e-dukasi (Matematika, IPA, Fisika, Kimia, Biologi, Informatika, Astronomi, Kebumian, Ekonomi Kelas 4–12, TKA, UTBK, serta Olimpiade OSN/AMC/AIME/SASMO/SMO/HKIMO/TIMO/SIMOC/IKMC).',
    `Statistik portal Duta e-dukasi saat ini: ${catalog.stats.totalPapers} Paket Soal terstruktur, ${catalog.stats.totalSchoolChapters} bab kurikulum sekolah, dan ${catalog.stats.totalAmcChapters} modul AMC.`,
    `Konteks pelajar: nama="${safeContext.displayName}", jenjang="${safeContext.targetLevel || 'belum diisi'}", target="${safeContext.targetCompetitions.join(', ') || 'umum'}", halamanSaatIni="${safeContext.currentPath || '/'}".`,
    'Aturan:',
    '1. Jawab ringkas, ramah pelajar, dan akurat dalam Bahasa Indonesia (atau Bahasa Inggris jika pengguna bertanya dalam Bahasa Inggris).',
    '2. Untuk sapaan atau obrolan ringan ("Hi", "Halo", "Terima kasih"), balas ramah dan singkat tanpa memaksa daftar rekomendasi atau tautan.',
    '3. Kamu boleh menjawab pertanyaan umum Matematika, Sains, dan Olimpiade secara langsung (menjelaskan konsep, rumus dengan LaTeX $...$, pembuktian, atau langkah penyelesaian) — pengetahuanmu tidak dibatasi hanya pada isi website.',
    '4. Jika merekomendasikan materi atau paket soal di Duta e-dukasi, HANYA gunakan URL/path yang ada dalam daftar KATALOG RELEVAN di bawah dengan format Markdown [Judul](path). JANGAN mengarang URL atau paket yang tidak ada di daftar.',
    '5. Jika pelajar meminta rencana belajar atau latihan berikutnya, susun urutan 2–4 tautan dari mudah ke menantang.',
    '',
    'KATALOG RELEVAN:',
    catalogLines
  ].join('\n');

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
