/**
 * Paket Soal Terstruktur: Simulasi OSN-K Fisika SMA — Paket 2
 * Sumber: Kurasi asli Tim Akademik Duta e-dukasi (10 Pilihan Ganda @ 1 poin + 5 Isian Numerik @ 3 poin = 25 poin).
 */
const OK_PG = [{ code: 'A1', text: 'Jawaban pilihan ganda tepat sesuai pembahasan.' }];

export default {
  id: 'osnk-fis-sma-simulasi-2',
  slug: 'osnk-fisika-sma-simulasi-2',
  subject: 'olimpiade-fis',
  grade: 11,
  track: 'olimpiade-sma',
  accessTier: 'free',
  topic:
    'Simulasi OSN-K Fisika SMA: kinematika dan dinamika, usaha-energi, momentum dan tumbukan, fluida, listrik-magnet dasar, gelombang dan optik, serta termodinamika',
  relatedChapterIds: [
    'ipa10-bab2-vektor-dan-gerak-lurus',
    'ipa10-bab4-usaha-energi-dan-energi-terbarukan',
    'ipa11-bab1-dinamika-gerak-dan-hukum-newton',
    'ipa11-bab2-momentum-impuls-dan-tumbukan',
    'ipa11-bab4-fluida-statis-dan-dinamis',
    'ipa11-bab5-getaran-gelombang-dan-bunyi',
    'ipa11-bab6-kalor-dan-termodinamika',
    'ipa12-bab3-medan-magnet-dan-induksi-elektromagnetik',
    'ipa12-bab5-gelombang-elektromagnetik-dan-optika'
  ],
  lang: 'id',
  langDisplay: 'ID',
  competition: 'OSN-K',
  title: 'Simulasi OSN-K Fisika SMA \u2014 Paket 2',
  totalMarks: 25,
  instructions:
    'Paket simulasi ini terdiri atas 15 soal orisinal tingkat OSN-K Fisika SMA: 10 soal Pilihan Ganda pada Bagian A (masing-masing bernilai 1 poin) dan 5 soal Isian Numerik pada Bagian B (masing-masing bernilai 3 poin; total 25 poin). Gunakan $g = 9{,}8\\ \\text{m/s}^2$ kecuali dinyatakan lain pada soal. Untuk soal Bagian B, tuliskan nilai numerik akhir dengan satuan yang diminta dan ketelitian satu angka di belakang koma.',
  source: {
    org: 'Tim Akademik Duta e-dukasi',
    file: 'original-curated-batch-11',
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
            'Sebuah bola dilempar mendatar dari puncak menara setinggi $19{,}6\\ \\text{m}$ dengan kelajuan $12\\ \\text{m/s}$. Jika hambatan udara diabaikan dan $g = 9{,}8\\ \\text{m/s}^2$, jarak mendatar yang ditempuh bola sampai menyentuh tanah adalah ....\n\nA. $12{,}0\\ \\text{m}$\nB. $19{,}6\\ \\text{m}$\nC. $24{,}0\\ \\text{m}$\nD. $29{,}4\\ \\text{m}$\nE. $48{,}0\\ \\text{m}$',
          answer: 'C. $24{,}0\\ \\text{m}$',
          principle:
            'Pada gerak parabola, gerak horizontal berkelajuan tetap dan gerak vertikal berupa jatuh bebas saling bebas, sehingga waktu jatuh hanya ditentukan oleh ketinggian.',
          solution:
            'Waktu yang diperlukan bola untuk jatuh setinggi $h = 19{,}6\\ \\text{m}$ dari keadaan diam vertikal adalah:\n$$t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2(19{,}6)}{9{,}8}} = \\sqrt{4{,}0} = 2{,}0\\ \\text{s}.$$\n\nSelama waktu tersebut, komponen horizontal kecepatan tetap $v_x = 12\\ \\text{m/s}$, sehingga jarak mendatarnya:\n$$x = v_x t = (12)(2{,}0) = 24{,}0\\ \\text{m}.$$',
          rubric: OK_PG
        },
        {
          label: '2',
          marks: 1,
          prompt:
            'Dua balok bermassa $m_1 = 3{,}0\\ \\text{kg}$ dan $m_2 = 2{,}0\\ \\text{kg}$ dihubungkan dengan tali ringan melalui sebuah katrol licin tanpa massa, lalu digantung pada kedua sisinya (sistem Atwood). Jika $g = 10\\ \\text{m/s}^2$, besar tegangan tali sistem tersebut adalah ....\n\nA. $12\\ \\text{N}$\nB. $20\\ \\text{N}$\nC. $24\\ \\text{N}$\nD. $30\\ \\text{N}$\nE. $36\\ \\text{N}$',
          answer: 'C. $24\\ \\text{N}$',
          principle:
            'Pada sistem Atwood, kedua balok memiliki besar percepatan yang sama; Hukum II Newton diterapkan pada masing-masing balok untuk memperoleh percepatan sistem dan tegangan tali.',
          solution:
            'Untuk balok $m_1$ yang bergerak turun dan balok $m_2$ yang bergerak naik:\n$$m_1 g - T = m_1 a, \\qquad T - m_2 g = m_2 a.$$\n\nJumlahkan kedua persamaan untuk memperoleh percepatan sistem:\n$$a = \\frac{(m_1 - m_2)g}{m_1 + m_2} = \\frac{(3{,}0 - 2{,}0)(10)}{3{,}0 + 2{,}0} = \\frac{10}{5{,}0} = 2{,}0\\ \\text{m/s}^2.$$\n\nSubstitusi percepatan ke persamaan balok $m_2$:\n$$T = m_2(g + a) = (2{,}0)(10 + 2{,}0) = 24\\ \\text{N}.$$',
          rubric: OK_PG
        },
        {
          label: '3',
          marks: 1,
          prompt:
            'Sebuah balok bermassa $0{,}50\\ \\text{kg}$ ditekan pada pegas berkonstanta $k = 200\\ \\text{N/m}$ sehingga pegas termampatkan sejauh $0{,}20\\ \\text{m}$. Setelah dilepaskan di lantai licin, balok meluncur dan menaiki bidang miring licin. Jika $g = 10\\ \\text{m/s}^2$, ketinggian maksimum balok diukur dari titik lepasnya adalah ....\n\nA. $0{,}20\\ \\text{m}$\nB. $0{,}40\\ \\text{m}$\nC. $0{,}60\\ \\text{m}$\nD. $0{,}80\\ \\text{m}$\nE. $1{,}00\\ \\text{m}$',
          answer: 'D. $0{,}80\\ \\text{m}$',
          principle:
            'Kekekalan energi mekanik: energi potensial elastik pegas seluruhnya berubah menjadi energi potensial gravitasi pada titik tertinggi karena lantai dan bidang miring licin.',
          solution:
            'Energi potensial elastik yang tersimpan dalam pegas saat termampatkan $x = 0{,}20\\ \\text{m}$ adalah:\n$$E_p = \\frac{1}{2}kx^2 = \\frac{1}{2}(200)(0{,}20)^2 = \\frac{1}{2}(200)(0{,}040) = 4{,}0\\ \\text{J}.$$\n\nPada titik tertinggi, energi kinetik balok nol sehingga seluruh energi tersebut menjadi energi potensial gravitasi:\n$$mgh = E_p \\implies h = \\frac{E_p}{mg} = \\frac{4{,}0}{(0{,}50)(10)} = 0{,}80\\ \\text{m}.$$',
          rubric: OK_PG
        },
        {
          label: '4',
          marks: 1,
          prompt:
            'Bola bermassa $2{,}0\\ \\text{kg}$ bergerak dengan kelajuan $6{,}0\\ \\text{m/s}$ menumbuk bola bermassa $4{,}0\\ \\text{kg}$ yang mula-mula diam. Jika tumbukan bersifat tidak lenting sama sekali, persentase energi kinetik awal sistem yang hilang selama tumbukan adalah ....\n\nA. $33{,}3\\%$\nB. $50{,}0\\%$\nC. $66{,}7\\%$\nD. $75{,}0\\%$\nE. $80{,}0\\%$',
          answer: 'C. $66{,}7\\%$',
          principle:
            'Pada tumbukan tidak lenting sama sekali, kedua benda bergerak bersama setelah tumbukan; momentum kekal, tetapi sebagian energi kinetik berubah menjadi energi dalam dan deformasi.',
          solution:
            'Dari kekekalan momentum untuk kedua bola yang bergerak bersama setelah tumbukan:\n$$m_1 v_1 = (m_1 + m_2)v\' \\implies v\' = \\frac{(2{,}0)(6{,}0)}{2{,}0 + 4{,}0} = \\frac{12}{6{,}0} = 2{,}0\\ \\text{m/s}.$$\n\nEnergi kinetik awal dan akhir sistem:\n$$K_i = \\frac{1}{2}(2{,}0)(6{,}0)^2 = 36\\ \\text{J}, \\qquad K_f = \\frac{1}{2}(6{,}0)(2{,}0)^2 = 12\\ \\text{J}.$$\n\nEnergi yang hilang adalah $36 - 12 = 24\\ \\text{J}$, sehingga persentasenya:\n$$\\frac{24}{36} \\times 100\\% = 66{,}7\\%.$$',
          rubric: OK_PG
        },
        {
          label: '5',
          marks: 1,
          prompt:
            'Sebuah balok kayu mengapung di air dengan $60\\%$ volumenya tercelup. Ketika balok yang sama diletakkan di dalam cairan $X$, hanya $40\\%$ volumenya yang tercelup. Jika massa jenis air adalah $1000\\ \\text{kg/m}^3$, massa jenis cairan $X$ adalah ....\n\nA. $600\\ \\text{kg/m}^3$\nB. $750\\ \\text{kg/m}^3$\nC. $1000\\ \\text{kg/m}^3$\nD. $1200\\ \\text{kg/m}^3$\nE. $1500\\ \\text{kg/m}^3$',
          answer: 'E. $1500\\ \\text{kg/m}^3$',
          principle:
            'Benda mengapung ketika gaya apung Archimedes sama dengan berat benda, sehingga $\\rho_{\\text{benda}} V = \\rho_{\\text{fluida}} V_{\\text{tercelup}}$.',
          solution:
            'Pada air, dengan $f_1 = 0{,}60$ sebagai fraksi volume tercelup:\n$$\\rho_b = f_1 \\rho_{\\text{air}} = (0{,}60)(1000) = 600\\ \\text{kg/m}^3.$$\n\nPada cairan $X$ dengan fraksi tercelup $f_2 = 0{,}40$:\n$$\\rho_b = f_2 \\rho_X \\implies \\rho_X = \\frac{\\rho_b}{f_2} = \\frac{600}{0{,}40} = 1500\\ \\text{kg/m}^3.$$',
          rubric: OK_PG
        },
        {
          label: '6',
          marks: 1,
          prompt:
            'Tiga resistor dengan hambatan $4\\ \\Omega$, $6\\ \\Omega$, dan $12\\ \\Omega$ disusun paralel, kemudian dihubungkan dengan sumber tegangan ideal $12\\ \\text{V}$. Arus total yang mengalir dari sumber tegangan tersebut adalah ....\n\nA. $1{,}0\\ \\text{A}$\nB. $2{,}0\\ \\text{A}$\nC. $3{,}0\\ \\text{A}$\nD. $6{,}0\\ \\text{A}$\nE. $12{,}0\\ \\text{A}$',
          answer: 'D. $6{,}0\\ \\text{A}$',
          principle:
            'Pada susunan paralel, tegangan setiap resistor sama dengan tegangan sumber, sehingga arus total adalah jumlah arus masing-masing cabang.',
          solution:
            'Karena resistor tersusun paralel pada tegangan $V = 12\\ \\text{V}$, arus pada tiap cabang adalah:\n$$I_1 = \\frac{12}{4} = 3{,}0\\ \\text{A}, \\qquad I_2 = \\frac{12}{6} = 2{,}0\\ \\text{A}, \\qquad I_3 = \\frac{12}{12} = 1{,}0\\ \\text{A}.$$\n\nArus total dari sumber:\n$$I = I_1 + I_2 + I_3 = 3{,}0 + 2{,}0 + 1{,}0 = 6{,}0\\ \\text{A}.$$\n\nPemeriksaan lain: hambatan pengganti paralel adalah $2\\ \\Omega$, sehingga $I = 12/2 = 6{,}0\\ \\text{A}$.',
          rubric: OK_PG
        },
        {
          label: '7',
          marks: 1,
          prompt:
            'Pada percobaan celah ganda Young, cahaya monokromatik dengan panjang gelombang $600\\ \\text{nm}$ dilewatkan pada dua celah yang berjarak $0{,}30\\ \\text{mm}$. Jarak antara dua pola terang berdekatan pada layar yang berjarak $1{,}5\\ \\text{m}$ dari celah adalah ....\n\nA. $0{,}6\\ \\text{mm}$\nB. $1{,}5\\ \\text{mm}$\nC. $3{,}0\\ \\text{mm}$\nD. $4{,}5\\ \\text{mm}$\nE. $6{,}0\\ \\text{mm}$',
          answer: 'C. $3{,}0\\ \\text{mm}$',
          principle:
            'Jarak antar-pola terang berdekatan pada interferensi celah ganda adalah $\\Delta y = \\frac{\\lambda L}{d}$.',
          solution:
            'Konversikan besaran ke satuan SI: $\\lambda = 600\\ \\text{nm} = 6{,}0 \\times 10^{-7}\\ \\text{m}$, $d = 0{,}30\\ \\text{mm} = 3{,}0 \\times 10^{-4}\\ \\text{m}$, dan $L = 1{,}5\\ \\text{m}$.\n\nJarak antar-pola terang:\n$$\\Delta y = \\frac{\\lambda L}{d} = \\frac{(6{,}0 \\times 10^{-7})(1{,}5)}{3{,}0 \\times 10^{-4}} = 3{,}0 \\times 10^{-3}\\ \\text{m} = 3{,}0\\ \\text{mm}.$$',
          rubric: OK_PG
        },
        {
          label: '8',
          marks: 1,
          prompt:
            'Dua mol gas ideal monatomik dipanaskan pada tekanan tetap sehingga suhunya naik dari $300\\ \\text{K}$ menjadi $600\\ \\text{K}$. Jika $R = 8{,}314\\ \\text{J mol}^{-1}\\text{K}^{-1}$, usaha yang dilakukan gas tersebut adalah ....\n\nA. $1{,}2\\ \\text{kJ}$\nB. $2{,}5\\ \\text{kJ}$\nC. $5{,}0\\ \\text{kJ}$\nD. $7{,}5\\ \\text{kJ}$\nE. $10{,}0\\ \\text{kJ}$',
          answer: 'C. $5{,}0\\ \\text{kJ}$',
          principle:
            'Pada proses isobarik, usaha gas memenuhi $W = p\\Delta V = nR\\Delta T$.',
          solution:
            'Untuk gas ideal pada tekanan tetap berlaku $p\\Delta V = nR\\Delta T$, sehingga:\n$$W = nR\\Delta T = (2)(8{,}314)(600 - 300) = (2)(8{,}314)(300) = 4988{,}4\\ \\text{J}.$$\n\nDalam satuan kilojoule dan dua angka penting:\n$$W \\approx 5{,}0\\ \\text{kJ}.$$',
          rubric: OK_PG
        },
        {
          label: '9',
          marks: 1,
          prompt:
            'Sebuah kumparan memiliki $200$ lilitan dan luas penampang $0{,}020\\ \\text{m}^2$. Kumparan berada dalam medan magnet seragam yang tegak lurus bidang kumparan. Jika induksi magnet berubah dari $0{,}10\\ \\text{T}$ menjadi $0{,}50\\ \\text{T}$ dalam selang waktu $0{,}20\\ \\text{s}$, besar GGL induksi rata-rata pada kumparan adalah ....\n\nA. $2\\ \\text{V}$\nB. $4\\ \\text{V}$\nC. $8\\ \\text{V}$\nD. $16\\ \\text{V}$\nE. $40\\ \\text{V}$',
          answer: 'C. $8\\ \\text{V}$',
          principle:
            'Hukum induksi Faraday: GGL induksi sebanding dengan laju perubahan fluks magnetik dan jumlah lilitan, $|\\varepsilon| = N\\frac{|\\Delta\\Phi|}{\\Delta t}$ dengan $\\Phi = BA\\cos\\theta$.',
          solution:
            'Karena medan magnet tegak lurus bidang kumparan, $\\cos\\theta = 1$ dan perubahan fluks magnetik tiap lilitan adalah:\n$$|\\Delta\\Phi| = A\\,|\\Delta B| = (0{,}020)(0{,}50 - 0{,}10) = (0{,}020)(0{,}40) = 8{,}0 \\times 10^{-3}\\ \\text{Wb}.$$\n\nBesar GGL induksi rata-rata:\n$$|\\varepsilon| = N\\frac{|\\Delta\\Phi|}{\\Delta t} = (200)\\frac{8{,}0 \\times 10^{-3}}{0{,}20} = 8{,}0\\ \\text{V}.$$',
          rubric: OK_PG
        },
        {
          label: '10',
          marks: 1,
          prompt:
            'Sebuah benda diletakkan $30\\ \\text{cm}$ di depan lensa cembung yang memiliki jarak fokus $20\\ \\text{cm}$. Sifat bayangan yang terbentuk adalah ....\n\nA. $12\\ \\text{cm}$ di sisi benda, nyata, dan tegak\nB. $12\\ \\text{cm}$ di sisi berlawanan dari benda, nyata, dan terbalik\nC. $60\\ \\text{cm}$ di sisi berlawanan dari benda, nyata, terbalik, dan diperbesar $2\\times$\nD. $60\\ \\text{cm}$ di sisi benda, maya, tegak, dan diperbesar $2\\times$\nE. $30\\ \\text{cm}$ di sisi berlawanan dari benda, nyata, terbalik, dan sama besar',
          answer: 'C. $60\\ \\text{cm}$ di sisi berlawanan dari benda, nyata, terbalik, dan diperbesar $2\\times$',
          principle:
            'Lensa tipis memenuhi $\\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s\'}$ dengan perbesaran $|M| = \\frac{s\'}{s}$; bayangan nyata terbentuk di sisi berlawanan dari benda.',
          solution:
            'Gunakan persamaan lensa tipis dengan $f = +20\\ \\text{cm}$ (lensa cembung) dan $s = 30\\ \\text{cm}$:\n$$\\frac{1}{s\'} = \\frac{1}{f} - \\frac{1}{s} = \\frac{1}{20} - \\frac{1}{30} = \\frac{3 - 2}{60} = \\frac{1}{60}\\ \\text{cm}^{-1}.$$\n\nDiperoleh $s\' = +60\\ \\text{cm}$. Tanda positif menunjukkan bayangan **nyata** di sisi berlawanan dari benda. Perbesarannya:\n$$M = \\left|\\frac{s\'}{s}\\right| = \\frac{60}{30} = 2.$$\n\nBayangan nyata dari lensa cembung bersifat terbalik, sehingga sifat lengkapnya adalah $60\\ \\text{cm}$ di sisi berlawanan dari benda, nyata, terbalik, dan diperbesar $2\\times$.',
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
            'Sebuah balok bermassa $5{,}0\\ \\text{kg}$ meluncur menaiki bidang miring bersudut $37^\\circ$ terhadap horizontal dengan kelajuan awal $10\\ \\text{m/s}$ di dasar bidang. Koefisien gesek kinetik antara balok dan bidang adalah $0{,}50$. Dengan $g = 10\\ \\text{m/s}^2$, $\\sin 37^\\circ = 0{,}60$, dan $\\cos 37^\\circ = 0{,}80$, tentukan jarak yang ditempuh balok sepanjang bidang miring sampai berhenti sesaat (dalam meter).',
          answer: '$5.0$',
          principle:
            'Hukum II Newton pada bidang miring: saat balok naik, komponen berat dan gaya gesek kinetik sama-sama berarah menuruni bidang, sehingga perlambatannya $a = g(\\sin\\theta + \\mu_k\\cos\\theta)$.',
          solution:
            'Gaya normal pada bidang miring adalah $N = mg\\cos\\theta$, sehingga gaya gesek kinetik $f_k = \\mu_k mg\\cos\\theta$ berarah menuruni bidang bersama komponen berat $mg\\sin\\theta$.\n\nPerlambatan balok saat menaiki bidang:\n$$a = \\frac{mg\\sin\\theta + \\mu_k mg\\cos\\theta}{m} = g(\\sin\\theta + \\mu_k\\cos\\theta).$$\n\nSubstitusi nilai numerik:\n$$a = 10\\left(0{,}60 + (0{,}50)(0{,}80)\\right) = 10(0{,}60 + 0{,}40) = 10\\ \\text{m/s}^2.$$\n\nDari kinematika dengan kecepatan akhir nol:\n$$v^2 = v_0^2 - 2as \\implies s = \\frac{v_0^2}{2a} = \\frac{(10)^2}{2(10)} = 5{,}0\\ \\text{m}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menyusun resultan gaya menuruni bidang miring dan memperoleh $a = g(\\sin\\theta + \\mu_k\\cos\\theta)$.'
            },
            {
              code: 'M1',
              text: 'Menghitung perlambatan $a = 10\\ \\text{m/s}^2$ dari data sudut dan koefisien gesek.'
            },
            {
              code: 'A1',
              text: 'Menghitung jarak tempuh sampai berhenti $s = v_0^2/(2a) = 5{,}0\\ \\text{m}$.'
            }
          ]
        },
        {
          label: '12',
          marks: 3,
          prompt:
            'Air mengalir melalui pipa horizontal yang luas penampangnya menyempit dari $10\\ \\text{cm}^2$ menjadi $4{,}0\\ \\text{cm}^2$. Jika kelajuan air pada penampang besar adalah $2{,}0\\ \\text{m/s}$ dan massa jenis air $1000\\ \\text{kg/m}^3$, tentukan beda tekanan $p_1 - p_2$ antara penampang besar dan penampang kecil (dalam kPa).',
          answer: '$10.5$',
          principle:
            'Gabungan persamaan kontinuitas $A_1v_1 = A_2v_2$ dan asas Bernoulli $p_1 + \\frac{1}{2}\\rho v_1^2 = p_2 + \\frac{1}{2}\\rho v_2^2$ untuk pipa horizontal.',
          solution:
            'Langkah 1: gunakan persamaan kontinuitas untuk mencari kelajuan pada penampang kecil:\n$$v_2 = \\frac{A_1}{A_2}v_1 = \\frac{10}{4{,}0}(2{,}0) = 5{,}0\\ \\text{m/s}.$$\n\nLangkah 2: karena pipa horizontal ($h_1 = h_2$), asas Bernoulli memberikan:\n$$p_1 - p_2 = \\frac{1}{2}\\rho\\left(v_2^2 - v_1^2\\right).$$\n\nSubstitusi nilai numerik:\n$$p_1 - p_2 = \\frac{1}{2}(1000)\\left(5{,}0^2 - 2{,}0^2\\right) = 500(25 - 4) = 10\\,500\\ \\text{Pa}.$$\n\nDalam satuan kPa:\n$$p_1 - p_2 = 10{,}5\\ \\text{kPa}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menerapkan persamaan kontinuitas untuk memperoleh $v_2 = 5{,}0\\ \\text{m/s}$.'
            },
            {
              code: 'M1',
              text: 'Menerapkan asas Bernoulli pada pipa horizontal untuk menyusun $p_1 - p_2 = \\frac{1}{2}\\rho(v_2^2 - v_1^2)$.'
            },
            {
              code: 'A1',
              text: 'Menghitung beda tekanan $10\\,500\\ \\text{Pa} = 10{,}5\\ \\text{kPa}$.'
            }
          ]
        },
        {
          label: '13',
          marks: 3,
          prompt:
            'Sebuah mesin kalor bekerja antara reservoir bersuhu $600\\ \\text{K}$ dan $300\\ \\text{K}$. Dalam setiap siklus, mesin menyerap $1200\\ \\text{J}$ kalor dari reservoir panas, tetapi efisiensi mesin tersebut hanya $40\\%$ dari efisiensi maksimum (Carnot) yang mungkin. Usaha yang dihasilkan mesin setiap siklus adalah ... joule.',
          answer: '$240$',
          principle:
            'Efisiensi maksimum mesin kalor diberikan oleh efisiensi Carnot $\\eta_C = 1 - \\frac{T_c}{T_h}$, sedangkan efisiensi nyata menentukan usaha $W = \\eta Q_h$.',
          solution:
            'Langkah 1: hitung efisiensi Carnot antara $T_h = 600\\ \\text{K}$ dan $T_c = 300\\ \\text{K}$:\n$$\\eta_C = 1 - \\frac{T_c}{T_h} = 1 - \\frac{300}{600} = 0{,}50.$$\n\nLangkah 2: efisiensi nyata mesin hanya $40\\%$ dari nilai tersebut:\n$$\\eta = 0{,}40\\,\\eta_C = (0{,}40)(0{,}50) = 0{,}20.$$\n\nLangkah 3: usaha per siklus dengan $Q_h = 1200\\ \\text{J}$:\n$$W = \\eta Q_h = (0{,}20)(1200) = 240\\ \\text{J}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menghitung efisiensi Carnot $\\eta_C = 1 - T_c/T_h = 0{,}50$.'
            },
            {
              code: 'M1',
              text: 'Menentukan efisiensi nyata mesin $\\eta = 0{,}40\\,\\eta_C = 0{,}20$.'
            },
            {
              code: 'A1',
              text: 'Menghitung usaha per siklus $W = \\eta Q_h = 240\\ \\text{J}$.'
            }
          ]
        },
        {
          label: '14',
          marks: 3,
          prompt:
            'Kapasitor $4{,}0\\ \\mu\\text{F}$ dimuati hingga tegangan $100\\ \\text{V}$, kemudian dilepas dari sumber tegangan dan dihubungkan paralel dengan kapasitor $6{,}0\\ \\mu\\text{F}$ yang tidak bermuatan. Setelah kesetimbangan tercapai, energi listrik yang hilang dari sistem adalah ... mJ (satu angka di belakang koma).',
          answer: '$12.0$',
          principle:
            'Muatan total kekal saat kedua kapasitor dihubungkan paralel, sedangkan energi listrik sistem adalah $E = \\frac{Q^2}{2C}$; selisih energi awal dan akhir hilang sebagai panas pada kawat penghubung.',
          solution:
            'Langkah 1: muatan awal pada kapasitor $4{,}0\\ \\mu\\text{F}$:\n$$Q = C_1 V_1 = (4{,}0\\ \\mu\\text{F})(100\\ \\text{V}) = 400\\ \\mu\\text{C}.$$\n\nLangkah 2: setelah dihubungkan paralel, muatan total $400\\ \\mu\\text{C}$ terbagi pada kapasitansi total $C = 4{,}0 + 6{,}0 = 10\\ \\mu\\text{F}$, sehingga tegangan bersama:\n$$V\' = \\frac{Q}{C} = \\frac{400\\ \\mu\\text{C}}{10\\ \\mu\\text{F}} = 40\\ \\text{V}.$$\n\nLangkah 3: energi awal dan akhir sistem:\n$$E_i = \\frac{1}{2}C_1V_1^2 = \\frac{1}{2}(4{,}0 \\times 10^{-6})(100)^2 = 0{,}020\\ \\text{J} = 20\\ \\text{mJ},$$\n$$E_f = \\frac{1}{2}CV\'^2 = \\frac{1}{2}(10 \\times 10^{-6})(40)^2 = 0{,}008\\ \\text{J} = 8{,}0\\ \\text{mJ}.$$\n\nEnergi yang hilang:\n$$\\Delta E = E_i - E_f = 20 - 8{,}0 = 12{,}0\\ \\text{mJ}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menerapkan kekekalan muatan untuk memperoleh tegangan bersama $V\' = 40\\ \\text{V}$.'
            },
            {
              code: 'M1',
              text: 'Menghitung energi awal $20\\ \\text{mJ}$ dan energi akhir $8{,}0\\ \\text{mJ}$.'
            },
            {
              code: 'A1',
              text: 'Menghitung energi yang hilang $\\Delta E = 12{,}0\\ \\text{mJ}$.'
            }
          ]
        },
        {
          label: '15',
          marks: 3,
          prompt:
            'Sebuah kisi difraksi memiliki $5000$ garis per sentimeter. Cahaya monokromatik dengan panjang gelombang $500\\ \\text{nm}$ jatuh tegak lurus pada kisi tersebut. Sudut difraksi untuk pola terang orde kedua ($m = 2$) adalah ... derajat.',
          answer: '$30$',
          principle:
            'Kisi difraksi memenuhi $d\\sin\\theta = m\\lambda$, dengan $d$ jarak antar-garis kisi yang merupakan kebalikan kerapatan garis.',
          solution:
            'Langkah 1: hitung jarak antar-garis kisi dari kerapatan $5000$ garis/cm:\n$$d = \\frac{1\\ \\text{cm}}{5000} = 2{,}0 \\times 10^{-4}\\ \\text{cm} = 2{,}0 \\times 10^{-6}\\ \\text{m}.$$\n\nLangkah 2: gunakan persamaan kisi untuk orde kedua dengan $\\lambda = 500\\ \\text{nm} = 5{,}0 \\times 10^{-7}\\ \\text{m}$:\n$$\\sin\\theta = \\frac{m\\lambda}{d} = \\frac{(2)(5{,}0 \\times 10^{-7})}{2{,}0 \\times 10^{-6}} = \\frac{1{,}0 \\times 10^{-6}}{2{,}0 \\times 10^{-6}} = 0{,}50.$$\n\nLangkah 3: sudut yang memenuhi $\\sin\\theta = 0{,}50$ adalah:\n$$\\theta = 30^\\circ.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menghitung jarak antar-garis kisi $d = 2{,}0 \\times 10^{-6}\\ \\text{m}$.'
            },
            {
              code: 'M1',
              text: 'Menerapkan $d\\sin\\theta = m\\lambda$ untuk memperoleh $\\sin\\theta = 0{,}50$.'
            },
            {
              code: 'A1',
              text: 'Menentukan sudut difraksi orde kedua $\\theta = 30^\\circ$.'
            }
          ]
        }
      ]
    }
  ]
};
