/**
 * Taksonomi tunggal Paket Soal Duta e-dukasi.
 *
 * Model lama mencampur tiga sumbu pada field `subject`/`competition`:
 * - mata pelajaran sekolah (mis. `fisika`),
 * - cabang olimpiade (mis. `olimpiade-fis`),
 * - jenis kegiatan (mis. `Latihan Kurikulum`, `Tes Masuk SMA IBC`).
 *
 * Modul ini memecahnya menjadi facet yang saling ortogonal tanpa mengubah satu pun
 * field lama pada 179 berkas paket: `subjectGroup`, `context`, `competitionId`,
 * `round`, `tags`, `difficulty`, `language`, dan `level`.
 *
 * Semua fungsi di sini murni (tidak memutasi input) dan deterministik, sehingga aman
 * dipakai oleh manifest generator, UI hub, maupun tes Node.
 */

// ---------------------------------------------------------------------------
// 1. Mata pelajaran (subject group)
// ---------------------------------------------------------------------------

/**
 * Group id sengaja memakai nama mata pelajaran, bukan id `subject` lama.
 * `legacySubjectIds` adalah satu-satunya jembatan ke data 179 paket yang sudah ada.
 */
export const SUBJECT_GROUPS = [
  { id: 'matematika', label: 'Matematika', legacySubjectIds: ['matematika', 'olimpiade-mat'] },
  { id: 'fisika', label: 'Fisika', legacySubjectIds: ['fisika', 'olimpiade-fis'] },
  { id: 'kimia', label: 'Kimia', legacySubjectIds: ['kimia', 'olimpiade-kim'] },
  { id: 'biologi', label: 'Biologi', legacySubjectIds: ['biologi', 'olimpiade-bio'] },
  { id: 'ipa', label: 'IPA (Sains Sekolah)', legacySubjectIds: ['ipa'] },
  { id: 'informatika', label: 'Informatika', legacySubjectIds: ['olimpiade-inf'] },
  { id: 'astronomi', label: 'Astronomi', legacySubjectIds: ['olimpiade-astro'] },
  { id: 'kebumian', label: 'Kebumian', legacySubjectIds: ['olimpiade-kebumian'] },
  { id: 'ekonomi', label: 'Ekonomi', legacySubjectIds: ['olimpiade-eko'] },
  { id: 'sains', label: 'Sains Terpadu (Olimpiade)', legacySubjectIds: ['olimpiade-sains'] }
];

// ---------------------------------------------------------------------------
// 2. Konteks pemakaian
// ---------------------------------------------------------------------------

/**
 * Konteks menjawab "paket ini dipakai untuk apa", terpisah dari kompetisi.
 * `internasional` khusus kurikulum internasional (Cambridge/IGCSE/Edexcel),
 * sedangkan olimpiade internasional (AMC, SASMO, ...) tetap `olimpiade`.
 */
export const CONTEXTS = [
  { id: 'sekolah', label: 'Sekolah / Kurikulum' },
  { id: 'olimpiade', label: 'Olimpiade & Kompetisi' },
  { id: 'tes-masuk', label: 'Tes Masuk' },
  { id: 'internasional', label: 'Kurikulum Internasional' }
];

// ---------------------------------------------------------------------------
// 3. Keluarga kompetisi / seri
// ---------------------------------------------------------------------------

/**
 * `aliases` adalah nilai `competition` lama yang dipetakan ke keluarga ini.
 * `rounds` berisi label babak yang dapat diturunkan dari alias kompetisi,
 * judul, atau slug paket (mis. "Heat Round", "Final Round", "OSN-K").
 *
 * `competitive: false` menandai seri non-kompetisi (kurikulum, tes masuk, UTBK,
 * Cambridge). Keluarga `lainnya` adalah jaring pengaman untuk data baru yang belum
 * punya alias; saat ini tidak ada paket yang jatuh ke sana.
 */
