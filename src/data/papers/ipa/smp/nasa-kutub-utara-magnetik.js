const observations = String.raw`$$\begin{array}{r|r|r|r}
\text{Tahun} & \text{Bujur (°BB)} & \text{Lintang (°LU)} & \text{Jarak (km)} \\
\hline
1831 & 96{,}5 & 70{,}1 & \text{awal} \\
1904 & 96{,}2 & 70{,}5 & 50 \\
1948 & 101{,}1 & 73{,}8 & 420 \\
1962 & 100{,}8 & 75{,}0 & 150 \\
1973 & 101{,}3 & 76{,}1 & 120 \\
1984 & 102{,}1 & 77{,}2 & 120 \\
1994 & 104{,}0 & 78{,}5 & 180
\end{array}$$`.replaceAll('\n', ' ');

export default {
  id: 'ipa7-nasa-kutub-utara-magnetik',
  slug: 'nasa-kutub-utara-magnetik',
  subject: 'ipa',
  grade: 7,
  track: 'kurikulum-merdeka',
  accessTier: 'free',
  lang: 'id',
  langDisplay: 'ID',
  competition: 'Latihan Kurikulum',
  topic: 'Kebumian, koordinat geografis, dan kelajuan rata-rata',
  relatedChapterIds: ['ipa7-bab4-gerak-dan-gaya', 'ipa7-bab7-bumi-dan-tata-surya'],
  title: 'Melacak Pergeseran Kutub Utara Magnetik Bumi',
  instructions: 'Gunakan tujuh pengamatan dari 1831 hingga 1994. Tunjukkan perhitungan dan cantumkan satuan pada setiap hasil.',
  totalMarks: 19,
  source: {
    org: 'NASA Goddard Space Flight Center (data) & Duta e-dukasi (adaptasi soal)',
    file: 'Solar Storms and You! Exploring Magnetic Storms, EG-2000-03-002-GSFC, hlm. 15–17',
    url: 'https://science.nasa.gov/wp-content/uploads/2023/09/Solar_Storms_Magnetic_Storms.pdf#page=17',
    license: 'Data NASA domain publik (hlm. 3); adaptasi soal CC BY 4.0'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Membaca jejak kutub pada peta',
      marks: 4,
      stem: `Kutub utara magnetik adalah lokasi di belahan Bumi utara tempat arah medan magnet setempat tegak lurus permukaan Bumi. Posisinya berubah. Tabel mencatat bujur barat (BB), lintang utara (LU), dan perkiraan jarak pada peta dari posisi pengamatan sebelumnya. Tahun 1831 adalah pengamatan pertama.\n\n${observations}`,
      parts: [
        {
          label: 'a',
          marks: 2,
          prompt: 'Berapa koordinat kutub pada 1948? Apa arti 420 km pada baris tahun itu?',
          answer: '73,8° LU dan 101,1° BB. Jarak antara posisi pada 1904 dan 1948 diperkirakan 420 km.',
          principle: 'Lintang dan bujur menentukan posisi. Kolom jarak membandingkan dua pengamatan berturut-turut.',
          solution: 'Baris 1948 memberi bujur 101,1° BB dan lintang 73,8° LU. Baris sebelumnya adalah 1904, sehingga angka 420 km berlaku untuk selang 1904–1948.',
          rubric: [
            { code: 'A1', text: 'Menuliskan kedua koordinat 1948 dengan arah yang tepat.' },
            { code: 'A1', text: 'Mengaitkan 420 km dengan kedua posisi pada 1904 dan 1948.' }
          ]
        },
        {
          label: 'b',
          marks: 2,
          prompt: 'Dari 1948 ke 1962, ke arah mana posisi kutub berubah menurut lintang dan menurut bujur? Jelaskan dengan angka.',
          answer: 'Ke utara dan ke timur. Lintang naik dari 73,8° LU ke 75,0° LU dan bujur barat turun dari 101,1° BB ke 100,8° BB.',
          principle: 'Di belahan utara, lintang yang lebih besar berarti lebih utara. Di sebelah barat Greenwich, bujur barat yang lebih kecil berarti lebih timur.',
          solution: 'Selisih lintang 1,2° mengarah ke utara. Selisih bujur 0,3° mengarah ke timur karena kedua titik berada pada bujur barat.',
          rubric: [
            { code: 'A1', text: 'Menentukan arah utara berdasarkan perubahan lintang.' },
            { code: 'A1', text: 'Menentukan arah timur berdasarkan penurunan bujur barat.' }
          ]
        }
      ]
    },
    {
      no: 2,
      title: 'Membandingkan enam selang pengamatan',
      marks: 8,
      stem: 'Gunakan jarak pada tabel soal 1 sebagai perkiraan jarak tempuh setiap selang. Bulatkan kelajuan menjadi dua angka di belakang koma.',
      parts: [
        {
          label: 'a',
          marks: 6,
          prompt: 'Untuk setiap pasangan tahun yang berurutan, tentukan lama selang dan kelajuan rata-rata kutub.',
          answer: '1831–1904: 73 tahun, 0,68 km/tahun.\n1904–1948: 44 tahun, 9,55 km/tahun.\n1948–1962: 14 tahun, 10,71 km/tahun.\n1962–1973: 11 tahun, 10,91 km/tahun.\n1973–1984: 11 tahun, 10,91 km/tahun.\n1984–1994: 10 tahun, 18,00 km/tahun.',
          principle: 'Kurangi tahun akhir dengan tahun awal, lalu bagi jarak dengan lama selang.',
          solution: 'Selang pertama berlangsung 1904 − 1831 = 73 tahun, sehingga kelajuannya 50 ÷ 73 ≈ 0,68 km/tahun. Untuk lima selang berikutnya, pembagiannya berturut-turut adalah 420 ÷ 44 ≈ 9,55, 150 ÷ 14 ≈ 10,71, 120 ÷ 11 ≈ 10,91, 120 ÷ 11 ≈ 10,91, dan 180 ÷ 10 = 18,00 km/tahun.',
          rubric: [
            { code: 'A1', text: '1831–1904 menghasilkan 73 tahun dan sekitar 0,68 km/tahun.' },
            { code: 'A1', text: '1904–1948 menghasilkan 44 tahun dan sekitar 9,55 km/tahun.' },
            { code: 'A1', text: '1948–1962 menghasilkan 14 tahun dan sekitar 10,71 km/tahun.' },
            { code: 'A1', text: '1962–1973 menghasilkan 11 tahun dan sekitar 10,91 km/tahun.' },
            { code: 'A1', text: '1973–1984 menghasilkan 11 tahun dan sekitar 10,91 km/tahun.' },
            { code: 'A1', text: '1984–1994 menghasilkan 10 tahun dan 18,00 km/tahun.' }
          ]
        },
        {
          label: 'b',
          marks: 2,
          prompt: 'Seorang siswa memilih 1904–1948 sebagai selang tercepat karena jaraknya paling besar. Setujukah kamu? Bandingkan kelajuan kedua selang tersebut. Sebutkan juga selang yang berlangsung paling lama.',
          answer: 'Tidak setuju. Selang tercepat adalah 1984–1994 (18,00 km/tahun), lebih cepat daripada 1904–1948 (sekitar 9,55 km/tahun). Selang terlama adalah 1831–1904 (73 tahun).',
          principle: 'Lama pengamatan memengaruhi perbandingan kelajuan.',
          solution: 'Kutub menempuh sekitar 420 km dalam 44 tahun (9,55 km/tahun), sedangkan 180 km terakhir ditempuh dalam 10 tahun (18,00 km/tahun). Karena jarak per tahun pada 1984–1994 lebih besar, pendapat siswa tidak tepat. Selang yang berlangsung paling lama adalah 1831–1904 (73 tahun), meskipun kelajuannya paling kecil (0,68 km/tahun).',
          rubric: [
            { code: 'A1', text: 'Memilih 1984–1994 sebagai selang tercepat.' },
            { code: 'M1', text: 'Membandingkan kelajuan kedua selang dan mengenali 1831–1904 sebagai selang terlama.' }
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'Menaksir gerak selama 163 tahun',
      marks: 7,
      stem: 'Seorang peneliti ingin merangkum seluruh pengamatan dan membuat perkiraan untuk enam tahun sesudah 1994.',
      parts: [
        {
          label: 'a',
          marks: 4,
          prompt: 'Hitung perkiraan kelajuan rata-rata untuk 1831–1994 sampai dua angka di belakang koma. Mengapa menjumlahkan enam kelajuan lalu membaginya dengan enam memberi hasil berbeda?',
          answer: 'Sekitar 6,38 km/tahun. Selang yang lebih lama mendapat bobot waktu lebih besar.',
          principle: 'Kelajuan rata-rata seluruh pengamatan diperoleh dari jumlah jarak tiap selang dibagi jumlah waktunya.',
          solution: 'Jumlah jarak pada peta adalah 50 + 420 + 150 + 120 + 120 + 180 = 1.040 km. Waktu keseluruhan 1994 − 1831 = 163 tahun. Hasilnya 1.040 ÷ 163 ≈ 6,38 km/tahun. Dalam rata-rata biasa, selang 73 tahun diberi bobot sama dengan selang 10 tahun. Keduanya menyumbang waktu berbeda pada keseluruhan perjalanan.',
          rubric: [
            { code: 'A1', text: 'Menjumlahkan keenam jarak hingga memperoleh 1.040 km.' },
            { code: 'A1', text: 'Mendapatkan waktu total 163 tahun.' },
            { code: 'A1', text: 'Menghasilkan sekitar 6,38 km/tahun melalui pembagian.' },
            { code: 'M1', text: 'Menjelaskan bahwa rata-rata keseluruhan perlu memperhitungkan lama setiap selang.' }
          ]
        },
        {
          label: 'b',
          marks: 3,
          prompt: 'Andaikan kelajuan rata-rata 1984–1994 bertahan sampai tahun 2000. Perkirakan jarak yang ditempuh setelah pengamatan 1994. Apakah kelajuan itu cukup untuk menentukan lintang dan bujur tahun 2000? Jelaskan.',
          answer: 'Perkiraan jaraknya 108 km. Koordinat akhir memerlukan informasi arah gerak.',
          principle: 'Jarak diperoleh dengan mengalikan kelajuan dan waktu. Kelajuan hanya menyatakan seberapa cepat posisi berubah.',
          solution: 'Waktu dari 1994 ke 2000 adalah enam tahun. Dengan asumsi kelajuan tetap, jarak tempuhnya 18 × 6 = 108 km. Dari posisi awal yang sama, gerak sepanjang 108 km ke utara atau ke timur akan berakhir di koordinat yang berbeda. Nilai ini adalah perkiraan berdasarkan asumsi.',
          rubric: [
            { code: 'M1', text: 'Menggunakan selang enam tahun dan kelajuan 18 km/tahun.' },
            { code: 'A1', text: 'Menuliskan hasil perkiraan 108 km.' },
            { code: 'M1', text: 'Menjelaskan bahwa diperlukan arah atau lintasan untuk menentukan koordinat.' }
          ]
        }
      ]
    }
  ]
};
