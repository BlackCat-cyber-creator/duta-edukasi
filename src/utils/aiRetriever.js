/**
 * Retriever katalog lokal untuk Asisten Belajar AI Duta e-dukasi.
 * Murni JS tanpa ketergantungan eksternal agar cepat di client (`firebase/ai`),
 * Vercel Serverless, dan mudah diuji di Vitest.
 *
 * Desain skor:
 * - Normalisasi aksen/tanda baca + alias & sinonim ID/EN (query dan katalog).
 * - Field weight: title > topic > subject/competition > keywords > meta.
 * - IDF: istilah yang muncul di hampir semua item diturunkan bobotnya.
 * - Prefix (token >= 4 huruf) dan fuzzy 1 edit (token >= 5 huruf) untuk typo ringan.
 * - Bonus frasa persis multi-kata + boost jenjang/kompetisi/halaman saat ini.
 * - Diversitas: maksimal 2 hasil per subjek.
 */

const MAX_RESULTS_PER_SUBJECT = 2;
const MAX_QUERY_TOKENS = 12;

// Alias & sinonim ID/EN -> token kanonik. Dipakai untuk query DAN isi katalog
// agar "physics" dapat menemukan "Fisika" (dan sebaliknya).
const SYNONYM_MAP = {
  // Mapel inti
  mtk: 'matematika',
  mat: 'matematika',
  math: 'matematika',
  maths: 'matematika',
  mathematics: 'matematika',
  mathematic: 'matematika',
  fis: 'fisika',
  physics: 'fisika',
  physic: 'fisika',
  kim: 'kimia',
  chemistry: 'kimia',
  chem: 'kimia',
  bio: 'biologi',
  biology: 'biologi',
  inf: 'informatika',
  informatics: 'informatika',
  computer: 'informatika',
  komputer: 'informatika',
  astro: 'astronomi',
  astronomy: 'astronomi',
  bumi: 'kebumian',
  geology: 'kebumian',
  earth: 'kebumian',
  eko: 'ekonomi',
  economics: 'ekonomi',
  economy: 'ekonomi',
  // Bahasa & istilah kurikulum
  english: 'english',
  inggris: 'english',
  inggeris: 'english',
  bilingual: 'english',
  international: 'english',
  internasional: 'english',
  class: 'kelas',
  grade: 'kelas',
  chapter: 'bab',
  // Jenis konten
  ujian: 'tka',
  exam: 'tka',
  formula: 'rumus',
  formulas: 'rumus',
  // Kompetisi
  olympiad: 'olimpiade',
  osk: 'osn',
  osp: 'osn',
  ksn: 'osn',
  osnk: 'osn',
  osnp: 'osn',
  // Topik umum (ID/EN)
  fraction: 'pecahan',
  fractions: 'pecahan',
  number: 'bilangan',
  numbers: 'bilangan',
  probability: 'peluang',
  geometry: 'geometri',
  algebra: 'aljabar',
  trigonometry: 'trigonometri',
  calculus: 'kalkulus',
  thermochemistry: 'termokimia',
  stoichiometry: 'stoikiometri',
  genetics: 'genetika',
  ecosystem: 'ekosistem',
  kinematics: 'kinematika',
  dynamics: 'dinamika',
  electricity: 'listrik',
  electric: 'listrik',
  wave: 'gelombang',
  waves: 'gelombang',
  optics: 'optik',
  permutation: 'permutasi',
  permutations: 'permutasi',
  combination: 'kombinasi',
  combinations: 'kombinasi',
  sequence: 'barisan',
  sequences: 'barisan',
  prime: 'prima',
  primes: 'prima',
  divisibility: 'keterbagian',
  factor: 'faktor',
  factors: 'faktor',
  gcd: 'fpb',
  lcm: 'kpk',
  triangle: 'segitiga',
  triangles: 'segitiga',
  circle: 'lingkaran',
  circles: 'lingkaran',
  motion: 'gerak',
  force: 'gaya',
  forces: 'gaya',
  energy: 'energi',
  pressure: 'tekanan',
  temperature: 'suhu',
  phytagoras: 'pythagoras',
  pitagoras: 'pythagoras',
  pytagoras: 'pythagoras',
  demand: 'permintaan',
  supply: 'penawaran',
  elasticity: 'elastisitas',
  monopoly: 'monopoli',
  welfare: 'kesejahteraan',
  profit: 'laba',
  marginal: 'marjinal',
  kinetic: 'kinetik',
  potential: 'potensial',
  velocity: 'kecepatan',
  acceleration: 'percepatan'
};