export const COMPETITION_FAMILIES = [
  {
    id: 'osn',
    label: 'OSN / OSK',
    aliases: ['OSN-K', 'OSN-P', 'OSN'],
    context: 'olimpiade',
    path: '/olimpiade/osn',
    rounds: [
      { id: 'osnk', label: 'OSN-K', aliases: ['OSN-K', 'Kabupaten/Kota'] },
      { id: 'osnp', label: 'OSN-P', aliases: ['OSN-P', 'Provinsi'] },
      { id: 'nasional', label: 'Nasional', aliases: ['OSN'] }
    ]
  },
  {
    id: 'pembinaan-osn',
    label: 'Seri Pembinaan OSN',
    aliases: ['Seri Pembinaan OSN'],
    context: 'olimpiade',
    path: '/olimpiade/pembinaan',
    rounds: [
      { id: 'basic-1', label: 'Basic 1', aliases: ['Basic 1'] },
      { id: 'basic-2', label: 'Basic 2', aliases: ['Basic 2'] },
      { id: 'intermediate-1', label: 'Intermediate 1', aliases: ['Intermediate 1'] },
      { id: 'intermediate-2', label: 'Intermediate 2', aliases: ['Intermediate 2'] },
      { id: 'advanced-1', label: 'Advanced 1', aliases: ['Advanced 1'] },
      { id: 'advanced-2', label: 'Advanced 2', aliases: ['Advanced 2'] },
      { id: 'expert-1', label: 'Expert 1', aliases: ['Expert 1'] },
      { id: 'expert-2', label: 'Expert 2', aliases: ['Expert 2'] },
      { id: 'elite', label: 'Elite Olympiad', aliases: ['Elite Olympiad'] }
    ]
  },
  {
    id: 'sasmo',
    label: 'SASMO',
    aliases: ['SASMO'],
    context: 'olimpiade',
    path: '/olimpiade/sasmo',
    rounds: []
  },
  {
    id: 'simoc',
    label: 'SIMOC',
    aliases: ['SIMOC'],
    context: 'olimpiade',
    path: '/olimpiade/simoc',
    rounds: []
  },
  {
    id: 'timo',
    label: 'TIMO',
    aliases: ['TIMO'],
    context: 'olimpiade',
    path: '/olimpiade/timo',
    rounds: [
      { id: 'heat', label: 'Heat Round', aliases: ['Heat Round'] },
      { id: 'final', label: 'Final Round', aliases: ['Final Round'] }
    ]
  },
  {
    id: 'hkimo',
    label: 'HKIMO',
    aliases: ['HKIMO'],
    context: 'olimpiade',
    path: '/olimpiade/hkimo',
    rounds: [
      { id: 'heat', label: 'Heat Round', aliases: ['Heat Round'] },
      { id: 'final', label: 'Final Round', aliases: ['Final Round'] }
    ]
  },
  {
    id: 'amo',
    label: 'AMO',
    aliases: ['AMO'],
    context: 'olimpiade',
    path: '/olimpiade/amo',
    rounds: []
  },
  {
    id: 'smo',
    label: 'SMO (Singapore)',
    aliases: ['SMO'],
    context: 'olimpiade',
    path: '/olimpiade/smo',
    rounds: [{ id: 'first-round', label: 'First Round', aliases: ['First Round'] }]
  },
  {
    id: 'amc',
    label: 'AMC 8 / 10 / 12',
    aliases: ['AMC 8', 'AMC 10', 'AMC 12'],
    context: 'olimpiade',
    path: '/olimpiade/amc',
    rounds: []
  },
  {
    id: 'aime',
    label: 'AIME',
    aliases: ['AIME'],
    context: 'olimpiade',
    path: '/olimpiade/amc',
    rounds: []
  },
  {
    id: 'ikmc',
    label: 'IKMC / Kangaroo',
    aliases: ['IKMC', 'Kangaroo'],
    context: 'olimpiade',
    path: '/olimpiade/ikmc',
    rounds: []
  },
  {
    id: 'kmnr',
    label: 'KMNR',
    aliases: ['KMNR'],
    context: 'olimpiade',
    path: '/olimpiade/kmnr',
    rounds: [{ id: 'penyisihan', label: 'Penyisihan', aliases: ['Penyisihan'] }]
  },
  {
    id: 'ksm',
    label: 'KSM',
    aliases: ['KSM'],
    context: 'olimpiade',
    path: '/olimpiade/ksm',
    rounds: [
      { id: 'kabupaten-kota', label: 'Kabupaten/Kota', aliases: ['Kabupaten/Kota'] },
      { id: 'nasional', label: 'Nasional', aliases: ['Nasional'] }
    ]
  },
  {
    id: 'imso',
    label: 'IMSO',
    aliases: ['IMSO'],
    context: 'olimpiade',
    path: '/olimpiade/imso',
    rounds: []
  },
  {
    id: 'asmopss',
    label: 'ASMOPSS',
    aliases: ['ASMOPSS'],
    context: 'olimpiade',
    path: '/olimpiade/asmopss',
    rounds: []
  },
  {
    id: 'kompetisi-nasional',
    label: 'Kompetisi Nasional',
    aliases: ['OMVN', 'KOM', 'OMITS', 'OPTIKA', 'PASIAD', 'LIMAS'],
    context: 'olimpiade',
    path: '/olimpiade/kompetisi-nasional',
    rounds: [{ id: 'penyisihan', label: 'Penyisihan', aliases: ['Penyisihan'] }]
  },
  {
    id: 'cemc',
    label: 'CEMC (Waterloo)',
    aliases: ['CEMC', 'Gauss', 'Pascal', 'Cayley', 'Fermat', 'Euclid'],
    context: 'olimpiade',
    path: '/olimpiade/cemc',
    rounds: []
  },
  {
    id: 'bcc',
    label: 'Beaver Computing Challenge (BCC)',
    aliases: ['BCC'],
    context: 'olimpiade',
    path: '/olimpiade/cemc',
    rounds: []
  },
  {
    id: 'kurikulum',
    label: 'Latihan Kurikulum',
    aliases: ['Latihan Kurikulum', 'Matematika SMA', 'Fisika SMA', 'Kimia SMA', 'Biologi SMA', 'ASAS SMA', 'IPA SMP'],
    context: 'sekolah',
    competitive: false,
    rounds: []
  },
  {
    id: 'utbk',
    label: 'UTBK / SNBT',
    aliases: ['UTBK / SNBT'],
    context: 'tes-masuk',
    competitive: false,
    rounds: []
  },
  {
    id: 'tes-masuk-ibc',
    label: 'Tes Masuk SMA IBC',
    aliases: ['Tes Masuk SMA IBC'],
    context: 'tes-masuk',
    competitive: false,
    rounds: []
  },
  {
    id: 'cambridge',
    label: 'Cambridge / IGCSE',
    aliases: ['Cambridge IGCSE 0580', 'IGCSE Biology'],
    context: 'internasional',
    competitive: false,
    rounds: []
  },
  // Kompetisi internasional yang sumbernya sudah dikonversi menjadi paket soal.
  // Tambahkan keluarga baru di sini hanya saat paket pertamanya benar-benar ada,
  // agar tidak ada kosakata facet yang mati (dijaga tests/paperTaxonomy.test.js).
  {
    id: 'ioaa',
    label: 'IOAA',
    aliases: ['IOAA'],
    context: 'olimpiade',
    path: '/olimpiade/ioaa',
    rounds: []
  },
  {
    id: 'ipho',
    label: 'IPhO',
    aliases: ['IPhO'],
    context: 'olimpiade',
    path: '/olimpiade/ipho',
    rounds: []
  },
  {
    id: 'ieo',
    label: 'IEO',
    aliases: ['IEO'],
    context: 'olimpiade',
    path: '/olimpiade/ieo',
    rounds: []
  },
  {
    id: 'ioi',
    label: 'IOI',
    aliases: ['IOI'],
    context: 'olimpiade',
    path: '/olimpiade/ioi',
    rounds: []
  },
  {
    id: 'icho',
    label: 'IChO',
    aliases: ['IChO'],
    context: 'olimpiade',
    path: '/olimpiade/icho',
    rounds: []
  },
  {
    id: 'lainnya',
    label: 'Lainnya',
    aliases: [],
    context: 'sekolah',
    competitive: false,
    fallback: true,
    rounds: []
  }
];

