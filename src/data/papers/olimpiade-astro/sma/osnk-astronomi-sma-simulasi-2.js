/**
 * Paket Soal Terstruktur: Simulasi OSN-K Astronomi SMA — Paket 2
 * Sumber: Kurasi asli Tim Akademik Duta e-dukasi (10 Pilihan Ganda @ 1 poin + 5 Isian Numerik @ 3 poin = 25 poin).
 */
const OK_PG = [{ code: 'A1', text: 'Jawaban pilihan ganda tepat sesuai pembahasan.' }];

export default {
  id: 'osnk-astro-sma-simulasi-2',
  slug: 'osnk-astronomi-sma-simulasi-2',
  subject: 'olimpiade-astro',
  grade: 11,
  track: 'olimpiade-sma',
  accessTier: 'free',
  topic:
    'Simulasi OSN-K Astronomi SMA: koordinat bola langit, hukum Kepler, magnitudo bintang, radiasi benda hitam, jarak bintang, mekanika orbit, rotasi dan waktu sideris, serta interpretasi data pengamatan',
  relatedChapterIds: [
    'ipa10-bab3-gerak-parabola-dan-melingkar',
    'ipa10-bab4-usaha-energi-dan-energi-terbarukan',
    'ipa11-bab1-dinamika-gerak-dan-hukum-newton',
    'sma10-bab4-trigonometri'
  ],
  lang: 'id',
  langDisplay: 'ID',
  competition: 'OSN-K',
  title: 'Simulasi OSN-K Astronomi SMA \u2014 Paket 2',
  totalMarks: 25,
  instructions:
    'Paket simulasi ini terdiri atas 15 soal orisinal tingkat OSN-K Astronomi SMA: 10 soal Pilihan Ganda pada Bagian A (masing-masing bernilai 1 poin) dan 5 soal Isian Numerik pada Bagian B (masing-masing bernilai 3 poin; total 25 poin). Gunakan $1\\ \\text{pc} = 3{,}26\\ \\text{tahun cahaya}$, $1\\ \\text{tahun} = 365{,}25\\ \\text{hari}$, konstanta Wien $b = 2{,}898 \\times 10^{-3}\\ \\text{m}\\cdot\\text{K}$, $T_\\odot = 5780\\ \\text{K}$, $R_\\oplus = 6371\\ \\text{km}$, dan $GM_\\oplus = 3{,}986 \\times 10^{14}\\ \\text{m}^3/\\text{s}^2$ bila diperlukan. Untuk soal Bagian B, tuliskan nilai numerik akhir dengan ketelitian satu angka di belakang koma.',
  source: {
    org: 'Tim Akademik Duta e-dukasi',
    file: 'original-curated-batch-12',
    license: 'Hak cipta materi kurasi asli Duta e-dukasi'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Bagian A: Soal Pilihan Ganda',
      marks: 10,
      stem: 'Pilihlah satu jawaban yang paling tepat untuk setiap soal berikut (nomor 1\u201310, masing-masing bernilai 1 poin).',
      parts: [
        {
          label: '1',
          marks: 1,
          prompt:
            'Sebuah komet bergerak mengelilingi Matahari pada lintasan elips dengan jarak perihelion $0{,}50\\ \\text{AU}$ dan jarak aphelion $4{,}50\\ \\text{AU}$. Periode orbit komet tersebut adalah ....\n\nA. $1{,}77\\ \\text{tahun}$\nB. $2{,}50\\ \\text{tahun}$\nC. $3{,}95\\ \\text{tahun}$\nD. $6{,}25\\ \\text{tahun}$\nE. $12{,}50\\ \\text{tahun}$',
          answer: 'C. $3{,}95\\ \\text{tahun}$',
          principle:
            'Hukum III Kepler untuk orbit mengelilingi Matahari: $P^2 = a^3$ dengan $P$ dalam tahun dan $a$ dalam AU, serta $a = \\frac{r_p + r_a}{2}$.',
          solution:
            'Setengah sumbu panjang orbit adalah:\n$$a = \\frac{r_p + r_a}{2} = \\frac{0{,}50 + 4{,}50}{2} = 2{,}50\\ \\text{AU}.$$\n\nDengan Hukum III Kepler:\n$$P = a^{3/2} = (2{,}50)^{3/2} = \\sqrt{2{,}50^3} = \\sqrt{15{,}625} \\approx 3{,}95\\ \\text{tahun}.$$',
          rubric: OK_PG
        },
        {
          label: '2',
          marks: 1,
          prompt:
            'Bintang $A$ memiliki magnitudo semu $m_A = 3{,}0$, sedangkan bintang $B$ memiliki magnitudo semu $m_B = 8{,}0$. Jika pengaruh ekstingsi antarbintang diabaikan, bintang $A$ tampak lebih terang daripada bintang $B$ sebanyak ....\n\nA. $10$ kali\nB. $100$ kali\nC. $1000$ kali\nD. $5000$ kali\nE. $10000$ kali',
          answer: 'B. $100$ kali',
          principle:
            'Persamaan Pogson menghubungkan selisih magnitudo dengan perbandingan fluks: $m_1 - m_2 = -2{,}5\\log_{10}\\left(\\frac{F_1}{F_2}\\right)$.',
          solution:
            'Selisih magnitudo kedua bintang adalah:\n$$m_B - m_A = 8{,}0 - 3{,}0 = 5{,}0.$$\n\nDari persamaan Pogson:\n$$\\log_{10}\\left(\\frac{F_A}{F_B}\\right) = \\frac{m_B - m_A}{2{,}5} = \\frac{5{,}0}{2{,}5} = 2{,}0.$$\n\nMaka:\n$$\\frac{F_A}{F_B} = 10^{2{,}0} = 100.$$\n\nJadi bintang $A$ tampak $100$ kali lebih terang daripada bintang $B$.',
          rubric: OK_PG
        },
        {
          label: '3',
          marks: 1,
          prompt:
            'Sebuah bintang dianggap sebagai benda hitam sempurna dengan temperatur efektif $2900\\ \\text{K}$. Panjang gelombang puncak spektrum radiasi bintang tersebut adalah ....\n\nA. $250\\ \\text{nm}$\nB. $500\\ \\text{nm}$\nC. $750\\ \\text{nm}$\nD. $1000\\ \\text{nm}$\nE. $2000\\ \\text{nm}$',
          answer: 'D. $1000\\ \\text{nm}$',
          principle:
            'Hukum Wien menyatakan bahwa panjang gelombang puncak radiasi benda hitam berbanding terbalik dengan temperatur: $\\lambda_{\\text{maks}} = \\frac{b}{T}$.',
          solution:
            'Gunakan $b = 2{,}898 \\times 10^{-3}\\ \\text{m}\\cdot\\text{K}$ dan $T = 2900\\ \\text{K}$:\n$$\\lambda_{\\text{maks}} = \\frac{2{,}898 \\times 10^{-3}}{2900} \\approx 9{,}99 \\times 10^{-7}\\ \\text{m}.$$\n\nKonversikan ke nanometer:\n$$\\lambda_{\\text{maks}} \\approx 999\\ \\text{nm} \\approx 1000\\ \\text{nm}.$$',
          rubric: OK_PG
        },
        {
          label: '4',
          marks: 1,
          prompt:
            'Seorang pengamat melihat sebuah bintang berdeklinasi $+18^\\circ$ berkulminasi di sebelah **selatan** zenit dengan jarak zenit $32^\\circ$. Lintang geografis pengamat tersebut adalah ....\n\nA. $50^\\circ\\ \\text{LU}$\nB. $14^\\circ\\ \\text{LU}$\nC. $14^\\circ\\ \\text{LS}$\nD. $50^\\circ\\ \\text{LS}$\nE. $32^\\circ\\ \\text{LU}$',
          answer: 'A. $50^\\circ\\ \\text{LU}$',
          principle:
            'Pada kulminasi atas di meridian, jarak zenit bintang adalah $z = |\\phi - \\delta|$. Jika bintang berada di selatan zenit pengamat, maka $\\delta < \\phi$ sehingga $z = \\phi - \\delta$.',
          solution:
            'Bintang berada di selatan zenit dan memiliki deklinasi $\\delta = +18^\\circ$. Karena bintang di selatan zenit, lintang pengamat harus lebih besar dari deklinasi bintang, sehingga:\n$$z = \\phi - \\delta.$$\n\nSubstitusi $z = 32^\\circ$ dan $\\delta = +18^\\circ$:\n$$32^\\circ = \\phi - 18^\\circ \\implies \\phi = 50^\\circ.$$\n\nKarena nilainya positif, pengamat berada pada lintang $50^\\circ\\ \\text{LU}$. Pemeriksaan: $z = 50^\\circ - 18^\\circ = 32^\\circ$ dan bintang memang di selatan zenit.',
          rubric: OK_PG
        },
        {
          label: '5',
          marks: 1,
          prompt:
            'Paralaks tahunan sebuah bintang terukur sebesar $0{,}025$ detik busur. Jarak bintang tersebut dari Matahari dalam satuan tahun cahaya adalah ....\n\nA. $40{,}0\\ \\text{tahun cahaya}$\nB. $122{,}0\\ \\text{tahun cahaya}$\nC. $130{,}4\\ \\text{tahun cahaya}$\nD. $326{,}0\\ \\text{tahun cahaya}$\nE. $408{,}0\\ \\text{tahun cahaya}$',
          answer: 'C. $130{,}4\\ \\text{tahun cahaya}$',
          principle:
            'Jarak bintang dalam parsec adalah kebalikan paralaks tahunannya, $d(\\text{pc}) = \\frac{1}{p(\\text{arcsec})}$, lalu dikonversikan dengan $1\\ \\text{pc} = 3{,}26\\ \\text{tahun cahaya}$.',
          solution:
            'Hitung jarak dalam parsec:\n$$d = \\frac{1}{p} = \\frac{1}{0{,}025} = 40\\ \\text{pc}.$$\n\nKonversikan ke tahun cahaya:\n$$d = 40 \\times 3{,}26 = 130{,}4\\ \\text{tahun cahaya}.$$',
          rubric: OK_PG
        },
        {
          label: '6',
          marks: 1,
          prompt:
            'Sebuah satelit bermassa $500\\ \\text{kg}$ mengorbit Bumi pada lintasan lingkaran dengan ketinggian $600\\ \\text{km}$ di atas permukaan. Dengan $R_\\oplus = 6371\\ \\text{km}$ dan $GM_\\oplus = 3{,}986 \\times 10^{14}\\ \\text{m}^3/\\text{s}^2$, kelajuan orbit satelit tersebut adalah ....\n\nA. $5{,}6\\ \\text{km/s}$\nB. $6{,}4\\ \\text{km/s}$\nC. $7{,}0\\ \\text{km/s}$\nD. $7{,}2\\ \\text{km/s}$\nE. $7{,}6\\ \\text{km/s}$',
          answer: 'E. $7{,}6\\ \\text{km/s}$',
          principle:
            'Kelajuan orbit lingkaran pada jarak $r$ dari pusat Bumi memenuhi $v = \\sqrt{\\frac{GM_\\oplus}{r}}$, dengan $r = R_\\oplus + h$; massa satelit tidak memengaruhi kelajuan orbit.',
          solution:
            'Jari-jari orbit diukur dari pusat Bumi:\n$$r = R_\\oplus + h = 6371 + 600 = 6971\\ \\text{km} = 6{,}971 \\times 10^6\\ \\text{m}.$$\n\nKelajuan orbitnya:\n$$v = \\sqrt{\\frac{GM_\\oplus}{r}} = \\sqrt{\\frac{3{,}986 \\times 10^{14}}{6{,}971 \\times 10^6}} \\approx \\sqrt{5{,}718 \\times 10^7} \\approx 7{,}56 \\times 10^3\\ \\text{m/s}.$$\n\nJadi $v \\approx 7{,}6\\ \\text{km/s}$.',
          rubric: OK_PG
        },
        {
          label: '7',
          marks: 1,
          prompt:
            'Akibat revolusi Bumi mengelilingi Matahari, sebuah bintang terbit sekitar $3$ menit $56$ detik lebih awal setiap hari berikutnya. Setelah $15$ hari, bintang tersebut terbit lebih awal sekitar ....\n\nA. $45\\ \\text{menit}$\nB. $59\\ \\text{menit}$\nC. $60\\ \\text{menit}$\nD. $118\\ \\text{menit}$\nE. $236\\ \\text{menit}$',
          answer: 'B. $59\\ \\text{menit}$',
          principle:
            'Selisih panjang hari sideris dan hari surya rata-rata sekitar $3$ menit $56$ detik per hari; selisih waktu terbit terakumulasi secara linear terhadap jumlah hari.',
          solution:
            'Ubah selisih harian ke detik:\n$$3\\ \\text{menit}\\ 56\\ \\text{detik} = 3 \\times 60 + 56 = 236\\ \\text{detik}.$$\n\nSetelah $15$ hari, akumulasi selisihnya:\n$$15 \\times 236 = 3540\\ \\text{detik}.$$\n\nKonversikan ke menit:\n$$\\frac{3540}{60} = 59\\ \\text{menit}.$$\n\nJadi bintang terbit sekitar $59$ menit lebih awal setelah $15$ hari.',
          rubric: OK_PG
        },
        {
          label: '8',
          marks: 1,
          prompt:
            'Tiga bintang diamati dan datanya dicatat sebagai berikut: bintang $P$ memiliki $m = 2{,}0$ dan paralaks $0{,}05^{\\prime\\prime}$; bintang $Q$ memiliki $m = 5{,}0$ dan paralaks $0{,}01^{\\prime\\prime}$; bintang $R$ memiliki $m = 1{,}0$ dan paralaks $0{,}02^{\\prime\\prime}$. Dengan mengabaikan ekstingsi antarbintang, bintang yang luminositas intrinsiknya paling besar beserta alasannya adalah ....\n\nA. $P$, karena magnitudo semunya paling besar\nB. $Q$, karena jaraknya paling jauh\nC. $R$, karena magnitudo mutlaknya paling kecil\nD. $R$, karena magnitudo semunya paling kecil\nE. $Q$, karena paralaksnya paling kecil',
          answer: 'C. $R$, karena magnitudo mutlaknya paling kecil',
          principle:
            'Luminositas intrinsik ditentukan oleh magnitudo mutlak, bukan magnitudo semu. Magnitudo mutlak diperoleh dari modulus jarak $M = m - 5\\log_{10}\\left(\\frac{d}{10}\\right)$ dengan $d = \\frac{1}{p}$ dalam parsec; semakin kecil $M$, semakin besar luminositas.',
          solution:
            'Hitung jarak dan magnitudo mutlak setiap bintang:\n- $P$: $d = 1/0{,}05 = 20\\ \\text{pc}$, sehingga $M_P = 2{,}0 - 5\\log_{10}(2) = 2{,}0 - 1{,}51 = +0{,}49$.\n- $Q$: $d = 1/0{,}01 = 100\\ \\text{pc}$, sehingga $M_Q = 5{,}0 - 5\\log_{10}(10) = 5{,}0 - 5{,}0 = 0{,}00$.\n- $R$: $d = 1/0{,}02 = 50\\ \\text{pc}$, sehingga $M_R = 1{,}0 - 5\\log_{10}(5) = 1{,}0 - 3{,}49 = -2{,}49$.\n\nMagnitudo mutlak terkecil dimiliki oleh $R$ ($M_R \\approx -2{,}49$), sehingga luminositas intrinsiknya paling besar. Magnitudo semu $R$ yang paling kecil hanyalah akibat jaraknya yang relatif dekat, bukan bukti luminositas terbesar.',
          rubric: OK_PG
        },
        {
          label: '9',
          marks: 1,
          prompt:
            'Sebuah eksoplanet melintas di depan bintang induk bermassa $1{,}00\\ M_\\odot$ setiap $40$ hari. Dengan menganggap orbitnya lingkaran dan massa planet dapat diabaikan, setengah sumbu panjang orbit planet tersebut adalah ....\n\nA. $0{,}23\\ \\text{AU}$\nB. $0{,}35\\ \\text{AU}$\nC. $0{,}47\\ \\text{AU}$\nD. $0{,}68\\ \\text{AU}$\nE. $1{,}00\\ \\text{AU}$',
          answer: 'A. $0{,}23\\ \\text{AU}$',
          principle:
            'Hukum III Kepler dalam satuan tahun dan AU: $P^2 = \\frac{a^3}{M/M_\\odot}$, sehingga $a = \\left(P^2 M\\right)^{1/3}$.',
          solution:
            'Konversikan periode ke tahun:\n$$P = \\frac{40}{365{,}25} \\approx 0{,}1095\\ \\text{tahun}.$$\n\nDengan $M = 1{,}00\\ M_\\odot$:\n$$a = \\left(P^2\\right)^{1/3} = (0{,}1095)^{2/3}.$$\n\nHitung bertahap: $(0{,}1095)^2 \\approx 0{,}01199$, lalu akar pangkat tiga dari $0{,}01199$ adalah sekitar $0{,}229$. Jadi:\n$$a \\approx 0{,}23\\ \\text{AU}.$$',
          rubric: OK_PG
        },
        {
          label: '10',
          marks: 1,
          prompt:
            'Dua bintang memiliki jari-jari yang sama, tetapi temperatur efektif bintang pertama tiga kali temperatur efektif bintang kedua. Perbandingan luminositas bintang pertama terhadap bintang kedua adalah ....\n\nA. $3$\nB. $9$\nC. $27$\nD. $81$\nE. $243$',
          answer: 'D. $81$',
          principle:
            'Hukum Stefan–Boltzmann untuk bintang bola: $L = 4\\pi R^2 \\sigma T^4$, sehingga pada jari-jari tetap berlaku $L \\propto T^4$.',
          solution:
            'Karena jari-jari kedua bintang sama:\n$$\\frac{L_1}{L_2} = \\left(\\frac{T_1}{T_2}\\right)^4.$$\n\nSubstitusi $T_1/T_2 = 3$:\n$$\\frac{L_1}{L_2} = 3^4 = 81.$$\n\nJadi luminositas bintang pertama $81$ kali luminositas bintang kedua.',
          rubric: OK_PG
        }
      ]
    },
    {
      no: 2,
      title: 'Bagian B: Soal Isian Numerik',
      marks: 15,
      stem: 'Selesaikan kelima soal berikut dan tuliskan hasil numerik akhirnya dengan ketelitian satu angka di belakang koma (nomor 11\u201315, masing-masing bernilai 3 poin).',
      parts: [
        {
          label: '11',
          marks: 3,
          prompt:
            'Sebuah planet mengorbit bintang bermassa $4{,}0\\ M_\\odot$ pada lintasan lingkaran dengan setengah sumbu panjang $9{,}0\\ \\text{AU}$. Tentukan periode orbit planet tersebut dalam satuan tahun.',
          answer: '$13.5$',
          principle:
            'Hukum III Kepler bentuk Newton: $P^2 = \\frac{a^3}{M_{\\text{tot}}/M_\\odot}$ dengan $P$ dalam tahun dan $a$ dalam AU.',
          solution:
            'Gunakan Hukum III Kepler dengan massa total sistem $M_{\\text{tot}} \\approx 4{,}0\\ M_\\odot$:\n$$P = \\sqrt{\\frac{a^3}{M_{\\text{tot}}/M_\\odot}} = \\sqrt{\\frac{(9{,}0)^3}{4{,}0}} = \\sqrt{\\frac{729}{4{,}0}} = \\sqrt{182{,}25}.$$\n\nMaka:\n$$P = 13{,}5\\ \\text{tahun}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menggunakan Hukum III Kepler bentuk Newton $P^2 = a^3/M_{\\text{tot}}$ dalam satuan AU, tahun, dan $M_\\odot$.'
            },
            {
              code: 'M1',
              text: 'Menghitung $a^3/M = 729/4{,}0 = 182{,}25$.'
            },
            {
              code: 'A1',
              text: 'Menarik akar dan memperoleh periode $P = 13{,}5$ tahun.'
            }
          ]
        },
        {
          label: '12',
          marks: 3,
          prompt:
            'Sebuah bintang memiliki magnitudo semu visual $m_V = 15{,}0$ dan magnitudo mutlak visual $M_V = 2{,}5$. Jika ekstingsi antarbintang sepanjang garis pandang adalah $A_V = 0{,}5\\ \\text{mag}$, tentukan jarak bintang tersebut dalam satuan kiloparsec (kpc) dengan ketelitian satu angka di belakang koma.',
          answer: '$2.5$',
          principle:
            'Modulus jarak dengan koreksi ekstingsi: $m_V - M_V - A_V = 5\\log_{10}\\left(\\frac{d}{10\\ \\text{pc}}\\right)$.',
          solution:
            'Hitung modulus jarak terkoreksi:\n$$m_V - M_V - A_V = 15{,}0 - 2{,}5 - 0{,}5 = 12{,}0.$$\n\nMaka:\n$$5\\log_{10}\\left(\\frac{d}{10}\\right) = 12{,}0 \\implies \\log_{10}\\left(\\frac{d}{10}\\right) = 2{,}4.$$\n\nJarak dalam parsec:\n$$d = 10 \\times 10^{2{,}4} = 10^{3{,}4} \\approx 2512\\ \\text{pc}.$$\n\nKonversikan ke kiloparsec:\n$$d \\approx 2{,}512\\ \\text{kpc} \\approx 2{,}5\\ \\text{kpc}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menerapkan modulus jarak dengan koreksi ekstingsi $m_V - M_V - A_V = 12{,}0$.'
            },
            {
              code: 'M1',
              text: 'Mengubah modulus jarak menjadi $d = 10 \\times 10^{2{,}4} \\approx 2512\\ \\text{pc}$.'
            },
            {
              code: 'A1',
              text: 'Mengonversi jarak dan memperoleh $d \\approx 2{,}5\\ \\text{kpc}$.'
            }
          ]
        },
        {
          label: '13',
          marks: 3,
          prompt:
            'Sebuah bintang memiliki jari-jari $3{,}0\\ R_\\odot$ dan temperatur efektif $2{,}0\\ T_\\odot$. Dengan menganggap bintang dan Matahari sebagai benda hitam berbentuk bola, tentukan luminositas bintang tersebut dalam satuan luminositas Matahari ($L_\\odot$).',
          answer: '$144$',
          principle:
            'Hukum Stefan–Boltzmann: $L = 4\\pi R^2 \\sigma T^4$, sehingga $\\frac{L}{L_\\odot} = \\left(\\frac{R}{R_\\odot}\\right)^2\\left(\\frac{T}{T_\\odot}\\right)^4$.',
          solution:
            'Gunakan perbandingan luminositas:\n$$\\frac{L}{L_\\odot} = \\left(\\frac{R}{R_\\odot}\\right)^2 \\left(\\frac{T}{T_\\odot}\\right)^4.$$\n\nSubstitusi $R/R_\\odot = 3{,}0$ dan $T/T_\\odot = 2{,}0$:\n$$\\frac{L}{L_\\odot} = (3{,}0)^2 (2{,}0)^4 = 9 \\times 16 = 144.$$\n\nJadi luminositas bintang tersebut $144\\ L_\\odot$.',
          rubric: [
            {
              code: 'B1',
              text: 'Menuliskan perbandingan luminositas $L/L_\\odot = (R/R_\\odot)^2 (T/T_\\odot)^4$.'
            },
            {
              code: 'M1',
              text: 'Menghitung faktor jari-jari $3^2 = 9$ dan faktor temperatur $2^4 = 16$.'
            },
            {
              code: 'A1',
              text: 'Mengalikan kedua faktor dan memperoleh $L = 144\\ L_\\odot$.'
            }
          ]
        },
        {
          label: '14',
          marks: 3,
          prompt:
            'Sebuah eksoplanet berbatu memiliki massa $0{,}10\\ M_\\oplus$ dan jari-jari $0{,}50\\ R_\\oplus$. Jika kecepatan lepas dari permukaan Bumi adalah $11{,}2\\ \\text{km/s}$, tentukan kecepatan lepas dari permukaan eksoplanet tersebut dalam km/s dengan ketelitian satu angka di belakang koma.',
          answer: '$5.0$',
          principle:
            'Kecepatan lepas memenuhi $v_e = \\sqrt{\\frac{2GM}{R}} \\propto \\sqrt{\\frac{M}{R}}$, sehingga perbandingan dengan Bumi hanya bergantung pada rasio massa dan jari-jari.',
          solution:
            'Bandingkan kecepatan lepas eksoplanet dengan Bumi:\n$$\\frac{v_e}{v_{e,\\oplus}} = \\sqrt{\\frac{M/M_\\oplus}{R/R_\\oplus}} = \\sqrt{\\frac{0{,}10}{0{,}50}} = \\sqrt{0{,}20} \\approx 0{,}4472.$$\n\nMaka:\n$$v_e = 0{,}4472 \\times 11{,}2 \\approx 5{,}01\\ \\text{km/s} \\approx 5{,}0\\ \\text{km/s}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menggunakan sifat $v_e \\propto \\sqrt{M/R}$ untuk membandingkan eksoplanet dengan Bumi.'
            },
            {
              code: 'M1',
              text: 'Menghitung faktor $\\sqrt{0{,}10/0{,}50} = \\sqrt{0{,}20} \\approx 0{,}447$.'
            },
            {
              code: 'A1',
              text: 'Memperoleh $v_e \\approx 5{,}0\\ \\text{km/s}$.'
            }
          ]
        },
        {
          label: '15',
          marks: 3,
          prompt:
            'Pergeseran sudut total sebuah bintang terhadap bintang latar belakang adalah $0{,}40$ detik busur ketika diamati dari dua posisi Bumi yang berlawanan dalam orbitnya (selisih $6$ bulan). Tentukan jarak bintang tersebut dari Matahari dalam satuan tahun cahaya dengan ketelitian satu angka di belakang koma.',
          answer: '$16.3$',
          principle:
            'Sudut paralaks tahunan adalah setengah pergeseran total, $p = \\frac{\\Delta\\theta}{2}$, dan jarak dalam parsec memenuhi $d = \\frac{1}{p}$; konversi ke tahun cahaya menggunakan $1\\ \\text{pc} = 3{,}26\\ \\text{ly}$.',
          solution:
            'Pergeseran total $0{,}40^{\\prime\\prime}$ mencakup dua kali sudut paralaks tahunan, sehingga:\n$$p = \\frac{0{,}40^{\\prime\\prime}}{2} = 0{,}20^{\\prime\\prime}.$$\n\nJarak dalam parsec:\n$$d = \\frac{1}{0{,}20} = 5{,}0\\ \\text{pc}.$$\n\nKonversikan ke tahun cahaya:\n$$d = 5{,}0 \\times 3{,}26 = 16{,}3\\ \\text{tahun cahaya}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menentukan paralaks tahunan $p = 0{,}40^{\\prime\\prime}/2 = 0{,}20^{\\prime\\prime}$.'
            },
            {
              code: 'M1',
              text: 'Menghitung jarak $d = 1/p = 5{,}0\\ \\text{pc}$.'
            },
            {
              code: 'A1',
              text: 'Mengonversi ke tahun cahaya dan memperoleh $16{,}3$ tahun cahaya.'
            }
          ]
        }
      ]
    }
  ]
};
