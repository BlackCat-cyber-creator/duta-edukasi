/**
 * Verifikasi Firebase ID token untuk endpoint serverless Vercel (`/api/ai-chat`, `/api/turn-credentials`).
 * Catatan: Firebase Web API Key adalah pengenal proyek publik (sama dengan `src/firebase/config.js`),
 * bukan secret; keamanan dijaga oleh verifikasi token Firebase Auth dan aturan Firestore.
 * Variabel environment `FIREBASE_WEB_API_KEY` atau `VITE_FIREBASE_API_KEY` tetap diutamakan bila diset.
 */
export const DEFAULT_FIREBASE_WEB_API_KEY = 'AIzaSyAYoJsUL0x7dBAGNX69psNZpmquqaoTnjM';

export function getFirebaseWebApiKey(env = process.env) {
  return (
    String(env?.FIREBASE_WEB_API_KEY || '').trim() ||
    String(env?.VITE_FIREBASE_API_KEY || '').trim() ||
    DEFAULT_FIREBASE_WEB_API_KEY
  );
}

export async function verifyFirebaseIdToken(idToken, fetchImpl = fetch, env = process.env) {
  if (!idToken) return null;
  const apiKey = getFirebaseWebApiKey(env);
  if (!apiKey) return null;
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), 4000) : null;
  try {
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`;
    const res = await fetchImpl(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
      ...(controller ? { signal: controller.signal } : {})
    });
    if (!res.ok) return null;
    const data = await res.json();
    const u = data?.users?.[0];
    return u?.localId ? { uid: u.localId, email: u.email || '', displayName: u.displayName || '' } : null;
  } catch {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}
