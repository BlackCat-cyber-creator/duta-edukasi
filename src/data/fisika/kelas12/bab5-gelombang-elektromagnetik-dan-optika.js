import { bab, soal } from '../author.js';

export default bab({
  grade: 12,
  number: 5,
  slug: 'gelombang-elektromagnetik-dan-optika',
  title: 'Gelombang Elektromagnetik dan Optika Fisis–Geometris',
  element: 'Pemahaman Fisika: gelombang (gelombang elektromagnetik dan optika)',
  summary: {
    overview: 'Sinyal Wi-Fi, serat optik internet, kamera, kacamata, hingga pola warna-warni pada cakram optik semuanya tunduk pada hukum gelombang elektromagnetik dan optika. Bab ini membahas spektrum gelombang elektromagnetik dan pemanfaatannya, pembiasan dan pemantulan sempurna, pembentukan bayangan cermin dan lensa tipis, alat-alat optik (mata, lup, mikroskop, teropong), serta optika fisis meliputi interferensi celah ganda Young, difraksi kisi, dan polarisasi cahaya.',
    coreConcepts: [
      'Spektrum Gelombang Elektromagnetik: Gelombang elektromagnetik (EM) adalah gelombang transversal yang merambat di ruang hampa dengan laju $c = \\lambda f = 3 \\times 10^8\\ \\text{m/s}$ dan membawa energi foton $E = h f = \\dfrac{hc}{\\lambda}$. Urutan spektrum dari frekuensi terendah (panjang gelombang terpanjang) ke tertinggi: gelombang radio (siaran, komunikasi), gelombang mikro (radar, Wi-Fi, oven), inframerah (remote, termografi), cahaya tampak, ultraviolet (sterilisasi, pembentukan vitamin D), sinar-X (radiografi medis), dan sinar gamma (radioterapi kanker).',
      'Pembiasan dan Pemantulan Sempurna: Indeks bias mutlak medium memenuhi $n = \\dfrac{c}{v}$. Pada batas dua medium berlaku hukum Snellius: $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$. Jika cahaya merambat dari medium lebih rapat ($n_1$) ke kurang rapat ($n_2 < n_1$) dengan sudut datang melebihi sudut kritis $\\sin\\theta_c = \\dfrac{n_2}{n_1}$, seluruh cahaya dipantulkan kembali (pemantulan sempurna), prinsip kerja serat optik komunikasi.',
      'Cermin Lengkung dan Lensa Tipis: Pembentukan bayangan pada cermin sferis dan lensa tipis memenuhi $\\dfrac{1}{f} = \\dfrac{1}{s} + \\dfrac{1}{s\'}$ dengan perbesaran linear $M = \\left|\\dfrac{s\'}{s}\\right| = \\dfrac{h\'}{h}$. Cermin cekung dan lensa cembung memiliki $f > 0$ (konvergen), sedangkan cermin cembung dan lensa cekung memiliki $f < 0$ (divergen). Kekuatan lensa dinyatakan dalam dioptri: $P = \\dfrac{1}{f\\ (\\text{m})} = \\dfrac{100}{f\\ (\\text{cm})}$.',
      'Alat Optik (Mata, Lup, Mikroskop, dan Teropong): Rabun jauh (miopi) dibantu lensa negatif $P = -\\dfrac{100}{\\text{PR}}$; rabun dekat (hipermetropi) dibantu lensa positif $P = \\dfrac{100}{s_n} - \\dfrac{100}{\\text{PP}}$. Lup memperbesar sudut pandang $M = \\dfrac{s_n}{f}$ (mata tak berakomodasi) atau $\\dfrac{s_n}{f} + 1$ (akomodasi maksimum). Mikroskop memiliki perbesaran total $M = M_{\\text{ob}} \\times M_{\\text{ok}}$ dengan $M_{\\text{ob}} = \\dfrac{s\'_{\\text{ob}}}{s_{\\text{ob}}}$. Teropong bintang (tak berakomodasi) memiliki $M = \\dfrac{f_{\\text{ob}}}{f_{\\text{ok}}}$ dan panjang $d = f_{\\text{ob}} + f_{\\text{ok}}$.',
      'Interferensi dan Difraksi Cahaya: Pada percobaan celah ganda Young berjarak celah $d$ dan jarak layar $L$, pola terang terjadi bila $d\\sin\\theta = \\dfrac{d y}{L} = m\\lambda$ ($m = 0, 1, 2, \\dots$) dan pola gelap bila $\\dfrac{d y}{L} = (m - \\tfrac{1}{2})\\lambda$ ($m = 1, 2, \\dots$). Pada kisi difraksi dengan $N$ garis per satuan panjang ($d = \\dfrac{1}{N}$), terang orde ke-$m$ memenuhi $d\\sin\\theta = m\\lambda$.',
      'Polarisasi Cahaya: Polarisasi membuktikan bahwa cahaya adalah gelombang transversal. Ketika cahaya tak terpolarisasi berintensitas $I_0$ melewati polarisator pertama, intensitasnya menjadi $I_1 = \\dfrac{1}{2}I_0$. Setelah melewati analisator yang membentuk sudut $\\theta$ terhadap polarisator, menurut hukum Malus intensitas keluarnya $I_2 = I_1 \\cos^2\\theta$.'
    ],
    keyFormulas: [
      { label: 'Gelombang EM & pembiasan', formula: 'c = \\lambda f \\qquad n_1\\sin\\theta_1 = n_2\\sin\\theta_2 \\qquad \\sin\\theta_c = \\dfrac{n_2}{n_1}' },
      { label: 'Cermin, lensa & daya lensa', formula: '\\dfrac{1}{f} = \\dfrac{1}{s} + \\dfrac{1}{s\'} \\qquad M = \\left|\\dfrac{s\'}{s}\\right| \\qquad P = \\dfrac{100}{f\\ (\\text{cm})}' },
      { label: 'Mikroskop & teropong (tak berakomodasi)', formula: 'M_{\\text{mik}} = \\dfrac{s\'_{\\text{ob}}}{s_{\\text{ob}}} \\cdot \\dfrac{s_n}{f_{\\text{ok}}} \\qquad M_{\\text{ter}} = \\dfrac{f_{\\text{ob}}}{f_{\\text{ok}}}' },
      { label: 'Interferensi Young & kisi difraksi', formula: '\\dfrac{d y}{L} = m\\lambda \\qquad d\\sin\\theta = m\\lambda \\quad \\left(d = \\dfrac{1}{N}\\right)' },
      { label: 'Hukum Malus (polarisasi)', formula: 'I_1 = \\dfrac{1}{2}I_0 \\qquad I_2 = I_1 \\cos^2\\theta' }
    ],
    workedExamples: [
      {
        title: 'Pembentukan bayangan lensa cembung',
        problem: 'Sebuah benda diletakkan $30\\ \\text{cm}$ di depan lensa cembung berjarak fokus $20\\ \\text{cm}$. Tentukan jarak bayangan dan perbesarannya.',
        solution: '$$\\dfrac{1}{s\'} = \\dfrac{1}{f} - \\dfrac{1}{s} = \\dfrac{1}{20} - \\dfrac{1}{30} = \\dfrac{3 - 2}{60} = \\dfrac{1}{60}$$\nDiperoleh $s\' = \\mathbf{60\\ cm}$ (bernilai positif, berarti bayangan nyata dan terbalik di belakang lensa).\nPerbesaran: $M = \\left|\\dfrac{60}{30}\\right| = \\mathbf{2\\ kali}$.'
      },
      {
        title: 'Interferensi celah ganda Young',
        problem: 'Cahaya monokromatik dengan $\\lambda = 600\\ \\text{nm}$ melewati celah ganda terpisah $0{,}3\\ \\text{mm}$. Jika layar berada $1{,}5\\ \\text{m}$ di belakang celah, hitung jarak antara terang pusat dan terang ke-2.',
        solution: 'Konversi ke satuan SI: $\\lambda = 6 \\times 10^{-7}\\ \\text{m}$, $d = 3 \\times 10^{-4}\\ \\text{m}$, $L = 1{,}5\\ \\text{m}$, $m = 2$.\n$$y = \\dfrac{m \\lambda L}{d} = \\dfrac{2 \\times 6 \\times 10^{-7} \\times 1{,}5}{3 \\times 10^{-4}} = 6 \\times 10^{-3}\\ \\text{m} = \\mathbf{6\\ mm}.$$'
      },
      {
        title: 'Polarisasi melalui dua polaroid',
        problem: 'Cahaya alami (tak terpolarisasi) dengan intensitas $100\\ \\text{W/m}^2$ melewati polarisator dan analisator yang sumbu transmisinya bersudut $30^\\circ$. Berapa intensitas cahaya yang lolos dari analisator?',
        solution: 'Setelah melewati polarisator pertama: $I_1 = \\dfrac{1}{2} I_0 = \\dfrac{1}{2}(100) = 50\\ \\text{W/m}^2$.\nSetelah melewati analisator: $I_2 = I_1 \\cos^2 30^\\circ = 50 \\times \\left(\\dfrac{\\sqrt{3}}{2}\\right)^2 = 50 \\times \\dfrac{3}{4} = \\mathbf{37{,}5\\ W/m^2}$.'
      }
    ],
    misconceptions: [
      'Menganggap sinar-X dan gelombang radio memiliki kecepatan rambat berbeda di ruang hampa. Semua gelombang elektromagnetik merambat di ruang hampa dengan kelajuan sama $c = 3 \\times 10^8\\ \\text{m/s}$; perbedaannya terletak pada frekuensi dan panjang gelombangnya.',
      'Langsung memakai $I = I_0 \\cos^2\\theta$ untuk cahaya tak terpolarisasi yang melewati dua polaroid. Cahaya tak terpolarisasi mengalami penurunan menjadi setengah ($I_1 = \\frac{1}{2} I_0$) pada polaroid pertama sebelum dikalikan $\\cos^2\\theta$ pada polaroid kedua.',
      'Menuliskan tanda jarak fokus cermin cembung atau lensa cekung sebagai bilangan positif ke dalam rumus $\\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s\'}$. Cermin cembung dan lensa cekung bersifat divergen sehingga $f$ wajib bertanda negatif.'
    ],
    tutorTip: 'Untuk membiasakan urutan spektrum EM dari panjang gelombang besar ke kecil (frekuensi kecil ke besar), ingat deret "Ra-Mi-In-Ta-U-X-Ga": Radio, Mikro, Inframerah, Tampak, Ultraviolet, sinar-X, Gamma. Di sisi kanan (frekuensi tinggi), energi foton $E = hf$ paling besar dan daya tembusnya paling kuat.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Urutan spektrum gelombang elektromagnetik berikut yang disusun dari **frekuensi terendah ke frekuensi tertinggi** adalah...',
      options: [
        'sinar gamma, sinar-X, ultraviolet, cahaya tampak',
        'gelombang radio, inframerah, ultraviolet, sinar-X',
        'cahaya tampak, inframerah, gelombang mikro, gelombang radio',
        'ultraviolet, cahaya tampak, inframerah, sinar gamma'
      ],
      answer: 'B',
      hint: 'Gelombang radio memiliki frekuensi paling rendah (panjang gelombang terpanjang), sedangkan sinar gamma paling tinggi.',
      solution: '**Konsep:** Spektrum gelombang elektromagnetik disusun menurut urutan frekuensi (atau panjang gelombang) dari yang terendah ke tertinggi.\n\n**Analisis:** Frekuensi gelombang elektromagnetik berbanding terbalik dengan panjang gelombangnya, $f = c/\\lambda$. Urutan dari frekuensi terendah (panjang gelombang terpanjang) ke frekuensi tertinggi adalah: gelombang radio, gelombang mikro, inframerah, cahaya tampak, ultraviolet, sinar-X, dan sinar gamma. Sinar gamma memiliki frekuensi paling tinggi, sedangkan gelombang radio paling rendah. Pilihan lain ada yang urutannya terbalik atau melompati bagian spektrum sehingga tidak sesuai.\n\n**Kesimpulan:** Urutan dari frekuensi terendah ke tertinggi yang benar adalah gelombang radio, inframerah, ultraviolet, dan sinar-X.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebuah stasiun radio memancarkan gelombang elektromagnetik pada frekuensi $100\\ \\text{MHz}$ ($10^8\\ \\text{Hz}$). Jika cepat rambat gelombang di udara $3 \\times 10^8\\ \\text{m/s}$, panjang gelombang radio tersebut adalah...',
      options: ['$3\\ \\text{m}$', '$0{,}3\\ \\text{m}$', '$30\\ \\text{m}$', '$300\\ \\text{m}$'],
      answer: 'A',
      hint: 'Gunakan hubungan $c = \\lambda f$.',
      solution: '**Diketahui:**\n- Frekuensi gelombang radio: $f = 100\\ \\text{MHz} = 100 \\times 10^6\\ \\text{Hz} = 10^8\\ \\text{Hz}$\n- Cepat rambat gelombang elektromagnetik di udara: $c = 3 \\times 10^8\\ \\text{m/s}$\n\n**Ditanya:** Panjang gelombang $\\lambda$.\n\n**Langkah Penyelesaian:**\n1. Gunakan hubungan antara cepat rambat, panjang gelombang, dan frekuensi:\n$$c = \\lambda f \\quad \\Longrightarrow \\quad \\lambda = \\frac{c}{f}$$\n2. Substitusi nilai besaran:\n$$\\lambda = \\frac{3 \\times 10^8\\ \\text{m/s}}{10^8\\ \\text{Hz}} = 3\\ \\text{m}$$\n\n**Kesimpulan:** Panjang gelombang radio tersebut adalah $3\\ \\text{m}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Cahaya merambat di ruang hampa dengan kelajuan $3 \\times 10^8\\ \\text{m/s}$. Ketika cahaya memasuki kaca dengan indeks bias $n = 1{,}5$, kelajuan cahaya di dalam kaca menjadi...',
      options: ['$4{,}5 \\times 10^8\\ \\text{m/s}$', '$1{,}5 \\times 10^8\\ \\text{m/s}$', '$3{,}0 \\times 10^8\\ \\text{m/s}$', '$2{,}0 \\times 10^8\\ \\text{m/s}$'],
      answer: 'D',
      hint: 'Hubungan indeks bias dan kecepatan adalah $n = c / v$.',
      solution: '**Diketahui:**\n- Kelajuan cahaya di ruang hampa: $c = 3 \\times 10^8\\ \\text{m/s}$\n- Indeks bias kaca: $n = 1{,}5$\n\n**Ditanya:** Kelajuan cahaya di dalam kaca $v$.\n\n**Langkah Penyelesaian:**\n1. Indeks bias medium didefinisikan sebagai perbandingan kelajuan cahaya di ruang hampa terhadap kelajuan cahaya di dalam medium:\n$$n = \\frac{c}{v} \\quad \\Longrightarrow \\quad v = \\frac{c}{n}$$\n2. Substitusi nilai:\n$$v = \\frac{3 \\times 10^8\\ \\text{m/s}}{1{,}5} = 2{,}0 \\times 10^8\\ \\text{m/s}$$\n\n**Kesimpulan:** Kelajuan cahaya di dalam kaca menjadi $2{,}0 \\times 10^8\\ \\text{m/s}$, lebih kecil daripada kelajuannya di ruang hampa.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Serat optik mengirimkan data internet berkecepatan tinggi dengan memerangkap pulsa cahaya di dalam inti serat melalui pemantulan sempurna. Dua syarat terjadinya pemantulan sempurna adalah...',
      options: [
        'cahaya merambat dari medium kurang rapat ke lebih rapat dengan sudut datang lebih kecil dari sudut kritis',
        'cahaya merambat dari medium lebih rapat ke kurang rapat dengan sudut datang sama dengan nol',
        'cahaya merambat dari medium lebih rapat ke kurang rapat dengan sudut datang lebih besar dari sudut kritis',
        'indeks bias selubung (cladding) lebih besar daripada indeks bias inti (core)'
      ],
      answer: 'C',
      hint: 'Sinar harus menuju medium berindeks bias lebih kecil dan sudut datangnya melampaui batas pembiasan $90^\\circ$.',
      solution: '**Konsep:** Pemantulan sempurna adalah pemantulan seluruh cahaya pada batas dua medium tanpa ada bagian yang dibiaskan keluar.\n\n**Analisis:** Syarat terjadinya pemantulan sempurna ada dua. Pertama, cahaya harus merambat dari medium yang lebih rapat (indeks bias lebih besar, $n_1 > n_2$) menuju medium yang kurang rapat (indeks bias lebih kecil). Kedua, sudut datang harus lebih besar daripada sudut kritis ($\\theta_i > \\theta_c$), dengan $\\sin\\theta_c = n_2/n_1$. Bila cahaya bergerak dari medium kurang rapat ke lebih rapat, atau sudut datangnya lebih kecil dari sudut kritis, yang terjadi adalah pembiasan dan pemantulan sebagian. Prinsip inilah yang dimanfaatkan pada serat optik untuk memerangkap pulsa cahaya di dalam inti serat.\n\n**Kesimpulan:** Pemantulan sempurna terjadi bila cahaya merambat dari medium lebih rapat ke kurang rapat dengan sudut datang lebih besar daripada sudut kritis.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Gejala optika fisis yang membuktikan bahwa gelombang cahaya merupakan gelombang transversal adalah...',
      options: ['pemantulan', 'pembiasan', 'interferensi', 'polarisasi'],
      answer: 'D',
      hint: 'Gelombang longitudinal (seperti bunyi) dapat memantul, membias, dan berinterferensi, tetapi tidak dapat mengalami peristiwa ini.',
      solution: '**Konsep:** Polarisasi adalah peristiwa tersaringnya arah getar gelombang sehingga hanya bergetar pada satu bidang tertentu.\n\n**Analisis:** Hanya gelombang transversal yang memiliki arah getar tegak lurus terhadap arah rambat sehingga dapat terpolarisasi. Gelombang longitudinal, seperti bunyi, arah getarnya sejajar arah rambat sehingga tidak dapat dipolarisasi. Peristiwa pemantulan, pembiasan, dan interferensi dapat dialami oleh gelombang transversal maupun longitudinal. Karena cahaya dapat mengalami polarisasi, terbukti bahwa gelombang cahaya adalah gelombang transversal.\n\n**Kesimpulan:** Gejala optika fisis yang membuktikan gelombang cahaya bersifat transversal adalah polarisasi.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Perhatikan gambar pembentukan bayangan pada lensa cembung berikut. Sebuah benda diletakkan pada jarak $36\\ \\text{cm}$ di depan lensa cembung yang memiliki jarak fokus $12\\ \\text{cm}$. Jarak bayangan $s\'$ dan sifat bayangan yang terbentuk adalah...',
      options: [
        '$18\\ \\text{cm}$, nyata, terbalik, diperkecil',
        '$18\\ \\text{cm}$, maya, tegak, diperbesar',
        '$24\\ \\text{cm}$, nyata, terbalik, diperbesar',
        '$9\\ \\text{cm}$, nyata, terbalik, diperkecil'
      ],
      answer: 'A',
      hint: 'Gunakan rumus lensa tipis $\\dfrac{1}{s\'} = \\dfrac{1}{f} - \\dfrac{1}{s}$ dan bandingkan ukuran bayangan dengan $M = |s\'/s|$.',
      solution: '**Diketahui:**\n- Jarak benda: $s = 36\\ \\text{cm}$\n- Jarak fokus lensa cembung: $f = 12\\ \\text{cm}$\n\n**Ditanya:** Jarak bayangan $s\'$ dan sifat bayangan.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus lensa tipis:\n$$\\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s\'} \\quad \\Longrightarrow \\quad \\frac{1}{s\'} = \\frac{1}{f} - \\frac{1}{s}$$\n2. Substitusi nilai:\n$$\\frac{1}{s\'} = \\frac{1}{12} - \\frac{1}{36} = \\frac{3 - 1}{36} = \\frac{2}{36} = \\frac{1}{18} \\implies s\' = 18\\ \\text{cm}$$\n3. Karena $s\'$ positif dan benda berada di depan lensa cembung di luar titik fokus ($s > f$), bayangan bersifat nyata dan terbalik. Perbesarannya:\n$$M = \\left|\\frac{s\'}{s}\\right| = \\frac{18}{36} = 0{,}5 < 1$$\nsehingga bayangan diperkecil.\n\n**Kesimpulan:** Jarak bayangan $18\\ \\text{cm}$ dan bayangannya nyata, terbalik, serta diperkecil.\n\nJawaban: **A**.',
      visual: {
        type: 'optics',
        props: {
          title: 'Pembentukan Bayangan Lensa Cembung',
          kind: 'convex-lens',
          focalLabel: 'f = 12 cm',
          objectDistLabel: 's = 36 cm',
          imageDistLabel: "s' = ?"
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Perhatikan diagram pembentukan bayangan pada cermin cekung berikut. Benda setinggi $6\\ \\text{cm}$ diletakkan $30\\ \\text{cm}$ di depan cermin cekung berjarak fokus $10\\ \\text{cm}$. Tinggi bayangan yang terbentuk adalah...',
      options: ['$2\\ \\text{cm}$', '$3\\ \\text{cm}$', '$6\\ \\text{cm}$', '$12\\ \\text{cm}$'],
      answer: 'B',
      hint: 'Hitung dahulu jarak bayangan $s\'$ dari $\\dfrac{1}{f} = \\dfrac{1}{s} + \\dfrac{1}{s\'}$, lalu tentukan $h\' = \\left|\\dfrac{s\'}{s}\\right| h$.',
      solution: '**Diketahui:**\n- Tinggi benda: $h = 6\\ \\text{cm}$\n- Jarak benda: $s = 30\\ \\text{cm}$\n- Jarak fokus cermin cekung: $f = 10\\ \\text{cm}$\n\n**Ditanya:** Tinggi bayangan $h\'$.\n\n**Langkah Penyelesaian:**\n1. Hitung jarak bayangan dengan rumus cermin:\n$$\\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s\'} \\quad \\Longrightarrow \\quad \\frac{1}{s\'} = \\frac{1}{10} - \\frac{1}{30} = \\frac{3 - 1}{30} = \\frac{2}{30}$$\n$$s\' = \\frac{30}{2} = 15\\ \\text{cm}$$\n2. Hitung perbesaran:\n$$M = \\left|\\frac{s\'}{s}\\right| = \\frac{15}{30} = 0{,}5$$\n3. Tinggi bayangan:\n$$h\' = M \\times h = 0{,}5 \\times 6\\ \\text{cm} = 3\\ \\text{cm}$$\n\n**Kesimpulan:** Tinggi bayangan yang terbentuk adalah $3\\ \\text{cm}$ (nyata, terbalik, dan diperkecil).\n\nJawaban: **B**.',
      visual: {
        type: 'optics',
        props: {
          title: 'Pembentukan Bayangan Cermin Cekung',
          kind: 'concave-mirror',
          focalLabel: 'f = 10 cm',
          objectDistLabel: 's = 30 cm',
          objectHeightLabel: 'h = 6 cm',
          imageDistLabel: "s' = ?"
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Seorang pelajar penderita rabun jauh (miopi) hanya mampu melihat benda dengan jelas paling jauh pada jarak $200\\ \\text{cm}$. Kekuatan dan jenis lensa kacamata yang dibutuhkannya agar dapat melihat benda sangat jauh dengan jelas adalah...',
      options: [
        '$+0{,}5\\ \\text{dioptri}$ (lensa cembung)',
        '$-2{,}0\\ \\text{dioptri}$ (lensa cekung)',
        '$-0{,}5\\ \\text{dioptri}$ (lensa cekung)',
        '$+2{,}0\\ \\text{dioptri}$ (lensa cembung)'
      ],
      answer: 'C',
      hint: 'Untuk penderita miopi dengan titik jauh (PR) dalam cm, kekuatan lensa memenuhi $P = -100 / \\text{PR}$.',
      solution: '**Diketahui:**\n- Titik jauh penderita miopi (rabun jauh): $\\text{PR} = 200\\ \\text{cm}$\n- Mata dapat melihat jelas benda sangat jauh (tak terhingga).\n\n**Ditanya:** Kekuatan lensa kacamata $P$ dan jenisnya.\n\n**Langkah Penyelesaian:**\n1. Penderita miopi tidak mampu memfokuskan sinar sejajar dari benda jauh tepat di retina; bayangan jatuh di depan retina. Agar dapat melihat benda jauh dengan jelas, lensa harus membentuk bayangan maya tepat di titik jauhnya, sehingga diperlukan lensa cekung (negatif).\n2. Kekuatan lensa kacamata untuk miopi dengan titik jauh dalam cm dirumuskan:\n$$P = -\\frac{100}{\\text{PR}}$$\n3. Substitusi nilai:\n$$P = -\\frac{100}{200} = -0{,}5\\ \\text{dioptri}$$\n\n**Kesimpulan:** Pelajar tersebut memerlukan lensa cekung berkekuatan $-0{,}5\\ \\text{dioptri}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Cahaya monokromatik berpanjang gelombang $500\\ \\text{nm}$ menyinari tegak lurus dua celah sempit yang terpisah sejauh $0{,}2\\ \\text{mm}$. Pola interferensi diamati pada layar yang berjarak $1{,}6\\ \\text{m}$ dari celah. Jarak antara garis terang pusat dan garis terang orde ke-2 adalah...',
      options: ['$4\\ \\text{mm}$', '$6\\ \\text{mm}$', '$12\\ \\text{mm}$', '$8\\ \\text{mm}$'],
      answer: 'D',
      hint: 'Gunakan rumus interferensi celah ganda Young $\\dfrac{d y}{L} = m \\lambda$ dengan $m = 2$.',
      solution: '**Diketahui:**\n- Panjang gelombang: $\\lambda = 500\\ \\text{nm} = 5 \\times 10^{-7}\\ \\text{m}$\n- Jarak antar-celah: $d = 0{,}2\\ \\text{mm} = 2 \\times 10^{-4}\\ \\text{m}$\n- Jarak celah ke layar: $L = 1{,}6\\ \\text{m}$\n- Orde terang: $m = 2$\n\n**Ditanya:** Jarak garis terang orde ke-2 dari garis terang pusat, $y$.\n\n**Langkah Penyelesaian:**\n1. Pada interferensi celah ganda Young, posisi garis terang memenuhi:\n$$d\\sin\\theta = m\\lambda \\approx d\\frac{y}{L} \\quad \\Longrightarrow \\quad y = \\frac{m\\lambda L}{d}$$\n2. Substitusi nilai dengan satuan meter:\n$$y = \\frac{2 \\times 5 \\times 10^{-7}\\ \\text{m} \\times 1{,}6\\ \\text{m}}{2 \\times 10^{-4}\\ \\text{m}} = \\frac{1{,}6 \\times 10^{-6}}{2 \\times 10^{-4}} = 8 \\times 10^{-3}\\ \\text{m}$$\n3. Konversi ke milimeter:\n$$y = 8 \\times 10^{-3}\\ \\text{m} = 8\\ \\text{mm}$$\n\n**Kesimpulan:** Jarak antara garis terang pusat dan garis terang orde ke-2 adalah $8\\ \\text{mm}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Cahaya tak terpolarisasi berintensitas $I_0 = 80\\ \\text{W/m}^2$ dilewatkan pada dua keping polaroid (polarisator dan analisator) yang sumbu transmisinya saling membentuk sudut $60^\\circ$. Intensitas cahaya yang keluar dari analisator adalah...',
      options: ['$10\\ \\text{W/m}^2$', '$20\\ \\text{W/m}^2$', '$40\\ \\text{W/m}^2$', '$30\\ \\text{W/m}^2$'],
      answer: 'A',
      hint: 'Polarisator pertama memotong intensitas menjadi setengahnya ($I_1 = \\frac{1}{2}I_0$), lalu analisator menerapkan hukum Malus $I_2 = I_1 \\cos^2 60^\\circ$.',
      solution: '**Diketahui:**\n- Intensitas cahaya tak terpolarisasi mula-mula: $I_0 = 80\\ \\text{W/m}^2$\n- Sudut antara sumbu transmisi polarisator dan analisator: $\\theta = 60^\\circ$\n\n**Ditanya:** Intensitas cahaya yang keluar dari analisator, $I_2$.\n\n**Langkah Penyelesaian:**\n1. Saat melewati polarisator pertama, cahaya tak terpolarisasi menjadi terpolarisasi dengan intensitas setengahnya:\n$$I_1 = \\frac{1}{2} I_0 = \\frac{1}{2} \\times 80\\ \\text{W/m}^2 = 40\\ \\text{W/m}^2$$\n2. Saat melewati analisator, berlaku hukum Malus:\n$$I_2 = I_1\\cos^2\\theta = 40\\ \\text{W/m}^2 \\times \\cos^2 60^\\circ = 40 \\times \\left(\\frac{1}{2}\\right)^2$$\n$$I_2 = 40 \\times \\frac{1}{4} = 10\\ \\text{W/m}^2$$\n\n**Kesimpulan:** Intensitas cahaya yang keluar dari analisator adalah $10\\ \\text{W/m}^2$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seberkas cahaya merambat di dalam suatu prisma optik transparan dengan cepat rambat $1{,}5 \\times 10^8\\ \\text{m/s}$ ($c = 3 \\times 10^8\\ \\text{m/s}$) menuju batas udara ($n_{\\text{udara}} = 1$). Sudut kritis pada batas prisma–udara agar terjadi pemantulan sempurna adalah...',
      options: ['$45^\\circ$', '$30^\\circ$', '$60^\\circ$', '$15^\\circ$'],
      answer: 'B',
      hint: 'Tentukan dahulu indeks bias prisma $n_1 = c / v$, lalu gunakan $\\sin\\theta_c = n_2 / n_1$.',
      solution: '**Diketahui:**\n- Cepat rambat cahaya di prisma: $v = 1{,}5 \\times 10^8\\ \\text{m/s}$\n- Cepat rambat cahaya di ruang hampa: $c = 3 \\times 10^8\\ \\text{m/s}$\n- Indeks bias udara: $n_2 = 1$\n\n**Ditanya:** Sudut kritis prisma–udara $\\theta_c$.\n\n**Langkah Penyelesaian:**\n1. Hitung indeks bias prisma:\n$$n_1 = \\frac{c}{v} = \\frac{3 \\times 10^8\\ \\text{m/s}}{1{,}5 \\times 10^8\\ \\text{m/s}} = 2$$\n2. Sudut kritis memenuhi:\n$$\\sin\\theta_c = \\frac{n_2}{n_1} = \\frac{1}{2}$$\n3. Sudut yang sinusnya $\\dfrac{1}{2}$ adalah:\n$$\\theta_c = 30^\\circ$$\n\n**Kesimpulan:** Sudut kritis pada batas prisma–udara adalah $30^\\circ$; pemantulan sempurna terjadi bila sudut datang lebih besar dari $30^\\circ$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Cahaya monokromatik dengan panjang gelombang $500\\ \\text{nm}$ jatuh tegak lurus pada kisi difraksi yang memiliki $5.000\\ \\text{garis/cm}$. Sudut deviasi garis terang orde ke-2 ($m = 2$) yang dihasilkan kisi adalah...',
      options: ['$15^\\circ$', '$45^\\circ$', '$30^\\circ$', '$60^\\circ$'],
      answer: 'C',
      hint: 'Cari konstanta kisi $d = \\dfrac{1\\ \\text{cm}}{5.000}$ dalam meter, lalu gunakan $d\\sin\\theta = m\\lambda$.',
      solution: '**Diketahui:**\n- Panjang gelombang: $\\lambda = 500\\ \\text{nm} = 5 \\times 10^{-7}\\ \\text{m}$\n- Jumlah garis kisi: $N = 5.000\\ \\text{garis/cm}$\n- Orde terang: $m = 2$\n\n**Ditanya:** Sudut deviasi $\\theta$ untuk garis terang orde ke-2.\n\n**Langkah Penyelesaian:**\n1. Hitung konstanta kisi (jarak antar-garis):\n$$d = \\frac{1\\ \\text{cm}}{5.000} = \\frac{10^{-2}\\ \\text{m}}{5.000} = 2 \\times 10^{-6}\\ \\text{m}$$\n2. Gunakan rumus kisi difraksi:\n$$d\\sin\\theta = m\\lambda \\quad \\Longrightarrow \\quad \\sin\\theta = \\frac{m\\lambda}{d}$$\n3. Substitusi nilai:\n$$\\sin\\theta = \\frac{2 \\times 5 \\times 10^{-7}\\ \\text{m}}{2 \\times 10^{-6}\\ \\text{m}} = 0{,}5 \\implies \\theta = 30^\\circ$$\n\n**Kesimpulan:** Sudut deviasi garis terang orde ke-2 yang dihasilkan kisi adalah $30^\\circ$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah mikroskop memiliki lensa objektif dengan jarak fokus $2\\ \\text{cm}$ dan lensa okuler dengan jarak fokus $5\\ \\text{cm}$. Sebuah preparat diletakkan $2{,}5\\ \\text{cm}$ di depan lensa objektif dan diamati dengan mata **tidak berakomodasi** ($s_n = 25\\ \\text{cm}$). Perbesaran total bayangan mikroskop tersebut adalah...',
      options: ['$9\\ \\text{kali}$', '$24\\ \\text{kali}$', '$15\\ \\text{kali}$', '$20\\ \\text{kali}$'],
      answer: 'D',
      hint: 'Hitung jarak bayangan objektif $s\'_{\\text{ob}}$ dan $M_{\\text{ob}} = s\'_{\\text{ob}} / s_{\\text{ob}}$, lalu kalikan dengan $M_{\\text{ok}} = s_n / f_{\\text{ok}}$.',
      solution: '**Diketahui:**\n- Jarak fokus objektif: $f_{\\text{ob}} = 2\\ \\text{cm}$\n- Jarak fokus okuler: $f_{\\text{ok}} = 5\\ \\text{cm}$\n- Jarak benda ke objektif: $s_{\\text{ob}} = 2{,}5\\ \\text{cm}$\n- Titik dekat mata normal: $s_n = 25\\ \\text{cm}$\n- Mata tidak berakomodasi.\n\n**Ditanya:** Perbesaran total mikroskop $M$.\n\n**Langkah Penyelesaian:**\n1. Hitung jarak bayangan objektif:\n$$\\frac{1}{s\'_{\\text{ob}}} = \\frac{1}{f_{\\text{ob}}} - \\frac{1}{s_{\\text{ob}}} = \\frac{1}{2} - \\frac{1}{2{,}5} = 0{,}5 - 0{,}4 = 0{,}1$$\n$$s\'_{\\text{ob}} = 10\\ \\text{cm}$$\n2. Perbesaran objektif:\n$$M_{\\text{ob}} = \\frac{s\'_{\\text{ob}}}{s_{\\text{ob}}} = \\frac{10}{2{,}5} = 4\\ \\text{kali}$$\n3. Untuk mata tidak berakomodasi, perbesaran okuler:\n$$M_{\\text{ok}} = \\frac{s_n}{f_{\\text{ok}}} = \\frac{25}{5} = 5\\ \\text{kali}$$\n4. Perbesaran total:\n$$M = M_{\\text{ob}} \\times M_{\\text{ok}} = 4 \\times 5 = 20\\ \\text{kali}$$\n\n**Kesimpulan:** Perbesaran total bayangan mikroskop tersebut adalah $20\\ \\text{kali}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah teropong bintang digunakan dengan mata tidak berakomodasi menghasilkan perbesaran sudut $10\\ \\text{kali}$ dan panjang teropong $110\\ \\text{cm}$. Jarak fokus lensa objektif dan lensa okuler teropong tersebut berturut-turut adalah...',
      options: [
        '$f_{\\text{ob}} = 100\\ \\text{cm}$ dan $f_{\\text{ok}} = 10\\ \\text{cm}$',
        '$f_{\\text{ob}} = 10\\ \\text{cm}$ dan $f_{\\text{ok}} = 100\\ \\text{cm}$',
        '$f_{\\text{ob}} = 99\\ \\text{cm}$ dan $f_{\\text{ok}} = 11\\ \\text{cm}$',
        '$f_{\\text{ob}} = 110\\ \\text{cm}$ dan $f_{\\text{ok}} = 11\\ \\text{cm}$'
      ],
      answer: 'A',
      hint: 'Untuk mata tak berakomodasi pada teropong bintang, $M = f_{\\text{ob}} / f_{\\text{ok}}$ dan $d = f_{\\text{ob}} + f_{\\text{ok}}$.',
      solution: '**Diketahui:**\n- Perbesaran sudut teropong bintang (mata tidak berakomodasi): $M = 10\\ \\text{kali}$\n- Panjang teropong: $d = 110\\ \\text{cm}$\n\n**Ditanya:** Jarak fokus objektif $f_{\\text{ob}}$ dan okuler $f_{\\text{ok}}$.\n\n**Langkah Penyelesaian:**\n1. Untuk teropong bintang dengan mata tidak berakomodasi, bayangan objektif jatuh di titik fokus okuler, sehingga panjang teropong:\n$$d = f_{\\text{ob}} + f_{\\text{ok}} = 110\\ \\text{cm}$$\ndan perbesarannya:\n$$M = \\frac{f_{\\text{ob}}}{f_{\\text{ok}}} = 10 \\quad \\Longrightarrow \\quad f_{\\text{ob}} = 10 f_{\\text{ok}}$$\n2. Substitusi ke persamaan panjang teropong:\n$$10 f_{\\text{ok}} + f_{\\text{ok}} = 110 \\implies 11 f_{\\text{ok}} = 110 \\implies f_{\\text{ok}} = 10\\ \\text{cm}$$\n3. Maka:\n$$f_{\\text{ob}} = 10 \\times 10\\ \\text{cm} = 100\\ \\text{cm}$$\n\n**Kesimpulan:** Jarak fokus lensa objektif dan okuler berturut-turut adalah $100\\ \\text{cm}$ dan $10\\ \\text{cm}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Percobaan celah ganda Young dilakukan di udara ($n_{\\text{udara}} = 1$) dan menghasilkan jarak antara dua garis terang yang berdekatan sebesar $6\\ \\text{mm}$. Jika seluruh perangkat percobaan dicelupkan ke dalam zat cair transparan berindeks bias $n = 1{,}5$ tanpa mengubah jarak celah maupun layar, jarak antara dua garis terang berdekatan sekarang menjadi...',
      options: ['$9\\ \\text{mm}$', '$4\\ \\text{mm}$', '$6\\ \\text{mm}$', '$3\\ \\text{mm}$'],
      answer: 'B',
      hint: 'Di dalam medium berindeks bias $n$, panjang gelombang cahaya memendek menjadi $\\lambda\' = \\lambda / n$.',
      solution: '**Diketahui:**\n- Jarak antar-garis terang berdekatan di udara: $\\Delta y = 6\\ \\text{mm}$\n- Indeks bias udara: $n_{\\text{udara}} = 1$\n- Indeks bias zat cair: $n = 1{,}5$\n- Jarak celah $d$ dan jarak layar $L$ tetap.\n\n**Ditanya:** Jarak antar-garis terang berdekatan di dalam zat cair, $\\Delta y\'$.\n\n**Langkah Penyelesaian:**\n1. Jarak antar-garis terang berdekatan pada celah ganda Young:\n$$\\Delta y = \\frac{\\lambda L}{d}$$\n2. Di dalam medium berindeks bias $n$, panjang gelombang cahaya memendek menjadi:\n$$\\lambda\' = \\frac{\\lambda}{n}$$\nsehingga jarak antar-garis menjadi:\n$$\\Delta y\' = \\frac{\\lambda\' L}{d} = \\frac{\\lambda L}{n d} = \\frac{\\Delta y}{n}$$\n3. Substitusi nilai:\n$$\\Delta y\' = \\frac{6\\ \\text{mm}}{1{,}5} = 4\\ \\text{mm}$$\n\n**Kesimpulan:** Jarak antara dua garis terang berdekatan di dalam zat cair menjadi $4\\ \\text{mm}$.\n\nJawaban: **B**.'
    })
  ]
});
