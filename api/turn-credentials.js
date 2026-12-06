import { DEFAULT_ICE_SERVERS, isLiveTeacherEmail } from '../src/utils/liveConfig.js';

const DEFAULT_FIREBASE_WEB_API_KEY =
  process.env.FIREBASE_WEB_API_KEY ||
  process.env.VITE_FIREBASE_API_KEY ||
  'AIzaSyAYoJsUL0x7dBAGNX69psNZpmquqaoTnjM';

const DEFAULT_FIREBASE_PROJECT_ID =
  process.env.FIREBASE_PROJECT_ID ||
  process.env.VITE_FIREBASE_PROJECT_ID ||
  'awesomemathj';

const RATE_LIMIT_MAX = 15;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const DEFAULT_TURN_MAX_GB = 850;
const USAGE_CACHE_TTL_MS = 10 * 60 * 1000;

const rateBuckets = new Map();
const usageCache = new Map();

export function resetTurnUsageCache() {
  usageCache.clear();
}

function checkRateLimit(uid) {
  const now = Date.now();
  const bucket = (rateBuckets.get(uid) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (bucket.length >= RATE_LIMIT_MAX) return false;
  bucket.push(now);
  rateBuckets.set(uid, bucket);
  return true;
}

async function verifyFirebaseIdToken(idToken, fetchImpl = fetch) {
  if (!idToken) return null;
  try {
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(DEFAULT_FIREBASE_WEB_API_KEY)}`;
    const res = await fetchImpl(url, {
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

export async function verifyLiveRoomParticipant(
  verifiedUser,
  idToken,
  roomId,
  env = process.env,
  fetchImpl = fetch
) {
  if (!verifiedUser?.uid) return false;
  if (isLiveTeacherEmail(verifiedUser.email, env.VITE_LIVE_TEACHER_EMAILS)) {
    return true;
  }
  const cleanRoomId = String(roomId || '').trim();
  if (!/^[a-zA-Z0-9_-]{4,80}$/.test(cleanRoomId)) {
    return false;
  }
  const projectId = String(env.FIREBASE_PROJECT_ID || env.VITE_FIREBASE_PROJECT_ID || DEFAULT_FIREBASE_PROJECT_ID).trim();
  if (!projectId || !idToken) return false;

  try {
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/liveRooms/${encodeURIComponent(cleanRoomId)}`;
    const res = await fetchImpl(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${idToken}`
      }
    });
    if (!res.ok) return false;
    const doc = await res.json();
    const status = doc?.fields?.status?.stringValue || '';
    if (status === 'ended') return false;
    return Boolean(doc?.name);
  } catch {
    return false;
  }
}

export async function checkCloudflareTurnMonthlyUsage(
  env = process.env,
  fetchImpl = fetch,
  nowDate = new Date()
) {
  const accountId = String(env.CLOUDFLARE_ACCOUNT_ID || '').trim();
  const analyticsToken = String(env.CLOUDFLARE_ANALYTICS_API_TOKEN || '').trim();
  const parsedMax = Number(env.CLOUDFLARE_TURN_MAX_GB || DEFAULT_TURN_MAX_GB);
  const maxGb = Number.isFinite(parsedMax) && parsedMax >= 1 ? parsedMax : DEFAULT_TURN_MAX_GB;

  if (!accountId || !analyticsToken) {
    return { checked: false, blocked: false, usedGb: 0, maxGb };
  }

  const year = nowDate.getUTCFullYear();
  const month = String(nowDate.getUTCMonth() + 1).padStart(2, '0');
  const monthKey = `${year}-${month}`;
  const cacheKey = `${accountId}:${monthKey}`;
  const cached = usageCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < USAGE_CACHE_TTL_MS) {
    return {
      checked: true,
      blocked: cached.usedGb >= maxGb,
      usedGb: cached.usedGb,
      maxGb
    };
  }

  const startIso = `${year}-${month}-01T00:00:00Z`;
  const endIso = nowDate.toISOString();

  try {
    const query = `query($accountTag: String!) {
      viewer {
        accounts(filter: { accountTag: $accountTag }) {
          callsTurnUsageAdaptiveGroups(
            limit: 1000
            filter: { datetime_geq: "${startIso}", datetime_leq: "${endIso}" }
          ) {
            sum { egressBytes }
          }
        }
      }
    }`;

    const res = await fetchImpl('https://api.cloudflare.com/client/v4/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${analyticsToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        query,
        variables: { accountTag: accountId }
      })
    });

    if (!res.ok) {
      console.warn('Cloudflare Analytics TURN usage check returned HTTP', res.status);
      return { checked: false, blocked: false, usedGb: 0, maxGb };
    }

    const payload = await res.json();
    if (Array.isArray(payload?.errors) && payload.errors.length > 0) {
      console.warn('Cloudflare Analytics GraphQL errors:', payload.errors[0]?.message || 'unknown');
      return { checked: false, blocked: false, usedGb: 0, maxGb };
    }

    const groups = payload?.data?.viewer?.accounts?.[0]?.callsTurnUsageAdaptiveGroups;
    if (!Array.isArray(groups)) {
      return { checked: false, blocked: false, usedGb: 0, maxGb };
    }

    let totalEgressBytes = 0;
    for (const g of groups) {
      const val = Number(g?.sum?.egressBytes || 0);
      if (Number.isFinite(val) && val > 0) {
        totalEgressBytes += val;
      }
    }

    const usedGb = Number((totalEgressBytes / 1_000_000_000).toFixed(3));
    usageCache.set(cacheKey, { ts: Date.now(), usedGb });
    return {
      checked: true,
      blocked: usedGb >= maxGb,
      usedGb,
      maxGb
    };
  } catch (err) {
    console.warn('Cloudflare Analytics TURN usage check failed:', err?.message || err);
    return { checked: false, blocked: false, usedGb: 0, maxGb };
  }
}

export async function resolveIceServers(env = process.env, fetchImpl = fetch, customIdentifier = '') {
  const cfEnabledRaw = String(env.CLOUDFLARE_TURN_ENABLED ?? 'true').trim().toLowerCase();
  const cfEnabled = cfEnabledRaw !== 'false' && cfEnabledRaw !== '0';
  const cfTokenId = String(env.CLOUDFLARE_TURN_TOKEN_ID || '').trim();
  const cfApiToken = String(env.CLOUDFLARE_TURN_API_TOKEN || '').trim();

  if (cfEnabled && cfTokenId && cfApiToken) {
    const usage = await checkCloudflareTurnMonthlyUsage(env, fetchImpl);
    if (usage.blocked) {
      return {
        iceServers: DEFAULT_ICE_SERVERS,
        provider: 'stun-only',
        hasTurn: false,
        limitReached: true,
        usedGb: usage.usedGb,
        maxGb: usage.maxGb
      };
    }

    try {
      const cleanCustomId = String(customIdentifier || '').trim().slice(0, 64);
      const cfBody = {
        ttl: 14400,
        ...(cleanCustomId ? { customIdentifier: cleanCustomId } : {})
      };
      const cfRes = await fetchImpl(
        `https://rtc.live.cloudflare.com/v1/turn/keys/${encodeURIComponent(cfTokenId)}/credentials/generate-ice-servers`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${cfApiToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(cfBody)
        }
      );
      if (cfRes.ok) {
        const cfData = await cfRes.json();
        const cfList = Array.isArray(cfData?.iceServers)
          ? cfData.iceServers
          : cfData?.iceServers
            ? [cfData.iceServers]
            : [];
        if (cfList.length > 0) {
          return {
            iceServers: [...cfList, ...DEFAULT_ICE_SERVERS],
            provider: 'cloudflare-turn',
            hasTurn: true,
            ...(usage.checked ? { usedGb: usage.usedGb, maxGb: usage.maxGb } : {})
          };
        }
      }
    } catch (err) {
      console.warn('Cloudflare TURN fetch failed, falling back:', err?.message || err);
    }
  }

  const meteredDomain = String(env.METERED_TURN_DOMAIN || '').trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  const meteredKey = String(env.METERED_TURN_API_KEY || '').trim();
  if (meteredDomain && meteredKey) {
    try {
      const mRes = await fetchImpl(
        `https://${meteredDomain}/api/v1/turn/credentials?apiKey=${encodeURIComponent(meteredKey)}`,
        { method: 'GET' }
      );
      if (mRes.ok) {
        const mList = await mRes.json();
        if (Array.isArray(mList) && mList.length > 0) {
          return {
            iceServers: [...mList, ...DEFAULT_ICE_SERVERS],
            provider: 'metered-turn',
            hasTurn: true
          };
        }
      }
    } catch (err) {
      console.warn('Metered TURN fetch failed, falling back:', err?.message || err);
    }
  }

  const staticUrls = String(env.TURN_URLS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const staticUser = String(env.TURN_USERNAME || '').trim();
  const staticCred = String(env.TURN_CREDENTIAL || '').trim();
  if (staticUrls.length > 0 && staticUser && staticCred) {
    return {
      iceServers: [
        {
          urls: staticUrls.length === 1 ? staticUrls[0] : staticUrls,
          username: staticUser,
          credential: staticCred
        },
        ...DEFAULT_ICE_SERVERS
      ],
      provider: 'custom-turn',
      hasTurn: true
    };
  }

  return {
    iceServers: DEFAULT_ICE_SERVERS,
    provider: 'stun-only',
    hasTurn: false
  };
}

function parseBodyRoomId(body) {
  if (!body) return '';
  if (typeof body === 'string') {
    try {
      const parsed = JSON.parse(body);
      return String(parsed?.roomId || '').trim();
    } catch {
      return '';
    }
  }
  return String(body?.roomId || '').trim();
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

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
    res.status(401).json({ error: 'Autentikasi diperlukan untuk mengakses sesi kelas privat.' });
    return;
  }

  const roomId = parseBodyRoomId(req.body);
  const allowed = await verifyLiveRoomParticipant(verifiedUser, token, roomId, process.env, fetch);
  if (!allowed) {
    res.status(403).json({
      error: 'Hanya pengajar dan murid terdaftar pada ruang kelas aktif yang dapat mengakses relay TURN.'
    });
    return;
  }

  if (!checkRateLimit(verifiedUser.uid)) {
    res.status(429).json({ error: 'Permintaan kredensial terlalu sering. Coba beberapa saat lagi.' });
    return;
  }

  const result = await resolveIceServers(process.env, fetch, verifiedUser.uid);
  res.status(200).json(result);
}