// ---------------------------------------------------------------------------
// 4. Tag topik
// ---------------------------------------------------------------------------

/**
 * Kosakata tag berkelompok. Setiap tag punya `keywords` (regex pada teks yang
 * sudah dinormalisasi) yang dipakai untuk menurunkan tag dari `topic`, `title`,
 * `slug`, dan `relatedChapterIds`.
 *
 * Catatan kosakata: "laju reaksi/kinetika" dilipat ke `kesetimbangan` karena
 * kosakata tetap yang disepakati tidak memuat tag kinetika tersendiri.
 */
export const TOPIC_TAGS = {
  matematika: [
    {
      id: 'bilangan',
      label: 'Bilangan & Aritmetika',
      keywords: [
        /\bbilangan\b|\bpecahan\b|\bdesimal\b|\bpersen|\bkpk\b|\bfpb\b|\bprima\b|\bfaktor\b|\bkelipatan\b|\bsisa\b|\bmodulo\b|\bberpangkat\b|\beksponen\b|\blogaritma\b|\bbarisan\b|\bderet\b|\bpola\b|number theory|arithmetic|divisibility|remainder|divisor|prime|last digit|sequence|pattern|fraction|decimal|ratio|proportion|percent|integer|digit/
      ]
    },
    {
      id: 'aljabar',
      label: 'Aljabar & Fungsi',
      keywords: [
        /\baljabar\b|\bpersamaan\b|\bpertidaksamaan\b|\bspldv\b|\bspltv\b|\bfungsi\b|\bkuadrat\b|\bpolinomial\b|\btrigonometri\b|\bvektor\b|\bmatriks\b|\binvers\b|\bbarisan\b|\bderet\b|algebra|equation|inequality|function|quadratic|polynomial|trigonometry|vector|matrix|linear/
      ]
    },
    {
      id: 'geometri',
      label: 'Geometri',
      keywords: [
        /\bgeometri\b|\bbangun\b|\bsudut\b|\bsegitiga\b|\bpersegi\b|\bkeliling\b|\bluas\b|\bvolume\b|\bkubus\b|\bbalok\b|\btabung\b|\bkerucut\b|\bbola\b|pythagoras|kesebangunan|kekongruenan|lingkaran|transformasi|koordinat|garis lurus|bangun ruang|bangun datar|geometry|triangle|angle|area|perimeter|volume|cube|circle|coordinate|congruen|similar|mensuration|bearing|polygon/
      ]
    },
    {
      id: 'kombinatorika',
      label: 'Kombinatorika & Logika',
      keywords: [
        /kombinatorika|pencacahan|permutasi|kombinasi|faktorial|kombinatorik|combinatoric|counting|permutation|combination|factorial|pigeonhole|cryptarithm|logical thinking|logika/
      ]
    },
    {
      id: 'peluang',
      label: 'Peluang & Statistika',
      keywords: [
        /peluang|probabilitas|probability|statistik|statistics|\bdata\b|diagram|piktogram|rata rata|\bmean\b|\bmedian\b|\bmodus\b|penyebaran|bivariat/
      ]
    },
    {
      id: 'kalkulus',
      label: 'Kalkulus',
      keywords: [/kalkulus|turunan|integral|\blimit\b|derivatif|calculus|derivative/]
    }
  ],
  fisika: [
    {
      id: 'mekanika',
      label: 'Mekanika',
      keywords: [
        /kinematika|\bgerak\b|gaya(?! (lorentz|magnet|coulomb))|newton|momentum|impuls|usaha|energi|fluida|tekanan|mekanika|dinamika|rotasi|kesetimbangan|gravitasi|massa jenis|density|kelajuan|kecepatan|percepatan|\bjarak\b|perpindahan|pesawat sederhana|elastisitas/
      ]
    },
    {
      id: 'listrik-magnet',
      label: 'Listrik & Magnet',
      keywords: [/listrik|magnet|coulomb|kapasitor|\bohm\b|kirchhoff|lorentz|faraday|induksi|elektro|rangkaian|\barus\b/]
    },
    {
      id: 'gelombang-optik',
      label: 'Gelombang & Optik',
      keywords: [/gelombang|bunyi|optik|cahaya|cermin|lensa|getaran|difraksi|interferensi|frekuensi|resonansi/]
    },
    {
      id: 'termodinamika',
      label: 'Termodinamika',
      keywords: [/suhu|kalor|termodinamika|pemuaian|asas black|gas ideal|wujud zat|fisika iklim|pemanasan global/]
    },
    {
      id: 'fisika-modern',
      label: 'Fisika Modern',
      keywords: [/fisika modern|radioaktivitas|radioaktif|kuantum|relativitas|nuklir|\batom\b|atomic|inti atom|foton|efek fotolistrik/]
    }
  ],
  kimia: [
    {
      id: 'stoikiometri',
      label: 'Stoikiometri',
      keywords: [/stoikiometri|\bmol\b|molaritas|konsentrasi|hukum dasar|pereaksi|hasil reaksi|\bkadar\b|larutan|sifat koligatif/]
    },
    {
      id: 'struktur-ikatan',
      label: 'Struktur Atom & Ikatan',
      keywords: [
        /ikatan|struktur atom|struktur molekul|struktur kristal|periodik|periodicity|periodic|vsepr|hibridisasi|\batom\b|atomic|molekul|molecule|unsur|senyawa|campuran|isotop|\bions?\b|konfigurasi elektron|tabel periodik|gas mulia/
      ]
    },
    {
      id: 'termokimia',
      label: 'Termokimia',
      keywords: [/termokimia|entalpi|kalorimetri|hess|energi ikatan|eksoterm|endoterm/]
    },
    {
      id: 'kesetimbangan',
      label: 'Kesetimbangan & Kinetika',
      keywords: [/kesetimbangan|equilibrium|le chatelier|\bkc\b|\bkp\b|laju reaksi|kinetika|orde reaksi/]
    },
    {
      id: 'asam-basa',
      label: 'Asam-Basa',
      keywords: [/\basam\b|\bbasa\b|\bph\b|buffer|hidrolisis|indikator|titrasi|acids?|bases?/]
    },
    {
      id: 'redoks-elektrokimia',
      label: 'Redoks & Elektrokimia',
      keywords: [/redoks|redox|elektrokimia|sel volta|elektrolisis|oksidasi|reduksi|bilangan oksidasi|korosi|baterai/]
    },
    {
      id: 'kimia-organik',
      label: 'Kimia Organik',
      keywords: [/organik|organic|karbon|carbon|makromolekul|alkana|alkena|alkuna|polimer|polymer|benzena|gugus fungsi|senyawa karbon/]
    }
  ],
  biologi: [
    {
      id: 'sel',
      label: 'Sel & Bioproses',
      keywords: [/\bsel\b|\bcells?\b|membran|organel|jaringan|bioproses|sitoplasma|mitokondria|kloroplas|difusi|osmosis/]
    },
    {
      id: 'genetika',
      label: 'Genetika & Hereditas',
      keywords: [/genetika|hereditas|mendel|\bgenes?\b|\bdna\b|\brna\b|pewarisan|pembelahan|kromosom|\balel\b|genotype|fenotip|inheritance|genetic/]
    },
    {
      id: 'fisiologi',
      label: 'Fisiologi',
      keywords: [
        /fisiologi|sistem organ|respirasi|ekskresi|sirkulasi|pencernaan|koordinasi|homeostasis|hormon|saraf|otot|rangka|tubuh|tumbuhan|hewan|anatomi|fotosintesis|metabolisme|pertumbuhan|perkembangan|reproduksi|imun|darah|jantung|\bparu\b|ginjal|kulit|indera|pancaindra|physiology|organ system|excretion|respiration|circulation|digestion|animal/
      ]
    },
    {
      id: 'ekologi',
      label: 'Ekologi & Keanekaragaman',
      keywords: [
        /ekologi|ekosistem|lingkungan|keanekaragaman|klasifikasi|taksonomi|food chain|food web|biodiversity|classification|taxonomy|populasi|komunitas|simbiosis|siklus air|pencemaran|konservasi|ecology|ecosystem/
      ]
    },
    {
      id: 'evolusi',
      label: 'Evolusi',
      keywords: [/\bevolusi\b|\bevolution\b|seleksi alam|natural selection|spesiasi|homologi|analogi/]
    },
    {
      id: 'bioteknologi',
      label: 'Bioteknologi & Mikrobiologi',
      keywords: [
        /bioteknologi|biotechnology|virus|bakteri|bacteria|protista|protist|mikroorganisme|jamur|fungi|fermentasi|kloning|rekayasa genetika|kultur jaringan|antibiotik|vaksin/
      ]
    }
  ],
  informatika: [
    {
      id: 'algoritma',
      label: 'Algoritma & Pemrograman',
      keywords: [/algoritma|pseudocode|pemrograman|program|logika|analitik|kompleksitas|iterasi|rekursi|sorting|searching/]
    },
    {
      id: 'struktur-data',
      label: 'Struktur Data',
      keywords: [/struktur data|array|larik|\bstack\b|\bqueue\b|linked list|senarai|pohon|tree|hash|heap/]
    },
    {
      id: 'graf',
      label: 'Graf & Pohon',
      keywords: [/\bgraf\b|graph|pohon|tree|lintasan|jalur|dijkstra|\bbfs\b|\bdfs\b|simpul|\bedge\b/]
    },
    {
      id: 'berpikir-komputasional',
      label: 'Berpikir Komputasional',
      keywords: [
        /berpikir komputasional|computational|komputasi|\bbcc\b|beaver|dekomposisi|abstraksi|pengenalan pola|pemodelan/
      ]
    }
  ],
  astronomi: [
    {
      id: 'mekanika-langit',
      label: 'Mekanika Langit',
      keywords: [/kepler|orbit|mekanika langit|gravitasi/]
    },
    {
      id: 'astrofisika',
      label: 'Astrofisika',
      keywords: [/bintang|magnitudo|radiasi|benda hitam|astrofisika|matahari|galaksi|nebula|supernova|spektrum|\bfusi\b/]
    },
    {
      id: 'observasi',
      label: 'Observasi Astronomi',
      keywords: [/paralaks|bola langit|teleskop|koordinat langit|azimut|ekliptika|fase bulan/]
    }
  ],
  kebumian: [
    {
      id: 'geologi',
      label: 'Geologi',
      keywords: [/geologi|batuan|stratigrafi|tektonik|lempeng|seismologi|gempa|vulkan|mineral|fosil|tanah/]
    },
    {
      id: 'meteorologi',
      label: 'Meteorologi & Iklim',
      keywords: [/meteorologi|cuaca|iklim|atmosfer|pemanasan global|angin|hujan|awan|suhu udara/]
    },
    {
      id: 'oseanografi',
      label: 'Oseanografi',
      keywords: [/oseanografi|laut|samudra|arus air|gelombang laut|pasang surut|salinitas/]
    },
    {
      id: 'astronomi-bumi',
      label: 'Astronomi Bumi',
      keywords: [/planetologi|tata surya|bumi|bulan|gerhana|rotasi bumi|revolusi bumi|kutub|magnetik bumi|planet/]
    }
  ],
  ekonomi: [
    {
      id: 'mikro',
      label: 'Mikroekonomi',
      keywords: [/mikro|permintaan|penawaran|elastisitas|pasar|biaya produksi|harga|konsumen|produsen|utilitas/]
    },
    {
      id: 'makro',
      label: 'Makroekonomi',
      keywords: [
        /makro|\bpdb\b|inflasi|pengganda|pertumbuhan ekonomi|kebijakan moneter|kebijakan fiskal|pengangguran|neraca pembayaran|perdagangan internasional/
      ]
    },
    {
      id: 'keuangan',
      label: 'Keuangan & Akuntansi',
      keywords: [/keuangan|akuntansi|investasi|pinjaman|bunga|laporan keuangan|anggaran|pajak|kredit|bank/]
    }
  ]
};