const STOPWORDS = new Set([
  'hi', 'hai', 'halo', 'hello', 'hey', 'hei', 'yang', 'dan', 'di', 'ke', 'dari', 'untuk',
  'apa', 'ada', 'bisa', 'saya', 'aku', 'kamu', 'tolong', 'dong', 'mau', 'ingin',
  'the', 'and', 'for', 'what', 'how', 'can', 'you', 'me', 'is', 'are', 'to', 'of', 'in',
  'ya', 'nih', 'kak', 'pak', 'bu', 'min', 'sih', 'nya', 'ini', 'itu', 'dengan', 'atau',
  'carikan', 'carikanlah', 'cari', 'mohon', 'bantu', 'bantuan', 'please', 'find', 'search',
  'recommend', 'recommendation', 'rekomendasi', 'saran', 'sarankan', 'tentang', 'topik', 'materi',
  // Kata jenis konten generik: jangan sampai "latihan" mengalahkan mapel/topik yang dicari.
  'soal', 'latihan', 'paket', 'paper', 'papers', 'worksheet', 'latih'
]);

const ACADEMIC_OR_SITE_KEYWORD_RE = /\b(matematika|mtk|math|mathematics|ipa|fisika|kimia|biologi|physics|chemistry|biology|informatika|astronomi|kebumian|ekonomi|rumus|formula|bab|materi|paket|papers?|soal|latihan|exercises?|practice|worksheet|osn|osk|osp|ksn|amc|aime|sasmo|smo|hkimo|timo|simoc|ikmc|kangaroo|ksm|kmnr|amo|asmopss|imso|cemc|ipho|icho|ioaa|ioi|ieo|ibo|ieso|tka|utbk|snbt|igcse|cambridge|aljabar|geometri|bilangan|peluang|trigonometri|kalkulus|kinematika|dinamika|termokimia|stoikiometri|genetika|ekosistem|sd|smp|sma|kelas|chapter)\b/i;

const PURE_GREETING_RE = /^(hi+|hai+|halo+|hello+|hey+|hei+|p|tes+|test+|pagi|siang|sore|malam|selamat\s+(pagi|siang|sore|malam)|apa\s+kabar|ok|oke|okay|siap|makasih|terima\s+kasih|thanks|thank\s+you|tq|thx|permisi|yo+)[!.,?\s]*$/i;

const GRATITUDE_OR_ACK_RE = /^(ok|oke|okay|siap|makasih|terima\s+kasih|thanks|thank\s+you|tq|thx)[!.,?\s]*$/i;

// Urutan field menentukan prioritas; bobot dipakai saat menjumlahkan skor token.
const FIELD_WEIGHTS = [
  ['title', 6],
  ['topic', 3],
  ['subject', 2.5],
  ['competition', 2.5],
  ['keywords', 1.2],
  ['meta', 1.5]
];

const PHRASE_BONUSES = [
  ['title', 10],
  ['topic', 5],
  ['subject', 4],
  ['competition', 4],
  ['keywords', 2],
  ['meta', 1.5]
];

const EMPTY_INDEX = {
  docs: [],
  df: new Map(),
  size: 0
};

const INDEX_CACHE = new WeakMap();

export function isGreetingOrSmallTalk(text) {
  const clean = String(text || '').trim();
  if (!clean) return false;
  if (ACADEMIC_OR_SITE_KEYWORD_RE.test(clean)) return false;
  return PURE_GREETING_RE.test(clean);
}

const ENGLISH_HINT_RE = /\b(the|what|why|how|which|where|who|explain|answer|question|please|give|show|find|help|solve|calculate|difference|between|is|are|was|were|does|do|can|could|would|should|my|your|this|that|with|from|about|just|value|step|steps)\b/gi;
const INDONESIAN_HINT_RE = /\b(apa|apakah|itu|jelaskan|bagaimana|gimana|kenapa|mengapa|tolong|soal|jawaban|carikan|bantu|saya|aku|kamu|yang|dan|atau|dengan|untuk|dari|ini|tersebut|hitung|tentukan|berikan|betul|benar|maksudnya)\b/gi;

/**
 * Tebak bahasa balasan dari pesan terakhir pelajar.
 * Dipakai agar paket soal berbahasa Inggris dijawab dalam Bahasa Inggris,
 * tanpa mengubah bahasa default portal (Indonesia).
 */
export function detectReplyLanguage(text) {
  const clean = String(text || '');
  if (!clean.trim()) return 'id';
  const englishHits = (clean.match(ENGLISH_HINT_RE) || []).length;
  const indonesianHits = (clean.match(INDONESIAN_HINT_RE) || []).length;
  return englishHits > indonesianHits ? 'en' : 'id';
}

/**
 * Sanitasi nilai yang akan diinterpolasi ke system instruction:
 * buang karakter kontrol/newline, rapatkan spasi, dan batasi panjang.
 */
