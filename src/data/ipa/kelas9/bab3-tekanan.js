import { bab, soal } from '../author.js';

export default bab({
  grade: 9,
  number: 3,
  slug: 'tekanan',
  title: 'Tekanan',
  element: 'Energi dan perubahannya: ragam gerak, gaya, dan tekanan',
  summary: {
    overview: 'Mengapa pisau yang tajam mudah memotong, bendungan dibuat makin tebal ke bawah, dan kapal baja bisa terapung? Bab ini membahas tekanan pada zat padat, tekanan hidrostatis, hukum Pascal, hukum Archimedes, tekanan udara, serta penerapan tekanan pada makhluk hidup.',
    coreConcepts: [
      'Tekanan Zat Padat: Tekanan adalah gaya tekan tiap satuan luas bidang tekan: $P = \\dfrac{F}{A}$, satuannya pascal (Pa) = N/m². Makin kecil luas bidang tekan, makin besar tekanannya. Contoh: pisau tajam dan paku runcing mudah menembus benda; sepatu salju dan roda traktor yang lebar mengurangi tekanan agar tidak terbenam.',
      'Tekanan Hidrostatis: Tekanan oleh zat cair diam: $P_h = \\rho \\times g \\times h$, dengan $h$ kedalaman dari permukaan. Makin dalam, tekanan makin besar. Karena itu dinding bendungan dibuat makin tebal ke bawah dan penyelam di laut dalam memerlukan pakaian khusus. Tekanan hidrostatis tidak bergantung pada bentuk wadah.',
      'Hukum Pascal: Tekanan yang diberikan pada zat cair dalam ruang tertutup diteruskan ke segala arah sama besar: $\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}$. Gaya kecil pada pengisap kecil dapat menghasilkan gaya besar pada pengisap besar. Penerapan: dongkrak hidrolik, rem hidrolik, kursi dokter gigi, dan mesin pengepres.',
      'Hukum Archimedes: Benda yang dicelupkan ke zat cair mendapat gaya ke atas sebesar berat zat cair yang dipindahkan: $F_A = \\rho_{\\text{cair}} \\times g \\times V_{\\text{tercelup}}$. Benda terapung jika $\\rho_{\\text{benda}} < \\rho_{\\text{cair}}$, melayang jika sama, tenggelam jika lebih besar. Penerapan: kapal laut, kapal selam (mengatur air di tangki pemberat), hidrometer, dan balon udara (Archimedes pada gas).',
      'Tekanan Udara: Udara memiliki berat sehingga menekan permukaan bumi; diukur dengan barometer. Tekanan udara di permukaan laut sekitar 1 atm = 76 cmHg. Makin tinggi tempat, tekanan udara makin kecil (kira-kira turun 1 cmHg setiap naik 100 m). Penerapan: sedotan minuman, alat suntik, dan pompa air.',
      'Tekanan pada Makhluk Hidup: Jantung memompa darah sehingga timbul tekanan darah, dinyatakan sistol/diastol (normal sekitar 120/80 mmHg). Pengangkutan air pada tumbuhan dibantu daya kapilaritas pembuluh xilem, tekanan akar, dan daya isap daun akibat penguapan (transpirasi). Bernapas juga terjadi karena perbedaan tekanan udara di dalam paru-paru dan di luar tubuh.'
    ],
    keyFormulas: [
      { label: 'Tekanan zat padat', formula: 'P = \\dfrac{F}{A}' },
      { label: 'Tekanan hidrostatis', formula: 'P_h = \\rho \\, g \\, h' },
      { label: 'Hukum Pascal', formula: '\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}' },
      { label: 'Gaya apung (Archimedes)', formula: 'F_A = \\rho_{\\text{cair}} \\, g \\, V_{\\text{tercelup}}' }
    ],
    workedExamples: [
      {
        title: 'Tekanan balok pada lantai',
        problem: 'Sebuah kotak seberat 600 N berdiri di lantai dengan luas alas 2 m². Berapa tekanannya pada lantai?',
        solution: '$P = F : A = 600 : 2 = 300\\ \\text{Pa}$.'
      },
      {
        title: 'Tekanan hidrostatis pada penyelam',
        problem: 'Seorang penyelam berada 5 m di bawah permukaan air ($\\rho = 1.000$ kg/m³, $g = 10$ m/s²). Berapa tekanan hidrostatis yang dialaminya?',
        solution: '$P_h = \\rho g h = 1.000 \\times 10 \\times 5 = 50.000\\ \\text{Pa}$.'
      },
      {
        title: 'Dongkrak hidrolik',
        problem: 'Pengisap kecil dongkrak memiliki luas 10 cm² dan pengisap besar 500 cm². Berapa gaya minimal pada pengisap kecil untuk mengangkat mobil seberat 10.000 N?',
        solution: '$F_1 = F_2 \\times \\dfrac{A_1}{A_2} = 10.000 \\times \\dfrac{10}{500} = 200\\ \\text{N}$.'
      }
    ],
    misconceptions: [
      'Menganggap tekanan zat cair bergantung pada banyaknya air atau bentuk wadah. Tekanan hidrostatis hanya bergantung pada massa jenis zat cair, gravitasi, dan kedalaman.',
      'Menganggap benda tenggelam karena berat. Benda tenggelam jika massa jenisnya lebih besar daripada zat cair, atau gaya apungnya lebih kecil daripada beratnya.',
      'Menganggap kedalaman $h$ diukur dari dasar wadah. Kedalaman diukur dari permukaan zat cair.'
    ],
    tutorTip: 'Untuk soal Pascal, cukup ingat "perbandingan": gaya berbanding lurus dengan luas. Jika luas pengisap besar 50 kali luas pengisap kecil, gaya yang dihasilkan juga 50 kali.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Satuan tekanan dalam Sistem Internasional adalah...',
      options: ['newton', 'joule', 'pascal', 'watt'],
      answer: 'C',
      hint: '1 satuan ini = 1 N/m².',
      solution: '**Konsep:** Tekanan didefinisikan sebagai gaya yang bekerja tegak lurus pada suatu bidang dibagi luas bidang tersebut, $P = F/A$. Satuan SI untuk gaya adalah newton (N) dan untuk luas adalah meter persegi ($\\text{m}^2$).\n\n**Analisis:** Karena tekanan adalah gaya per satuan luas, satuan SI-nya adalah newton per meter persegi ($\\text{N/m}^2$). Satuan ini diberi nama pascal (Pa) untuk menghormati ilmuwan Blaise Pascal, sehingga $1\\ \\text{Pa} = 1\\ \\text{N/m}^2$. Newton adalah satuan gaya, joule satuan energi, dan watt satuan daya.\n\n**Kesimpulan:** Satuan tekanan dalam Sistem Internasional adalah pascal.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pisau yang tajam lebih mudah memotong daripada pisau tumpul karena...',
      options: [
        'luas bidang tekan pisau tajam lebih kecil sehingga tekanannya lebih besar',
        'pisau tajam lebih berat',
        'luas bidang tekan pisau tajam lebih besar',
        'pisau tajam terbuat dari bahan yang berbeda'
      ],
      answer: 'A',
      hint: 'Tekanan zat padat berbanding lurus dengan gaya tekan dan berbanding terbalik dengan luas bidang tekannya ($P = F : A$).',
      solution: '**Konsep:** Tekanan pada zat padat dirumuskan $P = F/A$, dengan $F$ gaya tekan dan $A$ luas bidang tekan. Untuk gaya yang sama, tekanan berbanding terbalik dengan luas bidang tekan.\n\n**Analisis:** Pisau tajam memiliki mata pisau yang tipis sehingga luas bidang tekannya sangat kecil. Dengan gaya yang diberikan tangan yang sama, luas bidang tekan yang kecil menghasilkan tekanan yang besar pada bahan makanan, sehingga makanan mudah terpotong. Sebaliknya, pisau tumpul memiliki bidang tekan lebih luas sehingga tekanan yang dihasilkan lebih kecil dan memotong lebih sulit. Berat dan bahan pisau tidak menjadi alasan utama kemudahan memotong.\n\n**Kesimpulan:** Pisau tajam mudah memotong karena luas bidang tekannya lebih kecil sehingga tekanannya lebih besar.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Dinding bendungan dibuat makin tebal di bagian bawah karena...',
      options: [
        'agar bendungan terlihat kokoh',
        'air di bagian bawah lebih dingin',
        'tekanan hidrostatis makin besar pada kedalaman yang lebih dalam',
        'air di bagian bawah lebih sedikit'
      ],
      answer: 'C',
      hint: 'Tekanan zat cair bertambah dengan kedalaman.',
      solution: '**Konsep:** Tekanan hidrostatis adalah tekanan yang diberikan oleh zat cair akibat gravitasi dan kedalamannya, dirumuskan $P_h = \\rho g h$. Tekanan ini bergantung pada massa jenis zat cair, percepatan gravitasi, dan kedalaman dari permukaan.\n\n**Analisis:** Pada kedalaman yang semakin besar, kolom air di atas suatu titik semakin panjang sehingga berat kolom air yang menekan titik tersebut semakin besar. Akibatnya tekanan hidrostatis makin besar di bagian bawah. Karena itu dinding bendungan dibuat semakin tebal di bagian bawah agar mampu menahan gaya air yang lebih besar. Suhu dan jumlah air bukan penyebab utama perbedaan tekanan tersebut.\n\n**Kesimpulan:** Dinding bendungan dibuat tebal di bagian bawah karena tekanan hidrostatis makin besar pada kedalaman yang lebih dalam.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Alat berikut yang bekerja berdasarkan hukum Pascal adalah...',
      options: ['kapal selam', 'dongkrak hidrolik', 'balon udara', 'hidrometer'],
      answer: 'B',
      hint: 'Tekanan diteruskan oleh zat cair dalam ruang tertutup.',
      solution: '**Konsep:** Hukum Pascal menyatakan bahwa tekanan yang diberikan pada zat cair dalam ruang tertutup diteruskan sama besar ke segala arah. Prinsip ini dimanfaatkan pada pesawat hidrolik, dongkrak hidrolik, dan rem hidrolik.\n\n**Analisis:** Pada dongkrak hidrolik, gaya kecil yang diberikan pada pengisap kecil menghasilkan tekanan yang diteruskan oleh minyak ke pengisap besar, sehingga menghasilkan gaya angkat yang besar untuk mengangkat beban. Kapal selam memanfaatkan prinsip Archimedes tentang gaya apung, balon udara memanfaatkan perbedaan massa jenis udara (prinsip Archimedes), dan hidrometer mengukur massa jenis zat cair berdasarkan gaya apung.\n\n**Kesimpulan:** Alat yang bekerja berdasarkan hukum Pascal adalah dongkrak hidrolik.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Alat untuk mengukur tekanan udara adalah...',
      options: ['termometer', 'higrometer', 'hidrometer', 'barometer'],
      answer: 'D',
      hint: '"Baros" berarti berat/tekanan.',
      solution: '**Konsep:** Berbagai alat ukur memiliki fungsi berbeda. Tekanan udara diukur dengan barometer, misalnya barometer raksa atau barometer aneroid.\n\n**Analisis:** Barometer bekerja berdasarkan keseimbangan tekanan udara dengan kolom raksa atau perubahan bentuk kotak logam kedap udara. Di permukaan laut, tekanan udara normal sekitar 76 cmHg. Termometer digunakan untuk mengukur suhu, higrometer untuk mengukur kelembapan udara, dan hidrometer untuk mengukur massa jenis zat cair.\n\n**Kesimpulan:** Alat untuk mengukur tekanan udara adalah barometer.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah peti bermassa 50 kg diletakkan di lantai dengan luas alas 0,5 m². Jika $g = 10$ m/s², tekanan peti pada lantai adalah...',
      options: ['100 Pa', '250 Pa', '25 Pa', '1.000 Pa'],
      answer: 'D',
      hint: 'Ubah massa menjadi berat dulu: $F = m \\times g$.',
      solution: '**Diketahui:** Massa peti $m = 50\\ \\text{kg}$, luas alas $A = 0{,}5\\ \\text{m}^2$, dan percepatan gravitasi $g = 10\\ \\text{m/s}^2$.\n\n**Ditanya:** Tekanan peti pada lantai ($P$).\n\n**Langkah Penyelesaian:**\n1. Berat peti adalah gaya tekan yang bekerja pada lantai:\n$$F = m \\cdot g = 50\\ \\text{kg} \\times 10\\ \\text{m/s}^2 = 500\\ \\text{N}$$\n2. Tekanan adalah gaya tekan dibagi luas bidang tekan:\n$$P = \\frac{F}{A} = \\frac{500\\ \\text{N}}{0{,}5\\ \\text{m}^2} = 1.000\\ \\text{N/m}^2 = 1.000\\ \\text{Pa}$$\n\n**Kesimpulan:** Tekanan peti pada lantai adalah 1.000 Pa.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Seekor ikan berada pada kedalaman 2 m di bawah permukaan kolam. Jika massa jenis air 1.000 kg/m³ dan $g = 10$ m/s², tekanan hidrostatis yang dialami ikan adalah...',
      options: ['2.000 Pa', '20.000 Pa', '200 Pa', '5.000 Pa'],
      answer: 'B',
      hint: '$P_h = \\rho g h$.',
      solution: '**Diketahui:** Kedalaman ikan $h = 2\\ \\text{m}$, massa jenis air $\\rho = 1.000\\ \\text{kg/m}^3$, dan percepatan gravitasi $g = 10\\ \\text{m/s}^2$.\n\n**Ditanya:** Tekanan hidrostatis yang dialami ikan ($P_h$).\n\n**Langkah Penyelesaian:**\n1. Tekanan hidrostatis zat cair bergantung pada massa jenis, percepatan gravitasi, dan kedalaman:\n$$P_h = \\rho \\cdot g \\cdot h$$\n2. Substitusi nilai besaran ke dalam rumus:\n$$P_h = 1.000\\ \\text{kg/m}^3 \\times 10\\ \\text{m/s}^2 \\times 2\\ \\text{m} = 20.000\\ \\text{Pa}$$\n\n**Kesimpulan:** Tekanan hidrostatis yang dialami ikan adalah 20.000 Pa.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Kapal selam dapat menyelam dengan cara...',
      options: [
        'mengisi tangki pemberat dengan air sehingga massa jenis rata-ratanya lebih besar daripada air laut',
        'mengosongkan tangki pemberat dari air',
        'memperbesar volume kapal',
        'mematikan mesin'
      ],
      answer: 'A',
      hint: 'Agar tenggelam, massa jenis rata-rata kapal harus naik.',
      solution: '**Konsep:** Kapal selam dapat mengapung, melayang, atau tenggelam dengan mengatur massa jenis rata-rata kapal. Menurut prinsip Archimedes, benda tenggelam jika massa jenis benda lebih besar daripada massa jenis fluida.\n\n**Analisis:** Untuk menyelam, kapal selam mengisi tangki pemberat dengan air laut. Air yang masuk menambah massa kapal tanpa banyak mengubah volumenya, sehingga massa jenis rata-rata kapal menjadi lebih besar daripada massa jenis air laut dan gaya apung tidak lagi cukup menahan berat kapal. Untuk kembali naik ke permukaan, air dalam tangki pemberat dipompa keluar agar massa jenis rata-rata kapal lebih kecil daripada air laut.\n\n**Kesimpulan:** Kapal selam menyelam dengan mengisi tangki pemberat dengan air sehingga massa jenis rata-ratanya lebih besar daripada air laut.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Tekanan udara di permukaan laut 76 cmHg. Jika setiap kenaikan 100 m tekanan udara turun 1 cmHg, tekanan udara di kota yang berada 600 m di atas permukaan laut adalah...',
      options: ['82 cmHg', '76 cmHg', '70 cmHg', '60 cmHg'],
      answer: 'C',
      hint: 'Hitung berapa kali 100 m dalam 600 m.',
      solution: '**Diketahui:** Tekanan udara di permukaan laut $P_0 = 76\\ \\text{cmHg}$, ketinggian kota $h = 600\\ \\text{m}$, dan setiap kenaikan 100 m tekanan turun 1 cmHg.\n\n**Ditanya:** Tekanan udara di kota tersebut.\n\n**Langkah Penyelesaian:**\n1. Hitung banyaknya kenaikan 100 m dalam ketinggian kota:\n$$n = \\frac{600\\ \\text{m}}{100\\ \\text{m}} = 6$$\n2. Hitung penurunan tekanan udara:\n$$\\Delta P = 6 \\times 1\\ \\text{cmHg} = 6\\ \\text{cmHg}$$\n3. Kurangkan penurunan tekanan dari tekanan di permukaan laut:\n$$P = 76\\ \\text{cmHg} - 6\\ \\text{cmHg} = 70\\ \\text{cmHg}$$\n\n**Kesimpulan:** Tekanan udara di kota yang berada 600 m di atas permukaan laut adalah 70 cmHg.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Air dari akar dapat naik ke daun pohon yang tinggi. Faktor yang membantu pengangkutan ini adalah...',
      options: [
        'tekanan darah dan detak jantung',
        'gaya gravitasi dan angin',
        'tekanan udara dan suhu',
        'daya kapilaritas xilem, tekanan akar, dan daya isap daun akibat transpirasi'
      ],
      answer: 'D',
      hint: 'Tumbuhan tidak memiliki jantung.',
      solution: '**Konsep:** Air dan zat hara dari dalam tanah harus diangkut ke daun melalui pembuluh xilem. Tumbuhan tidak memiliki jantung seperti hewan, sehingga pengangkutan air dibantu oleh beberapa mekanisme khusus.\n\n**Analisis:** Pertama, daya kapilaritas pembuluh xilem yang sangat sempit membantu air naik melawan gravitasi. Kedua, tekanan akar yang timbul dari penyerapan air secara osmosis mendorong air ke atas. Ketiga, transpirasi atau penguapan air dari stomata daun menimbulkan daya isap yang menarik kolom air dari akar hingga ke puncak pohon. Gaya gravitasi justru menghambat kenaikan air, sedangkan tekanan darah dan detak jantung hanya ada pada hewan.\n\n**Kesimpulan:** Air dapat naik ke daun karena daya kapilaritas xilem, tekanan akar, dan daya isap daun akibat transpirasi.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Perhatikan dongkrak hidrolik pada gambar. Luas pengisap kecil 10 cm², luas pengisap besar 400 cm², dan beban pada pengisap besar 8.000 N. Gaya minimal pada pengisap kecil untuk mengangkat beban adalah...',
      options: ['200 N', '20 N', '800 N', '320.000 N'],
      answer: 'A',
      hint: '$\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}$.',
      solution: '**Diketahui:** Luas pengisap kecil $A_1 = 10\\ \\text{cm}^2$, luas pengisap besar $A_2 = 400\\ \\text{cm}^2$, dan beban pada pengisap besar $F_2 = 8.000\\ \\text{N}$.\n\n**Ditanya:** Gaya minimal pada pengisap kecil ($F_1$).\n\n**Langkah Penyelesaian:**\n1. Menurut hukum Pascal, tekanan pada zat cair dalam ruang tertutup diteruskan sama besar ke segala arah, sehingga:\n$$\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$$\n2. Susun rumus untuk mencari $F_1$, lalu substitusi nilai yang diketahui:\n$$F_1 = F_2 \\times \\frac{A_1}{A_2} = 8.000\\ \\text{N} \\times \\frac{10\\ \\text{cm}^2}{400\\ \\text{cm}^2}$$\n3. Hitung hasilnya:\n$$F_1 = 8.000\\ \\text{N} \\times \\frac{1}{40} = 200\\ \\text{N}$$\n\n**Kesimpulan:** Gaya minimal yang diperlukan pada pengisap kecil untuk mengangkat beban adalah 200 N.\n\nJawaban: **A**.',
      visual: {
        type: 'hydraulic',
        props: {
          smallForce: 'F₁ = ?',
          smallArea: 'A₁ = 10 cm²',
          bigForce: 'F₂ = 8.000 N',
          bigArea: 'A₂ = 400 cm²'
        }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah balok bervolume 0,002 m³ dicelupkan seluruhnya ke dalam air ($\\rho = 1.000$ kg/m³, $g = 10$ m/s²). Gaya ke atas yang dialami balok adalah...',
      options: ['2 N', '0,2 N', '200 N', '20 N'],
      answer: 'D',
      hint: '$F_A = \\rho \\, g \\, V$.',
      solution: '**Diketahui:** Volume balok $V = 0{,}002\\ \\text{m}^3$ tercelup seluruhnya, massa jenis air $\\rho = 1.000\\ \\text{kg/m}^3$, dan percepatan gravitasi $g = 10\\ \\text{m/s}^2$.\n\n**Ditanya:** Gaya ke atas (gaya apung) yang dialami balok ($F_A$).\n\n**Langkah Penyelesaian:**\n1. Menurut hukum Archimedes, gaya apung sama dengan berat zat cair yang dipindahkan oleh benda:\n$$F_A = \\rho \\cdot g \\cdot V$$\n2. Substitusi nilai besaran ke dalam rumus:\n$$F_A = 1.000\\ \\text{kg/m}^3 \\times 10\\ \\text{m/s}^2 \\times 0{,}002\\ \\text{m}^3$$\n3. Hitung hasilnya:\n$$F_A = 20\\ \\text{N}$$\n\n**Kesimpulan:** Gaya ke atas yang dialami balok adalah 20 N.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah batu beratnya 30 N di udara dan 20 N ketika dicelupkan seluruhnya ke dalam air. Pernyataan yang benar adalah...',
      options: [
        'gaya ke atas oleh air 10 N dan batu tenggelam',
        'gaya ke atas oleh air 50 N dan batu terapung',
        'gaya ke atas oleh air 20 N dan batu melayang',
        'massa batu berkurang 10 kg di dalam air'
      ],
      answer: 'A',
      hint: 'Selisih berat di udara dan di air = gaya ke atas.',
      solution: '**Diketahui:** Berat batu di udara $w_{\\text{udara}} = 30\\ \\text{N}$ dan berat batu selama tercelup seluruhnya di air $w_{\\text{air}} = 20\\ \\text{N}$.\n\n**Ditanya:** Gaya ke atas oleh air dan keadaan batu (tenggelam, melayang, atau terapung).\n\n**Langkah Penyelesaian:**\n1. Selisih berat batu di udara dan di dalam air merupakan gaya ke atas (gaya apung) oleh air:\n$$F_A = w_{\\text{udara}} - w_{\\text{air}} = 30\\ \\text{N} - 20\\ \\text{N} = 10\\ \\text{N}$$\n2. Bandingkan gaya ke atas dengan berat batu di udara. Karena $F_A = 10\\ \\text{N}$ lebih kecil daripada $w = 30\\ \\text{N}$, gaya apung tidak mampu menahan berat batu sehingga batu tenggelam.\n3. Massa batu tidak berkurang di dalam air; yang berkurang adalah berat semunya karena adanya gaya apung.\n\n**Kesimpulan:** Gaya ke atas oleh air 10 N dan batu tenggelam.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dua wadah berbeda bentuk, wadah P lebar dan wadah Q sempit, diisi air sampai ketinggian yang sama, yaitu 30 cm. Perbandingan tekanan hidrostatis di dasar wadah P dan Q adalah...',
      options: [
        'tekanan di P lebih besar karena airnya lebih banyak',
        'tekanan di Q lebih besar karena wadahnya sempit',
        'tekanan di P dan Q sama besar',
        'tidak dapat dibandingkan tanpa mengetahui volume air'
      ],
      answer: 'C',
      hint: 'Rumus tekanan hidrostatis tidak memuat luas atau volume.',
      solution: '**Diketahui:** Wadah P dan Q berisi air dengan massa jenis sama, yaitu $\\rho$, dan ketinggian air sama, yaitu $h = 30\\ \\text{cm} = 0{,}3\\ \\text{m}$. Percepatan gravitasi $g$ juga sama.\n\n**Ditanya:** Perbandingan tekanan hidrostatis di dasar wadah P dan Q.\n\n**Langkah Penyelesaian:**\n1. Tekanan hidrostatis hanya bergantung pada massa jenis zat cair, percepatan gravitasi, dan kedalaman dari permukaan:\n$$P_h = \\rho \\cdot g \\cdot h$$\n2. Rumus tersebut tidak memuat luas dasar, volume, atau bentuk wadah. Karena $\\rho$, $g$, dan $h$ sama untuk kedua wadah:\n$$P_P = P_Q = \\rho \\cdot g \\cdot h$$\n3. Air di kedua wadah memiliki kedalaman sama, sehingga tekanan hidrostatis di dasar keduanya sama besar.\n\n**Kesimpulan:** Tekanan hidrostatis di dasar wadah P dan Q sama besar.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Saat seseorang mendaki gunung yang tinggi, telinganya terasa "penuh" dan sering berdengung. Penjelasan yang paling tepat adalah...',
      options: [
        'udara di gunung lebih panas sehingga telinga memuai',
        'tekanan udara luar makin kecil sehingga terjadi perbedaan tekanan dengan udara di telinga tengah',
        'tekanan udara di gunung lebih besar daripada di pantai',
        'telinga kemasukan air dari awan'
      ],
      answer: 'B',
      hint: 'Tekanan udara berkurang seiring ketinggian.',
      solution: '**Konsep:** Tekanan udara berkurang seiring bertambahnya ketinggian tempat. Semakin tinggi suatu tempat, semakin sedikit lapisan udara di atasnya sehingga tekanan udaranya semakin kecil.\n\n**Analisis:** Di dalam telinga tengah terdapat udara dengan tekanan tertentu. Saat seseorang mendaki gunung, tekanan udara luar di sekitar telinga menurun, sedangkan tekanan udara di telinga tengah masih relatif lebih besar untuk sementara waktu. Perbedaan tekanan ini mendorong gendang telinga sehingga telinga terasa penuh dan berdengung. Menelan atau menguap membantu membuka saluran Eustachius agar tekanan di telinga tengah menyamai tekanan luar.\n\n**Kesimpulan:** Telinga terasa penuh saat mendaki gunung karena tekanan udara luar makin kecil sehingga terjadi perbedaan tekanan dengan udara di telinga tengah.\n\nJawaban: **B**.'
    })
  ]
});
