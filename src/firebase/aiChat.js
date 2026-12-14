import {
  retrieveCatalogContext,
  retrieveFormulaContext,
  shouldShowRecommendations,
  buildAiSystemInstruction,
  buildFallbackReply,
  isGreetingOrSmallTalk
} from '../utils/aiRetriever';

const MODEL_NAME = 'gemini-4-hydrogen';
const RATE_LIMIT_KEY = 'duta_ai_rate_v1';
const RATE_LIMIT_MAX = 25;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

export const AI_CHAT_TIMEOUT_MS = 20 * 1000;
export const SERVER_COOLDOWN_MS = 20 * 1000;

const FALLBACK_REASON_WARNINGS = {
  'missing-key': 'Layanan Gemini belum aktif di server. Jawaban sementara disusun dari katalog & rumus lokal.',
  'auth-error': 'Kunci API Gemini server bermasalah. Jawaban sementara disusun dari katalog lokal.',
  'rate-limit': 'Kuota Gemini sedang padat. Tunggu sebentar lalu coba lagi — jawaban sementara dari katalog lokal.',
  timeout: 'Respons Gemini sedang lambat. Jawaban sementara disusun dari katalog lokal.',
  'upstream-error': 'Layanan Gemini sedang sibuk. Jawaban sementara disusun dari katalog lokal.'
};

let cachedCatalog = null;
// Cooldown singkat (bukan latch permanen) agar jalur server dicoba lagi setelah 60 detik.
let serverCooldownUntil = 0;

export function resetServerCooldown() {
  serverCooldownUntil = 0;
}

export function isServerCooldownActive(now = Date.now()) {
  return now < serverCooldownUntil;
}

function startServerCooldown(now = Date.now()) {
  serverCooldownUntil = now + SERVER_COOLDOWN_MS;
}

async function loadCatalog(signal) {
  if (cachedCatalog) return cachedCatalog;
  try {
    const res = await fetch('/ai-catalog.json', signal ? { signal } : undefined);
    if (res.ok) {
      cachedCatalog = await res.json();
      return cachedCatalog;
    }
  } catch {
    // Abaikan dan kembalikan katalog kosong agar fallback tetap aman
  }
  return { stats: { totalPapers: 0, totalSchoolChapters: 0, totalAmcChapters: 0 }, items: [] };
}

function readRateTimestamps() {
  try {
    const raw = window.localStorage.getItem(RATE_LIMIT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const now = Date.now();
    return Array.isArray(parsed)
      ? parsed.filter((ts) => typeof ts === 'number' && now - ts < RATE_LIMIT_WINDOW_MS)
      : [];
  } catch {
    return [];
  }
}

function recordRateTimestamp() {
  try {
    const timestamps = readRateTimestamps();
    timestamps.push(Date.now());
    window.localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(timestamps));
  } catch {
    // Abaikan kegagalan storage (mis. private mode)
  }
}

function normalizeContents(messages) {
  const cleaned = (Array.isArray(messages) ? messages : [])
    .slice(-8)
    .map((m) => ({
      role: m?.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m?.text || '').trim().slice(0, 600) }]
    }))
    .filter((m) => m.parts[0].text.length > 0);

  while (cleaned.length > 0 && cleaned[0].role !== 'user') {
    cleaned.shift();
  }

  const merged = [];
  for (const m of cleaned) {
    const prev = merged[merged.length - 1];
    if (prev && prev.role === m.role) {
      prev.parts[0].text = `${prev.parts[0].text}\n${m.parts[0].text}`;
    } else {
      merged.push(m);
    }
  }
  return merged;
}

/**
 * Firebase AI Logic langsung dari browser memakai kuota project dan tidak
 * terlindungi App Check, sehingga bisa melewati rate limit server. Default mati;
 * aktifkan hanya dengan VITE_ENABLE_CLIENT_AI_FALLBACK=true bila kuota & App Check
 * sudah siap.
 */
function isClientAiFallbackEnabled() {
  const env = import.meta.env || {};
  return env.VITE_ENABLE_CLIENT_AI_FALLBACK === 'true';
}

function cancelledResult() {
  return {
    ok: false,
    status: 499,
    aborted: true,
    error: 'Permintaan dibatalkan.'
  };
}

async function fetchWithTimeout(url, options, timeoutMs, externalSignal) {
  if (externalSignal?.aborted) {
    return { response: null, timedOut: false, aborted: true };
  }

  const controller = new AbortController();
  let userAborted = false;
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const onExternalAbort = () => {
    userAborted = true;
    controller.abort();
  };

  if (externalSignal) {
    externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    if (externalSignal.aborted) onExternalAbort();
  }

  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    return { response, timedOut: false, aborted: false };
  } catch (error) {
    return {
      response: null,
      error,
      timedOut: !userAborted && controller.signal.aborted,
      aborted: userAborted
    };
  } finally {
    clearTimeout(timer);
    externalSignal?.removeEventListener?.('abort', onExternalAbort);
  }
}

