import { bab, soal } from '../author.js';

export default bab({
  grade: 11,
  number: 5,
  slug: 'getaran-gelombang-dan-bunyi',
  title: 'Getaran Harmonik, Gelombang, dan Bunyi',
  element: 'Pemahaman Fisika: gejala gelombang, getaran harmonik, dan bunyi',
  summary: {
    overview: 'Dari ayunan bandul jam kuno, senar gitar yang dipetik, hingga sirine ambulans yang nadanya berubah saat melintas cepat, semuanya mengikuti hukum getaran dan gelombang. Bab ini mempelajari gerak harmonik sederhana pada pegas dan bandul, persamaan gelombang berjalan dan gelombang stasioner, cepat rambat gelombang pada dawai, resonansi pada pipa organa, efek Doppler, serta intensitas dan taraf intensitas bunyi.',
    coreConcepts: [
      'Gerak Harmonik Sederhana pada Pegas dan Bandul: Gerak harmonik sederhana (GHS) terjadi akibat gaya pemulih yang sebanding dengan simpangan dan berlawanan arah ($F = -ky$). Periode sistem pegas adalah $T = 2\\pi\\sqrt{\\dfrac{m}{k}}$ dan periode bandul matematis sudut kecil adalah $T = 2\\pi\\sqrt{\\dfrac{L}{g}}$. Pegas yang dirangkai paralel memiliki $k_p = k_1 + k_2$, sedangkan seri memenuhi $\\dfrac{1}{k_s} = \\dfrac{1}{k_1} + \\dfrac{1}{k_2}$.',
      'Kinematika dan Energi GHS: Persamaan simpangan GHS $y = A\\sin(\\omega t + \\phi_0)$ menghasilkan kecepatan $v = \\omega A\\cos(\\omega t + \\phi_0) = \\omega\\sqrt{A^2 - y^2}$ dan percepatan $a = -\\omega^2 y$. Di titik setimbang ($y = 0$), kelajuan dan energi kinetik maksimum; di titik balik ($y = \\pm A$), kelajuan nol dan energi potensial maksimum. Energi mekanik totalnya kekal: $E_m = \\tfrac{1}{2}kA^2 = \\tfrac{1}{2}m\\omega^2 A^2$.',
      'Gelombang Berjalan: Gelombang mekanik yang merambat dengan amplitudo tetap dinyatakan oleh $y = A\\sin(\\omega t \\mp kx)$, dengan $\\omega = 2\\pi f$, bilangan gelombang $k = \\dfrac{2\\pi}{\\lambda}$, dan cepat rambat $v = \\lambda f = \\dfrac{\\omega}{k}$. Tanda negatif ($-kx$) menunjukkan gelombang merambat ke arah $+x$ (kanan), sedangkan tanda positif ($+kx$) merambat ke arah $-x$ (kiri). Beda fase dua titik berjarak $\\Delta x$ adalah $\\Delta\\varphi = \\dfrac{\\Delta x}{\\lambda}$.',
      'Gelombang Stasioner: Superposisi gelombang datang dan gelombang pantul menghasilkan gelombang berdiri. Pada ujung terikat, simpul terbentuk di ujung pantul ($x = 0$) dengan persamaan $y_s = 2A\\sin(kx)\\cos(\\omega t)$ dan letak simpul ke-$n$ di $x_n = (n - 1)\\dfrac{\\lambda}{2}$. Pada ujung bebas, perut terbentuk di ujung pantul dengan persamaan $y_s = 2A\\cos(kx)\\sin(\\omega t)$ dan letak perut ke-$n$ di $x_n = (n - 1)\\dfrac{\\lambda}{2}$. Cepat rambat pada dawai (hukum Melde) adalah $v = \\sqrt{\\dfrac{F}{\\mu}} = \\sqrt{\\dfrac{FL}{m}}$.',
      'Pipa Organa dan Efek Doppler: Frekuensi harmonik ke-$n$ ($n = 0, 1, 2, \\dots$) pada dawai dan pipa organa terbuka memenuhi $f_n = \\dfrac{(n+1)v}{2L}$, sedangkan pada pipa organa tertutup hanya memuat kelipatan ganjil $f_n = \\dfrac{(2n+1)v}{4L}$. Akibat gerak relatif sumber bunyi ($v_s$) dan pendengar ($v_p$), frekuensi yang terdengar berubah menurut efek Doppler: $f_p = \\dfrac{v \\pm v_p}{v \\mp v_s}f_s$.',
      'Intensitas dan Taraf Intensitas Bunyi: Intensitas bunyi adalah daya tiap satuan luas permukaan bola yang ditembus gelombang: $I = \\dfrac{P}{4\\pi r^2}$. Tingkat kebisingan dinyatakan dalam taraf intensitas (dB): $TI = 10\\log\\left(\\dfrac{I}{I_0}\\right)$ dengan $I_0 = 10^{-12}\\text{ W/m}^2$. Untuk $n$ sumber identik berlaku $TI_n = TI_1 + 10\\log n$, dan untuk perubahan jarak berlaku $TI_2 = TI_1 - 20\\log\\left(\\dfrac{r_2}{r_1}\\right)$.'
    ],
    keyFormulas: [
      { label: 'Periode pegas & bandul', formula: 'T_{\\text{pegas}} = 2\\pi\\sqrt{\\dfrac{m}{k}} \\qquad T_{\\text{bandul}} = 2\\pi\\sqrt{\\dfrac{L}{g}}' },
      { label: 'Kecepatan & energi GHS', formula: 'v = \\omega\\sqrt{A^2 - y^2} \\qquad E_m = \\tfrac{1}{2}kA^2' },
      { label: 'Gelombang berjalan', formula: 'y = A\\sin(\\omega t \\mp kx) \\qquad k = \\dfrac{2\\pi}{\\lambda} \\qquad v = \\dfrac{\\omega}{k}' },
      { label: 'Hukum Melde pada dawai', formula: 'v = \\sqrt{\\dfrac{F}{\\mu}} = \\sqrt{\\dfrac{F L}{m}}' },
      { label: 'Pipa organa terbuka & tertutup', formula: 'f_{n,\\text{terbuka}} = \\dfrac{(n+1)v}{2L} \\qquad f_{n,\\text{tertutup}} = \\dfrac{(2n+1)v}{4L}' },
      { label: 'Efek Doppler & taraf intensitas', formula: 'f_p = \\dfrac{v \\pm v_p}{v \\mp v_s}f_s \\qquad TI = 10\\log\\left(\\dfrac{I}{I_0}\\right)' }
    ],
    workedExamples: [
      {
        title: 'Analisis persamaan gelombang berjalan',
        problem: 'Sebuah gelombang tali memenuhi $y = 0{,}04\\sin(20\\pi t - 0{,}5\\pi x)$ dengan $x, y$ dalam meter dan $t$ dalam sekon. Tentukan amplitudo, frekuensi, panjang gelombang, cepat rambat, dan arah rambatnya.',
        solution: 'Dari persamaan: $A = 0{,}04\\text{ m}$, $\\omega = 20\\pi\\text{ rad/s}$, dan $k = 0{,}5\\pi\\text{ m}^{-1}$.\nFrekuensi: $f = \\dfrac{\\omega}{2\\pi} = \\dfrac{20\\pi}{2\\pi} = 10\\text{ Hz}$.\nPanjang gelombang: $\\lambda = \\dfrac{2\\pi}{k} = \\dfrac{2\\pi}{0{,}5\\pi} = 4\\text{ m}$.\nCepat rambat: $v = \\lambda f = 4 \\times 10 = 40\\text{ m/s}$ ke arah $+x$ (karena tanda di depan $kx$ negatif).'
      },
      {
        title: 'Menghitung frekuensi terukur pada efek Doppler',
        problem: 'Sebuah ambulans melaju $20\\text{ m/s}$ mendekati pengamat yang diam di tepi jalan sambil membunyikan sirine $640\\text{ Hz}$. Jika cepat rambat bunyi di udara $340\\text{ m/s}$, berapa frekuensi sirine yang didengar pengamat?',
        solution: 'Pengamat diam ($v_p = 0$) dan sumber mendekati pendengar (tanda minus pada penyebut).\n$f_p = \\dfrac{340 + 0}{340 - 20} \\times 640 = \\dfrac{340}{320} \\times 640 = 680\\text{ Hz}$.'
      },
      {
        title: 'Taraf intensitas terhadap jumlah sumber dan jarak',
        problem: 'Satu mesin pabrik menimbulkan taraf intensitas $60\\text{ dB}$ pada jarak $5\\text{ m}$. Berapa taraf intensitas jika $10$ mesin identik dinyalakan bersamaan dan diamati pada jarak $50\\text{ m}$?',
        solution: 'Penambahan karena $10$ sumber: $+10\\log 10 = +10\\text{ dB}$.\nPenurunan karena jarak $5\\text{ m} \\to 50\\text{ m}$: $-20\\log\\left(\\dfrac{50}{5}\\right) = -20\\text{ dB}$.\nTotal: $TI = 60 + 10 - 20 = 50\\text{ dB}$.'
      }
    ],
    misconceptions: [
      'Mengira tanda minus pada $y = A\\sin(\\omega t - kx)$ berarti gelombang merambat ke kiri. Justru tanda minus sebelum $kx$ menunjukkan gelombang merambat ke arah sumbu-$x$ positif (kanan).',
      'Menganggap benda yang bergetar harmonik berkecepatan maksimum saat berada di amplitudo ($y = A$). Di titik balik $y = \\pm A$ benda berhenti sesaat ($v = 0$) sedangkan percepatannya maksimum; kecepatan maksimum terjadi di titik setimbang ($y = 0$).',
      'Menjumlahkan taraf intensitas secara aritmetis biasa (mengira $10$ sumber menghasilkan $10 \\times TI_1$). Skala desibel bersifat logaritmik sehingga $10$ sumber identik hanya menambah $10\\text{ dB}$.'
    ],
    tutorTip: 'Untuk tanda pada Efek Doppler $f_p = \\dfrac{v \\pm v_p}{v \\mp v_s}f_s$, cukup ingat: jika saling mendekat frekuensi harus NAIK (pembilang $+$ atau penyebut $-$); jika saling menjauh frekuensi harus TURUN (pembilang $-$ atau penyebut $+$).'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Sebuah beban bermassa $m$ digantungkan pada sebuah pegas dan bergetar harmonik sederhana dengan periode $2\\text{ s}$. Jika beban diganti dengan beban lain bermassa $4m$ pada pegas yang sama, periode getarannya menjadi...',
      options: ['1 s', '4 s', '8 s', '0,5 s'],
      answer: 'B',
      hint: 'Gunakan hubungan periode pegas $T = 2\\pi\\sqrt{m/k}$, sehingga $T \\propto \\sqrt{m}$.',
      solution: '**Diketahui:**\n- Periode getaran awal $T_1 = 2\\text{ s}$ dengan massa $m_1 = m$\n- Massa beban diganti $m_2 = 4m$\n- Konstanta pegas $k$ tetap karena pegas yang sama\n\n**Ditanya:** Periode getaran setelah massa diganti ($T_2$).\n\n**Langkah Penyelesaian:**\n1. Periode getaran harmonik pada pegas:\n$$T = 2\\pi\\sqrt{\\frac{m}{k}} \\quad\\Rightarrow\\quad T \\propto \\sqrt{m}$$\n2. Bandingkan periode kedua terhadap periode awal:\n$$\\frac{T_2}{T_1} = \\sqrt{\\frac{m_2}{m_1}} = \\sqrt{\\frac{4m}{m}} = \\sqrt{4} = 2$$\n3. Hitung periode baru:\n$$T_2 = 2 T_1 = 2(2\\text{ s}) = 4\\text{ s}$$\n\n**Kesimpulan:** Karena massa menjadi empat kali lipat, periode getaran menjadi dua kali semula, yaitu $4\\text{ s}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Perhatikan ayunan bandul harmonik sederhana pada gambar dengan posisi A dan C sebagai titik balik terjauh serta B sebagai titik setimbang. Pernyataan yang tepat mengenai keadaan bandul saat melewati titik B adalah...',
      options: [
        'energi potensial mencapai maksimum dan kelajuan bandul bernilai nol',
        'percepatan tangensial dan gaya pemulih keduanya mencapai maksimum',
        'kelajuan bandul bernilai nol karena gaya pemulih mencapai maksimum',
        'kelajuan serta energi kinetik bandul mencapai maksimum sedangkan gaya pemulih bernilai nol'
      ],
      answer: 'D',
      hint: 'Di titik setimbang simpangan $y = 0$ dan ketinggian bandul paling rendah.',
      solution: '**Konsep:** Pada ayunan bandul harmonik sederhana, simpangan $y$ diukur dari titik setimbang B. Gaya pemulih besarnya $F = -mg\\sin\\theta$ dan berbanding lurus dengan simpangan, sedangkan energi mekanik total bernilai tetap (kekal) selama tidak ada redaman.\n\n**Analisis:** Titik B adalah titik setimbang dengan simpangan $y = 0$ dan posisi paling rendah. Pada titik ini gaya pemulih bernilai nol dan percepatan tangensial nol. Sebaliknya, energi potensial gravitasi berada pada nilai minimum karena ketinggiannya paling rendah, sehingga seluruh energi mekanik berubah bentuk menjadi energi kinetik. Akibatnya, kelajuan bandul dan energi kinetiknya mencapai nilai maksimum. Pada titik balik A dan C, keadaan justru berkebalikan: simpangan, energi potensial, dan gaya pemulih maksimum, sedangkan kelajuan sesaat nol.\n\n**Kesimpulan:** Saat melewati titik setimbang B, kelajuan dan energi kinetik bandul maksimum sedangkan gaya pemulihnya nol.\n\nJawaban: **D**.',
      visual: {
        type: 'pendulum',
        props: {
          title: 'Ayunan Bandul GHS',
          labels: ['A', 'B', 'C']
        }
      }
    }),
    soal({
      level: 'Dasar',
      q: 'Suatu gelombang berjalan merambat pada tali dengan persamaan simpangan $y = 0{,}05\\sin(10\\pi t - 2\\pi x)$, di mana $x$ dan $y$ dalam meter serta $t$ dalam sekon. Cepat rambat dan arah rambat gelombang tersebut adalah...',
      options: [
        '5 m/s ke arah sumbu-x positif',
        '5 m/s ke arah sumbu-x negatif',
        '20 m/s ke arah sumbu-x positif',
        '0,2 m/s ke arah sumbu-x negatif'
      ],
      answer: 'A',
      hint: 'Identifikasi $\\omega = 10\\pi$ dan $k = 2\\pi$, lalu hitung $v = \\omega / k$ dan perhatikan tanda di depan $kx$.',
      solution: '**Diketahui:**\n- Persamaan gelombang berjalan $y = 0{,}05\\sin(10\\pi t - 2\\pi x)$\n- $x$, $y$ dalam meter dan $t$ dalam sekon\n\n**Ditanya:** Cepat rambat dan arah rambat gelombang.\n\n**Langkah Penyelesaian:**\n1. Bandingkan dengan bentuk umum $y = A\\sin(\\omega t - kx)$, sehingga diperoleh:\n$$\\omega = 10\\pi\\text{ rad/s}, \\qquad k = 2\\pi\\text{ rad/m}$$\n2. Cepat rambat gelombang dihitung dengan:\n$$v = \\frac{\\omega}{k} = \\frac{10\\pi\\text{ rad/s}}{2\\pi\\text{ rad/m}} = 5\\text{ m/s}$$\n3. Tanda di dalam sinus adalah $\\omega t - kx$ (tanda $kx$ negatif). Bentuk ini menunjukkan gelombang merambat ke arah sumbu-$x$ positif, karena fase bertanda tetap bergerak ke $x$ yang bertambah.\n\n**Kesimpulan:** Cepat rambat gelombang adalah $5\\text{ m/s}$ dan arah rambatnya ke sumbu-$x$ positif. Pilihan yang menyebut arah sumbu-$x$ negatif akan sesuai bila persamaannya berbentuk $\\omega t + kx$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Cepat rambat bunyi di dalam baja jauh lebih besar daripada di udara, dan bunyi di udara merambat lebih cepat pada siang hari yang panas dibandingkan malam hari yang dingin. Penjelasan fisika yang tepat atas kedua fakta tersebut adalah...',
      options: [
        'gelombang bunyi merupakan gelombang transversal yang bergantung pada intensitas cahaya',
        'udara memiliki kerapatan lebih tinggi daripada baja sehingga menghambat rambatan gelombang',
        'baja memiliki modulus elastisitas jauh lebih besar dan suhu tinggi memperbesar laju termal molekul udara',
        'frekuensi bunyi otomatis bertambah besar ketika memasuki zat padat atau bersuhu tinggi'
      ],
      answer: 'C',
      hint: 'Laju bunyi di zat padat bergantung pada modulus Young terhadap massa jenis $\\sqrt{E/\\rho}$, dan di gas sebanding dengan $\\sqrt{T}$.',
      solution: '**Konsep:** Cepat rambat bunyi bergantung pada sifat elastis dan inersia medium. Di zat padat, laju bunyi memenuhi $v \\approx \\sqrt{E/\\rho}$ dengan $E$ modulus elastisitas (Young) dan $\\rho$ massa jenis. Di gas, laju bunyi memenuhi $v = \\sqrt{\\gamma R T / M}$, sehingga sebanding dengan akar suhu mutlak $T$.\n\n**Analisis:** Baja memiliki modulus elastisitas yang jauh lebih besar daripada udara, sehingga gaya ikatan antaratom sangat kuat dan gangguan mekanis dapat diteruskan sangat cepat. Massa jenis baja memang lebih besar, tetapi pengaruh modulus elastisitas yang sangat besar jauh lebih dominan sehingga bunyi merambat lebih cepat di baja. Di udara, kenaikan suhu memperbesar energi kinetik rata-rata molekul; molekul bergerak lebih laku dan tumbukan antarmolekul berlangsung lebih cepat, sehingga laju bunyi meningkat pada siang hari yang panas. Bunyi adalah gelombang longitudinal, dan frekuensi tidak berubah hanya karena memasuki medium berbeda (yang berubah adalah panjang gelombang dan lajunya).\n\n**Kesimpulan:** Cepat rambat bunyi besar di baja karena modulus elastisitasnya sangat besar, dan meningkat di udara panas karena suhu tinggi memperbesar laju gerak termal molekul.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Dua buah pipa organa memiliki panjang sama: pipa P terbuka di kedua ujungnya, sedangkan pipa Q tertutup di salah satu ujungnya. Pada suhu udara yang sama, perbandingan frekuensi nada dasar pipa P terhadap frekuensi nada dasar pipa Q adalah...',
      options: ['1 : 2', '2 : 1', '1 : 4', '4 : 1'],
      answer: 'B',
      hint: 'Gunakan $f_{0,\\text{terbuka}} = \\dfrac{v}{2L}$ dan $f_{0,\\text{tertutup}} = \\dfrac{v}{4L}$.',
      solution: '**Diketahui:**\n- Pipa P terbuka di kedua ujungnya dengan panjang $L$\n- Pipa Q tertutup di salah satu ujungnya dengan panjang $L$\n- Cepat rambat bunyi $v$ sama pada suhu udara yang sama\n\n**Ditanya:** Perbandingan frekuensi nada dasar pipa P terhadap pipa Q ($f_{0,P} : f_{0,Q}$).\n\n**Langkah Penyelesaian:**\n1. Nada dasar pipa organa terbuka terjadi saat panjang pipa sama dengan setengah panjang gelombang:\n$$f_{0,P} = \\frac{v}{2L}$$\n2. Nada dasar pipa organa tertutup terjadi saat panjang pipa sama dengan seperempat panjang gelombang:\n$$f_{0,Q} = \\frac{v}{4L}$$\n3. Bandingkan kedua frekuensi:\n$$\\frac{f_{0,P}}{f_{0,Q}} = \\frac{v/(2L)}{v/(4L)} = \\frac{v}{2L} \\cdot \\frac{4L}{v} = \\frac{4}{2} = \\frac{2}{1}$$\n\n**Kesimpulan:** Frekuensi nada dasar pipa terbuka dua kali frekuensi nada dasar pipa tertutup dengan panjang yang sama, sehingga perbandingannya $2 : 1$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah benda bergetar harmonik sederhana dengan persamaan simpangan $y = 10\\sin(4t)\\text{ cm}$ ($t$ dalam sekon). Ketika simpangan benda mencapai $6\\text{ cm}$, besar kelajuan benda tersebut adalah...',
      options: ['0,40 m/s', '0,24 m/s', '0,16 m/s', '0,32 m/s'],
      answer: 'D',
      hint: 'Gunakan $v = \\omega\\sqrt{A^2 - y^2}$ lalu konversikan cm/s ke m/s.',
      solution: '**Diketahui:**\n- Persamaan simpangan $y = 10\\sin(4t)\\text{ cm}$, dengan $t$ dalam sekon\n- Amplitudo $A = 10\\text{ cm} = 0{,}1\\text{ m}$\n- Frekuensi sudut $\\omega = 4\\text{ rad/s}$\n- Simpangan saat ditanya $y = 6\\text{ cm} = 0{,}06\\text{ m}$\n\n**Ditanya:** Besar kelajuan benda saat simpangan $y = 6\\text{ cm}$.\n\n**Langkah Penyelesaian:**\n1. Pada gerak harmonik sederhana, hubungan kelajuan dan simpangan adalah:\n$$v = \\omega\\sqrt{A^2 - y^2}$$\n2. Substitusikan nilai dalam cm agar mudah dihitung:\n$$v = (4\\text{ rad/s})\\sqrt{(10\\text{ cm})^2 - (6\\text{ cm})^2} = (4\\text{ rad/s})\\sqrt{100 - 36}\\text{ cm}$$\n$$v = (4\\text{ rad/s})(8\\text{ cm}) = 32\\text{ cm/s}$$\n3. Konversikan satuan ke meter per sekon:\n$$v = 32\\text{ cm/s} = \\frac{32}{100}\\text{ m/s} = 0{,}32\\text{ m/s}$$\n\n**Kesimpulan:** Saat simpangannya $6\\text{ cm}$, benda bergerak dengan kelajuan $32\\text{ cm/s}$ atau $0{,}32\\text{ m/s}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Perhatikan gambar gelombang transversal yang membentuk $2$ gelombang penuh sepanjang $12\\text{ m}$ dengan amplitudo $0{,}2\\text{ m}$. Jika frekuensi sumber getar adalah $5\\text{ Hz}$, cepat rambat dan bilangan gelombang ($k$) gelombang tersebut berturut-turut adalah...',
      options: [
        '30 m/s dan π/3 m⁻¹',
        '60 m/s dan π/6 m⁻¹',
        '30 m/s dan 2π/3 m⁻¹',
        '15 m/s dan π/3 m⁻¹'
      ],
      answer: 'A',
      hint: 'Tentukan panjang gelombang $\\lambda = 12\\text{ m} / 2$, lalu hitung $v = \\lambda f$ dan $k = 2\\pi / \\lambda$.',
      solution: '**Diketahui:**\n- Panjang total untuk 2 gelombang penuh $= 12\\text{ m}$\n- Amplitudo $A = 0{,}2\\text{ m}$\n- Frekuensi $f = 5\\text{ Hz}$\n\n**Ditanya:** Cepat rambat gelombang ($v$) dan bilangan gelombang ($k$).\n\n**Langkah Penyelesaian:**\n1. Panjang satu gelombang penuh:\n$$\\lambda = \\frac{12\\text{ m}}{2} = 6\\text{ m}$$\n2. Cepat rambat gelombang:\n$$v = \\lambda f = (6\\text{ m})(5\\text{ Hz}) = 30\\text{ m/s}$$\n3. Bilangan gelombang:\n$$k = \\frac{2\\pi}{\\lambda} = \\frac{2\\pi}{6\\text{ m}} = \\frac{\\pi}{3}\\text{ m}^{-1}$$\n\n**Kesimpulan:** Cepat rambat gelombang adalah $30\\text{ m/s}$ dan bilangan gelombangnya $\\frac{\\pi}{3}\\text{ m}^{-1}$.\n\nJawaban: **A**.',
      visual: {
        type: 'wave',
        props: {
          title: 'Gelombang Transversal',
          kind: 'transversal',
          cycles: 2,
          lengthLabel: '12 m',
          amplitudeLabel: '0,2 m'
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Seutas dawai sepanjang $1\\text{ m}$ dan bermassa $10\\text{ g}$ ditegangkan dengan gaya $64\\text{ N}$. Cepat rambat gelombang transversal pada dawai tersebut adalah...',
      options: ['40 m/s', '64 m/s', '80 m/s', '160 m/s'],
      answer: 'C',
      hint: 'Ubah massa dawai menjadi kilogram ($0{,}01\\text{ kg}$), lalu gunakan hukum Melde $v = \\sqrt{FL/m}$.',
      solution: '**Diketahui:**\n- Panjang dawai $L = 1\\text{ m}$\n- Massa dawai $m = 10\\text{ g} = 0{,}01\\text{ kg}$\n- Tegangan dawai $F = 64\\text{ N}$\n\n**Ditanya:** Cepat rambat gelombang transversal pada dawai ($v$).\n\n**Langkah Penyelesaian:**\n1. Massa per satuan panjang dawai:\n$$\\mu = \\frac{m}{L} = \\frac{0{,}01\\text{ kg}}{1\\text{ m}} = 0{,}01\\text{ kg/m}$$\n2. Menurut hukum Melde, cepat rambat gelombang transversal pada dawai:\n$$v = \\sqrt{\\frac{F}{\\mu}}$$\n3. Substitusikan angka dengan satuan:\n$$v = \\sqrt{\\frac{64\\text{ N}}{0{,}01\\text{ kg/m}}} = \\sqrt{6.400}\\text{ m/s} = 80\\text{ m/s}$$\n\n**Kesimpulan:** Cepat rambat gelombang transversal pada dawai tersebut adalah $80\\text{ m/s}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Gelombang berjalan memiliki frekuensi $25\\text{ Hz}$ dan cepat rambat $100\\text{ m/s}$. Beda fase ($\\Delta\\varphi = \\Delta x / \\lambda$) antara dua titik pada medium yang berjarak $1\\text{ m}$ satu sama lain adalah...',
      options: ['0,50', '0,25', '0,75', '1,00'],
      answer: 'B',
      hint: 'Cari panjang gelombang dulu dengan $\\lambda = v / f$.',
      solution: '**Diketahui:**\n- Frekuensi gelombang $f = 25\\text{ Hz}$\n- Cepat rambat gelombang $v = 100\\text{ m/s}$\n- Jarak dua titik $\\Delta x = 1\\text{ m}$\n\n**Ditanya:** Beda fase antara dua titik tersebut ($\\Delta\\varphi$).\n\n**Langkah Penyelesaian:**\n1. Hitung panjang gelombang:\n$$\\lambda = \\frac{v}{f} = \\frac{100\\text{ m/s}}{25\\text{ Hz}} = 4\\text{ m}$$\n2. Beda fase dua titik yang berjarak $\\Delta x$ dirumuskan:\n$$\\Delta\\varphi = \\frac{\\Delta x}{\\lambda}$$\n3. Substitusikan nilai:\n$$\\Delta\\varphi = \\frac{1\\text{ m}}{4\\text{ m}} = 0{,}25$$\n\n**Kesimpulan:** Beda fase antara dua titik yang berjarak $1\\text{ m}$ adalah $0{,}25$ (atau seperempat siklus).\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Taraf intensitas bunyi sebuah mesin jahit pada jarak tertentu adalah $50\\text{ dB}$. Jika $100$ mesin jahit identik dinyalakan bersamaan pada jarak yang sama, taraf intensitas total yang terdengar adalah...',
      options: ['500 dB', '60 dB', '150 dB', '70 dB'],
      answer: 'D',
      hint: 'Gunakan $TI_n = TI_1 + 10\\log n$ dengan $n = 100$.',
      solution: '**Diketahui:**\n- Taraf intensitas satu mesin $TI_1 = 50\\text{ dB}$\n- Jumlah mesin identik $n = 100$\n- Semua mesin dinyalakan bersamaan pada jarak yang sama\n\n**Ditanya:** Taraf intensitas total ($TI_n$).\n\n**Langkah Penyelesaian:**\n1. Bila $n$ sumber bunyi identik dibunyikan bersamaan, intensitas totalnya menjadi $n$ kali intensitas satu sumber ($I_n = n I_1$). Dalam skala desibel berlaku:\n$$TI_n = TI_1 + 10\\log n$$\n2. Substitusikan nilai:\n$$TI_{100} = 50\\text{ dB} + 10\\log(100) = 50\\text{ dB} + 10(2)\\text{ dB} = 50\\text{ dB} + 20\\text{ dB} = 70\\text{ dB}$$\n\n**Kesimpulan:** Taraf intensitas total 100 mesin jahit adalah $70\\text{ dB}$. Taraf intensitas tidak dikalikan 100 karena berskala logaritmik.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Suatu gelombang stasioner pada tali ujung terikat memenuhi persamaan $y = 0{,}06\\sin(0{,}5\\pi x)\\cos(40\\pi t)$, dengan $x$ dan $y$ dalam meter serta $t$ dalam sekon. Letak simpul ke-3 (diukur dari ujung pantul $x = 0$, dengan simpul ke-1 di $x = 0$) dan cepat rambat gelombang asalnya berturut-turut adalah...',
      options: [
        '2 m dan 80 m/s',
        '4 m dan 40 m/s',
        '4 m dan 80 m/s',
        '6 m dan 80 m/s'
      ],
      answer: 'C',
      hint: 'Dari $k = 0{,}5\\pi$ dan $\\omega = 40\\pi$, cari $\\lambda$ serta $v = \\omega/k$, lalu gunakan $x_n = (n-1)\\tfrac{\\lambda}{2}$.',
      solution: '**Diketahui:**\n- Persamaan gelombang stasioner ujung terikat: $y = 0{,}06\\sin(0{,}5\\pi x)\\cos(40\\pi t)$\n- $x$, $y$ dalam meter dan $t$ dalam sekon\n- Simpul ke-1 berada di $x = 0$\n\n**Ditanya:** Letak simpul ke-3 ($x_3$) dan cepat rambat gelombang asal ($v$).\n\n**Langkah Penyelesaian:**\n1. Dari bentuk $y = 2A\\sin(kx)\\cos(\\omega t)$ diperoleh:\n$$k = 0{,}5\\pi\\text{ rad/m}, \\qquad \\omega = 40\\pi\\text{ rad/s}$$\n2. Hitung panjang gelombang dan cepat rambat:\n$$\\lambda = \\frac{2\\pi}{k} = \\frac{2\\pi}{0{,}5\\pi}\\text{ m} = 4\\text{ m}$$\n$$v = \\frac{\\omega}{k} = \\frac{40\\pi}{0{,}5\\pi}\\text{ m/s} = 80\\text{ m/s}$$\n3. Letak simpul gelombang stasioner ujung terikat diukur dari ujung pantul:\n$$x_n = (n - 1)\\frac{\\lambda}{2}$$\nUntuk simpul ke-3 ($n = 3$):\n$$x_3 = (3 - 1)\\frac{4\\text{ m}}{2} = 2(2\\text{ m}) = 4\\text{ m}$$\n\n**Kesimpulan:** Simpul ke-3 terletak pada $x = 4\\text{ m}$ dari ujung pantul dan cepat rambat gelombang asalnya $80\\text{ m/s}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah mobil polisi melaju dengan kecepatan $20\\text{ m/s}$ sambil membunyikan sirine berfrekuensi $640\\text{ Hz}$ mengejar seorang pengendara motor yang melaju searah di depannya dengan kecepatan $10\\text{ m/s}$. Jika cepat rambat bunyi di udara $340\\text{ m/s}$, frekuensi sirine yang didengar pengendara motor adalah...',
      options: ['660 Hz', '620 Hz', '700 Hz', '600 Hz'],
      answer: 'A',
      hint: 'Sumber (polisi) mendekati pendengar ($-v_s$), sedangkan pendengar (motor) menjauhi sumber ($-v_p$).',
      solution: '**Diketahui:**\n- Kecepatan mobil polisi (sumber) $v_s = 20\\text{ m/s}$ mengejar motor di depannya\n- Kecepatan pengendara motor (pendengar) $v_p = 10\\text{ m/s}$ searah menjauhi sumber\n- Frekuensi sirine sumber $f_s = 640\\text{ Hz}$\n- Cepat rambat bunyi di udara $v = 340\\text{ m/s}$\n\n**Ditanya:** Frekuensi sirine yang didengar pengendara motor ($f_p$).\n\n**Langkah Penyelesaian:**\n1. Gunakan efek Doppler. Karena sumber mendekati pendengar, $v_s$ bertanda negatif; karena pendengar menjauhi sumber, $v_p$ bertanda negatif:\n$$f_p = \\frac{v - v_p}{v - v_s} f_s$$\n2. Substitusikan angka:\n$$f_p = \\frac{340\\text{ m/s} - 10\\text{ m/s}}{340\\text{ m/s} - 20\\text{ m/s}} (640\\text{ Hz}) = \\frac{330}{320}(640\\text{ Hz})$$\n$$f_p = \\frac{33}{32}(640\\text{ Hz}) = 33(20\\text{ Hz}) = 660\\text{ Hz}$$\n\n**Kesimpulan:** Pengendara motor mendengar frekuensi sirine $660\\text{ Hz}$, lebih tinggi daripada frekuensi sumber karena sumber bergerak mendekat.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah pipa organa terbuka menghasilkan nada atas pertama dengan frekuensi yang sama dengan nada atas kedua sebuah pipa organa tertutup. Jika panjang pipa organa terbuka adalah $40\\text{ cm}$, panjang pipa organa tertutup tersebut adalah...',
      options: ['32 cm', '50 cm', '60 cm', '25 cm'],
      answer: 'B',
      hint: 'Nada atas pertama pipa terbuka memiliki $f = \\dfrac{2v}{2L_1}$, sedangkan nada atas kedua pipa tertutup memiliki $f = \\dfrac{5v}{4L_2}$.',
      solution: '**Diketahui:**\n- Pipa organa terbuka panjang $L_1 = 40\\text{ cm}$\n- Pipa organa terbuka menghasilkan nada atas pertama\n- Pipa organa tertutup menghasilkan nada atas kedua dengan frekuensi sama\n- Cepat rambat bunyi $v$ sama\n\n**Ditanya:** Panjang pipa organa tertutup ($L_2$).\n\n**Langkah Penyelesaian:**\n1. Frekuensi nada atas pertama pipa organa terbuka ($n = 2$ dalam urutan harmonik):\n$$f_{\\text{terbuka, atas 1}} = \\frac{2v}{2L_1} = \\frac{v}{L_1}$$\n2. Frekuensi nada atas kedua pipa organa tertutup (harmonik ke-5):\n$$f_{\\text{tertutup, atas 2}} = \\frac{5v}{4L_2}$$\n3. Samakan kedua frekuensi, lalu substitusikan $L_1 = 40\\text{ cm}$:\n$$\\frac{v}{L_1} = \\frac{5v}{4L_2} \\quad\\Rightarrow\\quad \\frac{1}{40\\text{ cm}} = \\frac{5}{4L_2}$$\n$$4L_2 = 5(40\\text{ cm}) = 200\\text{ cm} \\quad\\Rightarrow\\quad L_2 = 50\\text{ cm}$$\n\n**Kesimpulan:** Panjang pipa organa tertutup tersebut adalah $50\\text{ cm}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah sirine pabrik menghasilkan taraf intensitas $80\\text{ dB}$ pada jarak $10\\text{ m}$ ($I_0 = 10^{-12}\\text{ W/m}^2$). Jika seorang pengamat menjauh hingga berada pada jarak $100\\text{ m}$ dari sirine tersebut, taraf intensitas bunyi yang didengar pengamat menjadi...',
      options: ['8 dB', '40 dB', '70 dB', '60 dB'],
      answer: 'D',
      hint: 'Gunakan $TI_2 = TI_1 - 20\\log(r_2 / r_1)$.',
      solution: '**Diketahui:**\n- Taraf intensitas pada jarak awal $r_1 = 10\\text{ m}$ adalah $TI_1 = 80\\text{ dB}$\n- Pengamat menjauh ke jarak $r_2 = 100\\text{ m}$\n- Intensitas acuan $I_0 = 10^{-12}\\text{ W/m}^2$\n\n**Ditanya:** Taraf intensitas bunyi yang didengar pengamat pada jarak $100\\text{ m}$ ($TI_2$).\n\n**Langkah Penyelesaian:**\n1. Untuk sumber bunyi yang memancar ke segala arah, intensitas berbanding terbalik dengan kuadrat jarak, sehingga taraf intensitas berubah menurut:\n$$TI_2 = TI_1 - 20\\log\\left(\\frac{r_2}{r_1}\\right)$$\n2. Substitusikan nilai jarak dan taraf intensitas awal:\n$$TI_2 = 80\\text{ dB} - 20\\log\\left(\\frac{100\\text{ m}}{10\\text{ m}}\\right) = 80\\text{ dB} - 20\\log(10)$$\n$$TI_2 = 80\\text{ dB} - 20(1)\\text{ dB} = 60\\text{ dB}$$\n\n**Kesimpulan:** Karena jarak menjadi 10 kali lebih jauh, taraf intensitas turun 20 dB menjadi $60\\text{ dB}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dua pegas identik masing-masing memiliki konstanta $k = 200\\text{ N/m}$ dirangkai secara paralel, lalu ujung bawahnya digantungi beban bermassa $1\\text{ kg}$. Beban ditarik sejauh $5\\text{ cm}$ dari posisi setimbangnya kemudian dilepaskan hingga bergetar harmonik. Energi kinetik beban saat melewati posisi setimbang adalah...',
      options: ['0,5 J', '0,25 J', '1,0 J', '2,0 J'],
      answer: 'A',
      hint: 'Di posisi setimbang, energi kinetik bernilai maksimum sama dengan energi mekanik total $\\tfrac{1}{2}k_{\\text{paralel}}A^2$.',
      solution: '**Diketahui:**\n- Dua pegas identik dipasang paralel, masing-masing $k = 200\\text{ N/m}$\n- Massa beban $m = 1\\text{ kg}$\n- Amplitudo simpangan $A = 5\\text{ cm} = 0{,}05\\text{ m}$\n\n**Ditanya:** Energi kinetik beban saat melewati posisi setimbang.\n\n**Langkah Penyelesaian:**\n1. Konstanta pegas pengganti untuk rangkaian paralel:\n$$k_p = k + k = 200\\text{ N/m} + 200\\text{ N/m} = 400\\text{ N/m}$$\n2. Pada getaran harmonik, energi mekanik total bernilai tetap:\n$$E_m = \\frac{1}{2}k_p A^2$$\nDi posisi setimbang simpangan nol sehingga energi potensial pegas nol dan seluruh energi mekanik berubah menjadi energi kinetik maksimum:\n$$E_{k,\\text{maks}} = E_m = \\frac{1}{2}k_p A^2$$\n3. Substitusikan angka dengan satuan:\n$$E_{k,\\text{maks}} = \\frac{1}{2}(400\\text{ N/m})(0{,}05\\text{ m})^2 = (200)(0{,}0025)\\text{ J} = 0{,}5\\text{ J}$$\n\n**Kesimpulan:** Energi kinetik beban saat melewati posisi setimbang adalah $0{,}5\\text{ J}$.\n\nJawaban: **A**.'
    })
  ]
});