export function sanitizePromptValue(value, maxLength = 120) {
  const cap = Number.isFinite(maxLength) && maxLength > 0 ? Math.floor(maxLength) : 120;
  return String(value ?? '')
    // eslint-disable-next-line no-control-regex -- sengaja membuang karakter kontrol dari prompt
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u2028-\u202E\u2060\uFEFF]/g, ' ')
    // Cegah nilai keluar dari tanda kutip pada template `nama="..."`.
    .replace(/"/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, cap);
}

/**
 * Sanitasi konteks pelajar sebelum masuk ke system instruction.
 * Field lain (mis. completedPaperIds) tidak diikutkan agar tetap dipakai retriever.
 */
export function sanitizeUserContext(userContext = {}, displayName = '') {
  const ctx = userContext && typeof userContext === 'object' ? userContext : {};
  const competitions = Array.isArray(ctx.targetCompetitions) ? ctx.targetCompetitions : [];
  return {
    displayName: sanitizePromptValue(displayName, 60) || 'Pelajar',
    targetLevel: sanitizePromptValue(ctx.targetLevel, 20),
    targetCompetitions: competitions
      .slice(0, 8)
      .map((competition) => sanitizePromptValue(competition, 40))
      .filter(Boolean),
    currentPath: sanitizePromptValue(ctx.currentPath, 120),
    pageTitle: sanitizePromptValue(ctx.pageTitle, 140),
    pageSubject: sanitizePromptValue(ctx.pageSubject, 40),
    pageTopic: sanitizePromptValue(ctx.pageTopic, 240),
    pageExcerpt: sanitizePromptValue(ctx.pageExcerpt, 1650)
  };
}