/**
 * Paket terpadu (IPA sekolah dan sains olimpiade) boleh memakai tag dari
 * beberapa rumpun sekaligus.
 */
export const SUBJECT_TAG_GROUPS = {
  matematika: ['matematika'],
  fisika: ['fisika'],
  kimia: ['kimia'],
  biologi: ['biologi'],
  ipa: ['fisika', 'kimia', 'biologi', 'astronomi', 'kebumian'],
  informatika: ['informatika'],
  astronomi: ['astronomi'],
  kebumian: ['kebumian'],
  ekonomi: ['ekonomi'],
  sains: ['fisika', 'kimia', 'biologi', 'astronomi', 'kebumian']
};

/** Urutan tag global yang dipakai untuk output deterministik. */
const TAG_ORDER = new Map();
for (const groupTags of Object.values(TOPIC_TAGS)) {
  for (const tag of groupTags) {
    if (!TAG_ORDER.has(tag.id)) TAG_ORDER.set(tag.id, TAG_ORDER.size);
  }
}

const VALID_TAG_IDS = new Set(TAG_ORDER.keys());

// ---------------------------------------------------------------------------
// 5. Kesulitan
// ---------------------------------------------------------------------------

/**
 * Skor = rata-rata poin per butir + bonus konteks + bonus jenjang.
 * Bonus konteks: olimpiade +1.5, internasional +0.75, tes-masuk +0.5.
 * Bonus jenjang: SMA +0.5, SMP +0.25.
 * Ambang dipilih agar paket kurikulum 1 poin/butir berada di `dasar`, paket
 * olimpiade pilihan ganda 1 poin/butir di `lanjut`, dan paket olimpiade esai
 * (>= 4 poin/butir) di `olimpiade`. Override per paket tersedia di bawah.
 */
