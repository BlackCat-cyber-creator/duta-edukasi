/**
 * Konfigurasi Duta Live (Ruang Kelas Privat 1-on-1)
 * Terisolasi dari halaman publik dan tidak dibundel ke rute publik.
 */

export const DEFAULT_TEACHER_EMAILS = ['jevon.naldo@gmail.com'];

export const DEFAULT_QUALITY_MODE = 'saver';

export const LIVE_QUALITY_PRESETS = {
  audio: {
    id: 'audio',
    label: 'Audio Saja',
    shortLabel: 'Audio',
    estLabel: '~18 MB/jam',
    videoEnabled: false,
    audioBitrate: 24000,
    capture: null,
    thumb: null,
    stage: null,
    screen: { maxBitrate: 380000, maxFramerate: 6 }
  },
  saver: {
    id: 'saver',
    label: 'Hemat Kuota',
    shortLabel: 'Hemat',
    estLabel: '~150 MB/jam',
    videoEnabled: true,
    audioBitrate: 24000,
    capture: { width: 640, height: 360, frameRate: 15 },
    thumb: { maxBitrate: 150000, maxFramerate: 12, scaleResolutionDownBy: 2 },
    stage: { maxBitrate: 280000, maxFramerate: 15, scaleResolutionDownBy: 1.5 },
    screen: { maxBitrate: 450000, maxFramerate: 8 }
  },
  standard: {
    id: 'standard',
    label: 'Standar',
    shortLabel: 'Standar',
    estLabel: '~260 MB/jam',
    videoEnabled: true,
    audioBitrate: 28000,
    capture: { width: 640, height: 360, frameRate: 24 },
    thumb: { maxBitrate: 220000, maxFramerate: 15, scaleResolutionDownBy: 1.5 },
    stage: { maxBitrate: 550000, maxFramerate: 20, scaleResolutionDownBy: 1 },
    screen: { maxBitrate: 600000, maxFramerate: 10 }
  },
  hd: {
    id: 'hd',
    label: 'HD',
    shortLabel: 'HD',
    estLabel: '~550 MB/jam',
    videoEnabled: true,
    audioBitrate: 36000,
    capture: { width: 1280, height: 720, frameRate: 24 },
    thumb: { maxBitrate: 350000, maxFramerate: 20, scaleResolutionDownBy: 1.5 },
    stage: { maxBitrate: 1200000, maxFramerate: 24, scaleResolutionDownBy: 1 },
    screen: { maxBitrate: 900000, maxFramerate: 12 }
  }
};

export function getQualityPreset(mode) {
  return LIVE_QUALITY_PRESETS[mode] || LIVE_QUALITY_PRESETS[DEFAULT_QUALITY_MODE];
}

export function formatDataBytes(bytes) {
  const n = Math.max(0, Number(bytes) || 0);
  if (n < 1024 * 1024) {
    return `${Math.round(n / 1024)} KB`;
  }
  if (n < 1024 * 1024 * 1024) {
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function formatKbps(kbps) {
  const n = Math.max(0, Number(kbps) || 0);
  if (n >= 1000) {
    return `${(n / 1000).toFixed(1)} Mbps`;
  }
  return `${Math.round(n)} kbps`;
}

export const DEFAULT_ICE_SERVERS = [
  {
    urls: [
      'stun:stun.l.google.com:19302',
      'stun:stun1.l.google.com:19302',
      'stun:stun2.l.google.com:19302'
    ]
  },
  {
    urls: ['stun:stun.cloudflare.com:3478']
  }
];

export const LIVE_SOAL_SHORTCUTS = [
  { label: 'Paket Soal', path: '/paket-soal' },
  { label: 'Matematika', path: '/matematika' },
  { label: 'Fisika', path: '/fisika' },
  { label: 'Kimia', path: '/kimia' },
  { label: 'Biologi', path: '/biologi' },
  { label: 'IPA SD/SMP', path: '/ipa' },
  { label: 'Olimpiade', path: '/olimpiade' },
  { label: 'Latihan TKA', path: '/tka' },
  { label: 'Kumpulan Rumus', path: '/rumus' },
  { label: 'Daftar Isi', path: '/daftar-isi' }
];

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function isValidEmail(email) {
  const clean = normalizeEmail(email);
  if (!clean || clean.length < 5 || clean.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean);
}

export function getTeacherEmails(envOverride) {
  const rawEnv =
    typeof envOverride === 'string'
      ? envOverride
      : (typeof import.meta !== 'undefined' && import.meta.env?.VITE_LIVE_TEACHER_EMAILS) || '';
  const fromEnv = String(rawEnv)
    .split(',')
    .map(normalizeEmail)
    .filter(Boolean);
  return [...new Set([...DEFAULT_TEACHER_EMAILS, ...fromEnv])];
}

export function isLiveTeacherEmail(email, envOverride) {
  const clean = normalizeEmail(email);
  if (!clean) return false;
  return getTeacherEmails(envOverride).includes(clean);
}

export function buildRoomUrl(roomId, originOverride) {
  const base =
    originOverride ||
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://dutaedukasi.vercel.app');
  return `${String(base).replace(/\/+$/, '')}/kelas/${encodeURIComponent(String(roomId || '').trim())}`;
}

export function sanitizeLivePath(inputPath, fallback = '/paket-soal') {
  const raw = String(inputPath || '').trim();
  if (!raw) return fallback;
  try {
    if (/^https?:\/\//i.test(raw)) {
      const parsed = new URL(raw);
      return `${parsed.pathname || '/'}${parsed.search || ''}${parsed.hash || ''}`;
    }
  } catch {
    return fallback;
  }
  if (!raw.startsWith('/')) return `/${raw}`;
  if (raw.startsWith('//') || raw.startsWith('/kelas')) return fallback;
  return raw;
}

export function buildWhatsappInviteUrl({ roomUrl, studentName, studentEmail, topic, phone } = {}) {
  const cleanPhone = String(phone || '').replace(/[^\d]/g, '');
  const formattedPhone = cleanPhone.startsWith('0') ? `62${cleanPhone.slice(1)}` : cleanPhone;
  const greeting = studentName ? `Halo ${String(studentName).trim()},` : 'Halo,';
  const topicLine = topic ? `Topik: ${String(topic).trim()}\n` : '';
  const emailLine = studentEmail
    ? `Pastikan masuk (login) menggunakan akun email: ${normalizeEmail(studentEmail)}\n`
    : '';
  const text = [
    greeting,
    'Sesi kelas privat Duta e-dukasi sudah siap.',
    topicLine ? topicLine.trim() : null,
    emailLine ? emailLine.trim() : null,
    `Link kelas: ${roomUrl || ''}`
  ]
    .filter(Boolean)
    .join('\n');

  const query = `text=${encodeURIComponent(text)}`;
  return formattedPhone ? `https://wa.me/${formattedPhone}?${query}` : `https://wa.me/?${query}`;
}

export function formatCallDuration(totalSeconds) {
  const sec = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const hours = Math.floor(sec / 3600);
  const minutes = Math.floor((sec % 3600) / 60);
  const seconds = sec % 60;
  const pad = (n) => String(n).padStart(2, '0');
  if (hours > 0) {
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}
