/**
 * Konfigurasi Duta Live (Ruang Kelas Privat 1-on-1)
 * Terisolasi dari halaman publik dan tidak dibundel ke rute publik.
 */

/**
 * Sumber kebenaran tunggal email pengajar Duta Live untuk UI/preview.
 *
 * PENTING: firestore.rules hanya mengenali email yang tertulis eksplisit di
 * function isLiveTeacher(). Menambah email di sini (atau lewat env
 * VITE_LIVE_TEACHER_EMAILS) HANYA memperluas UI/preview; Firestore tetap
 * menolak email tersebut sampai firestore.rules diperbarui dan dideploy.
 * tests/liveClassroom.test.js memastikan daftar default ini tetap sama dengan
 * email yang diizinkan firestore.rules.
 */
export const DEFAULT_TEACHER_EMAILS = ['jevon.naldo@gmail.com'];

/**
 * Batas jumlah dokumen liveRooms yang dibaca lobi pengajar per kunjungan.
 * Query hanya memakai filter teacherUid (single-field index) + limit, tanpa
 * orderBy, sehingga tidak membutuhkan composite index baru. Lobi menyediakan
 * "Tampilkan semua riwayat" yang menaikkan batas ini secara eksplisit.
 */
export const TEACHER_ROOM_HISTORY_LIMIT = 50;

export const LIVE_ROOM_STATUS_FILTERS = [
  { id: 'semua', label: 'Semua' },
  { id: 'aktif', label: 'Aktif' },
  { id: 'selesai', label: 'Selesai' }
];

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
    estLabel: '~90 MB/jam',
    videoEnabled: true,
    audioBitrate: 24000,
    capture: { width: 480, height: 270, frameRate: 15 },
    thumb: { maxBitrate: 95000, maxFramerate: 10, scaleResolutionDownBy: 1.5 },
    stage: { maxBitrate: 360000, maxFramerate: 18, scaleResolutionDownBy: 1 },
    screen: { maxBitrate: 420000, maxFramerate: 8 }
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
  // Override env hanya untuk UI/preview. Firestore tetap memakai allowlist
  // hardcoded di isLiveTeacher() sampai firestore.rules ikut diperbarui.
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

function toMillis(value) {
  if (!value) return 0;
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
  if (typeof value?.toMillis === 'function') return Number(value.toMillis()) || 0;
  const parsed = new Date(value).getTime();
  return Number.isFinite(parsed) ? parsed : 0;
}

const LIVE_ROOM_DATE_FORMATTER = new Intl.DateTimeFormat('id-ID', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Jakarta'
});

/** Tanggal + jam ruang kelas dalam zona WIB, atau '' bila timestamp tidak valid. */
export function formatLiveRoomDateTime(value) {
  const ms = toMillis(value);
  if (!ms) return '';
  return `${LIVE_ROOM_DATE_FORMATTER.format(new Date(ms))} WIB`;
}

/**
 * Durasi sesi untuk ruang yang sudah selesai (dari murid bergabung hingga
 * endedAt). Mengembalikan '' bila ruang belum selesai atau timestamp tidak
 * lengkap, sehingga UI cukup memeriksa string kosong.
 */
export function formatLiveRoomDuration(room) {
  if (!room || room.status !== 'ended') return '';
  const endMs = toMillis(room.endedAt);
  const startMs =
    toMillis(room.studentJoinedAt) || toMillis(room.ringingAt) || toMillis(room.createdAt);
  if (!endMs || !startMs || endMs <= startMs) return '';
  return formatCallDuration((endMs - startMs) / 1000);
}

export function isLiveRoomActive(room) {
  return room?.status === 'ringing' || room?.status === 'active';
}

/** Filter murni untuk tab status lobi; selalu mengembalikan array baru. */
export function filterLiveRooms(rooms, filter = 'semua') {
  const list = Array.isArray(rooms) ? rooms : [];
  if (filter === 'aktif') return list.filter(isLiveRoomActive);
  if (filter === 'selesai') return list.filter((room) => room?.status === 'ended');
  return list.slice();
}

/** Urutkan terbaru dulu di klien agar query Firestore tidak butuh orderBy. */
export function sortLiveRoomsByCreatedAt(rooms) {
  const list = Array.isArray(rooms) ? [...rooms] : [];
  return list.sort((a, b) => toMillis(b?.createdAt) - toMillis(a?.createdAt));
}

/** Hanya ruang berstatus selesai yang boleh dihapus massal. */
export function getDeletableEndedRooms(rooms) {
  return (Array.isArray(rooms) ? rooms : []).filter(
    (room) => room?.status === 'ended' && Boolean(room.id)
  );
}
