import { bab, soal } from '../author.js';

export default bab({
  grade: 8,
  number: 3,
  slug: 'usaha-energi-pesawat-sederhana',
  title: 'Usaha, Energi, dan Pesawat Sederhana',
  element: 'Energi dan perubahannya: hubungan usaha dan energi',
  summary: {
    overview: 'Ketika kita mendorong lemari sampai berpindah, kita melakukan usaha dan memakai energi. Bab ini membahas usaha, bentuk-bentuk energi beserta perubahannya, daya, serta pesawat sederhana seperti tuas, bidang miring, dan katrol yang memudahkan pekerjaan manusia.',
    coreConcepts: [
      'Usaha: Usaha dilakukan jika gaya menyebabkan benda berpindah searah gaya: $W = F \\times s$, satuannya joule (J). Jika benda tidak berpindah (mendorong tembok) atau gaya tegak lurus perpindahan (membawa tas sambil berjalan mendatar), usaha yang dilakukan gaya itu bernilai nol.',
      'Energi dan Bentuknya: Energi adalah kemampuan melakukan usaha. Energi kinetik dimiliki benda bergerak: $E_k = \\tfrac{1}{2} m v^2$. Energi potensial gravitasi dimiliki benda pada ketinggian: $E_p = m g h$. Energi mekanik $E_m = E_p + E_k$. Bentuk lain: energi kimia (makanan, baterai), listrik, kalor, cahaya, bunyi, dan nuklir.',
      'Hukum Kekekalan Energi: Energi tidak dapat diciptakan atau dimusnahkan, hanya berubah bentuk. Contoh: buah jatuh (energi potensial → kinetik), lampu (listrik → cahaya + kalor), fotosintesis (cahaya → kimia). Tanpa gesekan, energi mekanik benda selalu tetap.',
      'Daya: Daya adalah usaha yang dilakukan setiap satuan waktu: $P = \\dfrac{W}{t}$, satuannya watt (W). Lampu 60 watt memakai energi listrik 60 joule setiap sekon.',
      'Tuas (Pengungkit): Pada tuas berlaku $w \\times L_b = F \\times L_k$ (beban × lengan beban = kuasa × lengan kuasa). Keuntungan mekanis $KM = \\dfrac{w}{F} = \\dfrac{L_k}{L_b}$. Tuas jenis I: titik tumpu di tengah (gunting, jungkat-jungkit, linggis). Jenis II: beban di tengah (gerobak dorong, pembuka botol). Jenis III: kuasa di tengah (sekop, pinset, lengan bawah manusia).',
      'Bidang Miring, Katrol, dan Roda Berporos: Bidang miring: $KM = \\dfrac{s}{h}$ (panjang lintasan dibagi tinggi), contoh tangga, jalan berkelok di gunung, sekrup. Katrol tetap mengubah arah gaya, KM = 1; katrol bebas KM = 2; katrol majemuk KM = jumlah tali penahan beban. Roda berporos (setir, gerinda) memudahkan memutar benda. Pesawat sederhana tidak mengurangi usaha; ia mengurangi gaya dengan menambah jarak.'
    ],
    keyFormulas: [
      { label: 'Usaha', formula: 'W = F \\times s' },
      { label: 'Energi kinetik & potensial', formula: 'E_k = \\tfrac{1}{2}mv^2 \\qquad E_p = mgh' },
      { label: 'Daya', formula: 'P = \\dfrac{W}{t}' },
      { label: 'Tuas', formula: 'w \\times L_b = F \\times L_k \\qquad KM = \\dfrac{w}{F} = \\dfrac{L_k}{L_b}' },
      { label: 'Bidang miring', formula: 'KM = \\dfrac{w}{F} = \\dfrac{s}{h}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung usaha dan daya',
        problem: 'Andi mendorong meja dengan gaya 50 N sehingga meja berpindah 4 m dalam 10 sekon. Hitung usaha dan dayanya.',
        solution: '$W = F \\times s = 50 \\times 4 = 200\\ \\text{J}$.\n$P = W : t = 200 : 10 = 20\\ \\text{W}$.'
      },
      {
        title: 'Tuas jenis pertama',
        problem: 'Batu seberat 600 N diungkit dengan linggis. Lengan beban 0,5 m dan lengan kuasa 1,5 m. Berapa gaya kuasa minimal dan keuntungan mekanisnya?',
        solution: '$F = \\dfrac{w \\times L_b}{L_k} = \\dfrac{600 \\times 0{,}5}{1{,}5} = 200\\ \\text{N}$.\n$KM = 600 : 200 = 3$ (sama dengan $L_k : L_b = 1{,}5 : 0{,}5$).'
      },
      {
        title: 'Energi potensial',
        problem: 'Sebuah kelapa bermassa 2 kg berada 10 m di atas tanah ($g = 10$ m/s²). Berapa energi potensialnya?',
        solution: '$E_p = m g h = 2 \\times 10 \\times 10 = 200\\ \\text{J}$. Saat jatuh, energi ini berubah menjadi energi kinetik.'
      }
    ],
    misconceptions: [
      'Menganggap mendorong tembok sampai lelah berarti melakukan usaha. Dalam IPA, usaha nol karena tembok tidak berpindah (energi tubuh berubah menjadi kalor di otot).',
      'Menganggap pesawat sederhana mengurangi usaha. Pesawat sederhana memperkecil gaya yang diperlukan, tetapi jarak tempuhnya bertambah sehingga usahanya tetap.',
      'Menganggap katrol tetap memperingan beban. Katrol tetap hanya mengubah arah gaya (KM = 1).'
    ],
    tutorTip: 'Untuk menentukan jenis tuas, lihat apa yang berada di TENGAH: titik tumpu (jenis I), beban (jenis II), atau kuasa (jenis III). Singkatan "T-B-K" = 1-2-3.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Satuan usaha dalam Sistem Internasional adalah...',
      options: ['newton', 'watt', 'joule', 'pascal'],
      answer: 'C',
      hint: 'Satuan usaha sama dengan satuan energi.',
      solution: '**Konsep:** Usaha dalam fisika adalah hasil kali gaya dengan perpindahan yang searah dengan gaya tersebut.\n\n**Analisis:** Secara matematis usaha dirumuskan $W = F \\times s$, dengan gaya $F$ bersatuan newton (N) dan perpindahan $s$ bersatuan meter (m). Satuan usaha adalah newton meter (N·m) yang disebut joule (J). Watt adalah satuan daya, pascal satuan tekanan, sedangkan newton adalah satuan gaya.\n\n**Kesimpulan:** Satuan usaha dalam Sistem Internasional adalah joule.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Kegiatan berikut yang menurut IPA tidak menghasilkan usaha adalah...',
      options: ['menarik gerobak hingga berpindah', 'mendorong tembok yang tidak bergeser', 'mengangkat buku dari lantai ke meja', 'menendang bola hingga melambung'],
      answer: 'B',
      hint: 'Usaha memerlukan perpindahan benda.',
      solution: '**Konsep:** Usaha terjadi jika gaya bekerja pada benda dan benda tersebut mengalami perpindahan.\n\n**Analisis:** Usaha dihitung dengan $W = F \\times s$. Mendorong tembok yang tidak bergeser berarti perpindahan $s = 0$, sehingga $W = F \\times 0 = 0$ J. Meskipun orang merasa lelah, menurut fisika tidak ada usaha yang dilakukan pada tembok. Menarik gerobak hingga berpindah, mengangkat buku dari lantai ke meja, dan menendang bola hingga melambung semuanya menimbulkan perpindahan sehingga menghasilkan usaha.\n\n**Kesimpulan:** Kegiatan yang menurut IPA tidak menghasilkan usaha adalah mendorong tembok yang tidak bergeser.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Gunting, jungkat-jungkit, dan linggis termasuk tuas jenis pertama karena...',
      options: ['beban berada di antara titik tumpu dan kuasa', 'kuasa berada di antara titik tumpu dan beban', 'tidak memiliki titik tumpu', 'titik tumpu berada di antara beban dan kuasa'],
      answer: 'D',
      hint: 'Lihat apa yang berada di tengah.',
      solution: '**Konsep:** Tuas (pengungkit) dibedakan menjadi tiga jenis berdasarkan letak titik tumpu, beban, dan kuasa.\n\n**Analisis:** Tuas jenis pertama memiliki titik tumpu di antara beban dan kuasa. Gunting, jungkat-jungkit, dan linggis memiliki susunan demikian: titik tumpu berada di tengah, beban pada satu sisi, dan kuasa pada sisi lainnya. Tuas jenis kedua memiliki beban di antara titik tumpu dan kuasa, sedangkan tuas jenis ketiga memiliki kuasa di antara titik tumpu dan beban.\n\n**Kesimpulan:** Gunting, jungkat-jungkit, dan linggis termasuk tuas jenis pertama karena titik tumpu berada di antara beban dan kuasa.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Saat buah mangga jatuh dari pohon, perubahan energi yang terjadi adalah...',
      options: ['energi potensial menjadi energi kinetik', 'energi kinetik menjadi energi potensial', 'energi kimia menjadi energi listrik', 'energi listrik menjadi energi gerak'],
      answer: 'A',
      hint: 'Ketinggian berkurang, kecepatan bertambah.',
      solution: '**Konsep:** Energi potensial adalah energi yang dimiliki benda karena ketinggiannya, sedangkan energi kinetik adalah energi yang dimiliki benda karena geraknya.\n\n**Analisis:** Saat mangga masih di pohon, mangga memiliki energi potensial gravitasi yang besar karena kedudukannya tinggi. Ketika jatuh, ketinggiannya berkurang sehingga energi potensialnya menurun, sedangkan kecepatannya bertambah sehingga energi kinetiknya meningkat. Dengan demikian, selama jatuh terjadi perubahan energi potensial menjadi energi kinetik.\n\n**Kesimpulan:** Perubahan energi yang terjadi saat mangga jatuh dari pohon adalah energi potensial menjadi energi kinetik.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Katrol tunggal tetap yang dipasang di tiang bendera berfungsi untuk...',
      options: ['memperkecil gaya menjadi setengahnya', 'mengubah arah gaya sehingga lebih mudah menarik', 'memperbesar berat bendera', 'menghilangkan gesekan'],
      answer: 'B',
      hint: 'Keuntungan mekanis katrol tetap adalah 1.',
      solution: '**Konsep:** Katrol tetap adalah katrol yang posisinya tidak berpindah saat digunakan. Keuntungan mekanis katrol tetap sama dengan 1.\n\n**Analisis:** Karena keuntungan mekanisnya $KM = 1$, besar gaya yang diperlukan untuk menarik bendera sama dengan berat bendera, sehingga tidak ada pengurangan gaya. Fungsi katrol tetap di tiang bendera adalah mengubah arah gaya: tali ditarik ke bawah sehingga bendera bergerak ke atas. Katrol yang memperkecil gaya menjadi setengahnya adalah katrol bergerak, sedangkan katrol tidak dapat menghilangkan gesekan.\n\n**Kesimpulan:** Katrol tunggal tetap pada tiang bendera berfungsi mengubah arah gaya sehingga bendera lebih mudah dinaikkan.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah lemari didorong dengan gaya 120 N sehingga berpindah sejauh 3 m. Usaha yang dilakukan adalah...',
      options: ['40 J', '123 J', '360 J', '117 J'],
      answer: 'C',
      hint: '$W = F \\times s$.',
      solution: '**Diketahui:**\n- Gaya dorong $F = 120\\ \\text{N}$\n- Perpindahan $s = 3\\ \\text{m}$\n\n**Ditanya:** Usaha $W$ yang dilakukan.\n\n**Langkah Penyelesaian:**\n1. Usaha adalah hasil kali gaya dengan perpindahan yang searah dengan gaya:\n$$W = F \\times s$$\n2. Substitusi besaran yang diketahui ke dalam rumus:\n$$W = 120\\ \\text{N} \\times 3\\ \\text{m} = 360\\ \\text{J}$$\n\n**Kesimpulan:** Usaha yang dilakukan untuk mendorong lemari adalah 360 J.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah benda bermassa 4 kg bergerak dengan kecepatan 5 m/s. Energi kinetik benda tersebut adalah...',
      options: ['10 J', '20 J', '100 J', '50 J'],
      answer: 'D',
      hint: '$E_k = \\tfrac{1}{2} m v^2$.',
      solution: '**Diketahui:**\n- Massa benda $m = 4\\ \\text{kg}$\n- Kecepatan benda $v = 5\\ \\text{m/s}$\n\n**Ditanya:** Energi kinetik benda $E_k$.\n\n**Langkah Penyelesaian:**\n1. Energi kinetik dirumuskan sebagai setengah kali massa dikali kuadrat kecepatan:\n$$E_k = \\frac{1}{2} m v^2$$\n2. Substitusi nilai massa dan kecepatan:\n$$E_k = \\frac{1}{2} \\times 4 \\times 5^2 = 2 \\times 25 = 50\\ \\text{J}$$\n\n**Kesimpulan:** Energi kinetik benda tersebut adalah 50 J.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Seorang anak menaiki tangga dan melakukan usaha 1.500 J dalam waktu 30 s. Daya anak tersebut adalah...',
      options: ['50 W', '45.000 W', '1.530 W', '20 W'],
      answer: 'A',
      hint: 'Daya merupakan laju usaha yang dilakukan setiap satu sekon ($P = W : t$).',
      solution: '**Diketahui:**\n- Usaha $W = 1.500\\ \\text{J}$\n- Waktu $t = 30\\ \\text{s}$\n\n**Ditanya:** Daya anak $P$.\n\n**Langkah Penyelesaian:**\n1. Daya adalah usaha yang dilakukan setiap satuan waktu:\n$$P = \\frac{W}{t}$$\n2. Substitusi nilai usaha dan waktu:\n$$P = \\frac{1.500\\ \\text{J}}{30\\ \\text{s}} = 50\\ \\text{W}$$\n\n**Kesimpulan:** Daya anak tersebut adalah 50 W.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Lengan bawah manusia saat mengangkat beban di telapak tangan bekerja seperti tuas jenis ketiga. Hal ini karena...',
      options: [
        'titik tumpu berada di telapak tangan',
        'kuasa (otot bisep) berada di antara titik tumpu (siku) dan beban',
        'beban berada di antara siku dan otot bisep',
        'lengan bawah tidak memiliki titik tumpu'
      ],
      answer: 'B',
      hint: 'Otot bisep menempel di dekat siku.',
      solution: '**Konsep:** Tuas jenis ketiga memiliki titik kuasa di antara titik tumpu dan beban.\n\n**Analisis:** Pada lengan bawah saat mengangkat beban di telapak tangan, siku berperan sebagai titik tumpu, beban berada di telapak tangan, dan otot bisep yang menempel di dekat siku berperan sebagai kuasa. Karena kuasa (otot bisep) berada di antara titik tumpu (siku) dan beban, lengan bawah bekerja sebagai tuas jenis ketiga. Tuas jenis ini memperbesar perpindahan beban, tetapi memerlukan gaya kuasa yang lebih besar.\n\n**Kesimpulan:** Lengan bawah bekerja seperti tuas jenis ketiga karena kuasa (otot bisep) berada di antara titik tumpu (siku) dan beban.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Jalan menuju puncak gunung dibuat berkelok-kelok. Prinsip pesawat sederhana yang diterapkan dan tujuannya adalah...',
      options: [
        'katrol, agar kendaraan lebih ringan',
        'tuas, agar jarak tempuh lebih pendek',
        'bidang miring, agar gaya yang diperlukan kendaraan lebih kecil',
        'roda berporos, agar kendaraan lebih cepat'
      ],
      answer: 'C',
      hint: 'Lintasan yang lebih panjang untuk ketinggian yang sama.',
      solution: '**Konsep:** Bidang miring adalah pesawat sederhana yang mempermudah memindahkan benda ke tempat yang lebih tinggi dengan memperpanjang lintasan.\n\n**Analisis:** Jalan menuju puncak gunung dibuat berkelok-kelok agar lintasannya lebih panjang untuk ketinggian yang sama. Pada bidang miring, keuntungan mekanis $KM = s/h$; semakin panjang lintasan $s$ dibandingkan ketinggian $h$, semakin besar keuntungan mekanisnya dan semakin kecil gaya yang diperlukan kendaraan untuk naik. Dengan demikian, kendaraan tidak perlu mengeluarkan gaya yang terlalu besar meskipun menempuh jarak yang lebih jauh.\n\n**Kesimpulan:** Jalan berkelok menerapkan prinsip bidang miring agar gaya yang diperlukan kendaraan lebih kecil.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Perhatikan tuas pada gambar. Beban 600 N, lengan beban 0,5 m, dan lengan kuasa 1,5 m. Gaya kuasa minimal yang diperlukan untuk mengangkat beban adalah...',
      options: ['200 N', '300 N', '1.800 N', '900 N'],
      answer: 'A',
      hint: '$w \\times L_b = F \\times L_k$.',
      solution: '**Diketahui:**\n- Beban $w = 600\\ \\text{N}$\n- Lengan beban $L_b = 0{,}5\\ \\text{m}$\n- Lengan kuasa $L_k = 1{,}5\\ \\text{m}$\n\n**Ditanya:** Gaya kuasa minimal $F$.\n\n**Langkah Penyelesaian:**\n1. Pada tuas yang seimbang berlaku hubungan:\n$$w \\times L_b = F \\times L_k$$\n2. Ubah rumus untuk mencari gaya kuasa:\n$$F = \\frac{w \\times L_b}{L_k}$$\n3. Substitusi nilai yang diketahui:\n$$F = \\frac{600 \\times 0{,}5}{1{,}5} = \\frac{300}{1{,}5} = 200\\ \\text{N}$$\n\n**Kesimpulan:** Gaya kuasa minimal yang diperlukan untuk mengangkat beban adalah 200 N.\n\nJawaban: **A**.',
      visual: {
        type: 'lever',
        props: {
          title: 'Tuas Jenis Pertama',
          loadLabel: 'w = 600 N',
          effortLabel: 'F = ?',
          loadArmLabel: '0,5 m',
          effortArmLabel: '1,5 m',
          ratio: 3
        }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah drum seberat 1.200 N dinaikkan ke atas truk setinggi 1 m menggunakan papan miring sepanjang 4 m. Jika gesekan diabaikan, gaya dorong minimal yang diperlukan adalah...',
      options: ['4.800 N', '300 N', '1.200 N', '400 N'],
      answer: 'B',
      hint: '$w \\times h = F \\times s$.',
      solution: '**Diketahui:**\n- Berat drum $w = 1.200\\ \\text{N}$\n- Ketinggian $h = 1\\ \\text{m}$\n- Panjang papan miring $s = 4\\ \\text{m}$\n- Gesekan diabaikan\n\n**Ditanya:** Gaya dorong minimal $F$.\n\n**Langkah Penyelesaian:**\n1. Dengan prinsip bidang miring, usaha gaya dorong sepanjang papan sama dengan usaha mengangkat beban:\n$$w \\times h = F \\times s$$\n2. Ubah rumus untuk mencari gaya dorong:\n$$F = \\frac{w \\times h}{s}$$\n3. Substitusi nilai yang diketahui:\n$$F = \\frac{1.200 \\times 1}{4} = 300\\ \\text{N}$$\nKeuntungan mekanis bidang miring tersebut adalah $KM = s/h = 4/1 = 4$.\n\n**Kesimpulan:** Gaya dorong minimal yang diperlukan untuk menaikkan drum adalah 300 N.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah bola bermassa 0,5 kg dijatuhkan dari ketinggian 20 m ($g = 10$ m/s²). Jika gesekan udara diabaikan, energi kinetik bola saat berada pada ketinggian 5 m adalah...',
      options: ['25 J', '100 J', '75 J', '50 J'],
      answer: 'C',
      hint: 'Energi mekanik tetap: $E_k$ di bawah = $E_p$ yang hilang.',
      solution: '**Diketahui:**\n- Massa bola $m = 0{,}5\\ \\text{kg}$\n- Ketinggian awal $h_1 = 20\\ \\text{m}$\n- Ketinggian akhir $h_2 = 5\\ \\text{m}$\n- Percepatan gravitasi $g = 10\\ \\text{m/s}^2$\n- Kecepatan awal nol dan gesekan udara diabaikan\n\n**Ditanya:** Energi kinetik bola saat berada pada ketinggian 5 m.\n\n**Langkah Penyelesaian:**\n1. Menurut hukum kekekalan energi mekanik, berkurangnya energi potensial berubah menjadi energi kinetik:\n$$E_k = \\Delta E_p = m g (h_1 - h_2)$$\n2. Substitusi nilai yang diketahui:\n$$E_k = 0{,}5 \\times 10 \\times (20 - 5) = 5 \\times 15 = 75\\ \\text{J}$$\n\n**Kesimpulan:** Energi kinetik bola saat berada pada ketinggian 5 m adalah 75 J.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Beban 800 N diangkat dengan sistem katrol majemuk yang memiliki 4 tali penahan beban. Gaya tarik minimal yang diperlukan adalah...',
      options: ['3.200 N', '400 N', '800 N', '200 N'],
      answer: 'D',
      hint: 'KM katrol majemuk = jumlah tali penahan beban.',
      solution: '**Diketahui:**\n- Beban $w = 800\\ \\text{N}$\n- Jumlah tali penahan beban $n = 4$\n\n**Ditanya:** Gaya tarik minimal $F$.\n\n**Langkah Penyelesaian:**\n1. Pada katrol majemuk, keuntungan mekanis sama dengan jumlah tali yang menahan beban:\n$$KM = n = 4$$\n2. Gaya tarik minimal dihitung dengan membagi beban dengan keuntungan mekanis:\n$$F = \\frac{w}{KM}$$\n3. Substitusi nilai yang diketahui:\n$$F = \\frac{800}{4} = 200\\ \\text{N}$$\n\n**Kesimpulan:** Gaya tarik minimal yang diperlukan untuk mengangkat beban adalah 200 N.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dua mesin pompa air, P dan Q, masing-masing mengangkat air dengan usaha 6.000 J. Mesin P menyelesaikannya dalam 20 s, mesin Q dalam 30 s. Pernyataan yang benar adalah...',
      options: [
        'daya P 300 W, lebih besar daripada daya Q yang 200 W',
        'daya P dan Q sama karena usahanya sama',
        'daya Q lebih besar karena waktunya lebih lama',
        'daya P 120.000 W dan daya Q 180.000 W'
      ],
      answer: 'A',
      hint: 'Daya = usaha dibagi waktu.',
      solution: '**Diketahui:**\n- Usaha kedua mesin sama, $W = 6.000\\ \\text{J}$\n- Waktu mesin P $t_P = 20\\ \\text{s}$\n- Waktu mesin Q $t_Q = 30\\ \\text{s}$\n\n**Ditanya:** Daya masing-masing mesin dan perbandingannya.\n\n**Langkah Penyelesaian:**\n1. Daya adalah usaha dibagi waktu:\n$$P = \\frac{W}{t}$$\n2. Hitung daya mesin P:\n$$P_P = \\frac{6.000}{20} = 300\\ \\text{W}$$\n3. Hitung daya mesin Q:\n$$P_Q = \\frac{6.000}{30} = 200\\ \\text{W}$$\n4. Bandingkan keduanya: $300\\ \\text{W} > 200\\ \\text{W}$, sehingga daya P lebih besar daripada daya Q karena untuk usaha yang sama mesin P bekerja lebih cepat.\n\n**Kesimpulan:** Daya mesin P 300 W, lebih besar daripada daya mesin Q yang 200 W.\n\nJawaban: **A**.'
    })
  ]
});
