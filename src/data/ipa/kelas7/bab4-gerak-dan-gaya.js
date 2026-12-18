import { bab, soal } from '../author.js';

export default bab({
  grade: 7,
  number: 4,
  slug: 'gerak-dan-gaya',
  title: 'Gerak dan Gaya',
  element: 'Energi dan perubahannya: ragam gerak dan gaya',
  summary: {
    overview: 'Benda dikatakan bergerak jika kedudukannya berubah terhadap titik acuan. Bab ini membahas jarak dan perpindahan, kelajuan dan kecepatan, gerak lurus beraturan dan berubah beraturan beserta grafiknya, jenis-jenis gaya, resultan gaya, serta tiga hukum Newton.',
    coreConcepts: [
      'Jarak dan Perpindahan: Jarak adalah panjang seluruh lintasan yang ditempuh (besaran skalar). Perpindahan adalah perubahan posisi dari titik awal ke titik akhir beserta arahnya (besaran vektor). Jika berjalan 4 m ke timur lalu 4 m kembali ke barat, jaraknya 8 m tetapi perpindahannya 0.',
      'Kelajuan dan Kecepatan: Kelajuan = jarak : waktu; kecepatan = perpindahan : waktu. Satuan SI keduanya m/s. Kelajuan rata-rata = jarak total : waktu total.',
      'Gerak Lurus Beraturan (GLB): Benda bergerak pada lintasan lurus dengan kecepatan tetap, sehingga percepatannya nol. Grafik v–t berupa garis mendatar, sedangkan grafik s–t berupa garis lurus miring. Rumus: $s = v \\times t$.',
      'Gerak Lurus Berubah Beraturan (GLBB): Kecepatan benda bertambah (dipercepat) atau berkurang (diperlambat) secara teratur. Percepatan $a = \\dfrac{v_t - v_0}{t}$ dengan satuan m/s². Grafik v–t berupa garis miring; luas daerah di bawah grafik v–t sama dengan jarak tempuh. Contoh: buah jatuh dari pohon (dipercepat), mobil direm (diperlambat).',
      'Gaya dan Jenisnya: Gaya adalah tarikan atau dorongan, satuannya newton (N), diukur dengan dinamometer. Gaya sentuh: gaya otot, gaya gesek, gaya pegas. Gaya tak sentuh: gaya gravitasi, gaya magnet, gaya listrik. Gaya dapat mengubah bentuk, arah gerak, dan kecepatan benda. Berat adalah gaya gravitasi: $w = m \\times g$.',
      'Resultan Gaya dan Hukum Newton: Gaya searah dijumlahkan, gaya berlawanan arah dikurangkan (arah resultan mengikuti gaya yang lebih besar). Hukum I Newton: jika resultan gaya nol, benda diam tetap diam atau bergerak lurus beraturan (kelembaman). Hukum II: $F = m \\times a$. Hukum III: gaya aksi = −gaya reaksi, bekerja pada dua benda berbeda (contoh: roket mendorong gas ke bawah, gas mendorong roket ke atas).'
    ],
    keyFormulas: [
      { label: 'Kelajuan / GLB', formula: 'v = \\dfrac{s}{t} \\qquad s = v \\times t' },
      { label: 'Percepatan (GLBB)', formula: 'a = \\dfrac{v_t - v_0}{t}' },
      { label: 'Hukum II Newton', formula: '\\Sigma F = m \\times a' },
      { label: 'Berat', formula: 'w = m \\times g' }
    ],
    workedExamples: [
      {
        title: 'Kelajuan rata-rata',
        problem: 'Sebuah sepeda menempuh 600 m dalam 2 menit, lalu 900 m dalam 3 menit. Berapa kelajuan rata-ratanya?',
        solution: 'Jarak total = 600 + 900 = 1.500 m. Waktu total = 2 + 3 = 5 menit = 300 s.\n$v = 1.500 : 300 = 5\\ \\text{m/s}$.'
      },
      {
        title: 'Percepatan mobil',
        problem: 'Mobil yang mula-mula diam dipercepat hingga kecepatannya 20 m/s dalam waktu 5 s. Berapa percepatannya?',
        solution: '$a = \\dfrac{v_t - v_0}{t} = \\dfrac{20 - 0}{5} = 4\\ \\text{m/s}^2$.'
      },
      {
        title: 'Resultan gaya dan percepatan',
        problem: 'Sebuah peti bermassa 10 kg ditarik ke kanan dengan gaya 50 N dan mengalami gaya gesek 20 N ke kiri. Tentukan resultan gaya dan percepatan peti.',
        solution: 'Resultan = 50 − 20 = 30 N ke kanan.\n$a = F : m = 30 : 10 = 3\\ \\text{m/s}^2$ ke kanan.'
      }
    ],
    misconceptions: [
      'Menganggap benda yang bergerak pasti sedang didorong gaya. Menurut Hukum I Newton, benda dapat terus bergerak lurus beraturan tanpa resultan gaya; gaya diperlukan untuk mengubah gerak.',
      'Menganggap gaya aksi dan reaksi saling meniadakan. Keduanya bekerja pada dua benda yang berbeda, jadi tidak bisa dijumlahkan menjadi nol.',
      'Menyamakan massa dan berat. Massa astronot sama di bumi dan di bulan, tetapi beratnya di bulan lebih kecil karena gravitasi bulan lebih kecil.'
    ],
    tutorTip: 'Untuk soal grafik v–t: kemiringan garis = percepatan, luas di bawah garis = jarak tempuh. Dua kalimat ini menjawab hampir semua soal grafik gerak.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Andi berjalan 5 m ke utara, kemudian berbalik dan berjalan 2 m ke selatan. Perpindahan Andi adalah...',
      options: ['7 m ke utara', '3 m ke utara', '3 m ke selatan', '2 m ke selatan'],
      answer: 'B',
      hint: 'Perpindahan = posisi akhir dikurangi posisi awal, lengkap dengan arah.',
      solution: '**Diketahui:**\n- Perjalanan pertama = 5 m ke utara\n- Perjalanan kedua = 2 m ke selatan (berlawanan arah dengan utara)\n\n**Ditanya:** Perpindahan Andi.\n\n**Langkah Penyelesaian:**\n1. Tetapkan arah utara sebagai arah positif dan selatan sebagai arah negatif. Perpindahan merupakan besaran vektor yang hanya bergantung pada posisi akhir dan posisi awal:\n$$\\vec{s} = s_1 - s_2$$\n2. Substitusikan nilai perjalanan:\n$$\\vec{s} = 5\\ \\text{m} - 2\\ \\text{m} = 3\\ \\text{m}\\ \\text{ke utara}$$\n\n**Kesimpulan:** Perpindahan Andi adalah 3 m ke utara, sedangkan jarak tempuhnya 7 m.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Gaya berikut yang termasuk gaya tak sentuh adalah...',
      options: ['gaya otot', 'gaya gesek', 'gaya pegas', 'gaya magnet'],
      answer: 'D',
      hint: 'Gaya tak sentuh bekerja walaupun benda tidak bersentuhan.',
      solution: '**Konsep:** Gaya sentuh adalah gaya yang bekerja ketika benda bersentuhan langsung dengan sumber gaya, sedangkan gaya tak sentuh dapat bekerja dari jarak tertentu tanpa sentuhan.\n\n**Analisis:** Gaya magnet dapat menarik paku atau benda magnetik lain dari jarak tertentu tanpa menyentuhnya, sehingga termasuk gaya tak sentuh. Gaya otot memerlukan kontak tangan atau tubuh dengan benda, gaya gesek terjadi ketika dua permukaan bersentuhan, dan gaya pegas bekerja ketika pegas bersentuhan dengan benda yang ditarik atau didorongnya.\n\n**Kesimpulan:** Gaya yang termasuk gaya tak sentuh adalah gaya magnet.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebuah mobil menempuh jarak 150 km dalam waktu 3 jam. Kelajuan rata-rata mobil tersebut adalah...',
      options: ['50 km/jam', '450 km/jam', '153 km/jam', '30 km/jam'],
      answer: 'A',
      hint: 'Kelajuan rata-rata diperoleh dengan membagi jarak tempuh total terhadap selang waktu tempuh ($v = s : t$).',
      solution: '**Diketahui:**\n- Jarak tempuh mobil $s = 150\\ \\text{km}$\n- Waktu tempuh $t = 3\\ \\text{jam}$\n\n**Ditanya:** Kelajuan rata-rata mobil ($v$).\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus kelajuan rata-rata, yaitu jarak tempuh dibagi waktu tempuh:\n$$v = \\frac{s}{t}$$\n2. Substitusikan nilai jarak dan waktu:\n$$v = \\frac{150\\ \\text{km}}{3\\ \\text{jam}}$$\n3. Lakukan pembagian:\n$$v = 50\\ \\text{km/jam}$$\n\n**Kesimpulan:** Kelajuan rata-rata mobil tersebut adalah 50 km/jam.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Penumpang bus terdorong ke depan ketika bus direm mendadak. Peristiwa ini sesuai dengan...',
      options: ['Hukum I Newton', 'Hukum II Newton', 'Hukum III Newton', 'hukum kekekalan massa'],
      answer: 'A',
      hint: 'Tubuh penumpang cenderung mempertahankan geraknya.',
      solution: '**Konsep:** Hukum I Newton menyatakan bahwa benda yang diam atau bergerak lurus dengan kecepatan tetap akan mempertahankan keadaannya selama resultan gaya yang bekerja padanya nol. Sifat ini disebut kelembaman atau inersia.\n\n**Analisis:** Saat bus direm mendadak, bus berhenti atau melambat, tetapi tubuh penumpang cenderung mempertahankan geraknya ke depan karena kelembaman. Akibatnya penumpang terdorong ke depan. Peristiwa ini bukan contoh Hukum II Newton tentang percepatan akibat resultan gaya, bukan Hukum III Newton tentang pasangan aksi-reaksi, dan bukan hukum kekekalan massa.\n\n**Kesimpulan:** Peristiwa penumpang terdorong ke depan saat bus direm mendadak sesuai dengan Hukum I Newton.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Benda yang bergerak lurus beraturan (GLB) memiliki ciri...',
      options: ['percepatannya tetap dan tidak nol', 'kecepatannya tetap', 'kecepatannya bertambah secara teratur', 'lintasannya melingkar'],
      answer: 'B',
      hint: 'Kata "beraturan" pada GLB merujuk pada kecepatan.',
      solution: '**Konsep:** Gerak lurus beraturan (GLB) adalah gerak benda pada lintasan lurus dengan kecepatan tetap. Karena kecepatannya tetap, percepatan benda tersebut nol.\n\n**Analisis:** Kata beraturan pada GLB menunjukkan bahwa kecepatan benda tetap, baik besar maupun arahnya. Akibatnya, dalam selang waktu yang sama benda menempuh jarak yang sama. Pilihan dengan percepatan tetap tetapi tidak nol atau kecepatan yang bertambah secara teratur merupakan ciri gerak lurus berubah beraturan (GLBB), sedangkan lintasan melingkar bukan gerak lurus.\n\n**Kesimpulan:** Ciri benda yang bergerak lurus beraturan adalah kecepatannya tetap.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Dua anak menarik sebuah meja ke arah kanan dengan gaya 30 N dan 25 N, sedangkan seorang anak lain menarik ke kiri dengan gaya 40 N. Resultan gaya pada meja adalah...',
      options: ['95 N ke kanan', '15 N ke kiri', '15 N ke kanan', '55 N ke kanan'],
      answer: 'C',
      hint: 'Jumlahkan gaya yang searah, lalu kurangi dengan gaya yang berlawanan.',
      solution: '**Diketahui:**\n- Gaya ke kanan: $F_1 = 30\\ \\text{N}$ dan $F_2 = 25\\ \\text{N}$\n- Gaya ke kiri: $F_3 = 40\\ \\text{N}$\n\n**Ditanya:** Resultan gaya pada meja.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan gaya-gaya yang searah, yaitu gaya ke kanan:\n$$F_{\\text{kanan}} = 30\\ \\text{N} + 25\\ \\text{N} = 55\\ \\text{N}$$\n2. Kurangi dengan gaya yang berlawanan arah, yaitu gaya ke kiri:\n$$R = F_{\\text{kanan}} - F_{\\text{kiri}} = 55\\ \\text{N} - 40\\ \\text{N} = 15\\ \\text{N}$$\n3. Karena gaya ke kanan lebih besar, resultan gaya berarah ke kanan:\n$$R = 15\\ \\text{N}\\ \\text{ke kanan}$$\n\n**Kesimpulan:** Resultan gaya pada meja adalah 15 N ke kanan.\n\nJawaban: **C**.',
      visual: {
        type: 'force',
        props: {
          title: 'Gaya pada Meja',
          bodyLabel: 'meja',
          forces: [
            { dir: 'right', label: '30 N' },
            { dir: 'right', label: '25 N' },
            { dir: 'left', label: '40 N' }
          ]
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah sepeda motor mula-mula bergerak dengan kecepatan 4 m/s, kemudian dipercepat sehingga kecepatannya menjadi 16 m/s dalam 6 sekon. Percepatan sepeda motor adalah...',
      options: ['2 m/s²', '3 m/s²', '12 m/s²', '20 m/s²'],
      answer: 'A',
      hint: '$a = (v_t - v_0) : t$.',
      solution: '**Diketahui:**\n- Kecepatan awal $v_0 = 4\\ \\text{m/s}$\n- Kecepatan akhir $v_t = 16\\ \\text{m/s}$\n- Waktu $t = 6\\ \\text{s}$\n\n**Ditanya:** Percepatan sepeda motor ($a$).\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus percepatan, yaitu perubahan kecepatan dibagi selang waktu:\n$$a = \\frac{v_t - v_0}{t}$$\n2. Substitusikan nilai kecepatan dan waktu:\n$$a = \\frac{16 - 4}{6}\\ \\text{m/s}^2$$\n3. Hitung selisih kecepatan lalu bagi dengan waktu:\n$$a = \\frac{12}{6} = 2\\ \\text{m/s}^2$$\n\n**Kesimpulan:** Percepatan sepeda motor tersebut adalah $2\\ \\text{m/s}^2$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Massa seorang anak 40 kg. Jika percepatan gravitasi bumi 10 m/s², berat anak tersebut adalah...',
      options: ['4 N', '40 N', '50 N', '400 N'],
      answer: 'D',
      hint: '$w = m \\times g$.',
      solution: '**Diketahui:**\n- Massa anak $m = 40\\ \\text{kg}$\n- Percepatan gravitasi $g = 10\\ \\text{m/s}^2$\n\n**Ditanya:** Berat anak ($w$).\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus berat, yaitu massa dikalikan percepatan gravitasi:\n$$w = m \\times g$$\n2. Substitusikan nilai massa dan percepatan gravitasi:\n$$w = 40\\ \\text{kg} \\times 10\\ \\text{m/s}^2$$\n3. Hitung hasil perkalian dan tuliskan satuannya:\n$$w = 400\\ \\text{N}$$\n\n**Kesimpulan:** Berat anak tersebut adalah 400 N.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Peristiwa berikut yang merupakan contoh gerak lurus berubah beraturan dipercepat adalah...',
      options: ['bola menggelinding di lantai datar hingga berhenti', 'kelapa jatuh dari pohonnya', 'mobil melaju dengan kecepatan tetap di jalan tol', 'bola dilempar vertikal ke atas sebelum mencapai titik tertinggi'],
      answer: 'B',
      hint: 'Cari benda yang kecepatannya makin besar secara teratur.',
      solution: '**Konsep:** Gerak lurus berubah beraturan (GLBB) dipercepat adalah gerak pada lintasan lurus yang kecepatannya bertambah secara teratur sehingga percepatannya positif dan tetap. GLBB diperlambat memiliki kecepatan yang berkurang secara teratur.\n\n**Analisis:** Kelapa yang jatuh dari pohonnya mengalami gaya gravitasi yang mempercepat geraknya, sehingga kecepatannya makin besar secara teratur dan termasuk GLBB dipercepat. Bola menggelinding di lantai datar hingga berhenti dan bola dilempar vertikal ke atas sebelum titik tertinggi mengalami perlambatan, sehingga termasuk GLBB diperlambat. Mobil yang melaju dengan kecepatan tetap di jalan tol termasuk GLB.\n\n**Kesimpulan:** Contoh GLBB dipercepat adalah kelapa jatuh dari pohonnya.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Saat berenang, perenang mendorong air ke belakang dan tubuhnya terdorong ke depan. Peristiwa ini sesuai dengan...',
      options: ['Hukum I Newton', 'Hukum II Newton', 'Hukum III Newton', 'gaya gesek'],
      answer: 'C',
      hint: 'Ada pasangan gaya aksi dan reaksi.',
      solution: '**Konsep:** Hukum III Newton menyatakan bahwa setiap gaya aksi menimbulkan gaya reaksi yang sama besar, berlawanan arah, dan bekerja pada dua benda berbeda.\n\n**Analisis:** Saat berenang, tangan perenang mendorong air ke belakang. Gaya dorong tangan terhadap air ini merupakan gaya aksi. Sebagai reaksi, air mendorong tangan dan tubuh perenang ke depan dengan gaya yang sama besar tetapi berlawanan arah. Pasangan aksi-reaksi inilah yang menyebabkan perenang dapat bergerak maju. Peristiwa ini bukan Hukum I Newton tentang kelembaman atau Hukum II Newton tentang percepatan.\n\n**Kesimpulan:** Peristiwa perenang mendorong air ke belakang dan terdorong ke depan sesuai dengan Hukum III Newton.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah balok bermassa 5 kg ditarik dengan gaya 40 N ke kanan. Gaya gesek antara balok dan lantai sebesar 10 N. Percepatan balok adalah...',
      options: ['2 m/s²', '6 m/s²', '8 m/s²', '10 m/s²'],
      answer: 'B',
      hint: 'Hitung dulu resultan gayanya, lalu gunakan $a = \\Sigma F : m$.',
      solution: '**Diketahui:**\n- Massa balok $m = 5\\ \\text{kg}$\n- Gaya tarik ke kanan $F = 40\\ \\text{N}$\n- Gaya gesek ke kiri $f = 10\\ \\text{N}$\n\n**Ditanya:** Percepatan balok ($a$).\n\n**Langkah Penyelesaian:**\n1. Hitung resultan gaya dengan mengurangkan gaya gesek dari gaya tarik karena arahnya berlawanan:\n$$\\Sigma F = F - f = 40\\ \\text{N} - 10\\ \\text{N} = 30\\ \\text{N}$$\n2. Gunakan Hukum II Newton untuk mencari percepatan:\n$$a = \\frac{\\Sigma F}{m}$$\n3. Substitusikan nilai resultan gaya dan massa:\n$$a = \\frac{30\\ \\text{N}}{5\\ \\text{kg}} = 6\\ \\text{m/s}^2$$\n\n**Kesimpulan:** Percepatan balok tersebut adalah $6\\ \\text{m/s}^2$.\n\nJawaban: **B**.',
      visual: {
        type: 'force',
        props: {
          title: 'Gaya pada Balok',
          bodyLabel: '5 kg',
          forces: [
            { dir: 'right', label: 'F = 40 N' },
            { dir: 'left', label: 'f = 10 N' }
          ]
        }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Grafik kecepatan terhadap waktu sebuah mobil ditunjukkan pada gambar. Mobil bergerak dari keadaan diam hingga kecepatannya 10 m/s pada detik ke-5. Jarak yang ditempuh mobil selama 5 sekon tersebut adalah...',
      options: ['50 m', '2 m', '25 m', '15 m'],
      answer: 'C',
      hint: 'Jarak = luas daerah di bawah grafik v–t (berbentuk segitiga).',
      solution: '**Diketahui:**\n- Kecepatan awal $v_0 = 0\\ \\text{m/s}$ (mobil mula-mula diam)\n- Kecepatan akhir $v_t = 10\\ \\text{m/s}$\n- Selang waktu $t = 5\\ \\text{s}$\n\n**Ditanya:** Jarak yang ditempuh mobil selama 5 sekon.\n\n**Langkah Penyelesaian:**\n1. Pada grafik kecepatan terhadap waktu, jarak tempuh sama dengan luas daerah di bawah grafik. Daerah tersebut berbentuk segitiga dengan alas $t$ dan tinggi $v_t$:\n$$s = \\text{luas segitiga} = \\frac{1}{2} \\times \\text{alas} \\times \\text{tinggi}$$\n2. Substitusikan nilai waktu dan kecepatan:\n$$s = \\frac{1}{2} \\times 5\\ \\text{s} \\times 10\\ \\text{m/s}$$\n3. Hitung hasilnya:\n$$s = \\frac{1}{2} \\times 50\\ \\text{m} = 25\\ \\text{m}$$\n\n**Kesimpulan:** Jarak yang ditempuh mobil selama 5 sekon adalah 25 m.\n\nJawaban: **C**.',
      visual: {
        type: 'motion-graph',
        props: {
          title: 'Grafik v–t Mobil',
          points: [[0, 0], [5, 10]],
          xTicks: [0, 5],
          yTicks: [10],
          xLabel: 't (s)',
          yLabel: 'v (m/s)'
        }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah benda mula-mula bergerak 10 m/s, kemudian direm dengan perlambatan 2 m/s². Benda berhenti setelah...',
      options: ['2 s', '20 s', '8 s', '5 s'],
      answer: 'D',
      hint: 'Saat berhenti, $v_t = 0$. Gunakan $a = (v_t - v_0) : t$ dengan $a = -2$.',
      solution: '**Diketahui:**\n- Kecepatan awal $v_0 = 10\\ \\text{m/s}$\n- Kecepatan akhir saat berhenti $v_t = 0\\ \\text{m/s}$\n- Perlambatan $a = -2\\ \\text{m/s}^2$\n\n**Ditanya:** Waktu sampai benda berhenti ($t$).\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus percepatan:\n$$a = \\frac{v_t - v_0}{t}$$\n2. Substitusikan nilai kecepatan dan percepatan:\n$$-2\\ \\text{m/s}^2 = \\frac{0 - 10\\ \\text{m/s}}{t}$$\n3. Kalikan silang untuk mencari waktu:\n$$-2t = -10 \\Rightarrow t = \\frac{-10}{-2} = 5\\ \\text{s}$$\n\n**Kesimpulan:** Benda tersebut berhenti setelah 5 sekon.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Massa seorang astronot 60 kg. Percepatan gravitasi di bumi 10 m/s² dan di bulan 1,6 m/s². Pernyataan yang benar adalah...',
      options: [
        'massa astronot di bulan 9,6 kg dan beratnya 96 N',
        'massa astronot di bulan 60 kg dan beratnya 96 N',
        'massa astronot di bulan 60 kg dan beratnya 600 N',
        'massa dan berat astronot di bulan sama dengan di bumi'
      ],
      answer: 'B',
      hint: 'Massa tidak bergantung pada tempat; berat bergantung pada gravitasi.',
      solution: '**Konsep:** Massa adalah jumlah materi dalam suatu benda dan nilainya tetap di mana pun benda berada. Berat adalah gaya gravitasi yang bekerja pada benda, sehingga besarnya bergantung pada percepatan gravitasi di tempat tersebut dan dihitung dengan $w = m \\times g$.\n\n**Analisis:** Massa astronot tetap 60 kg baik di bumi maupun di bulan. Di bumi, berat astronot adalah $w = 60\\ \\text{kg} \\times 10\\ \\text{m/s}^2 = 600\\ \\text{N}$. Di bulan, percepatan gravitasinya $1{,}6\\ \\text{m/s}^2$, sehingga berat astronot menjadi $w = 60\\ \\text{kg} \\times 1{,}6\\ \\text{m/s}^2 = 96\\ \\text{N}$. Jadi massa astronot di bulan tetap 60 kg, sedangkan beratnya 96 N.\n\n**Kesimpulan:** Pernyataan yang benar adalah massa astronot di bulan 60 kg dan beratnya 96 N.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Gaya yang sama besar diberikan pada troli A (massa 2 kg) dan troli B (massa 4 kg). Jika percepatan troli A 6 m/s², percepatan troli B adalah...',
      options: ['3 m/s²', '12 m/s²', '6 m/s²', '1,5 m/s²'],
      answer: 'A',
      hint: 'Hitung gaya dari troli A, lalu gunakan gaya itu pada troli B.',
      solution: '**Diketahui:**\n- Massa troli A $m_A = 2\\ \\text{kg}$\n- Percepatan troli A $a_A = 6\\ \\text{m/s}^2$\n- Massa troli B $m_B = 4\\ \\text{kg}$\n- Gaya yang diberikan pada kedua troli sama besar: $F_A = F_B = F$\n\n**Ditanya:** Percepatan troli B ($a_B$).\n\n**Langkah Penyelesaian:**\n1. Gunakan Hukum II Newton untuk menghitung gaya pada troli A:\n$$F = m_A \\times a_A = 2\\ \\text{kg} \\times 6\\ \\text{m/s}^2 = 12\\ \\text{N}$$\n2. Karena gaya yang diberikan sama besar, gunakan gaya $F = 12\\ \\text{N}$ untuk troli B:\n$$a_B = \\frac{F}{m_B}$$\n3. Substitusikan nilai gaya dan massa troli B:\n$$a_B = \\frac{12\\ \\text{N}}{4\\ \\text{kg}} = 3\\ \\text{m/s}^2$$\n\n**Kesimpulan:** Percepatan troli B adalah $3\\ \\text{m/s}^2$.\n\nJawaban: **A**.'
    })
  ]
});