export async function sendFirebaseAiChat({ messages, userContext = {}, displayName = 'Pelajar', idToken = '', signal }) {
  if (readRateTimestamps().length >= RATE_LIMIT_MAX) {
    return {
      ok: false,
      status: 429,
      error: 'Batas pertanyaan AI per jam (25 pesan) tercapai. Silakan coba lagi beberapa saat lagi.'
    };
  }

  const contents = normalizeContents(messages);
  const latestUserMsg = [...contents].reverse().find((m) => m.role === 'user')?.parts?.[0]?.text || '';
  if (!latestUserMsg) {
    return { ok: false, status: 400, error: 'Pesan tidak boleh kosong.' };
  }

  const isGreeting = isGreetingOrSmallTalk(latestUserMsg);
  let warning = '';
  let fallbackReason = '';

  if (idToken && !isServerCooldownActive()) {
    const { response, timedOut, aborted } = await fetchWithTimeout(
      '/api/ai-chat',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`
        },
        body: JSON.stringify({ messages, userContext: { ...userContext, displayName } })
      },
      AI_CHAT_TIMEOUT_MS,
      signal
    );

    if (aborted || signal?.aborted) return cancelledResult();

    if (response?.ok) {
      const data = await response.json().catch(() => null);
      if (data?.mode === 'gemini' && data?.reply) {
        recordRateTimestamp();
        return {
          ok: true,
          reply: data.reply,
          recommendations: isGreeting ? [] : (data.recommendations || []),
          mode: data.mode,
          model: data.model
        };
      }
      if (data?.mode === 'catalog-fallback') {
        startServerCooldown();
        fallbackReason = data.fallbackReason || 'upstream-error';
        if (data.fallbackReason && FALLBACK_REASON_WARNINGS[data.fallbackReason]) {
          warning = FALLBACK_REASON_WARNINGS[data.fallbackReason];
        }
      } else {
        startServerCooldown();
        warning = 'Respons server AI tidak dikenali. Jawaban disusun dari katalog lokal.';
      }
    } else {
      startServerCooldown();
      if (timedOut) {
        fallbackReason = 'timeout';
        warning = `Permintaan ke server AI melebihi ${AI_CHAT_TIMEOUT_MS / 1000} detik. Jawaban disusun dari katalog lokal.`;
      } else if (!response) {
        warning = 'Server AI tidak dapat dihubungi. Jawaban disusun dari katalog lokal.';
      } else {
        const errorData = await response.json().catch(() => null);
        const safeClientError = response.status >= 400 && response.status < 500 ? errorData?.error : '';
        warning = safeClientError
          || `Server AI sedang bermasalah (kode ${response.status}). Jawaban disusun dari katalog lokal.`;
      }
    }
  }

  if (signal?.aborted) return cancelledResult();

  const catalog = await loadCatalog(signal);
  if (signal?.aborted) return cancelledResult();

  const matches = isGreeting ? [] : retrieveCatalogContext(latestUserMsg, catalog, userContext, 12);
  const formulaMatches = isGreeting ? [] : retrieveFormulaContext(latestUserMsg, catalog, 6);
  const showRecs = shouldShowRecommendations(latestUserMsg, matches);
  const mapRecs = (items) => items.slice(0, 5).map(({ id, type, title, path, subject, level, count }) => ({
    id,
    type,
    title,
    path,
    subject,
    level,
    count
  }));

  // Fallback Firebase AI Logic hanya aktif jika flag kuota/App Check diizinkan.
  if (isClientAiFallbackEnabled()) {
    try {
      const [{ getAI, getGenerativeModel, GoogleAIBackend }, { default: app }] = await Promise.all([
        import('firebase/ai'),
        import('./config')
      ]);
      const ai = getAI(app, { backend: new GoogleAIBackend() });
      const model = getGenerativeModel(ai, {
        model: MODEL_NAME,
        systemInstruction: buildAiSystemInstruction({ catalog, matches, formulaMatches, userContext, displayName }),
        generationConfig: { temperature: 0.4, maxOutputTokens: 2048 }
      });
      const result = await model.generateContent({ contents });
      const reply = result?.response?.text?.()?.trim();
      if (reply) {
        if (signal?.aborted) return cancelledResult();
        recordRateTimestamp();
        return {
          ok: true,
          reply,
          recommendations: showRecs ? mapRecs(matches) : [],
          mode: 'firebase-ai',
          model: MODEL_NAME
        };
      }
    } catch (err) {
      console.warn('Firebase AI Logic unavailable:', err?.message || err);
    }
  }

  if (signal?.aborted) return cancelledResult();

  const fallbackRecommendations = (!isGreeting && (showRecs || !formulaMatches.length)) ? mapRecs(matches) : [];
  return {
    ok: true,
    reply: buildFallbackReply(latestUserMsg, matches, userContext, formulaMatches),
    recommendations: fallbackRecommendations,
    mode: 'catalog-fallback',
    ...(fallbackReason ? { fallbackReason } : {}),
    ...(warning ? { warning } : {})
  };
}