export const DIFFICULTY_BANDS = [
  { id: 'dasar', label: 'Dasar', minScore: 0, maxScore: 2 },
  { id: 'menengah', label: 'Menengah', minScore: 2, maxScore: 3 },
  { id: 'lanjut', label: 'Lanjut', minScore: 3, maxScore: 4.5 },
  { id: 'olimpiade', label: 'Olimpiade', minScore: 4.5, maxScore: null }
];

const PEMBINAAN_TIER_DIFFICULTY = {
  'basic-1': 'dasar',
  'basic-2': 'dasar',
  'intermediate-1': 'menengah',
  'intermediate-2': 'menengah',
  'advanced-1': 'lanjut',
  'advanced-2': 'lanjut',
  'expert-1': 'lanjut',
  'expert-2': 'lanjut',
  elite: 'olimpiade'
};

// ---------------------------------------------------------------------------
// 6. Bahasa
// ---------------------------------------------------------------------------

export const LANGUAGES = [
  { id: 'id', label: 'Bahasa Indonesia' },
  { id: 'en', label: 'English' },
  { id: 'bilingual', label: 'Dwibahasa (ID / EN)' }
];

// ---------------------------------------------------------------------------
// 7. Override per paket
// ---------------------------------------------------------------------------

/**
 * Hanya dipakai bila derivasi otomatis salah. Kunci harus sama dengan `id` paket
 * yang benar-benar ada; nilai facet yang tidak dikenal akan diabaikan, sedangkan
 * `round` eksplisit dipakai apa adanya (termasuk `null` untuk mengosongkan).
 *
 * - `hkimo-sec2-prep`: 150 butir campuran Practice 1–5, jauh lebih berat daripada
 *   paket HKIMO Heat/Final biasa yang menjadi acuan rumus.
 * - `ksm-kim-ma-2022`: 3 butir esai KSM tingkat kabupaten/kota; rata-rata poin
 *   tidak mencerminkan kedalaman materi.
 * - `ipa7-nasa-siklus-bintik-matahari`: fokusnya pengolahan data pengamatan
 *   Matahari, bukan tata surya umum; tag observasi lebih tepat.
 * - `ipa7-nasa-kutub-utara-magnetik`: kata "magnetik" pada judul adalah
 *   geomagnetisme, bukan listrik-magnet; tag mekanika + astronomi-bumi lebih tepat.
 * - `ipa9-edexcel-bio-genetics`: cakupan paket murni genetika/pewarisan, bukan
 *   bioteknologi; tag bawaan bab IPA terlalu luas.
 * - `aime-practice-set-1`: 15 soal jawaban bilangan AIME; metadata 1 poin/butir
 *   membuat rumus rata-rata meremehkan kedalamannya.
 */
export const PAPER_FACET_OVERRIDES = {
  'hkimo-sec2-prep': { difficulty: 'olimpiade' },
  'ksm-kim-ma-2022': { difficulty: 'olimpiade' },
  'ipa7-nasa-siklus-bintik-matahari': { tags: ['astrofisika', 'observasi'] },
  'ipa7-nasa-kutub-utara-magnetik': { tags: ['mekanika', 'astronomi-bumi'] },
  'ipa9-edexcel-bio-genetics': { tags: ['genetika'] },
  'aime-practice-set-1': { difficulty: 'olimpiade' }
};

// ---------------------------------------------------------------------------
// Internal maps & helpers
// ---------------------------------------------------------------------------

const SUBJECT_GROUP_BY_LEGACY = new Map();
for (const group of SUBJECT_GROUPS) {
  for (const legacyId of group.legacySubjectIds) SUBJECT_GROUP_BY_LEGACY.set(legacyId, group.id);
}

const FAMILY_BY_ID = new Map(COMPETITION_FAMILIES.map((family) => [family.id, family]));

const FAMILY_BY_ALIAS = new Map();
for (const family of COMPETITION_FAMILIES) {
  for (const alias of family.aliases) {
    const key = normalizeKey(alias);
    if (!FAMILY_BY_ALIAS.has(key)) FAMILY_BY_ALIAS.set(key, family);
  }
}

const FALLBACK_FAMILY = FAMILY_BY_ID.get('lainnya');

const SUBJECT_GROUP_IDS = new Set(SUBJECT_GROUPS.map((group) => group.id));
const CONTEXT_IDS = new Set(CONTEXTS.map((context) => context.id));
const DIFFICULTY_IDS = new Set(DIFFICULTY_BANDS.map((band) => band.id));
const LANGUAGE_IDS = new Set(LANGUAGES.map((language) => language.id));
const LEVELS = ['SD', 'SMP', 'SMA'];

