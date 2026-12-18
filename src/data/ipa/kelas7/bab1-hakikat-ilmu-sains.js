import { bab, soal } from '../author.js';

export default bab({
  grade: 7,
  number: 1,
  slug: 'hakikat-ilmu-sains',
  title: 'Hakikat Ilmu Sains dan Metode Ilmiah',
  element: 'Keterampilan proses; pengukuran aspek fisis',
  summary: {
    overview: 'IPA (sains) adalah cara mempelajari alam dengan mengamati, bertanya, menyelidiki, lalu menarik kesimpulan berdasarkan bukti. Di bab ini kamu belajar cara bekerja aman di laboratorium, langkah-langkah metode ilmiah dan merancang percobaan, besaran dan satuan, cara mengukur dengan alat yang tepat, serta melaporkan hasil percobaan.',
    coreConcepts: [
      'Hakikat IPA dan Sikap Ilmiah: IPA mempelajari benda hidup dan benda tak hidup beserta peristiwa alam. Sikap ilmiah meliputi rasa ingin tahu, jujur dalam mencatat data (tidak mengubah data agar sesuai harapan), teliti, objektif, terbuka terhadap pendapat lain, dan tidak mudah menyerah.',
      'Laboratorium dan Keselamatan Kerja: Gunakan jas laboratorium, kacamata pelindung, dan sarung tangan saat bekerja dengan bahan kimia. Kenali simbol bahaya: mudah terbakar (api), korosif (merusak kulit dan logam), beracun (tengkorak), mudah meledak, iritan, dan berbahaya bagi lingkungan. Jangan mencicipi bahan, dan cium bau dengan mengibaskan uap ke arah hidung.',
      'Langkah Metode Ilmiah: (1) mengamati dan merumuskan masalah dalam bentuk pertanyaan, (2) menyusun hipotesis, yaitu dugaan sementara yang dapat diuji, (3) merancang dan melakukan percobaan, (4) mengumpulkan dan menganalisis data, (5) menarik kesimpulan, (6) mengomunikasikan hasil. Jika data tidak mendukung hipotesis, hipotesis diperbaiki lalu diuji lagi.',
      'Variabel Percobaan: Variabel bebas adalah faktor yang sengaja diubah-ubah oleh peneliti. Variabel terikat adalah hasil yang diukur dan dipengaruhi variabel bebas. Variabel kontrol adalah faktor yang dibuat sama pada semua perlakuan agar percobaan adil.',
      'Besaran Pokok dan Besaran Turunan: Besaran adalah sesuatu yang dapat diukur dan dinyatakan dengan angka serta satuan. Ada 7 besaran pokok SI: panjang (meter, m), massa (kilogram, kg), waktu (sekon, s), suhu (kelvin, K), kuat arus listrik (ampere, A), intensitas cahaya (kandela, cd), dan jumlah zat (mol). Besaran turunan diturunkan dari besaran pokok, misalnya luas (m²), volume (m³), kecepatan (m/s), dan massa jenis (kg/m³).',
      'Pengukuran dan Alat Ukur: Mistar memiliki ketelitian 1 mm, jangka sorong 0,1 mm (0,01 cm), dan mikrometer sekrup 0,01 mm. Massa diukur dengan neraca, waktu dengan stopwatch, dan suhu dengan termometer. Hasil jangka sorong = skala utama + (garis nonius yang berimpit × 0,01 cm). Hasil mikrometer = skala utama + (skala putar × 0,01 mm).',
      'Pelaporan Hasil Percobaan: Hasil percobaan dilaporkan secara tertulis (judul, tujuan, alat dan bahan, langkah kerja, data dalam tabel atau grafik, pembahasan, dan kesimpulan) atau secara lisan dan poster. Data ditulis apa adanya. Grafik garis cocok untuk data yang berubah terus-menerus (misalnya suhu terhadap waktu), sedangkan diagram batang cocok untuk membandingkan beberapa kelompok.'
    ],
    keyFormulas: [
      { label: 'Kecepatan (besaran turunan)', formula: 'v = \\dfrac{s}{t} \\quad \\left[\\dfrac{\\text{m}}{\\text{s}}\\right]' },
      { label: 'Konversi kecepatan', formula: '1\\ \\dfrac{\\text{km}}{\\text{jam}} = \\dfrac{1000\\ \\text{m}}{3600\\ \\text{s}} = \\dfrac{5}{18}\\ \\dfrac{\\text{m}}{\\text{s}}' },
      { label: 'Jangka sorong', formula: '\\text{hasil} = \\text{skala utama} + n \\times 0{,}01\\ \\text{cm}' },
      { label: 'Mikrometer sekrup', formula: '\\text{hasil} = \\text{skala utama} + n \\times 0{,}01\\ \\text{mm}' }
    ],
    workedExamples: [
      {
        title: 'Menentukan variabel percobaan',
        problem: 'Rina menanam kacang hijau di tiga pot. Pot A disiram 10 mL air per hari, pot B 20 mL, dan pot C 30 mL. Jenis tanah, jumlah biji, dan tempat pot dibuat sama. Setelah 7 hari ia mengukur tinggi kecambah. Tentukan variabel bebas, terikat, dan kontrolnya.',
        solution: 'Variabel bebas = banyak air yang disiramkan (sengaja dibuat berbeda: 10, 20, 30 mL).\nVariabel terikat = tinggi kecambah (yang diukur sebagai hasil).\nVariabel kontrol = jenis tanah, jumlah biji, tempat pot, dan lama pengamatan (dibuat sama).'
      },
      {
        title: 'Membaca jangka sorong',
        problem: 'Skala utama jangka sorong menunjukkan 3,4 cm dan garis nonius ke-7 berimpit dengan garis skala utama. Berapa hasil pengukurannya?',
        solution: 'Hasil = skala utama + n × 0,01 cm = 3,4 cm + 7 × 0,01 cm = 3,4 cm + 0,07 cm = **3,47 cm**.'
      },
      {
        title: 'Mengubah satuan kecepatan',
        problem: 'Sebuah bus melaju 54 km/jam. Nyatakan kecepatan itu dalam m/s.',
        solution: '54 km/jam = 54 × 1.000 m : 3.600 s = 54.000 m : 3.600 s = **15 m/s**.\nCara cepat: kalikan dengan 5/18, yaitu 54 × 5/18 = 15 m/s.'
      }
    ],
    misconceptions: [
      'Menganggap hipotesis pasti benar. Hipotesis hanyalah dugaan sementara; percobaanlah yang menentukan apakah hipotesis diterima atau ditolak.',
      'Tertukar variabel bebas dan terikat. Ingat: variabel bebas = yang kamu ubah, variabel terikat = yang kamu ukur.',
      'Menganggap berat dan massa sama. Massa (kg) adalah banyaknya zat dan diukur dengan neraca; berat adalah gaya gravitasi (newton) dan diukur dengan neraca pegas.',
      'Menyebut suhu besaran turunan karena sering ditulis °C. Suhu termasuk besaran pokok dengan satuan SI kelvin.'
    ],
    tutorTip: 'Hafalkan 7 besaran pokok dengan singkatan "PaMa WaSu KuInJu": Panjang, Massa, Waktu, Suhu, Kuat arus, Intensitas cahaya, Jumlah zat. Selain tujuh itu, semuanya besaran turunan.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Urutan langkah metode ilmiah yang benar adalah...',
      options: [
        'merumuskan masalah → menyusun hipotesis → melakukan percobaan → menarik kesimpulan',
        'menyusun hipotesis → merumuskan masalah → menarik kesimpulan → melakukan percobaan',
        'melakukan percobaan → merumuskan masalah → menyusun hipotesis → menarik kesimpulan',
        'menarik kesimpulan → melakukan percobaan → menyusun hipotesis → merumuskan masalah'
      ],
      answer: 'A',
      hint: 'Pikirkan urutan logis dari merumuskan masalah atau pertanyaan penelitian, membuat dugaan awal, hingga mengujinya dengan percobaan sebelum menyimpulkan.',
      solution: '**Konsep:** Metode ilmiah adalah langkah sistematis yang digunakan ilmuwan untuk menjawab pertanyaan tentang alam melalui pengujian bukti.\n\n**Analisis:** Urutan yang logis dimulai dari merumuskan masalah atau pertanyaan penelitian. Setelah itu disusun hipotesis, yaitu dugaan sementara yang dapat diuji. Hipotesis kemudian diuji melalui percobaan atau pengamatan dengan mengumpulkan data, lalu data dianalisis untuk menarik kesimpulan. Pilihan lain menempatkan percobaan atau kesimpulan sebelum masalah dirumuskan, sehingga tidak sesuai dengan alur berpikir ilmiah.\n\n**Kesimpulan:** Urutan yang benar adalah merumuskan masalah, menyusun hipotesis, melakukan percobaan, lalu menarik kesimpulan.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Asam sulfat pekat dapat merusak kulit dan melubangi logam. Simbol bahaya yang harus tertera pada botol bahan ini adalah...',
      options: ['mudah terbakar', 'beracun', 'korosif', 'mudah meledak'],
      answer: 'C',
      hint: 'Cari simbol untuk bahan yang "memakan" kulit dan logam.',
      solution: '**Konsep:** Simbol bahaya pada label bahan kimia menunjukkan jenis risiko yang perlu diwaspadai saat menangani bahan tersebut.\n\n**Analisis:** Asam sulfat pekat dapat merusak kulit, jaringan tubuh, dan melubangi logam. Sifat yang mampu merusak bahan lain melalui reaksi kimia seperti ini disebut korosif. Simbol korosif digambarkan sebagai tetesan cairan yang merusak permukaan dan tangan. Simbol mudah terbakar, beracun, dan mudah meledak berkaitan dengan risiko yang berbeda, bukan kerusakan jaringan dan logam akibat sifat pengikisan.\n\n**Kesimpulan:** Asam sulfat pekat harus diberi simbol korosif.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Kelompok besaran berikut yang semuanya termasuk besaran pokok adalah...',
      options: ['panjang, luas, volume', 'massa, berat, gaya', 'kecepatan, waktu, suhu', 'panjang, massa, suhu'],
      answer: 'D',
      hint: 'Ingat 7 besaran pokok SI. Luas, berat, gaya, dan kecepatan diturunkan dari besaran lain.',
      solution: '**Konsep:** Besaran pokok adalah besaran yang tidak diturunkan dari besaran lain dan menjadi dasar bagi besaran turunan. Dalam Sistem Internasional terdapat tujuh besaran pokok, antara lain panjang (meter), massa (kilogram), waktu (sekon), suhu (kelvin), dan kuat arus listrik (ampere).\n\n**Analisis:** Pasangan panjang, massa, dan suhu semuanya merupakan besaran pokok. Sebaliknya, luas dan volume diturunkan dari panjang; berat dan gaya diturunkan dari massa, panjang, dan waktu; sedangkan kecepatan diturunkan dari panjang dan waktu. Dengan demikian kelompok lain masih memuat besaran turunan.\n\n**Kesimpulan:** Kelompok yang seluruhnya besaran pokok adalah panjang, massa, dan suhu.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Satuan Sistem Internasional (SI) untuk kuat arus listrik adalah...',
      options: ['ampere', 'volt', 'ohm', 'watt'],
      answer: 'A',
      hint: 'Kuat arus listrik adalah salah satu besaran pokok.',
      solution: '**Konsep:** Sistem Internasional (SI) menetapkan satuan baku untuk setiap besaran pokok dan besaran turunan. Kuat arus listrik termasuk besaran pokok.\n\n**Analisis:** Satuan SI untuk kuat arus listrik adalah ampere (A). Satuan volt adalah satuan tegangan listrik, ohm adalah satuan hambatan listrik, dan watt adalah satuan daya. Ketiganya merupakan satuan besaran turunan yang berkaitan dengan listrik, bukan satuan kuat arus.\n\n**Kesimpulan:** Satuan SI kuat arus listrik adalah ampere.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Saat mencium bau zat kimia di laboratorium, cara yang benar adalah...',
      options: [
        'mendekatkan hidung langsung ke mulut tabung',
        'mengibaskan uap zat dengan tangan ke arah hidung',
        'mencicipi sedikit zat agar baunya lebih jelas',
        'memanaskan zat lalu menghirup uapnya dalam-dalam'
      ],
      answer: 'B',
      hint: 'Prinsip keselamatan: jangan menghirup langsung.',
      solution: '**Konsep:** Keselamatan kerja di laboratorium mewajibkan siswa menghindari kontak langsung dengan bahan kimia berbahaya, termasuk menghirup uapnya secara langsung.\n\n**Analisis:** Uap zat kimia dapat bersifat iritan atau beracun bagi saluran pernapasan. Cara yang benar adalah mengarahkan uap ke arah hidung dengan mengibaskan tangan dari jarak aman (teknik wafting), sehingga hanya sedikit uap yang tercium. Mendekatkan hidung ke mulut tabung, mencicipi zat, dan menghirup uap hasil pemanasan dalam-dalam dapat membahayakan kesehatan.\n\n**Kesimpulan:** Mencium bau zat kimia dengan aman dilakukan dengan mengibaskan uap menggunakan tangan ke arah hidung.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Doni ingin mengetahui pengaruh jumlah pupuk terhadap tinggi tanaman cabai. Ia memberi 3 pot tanaman pupuk sebanyak 5 g, 10 g, dan 15 g, dengan jenis tanah, air, dan cahaya yang sama. Variabel terikat pada percobaan ini adalah...',
      options: ['jumlah pupuk', 'jenis tanah', 'tinggi tanaman cabai', 'banyak air'],
      answer: 'C',
      hint: 'Variabel terikat adalah hasil yang diukur.',
      solution: '**Konsep:** Dalam percobaan, variabel bebas adalah faktor yang sengaja diubah, variabel terikat adalah faktor yang diukur sebagai hasil, dan variabel kontrol adalah faktor yang dijaga tetap agar percobaan adil.\n\n**Analisis:** Doni sengaja mengubah jumlah pupuk menjadi 5 g, 10 g, dan 15 g, sehingga jumlah pupuk adalah variabel bebas. Faktor yang diamati dan diukur sebagai hasil adalah tinggi tanaman cabai, sehingga tinggi tanaman merupakan variabel terikat. Jenis tanah, jumlah air, dan cahaya dijaga sama sebagai variabel kontrol.\n\n**Kesimpulan:** Variabel terikat pada percobaan tersebut adalah tinggi tanaman cabai.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Jarak rumah Sinta ke sekolah adalah 2,5 km. Jarak tersebut sama dengan...',
      options: ['25 m', '250 m', '25.000 m', '2.500 m'],
      answer: 'D',
      hint: '1 km = 1.000 m.',
      solution: '**Diketahui:**\n- Jarak rumah Sinta ke sekolah = $2{,}5\\ \\text{km}$\n- $1\\ \\text{km} = 1.000\\ \\text{m}$\n\n**Ditanya:** Jarak dalam satuan meter.\n\n**Langkah Penyelesaian:**\n1. Gunakan faktor konversi dari kilometer ke meter:\n$$1\\ \\text{km} = 1.000\\ \\text{m}$$\n2. Kalikan nilai jarak dengan faktor konversi:\n$$2{,}5\\ \\text{km} = 2{,}5 \\times 1.000\\ \\text{m} = 2.500\\ \\text{m}$$\n\n**Kesimpulan:** Jarak rumah Sinta ke sekolah sama dengan 2.500 m.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah sepeda motor melaju dengan kecepatan 72 km/jam. Kecepatan tersebut jika dinyatakan dalam satuan SI adalah...',
      options: ['20 m/s', '7,2 m/s', '72 m/s', '200 m/s'],
      answer: 'A',
      hint: 'Satuan SI kecepatan adalah m/s. Ubah km ke m dan jam ke sekon.',
      solution: '**Diketahui:**\n- Kecepatan motor = $72\\ \\text{km/jam}$\n- $1\\ \\text{km} = 1.000\\ \\text{m}$ dan $1\\ \\text{jam} = 3.600\\ \\text{s}$\n\n**Ditanya:** Kecepatan dalam satuan SI (m/s).\n\n**Langkah Penyelesaian:**\n1. Ubah satuan kilometer menjadi meter dan jam menjadi sekon:\n$$72\\ \\text{km/jam} = \\frac{72 \\times 1.000\\ \\text{m}}{3.600\\ \\text{s}}$$\n2. Hitung hasil pembagiannya:\n$$v = \\frac{72.000}{3.600}\\ \\text{m/s} = 20\\ \\text{m/s}$$\n\n**Kesimpulan:** Kecepatan 72 km/jam setara dengan 20 m/s, yang merupakan satuan SI kecepatan.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Alat ukur yang paling tepat untuk mengukur diameter dalam sebuah tabung reaksi adalah...',
      options: ['mistar', 'jangka sorong', 'meteran kain', 'neraca'],
      answer: 'B',
      hint: 'Alat ini punya rahang atas yang dapat masuk ke dalam lubang.',
      solution: '**Konsep:** Setiap alat ukur memiliki kegunaan dan ketelitian berbeda. Diameter dalam tabung reaksi merupakan jarak antara dua dinding bagian dalam lubang tabung.\n\n**Analisis:** Jangka sorong memiliki rahang dalam (rahang atas) yang dapat dimasukkan ke dalam lubang tabung untuk mengukur diameter dalam, dengan ketelitian 0,1 mm. Mistar hanya cocok untuk mengukur panjang atau diameter luar secara kasar, meteran kain untuk benda besar seperti lingkar tubuh, dan neraca untuk mengukur massa. Ketiganya tidak dapat mengukur diameter dalam tabung reaksi dengan tepat.\n\n**Kesimpulan:** Alat ukur yang paling tepat adalah jangka sorong.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Seorang siswa bertanya, "Apakah garam mempercepat es mencair?" Pernyataan yang merupakan hipotesis untuk pertanyaan itu adalah...',
      options: [
        'Es adalah air yang membeku.',
        'Saya akan memakai 2 gelas es yang sama.',
        'Es yang ditaburi garam akan mencair lebih cepat daripada es tanpa garam.',
        'Es mencair dalam 10 menit.'
      ],
      answer: 'C',
      hint: 'Hipotesis adalah dugaan jawaban yang bisa diuji dengan percobaan.',
      solution: '**Konsep:** Hipotesis adalah dugaan sementara yang menjawab rumusan masalah dan dapat diuji melalui percobaan. Hipotesis harus berupa pernyataan yang dapat dibuktikan benar atau salah dengan data.\n\n**Analisis:** Pertanyaan penelitiannya adalah apakah garam mempercepat es mencair. Pernyataan bahwa es yang ditaburi garam akan mencair lebih cepat daripada es tanpa garam merupakan dugaan jawaban yang dapat diuji dengan membandingkan waktu mencair kedua es. Pernyataan tentang es sebagai air yang membeku hanya fakta, rencana memakai dua gelas es adalah rancangan percobaan, dan es mencair dalam 10 menit adalah data hasil pengamatan.\n\n**Kesimpulan:** Pernyataan yang tepat sebagai hipotesis adalah es yang ditaburi garam akan mencair lebih cepat daripada es tanpa garam.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Saat mengukur diameter kelereng dengan jangka sorong, skala utama menunjukkan 2,3 cm dan garis nonius ke-6 tepat berimpit dengan garis skala utama. Diameter kelereng tersebut adalah...',
      options: ['2,36 cm', '2,30 cm', '2,9 cm', '2,306 cm'],
      answer: 'A',
      hint: 'Hasil = skala utama + n × 0,01 cm.',
      solution: '**Diketahui:**\n- Skala utama jangka sorong = $2{,}3\\ \\text{cm}$\n- Garis nonius ke-6 berimpit\n- Ketelitian jangka sorong = $0{,}01\\ \\text{cm}$\n\n**Ditanya:** Diameter kelereng.\n\n**Langkah Penyelesaian:**\n1. Tuliskan rumus hasil pengukuran jangka sorong:\n$$\\text{Hasil} = \\text{skala utama} + \\text{skala nonius}$$\n2. Hitung nilai skala nonius dengan mengalikan nomor garis yang berimpit dengan ketelitian:\n$$\\text{Skala nonius} = 6 \\times 0{,}01\\ \\text{cm} = 0{,}06\\ \\text{cm}$$\n3. Jumlahkan skala utama dan skala nonius:\n$$\\text{Diameter} = 2{,}3\\ \\text{cm} + 0{,}06\\ \\text{cm} = 2{,}36\\ \\text{cm}$$\n\n**Kesimpulan:** Diameter kelereng tersebut adalah 2,36 cm.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Pada pengukuran tebal sebuah koin dengan mikrometer sekrup, skala utama menunjukkan 1,5 mm dan garis ke-28 pada skala putar berimpit dengan garis mendatar skala utama. Tebal koin adalah...',
      options: ['1,28 mm', '1,78 mm', '4,3 mm', '1,528 mm'],
      answer: 'B',
      hint: 'Skala putar mikrometer bernilai 0,01 mm tiap garis.',
      solution: '**Diketahui:**\n- Skala utama mikrometer sekrup = $1{,}5\\ \\text{mm}$\n- Garis skala putar ke-28 berimpit\n- Ketelitian skala putar = $0{,}01\\ \\text{mm}$ per garis\n\n**Ditanya:** Tebal koin.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus hasil pengukuran mikrometer sekrup:\n$$\\text{Hasil} = \\text{skala utama} + (\\text{skala putar} \\times 0{,}01\\ \\text{mm})$$\n2. Hitung kontribusi skala putar:\n$$\\text{Skala putar} = 28 \\times 0{,}01\\ \\text{mm} = 0{,}28\\ \\text{mm}$$\n3. Jumlahkan dengan skala utama:\n$$\\text{Tebal} = 1{,}5\\ \\text{mm} + 0{,}28\\ \\text{mm} = 1{,}78\\ \\text{mm}$$\n\n**Kesimpulan:** Tebal koin tersebut adalah 1,78 mm.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Ani menguji apakah warna gelas memengaruhi kenaikan suhu air yang dijemur. Ia memakai gelas hitam berisi 200 mL air dan gelas putih berisi 100 mL air, lalu menjemur keduanya selama 30 menit. Kelemahan rancangan percobaan Ani adalah...',
      options: [
        'Ani seharusnya memakai lebih banyak warna gelas.',
        'Waktu penjemuran terlalu singkat.',
        'Volume air tidak sama sehingga perbedaan suhu tidak bisa dipastikan karena warna gelas.',
        'Ani tidak boleh memakai termometer.'
      ],
      answer: 'C',
      hint: 'Dalam percobaan yang adil, hanya satu faktor yang boleh berbeda.',
      solution: '**Konsep:** Percobaan yang adil harus mengubah satu variabel bebas saja, sedangkan variabel lain yang dapat memengaruhi hasil dijaga tetap sebagai variabel kontrol.\n\n**Analisis:** Ani ingin menguji pengaruh warna gelas terhadap kenaikan suhu air. Variabel bebasnya adalah warna gelas, sehingga variabel kontrol seperti volume air, jenis air, dan lama penjemuran harus dibuat sama. Dalam rancangan Ani, volume air berbeda, yaitu 200 mL pada gelas hitam dan 100 mL pada gelas putih. Perbedaan volume ini dapat menyebabkan perbedaan kenaikan suhu, sehingga hasil tidak dapat dipastikan hanya disebabkan oleh warna gelas.\n\n**Kesimpulan:** Kelemahan rancangan percobaan Ani adalah volume air tidak sama sehingga perbedaan suhu tidak dapat dipastikan akibat warna gelas.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Data percobaan: tanaman yang disiram air garam layu dalam 2 hari, sedangkan tanaman yang disiram air biasa tetap segar selama 2 hari. Hipotesis awal siswa adalah "air garam tidak berpengaruh pada tanaman." Sikap ilmiah yang tepat adalah...',
      options: [
        'mengubah data agar sesuai hipotesis',
        'menyimpulkan bahwa hipotesis ditolak dan melaporkan data apa adanya',
        'mengulang percobaan sampai hasilnya sesuai hipotesis',
        'tidak melaporkan percobaan karena gagal'
      ],
      answer: 'B',
      hint: 'Data adalah hakim bagi hipotesis.',
      solution: '**Konsep:** Sikap ilmiah yang baik menuntut kejujuran dan objektivitas. Hipotesis harus diterima atau ditolak berdasarkan data pengamatan, bukan data yang disesuaikan dengan keinginan.\n\n**Analisis:** Data percobaan menunjukkan tanaman yang disiram air garam layu dalam 2 hari, sedangkan tanaman dengan air biasa tetap segar. Fakta ini bertentangan dengan hipotesis awal bahwa air garam tidak berpengaruh pada tanaman, sehingga hipotesis tersebut ditolak. Ilmuwan seharusnya melaporkan data apa adanya, tidak mengubah data, tidak mengulang percobaan hanya agar sesuai hipotesis, dan tidak menyembunyikan hasil percobaan.\n\n**Kesimpulan:** Sikap ilmiah yang tepat adalah menyimpulkan bahwa hipotesis ditolak dan melaporkan data apa adanya.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Massa jenis adalah massa dibagi volume. Jika massa diukur dalam kilogram dan volume dalam meter kubik, satuan SI massa jenis adalah...',
      options: ['kg·m³', 'kg/m', 'kg/m³', 'm³/kg'],
      answer: 'C',
      hint: 'Satuan hasil bagi = satuan pembilang dibagi satuan penyebut.',
      solution: '**Konsep:** Massa jenis merupakan besaran turunan yang diperoleh dari hasil bagi massa dan volume. Satuannya diturunkan dari satuan massa dan satuan panjang dalam SI, yaitu kilogram dan meter kubik.\n\n**Analisis:** Rumus massa jenis adalah $\\rho = \\dfrac{m}{V}$. Jika massa memiliki satuan kilogram dan volume memiliki satuan meter kubik, maka satuan massa jenis adalah kilogram dibagi meter kubik, yaitu $\\text{kg/m}^3$. Bentuk kg·m³ salah karena pangkat volume seharusnya di penyebut, kg/m salah karena volumenya bukan panjang, dan m³/kg adalah kebalikan dari satuan massa jenis.\n\n**Kesimpulan:** Satuan SI massa jenis adalah kg/m³.\n\nJawaban: **C**.'
    })
  ]
});
