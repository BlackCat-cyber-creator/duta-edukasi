/**
 * Paket Soal Terstruktur: Simulasi OSN-K Kebumian SMA — Paket 2
 * Sumber: Kurasi asli Tim Akademik Duta e-dukasi (10 Pilihan Ganda @ 1 poin + 5 Isian Numerik @ 3 poin = 25 poin).
 */
const OK_PG = [{ code: 'A1', text: 'Jawaban pilihan ganda tepat sesuai pembahasan.' }];

export default {
  id: 'osnk-kebumian-sma-simulasi-2',
  slug: 'osnk-kebumian-sma-simulasi-2',
  subject: 'olimpiade-kebumian',
  grade: 11,
  track: 'olimpiade-sma',
  accessTier: 'free',
  topic:
    'Simulasi OSN-K Kebumian SMA: siklus batuan, tektonik lempeng dan seismologi, atmosfer dan cuaca, arus laut dan pasang surut, serta musim dan fase Bulan',
  relatedChapterIds: [
    'ipa10-bab5-pemanasan-global-dan-fisika-iklim',
    'ipa11-bab4-fluida-statis-dan-dinamis',
    'ipa11-bab5-getaran-gelombang-dan-bunyi',
    'ipa12-bab6-fisika-modern-radioaktivitas-dan-digital'
  ],
  lang: 'id',
  langDisplay: 'ID',
  competition: 'OSN-K',
  title: 'Simulasi OSN-K Kebumian SMA \u2014 Paket 2',
  totalMarks: 25,
  instructions:
    'Paket simulasi ini terdiri atas 15 soal orisinal tingkat OSN-K Kebumian SMA: 10 soal Pilihan Ganda pada Bagian A (masing-masing bernilai 1 poin) dan 5 soal Isian Numerik pada Bagian B (masing-masing bernilai 3 poin; total 25 poin). Gunakan tetapan fisis standar yang tercantum pada masing-masing soal. Untuk soal Bagian B, tuliskan nilai numerik akhir dengan ketelitian satu angka di belakang koma.',
  source: {
    org: 'Tim Akademik Duta e-dukasi',
    file: 'original-curated-batch-12',
    license: 'Hak cipta materi kurasi asli Duta e-dukasi'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Bagian A: Soal Pilihan Ganda',
      marks: 10,
      stem: 'Pilihlah satu jawaban yang paling tepat untuk setiap soal berikut (nomor 1\u201310, masing-masing bernilai 1 poin).',
      parts: [
        {
          label: '1',
          marks: 1,
          prompt:
            'Batugamping yang terletak di sekitar intrusi magma mengalami pemanasan pada suhu tinggi tetapi tekanan relatif rendah. Batuan tersebut berubah menjadi batu pualam (marmer) yang berbutir kristalin. Proses perubahan batugamping menjadi marmer dalam siklus batuan disebut ....\n\nA. pelapukan kimia\nB. litifikasi\nC. metamorfisme\nD. peleburan parsial\nE. kristalisasi fraksinasi',
          answer: 'C. metamorfisme',
          principle:
            'Siklus batuan mencakup proses pelapukan, erosi, litifikasi, metamorfisme, dan peleburan; metamorfisme mengubah mineralogi dan tekstur batuan padat akibat perubahan suhu dan tekanan tanpa melelehkannya.',
          solution:
            'Batugamping tersusun terutama atas mineral kalsit ($\\mathrm{CaCO_3}$). Ketika terkena panas magma pada suhu tinggi dan tekanan rendah di sekitar intrusi, kalsit mengalami rekristalisasi menjadi butiran yang lebih besar dan saling mengunci tanpa melewati fase cair. Batuan metamorf yang terbentuk adalah marmer (batu pualam).\n\nProses ini bukan pelapukan karena tidak terjadi penghancuran oleh air atau udara, bukan litifikasi karena tidak ada pengendapan sedimen baru, dan bukan peleburan karena batuan tidak berubah menjadi magma. Dengan demikian, proses yang tepat adalah metamorfisme kontak.',
          rubric: OK_PG
        },
        {
          label: '2',
          marks: 1,
          prompt:
            'Palung Jawa terbentuk di lepas pantai selatan Jawa akibat pertemuan Lempeng Indo-Australia dengan Lempeng Eurasia. Jenis batas lempeng dan gejala geologi yang khas pada zona tersebut adalah ....\n\nA. divergen; terbentuk punggungan tengah samudra dan kerak baru\nB. transform; terjadi geseran mendatar tanpa aktivitas vulkanik\nC. divergen; terbentuk rift benua dan danau tektonik\nD. konvergen; terjadi subduksi, busur vulkanik, dan gempa dalam\nE. transform; terbentuk palung samudra yang sangat dalam',
          answer: 'D. konvergen; terjadi subduksi, busur vulkanik, dan gempa dalam',
          principle:
            'Batas lempeng konvergen terjadi ketika dua lempeng saling mendekat; lempeng samudra yang lebih padat menunjam ke bawah lempeng benua atau samudra lain sehingga membentuk zona subduksi.',
          solution:
            'Lempeng Indo-Australia bergerak ke utara dan bertabrakan dengan Lempeng Eurasia. Karena litosfer samudra lebih padat, lempeng Indo-Australia menunjam di bawah Lempeng Eurasia membentuk **zona subduksi**. Gejala yang khas meliputi palung laut dalam (Palung Jawa), busur vulkanik di belakang palung (deretan gunung api Jawa), serta gempa bumi dangkal hingga dalam di sepanjang bidang penunjaman.\n\nOpsi lain menggambarkan batas divergen (punggungan tengah samudra atau rift) atau transform (sesar geser), yang tidak sesuai dengan geometri Palung Jawa.',
          rubric: OK_PG
        },
        {
          label: '3',
          marks: 1,
          prompt:
            'Salah satu bukti utama teori pemekaran lantai samudra (*seafloor spreading*) adalah ....\n\nA. umur batuan dasar semakin muda ketika menjauhi punggungan tengah samudra\nB. pola anomali magnetik yang simetris terhadap punggungan tengah samudra\nC. ketebalan sedimen yang sama di seluruh cekungan samudra\nD. suhu batuan dasar yang semakin tinggi ketika menjauhi punggungan\nE. fosil hewan darat yang ditemukan di semua lantai samudra',
          answer: 'B. pola anomali magnetik yang simetris terhadap punggungan tengah samudra',
          principle:
            'Pemekaran lantai samudra menghasilkan kerak baru di punggungan dan merekam pembalikan medan magnet Bumi secara bergantian; karena kerak bergerak simetris ke kedua sisi, pola anomali magnetiknya juga simetris.',
          solution:
            'Ketika magma naik di punggungan tengah samudra dan membeku, mineral magnetik di dalamnya merekam arah medan magnet Bumi pada saat itu. Karena medan magnet Bumi mengalami pembalikan periodik, kerak yang terbentuk pada waktu berbeda memiliki arah magnetisasi berbeda. Kerak baru terus bergerak menjauhi punggungan ke kedua arah dengan kecepatan yang relatif sama, sehingga dihasilkan **pola anomali magnetik bergaris-garis yang simetris** terhadap sumbu punggungan.\n\nOpsi A salah karena umur batuan justru semakin tua menjauhi punggungan; opsi C dan D tidak sesuai dengan data geofisika; opsi E tidak berkaitan dengan pemekaran lantai samudra.',
          rubric: OK_PG
        },
        {
          label: '4',
          marks: 1,
          prompt:
            'Di sebuah stasiun pada permukaan laut, tekanan udara terukur $1010\\ \\text{hPa}$. Dengan pendekatan bahwa tekanan berkurang $1\\ \\text{hPa}$ setiap kenaikan $8\\ \\text{m}$, tekanan udara di sebuah bukit pada ketinggian $800\\ \\text{m}$ di atas permukaan laut adalah ....\n\nA. $850\\ \\text{hPa}$\nB. $880\\ \\text{hPa}$\nC. $910\\ \\text{hPa}$\nD. $940\\ \\text{hPa}$\nE. $970\\ \\text{hPa}$',
          answer: 'C. $910\\ \\text{hPa}$',
          principle:
            'Di lapisan troposfer bawah, tekanan udara berkurang secara hampir linear terhadap ketinggian; dengan laju penurunan yang diberikan, penurunan tekanan sebanding dengan ketinggian.',
          solution:
            'Banyaknya penurunan tekanan setiap $8\\ \\text{m}$ adalah $1\\ \\text{hPa}$, sehingga untuk ketinggian $800\\ \\text{m}$:\n$$\\Delta P = \\frac{800}{8} \\times 1\\ \\text{hPa} = 100\\ \\text{hPa}.$$\n\nTekanan di bukit adalah:\n$$P = 1010 - 100 = 910\\ \\text{hPa}.$$\n\nJadi tekanan udara di bukit tersebut sekitar $910\\ \\text{hPa}$.',
          rubric: OK_PG
        },
        {
          label: '5',
          marks: 1,
          prompt:
            'Sebuah parsel udara di permukaan laut bersuhu $25{,}0\\,^\\circ\\mathrm{C}$ dengan titik embun $15{,}0\\,^\\circ\\mathrm{C}$. Jika laju penurunan suhu adiabatik kering adalah $10\\,^\\circ\\mathrm{C/km}$ dan laju penurunan titik embun terhadap ketinggian adalah $2\\,^\\circ\\mathrm{C/km}$, parsel tersebut mencapai ketinggian kondensasi (LCL) pada ketinggian ....\n\nA. $0{,}50\\ \\text{km}$\nB. $0{,}75\\ \\text{km}$\nC. $1{,}00\\ \\text{km}$\nD. $1{,}25\\ \\text{km}$\nE. $1{,}50\\ \\text{km}$',
          answer: 'D. $1{,}25\\ \\text{km}$',
          principle:
            'Parsel udara naik secara adiabatik kering hingga suhunya sama dengan titik embun. Selisih suhu-titik embun menyempit dengan laju $\\Gamma_d - \\Gamma_{Td}$, sehingga $h_{\\text{LCL}} = \\frac{T - T_d}{\\Gamma_d - \\Gamma_{Td}}$.',
          solution:
            'Selisih awal suhu dan titik embun adalah:\n$$T - T_d = 25{,}0 - 15{,}0 = 10{,}0\\,^\\circ\\mathrm{C}.$$\n\nSetiap kenaikan $1\\ \\text{km}$, suhu turun $10\\,^\\circ\\mathrm{C}$ sedangkan titik embun turun $2\\,^\\circ\\mathrm{C}$, sehingga selisihnya menyempit sebesar:\n$$10 - 2 = 8\\,^\\circ\\mathrm{C/km}.$$\n\nKetinggian LCL adalah:\n$$h_{\\text{LCL}} = \\frac{10{,}0}{8} = 1{,}25\\ \\text{km}.$$',
          rubric: OK_PG
        },
        {
          label: '6',
          marks: 1,
          prompt:
            'Gaya pembangkit pasang surut Bulan dianggap tiga kali gaya pembangkit pasang surut Matahari. Perbandingan tunggang pasang saat pasang perbani (*neap tide*) terhadap tunggang pasang saat pasang purnama (*spring tide*) adalah ....\n\nA. $0{,}25$\nB. $0{,}50$\nC. $0{,}75$\nD. $1{,}00$\nE. $2{,}00$',
          answer: 'B. $0{,}50$',
          principle:
            'Saat pasang purnama, tonjolan pasang Bulan dan Matahari saling menguatkan (amplitudo $A_B + A_M$); saat pasang perbani keduanya saling melemahkan karena tegak lurus (amplitudo $A_B - A_M$).',
          solution:
            'Misalkan amplitudo pasang akibat Matahari adalah $S$. Karena amplitudo Bulan tiga kali Matahari, $B = 3S$.\n\nSaat pasang purnama, kedua komponen sefase sehingga amplitudo gabungannya:\n$$A_{\\text{purnama}} = B + S = 4S.$$\n\nSaat pasang perbani, kedua komponen tegak lurus sehingga amplitudo gabungannya:\n$$A_{\\text{perbani}} = B - S = 2S.$$\n\nPerbandingan tunggang pasang perbani terhadap purnama:\n$$\\frac{A_{\\text{perbani}}}{A_{\\text{purnama}}} = \\frac{2S}{4S} = 0{,}50.$$',
          rubric: OK_PG
        },
        {
          label: '7',
          marks: 1,
          prompt:
            'Angin permukaan bertiup ke arah utara di belahan bumi utara. Akibat transpor Ekman pada lapisan permukaan laut, arah perpindahan bersih massa air permukaan adalah ....\n\nA. ke timur, tegak lurus terhadap arah angin\nB. ke barat, tegak lurus terhadap arah angin\nC. ke utara, searah dengan arah angin\nD. ke selatan, berlawanan dengan arah angin\nE. ke tenggara, membentuk sudut $45^\\circ$ terhadap angin',
          answer: 'A. ke timur, tegak lurus terhadap arah angin',
          principle:
            'Transpor Ekman di lapisan permukaan menghasilkan perpindahan bersih massa air sebesar $90^\\circ$ terhadap arah angin: ke kanan di belahan bumi utara dan ke kiri di belahan bumi selatan.',
          solution:
            'Di belahan bumi utara, gaya Coriolis membelokkan gerak air ke kanan arah angin. Pada lapisan Ekman, pengaruh angin berkurang terhadap kedalaman dan arah arus berputar membentuk spiral; integrasi seluruh lapisan menghasilkan transpor bersih massa air yang tegak lurus terhadap arah angin, yaitu $90^\\circ$ ke kanan.\n\nAngin bertiup ke utara, sehingga arah $90^\\circ$ ke kanan adalah **ke timur**. Jadi massa air permukaan bergerak ke timur, tegak lurus terhadap arah angin.',
          rubric: OK_PG
        },
        {
          label: '8',
          marks: 1,
          prompt:
            'Pada tanggal 21 Juni, Matahari berada tepat di atas titik balik utara (deklinasi $+23{,}5^\\circ$). Bagi pengamat di belahan bumi selatan, peristiwa tersebut menandai ....\n\nA. awal musim panas dengan siang terpanjang\nB. awal musim gugur dengan siang dan malam sama panjang\nC. awal musim semi dengan siang mulai memanjang\nD. awal musim dingin dengan siang terpanjang\nE. awal musim dingin dengan siang terpendek',
          answer: 'E. awal musim dingin dengan siang terpendek',
          principle:
            'Kemiringan sumbu rotasi Bumi menyebabkan belahan bumi utara dan selatan mengalami musim yang berlawanan; saat Matahari berada di titik balik utara, belahan bumi selatan menerima penyinaran paling miring.',
          solution:
            'Pada 21 Juni, belahan bumi utara condong ke arah Matahari sehingga mengalami solstis Juni (awal musim panas dengan siang terpanjang). Sebaliknya, belahan bumi selatan condong menjauhi Matahari sehingga mengalami **awal musim dingin** dengan **siang terpendek** dan malam terpanjang.\n\nOpsi D salah karena pada awal musim dingin di belahan bumi selatan, siang justru paling pendek, bukan paling panjang.',
          rubric: OK_PG
        },
        {
          label: '9',
          marks: 1,
          prompt:
            'Seorang pengamat melihat Bulan tepat berada di meridian langit pada pukul $06{.}00$ waktu lokal. Fase Bulan yang paling sesuai dengan posisi tersebut adalah ....\n\nA. bulan baru\nB. kuartir pertama\nC. bulan purnama\nD. kuartir akhir\nE. bulan sabit muda',
          answer: 'D. kuartir akhir',
          principle:
            'Fase Bulan bergantung pada sudut elongasi Bulan–Matahari. Pada fase kuartir akhir, Bulan terbit sekitar tengah malam, berkulminasi sekitar pukul 06.00, dan terbenam sekitar tengah hari.',
          solution:
            'Pada fase **kuartir akhir**, Bulan berada $90^\\circ$ di sebelah barat Matahari. Akibatnya Bulan terbit sekitar pukul 00.00, mencapai meridian sekitar pukul 06.00, dan terbenam sekitar pukul 12.00.\n\nSebagai pembanding: bulan baru berkulminasi sekitar pukul 12.00, kuartir pertama sekitar pukul 18.00, dan bulan purnama sekitar pukul 00.00. Jadi posisi Bulan di meridian pada pukul 06.00 sesuai dengan fase kuartir akhir.',
          rubric: OK_PG
        },
        {
          label: '10',
          marks: 1,
          prompt:
            'Pengukuran GPS menunjukkan dua titik pada lempeng yang sama terpisah $100\\ \\text{km}$ dan saling menjauh dengan laju relatif $50\\ \\text{mm/tahun}$. Dengan menganggap laju tersebut konstan, waktu yang diperlukan agar jarak kedua titik menjadi dua kali lipat adalah ....\n\nA. $0{,}5\\ \\text{juta tahun}$\nB. $2{,}0\\ \\text{juta tahun}$\nC. $4{,}0\\ \\text{juta tahun}$\nD. $8{,}0\\ \\text{juta tahun}$\nE. $20{,}0\\ \\text{juta tahun}$',
          answer: 'B. $2{,}0\\ \\text{juta tahun}$',
          principle:
            'Laju pemisahan konstan berarti pertambahan jarak $\\Delta x$ memenuhi $\\Delta x = v\\,t$; waktu untuk menambah jarak sebesar $100\\ \\text{km}$ dihitung setelah menyamakan satuan.',
          solution:
            'Agar jarak menjadi dua kali lipat, kedua titik harus bertambah jauh sebesar:\n$$\\Delta x = 100\\ \\text{km} = 100\\,000\\ \\text{m} = 10^8\\ \\text{mm}.$$\n\nDengan laju $v = 50\\ \\text{mm/tahun}$:\n$$t = \\frac{\\Delta x}{v} = \\frac{10^8\\ \\text{mm}}{50\\ \\text{mm/tahun}} = 2 \\times 10^6\\ \\text{tahun}.$$\n\nJadi waktu yang diperlukan adalah $2{,}0$ juta tahun.',
          rubric: OK_PG
        }
      ]
    },
    {
      no: 2,
      title: 'Bagian B: Soal Isian Numerik',
      marks: 15,
      stem: 'Selesaikan kelima soal berikut dan tuliskan hasil numerik akhirnya dengan ketelitian satu angka di belakang koma (nomor 11\u201315, masing-masing bernilai 3 poin).',
      parts: [
        {
          label: '11',
          marks: 3,
          prompt:
            'Selisih waktu tiba gelombang primer ($P$) dan gelombang sekunder ($S$) pada sebuah seismogram adalah $20\\ \\text{s}$. Jika cepat rambat rata-rata gelombang $P$ adalah $6{,}0\\ \\text{km/s}$ dan gelombang $S$ adalah $4{,}0\\ \\text{km/s}$ pada lintasan yang sama, tentukan jarak episentrum gempa dari stasiun seismograf dalam kilometer.',
          answer: '$240$',
          principle:
            'Selisih waktu tiba gelombang $S$ dan $P$ memenuhi $\\Delta t = d\\left(\\frac{1}{v_S} - \\frac{1}{v_P}\\right)$, sehingga $d = \\frac{\\Delta t\\, v_P\\, v_S}{v_P - v_S}$.',
          solution:
            'Susun persamaan selisih waktu tiba:\n$$\\Delta t = \\frac{d}{v_S} - \\frac{d}{v_P} = d\\left(\\frac{v_P - v_S}{v_P v_S}\\right).$$\n\nSelesaikan untuk $d$:\n$$d = \\frac{\\Delta t\\, v_P\\, v_S}{v_P - v_S}.$$\n\nSubstitusi $\\Delta t = 20\\ \\text{s}$, $v_P = 6{,}0\\ \\text{km/s}$, dan $v_S = 4{,}0\\ \\text{km/s}$:\n$$d = \\frac{20 \\times 6{,}0 \\times 4{,}0}{6{,}0 - 4{,}0} = \\frac{480}{2{,}0} = 240\\ \\text{km}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menyusun hubungan selisih waktu tiba $\\Delta t = d(1/v_S - 1/v_P)$.'
            },
            {
              code: 'M1',
              text: 'Menyelesaikan persamaan menjadi $d = \\Delta t\\, v_P v_S/(v_P - v_S)$ dan mensubstitusi data.'
            },
            {
              code: 'A1',
              text: 'Memperoleh jarak episentrum $d = 240\\ \\text{km}$.'
            }
          ]
        },
        {
          label: '12',
          marks: 3,
          prompt:
            'Pada suhu $30\\,^\\circ\\mathrm{C}$, tekanan uap jenuh air adalah $42{,}4\\ \\text{hPa}$. Jika kelembapan relatif udara saat itu $60\\%$, tentukan defisit tekanan uap (*vapor pressure deficit*) udara tersebut dalam hPa dengan ketelitian satu angka di belakang koma.',
          answer: '$17.0$',
          principle:
            'Tekanan uap aktual adalah $e = \\text{RH} \\times e_s$, sedangkan defisit tekanan uap adalah selisih antara tekanan uap jenuh dan tekanan uap aktual, $\\text{VPD} = e_s - e$.',
          solution:
            'Hitung tekanan uap aktual:\n$$e = 0{,}60 \\times 42{,}4 = 25{,}44\\ \\text{hPa}.$$\n\nDefisit tekanan uapnya:\n$$\\text{VPD} = e_s - e = 42{,}4 - 25{,}44 = 16{,}96\\ \\text{hPa}.$$\n\nDengan ketelitian satu angka di belakang koma:\n$$\\text{VPD} \\approx 17{,}0\\ \\text{hPa}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menghitung tekanan uap aktual $e = 0{,}60 \\times 42{,}4 = 25{,}44\\ \\text{hPa}$.'
            },
            {
              code: 'M1',
              text: 'Menyusun defisit tekanan uap sebagai $e_s - e$.'
            },
            {
              code: 'A1',
              text: 'Memperoleh $\\text{VPD} \\approx 17{,}0\\ \\text{hPa}$.'
            }
          ]
        },
        {
          label: '13',
          marks: 3,
          prompt:
            'Analisis isotop pada sebuah batuan beku menunjukkan bahwa $25\\%$ dari isotop induk radioaktif masih tersisa, sedangkan sisanya telah meluruh menjadi isotop anak. Jika waktu paruh isotop tersebut $1{,}25$ miliar tahun, tentukan umur batuan tersebut dalam miliar tahun dengan ketelitian satu angka di belakang koma.',
          answer: '$2.5$',
          principle:
            'Peluruhan radioaktif memenuhi $\\frac{N}{N_0} = \\left(\\frac{1}{2}\\right)^{t/t_{1/2}}$, sehingga banyaknya waktu paruh dapat ditentukan dari fraksi induk yang tersisa.',
          solution:
            'Fraksi isotop induk yang tersisa adalah $N/N_0 = 0{,}25 = \\frac{1}{4}$. Karena:\n$$\\frac{1}{4} = \\left(\\frac{1}{2}\\right)^2,$$\nmaka telah berlalu $2$ waktu paruh.\n\nUmur batuan:\n$$t = 2 \\times 1{,}25 = 2{,}50\\ \\text{miliar tahun}.$$\n\nDengan ketelitian satu angka di belakang koma, umurnya $2{,}5$ miliar tahun.',
          rubric: [
            {
              code: 'B1',
              text: 'Mengenali bahwa $25\\%$ induk tersisa setara dengan $\\left(\\frac{1}{2}\\right)^2$.'
            },
            {
              code: 'M1',
              text: 'Menyimpulkan bahwa telah berlalu $2$ waktu paruh.'
            },
            {
              code: 'A1',
              text: 'Menghitung umur $t = 2 \\times 1{,}25 = 2{,}5$ miliar tahun.'
            }
          ]
        },
        {
          label: '14',
          marks: 3,
          prompt:
            'Pada saat solstis Juni, deklinasi Matahari adalah $+23{,}5^\\circ$. Tentukan altitudo Matahari pada tengah hari lokal bagi pengamat di lintang $40^\\circ\\ \\text{LU}$ (dalam derajat, satu angka di belakang koma).',
          answer: '$73.5$',
          principle:
            'Altitudo Matahari saat kulminasi (tengah hari lokal) memenuhi $h = 90^\\circ - |\\phi - \\delta|$, dengan $\\phi$ lintang pengamat dan $\\delta$ deklinasi Matahari.',
          solution:
            'Untuk pengamat di $\\phi = +40^\\circ$ dan Matahari berdeklinasi $\\delta = +23{,}5^\\circ$, jarak zenitnya adalah:\n$$z = |\\phi - \\delta| = |40^\\circ - 23{,}5^\\circ| = 16{,}5^\\circ.$$\n\nAltitudo Matahari pada tengah hari:\n$$h = 90^\\circ - z = 90^\\circ - 16{,}5^\\circ = 73{,}5^\\circ.$$\n\nJadi Matahari berada pada ketinggian $73{,}5^\\circ$ di atas horizon utara.',
          rubric: [
            {
              code: 'B1',
              text: 'Menggunakan hubungan $h = 90^\\circ - |\\phi - \\delta|$ untuk kulminasi Matahari.'
            },
            {
              code: 'M1',
              text: 'Menghitung jarak zenit $z = |40^\\circ - 23{,}5^\\circ| = 16{,}5^\\circ$.'
            },
            {
              code: 'A1',
              text: 'Memperoleh altitudo $h = 73{,}5^\\circ$.'
            }
          ]
        },
        {
          label: '15',
          marks: 3,
          prompt:
            'Bulan baru terjadi pada suatu tanggal. Dengan menggunakan periode sinodis Bulan rata-rata $29{,}53$ hari, tentukan selang waktu dari fase bulan baru hingga fase bulan purnama berikutnya dalam hari dengan ketelitian satu angka di belakang koma.',
          answer: '$14.8$',
          principle:
            'Dari bulan baru ke bulan purnama, Bulan menempuh setengah putaran fase, yaitu setengah dari periode sinodis.',
          solution:
            'Periode sinodis adalah waktu yang diperlukan Bulan untuk kembali ke fase yang sama, yaitu $29{,}53$ hari. Dari bulan baru ke bulan purnama, sudut elongasi berubah dari $0^\\circ$ menjadi $180^\\circ$, sehingga ditempuh setengah siklus:\n$$t = \\frac{29{,}53}{2} = 14{,}765\\ \\text{hari}.$$\n\nDengan ketelitian satu angka di belakang koma:\n$$t \\approx 14{,}8\\ \\text{hari}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Mengenali bahwa bulan baru ke bulan purnama adalah setengah periode sinodis.'
            },
            {
              code: 'M1',
              text: 'Menghitung $29{,}53/2 = 14{,}765$ hari.'
            },
            {
              code: 'A1',
              text: 'Membulatkan hasil menjadi $14{,}8$ hari.'
            }
          ]
        }
      ]
    }
  ]
};
