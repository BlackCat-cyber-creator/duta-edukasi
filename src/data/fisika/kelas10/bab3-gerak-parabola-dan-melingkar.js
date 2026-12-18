import { bab, soal } from '../author.js';

export default bab({
  grade: 10,
  number: 3,
  slug: 'gerak-parabola-dan-melingkar',
  title: 'Gerak Parabola dan Gerak Melingkar',
  element: 'Energi dan perubahannya: gerak dua dimensi (parabola dan melingkar)',
  summary: {
    overview: 'Banyak gerak di alam terjadi pada bidang dua dimensi, seperti lintasan bola yang ditendang melambung atau gerakan roda dan planet yang berputar mengelilingi pusatnya. Bab ini menganalisis gerak parabola sebagai perpaduan gerak lurus beraturan di arah horizontal dan gerak lurus berubah beraturan di arah vertikal, serta gerak melingkar beraturan beserta besaran sudut, kelajuan linear, percepatan sentripetal, dan hubungan roda-roda.',
    coreConcepts: [
      'Gerak Parabola sebagai Perpaduan Gerak: Dengan mengabaikan hambatan udara, gerak parabola terdiri atas gerak lurus beraturan (GLB) pada sumbu-$x$ ($a_x = 0$, $v_x = v_0\\cos\\theta$ konstan) dan gerak lurus berubah beraturan (GLBB) pada sumbu-$y$ ($a_y = -g$, $v_y = v_0\\sin\\theta - g t$). Posisi benda pada saat $t$ adalah $x = (v_0\\cos\\theta)t$ dan $y = (v_0\\sin\\theta)t - \\tfrac{1}{2}g t^2$.',
      'Titik Tertinggi dan Jangkauan Gerak Parabola: Di titik tertinggi, komponen kecepatan vertikal bernilai nol ($v_y = 0$), sehingga kelajuan benda tinggal $v_x = v_0\\cos\\theta$. Waktu mencapai puncak $t_p = \\dfrac{v_0\\sin\\theta}{g}$, tinggi maksimum $h_{\\text{maks}} = \\dfrac{v_0^2\\sin^2\\theta}{2g}$, waktu total kembali ke bidang datar $t_{\\text{total}} = 2t_p$, dan jangkauan mendatar maksimum $x_{\\text{maks}} = \\dfrac{v_0^2\\sin(2\\theta)}{g}$ (terjauh saat $\\theta = 45^\\circ$).',
      'Besaran Gerak Melingkar Beraturan (GMB): Pada GMB, benda menempuh lintasan lingkaran dengan kelajuan konstan. Periode ($T = \\dfrac{t}{n}$) adalah waktu untuk satu putaran penuh dan frekuensi ($f = \\dfrac{n}{t} = \\dfrac{1}{T}$) adalah banyak putaran per sekon. Kecepatan sudut $\\omega = \\dfrac{2\\pi}{T} = 2\\pi f$ bersatuan $\\text{rad/s}$ (dengan $1\\text{ rpm} = \\dfrac{2\\pi}{60}\\text{ rad/s}$).',
      'Kelajuan Linear dan Percepatan Sentripetal: Hubungan kecepatan sudut dan kelajuan linear adalah $v = \\omega R$ dengan arah selalu menyinggung lintasan. Meskipun besar kelajuannya tetap, arah vektor kecepatan terus berubah sehingga muncul percepatan sentripetal menuju pusat lingkaran: $a_s = \\dfrac{v^2}{R} = \\omega^2 R$, yang dihasilkan oleh gaya sentripetal $F_s = m a_s$.',
      'Hubungan Roda-Roda pada Gerak Melingkar: Dua roda yang sepusat (seporos) memiliki kecepatan sudut sama ($\\omega_1 = \\omega_2 \\Rightarrow \\dfrac{v_1}{R_1} = \\dfrac{v_2}{R_2}$). Dua roda yang bersinggungan langsung atau dihubungkan dengan sabuk/rantai memiliki kelajuan linear sama ($v_1 = v_2 \\Rightarrow \\omega_1 R_1 = \\omega_2 R_2$).'
    ],
    keyFormulas: [
      { label: 'Komponen kecepatan parabola', formula: 'v_x = v_0\\cos\\theta \\qquad v_y = v_0\\sin\\theta - g t' },
      { label: 'Tinggi & jangkauan maksimum', formula: 'h_{\\text{maks}} = \\dfrac{v_0^2\\sin^2\\theta}{2g} \\qquad x_{\\text{maks}} = \\dfrac{v_0^2\\sin(2\\theta)}{g}' },
      { label: 'Kecepatan sudut & linear', formula: '\\omega = \\dfrac{2\\pi}{T} = 2\\pi f \\qquad v = \\omega R' },
      { label: 'Percepatan & gaya sentripetal', formula: 'a_s = \\dfrac{v^2}{R} = \\omega^2 R \\qquad F_s = m a_s' }
    ],
    workedExamples: [
      {
        title: 'Menghitung waktu puncak dan tinggi maksimum',
        problem: 'Bola dilempar dengan kecepatan awal $20\\text{ m/s}$ pada sudut elevasi $30^\\circ$ ($g = 10\\text{ m/s}^2$). Tentukan waktu mencapai puncak dan tinggi maksimumnya.',
        solution: '$v_{0y} = 20\\sin 30^\\circ = 10\\text{ m/s}$.\n$t_p = \\dfrac{v_{0y}}{g} = \\dfrac{10}{10} = 1\\text{ s}$ dan $h_{\\text{maks}} = \\dfrac{v_{0y}^2}{2g} = \\dfrac{10^2}{2(10)} = 5\\text{ m}$.'
      },
      {
        title: 'Percepatan sentripetal roda berputar',
        problem: 'Sebuah titik di tepi roda berjari-jari $0{,}25\\text{ m}$ berputar dengan kelajuan linear $4\\text{ m/s}$. Berapa percepatan sentripetalnya?',
        solution: '$a_s = \\dfrac{v^2}{R} = \\dfrac{4^2}{0{,}25} = \\dfrac{16}{0{,}25} = 64\\text{ m/s}^2$ menuju pusat roda.'
      },
      {
        title: 'Hubungan roda bersabuk',
        problem: 'Roda A berjari-jari $15\\text{ cm}$ dihubungkan sabuk dengan roda B berjari-jari $5\\text{ cm}$. Jika roda A berputar dengan $\\omega_A = 6\\text{ rad/s}$, berapa $\\omega_B$?',
        solution: 'Karena dihubungkan sabuk, $v_A = v_B \\Rightarrow \\omega_A R_A = \\omega_B R_B$.\n$6 \\times 15 = \\omega_B \\times 5 \\Rightarrow \\omega_B = 18\\text{ rad/s}$.'
      }
    ],
    misconceptions: [
      'Menganggap kecepatan benda di titik tertinggi gerak parabola bernilai nol. Hanya komponen vertikal $v_y = 0$, sedangkan komponen horizontal $v_x = v_0\\cos\\theta$ tetap ada.',
      'Menganggap benda yang bergerak melingkar beraturan tidak memiliki percepatan karena kelajuannya konstan. Arah kecepatan terus berubah sehingga selalu ada percepatan sentripetal menuju pusat.',
      'Tertukar syarat hubungan roda-roda: roda seporos memiliki $\\omega$ sama, sedangkan roda bersabuk atau bersinggungan memiliki $v$ sama.'
    ],
    tutorTip: 'Pada gerak parabola, jangan menghafal terlalu banyak rumus turunan. Cukup uraikan $v_{0x} = v_0\\cos\\theta$ dan $v_{0y} = v_0\\sin\\theta$: sumbu-$x$ selalu GLB ($x = v_{0x}t$) dan sumbu-$y$ selalu GLBB vertikal ($v_y = v_{0y} - g t$, $y = v_{0y}t - \\tfrac{1}{2}gt^2$).'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Pada gerak parabola yang tidak dipengaruhi gesekan udara, pernyataan yang benar mengenai kecepatan benda di titik tertinggi lintasannya adalah...',
      options: [
        'kecepatan totalnya bernilai nol',
        'komponen kecepatan vertikalnya nol dan kecepatannya sama dengan $v_0\\cos\\theta$ berarah mendatar',
        'komponen kecepatan horizontalnya nol',
        'kecepatannya berbalik arah ke bawah'
      ],
      answer: 'B',
      hint: 'Di titik tertinggi benda berhenti naik sejenak, tetapi gerak mendatarnya tetap berlangsung konstan.',
      solution: '**Konsep:** Pada gerak parabola tanpa gesekan udara, komponen kecepatan mendatar $v_x = v_0\\cos\\theta$ konstan, sedangkan komponen vertikal $v_y = v_0\\sin\\theta - gt$ berkurang karena percepatan gravitasi.\n\n**Analisis:** Di titik tertinggi lintasan, benda berhenti bergerak naik sehingga komponen kecepatan vertikalnya $v_y = 0$. Namun komponen mendatar tetap ada dan tidak berubah, yaitu $v_x = v_0\\cos\\theta$. Dengan demikian kecepatan total di titik tertinggi tidak nol, melainkan sama dengan $v_0\\cos\\theta$ dan berarah mendatar. Setelah melewati titik tertinggi, benda mulai bergerak turun.\n\n**Kesimpulan:** Di titik tertinggi, komponen kecepatan vertikalnya nol dan kecepatannya sama dengan $v_0\\cos\\theta$ berarah mendatar.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Agar peluru yang ditembakkan dari tanah datar dengan kelajuan awal tertentu mencapai jarak mendatar terjauh (hambatan udara diabaikan), sudut elevasi yang harus dipilih adalah...',
      options: ['$30^\\circ$', '$60^\\circ$', '$90^\\circ$', '$45^\\circ$'],
      answer: 'D',
      hint: 'Lihat faktor $\\sin(2\\theta)$ pada rumus $x_{\\text{maks}} = \\dfrac{v_0^2\\sin(2\\theta)}{g}$. Nilai maksimum sinus adalah $1$.',
      solution: '**Konsep:** Jangkauan mendatar gerak parabola dari permukaan datar dirumuskan $x_{\\text{maks}} = \\dfrac{v_0^2\\sin(2\\theta)}{g}$. Untuk $v_0$ dan $g$ tetap, jangkauan maksimum terjadi ketika $\\sin(2\\theta)$ bernilai maksimum, yaitu 1.\n\n**Analisis:** Persamaan $\\sin(2\\theta) = 1$ dipenuhi oleh $2\\theta = 90^\\circ$, sehingga $\\theta = 45^\\circ$. Sudut $30^\\circ$ dan $60^\\circ$ memberikan $\\sin 60^\\circ = \\sin 120^\\circ = \\tfrac{1}{2}\\sqrt{3} < 1$, sedangkan sudut $90^\\circ$ membuat $\\sin 180^\\circ = 0$ sehingga jangkauan mendatarnya nol.\n\n**Kesimpulan:** Agar peluru mencapai jarak mendatar terjauh, sudut elevasi yang harus dipilih adalah $45^\\circ$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebuah baling-baling berputar sebanyak $120$ putaran dalam waktu $60\\text{ sekon}$. Frekuensi dan periode putaran baling-baling tersebut berturut-turut adalah...',
      options: [
        '$2\\text{ Hz}$ dan $0{,}5\\text{ s}$',
        '$0{,}5\\text{ Hz}$ dan $2\\text{ s}$',
        '$2\\text{ Hz}$ dan $2\\text{ s}$',
        '$60\\text{ Hz}$ dan $120\\text{ s}$'
      ],
      answer: 'A',
      hint: 'Gunakan $f = \\dfrac{n}{t}$ dan $T = \\dfrac{1}{f}$.',
      solution: '**Diketahui:** Baling-baling berputar $n = 120$ putaran dalam waktu $t = 60\\text{ s}$.\n\n**Ditanya:** Frekuensi $f$ dan periode $T$ putaran.\n\n**Langkah Penyelesaian:**\n1. Frekuensi adalah banyaknya putaran per sekon:\n$$f = \\frac{n}{t} = \\frac{120}{60\\text{ s}} = 2\\text{ Hz}$$\n2. Periode adalah waktu yang diperlukan untuk satu putaran:\n$$T = \\frac{1}{f} = \\frac{1}{2\\text{ Hz}} = 0{,}5\\text{ s}$$\n\n**Kesimpulan:** Frekuensi dan periode putaran berturut-turut adalah $2\\text{ Hz}$ dan $0{,}5\\text{ s}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebuah kipas angin berputar dengan kelajuan sudut $300\\text{ rpm}$ (putaran per menit). Kecepatan sudut kipas angin tersebut dalam satuan SI ($\\text{rad/s}$) adalah...',
      options: ['$5\\pi\\text{ rad/s}$', '$300\\pi\\text{ rad/s}$', '$10\\pi\\text{ rad/s}$', '$20\\pi\\text{ rad/s}$'],
      answer: 'C',
      hint: '$1\\text{ putaran} = 2\\pi\\text{ rad}$ dan $1\\text{ menit} = 60\\text{ s}$.',
      solution: '**Diketahui:** Kelajuan sudut kipas angin $= 300\\text{ rpm}$ (putaran per menit).\n\n**Ditanya:** Kecepatan sudut dalam satuan SI ($\\text{rad/s}$).\n\n**Langkah Penyelesaian:**\n1. Konversi satuan: $1\\text{ putaran} = 2\\pi\\text{ rad}$ dan $1\\text{ menit} = 60\\text{ s}$.\n$$\\omega = 300\\frac{\\text{putaran}}{\\text{menit}} \\times \\frac{2\\pi\\text{ rad}}{1\\text{ putaran}} \\times \\frac{1\\text{ menit}}{60\\text{ s}}$$\n2. Hitung hasilnya:\n$$\\omega = \\frac{300 \\times 2\\pi}{60}\\text{ rad/s} = 5 \\times 2\\pi\\text{ rad/s} = 10\\pi\\text{ rad/s}$$\n\n**Kesimpulan:** Kecepatan sudut kipas angin tersebut adalah $10\\pi\\text{ rad/s}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pada gerak melingkar beraturan, arah kecepatan linear dan arah percepatan sentripetal benda berturut-turut adalah...',
      options: [
        'menuju pusat lingkaran dan menyinggung lintasan',
        'menyinggung lintasan dan menuju pusat lingkaran',
        'keduanya menuju pusat lingkaran',
        'menyinggung lintasan dan menjauhi pusat lingkaran'
      ],
      answer: 'B',
      hint: 'Kecepatan selalu searah garis singgung lintasan, sedangkan percepatan sentripetal menarik benda tetap berada di jalur lingkaran.',
      solution: '**Konsep:** Pada gerak melingkar beraturan, kecepatan linear adalah besaran vektor yang arahnya selalu menyinggung lintasan lingkaran di posisi benda. Percepatan sentripetal selalu berarah menuju pusat lingkaran dan berfungsi mengubah arah kecepatan agar benda tetap bergerak melingkar.\n\n**Analisis:** Kecepatan linear menyinggung lintasan, sedangkan percepatan sentripetal menuju pusat lingkaran, sehingga kedua vektor saling tegak lurus. Kecepatan tidak pernah mengarah ke pusat, dan percepatan sentripetal tidak pernah menjauhi pusat karena arahnya selalu radial ke dalam.\n\n**Kesimpulan:** Arah kecepatan linear menyinggung lintasan dan arah percepatan sentripetal menuju pusat lingkaran.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah bola ditendang dari tanah dengan kecepatan awal $v_0 = 40\\text{ m/s}$ dan sudut elevasi $30^\\circ$ seperti tampak pada gambar ($g = 10\\text{ m/s}^2$). Tinggi maksimum yang dicapai bola adalah...',
      options: ['40 m', '80 m', '10 m', '20 m'],
      answer: 'D',
      hint: 'Hitung $v_{0y} = v_0\\sin 30^\\circ$ terlebih dahulu, lalu gunakan $h_{\\text{maks}} = \\dfrac{v_{0y}^2}{2g}$.',
      solution: '**Diketahui:** Kecepatan awal bola $v_0 = 40\\text{ m/s}$; sudut elevasi $\\theta = 30^\\circ$; percepatan gravitasi $g = 10\\text{ m/s}^2$.\n\n**Ditanya:** Tinggi maksimum yang dicapai bola $h_{\\text{maks}}$.\n\n**Langkah Penyelesaian:**\n1. Hitung komponen kecepatan awal vertikal:\n$$v_{0y} = v_0\\sin\\theta = 40\\sin 30^\\circ = 40(0{,}5) = 20\\text{ m/s}$$\n2. Di titik tertinggi komponen vertikal kecepatan nol, sehingga tinggi maksimum:\n$$h_{\\text{maks}} = \\frac{v_{0y}^2}{2g}$$\n3. Substitusi angka:\n$$h_{\\text{maks}} = \\frac{(20\\text{ m/s})^2}{2 \\times 10\\text{ m/s}^2} = \\frac{400}{20}\\text{ m} = 20\\text{ m}$$\n\n**Kesimpulan:** Tinggi maksimum yang dicapai bola adalah $20\\text{ m}$.\n\nJawaban: **D**.',
      visual: {
        type: 'projectile',
        props: {
          title: 'Gerak Parabola Bola',
          v0Label: 'v₀ = 40 m/s',
          angleLabel: '30°',
          heightLabel: 'h = ?'
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah peluru ditembakkan dengan kecepatan awal $60\\text{ m/s}$ dan sudut elevasi $30^\\circ$ ($g = 10\\text{ m/s}^2$). Waktu untuk mencapai titik tertinggi dan besar kecepatan peluru saat di titik tertinggi berturut-turut adalah...',
      options: [
        '$6\\text{ s}$ dan $30\\text{ m/s}$',
        '$3\\text{ s}$ dan $0\\text{ m/s}$',
        '$3\\text{ s}$ dan $30\\sqrt{3}\\text{ m/s}$',
        '$6\\text{ s}$ dan $30\\sqrt{3}\\text{ m/s}$'
      ],
      answer: 'C',
      hint: 'Waktu puncak $t_p = \\dfrac{v_0\\sin 30^\\circ}{g}$, sedangkan di titik tertinggi kelajuan benda bernilai $v_0\\cos 30^\\circ$.',
      solution: '**Diketahui:** Kecepatan awal peluru $v_0 = 60\\text{ m/s}$; sudut elevasi $\\theta = 30^\\circ$; percepatan gravitasi $g = 10\\text{ m/s}^2$.\n\n**Ditanya:** Waktu untuk mencapai titik tertinggi dan besar kecepatan peluru di titik tertinggi.\n\n**Langkah Penyelesaian:**\n1. Waktu mencapai titik tertinggi adalah saat komponen vertikal kecepatan menjadi nol:\n$$t_p = \\frac{v_0\\sin\\theta}{g} = \\frac{60\\sin 30^\\circ}{10} = \\frac{30}{10} = 3\\text{ s}$$\n2. Di titik tertinggi $v_y = 0$, sedangkan komponen mendatar tetap:\n$$v_x = v_0\\cos 30^\\circ = 60\\left(\\tfrac{1}{2}\\sqrt{3}\\right) = 30\\sqrt{3}\\text{ m/s}$$\nBesar kecepatan di titik tertinggi sama dengan komponen mendatarnya, yaitu $30\\sqrt{3}\\text{ m/s}$.\n\n**Kesimpulan:** Waktu ke titik tertinggi $3\\text{ s}$ dan besar kecepatan di titik tertinggi $30\\sqrt{3}\\text{ m/s}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah benda bergerak melingkar beraturan dengan jari-jari lintasan $0{,}5\\text{ m}$ dan kecepatan sudut $4\\text{ rad/s}$. Besar percepatan sentripetal yang dialami benda tersebut adalah...',
      options: ['$8\\text{ m/s}^2$', '$2\\text{ m/s}^2$', '$4\\text{ m/s}^2$', '$16\\text{ m/s}^2$'],
      answer: 'A',
      hint: 'Gunakan rumus $a_s = \\omega^2 R$.',
      solution: '**Diketahui:** Jari-jari lintasan $R = 0{,}5\\text{ m}$; kecepatan sudut $\\omega = 4\\text{ rad/s}$.\n\n**Ditanya:** Besar percepatan sentripetal $a_s$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus percepatan sentripetal:\n$$a_s = \\omega^2 R$$\n2. Substitusi angka dengan satuan:\n$$a_s = (4\\text{ rad/s})^2 \\times 0{,}5\\text{ m} = 16 \\times 0{,}5\\text{ m/s}^2 = 8\\text{ m/s}^2$$\n\n**Kesimpulan:** Besar percepatan sentripetal yang dialami benda adalah $8\\text{ m/s}^2$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Gir depan sebuah sepeda berjari-jari $12\\text{ cm}$ diputar dengan kecepatan sudut $5\\text{ rad/s}$. Gir tersebut dihubungkan rantai ke gir belakang yang berjari-jari $4\\text{ cm}$. Kecepatan sudut gir belakang adalah...',
      options: ['$1{,}67\\text{ rad/s}$', '$15\\text{ rad/s}$', '$20\\text{ rad/s}$', '$60\\text{ rad/s}$'],
      answer: 'B',
      hint: 'Dua gir yang dihubungkan rantai memiliki kelajuan linear yang sama: $\\omega_1 R_1 = \\omega_2 R_2$.',
      solution: '**Diketahui:** Gir depan $R_1 = 12\\text{ cm}$ dengan kecepatan sudut $\\omega_1 = 5\\text{ rad/s}$; gir belakang $R_2 = 4\\text{ cm}$; kedua gir dihubungkan rantai.\n\n**Ditanya:** Kecepatan sudut gir belakang $\\omega_2$.\n\n**Langkah Penyelesaian:**\n1. Gir yang dihubungkan rantai memiliki kelajuan linear sama di tepinya:\n$$v_1 = v_2 \\Rightarrow \\omega_1 R_1 = \\omega_2 R_2$$\n2. Substitusi angka (satuan cm dapat langsung dipakai karena sama):\n$$5\\text{ rad/s} \\times 12\\text{ cm} = \\omega_2 \\times 4\\text{ cm}$$\n$$\\omega_2 = \\frac{60}{4}\\text{ rad/s} = 15\\text{ rad/s}$$\n\n**Kesimpulan:** Kecepatan sudut gir belakang adalah $15\\text{ rad/s}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Dua bola ditendang dari tanah datar dengan kelajuan awal yang sama besar $v_0$. Bola A ditendang dengan sudut elevasi $30^\\circ$ dan bola B dengan sudut elevasi $60^\\circ$. Perbandingan jarak mendatar maksimum $x_A : x_B$ adalah...',
      options: ['$1 : 3$', '$1 : \\sqrt{3}$', '$\\sqrt{3} : 1$', '$1 : 1$'],
      answer: 'D',
      hint: 'Pasangan sudut yang jumlahnya $90^\\circ$ (berpenyiku) memenuhi $\\sin(2\\theta_1) = \\sin(2\\theta_2)$.',
      solution: '**Diketahui:** Kedua bola ditendang dengan kelajuan awal sama $v_0$ dan percepatan gravitasi sama $g$; sudut elevasi bola A $\\theta_A = 30^\\circ$ dan bola B $\\theta_B = 60^\\circ$.\n\n**Ditanya:** Perbandingan jarak mendatar maksimum $x_A : x_B$.\n\n**Langkah Penyelesaian:**\n1. Rumus jangkauan mendatar maksimum:\n$$x_{\\text{maks}} = \\frac{v_0^2\\sin(2\\theta)}{g}$$\n2. Karena $v_0$ dan $g$ sama, perbandingan jangkauan hanya bergantung pada $\\sin(2\\theta)$:\n$$\\sin(2\\theta_A) = \\sin 60^\\circ = \\tfrac{1}{2}\\sqrt{3}$$\n$$\\sin(2\\theta_B) = \\sin 120^\\circ = \\tfrac{1}{2}\\sqrt{3}$$\n3. Kedua nilai sinus sama, sehingga:\n$$x_A : x_B = \\sin 60^\\circ : \\sin 120^\\circ = 1 : 1$$\n\n**Kesimpulan:** Perbandingan jarak mendatar maksimum bola A dan bola B adalah $1 : 1$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah peluru ditembakkan dari permukaan tanah dengan kelajuan awal $v_0 = 50\\text{ m/s}$ dan sudut elevasi $37^\\circ$ seperti pada gambar ($\\sin 37^\\circ = 0{,}6$; $\\cos 37^\\circ = 0{,}8$; $g = 10\\text{ m/s}^2$). Jangkauan mendatar maksimum peluru adalah...',
      options: ['120 m', '180 m', '240 m', '300 m'],
      answer: 'C',
      hint: 'Hitung waktu total di udara $t_{\\text{total}} = \\dfrac{2 v_0\\sin 37^\\circ}{g}$, lalu kalikan dengan $v_{0x} = v_0\\cos 37^\\circ$.',
      solution: '**Diketahui:** Kecepatan awal $v_0 = 50\\text{ m/s}$; sudut elevasi $\\theta = 37^\\circ$; $\\sin 37^\\circ = 0{,}6$; $\\cos 37^\\circ = 0{,}8$; percepatan gravitasi $g = 10\\text{ m/s}^2$.\n\n**Ditanya:** Jangkauan mendatar peluru (jarak mendatar saat kembali ke tanah).\n\n**Langkah Penyelesaian:**\n1. Uraikan kecepatan awal menjadi komponen mendatar dan vertikal:\n$$v_{0x} = v_0\\cos 37^\\circ = 50(0{,}8) = 40\\text{ m/s}$$\n$$v_{0y} = v_0\\sin 37^\\circ = 50(0{,}6) = 30\\text{ m/s}$$\n2. Waktu total peluru di udara (naik lalu turun kembali ke tanah):\n$$t_{\\text{total}} = \\frac{2v_{0y}}{g} = \\frac{2 \\times 30\\text{ m/s}}{10\\text{ m/s}^2} = 6\\text{ s}$$\n3. Jangkauan mendatar dihitung dari gerak mendatar berkecepatan tetap:\n$$x = v_{0x} \\times t_{\\text{total}} = 40\\text{ m/s} \\times 6\\text{ s} = 240\\text{ m}$$\n\n**Kesimpulan:** Jangkauan mendatar maksimum peluru adalah $240\\text{ m}$.\n\nJawaban: **C**.',
      visual: {
        type: 'projectile',
        props: {
          title: 'Jangkauan Gerak Parabola',
          v0Label: 'v₀ = 50 m/s',
          angleLabel: '37°',
          rangeLabel: 'x = ?'
        }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah pesawat terbang mendatar dengan kelajuan konstan $80\\text{ m/s}$ pada ketinggian $180\\text{ m}$ di atas tanah datar dan menjatuhkan paket bantuan tanpa dorongan awal vertikal ($g = 10\\text{ m/s}^2$). Jarak mendatar jatuhnya paket diukur dari posisi pesawat saat melepas paket adalah...',
      options: ['240 m', '480 m', '360 m', '640 m'],
      answer: 'B',
      hint: 'Cari waktu jatuh bebas vertikal dari $h = \\tfrac{1}{2}g t^2$, lalu hitung jarak mendatar $x = v_{0x} t$.',
      solution: '**Diketahui:** Pesawat terbang mendatar dengan $v_{0x} = 80\\text{ m/s}$; ketinggian $h = 180\\text{ m}$; paket dilepas tanpa kecepatan awal vertikal ($v_{0y} = 0$); $g = 10\\text{ m/s}^2$.\n\n**Ditanya:** Jarak mendatar jatuhnya paket diukur dari posisi pesawat saat melepas paket.\n\n**Langkah Penyelesaian:**\n1. Gerak vertikal paket adalah jatuh bebas:\n$$h = \\frac{1}{2}gt^2$$\n$$180\\text{ m} = \\frac{1}{2}(10\\text{ m/s}^2)t^2 = 5t^2$$\n$$t^2 = 36\\text{ s}^2 \\Rightarrow t = 6\\text{ s}$$\n2. Selama jatuh, paket bergerak mendatar dengan kecepatan tetap $v_{0x} = 80\\text{ m/s}$:\n$$x = v_{0x} t = 80\\text{ m/s} \\times 6\\text{ s} = 480\\text{ m}$$\n\n**Kesimpulan:** Jarak mendatar jatuhnya paket dari posisi pesawat saat melepas adalah $480\\text{ m}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah proyektil ditembakkan dari tanah dengan kecepatan awal $50\\text{ m/s}$ pada sudut elevasi $53^\\circ$ ($\\sin 53^\\circ = 0{,}8$; $\\cos 53^\\circ = 0{,}6$; $g = 10\\text{ m/s}^2$). Besar kecepatan proyektil pada saat $t = 1\\text{ s}$ setelah ditembakkan adalah...',
      options: ['$30\\text{ m/s}$', '$40\\text{ m/s}$', '$50\\text{ m/s}$', '$30\\sqrt{2}\\text{ m/s}$'],
      answer: 'D',
      hint: 'Tentukan komponen $v_x$ dan $v_y$ saat $t = 1\\text{ s}$, lalu hitung resultannya $v = \\sqrt{v_x^2 + v_y^2}$.',
      solution: '**Diketahui:** Kecepatan awal $v_0 = 50\\text{ m/s}$; sudut elevasi $\\theta = 53^\\circ$; $\\sin 53^\\circ = 0{,}8$; $\\cos 53^\\circ = 0{,}6$; $g = 10\\text{ m/s}^2$; ditinjau pada saat $t = 1\\text{ s}$.\n\n**Ditanya:** Besar kecepatan proyektil pada $t = 1\\text{ s}$.\n\n**Langkah Penyelesaian:**\n1. Komponen kecepatan mendatar selalu konstan:\n$$v_x = v_0\\cos 53^\\circ = 50(0{,}6) = 30\\text{ m/s}$$\n2. Komponen kecepatan vertikal pada $t = 1\\text{ s}$:\n$$v_y = v_0\\sin 53^\\circ - gt = 50(0{,}8) - 10(1) = 40 - 10 = 30\\text{ m/s}$$\n3. Hitung besar kecepatan resultan:\n$$v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{30^2 + 30^2} = \\sqrt{900 + 900} = \\sqrt{1800} = 30\\sqrt{2}\\text{ m/s}$$\n\n**Kesimpulan:** Besar kecepatan proyektil pada $t = 1\\text{ s}$ adalah $30\\sqrt{2}\\text{ m/s}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Pada sebuah mesin terdapat tiga roda A, B, dan C. Roda A ($R_A = 10\\text{ cm}$) seporos dengan roda B ($R_B = 30\\text{ cm}$), sedangkan roda A dihubungkan dengan sabuk ke roda C ($R_C = 5\\text{ cm}$). Jika roda C berputar dengan kecepatan sudut $12\\text{ rad/s}$, kelajuan linear di tepi roda B adalah...',
      options: ['$1{,}8\\text{ m/s}$', '$0{,}6\\text{ m/s}$', '$3{,}6\\text{ m/s}$', '$0{,}2\\text{ m/s}$'],
      answer: 'A',
      hint: 'Dari hubungan sabuk $v_A = v_C$ cari $\\omega_A$, gunakan $\\omega_B = \\omega_A$ (seporos), lalu hitung $v_B = \\omega_B R_B$.',
      solution: '**Diketahui:** Roda A dan B seporos; $R_A = 10\\text{ cm} = 0{,}1\\text{ m}$; $R_B = 30\\text{ cm} = 0{,}3\\text{ m}$; roda A dihubungkan sabuk ke roda C dengan $R_C = 5\\text{ cm} = 0{,}05\\text{ m}$ dan $\\omega_C = 12\\text{ rad/s}$.\n\n**Ditanya:** Kelajuan linear di tepi roda B ($v_B$).\n\n**Langkah Penyelesaian:**\n1. Roda A dan C dihubungkan sabuk sehingga kelajuan linear tepinya sama:\n$$v_A = v_C = \\omega_C R_C = 12\\text{ rad/s} \\times 0{,}05\\text{ m} = 0{,}6\\text{ m/s}$$\n2. Hitung kecepatan sudut roda A:\n$$\\omega_A = \\frac{v_A}{R_A} = \\frac{0{,}6\\text{ m/s}}{0{,}1\\text{ m}} = 6\\text{ rad/s}$$\n3. Roda A dan B seporos sehingga kecepatan sudutnya sama:\n$$\\omega_B = \\omega_A = 6\\text{ rad/s}$$\n4. Hitung kelajuan linear di tepi roda B:\n$$v_B = \\omega_B R_B = 6\\text{ rad/s} \\times 0{,}3\\text{ m} = 1{,}8\\text{ m/s}$$\n\n**Kesimpulan:** Kelajuan linear di tepi roda B adalah $1{,}8\\text{ m/s}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah mobil bermassa $1.200\\text{ kg}$ melaju dengan kelajuan $20\\text{ m/s}$ melewati tikungan datar berbentuk busur lingkaran berjari-jari $80\\text{ m}$. Gaya sentripetal minimum yang harus disediakan oleh gesekan ban dengan aspal agar mobil tidak tergelincir keluar tikungan adalah...',
      options: ['300 N', '3.000 N', '6.000 N', '24.000 N'],
      answer: 'C',
      hint: 'Gunakan rumus gaya sentripetal $F_s = \\dfrac{m v^2}{R}$.',
      solution: '**Diketahui:** Massa mobil $m = 1.200\\text{ kg}$; kelajuan $v = 20\\text{ m/s}$; jari-jari tikungan $R = 80\\text{ m}$.\n\n**Ditanya:** Gaya sentripetal minimum $F_s$ yang harus disediakan gesekan ban.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus gaya sentripetal:\n$$F_s = \\frac{m v^2}{R}$$\n2. Substitusi angka dengan satuan:\n$$F_s = \\frac{1.200\\text{ kg} \\times (20\\text{ m/s})^2}{80\\text{ m}} = \\frac{1.200 \\times 400}{80}\\text{ N}$$\n$$F_s = 1.200 \\times 5\\text{ N} = 6.000\\text{ N}$$\n\n**Kesimpulan:** Gaya sentripetal minimum yang harus disediakan gesekan ban dengan aspal agar mobil tidak tergelincir adalah $6.000\\text{ N}$.\n\nJawaban: **C**.'
    })
  ]
});