/** Normalisasi teks untuk pencocokan: huruf kecil, tanpa aksen, tanpa tanda baca. */
export function normalizeKey(value) {
  return String(value ?? '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function toArray(value) {
  if (value === undefined || value === null) return null;
  if (Array.isArray(value)) return value;
  if (value instanceof Set) return [...value];
  return [value];
}

function matchesFacet(filterValue, actualValue) {
  const list = toArray(filterValue);
  if (list === null) return true;
  if (list.length === 0) return false;
  const actualValues = Array.isArray(actualValue) ? actualValue : [actualValue];
  const actualKeys = new Set(actualValues.map((value) => normalizeKey(value)));
  return list.some((value) => actualKeys.has(normalizeKey(value)));
}

function matchesNumber(filterValue, actualValue) {
  const list = toArray(filterValue);
  if (list === null) return true;
  if (list.length === 0) return false;
  const actual = Number(actualValue);
  if (!Number.isFinite(actual)) return false;
  return list.some((value) => Number(value) === actual);
}

function countItems(paper) {
  if (Number.isInteger(paper?.itemCount)) return paper.itemCount;
  if (!Array.isArray(paper?.questions)) return 0;
  return paper.questions.reduce((sum, question) => sum + (question?.parts?.length || 1), 0);
}

function levelOf(paper) {
  const grade = Number(paper?.grade);
  if (!Number.isFinite(grade)) return null;
  if (grade <= 6) return 'SD';
  if (grade <= 9) return 'SMP';
  return 'SMA';
}

function languageOf(paper) {
  const display = String(paper?.langDisplay || '').toUpperCase();
  const hasId = /\bID\b/.test(display);
  const hasEn = /\bEN\b/.test(display);
  if (display) {
    if (hasId && hasEn) return 'bilingual';
    if (hasEn) return 'en';
    if (hasId) return 'id';
  }
  if (paper?.lang === 'bilingual') return 'bilingual';
  if (paper?.lang === 'en') return 'en';
  return 'id';
}

/** Ekstrak tahun dari field, slug, atau judul (kompatibel dengan meta.extractPaperYear). */
function yearOf(paper) {
  if (Number.isInteger(paper?.year)) return paper.year;
  const matches = `${paper?.slug || ''} ${paper?.title || ''}`.match(/\b(20\d{2})\b/g);
  return matches && matches.length ? Number(matches[matches.length - 1]) : null;
}

function subjectGroupOf(paper) {
  return SUBJECT_GROUP_BY_LEGACY.get(paper?.subject) || 'sains';
}

function familyOf(paper) {
  return FAMILY_BY_ALIAS.get(normalizeKey(paper?.competition)) || FALLBACK_FAMILY;
}

function contextOfFamily(family, paper) {
  if (family && !family.fallback && CONTEXT_IDS.has(family.context)) return family.context;
  const track = String(paper?.track || '');
  if (track.startsWith('olimpiade')) return 'olimpiade';
  if (track === 'utbk-snbt') return 'tes-masuk';
  if (track === 'cambridge-style') return 'internasional';
  return 'sekolah';
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function roundOfFamily(family, paper) {
  if (!family || !Array.isArray(family.rounds) || family.rounds.length === 0) return null;

  const competitionKey = normalizeKey(paper?.competition);
  for (const round of family.rounds) {
    if (round.aliases.some((alias) => normalizeKey(alias) === competitionKey)) return round.label;
  }

  const haystack = normalizeKey([paper?.title, paper?.topic, paper?.slug].filter(Boolean).join(' '));
  if (!haystack) return null;
  const candidates = family.rounds
    .flatMap((round) => round.aliases.map((alias) => ({ round, alias: normalizeKey(alias) })))
    .filter((candidate) => candidate.alias)
    .sort((a, b) => b.alias.length - a.alias.length);

  for (const candidate of candidates) {
    const pattern = new RegExp(`(^| )${escapeRegExp(candidate.alias)}( |$)`);
    if (pattern.test(haystack)) return candidate.round.label;
  }
  return null;
}

const INTERNATIONAL_OLYMPIAD_FAMILIES = new Set(['ipho', 'icho', 'ioaa', 'ioi', 'ieo']);

function difficultyOf(paper, context, level, family) {
  if (family && INTERNATIONAL_OLYMPIAD_FAMILIES.has(family.id)) {
    return 'olimpiade';
  }
  if (paper?.competition === 'Seri Pembinaan OSN') {
    const slug = String(paper?.slug || '');
    const tier = Object.keys(PEMBINAAN_TIER_DIFFICULTY).find((key) => slug.endsWith(key));
    if (tier) return PEMBINAAN_TIER_DIFFICULTY[tier];
  }

  const items = countItems(paper);
  const totalMarks = Number(paper?.totalMarks);
  const averageMarks = items > 0 && Number.isFinite(totalMarks) ? totalMarks / items : 1;
  const contextBonus =
    context === 'olimpiade' ? 1.5 : context === 'internasional' ? 0.75 : context === 'tes-masuk' ? 0.5 : 0;
  const levelBonus = level === 'SMA' ? 0.5 : level === 'SMP' ? 0.25 : 0;
  const score = averageMarks + contextBonus + levelBonus;

  const band = DIFFICULTY_BANDS.find((candidate) => candidate.maxScore === null || score < candidate.maxScore);
  return band ? band.id : 'menengah';
}

function deriveTags(paper, subjectGroup) {
  const tagGroups = SUBJECT_TAG_GROUPS[subjectGroup] || [subjectGroup];
  const text = normalizeKey(
    [paper?.topic, paper?.title, ...(paper?.relatedChapterIds || [])].filter(Boolean).join(' ')
  );
  const matched = [];
  for (const groupId of tagGroups) {
    for (const tag of TOPIC_TAGS[groupId] || []) {
      if (tag.keywords.some((keyword) => keyword.test(text))) matched.push(tag.id);
    }
  }
  return sortTags(matched);
}

function sortTags(tags) {
  return [...new Set(tags)]
    .filter((tag) => VALID_TAG_IDS.has(tag))
    .sort((a, b) => (TAG_ORDER.get(a) ?? 999) - (TAG_ORDER.get(b) ?? 999));
}

function fallbackTagFor(subjectGroup) {
  const tagGroups = SUBJECT_TAG_GROUPS[subjectGroup] || [subjectGroup];
  for (const groupId of tagGroups) {
    const first = (TOPIC_TAGS[groupId] || [])[0];
    if (first) return first.id;
  }
  return 'bilangan';
}

function searchTextOf(paper, facets) {
  return normalizeKey(
    [
      paper?.id,
      paper?.slug,
      paper?.title,
      paper?.topic,
      paper?.competition,
      paper?.track,
      paper?.grade !== undefined ? `kelas ${paper.grade}` : '',
      ...(paper?.relatedChapterIds || []),
      facets.competitionLabel,
      facets.subjectGroup,
      facets.context,
      facets.difficulty,
      facets.level,
      ...facets.tags
    ]
      .filter(Boolean)
      .join(' ')
  );
}

function searchTokensOf(filters) {
  const raw = filters?.search ?? filters?.q ?? '';
  return normalizeKey(raw).split(' ').filter(Boolean);
}

function idSetOf(value) {
  if (value === undefined || value === null) return null;
  if (value instanceof Set) return value;
  if (Array.isArray(value)) return new Set(value);
  return new Set([value]);
}

// ---------------------------------------------------------------------------
// 8. Normalizer
// ---------------------------------------------------------------------------

/**
 * Mengubah satu paket (penuh maupun entri manifest) menjadi facet ternormalisasi.
 * Input tidak pernah dimutasi.
 *
 * @param {object} paper
 * @returns {{
 *   subjectGroup: string,
 *   context: string,
 *   competitionId: string,
 *   competitionLabel: string,
 *   round: string|null,
 *   tags: string[],
 *   difficulty: string,
 *   language: string,
 *   level: string|null
 * }}
 */
export function normalizePaperFacets(paper) {
  if (!paper || typeof paper !== 'object') {
    throw new TypeError('normalizePaperFacets(paper) membutuhkan objek paket soal');
  }

  const override = PAPER_FACET_OVERRIDES[paper.id] || {};

  const subjectGroup = SUBJECT_GROUP_IDS.has(override.subjectGroup)
    ? override.subjectGroup
    : subjectGroupOf(paper);

  const overrideFamily = override.competitionId ? FAMILY_BY_ID.get(override.competitionId) : null;
  const family = overrideFamily || familyOf(paper);
  const context = CONTEXT_IDS.has(override.context) ? override.context : contextOfFamily(family, paper);
  const level = override.level && LEVELS.includes(override.level) ? override.level : levelOf(paper);

  const derivedTags = deriveTags(paper, subjectGroup);
  const overrideTags = Array.isArray(override.tags) ? sortTags(override.tags) : [];
  const tags = overrideTags.length > 0 ? overrideTags : derivedTags.length > 0 ? derivedTags : [fallbackTagFor(subjectGroup)];

  const language = LANGUAGE_IDS.has(override.language) ? override.language : languageOf(paper);
  const difficulty = DIFFICULTY_IDS.has(override.difficulty) ? override.difficulty : difficultyOf(paper, context, level, family);
  const round = override.round !== undefined ? override.round : roundOfFamily(family, paper);

  return {
    subjectGroup,
    context,
    competitionId: family.id,
    competitionLabel: family.label,
    round: round ?? null,
    tags,
    difficulty,
    language,
    level
  };
}

// ---------------------------------------------------------------------------
// 9. Filter, facet counts, sort, grouping
// ---------------------------------------------------------------------------

/**
 * Filter paket berdasarkan facet. Semua filter bersifat AND; nilai array pada
 * satu facet bersifat OR. Bahasa dicocokkan persis: paket `bilingual` tidak
 * dihitung sebagai `id` maupun `en`.
 *
 * Filter yang didukung: subjectGroup, context, competitionId, level, grade,
 * year, language, tag, difficulty, search, savedIds, completedIds. Filter lama
 * `subject`, `track`, dan `competition` tetap diterima agar pemanggil lama tidak rusak.
 */
export function filterPapers(papers, filters = {}) {
  if (!Array.isArray(papers)) return [];
  const active = filters || {};
  const searchTokens = searchTokensOf(active);
  const savedIds = idSetOf(active.savedIds ?? active.saved);
  const completedIds = idSetOf(active.completedIds ?? active.completed);

  return papers.filter((paper) => {
    if (!paper || typeof paper !== 'object') return false;

    if (!matchesFacet(active.subject, paper.subject)) return false;
    if (!matchesFacet(active.track, paper.track)) return false;
    if (!matchesFacet(active.competition, paper.competition)) return false;

    const facets = normalizePaperFacets(paper);
    if (!matchesFacet(active.subjectGroup, facets.subjectGroup)) return false;
    if (!matchesFacet(active.context, facets.context)) return false;
    if (!matchesFacet(active.competitionId, facets.competitionId)) return false;
    if (!matchesFacet(active.level, facets.level)) return false;
    if (!matchesFacet(active.language, facets.language)) return false;
    if (!matchesFacet(active.difficulty, facets.difficulty)) return false;
    if (!matchesFacet(active.tag, facets.tags)) return false;

    if (!matchesNumber(active.grade, paper.grade)) return false;
    if (!matchesNumber(active.year, yearOf(paper))) return false;

    if (savedIds && !savedIds.has(paper.id)) return false;
    if (completedIds && !completedIds.has(paper.id)) return false;

    if (searchTokens.length > 0) {
      const haystack = searchTextOf(paper, facets);
      if (!searchTokens.every((token) => haystack.includes(token))) return false;
    }

    return true;
  });
}

const FACET_DIMENSIONS = [
  { key: 'subjectGroup', values: SUBJECT_GROUPS.map((group) => group.id) },
  { key: 'context', values: CONTEXTS.map((context) => context.id) },
  { key: 'competitionId', values: COMPETITION_FAMILIES.map((family) => family.id) },
  { key: 'level', values: LEVELS },
  { key: 'grade', numeric: true },
  { key: 'year', numeric: true },
  { key: 'language', values: LANGUAGES.map((language) => language.id) },
  { key: 'difficulty', values: DIFFICULTY_BANDS.map((band) => band.id) },
  { key: 'tag', values: [...TAG_ORDER.keys()] }
];

/**
 * Hitung jumlah paket per nilai facet dengan perilaku facet standar: saat
 * menghitung satu dimensi, filter dimensi itu sendiri diabaikan, tetapi semua
 * filter lain (termasuk pencarian dan saved/completed) tetap diterapkan.
 *
 * Hasil selalu memuat seluruh nilai kosakata untuk dimensi tetap (termasuk 0),
 * sehingga UI dapat menampilkan opsi yang sedang kosong.
 */
export function computeFacetCounts(papers, filters = {}) {
  const list = Array.isArray(papers) ? papers : [];
  const active = filters || {};
  const result = {};

  for (const dimension of FACET_DIMENSIONS) {
    const otherFilters = { ...active };
    delete otherFilters[dimension.key];

    const subset = filterPapers(list, otherFilters);
    const counts = dimension.values ? Object.fromEntries(dimension.values.map((value) => [value, 0])) : {};

    for (const paper of subset) {
      if (dimension.numeric) {
        const value = dimension.key === 'year' ? yearOf(paper) : Number(paper.grade);
        if (Number.isFinite(value)) counts[value] = (counts[value] || 0) + 1;
        continue;
      }

      const facets = normalizePaperFacets(paper);
      if (dimension.key === 'tag') {
        for (const tag of facets.tags) counts[tag] = (counts[tag] || 0) + 1;
      } else {
        const value = facets[dimension.key];
        if (value !== null && value !== undefined) counts[value] = (counts[value] || 0) + 1;
      }
    }

    result[dimension.key] = counts;
  }

  return result;
}

export const SORT_OPTIONS = [
  { id: 'rekomendasi', label: 'Rekomendasi' },
  { id: 'terbaru', label: 'Terbaru' },
  { id: 'terlama', label: 'Terlama' },
  { id: 'judul', label: 'Judul A–Z' },
  { id: 'kelas-asc', label: 'Kelas Terendah' },
  { id: 'kelas-desc', label: 'Kelas Tertinggi' },
  { id: 'kesulitan-asc', label: 'Termudah' },
  { id: 'kesulitan-desc', label: 'Tersulit' },
  { id: 'soal-desc', label: 'Soal Terbanyak' }
];

const SORT_ALIASES = {
  default: 'rekomendasi',
  newest: 'terbaru',
  oldest: 'terlama',
  title: 'judul',
  'title-asc': 'judul',
  'year-desc': 'terbaru',
  'year-asc': 'terlama',
  'grade-asc': 'kelas-asc',
  'grade-desc': 'kelas-desc',
  'difficulty-asc': 'kesulitan-asc',
  'difficulty-desc': 'kesulitan-desc',
  'items-desc': 'soal-desc'
};

const DIFFICULTY_ORDER = new Map(DIFFICULTY_BANDS.map((band, index) => [band.id, index]));

function compareText(a, b) {
  return String(a || '').localeCompare(String(b || ''), 'id', { sensitivity: 'base' });
}

function compareNullable(a, b, direction) {
  const aNull = a === null || a === undefined || !Number.isFinite(Number(a));
  const bNull = b === null || b === undefined || !Number.isFinite(Number(b));
  if (aNull && bNull) return 0;
  if (aNull) return 1;
  if (bNull) return -1;
  return (Number(a) - Number(b)) * direction;
}

/**
 * Urutkan salinan daftar paket. `rekomendasi` mempertahankan urutan manifest;
 * semua opsi lain memakai tie-break judul + id agar deterministik.
 */
export function sortPapers(list, sortBy = 'rekomendasi') {
  const papers = Array.isArray(list) ? [...list] : [];
  const key = SORT_ALIASES[sortBy] || sortBy || 'rekomendasi';
  if (key === 'rekomendasi') return papers;

  const normalized = papers.map((paper) => ({ paper, facets: normalizePaperFacets(paper) }));
  const compare = (left, right) => {
    const a = left.paper;
    const b = right.paper;
    switch (key) {
      case 'judul':
        return compareText(a.title, b.title);
      case 'terbaru':
        return compareNullable(yearOf(a), yearOf(b), -1);
      case 'terlama':
        return compareNullable(yearOf(a), yearOf(b), 1);
      case 'kelas-asc':
        return compareNullable(a.grade, b.grade, 1);
      case 'kelas-desc':
        return compareNullable(a.grade, b.grade, -1);
      case 'kesulitan-asc':
        return compareNullable(DIFFICULTY_ORDER.get(left.facets.difficulty), DIFFICULTY_ORDER.get(right.facets.difficulty), 1);
      case 'kesulitan-desc':
        return compareNullable(DIFFICULTY_ORDER.get(left.facets.difficulty), DIFFICULTY_ORDER.get(right.facets.difficulty), -1);
      case 'soal-desc':
        return compareNullable(countItems(a), countItems(b), -1);
      default:
        return 0;
    }
  };

  normalized.sort((left, right) => {
    const primary = compare(left, right);
    if (primary !== 0) return primary;
    const byTitle = compareText(left.paper.title, right.paper.title);
    if (byTitle !== 0) return byTitle;
    return compareText(left.paper.id, right.paper.id);
  });

  return normalized.map((entry) => entry.paper);
}

/**
 * Kelompokkan paket per subject group dalam urutan `SUBJECT_GROUPS`.
 * Semua grup selalu dikembalikan agar bentuk hasil stabil.
 */
export function groupPapersBySubject(papers) {
  const list = Array.isArray(papers) ? papers : [];
  return SUBJECT_GROUPS.map((group) => {
    const grouped = list.filter((paper) => normalizePaperFacets(paper).subjectGroup === group.id);
    return {
      id: group.id,
      label: group.label,
      legacySubjectIds: [...group.legacySubjectIds],
      count: grouped.length,
      papers: grouped
    };
  });
}

/** Cari keluarga kompetisi berdasarkan id (untuk UI/tes). */
export function getCompetitionFamily(id) {
  return FAMILY_BY_ID.get(id) || null;
}
