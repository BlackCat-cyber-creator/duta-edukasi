import { bab, soal } from '../author.js';

export default bab({
  grade: 10,
  number: 1,
  slug: 'hakikat-kimia-dan-struktur-atom',
  title: 'Hakikat Kimia dan Struktur Atom',
  element: 'Pemahaman Kimia: metode ilmiah, model atom, konfigurasi elektron, dan bilangan kuantum',
  summary: {
    overview: 'Ilmu kimia mempelajari susunan, struktur, sifat, dan perubahan materi beserta energi yang menyertainya melalui metode ilmiah yang sistematis dan kerja laboratorium yang aman. Bab ini membahas hakikat kimia dan keselamatan kerja, evolusi model atom dari Dalton hingga mekanika kuantum, partikel dasar penyusun atom, penulisan konfigurasi elektron atom netral maupun ion, serta penentuan keempat bilangan kuantum elektron.',
    coreConcepts: [
      'Hakikat Kimia dan Metode Ilmiah: Kimia menjembatani fenomena makroskopik yang teramati dengan tingkat submikroskopik (atom, ion, molekul) dan representasi simbolik. Penyelidikan ilmiah menggunakan metode ilmiah yang mengendalikan variabel bebas (diubah peneliti), variabel terikat (diukur sebagai respons), dan variabel kontrol (dijaga tetap), disertai prosedur keselamatan kerja laboratorium seperti menuangkan asam pekat perlahan ke dalam air.',
      'Perkembangan Model Atom: Dalton menggambarkan atom sebagai bola pejal tak terbagi; Thomson menemukan elektron (model roti kismis); Rutherford melalui hamburan sinar alfa membuktikan atom memiliki inti bermuatan positif kecil di tengah ruang hampa; Bohr menjelaskan elektron beredar pada lintasan stasioner berenergi tertentu; dan model Mekanika Kuantum menyatakan elektron berada dalam orbital sebagai daerah kebolehjadian terbesar ditemukannya elektron.',
      'Partikel Dasar dan Notasi Nuklida: Atom tersusun atas proton ($p^+$), neutron ($n^0$) di inti, serta elektron ($e^-$) di sekitar inti. Notasi nuklida $^A_Z\\text{X}$ menunjukkan nomor atom $Z = \\text{jumlah proton}$ dan nomor massa $A = Z + \\text{jumlah neutron}$. Dua atom dengan $Z$ sama disebut isotop, $A$ sama disebut isobar, jumlah neutron sama disebut isoton, dan jumlah elektron sama disebut isoelektron.',
      'Konfigurasi Elektron Atom dan Ion: Pengisian elektron mengikuti asas Aufbau (urutan energi $1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p \\dots$), larangan Pauli, dan kaidah Hund (mengisi orbital setingkat secara tunggal dengan spin sejajar sebelum berpasangan). Untuk kestabilan subkulit setengah penuh atau penuh, $_{24}\\text{Cr}$ berkonfigurasi $[\\text{Ar}]\\,3d^5\\,4s^1$ dan $_{29}\\text{Cu}$ berkonfigurasi $[\\text{Ar}]\\,3d^{10}\\,4s^1$. Kation terbentuk dengan melepas elektron dari kulit terluar ($n$ terbesar) lebih dahulu.',
      'Bilangan Kuantum Elektron: Keadaan suatu elektron ditentukan oleh bilangan kuantum utama $n$ ($1, 2, 3, \\dots$ menyatakan kulit), azimut $l$ ($0 \\le l \\le n - 1$ untuk subkulit $s=0, p=1, d=2, f=3$), magnetik $m$ ($-l \\le m \\le +l$ menyatakan orientasi orbital), dan spin $s$ ($+\\frac{1}{2}$ atau $-\\frac{1}{2}$). Sesuai konvensi pengisian kiri ke kanan, elektron berputar tunggal mulai dari $m = -l$ hingga $+l$ ($s = +\\frac{1}{2}$) lalu berpasangan dari $m = -l$ ($s = -\\frac{1}{2}$).'
    ],
    keyFormulas: [
      { label: 'Partikel dasar nuklida netral & ion', formula: 'Z = p \\qquad n = A - Z \\qquad e = Z - \\text{muatan}' },
      { label: 'Massa atom relatif rata-rata', formula: 'A_r = \\sum (f_i \\times m_i) = \\dfrac{\\%_1 \\cdot m_1 + \\%_2 \\cdot m_2}{100\\%}' },
      { label: 'Batas nilai bilangan kuantum', formula: 'n \\ge 1, \\quad 0 \\le l \\le n - 1, \\quad -l \\le m \\le +l, \\quad s = \\pm\\tfrac{1}{2}' },
      { label: 'Kapasitas elektron kulit & subkulit', formula: 'N_{\\text{kulit}} = 2n^2 \\qquad N_{\\text{subkulit}} = 2(2l + 1)' }
    ],
    workedExamples: [
      {
        title: 'Menentukan partikel dasar pada ion',
        problem: 'Tentukan jumlah proton, elektron, dan neutron pada ion besi(III) dengan notasi $^{56}_{26}\\text{Fe}^{3+}$.',
        solution: 'Dari notasi $^{56}_{26}\\text{Fe}^{3+}$, nomor atom $Z = 26$ sehingga jumlah proton $p = 26$. Jumlah neutron $n = A - Z = 56 - 26 = 30$. Karena bermuatan $+3$, atom melepas $3$ elektron sehingga $e = 26 - 3 = 23$. Jadi terdapat $26$ proton, $23$ elektron, dan $30$ neutron.'
      },
      {
        title: 'Konfigurasi elektron dan bilangan kuantum elektron terakhir',
        problem: 'Tentukan konfigurasi elektron atom $_{15}\\text{P}$ beserta keempat bilangan kuantum elektron terakhirnya.',
        solution: 'Konfigurasi elektron $_{15}\\text{P}$ adalah $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^3$. Elektron terakhir berada pada subkulit $3p^3$, sehingga $n = 3$ dan $l = 1$. Pada tiga orbital $p$ ($m = -1, 0, +1$), ketiga elektron mengisi satu per satu dengan spin sejajar, sehingga elektron ketiga menempati $m = +1$ dengan $s = +\\frac{1}{2}$.'
      },
      {
        title: 'Konfigurasi ion logam transisi dan elektron tak berpasangan',
        problem: 'Tentukan konfigurasi elektron ion $_{25}\\text{Mn}^{2+}$ dan banyaknya elektron tidak berpasangan.',
        solution: 'Atom netral $_{25}\\text{Mn}$ memiliki konfigurasi $[\\text{Ar}]\\,3d^5\\,4s^2$. Saat membentuk ion $\\text{Mn}^{2+}$, dua elektron dilepas dari kulit terluar $4s$, menghasilkan konfigurasi $[\\text{Ar}]\\,3d^5$. Kelima orbital $3d$ masing-masing terisi $1$ elektron, sehingga terdapat $5$ elektron tidak berpasangan.'
      }
    ],
    misconceptions: [
      'Melepas elektron dari subkulit $3d$ terlebih dahulu saat membentuk kation logam transisi; seharusnya elektron selalu dilepas dari kulit dengan bilangan kuantum utama $n$ terbesar ($4s$) sebelum $3d$.',
      'Menuliskan konfigurasi atom $_{24}\\text{Cr}$ sebagai $[\\text{Ar}]\\,3d^4\\,4s^2$ dan $_{29}\\text{Cu}$ sebagai $[\\text{Ar}]\\,3d^9\\,4s^2$, padahal susunan setengah penuh ($3d^5\\,4s^1$) dan penuh ($3d^{10}\\,4s^1$) lebih stabil.',
      'Menyamakan isoton dengan isobar; isobar memiliki nomor massa $A$ sama, sedangkan isoton memiliki jumlah neutron ($A - Z$) yang sama.',
      'Menganggap bilangan kuantum azimut $l$ boleh bernilai sama dengan $n$; nilai maksimum $l$ selalu $n - 1$.'
    ],
    tutorTip: 'Untuk menentukan konfigurasi elektron ion transisi dengan cepat, tuliskan dulu konfigurasi atom netralnya sampai $4s^2\\,3d^x$, baru coret elektron pada $4s$ terlebih dahulu sesuai muatan kation sebelum mengurangi elektron di $3d$.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Seorang siswa melakukan percobaan untuk menyelidiki pengaruh suhu air terhadap massa maksimum garam dapur ($\\text{NaCl}$) yang dapat larut dalam $100\\text{ mL}$ air. Variabel terikat dalam penyelidikan tersebut adalah...',
      options: [
        'suhu air pelarut yang divariasikan',
        'massa maksimum $\\text{NaCl}$ yang dapat larut',
        'volume air yang dijaga tetap $100\\text{ mL}$',
        'jenis pengaduk dan gelas kimia yang digunakan'
      ],
      answer: 'B',
      hint: 'Variabel terikat adalah besaran yang diukur sebagai akibat perubahan variabel bebas.',
      solution: '**Konsep:** Dalam percobaan, variabel bebas sengaja diubah, variabel terikat diukur sebagai akibatnya, dan variabel kontrol dijaga tetap.\n\n**Analisis:** Suhu air divariasikan sehingga merupakan variabel bebas. Volume air $100\\text{ mL}$ serta jenis pengaduk dan gelas kimia dijaga tetap sehingga merupakan variabel kontrol. Massa maksimum $\\text{NaCl}$ yang dapat larut diukur setelah suhu diubah, sehingga besaran ini merupakan variabel terikat.\n\n**Kesimpulan:** Variabel terikatnya adalah massa maksimum $\\text{NaCl}$ yang dapat larut.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Hasil percobaan hamburan sinar alfa pada lempeng emas tipis oleh Ernest Rutherford menunjukkan bahwa sebagian besar partikel alfa diteruskan dan hanya sebagian kecil yang dipantulkan kembali. Kesimpulan utama dari percobaan ini adalah...',
      options: [
        'sebagian besar volume atom berupa ruang hampa dengan inti bermuatan positif yang sangat kecil dan padat',
        'elektron tersebar merata di seluruh bagian bola atom yang bermuatan positif seperti roti kismis',
        'elektron mengelilingi inti pada lintasan lingkaran stasioner tanpa memancarkan energi',
        'atom merupakan partikel terkecil yang pejal dan tidak dapat dibagi lagi menjadi partikel lain'
      ],
      answer: 'A',
      hint: 'Partikel alfa bermuatan positif; sebagian besar lolos karena ruang kosong, dan sebagian kecil terpantul ketika menumbuk pusat bermuatan positif.',
      solution: '**Konsep:** Percobaan hamburan sinar alfa Rutherford menguji model atom Thomson dan menghasilkan model atom inti.\n\n**Analisis:** Sebagian besar partikel alfa lolos tanpa dibelokkan, menandakan atom sebagian besar berupa ruang hampa. Sebagian kecil partikel dipantulkan atau dibelokkan sangat kuat saat mendekati pusat atom yang bermuatan positif, padat, dan sangat kecil, yaitu inti atom. Model roti kismis Thomson tidak mampu menjelaskan pantulan balik ini.\n\n**Kesimpulan:** Atom memiliki inti positif yang sangat kecil dan padat di pusat, dengan sebagian besar volumenya berupa ruang hampa.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Ion besi(III) memiliki notasi nuklida $^{56}_{26}\\text{Fe}^{3+}$. Jumlah proton, elektron, dan neutron yang terdapat dalam ion tersebut berturut-turut adalah...',
      options: [
        '26, 26, dan 30',
        '26, 29, dan 30',
        '26, 23, dan 30',
        '30, 23, dan 26'
      ],
      answer: 'C',
      hint: 'Nomor atom menunjukkan jumlah proton; muatan $+3$ berarti atom telah melepas $3$ elektron.',
      solution: '**Diketahui:** Notasi ion $^{56}_{26}\\text{Fe}^{3+}$, sehingga nomor massa $A = 56$, nomor atom $Z = 26$, dan muatan $= +3$.\n\n**Ditanya:** Jumlah proton, elektron, dan neutron dalam ion tersebut.\n\n**Langkah Penyelesaian:**\n1. Jumlah proton sama dengan nomor atom: $p = Z = 26$.\n2. Jumlah neutron dihitung dari nomor massa: $n = A - Z = 56 - 26 = 30$.\n3. Ion bermuatan $+3$ berarti atom kehilangan $3$ elektron, sehingga $e = Z - 3 = 26 - 3 = 23$.\n\n**Kesimpulan:** Berturut-turut jumlah proton, elektron, dan neutron adalah $26$, $23$, dan $30$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pasangan nuklida berikut ini yang merupakan pasangan isoton adalah...',
      options: [
        '$^{12}_{6}\\text{C}$ dan $^{14}_{6}\\text{C}$',
        '$^{14}_{6}\\text{C}$ dan $^{14}_{7}\\text{N}$',
        '$^{23}_{11}\\text{Na}$ dan $^{27}_{13}\\text{Al}$',
        '$^{31}_{15}\\text{P}$ dan $^{32}_{16}\\text{S}$'
      ],
      answer: 'D',
      hint: 'Isoton adalah atom-atom berbeda yang memiliki jumlah neutron ($A - Z$) sama.',
      solution: '**Konsep:** Isoton adalah nuklida berbeda yang memiliki jumlah neutron sama, dengan $n = A - Z$.\n\n**Analisis:**\n- $^{12}_{6}\\text{C}$ dan $^{14}_{6}\\text{C}$ memiliki $Z$ sama sehingga merupakan isotop, bukan isoton.\n- $^{14}_{6}\\text{C}$ ($n = 8$) dan $^{14}_{7}\\text{N}$ ($n = 7$) memiliki $A$ sama sehingga merupakan isobar.\n- $^{23}_{11}\\text{Na}$ ($n = 12$) dan $^{27}_{13}\\text{Al}$ ($n = 14$) jumlah neutronnya berbeda.\n- $^{31}_{15}\\text{P}$ memiliki $n = 31 - 15 = 16$ dan $^{32}_{16}\\text{S}$ memiliki $n = 32 - 16 = 16$, sehingga keduanya isoton.\n\n**Kesimpulan:** Pasangan $^{31}_{15}\\text{P}$ dan $^{32}_{16}\\text{S}$ merupakan isoton karena sama-sama memiliki $16$ neutron.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Berdasarkan model atom Bohr, susunan konfigurasi elektron tiap kulit untuk atom kalium ($_{19}\\text{K}$) pada keadaan dasar adalah...',
      options: [
        '2, 8, 8, 1',
        '2, 8, 9',
        '2, 8, 7, 2',
        '2, 9, 8'
      ],
      answer: 'A',
      hint: 'Setelah kulit $L$ terisi $8$, kulit $M$ diisi $8$ terlebih dahulu sebelum sisa elektron masuk ke kulit $N$.',
      solution: '**Konsep:** Dalam model atom Bohr, elektron menempati kulit $K, L, M, N, \\dots$ dengan kapasitas maksimum $2, 8, 18, 32$; kulit $M$ diisi $8$ elektron terlebih dahulu sebelum sisa elektron masuk ke kulit $N$.\n\n**Analisis:** Atom $_{19}\\text{K}$ memiliki $19$ elektron. Kulit $K$ terisi $2$ elektron dan kulit $L$ terisi $8$ elektron, menyisakan $9$ elektron. Kulit $M$ diisi $8$ elektron terlebih dahulu, lalu $1$ elektron terakhir masuk ke kulit $N$. Susunannya menjadi $2, 8, 8, 1$, bukan $2, 8, 9$.\n\n**Kesimpulan:** Konfigurasi elektron atom kalium menurut model Bohr adalah $2, 8, 8, 1$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Konfigurasi elektron keadaan dasar yang paling tepat untuk atom kromium ($_{24}\\text{Cr}$) adalah...',
      options: [
        '$[\\text{Ar}]\\,3d^4\\,4s^2$',
        '$[\\text{Ar}]\\,3d^6$',
        '$[\\text{Ar}]\\,3d^5\\,4s^1$',
        '$[\\text{Ar}]\\,3d^3\\,4s^2\\,4p^1$'
      ],
      answer: 'C',
      hint: 'Subkulit $3d$ yang terisi tepat setengah penuh ($3d^5$) memberikan kestabilan energi lebih tinggi.',
      solution: '**Diketahui:** Atom $_{24}\\text{Cr}$ dengan $Z = 24$.\n\n**Langkah Penyelesaian:**\n1. Konfigurasi dasar menurut prinsip aufbau: $[\\text{Ar}]\\,3d^4\\,4s^2$.\n2. Subkulit $3d$ yang terisi tepat setengah penuh ($3d^5$) dan $4s^1$ memberikan kestabilan energi lebih besar karena pertukaran elektron sejajar.\n3. Satu elektron dari $4s^2$ berpindah ke $3d$, sehingga konfigurasi menjadi $[\\text{Ar}]\\,3d^5\\,4s^1$.\n\n**Kesimpulan:** Konfigurasi elektron paling tepat untuk $_{24}\\text{Cr}$ adalah $[\\text{Ar}]\\,3d^5\\,4s^1$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Jumlah elektron tidak berpasangan yang terdapat dalam ion besi(II), $_{26}\\text{Fe}^{2+}$, pada keadaan dasar adalah...',
      options: [
        '2',
        '4',
        '5',
        '6'
      ],
      answer: 'B',
      hint: 'Tuliskan konfigurasi $_{26}\\text{Fe}$, lalu lepaskan $2$ elektron dari subkulit terluar ($4s$) sebelum menerapkan kaidah Hund pada $3d$.',
      solution: '**Diketahui:** Atom $_{26}\\text{Fe}$ memiliki $26$ elektron; ion $\\text{Fe}^{2+}$ terbentuk dengan melepaskan $2$ elektron.\n\n**Langkah Penyelesaian:**\n1. Konfigurasi atom netral: $[\\text{Ar}]\\,3d^6\\,4s^2$.\n2. Saat membentuk $\\text{Fe}^{2+}$, dua elektron pertama dilepas dari subkulit terluar $4s$, sehingga konfigurasi ion menjadi $[\\text{Ar}]\\,3d^6$.\n3. Subkulit $3d^6$ memiliki $5$ orbital: elektron pertama mengisi masing-masing orbital secara tunggal ($5$ elektron tidak berpasangan), lalu elektron ke-6 berpasangan dengan salah satu elektron tersebut, sehingga tersisa $4$ elektron tidak berpasangan.\n\n**Kesimpulan:** Ion $\\text{Fe}^{2+}$ memiliki $4$ elektron tidak berpasangan.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Keempat bilangan kuantum elektron terakhir pada atom klorin ($_{17}\\text{Cl}$) dengan aturan pengisian orbital dari $m = -l$ ke $+l$ adalah...',
      options: [
        '$n = 3, \\ l = 1, \\ m = +1, \\ s = +\\frac{1}{2}$',
        '$n = 3, \\ l = 0, \\ m = 0, \\ s = -\\frac{1}{2}$',
        '$n = 3, \\ l = 1, \\ m = -1, \\ s = -\\frac{1}{2}$',
        '$n = 3, \\ l = 1, \\ m = 0, \\ s = -\\frac{1}{2}$'
      ],
      answer: 'D',
      hint: 'Elektron terakhir $_{17}\\text{Cl}$ menempati subkulit $3p^5$.',
      solution: '**Diketahui:** Atom $_{17}\\text{Cl}$ memiliki $17$ elektron; aturan pengisian orbital dari $m = -l$ ke $+l$.\n\n**Langkah Penyelesaian:**\n1. Konfigurasi elektron $_{17}\\text{Cl}$: $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^5$.\n2. Elektron terakhir berada pada subkulit $3p$, sehingga $n = 3$ dan $l = 1$ dengan nilai $m = -1, 0, +1$.\n3. Pengisian $3p^5$: elektron ke-1 sampai ke-3 mengisi $m = -1, 0, +1$ dengan spin $s = +\\frac{1}{2}$; elektron ke-4 berpasangan di $m = -1$ dengan spin $s = -\\frac{1}{2}$; elektron ke-5 menempati $m = 0$ dengan spin $s = -\\frac{1}{2}$.\n\n**Kesimpulan:** Bilangan kuantum elektron terakhir adalah $n = 3$, $l = 1$, $m = 0$, $s = -\\frac{1}{2}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Diketahui massa atom relatif rata-rata unsur klorin ($A_r\\text{ Cl}$) di alam adalah $35{,}5$ dan terdiri atas dua isotop utama, yaitu $^{35}\\text{Cl}$ (massa $35\\text{ sma}$) dan $^{37}\\text{Cl}$ (massa $37\\text{ sma}$). Persentase kelimpahan isotop $^{35}\\text{Cl}$ dan $^{37}\\text{Cl}$ di alam berturut-turut adalah...',
      options: [
        '75% dan 25%',
        '70% dan 30%',
        '60% dan 40%',
        '25% dan 75%'
      ],
      answer: 'A',
      hint: 'Misalkan fraksi $^{35}\\text{Cl}$ adalah $x$ dan fraksi $^{37}\\text{Cl}$ adalah $(1 - x)$, lalu gunakan rumus $A_r$ rata-rata.',
      solution: '**Diketahui:** $A_r$ rata-rata $\\text{Cl} = 35{,}5$; isotop $^{35}\\text{Cl}$ bermassa $35$ dan $^{37}\\text{Cl}$ bermassa $37$.\n\n**Ditanya:** Persentase kelimpahan $^{35}\\text{Cl}$ dan $^{37}\\text{Cl}$.\n\n**Langkah Penyelesaian:**\n1. Misalkan fraksi $^{35}\\text{Cl} = x$, maka fraksi $^{37}\\text{Cl} = 1 - x$.\n2. Gunakan rumus massa atom relatif rata-rata:\n$$A_r = 35x + 37(1 - x)$$\n$$35{,}5 = 37 - 2x$$\n$$2x = 1{,}5 \\Rightarrow x = 0{,}75$$\n3. Kelimpahan $^{35}\\text{Cl} = 0{,}75 \\times 100\\% = 75\\%$, sehingga kelimpahan $^{37}\\text{Cl} = 25\\%$.\n\n**Kesimpulan:** Kelimpahan $^{35}\\text{Cl}$ dan $^{37}\\text{Cl}$ berturut-turut adalah $75\\%$ dan $25\\%$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Himpunan bilangan kuantum berikut yang **tidak diizinkan** untuk menggambarkan sebuah elektron dalam atom adalah...',
      options: [
        '$n = 3, \\ l = 2, \\ m = -1, \\ s = +\\frac{1}{2}$',
        '$n = 4, \\ l = 0, \\ m = 0, \\ s = -\\frac{1}{2}$',
        '$n = 2, \\ l = 2, \\ m = 0, \\ s = +\\frac{1}{2}$',
        '$n = 3, \\ l = 1, \\ m = +1, \\ s = -\\frac{1}{2}$'
      ],
      answer: 'C',
      hint: 'Periksa syarat batas nilai $l$ terhadap $n$ ($0 \\le l \\le n - 1$) dan $m$ terhadap $l$ ($-l \\le m \\le +l$).',
      solution: '**Konsep:** Bilangan kuantum yang diizinkan harus memenuhi $n \\ge 1$, $0 \\le l \\le n - 1$, $-l \\le m \\le +l$, dan $s = \\pm\\frac{1}{2}$.\n\n**Analisis:**\n- $n = 3, l = 2, m = -1, s = +\\frac{1}{2}$: memenuhi $0 \\le 2 \\le 2$ dan $-2 \\le -1 \\le 2$, diizinkan.\n- $n = 4, l = 0, m = 0, s = -\\frac{1}{2}$: memenuhi $l = 0$ dan $m = 0$, diizinkan.\n- $n = 2, l = 2$: nilai $l$ maksimum untuk $n = 2$ adalah $n - 1 = 1$, sehingga $l = 2$ tidak diizinkan.\n- $n = 3, l = 1, m = +1, s = -\\frac{1}{2}$: memenuhi $-1 \\le +1 \\le +1$, diizinkan.\n\n**Kesimpulan:** Himpunan bilangan kuantum yang tidak diizinkan adalah $n = 2, l = 2, m = 0, s = +\\frac{1}{2}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Ion $\\text{X}^{2-}$ memiliki elektron terakhir dengan bilangan kuantum $n = 3, \\ l = 1, \\ m = +1, \\ s = -\\frac{1}{2}$. Jumlah elektron tidak berpasangan yang dimiliki oleh atom netral $\\text{X}$ pada keadaan dasar adalah...',
      options: [
        '0',
        '2',
        '3',
        '4'
      ],
      answer: 'B',
      hint: 'Tentukan konfigurasi lengkap ion $\\text{X}^{2-}$ dari bilangan kuantum elektron terakhirnya, lalu kurangi $2$ elektron untuk memperoleh atom netral $\\text{X}$.',
      solution: '**Diketahui:** Ion $\\text{X}^{2-}$ memiliki elektron terakhir dengan $n = 3$, $l = 1$, $m = +1$, $s = -\\frac{1}{2}$.\n\n**Langkah Penyelesaian:**\n1. Elektron terakhir berada pada subkulit $3p$ dengan $m = +1$ dan spin $-\\frac{1}{2}$, yaitu pasangan elektron pada orbital $m = +1$ yang melengkapi $3p^6$. Jadi ion $\\text{X}^{2-}$ berkonfigurasi $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6$ dengan total $18$ elektron.\n2. Atom netral $\\text{X}$ memiliki $18 - 2 = 16$ elektron, dengan konfigurasi $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^4$.\n3. Pada $3p^4$, tiga elektron mengisi orbital $m = -1, 0, +1$ secara tunggal, lalu elektron keempat berpasangan di salah satu orbital; tersisa $2$ elektron tidak berpasangan.\n\n**Kesimpulan:** Atom netral $\\text{X}$ memiliki $2$ elektron tidak berpasangan.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Suatu ion logam transisi $\\text{M}^{3+}$ berkonfigurasi elektron $[\\text{Ar}]\\,3d^5$ dengan elektron terakhir bernilai $n = 3, \\ l = 2, \\ m = +2, \\ s = +\\frac{1}{2}$. Jika nomor massa atom netral $\\text{M}$ adalah $56$, jumlah neutron dalam inti atom $\\text{M}$ adalah...',
      options: [
        '23',
        '26',
        '28',
        '30'
      ],
      answer: 'D',
      hint: 'Tambahkan kembali $3$ elektron ke ion $\\text{M}^{3+}$ untuk menemukan nomor atom $Z$ sebelum menghitung $A - Z$.',
      solution: '**Diketahui:** Ion $\\text{M}^{3+}$ berkonfigurasi $[\\text{Ar}]\\,3d^5$ dengan elektron terakhir $n = 3$, $l = 2$, $m = +2$, $s = +\\frac{1}{2}$; nomor massa atom netral $\\text{M}$ adalah $56$.\n\n**Langkah Penyelesaian:**\n1. Ion $\\text{M}^{3+}$ memiliki elektron sebanyak $18 + 5 = 23$.\n2. Ion bermuatan $+3$ terbentuk setelah atom netral melepaskan $3$ elektron, sehingga jumlah elektron dan proton atom netral $\\text{M}$ adalah $Z = 23 + 3 = 26$.\n3. Jumlah neutron dihitung dari $n = A - Z = 56 - 26 = 30$.\n\n**Kesimpulan:** Jumlah neutron dalam inti atom $\\text{M}$ adalah $30$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dalam penyelidikan laju reaksi antara pita magnesium ($\\text{Mg}$) dan larutan $\\text{HCl}$, seorang siswa mengukur waktu hingga pita $\\text{Mg}$ habis bereaksi pada berbagai konsentrasi $\\text{HCl}$. Saat menyiapkan larutan dari $\\text{HCl}$ pekat, ia menuangkan akuades langsung ke dalam gelas kimia berisi $\\text{HCl}$ pekat. Evaluasi variabel dan keselamatan kerja yang tepat adalah...',
      options: [
        'konsentrasi $\\text{HCl}$ sebagai variabel bebas dan waktu reaksi sebagai variabel terikat; pengenceran keliru karena $\\text{HCl}$ pekat harus dituang perlahan ke dalam air',
        'waktu reaksi sebagai variabel bebas dan massa $\\text{Mg}$ sebagai variabel terikat; pengenceran sudah benar karena air mendinginkan asam pekat dari atas',
        'massa $\\text{Mg}$ sebagai variabel bebas dan suhu larutan sebagai variabel terikat; pengenceran keliru karena asam pekat harus langsung dipanaskan dahulu',
        'konsentrasi $\\text{HCl}$ sebagai variabel kontrol dan waktu reaksi sebagai variabel bebas; pengenceran sudah aman jika dilakukan tanpa pengadukan'
      ],
      answer: 'A',
      hint: 'Ingat aturan keselamatan pengenceran asam kuat pekat ("asam ke air", bukan sebaliknya) dan bedakan penyebab (bebas) dengan hasil ukur (terikat).',
      solution: '**Konsep:** Variabel bebas adalah faktor yang sengaja diubah, sedangkan variabel terikat adalah besaran yang diukur sebagai akibatnya. Pengenceran asam pekat dilakukan dengan menuangkan asam pekat ke dalam air, bukan air ke dalam asam pekat.\n\n**Analisis:** Konsentrasi $\\text{HCl}$ divariasikan sehingga menjadi variabel bebas, sedangkan waktu hingga pita $\\text{Mg}$ habis bereaksi diukur sebagai akibat perubahan konsentrasi sehingga menjadi variabel terikat. Massa dan ukuran pita $\\text{Mg}$ serta suhu dijaga tetap sebagai variabel kontrol. Menuangkan akuades ke dalam $\\text{HCl}$ pekat berbahaya karena pelarutan sangat eksotermik; panas yang timbul dapat membuat lapisan air di atas mendidih dan memercikkan asam. Prosedur yang benar adalah menuangkan $\\text{HCl}$ pekat perlahan ke dalam air sambil diaduk.\n\n**Kesimpulan:** Konsentrasi $\\text{HCl}$ adalah variabel bebas dan waktu reaksi adalah variabel terikat; pengenceran yang dilakukan siswa keliru karena seharusnya asam pekat dituang ke dalam air.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Pada keadaan dasar, banyaknya elektron yang menempati kulit $M$ ($n = 3$) dan banyaknya elektron tidak berpasangan pada atom netral tembaga ($_{29}\\text{Cu}$) berturut-turut adalah...',
      options: [
        '18 dan 2',
        '17 dan 1',
        '18 dan 1',
        '16 dan 3'
      ],
      answer: 'C',
      hint: 'Perhatikan pengecualian kestabilan subkulit penuh $3d^{10}$ pada konfigurasi elektron atom tembaga.',
      solution: '**Diketahui:** Atom netral $_{29}\\text{Cu}$ memiliki $29$ elektron pada keadaan dasar.\n\n**Langkah Penyelesaian:**\n1. Konfigurasi elektron $_{29}\\text{Cu}$: $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,3d^{10}\\,4s^1$, yaitu pengecualian karena subkulit $3d^{10}$ penuh lebih stabil.\n2. Kulit $M$ ($n = 3$) terdiri atas subkulit $3s^2\\,3p^6\\,3d^{10}$, sehingga jumlah elektronnya $2 + 6 + 10 = 18$.\n3. Elektron tidak berpasangan hanya terdapat pada $4s^1$, yaitu $1$ elektron.\n\n**Kesimpulan:** Kulit $M$ ditempati $18$ elektron dan terdapat $1$ elektron tidak berpasangan.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Suatu atom netral $\\text{Y}$ pada keadaan dasar memiliki tepat $6$ elektron pada orbital dengan bilangan kuantum azimut $l = 0$ dan $10$ elektron pada orbital dengan bilangan kuantum azimut $l = 1$. Jumlah elektron tidak berpasangan serta keempat bilangan kuantum elektron terakhir atom $\\text{Y}$ berturut-turut adalah...',
      options: [
        '3 elektron; $n = 3, \\ l = 1, \\ m = +1, \\ s = +\\frac{1}{2}$',
        '2 elektron; $n = 3, \\ l = 1, \\ m = -1, \\ s = -\\frac{1}{2}$',
        '2 elektron; $n = 3, \\ l = 1, \\ m = +1, \\ s = -\\frac{1}{2}$',
        '1 elektron; $n = 3, \\ l = 1, \\ m = 0, \\ s = -\\frac{1}{2}$'
      ],
      answer: 'B',
      hint: 'Orbital dengan $l = 0$ adalah subkulit $s$ ($1s, 2s, 3s$), sedangkan $l = 1$ adalah subkulit $p$ ($2p, 3p$).',
      solution: '**Diketahui:** Atom netral $\\text{Y}$ memiliki $6$ elektron pada orbital dengan $l = 0$ dan $10$ elektron pada orbital dengan $l = 1$.\n\n**Langkah Penyelesaian:**\n1. Orbital $l = 0$ adalah subkulit $s$; $6$ elektron mengisi $1s^2\\,2s^2\\,3s^2$. Orbital $l = 1$ adalah subkulit $p$; $10$ elektron mengisi $2p^6\\,3p^4$.\n2. Konfigurasi lengkap: $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^4$, sehingga $Z = 16$.\n3. Subkulit $3p^4$: elektron pertama mengisi $m = -1, 0, +1$ dengan spin $+\\frac{1}{2}$; elektron keempat berpasangan di $m = -1$ dengan spin $-\\frac{1}{2}$. Dengan aturan pengisian dari $m = -l$ ke $+l$, elektron terakhir memiliki $n = 3$, $l = 1$, $m = -1$, $s = -\\frac{1}{2}$. Tersisa $2$ elektron tidak berpasangan.\n\n**Kesimpulan:** Atom $\\text{Y}$ memiliki $2$ elektron tidak berpasangan dengan bilangan kuantum elektron terakhir $n = 3$, $l = 1$, $m = -1$, $s = -\\frac{1}{2}$.\n\nJawaban: **B**.'
    })
  ]
});
