import { bab, soal } from '../author.js';

export default bab({
  grade: 8,
  number: 4,
  slug: 'getaran-gelombang-cahaya',
  title: 'Getaran, Gelombang, dan Cahaya',
  element: 'Gelombang: getaran, bunyi, cahaya, dan pemanfaatannya',
  summary: {
    overview: 'Suara musik, gelombang di kolam, dan bayangan di cermin semuanya berhubungan dengan getaran dan gelombang. Bab ini membahas getaran dan besarannya, jenis-jenis gelombang, bunyi dan pemanfaatannya, sifat-sifat cahaya, pembentukan bayangan pada cermin dan lensa, serta mata dan kacamata.',
    coreConcepts: [
      'Getaran: Getaran adalah gerak bolak-balik di sekitar titik setimbang. Pada bandul A–B–C, satu getaran adalah A → B → C → B → A. Amplitudo adalah simpangan terjauh dari titik setimbang. Frekuensi $f = \\dfrac{n}{t}$ (hertz, Hz) adalah banyak getaran tiap sekon; periode $T = \\dfrac{t}{n}$ (sekon) adalah waktu satu getaran; $f = \\dfrac{1}{T}$.',
      'Gelombang: Gelombang adalah getaran yang merambat dan membawa energi. Gelombang transversal arah getarnya tegak lurus arah rambat (gelombang tali, air, cahaya) dan terdiri atas bukit dan lembah. Gelombang longitudinal arah getarnya sejajar arah rambat (slinki, bunyi) dan terdiri atas rapatan dan renggangan. Satu panjang gelombang (λ) = satu bukit + satu lembah atau satu rapatan + satu renggangan. Cepat rambat $v = \\lambda \\times f = \\dfrac{\\lambda}{T}$.',
      'Bunyi: Bunyi adalah gelombang longitudinal yang memerlukan medium (padat, cair, gas), sehingga tidak dapat merambat di ruang hampa. Cepat rambat bunyi paling besar di zat padat. Berdasarkan frekuensinya: infrasonik (< 20 Hz, didengar gajah dan anjing), audiosonik (20–20.000 Hz, didengar manusia), ultrasonik (> 20.000 Hz, dipakai kelelawar, lumba-lumba, USG). Tinggi nada ditentukan frekuensi; kuat bunyi ditentukan amplitudo. Resonansi adalah ikut bergetarnya benda karena frekuensinya sama.',
      'Pemantulan Bunyi: Bunyi pantul dapat berupa gaung (mengganggu bunyi asli) atau gema (terdengar jelas setelah bunyi asli). Sonar memanfaatkan pantulan bunyi untuk mengukur kedalaman laut: $d = \\dfrac{v \\times t}{2}$, dibagi dua karena bunyi pergi lalu kembali.',
      'Cahaya, Cermin, dan Lensa: Cahaya merambat lurus, dapat dipantulkan, dibiaskan, dan diuraikan (pelangi). Cermin datar menghasilkan bayangan maya, tegak, sama besar. Cermin cekung (konkaf) mengumpulkan cahaya, dipakai pada lampu senter; cermin cembung (konveks) menyebarkan cahaya dan bayangannya selalu maya, tegak, diperkecil, dipakai pada spion. Rumus cermin dan lensa: $\\dfrac{1}{f} = \\dfrac{1}{s} + \\dfrac{1}{s\'}$, perbesaran $M = \\dfrac{s\'}{s}$.',
      'Mata dan Kacamata: Lensa mata membentuk bayangan nyata, terbalik, diperkecil pada retina; daya akomodasi adalah kemampuan lensa mata mencembung atau memipih. Rabun jauh (miopi) bayangan jatuh di depan retina, ditolong kacamata lensa cekung (negatif). Rabun dekat (hipermetropi) bayangan jatuh di belakang retina, ditolong kacamata lensa cembung (positif).'
    ],
    keyFormulas: [
      { label: 'Frekuensi & periode', formula: 'f = \\dfrac{n}{t} \\qquad T = \\dfrac{t}{n} \\qquad f = \\dfrac{1}{T}' },
      { label: 'Cepat rambat gelombang', formula: 'v = \\lambda \\times f' },
      { label: 'Kedalaman (pantulan bunyi)', formula: 'd = \\dfrac{v \\times t}{2}' },
      { label: 'Cermin & lensa', formula: '\\dfrac{1}{f} = \\dfrac{1}{s} + \\dfrac{1}{s\'} \\qquad M = \\dfrac{s\'}{s}' }
    ],
    workedExamples: [
      {
        title: 'Frekuensi dan periode bandul',
        problem: 'Sebuah bandul melakukan 30 getaran dalam 15 sekon. Tentukan frekuensi dan periodenya.',
        solution: '$f = 30 : 15 = 2\\ \\text{Hz}$. $T = 15 : 30 = 0{,}5\\ \\text{s}$ (atau $T = 1/f$).'
      },
      {
        title: 'Cepat rambat gelombang',
        problem: 'Gelombang air memiliki panjang gelombang 2 m dan frekuensi 3 Hz. Berapa cepat rambatnya?',
        solution: '$v = \\lambda \\times f = 2 \\times 3 = 6\\ \\text{m/s}$.'
      },
      {
        title: 'Mengukur kedalaman laut',
        problem: 'Sonar kapal memancarkan bunyi dan pantulannya diterima 4 s kemudian. Cepat rambat bunyi di air laut 1.500 m/s. Berapa kedalaman laut?',
        solution: '$d = \\dfrac{1.500 \\times 4}{2} = 3.000\\ \\text{m}$.'
      }
    ],
    misconceptions: [
      'Menganggap satu getaran bandul adalah A → C. Itu baru setengah getaran; satu getaran harus kembali ke titik awal (A → B → C → B → A).',
      'Menganggap bunyi dapat merambat di luar angkasa. Ruang hampa tidak memiliki medium, sehingga bunyi tidak dapat merambat.',
      'Menganggap penderita rabun jauh memakai lensa cembung. Rabun jauh memerlukan lensa cekung (negatif) agar bayangan mundur tepat ke retina.'
    ],
    tutorTip: 'Untuk soal gelombang bergambar, hitung dulu ada berapa gelombang (1 bukit + 1 lembah = 1 gelombang), lalu panjang gelombang = jarak total dibagi jumlah gelombang.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Perhatikan ayunan bandul pada gambar. Bandul dilepas dari A dan berayun melewati B ke C. Gerakan yang menunjukkan satu getaran adalah...',
      options: ['A – B – C', 'A – B – C – B – A', 'A – B', 'B – C – B'],
      answer: 'B',
      hint: 'Satu getaran berakhir di posisi awal dengan arah gerak yang sama.',
      solution: '**Konsep:** Getaran adalah gerak bolak-balik benda secara teratur melalui titik keseimbangan. Satu getaran penuh terjadi bila benda kembali ke posisi semula dengan arah gerak yang sama.\n\n**Analisis:** Bandul dilepas dari titik A, lalu bergerak melewati B menuju C (titik simpangan terjauh di sisi lain), kemudian kembali melewati B dan tiba lagi di A. Urutan lengkap A – B – C – B – A merupakan satu getaran penuh karena bandul telah menempuh lintasan bolak-balik dan kembali ke posisi awal dengan arah yang sama. Gerakan A – B – C baru setengah getaran, A – B seperempat getaran, sedangkan B – C – B merupakan setengah getaran yang berpusat di B.\n\n**Kesimpulan:** Satu getaran bandul ditunjukkan oleh urutan A – B – C – B – A.\n\nJawaban: **B**.',
      visual: { type: 'pendulum', props: { title: 'Ayunan Bandul', labels: ['A', 'B', 'C'] } }
    }),
    soal({
      level: 'Dasar',
      q: 'Contoh gelombang longitudinal adalah...',
      options: ['gelombang pada tali', 'gelombang cahaya', 'gelombang bunyi', 'gelombang permukaan air'],
      answer: 'C',
      hint: 'Gelombang longitudinal terdiri atas rapatan dan renggangan.',
      solution: '**Konsep:** Gelombang longitudinal adalah gelombang yang arah getar partikel mediumnya sejajar dengan arah rambat gelombang, sehingga terbentuk rapatan dan renggangan.\n\n**Analisis:** Gelombang bunyi merambat di udara atau medium lain melalui getaran partikel yang bergantian membentuk daerah rapatan dan renggangan, sejajar dengan arah perambatan bunyi. Oleh karena itu bunyi termasuk gelombang longitudinal. Sebaliknya, gelombang pada tali, gelombang permukaan air, dan gelombang cahaya memiliki arah getar tegak lurus arah rambat sehingga termasuk gelombang transversal (cahaya merupakan gelombang elektromagnetik transversal).\n\n**Kesimpulan:** Contoh gelombang longitudinal adalah gelombang bunyi.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bunyi tidak dapat merambat di ruang hampa karena...',
      options: ['bunyi memerlukan medium untuk merambat', 'ruang hampa terlalu dingin', 'bunyi hanya merambat di air', 'ruang hampa memiliki gravitasi besar'],
      answer: 'A',
      hint: 'Bunyi adalah getaran partikel.',
      solution: '**Konsep:** Bunyi merupakan gelombang mekanik yang merambat melalui getaran partikel-partikel medium, sehingga memerlukan medium perantara.\n\n**Analisis:** Ketika bunyi merambat, partikel medium bergetar dan meneruskan getaran kepada partikel di sebelahnya. Ruang hampa tidak berisi partikel materi, sehingga tidak ada partikel yang dapat bergetar dan meneruskan getaran bunyi. Akibatnya bunyi tidak dapat merambat di ruang hampa, berbeda dengan gelombang elektromagnetik seperti cahaya yang dapat merambat tanpa medium. Alasan suhu dingin, keterbatasan pada air, atau gravitasi tidak menjelaskan ketiadaan medium perantara.\n\n**Kesimpulan:** Bunyi tidak dapat merambat di ruang hampa karena bunyi memerlukan medium untuk merambat.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Cermin yang digunakan sebagai kaca spion kendaraan agar jangkauan pandangan luas adalah...',
      options: ['cermin datar', 'cermin cekung', 'lensa cekung', 'cermin cembung'],
      answer: 'D',
      hint: 'Bayangannya selalu tegak dan diperkecil.',
      solution: '**Konsep:** Cermin cembung memiliki permukaan lengkung yang mengarah ke luar, sehingga bayangan yang dihasilkan selalu maya, tegak, dan diperkecil.\n\n**Analisis:** Karena bayangan diperkecil dan bidang pandangnya lebar, cermin cembung digunakan sebagai kaca spion kendaraan. Dengan bayangan yang kecil, benda-benda di belakang kendaraan dalam jangkauan luas tetap dapat terlihat. Cermin datar menghasilkan bayangan sama besar dan pandangannya sempit; cermin cekung dapat memperbesar bayangan sehingga tidak cocok untuk spion; lensa cekung juga bukan cermin dan tidak digunakan sebagai kaca spion.\n\n**Kesimpulan:** Kaca spion menggunakan cermin cembung agar jangkauan pandangan luas.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bunyi dengan frekuensi di atas 20.000 Hz yang dimanfaatkan kelelawar untuk mendeteksi mangsa disebut...',
      options: ['infrasonik', 'ultrasonik', 'audiosonik', 'resonansi'],
      answer: 'B',
      hint: '"Ultra" berarti melampaui.',
      solution: '**Konsep:** Berdasarkan frekuensinya, bunyi dibagi menjadi infrasonik (kurang dari 20 Hz), audiosonik (20–20.000 Hz), dan ultrasonik (lebih dari 20.000 Hz).\n\n**Analisis:** Bunyi dengan frekuensi di atas 20.000 Hz disebut ultrasonik. Kelelawar memanfaatkan ultrasonik untuk ekolokasi, yaitu memancarkan bunyi dan mendengarkan pantulannya guna mendeteksi mangsa serta arah terbang. Infrasonik berada di bawah batas pendengaran manusia, audiosonik berada dalam rentang pendengaran manusia, sedangkan resonansi adalah peristiwa ikut bergetarnya benda karena getaran benda lain.\n\n**Kesimpulan:** Bunyi berfrekuensi di atas 20.000 Hz yang digunakan kelelawar disebut ultrasonik.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah bandul melakukan 60 getaran dalam waktu 20 sekon. Frekuensi getaran bandul tersebut adalah...',
      options: ['3 Hz', '0,33 Hz', '40 Hz', '1.200 Hz'],
      answer: 'A',
      hint: 'Frekuensi getaran adalah banyaknya getaran yang terjadi setiap satu sekon ($f = n : t$).',
      solution: '**Diketahui:**\n- Jumlah getaran $n = 60$\n- Waktu $t = 20\\text{ s}$\n\n**Ditanya:** Frekuensi getaran $f$.\n\n**Langkah Penyelesaian:**\n1. Frekuensi adalah banyaknya getaran setiap satu sekon, dirumuskan:\n$$f = \\frac{n}{t}$$\n2. Substitusikan nilai yang diketahui:\n$$f = \\frac{60}{20} = 3\\text{ Hz}$$\n3. Jadi setiap satu sekon bandul melakukan 3 getaran.\n\n**Kesimpulan:** Frekuensi getaran bandul adalah $3\\text{ Hz}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah gelombang memiliki frekuensi 50 Hz dan panjang gelombang 4 m. Cepat rambat gelombang tersebut adalah...',
      options: ['12,5 m/s', '54 m/s', '200 m/s', '46 m/s'],
      answer: 'C',
      hint: '$v = \\lambda \\times f$.',
      solution: '**Diketahui:**\n- Frekuensi $f = 50\\text{ Hz}$\n- Panjang gelombang $\\lambda = 4\\text{ m}$\n\n**Ditanya:** Cepat rambat gelombang $v$.\n\n**Langkah Penyelesaian:**\n1. Cepat rambat gelombang adalah hasil kali panjang gelombang dan frekuensi:\n$$v = \\lambda \\times f$$\n2. Substitusikan nilai besaran:\n$$v = 4\\text{ m} \\times 50\\text{ Hz} = 200\\text{ m/s}$$\n3. Hasil ini berarti gelombang menempuh jarak 200 m setiap sekon.\n\n**Kesimpulan:** Cepat rambat gelombang tersebut adalah $200\\text{ m/s}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Periode getaran sebuah pegas adalah 0,25 s. Frekuensi getarannya adalah...',
      options: ['0,25 Hz', '2,5 Hz', '25 Hz', '4 Hz'],
      answer: 'D',
      hint: 'Frekuensi getaran berbanding terbalik dengan periodenya ($f = 1 : T$).',
      solution: '**Diketahui:**\n- Periode $T = 0{,}25\\text{ s}$\n\n**Ditanya:** Frekuensi getaran $f$.\n\n**Langkah Penyelesaian:**\n1. Frekuensi merupakan kebalikan periode:\n$$f = \\frac{1}{T}$$\n2. Substitusikan nilai periode:\n$$f = \\frac{1}{0{,}25\\text{ s}} = 4\\text{ Hz}$$\n3. Jadi dalam satu sekon terjadi 4 getaran.\n\n**Kesimpulan:** Frekuensi getaran pegas adalah $4\\text{ Hz}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Seseorang dapat melihat jelas benda yang dekat, tetapi benda yang jauh tampak kabur. Kelainan mata dan jenis kacamata yang tepat adalah...',
      options: [
        'rabun jauh (miopi), lensa cekung',
        'rabun dekat (hipermetropi), lensa cekung',
        'rabun jauh (miopi), lensa cembung',
        'rabun dekat (hipermetropi), lensa cembung'
      ],
      answer: 'A',
      hint: 'Tidak dapat melihat jauh = rabun jauh.',
      solution: '**Konsep:** Kelainan refraksi mata terjadi bila bayangan benda tidak jatuh tepat di retina. Rabun jauh (miopi) membuat penderita tidak jelas melihat benda jauh, sedangkan rabun dekat (hipermetropi) membuat penderita sulit melihat benda dekat.\n\n**Analisis:** Orang yang dapat melihat jelas benda dekat tetapi kabur melihat benda jauh mengalami rabun jauh (miopi). Pada miopi, bayangan benda jauh jatuh di depan retina karena mata terlalu cembung atau lensa mata terlalu kuat. Kelainan ini ditolong dengan kacamata berlensa cekung (negatif) yang menyebarkan cahaya sebelum masuk ke mata sehingga bayangan bergeser tepat ke retina. Rabun dekat justru ditolong lensa cembung, bukan lensa cekung.\n\n**Kesimpulan:** Kelainan yang dialami adalah rabun jauh (miopi) dan ditolong dengan lensa cekung.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Kaca jendela ikut bergetar ketika ada truk besar lewat di depan rumah. Peristiwa ini disebut...',
      options: ['gema', 'pembiasan', 'resonansi', 'interferensi'],
      answer: 'C',
      hint: 'Benda ikut bergetar karena getaran benda lain.',
      solution: '**Konsep:** Resonansi adalah peristiwa ikut bergetarnya suatu benda karena getaran benda lain yang frekuensinya sama atau mendekati frekuensi alami benda tersebut.\n\n**Analisis:** Ketika truk besar lewat, mesin dan getaran kendaraan menghasilkan getaran dengan frekuensi yang mendekati frekuensi alami kaca jendela. Akibatnya kaca ikut bergetar dan dapat bergetar lebih kuat. Peristiwa ini disebut resonansi. Gema adalah pantulan bunyi, pembiasan adalah pembelokan arah rambat gelombang, dan interferensi adalah perpaduan dua gelombang; ketiganya bukan penyebab kaca ikut bergetar.\n\n**Kesimpulan:** Kaca jendela yang ikut bergetar saat truk lewat merupakan peristiwa resonansi.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Perhatikan gelombang transversal pada gambar. Panjang tali yang membentuk 2 gelombang penuh adalah 60 cm, dan gelombang merambat dengan frekuensi 5 Hz. Cepat rambat gelombang tersebut adalah...',
      options: ['150 cm/s', '300 cm/s', '12 cm/s', '30 cm/s'],
      answer: 'A',
      hint: 'Hitung panjang satu gelombang dulu: λ = 60 cm : 2.',
      solution: '**Diketahui:**\n- Panjang tali untuk 2 gelombang penuh $= 60\\text{ cm}$\n- Jumlah gelombang $n = 2$\n- Frekuensi $f = 5\\text{ Hz}$\n\n**Ditanya:** Cepat rambat gelombang $v$.\n\n**Langkah Penyelesaian:**\n1. Hitung panjang satu gelombang dengan membagi panjang tali dengan jumlah gelombang:\n$$\\lambda = \\frac{60\\text{ cm}}{2} = 30\\text{ cm}$$\n2. Gunakan rumus cepat rambat gelombang:\n$$v = \\lambda \\times f$$\n3. Substitusikan nilai panjang gelombang dan frekuensi:\n$$v = 30\\text{ cm} \\times 5\\text{ Hz} = 150\\text{ cm/s}$$\n4. Hasil tersebut setara dengan $1{,}5\\text{ m/s}$.\n\n**Kesimpulan:** Cepat rambat gelombang transversal tersebut adalah $150\\text{ cm/s}$.\n\nJawaban: **A**.',
      visual: {
        type: 'wave',
        props: { title: 'Gelombang pada Tali', kind: 'transversal', cycles: 2, lengthLabel: '60 cm' }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah kapal memancarkan bunyi ke dasar laut dan menerima pantulannya setelah 2 s. Jika cepat rambat bunyi di air laut 1.400 m/s, kedalaman laut tersebut adalah...',
      options: ['2.800 m', '700 m', '1.400 m', '5.600 m'],
      answer: 'C',
      hint: 'Bunyi menempuh jarak pergi-pulang.',
      solution: '**Diketahui:**\n- Waktu tempuh bolak-balik $t = 2\\text{ s}$\n- Cepat rambat bunyi di air laut $v = 1.400\\text{ m/s}$\n\n**Ditanya:** Kedalaman laut $d$.\n\n**Langkah Penyelesaian:**\n1. Bunyi menempuh jarak pergi dan kembali, sehingga jarak total $s = v \\times t$ adalah dua kali kedalaman laut:\n$$s = v \\times t = 1.400\\text{ m/s} \\times 2\\text{ s} = 2.800\\text{ m}$$\n2. Kedalaman laut adalah setengah dari jarak total:\n$$d = \\frac{s}{2} = \\frac{2.800\\text{ m}}{2} = 1.400\\text{ m}$$\n3. Jadi bunyi menempuh 1.400 m saat turun dan 1.400 m saat pantulannya naik.\n\n**Kesimpulan:** Kedalaman laut tersebut adalah $1.400\\text{ m}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah benda diletakkan 30 cm di depan cermin cekung yang jarak fokusnya 20 cm. Jarak bayangan dari cermin adalah...',
      options: ['10 cm', '12 cm', '50 cm', '60 cm'],
      answer: 'D',
      hint: '$\\dfrac{1}{s\'} = \\dfrac{1}{f} - \\dfrac{1}{s}$.',
      solution: '**Diketahui:**\n- Jarak benda ke cermin $s = 30\\text{ cm}$\n- Jarak fokus cermin cekung $f = 20\\text{ cm}$\n\n**Ditanya:** Jarak bayangan ke cermin $s\'$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus cermin:\n$$\\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s\'}$$\n2. Susun ulang untuk mencari $\\frac{1}{s\'}$:\n$$\\frac{1}{s\'} = \\frac{1}{f} - \\frac{1}{s} = \\frac{1}{20} - \\frac{1}{30}$$\n3. Samakan penyebut menjadi 60:\n$$\\frac{1}{s\'} = \\frac{3}{60} - \\frac{2}{60} = \\frac{1}{60}$$\n4. Balikkan kedua ruas:\n$$s\' = 60\\text{ cm}$$\n5. Nilai $s\'$ positif menunjukkan bayangan nyata dan berada di depan cermin. Benda berada di antara $f$ dan $2f$, sehingga bayangan berada di luar $2f$ dan diperbesar.\n\n**Kesimpulan:** Jarak bayangan dari cermin cekung adalah $60\\text{ cm}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dua garpu tala P dan Q dipukul dengan kekuatan sama. Garpu tala P berfrekuensi 512 Hz dan Q 256 Hz. Pernyataan yang benar adalah...',
      options: [
        'bunyi P lebih keras karena frekuensinya lebih tinggi',
        'nada P lebih tinggi daripada nada Q',
        'nada Q lebih tinggi karena frekuensinya lebih kecil',
        'P dan Q terdengar sama karena dipukul dengan kekuatan sama'
      ],
      answer: 'B',
      hint: 'Frekuensi menentukan tinggi nada, amplitudo menentukan kuat bunyi.',
      solution: '**Konsep:** Tinggi rendahnya nada ditentukan oleh frekuensi getaran: semakin tinggi frekuensi, semakin tinggi nada yang terdengar. Kuat lemahnya bunyi (keras atau lemah) ditentukan oleh amplitudo getaran.\n\n**Analisis:** Garpu tala P berfrekuensi 512 Hz dan Q berfrekuensi 256 Hz. Karena frekuensi P dua kali frekuensi Q, nada yang dihasilkan P lebih tinggi daripada nada Q. Keduanya dipukul dengan kekuatan yang sama sehingga amplitudo getarannya kira-kira sama; ini membuat kuat bunyinya serupa, bukan nadanya sama. Frekuensi yang lebih tinggi tidak dengan sendirinya membuat bunyi lebih keras, dan tinggi nada tidak ditentukan oleh kuat pukulan.\n\n**Kesimpulan:** Pernyataan yang benar adalah nada P lebih tinggi daripada nada Q karena frekuensinya lebih besar.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seorang anak berteriak di depan tebing dan mendengar gemanya 1,5 s kemudian. Jika cepat rambat bunyi di udara 340 m/s, jarak anak ke tebing adalah...',
      options: ['510 m', '226 m', '1.020 m', '255 m'],
      answer: 'D',
      hint: 'Waktu 1,5 s adalah waktu pergi dan kembali.',
      solution: '**Diketahui:**\n- Waktu dari anak berteriak sampai mendengar gema $t = 1{,}5\\text{ s}$\n- Cepat rambat bunyi di udara $v = 340\\text{ m/s}$\n\n**Ditanya:** Jarak anak ke tebing $d$.\n\n**Langkah Penyelesaian:**\n1. Gema terjadi karena bunyi menempuh jarak pergi (anak ke tebing) dan kembali (tebing ke anak), sehingga:\n$$s = v \\times t$$\n2. Hitung jarak total yang ditempuh bunyi:\n$$s = 340\\text{ m/s} \\times 1{,}5\\text{ s} = 510\\text{ m}$$\n3. Jarak anak ke tebing adalah setengah jarak total:\n$$d = \\frac{510\\text{ m}}{2} = 255\\text{ m}$$\n\n**Kesimpulan:** Jarak anak ke tebing adalah $255\\text{ m}$.\n\nJawaban: **D**.'
    })
  ]
});