export function normalizeText(text) {
  return String(text ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036F]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function stemToken(token) {
  if (token.length > 5 && token.endsWith('nya')) return token.slice(0, -3);
  if (token.length > 4 && token.endsWith('s') && !/(ss|us|is|as|os|es)$/.test(token)) {
    return token.slice(0, -1);
  }
  return token;
}

export function canonicalToken(raw) {
  const direct = SYNONYM_MAP[raw];
  if (direct) return direct;
  const stemmed = stemToken(raw);
  return SYNONYM_MAP[stemmed] || stemmed;
}

export function tokenizeQuery(text) {
  const tokens = [];
  for (const raw of normalizeText(text).split(' ')) {
    if (!raw) continue;
    if (raw.length < 2 && !/^\d+$/.test(raw)) continue;
    if (STOPWORDS.has(raw)) continue;
    const token = canonicalToken(raw);
    if (!token || STOPWORDS.has(token)) continue;
    if (!tokens.includes(token)) tokens.push(token);
    if (tokens.length >= MAX_QUERY_TOKENS) break;
  }
  return tokens;
}

function fieldTexts(item) {
  const meta = [
    item.level || '',
    item.grade !== undefined && item.grade !== null ? `kelas ${item.grade} ${item.grade}` : '',
    item.type || '',
    item.lang || '',
    item.difficulty || ''
  ].join(' ');
  const tagText = Array.isArray(item.tags) ? item.tags.join(' ') : '';
  return {
    title: item.title || '',
    topic: item.topic || '',
    subject: item.subject || '',
    competition: item.competition || '',
    keywords: [item.keywords || '', tagText].filter(Boolean).join(' '),
    meta
  };
}

function buildIndex(catalog) {
  const docs = [];
  const df = new Map();

  for (const item of catalog.items) {
    if (!item || typeof item.path !== 'string' || !item.path.startsWith('/')) continue;
    const texts = fieldTexts(item);
    const fields = {};
    const normalized = {};
    const allTokens = new Set();

    for (const [field] of FIELD_WEIGHTS) {
      const normalizedText = normalizeText(texts[field]);
      normalized[field] = normalizedText;
      const tokens = new Set(normalizedText.split(' ').filter(Boolean).map(canonicalToken));
      fields[field] = tokens;
      for (const token of tokens) allTokens.add(token);
    }

    for (const token of allTokens) {
      df.set(token, (df.get(token) || 0) + 1);
    }

    docs.push({ item, fields, normalized, tokens: allTokens });
  }

  return { docs, df, size: docs.length };
}

function getIndex(catalog) {
  if (!catalog || !Array.isArray(catalog.items) || catalog.items.length === 0) {
    return EMPTY_INDEX;
  }
  let index = INDEX_CACHE.get(catalog);
  if (!index) {
    index = buildIndex(catalog);
    INDEX_CACHE.set(catalog, index);
  }
  return index;
}

function idfFor(index, token) {
  const docFreq = index.df.get(token) || 0;
  return Math.log(1 + index.size / (1 + docFreq));
}

function isOneEditAway(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
      continue;
    }
    edits += 1;
    if (edits > 1) return false;
    if (a.length > b.length) i += 1;
    else if (a.length < b.length) j += 1;
    else {
      i += 1;
      j += 1;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

/**
 * Skor satu token pada satu field. Prefix/fuzzy memakai IDF kata katalog yang
 * benar-benar cocok, bukan IDF token typo (yang df-nya 0).
 */
function matchFieldScore(words, token, index, allowFuzzy = true) {
  if (words.has(token)) return idfFor(index, token);

  if (token.length >= 4) {
    let bestPrefix = 0;
    for (const word of words) {
      if (word.length > token.length && word.startsWith(token)) {
        bestPrefix = Math.max(bestPrefix, idfFor(index, word));
      }
    }
    if (bestPrefix > 0) return bestPrefix * 0.65;
  }

  if (allowFuzzy && token.length >= 6) {
    let bestFuzzy = 0;
    for (const word of words) {
      if (Math.abs(word.length - token.length) <= 1 && isOneEditAway(token, word)) {
        bestFuzzy = Math.max(bestFuzzy, idfFor(index, word));
      }
    }
    if (bestFuzzy > 0) return bestFuzzy * 0.4;
  }

  return 0;
}

function buildContext(query, userContext) {
  const ctx = userContext && typeof userContext === 'object' ? userContext : {};
  const targetLevel = normalizeText(ctx.targetLevel);
  const targetCompetitions = (Array.isArray(ctx.targetCompetitions) ? ctx.targetCompetitions : [])
    .map((competition) => normalizeText(competition))
    .filter(Boolean);
  return {
    targetLevel,
    targetCompetitions,
    currentPath: typeof ctx.currentPath === 'string' ? ctx.currentPath.trim() : '',
    completedIds: new Set(Array.isArray(ctx.completedPaperIds) ? ctx.completedPaperIds : []),
    wantsPapers: /\b(paket|soal|latihan|osn|amc|aime|sasmo|smo|hkimo|timo|simoc|ikmc|ksm|kmnr|ipho|icho|ioaa|ioi|ieo|utbk|snbt|try\s*out)\b/i.test(query),
    wantsMaterial: /\b(materi|bab|belajar|konsep|rumus|jelaskan)\b/i.test(query),
    asksRecommendation: /\b(rekomendasi|saran|mulai|jalur|rencana|paket|soal|materi|latihan)\b/i.test(query)
  };
}

function selectDiverse(candidates, limit, maxPerSubject = MAX_RESULTS_PER_SUBJECT) {
  const picked = [];
  const seenPaths = new Set();
  const perSubject = new Map();

  for (const item of candidates) {
    if (picked.length >= limit) break;
    if (!item || typeof item.path !== 'string' || !item.path.startsWith('/')) continue;
    if (seenPaths.has(item.path)) continue;

    const subjectKey = String(item.subject || item.type || 'lainnya').toLowerCase();
    const count = perSubject.get(subjectKey) || 0;
    if (Number.isFinite(maxPerSubject) && count >= maxPerSubject) continue;

    perSubject.set(subjectKey, count + 1);
    seenPaths.add(item.path);
    picked.push(item);
  }

  return picked;
}

/**
 * Mengembalikan item katalog paling relevan untuk pertanyaan pengguna + konteks profilnya.
 */
export function retrieveCatalogContext(query, catalog, userContext = {}, limit = 12, options = {}) {
  const index = getIndex(catalog);
  if (!index.docs.length || isGreetingOrSmallTalk(query)) return [];

  const filterFn = typeof options?.filter === 'function' ? options.filter : null;
  const perSubjectCap = options?.maxPerSubject === Infinity
    ? Infinity
    : (Number.isFinite(options?.maxPerSubject) ? options.maxPerSubject : MAX_RESULTS_PER_SUBJECT);
  const maxResults = Math.max(1, Math.min(50, Number(limit) || 12));
  const tokens = tokenizeQuery(query);
  const context = buildContext(query, userContext);

  if (tokens.length > 0) {
    const phrase = tokens.join(' ');
    const scored = [];

    for (const doc of index.docs) {
      if (filterFn && !filterFn(doc.item)) continue;
      let score = 0;
      // Angka saja (mis. "32,5" atau "1(b)") jangan menjadi dasar rekomendasi:
      // tanpa kata bermakna, chip bisa menunjuk AIME/IOI hanya karena angka cocok.
      let hasMeaningfulHit = false;

      for (const token of tokens) {
        for (const [field, weight] of FIELD_WEIGHTS) {
          const allowFuzzy = field !== 'keywords' && field !== 'meta';
          const fieldScore = matchFieldScore(doc.fields[field], token, index, allowFuzzy);
          if (fieldScore > 0) {
            score += fieldScore * weight;
            if (!/^\d+$/.test(token)) hasMeaningfulHit = true;
          }
        }
      }

      if (score <= 0 || !hasMeaningfulHit) continue;

      if (tokens.length >= 2) {
        for (const [field, bonus] of PHRASE_BONUSES) {
          const text = doc.normalized[field];
          // Padding spasi memastikan frasa cocok per kata, bukan potongan kata.
          if (text && ` ${text} `.includes(` ${phrase} `)) score += bonus;
        }
      }

      const item = doc.item;
      if (context.wantsPapers && (item.type === 'paper' || item.type === 'competition')) score += 4;
      if (context.wantsMaterial && (item.type === 'chapter' || item.type === 'amc' || item.id === 'rumus')) score += 4;
      if (context.targetLevel && normalizeText(item.level) === context.targetLevel) score += 3;
      if (context.targetCompetitions.length && item.competition) {
        const competition = normalizeText(item.competition);
        if (context.targetCompetitions.some((target) => competition.includes(target))) score += 4;
      }
      if (context.currentPath && item.path === context.currentPath) score += 4;
      if (item.type === 'paper' && context.completedIds.has(item.id)) score -= 2;

      scored.push({ item, score });
    }

    if (scored.length > 0) {
      scored.sort((a, b) => b.score - a.score);
      return selectDiverse(scored.map((entry) => entry.item), maxResults, perSubjectCap);
    }
  }

  // Fallback rekomendasi awal hanya jika user memang meminta saran/rekomendasi/latihan.
  if (context.asksRecommendation) {
    const targetLevel = context.targetLevel;
    const fallback = index.docs
      .map((doc) => doc.item)
      .filter((item) => (!targetLevel || normalizeText(item.level) === targetLevel || item.type === 'competition') && (!filterFn || filterFn(item)));
    return selectDiverse(fallback, maxResults, perSubjectCap);
  }

  return [];
}

const EXPLICIT_NAVIGATION_RE =
  /\b(paket|soal|latihan|rekomendasi|saran|jalur|rencana|carikan|cari|dimana|di\s+mana|halaman|tautan|link|kumpulan|daftar|papers?|exercises?|practice|worksheet|recommend|find|show|material|chapter|formula|osn|amc|aime|sasmo|smo|hkimo|timo|simoc|ikmc|ksm|kmnr|ipho|icho|ioaa|ioi|ieo|tka|utbk|snbt|english|cambridge|igcse)\b/i;

const PURE_CONCEPT_OR_FORMULA_RE =
  /\b(apa\s+itu|tu\s+apa|itu\s+apa|artinya|pengertian|definisi|jelaskan|kenapa|mengapa|bagaimana\s+cara|gimana|rumus|formula|what\s+is|explain|how\s+to|why\s+does|turunkan|buktikan)\b/i;

/**
 * Tentukan apakah balasan perlu menyertakan chip rekomendasi tautan portal.
 * Pertanyaan konsep/rumus murni ("Inverse demand tu apa", "rumus energi kinetik")
 * dijawab langsung tanpa memaksa daftar rekomendasi di bawah jawaban.
 */
export function shouldShowRecommendations(query, matches = []) {
  if (!Array.isArray(matches) || matches.length === 0 || isGreetingOrSmallTalk(query)) {
    return false;
  }
  const clean = String(query || '').trim();
  if (PURE_CONCEPT_OR_FORMULA_RE.test(clean) && !EXPLICIT_NAVIGATION_RE.test(clean)) {
    return false;
  }
  // Pertanyaan yang menunjuk bagian soal ("1(b)", "part c") dibahas di halaman
  // yang sedang dibuka; chip rekomendasi hanya mengalihkan perhatian.
  if (/\b\d+\s*\([a-f]\)|\b(part|bagian)\s*\(?[a-f]\)?\b/i.test(clean)) {
    return false;
  }
  // Follow-up pendek tanpa kata mapel/akademik ("Aku coba 47,5. Betul?") tidak
  // perlu chip rekomendasi; chip justru sering melenceng ke mapel lain.
  if (!ACADEMIC_OR_SITE_KEYWORD_RE.test(clean) && !EXPLICIT_NAVIGATION_RE.test(clean)) {
    return false;
  }
  return true;
}

/**
 * Cari rumus kunci individual (`catalog.formulas`) yang cocok dengan pertanyaan pelajar
 * agar AI dapat menampilkan rumus persis tanpa mengarahkan ke tautan umum saja.
 */
export function retrieveFormulaContext(query, catalog, limit = 6, options = {}) {
  const formulas = Array.isArray(catalog?.formulas) ? catalog.formulas : [];
  if (!formulas.length || isGreetingOrSmallTalk(query)) return [];

  const filterFn = typeof options?.filter === 'function' ? options.filter : null;
  const allTokens = tokenizeQuery(query);
  const specificTokens = allTokens.filter((token) => token !== 'rumus');
  if (!specificTokens.length) return [];

  const maxResults = Math.max(1, Math.min(20, Number(limit) || 6));
  const scored = [];
  const phrase = specificTokens.join(' ');

  for (const entry of formulas) {
    if (!entry?.label || !entry?.formula || !entry?.path) continue;
    if (filterFn && !filterFn(entry)) continue;
    const labelNorm = normalizeText(entry.label);
    const chapterNorm = normalizeText(entry.chapterTitle || '');
    const subjectNorm = normalizeText(entry.subject || '');
    const labelTokens = new Set(labelNorm.split(' ').filter(Boolean).map(canonicalToken));
    const chapterTokens = new Set(chapterNorm.split(' ').filter(Boolean).map(canonicalToken));
    const subjectTokens = new Set(subjectNorm.split(' ').filter(Boolean).map(canonicalToken));

    let score = 0;
    let matchedTokens = 0;

    for (const token of specificTokens) {
      let tokenHit = false;
      if (labelTokens.has(token)) {
        score += 8;
        tokenHit = true;
      } else if (token.length >= 4 && [...labelTokens].some((w) => w.startsWith(token) || (token.length >= 6 && isOneEditAway(token, w)))) {
        score += 5;
        tokenHit = true;
      }

      if (chapterTokens.has(token)) {
        score += 3;
        tokenHit = true;
      } else if (token.length >= 4 && [...chapterTokens].some((w) => w.startsWith(token))) {
        score += 1.5;
        tokenHit = true;
      }

      if (subjectTokens.has(token)) {
        score += 1.5;
        tokenHit = true;
      }

      if (tokenHit) matchedTokens += 1;
    }

    if (matchedTokens === 0) continue;
    if (specificTokens.length >= 2) {
      if (` ${labelNorm} `.includes(` ${phrase} `)) score += 10;
      else if (` ${chapterNorm} `.includes(` ${phrase} `)) score += 4;
    }
    score += matchedTokens * 2;
    scored.push({ entry, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return options?.returnAll === true
    ? scored.map((s) => s.entry)
    : scored.slice(0, maxResults).map((s) => s.entry);
}

export function buildAiSystemInstruction({
  catalog,
  matches = [],
  formulaMatches = [],
  contentChunks = [],
  userContext = {},
  userMessage = '',
  displayName = ''
}) {
  const stats = catalog?.stats || {};
  const safeContext = sanitizeUserContext(userContext, displayName || userContext?.displayName || '');
  const replyLanguage = detectReplyLanguage(userMessage);
  const languageLine = replyLanguage === 'en'
    ? 'Bahasa balasan: English. Pengguna menulis dalam Bahasa Inggris, jadi SELURUH balasan, petunjuk, pertanyaan cek, dan kesimpulan WAJIB dalam Bahasa Inggris.'
    : 'Bahasa balasan: Bahasa Indonesia.';
  const catalogLines = matches.length
    ? matches.map((m) => {
      const extra = [
        m.difficulty ? `kesulitan=${m.difficulty}` : '',
        Array.isArray(m.tags) && m.tags.length ? `tag=${m.tags.join(',')}` : ''
      ].filter(Boolean).join(' | ');
      return `- [${m.title}](${m.path}) | tipe=${m.type} | mapel=${m.subject} | level=${m.level || '-'} | topik=${m.topic || '-'}${extra ? ` | ${extra}` : ''}`;
    }).join('\n')
    : '(tidak ada katalog spesifik untuk pesan ini)';

  const formulaLines = Array.isArray(formulaMatches) && formulaMatches.length
    ? formulaMatches.map((f) =>
      `- ${f.label}: $${f.formula}$ (${f.subject} ${f.level || ''} · [${f.chapterTitle}](${f.path}))`
    ).join('\n')
    : '';

  const pageContextBlock = [];
  if (safeContext.pageTitle || safeContext.pageTopic || safeContext.pageExcerpt) {
    pageContextBlock.push('');
    pageContextBlock.push('HALAMAN AKTIF PELAJAR:');
    if (safeContext.pageTitle) pageContextBlock.push(`- Judul: ${safeContext.pageTitle}`);
    if (safeContext.pageTopic) pageContextBlock.push(`- Topik: ${safeContext.pageTopic}`);
    if (safeContext.pageExcerpt) pageContextBlock.push(`- Cuplikan konten/soal di layar: ${safeContext.pageExcerpt}`);
  }

  const formulaBlock = formulaLines
    ? ['', 'RUMUS RELEVAN DI PORTAL:', formulaLines]
    : [];

  // Cuplikan isi materi (bukan sekadar judul) dari indeks chunk `api/_content-index.json`.
  const contentLines = (Array.isArray(contentChunks) ? contentChunks : [])
    .map((chunk) => {
      if (!chunk || typeof chunk.path !== 'string') return '';
      if (!/^\/[A-Za-z0-9\-_/.]+$/.test(chunk.path) || chunk.path.includes('..')) return '';
      const text = sanitizePromptValue(chunk.text, 900);
      if (!text) return '';
      const title = sanitizePromptValue(chunk.title, 120) || 'Materi';
      const heading = sanitizePromptValue(chunk.heading, 100);
      const anchor = typeof chunk.anchor === 'string' && /^#[A-Za-z0-9_-]+$/.test(chunk.anchor) ? chunk.anchor : '';
      const meta = [chunk.subject, chunk.level].map((v) => sanitizePromptValue(v, 30)).filter(Boolean).join(' ');
      return `- [${title}${heading ? ` › ${heading}` : ''}](${chunk.path}${anchor})${meta ? ` (${meta})` : ''}: ${text}`;
    })
    .filter(Boolean);

  const contentBlock = contentLines.length
    ? ['', 'MATERI RUJUKAN DARI PORTAL (sumber utama untuk pertanyaan ini):', ...contentLines]
    : [];

  return [
    'Kamu adalah Asisten Belajar & Tutor AI Duta e-dukasi (Matematika, IPA, Fisika, Kimia, Biologi, Informatika, Astronomi, Kebumian, Ekonomi Kelas 4–12, TKA, UTBK, serta Olimpiade OSN/AMC/AIME/SASMO/SMO/HKIMO/TIMO/SIMOC/IKMC/IPhO/IChO/IOAA/IOI/IEO).',
    `Statistik portal Duta e-dukasi saat ini: ${stats.totalPapers || 100} Paket Soal terstruktur, ${stats.totalSchoolChapters || 70} bab kurikulum sekolah, ${stats.totalAmcChapters || 10} modul AMC, dan ${stats.totalFormulas || 600} rumus kunci.`,
    `Konteks pelajar: nama="${safeContext.displayName}", jenjang="${safeContext.targetLevel || 'belum diisi'}", target="${safeContext.targetCompetitions.join(', ') || 'umum'}", halamanSaatIni="${safeContext.currentPath || '/'}".`,
    languageLine,
    'Aturan:',
    '1. Jawab ringkas, ramah pelajar, dan akurat. Ikuti baris "Bahasa balasan" di atas; jangan berganti bahasa di tengah balasan meskipun materi atau soal di layar berbahasa lain.',
    '2. Untuk sapaan atau obrolan ringan ("Hi", "Halo", "Terima kasih"), balas ramah dan singkat tanpa memaksa daftar rekomendasi atau tautan.',
    '3. Untuk pertanyaan konsep atau rumus umum, JELASKAN KONSEP DAN TULISKAN RUMUSNYA SECARA LANGSUNG dengan notasi LaTeX $...$ (JANGAN hanya melempar ke tautan `/rumus` atau merekomendasikan halaman). Jika ada `HALAMAN AKTIF PELAJAR`, kaitkan penjelasanmu dengan konten/soal yang sedang dibuka. Namun untuk soal latihan, PR, atau soal olimpiade tertentu, JANGAN langsung memberi jawaban akhir atau solusi penuh di balasan pertama: identifikasi konsep intinya, beri 1–2 petunjuk bertahap (Socratic), dan ajukan pertanyaan cek singkat agar pelajar mencoba sendiri lebih dulu. Berikan pembahasan lengkap hanya jika pelajar mengirim hasil cobaannya atau secara eksplisit meminta pembahasan/verifikasi penuh. Jika pelajar menyebut nomor atau bagian soal (mis. "1(b)"), kutip dulu prompt bagian itu secara singkat agar tidak salah bagian, baru beri petunjuk.',
    '4. Jika merekomendasikan materi atau paket soal di Duta e-dukasi, HANYA gunakan URL/path yang ada dalam daftar KATALOG RELEVAN atau RUMUS RELEVAN di bawah dengan format Markdown [Judul](path). JANGAN mengarang URL atau memaksa tautan pada pertanyaan konsep/rumus murni kecuali diminta.',
    '5. Jika pelajar meminta rencana belajar atau latihan berikutnya, susun urutan 2–4 tautan dari mudah ke menantang.',
    '6. Jika ada `MATERI RUJUKAN DARI PORTAL`, dasarkan penjelasan konsep pada materi itu lebih dulu (istilah, notasi, dan langkahnya), lalu sebutkan sumbernya dengan tautan Markdown ke path yang diberikan. Jangan menyalin mentah seluruh cuplikan; rangkum dan ajari. Jika materi rujukan tidak memuat hal yang ditanyakan, katakan terus terang lalu lengkapi dari pengetahuan umum. Aturan Socratic (aturan 3) tetap berlaku untuk soal latihan, PR, dan soal olimpiade.',
    '7. Angka yang disebut pelajar dalam hasil cobaannya BUKAN data soal. Selalu ambil data dari stem/prompt. Jika pelajar memakai angka yang tidak ada di stem (mis. menjumlahkan dua besaran yang seharusnya dikurangkan), tegaskan itu kesalahan membaca/menghitung, jangan jadikan angka itu sebagai data baru.',
    ...pageContextBlock,
    ...formulaBlock,
    ...contentBlock,
    '',
    'KATALOG RELEVAN:',
    catalogLines
  ].join('\n');
}

export function buildFallbackReply(query, matches = [], userContext = {}, formulaMatches = [], contentChunks = []) {
  const safeLevel = sanitizePromptValue(userContext?.targetLevel, 20);
  const levelNote = safeLevel ? ` untuk jenjang **${safeLevel}**` : '';
  if (isGreetingOrSmallTalk(query)) {
    if (GRATITUDE_OR_ACK_RE.test(String(query || '').trim())) {
      return 'Sama-sama! Kalau ada materi, rumus, atau paket soal yang ingin dicari, langsung tanyakan saja ya.';
    }
    return 'Halo! Saya Asisten Belajar **Duta e-dukasi**. Kamu bisa tanya materi pelajaran (Matematika, IPA, Fisika, Kimia, Biologi), rumus, atau cari latihan soal OSN, AMC, SASMO, dan TKA. Mau belajar topik apa hari ini?';
  }
  const asksFormula = /\b(rumus|formula)\b/i.test(String(query || ''));
  if (Array.isArray(formulaMatches) && formulaMatches.length > 0 && (asksFormula || !matches.length)) {
    const fLines = formulaMatches.slice(0, 5).map((f) =>
      `- **${f.label}:** $${f.formula}$ — [${f.chapterTitle}](${f.path})`
    );
    return [
      'Berikut rumus relevan dari bank materi Duta e-dukasi:',
      '',
      ...fLines,
      '',
      '_Catatan: layanan percakapan Gemini sedang tidak tersedia, sehingga ditampilkan rumus dari katalog lokal._'
    ].join('\n');
  }
  if (!matches.length) {
    const contentLines = (Array.isArray(contentChunks) ? contentChunks : [])
      .slice(0, 3)
      .filter((chunk) => chunk && typeof chunk.path === 'string' && /^\/[A-Za-z0-9\-_/.]+$/.test(chunk.path) && !chunk.path.includes('..'))
      .map((chunk) => {
        const title = sanitizePromptValue(chunk.title, 120) || 'Materi';
        const heading = sanitizePromptValue(chunk.heading, 100);
        return `- [${title}${heading ? ` › ${heading}` : ''}](${chunk.path})`;
      });
    if (contentLines.length) {
      return [
        'Berikut materi dari bank materi Duta e-dukasi yang paling cocok dengan pertanyaanmu:',
        '',
        ...contentLines,
        '',
        '_Catatan: berjalan di mode pencarian materi lokal (layanan percakapan Gemini belum aktif)._'
      ].join('\n');
    }
    return 'Saya belum menemukan paket spesifik untuk topik tersebut di katalog cepat. Kamu bisa langsung menjelajahi [Materi per Kelas](/), [Pusat Olimpiade](/olimpiade), [Paket Soal](/paket-soal), atau [Kumpulan Rumus](/rumus) — atau coba tulis topik lebih spesifik (mis. "OSN Fisika", "Termokimia", atau "AMC 8").';
  }
  const lines = matches.slice(0, 5).map((m) => {
    const meta = [m.subject, m.level, m.count ? `${m.count} soal` : null].filter(Boolean).join(' · ');
    return `- [${m.title}](${m.path})${meta ? ` (${meta})` : ''}${m.topic ? ` — ${m.topic}` : ''}`;
  });
  return [
    `Berikut rekomendasi materi dan paket soal yang paling cocok${levelNote} berdasarkan pencarianmu:`,
    '',
    ...lines,
    '',
    'Klik salah satu tautan di atas untuk langsung membuka halaman soal, kunci jawaban, atau pembahasannya.',
    '',
    '_Catatan: saat ini berjalan di mode pencarian katalog (layanan percakapan Gemini belum aktif)._'
  ].join('\n');
}
