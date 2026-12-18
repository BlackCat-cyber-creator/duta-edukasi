import { bab, dasar, sedang, tantangan } from '../author.js';

export default bab({
  grade: 11,
  number: 3,
  slug: 'sistem-gerak-sirkulasi-dan-pencernaan',
  title: 'Sistem Gerak, Sirkulasi Darah, dan Pencernaan',
  element: 'Pemahaman Biologi: mekanisme kontraksi otot, komponen darah dan siklus jantung, serta enzim dan penyerapan nutrisi pencernaan',
  summary: {
    overview: 'Sistem gerak, sirkulasi, dan pencernaan bekerja terpadu menyediakan energi serta menggerakkan tubuh manusia. Bab ini membahas tulang, sendi, dan mekanisme kontraksi otot menurut teori filamen geser, komponen darah, golongan darah, struktur jantung dan peredaran ganda, hingga proses pencernaan kimiawi oleh berbagai enzim dan penyerapan nutrisi di usus halus, lengkap dengan perhitungan curah jantung, tekanan arteri rerata, dan energi nutrisi.',
    coreConcepts: [
      'Tulang, Sendi, dan Otot: Rangka dewasa terdiri atas 206 tulang (aksial dan apendikular). Sendi dibedakan menjadi sendi mati, sendi kaku, dan sendi gerak (engsel, putar, pelana, peluru). Otot hanya dapat menarik sehingga bekerja berpasangan secara antagonis, misalnya biseps (fleksor) dan triseps (ekstensor). Gangguan meliputi osteoporosis, rakitis, skoliosis, kifosis, dan lordosis.',
      'Mekanisme Kontraksi Otot: Menurut teori filamen geser, ion Ca²⁺ membuka sisi pengikatan pada aktin sehingga kepala miosin dapat mengikat aktin dan menariknya menggunakan energi ATP. Filamen aktin bergeser ke tengah sarkomer dan sarkomer memendek tanpa perubahan panjang filamen itu sendiri.',
      'Darah dan Golongan Darah: Darah terdiri atas plasma (sekitar 55 persen), eritrosit (hemoglobin pengangkut O₂), leukosit (pertahanan), dan trombosit (pembekuan). Sistem ABO ditentukan aglutinogen pada eritrosit dan aglutinin pada plasma; golongan AB tidak memiliki aglutinin sehingga penerima universal, golongan O tidak memiliki aglutinogen sehingga donor universal.',
      'Jantung dan Peredaran Darah: Jantung memiliki empat ruang: atrium kanan dan kiri serta ventrikel kanan dan kiri, dengan katup trikuspid, bikuspid, dan semilunar. Peredaran darah manusia ganda dan tertutup: sirkulasi paru (ventrikel kanan, paru, atrium kiri) dan sirkulasi sistemik (ventrikel kiri, seluruh tubuh, atrium kanan). Curah jantung dan tekanan darah mencerminkan kinerja jantung.',
      'Pencernaan Kimiawi dan Penyerapan: Amilase ludah mulai mencerna pati di mulut; pepsin dengan HCl mencerna protein di lambung; empedu mengemulsi lemak, sedangkan lipase, amilase, dan tripsin pankreas bekerja di usus halus. Glukosa dan asam amino diserap vili ke kapiler darah, sedangkan asam lemak dan gliserol diserap ke pembuluh kil. Usus besar menyerap air dan membentuk feses.',
      'Energi Nutrisi dan Organ Penunjang: Karbohidrat dan protein menyediakan sekitar 4 kkal per gram, sedangkan lemak sekitar 9 kkal per gram. Hati memproduksi empedu, menyimpan glikogen, dan menetralkan racun, sedangkan pankreas menghasilkan enzim pencernaan serta insulin dan glukagon.'
    ],
    keyFormulas: [
      { label: 'Curah Jantung', formula: 'CO = HR \\times SV' },
      { label: 'Tekanan Arteri Rerata', formula: 'MAP \\approx P_d + \\dfrac{P_s - P_d}{3}' },
      { label: 'Energi Nutrisi', formula: 'E\\,(\\text{kkal}) = 4K + 4P + 9L' },
      { label: 'Jalur Peredaran Darah Ganda', formula: '\\text{atrium ka.} \\to \\text{ventrikel ka.} \\to \\text{paru} \\to \\text{atrium ki.} \\to \\text{ventrikel ki.} \\to \\text{aorta}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung curah jantung',
        problem: 'Denyut jantung seseorang 75 kali per menit dan isi sekuncup 70 mL. Berapa curah jantungnya per menit?',
        solution: 'CO = HR × SV = 75 × 70 = 5.250 mL/menit = 5,25 L/menit.'
      },
      {
        title: 'Menghitung tekanan arteri rerata',
        problem: 'Tekanan darah seseorang 120/80 mmHg. Hitung tekanan arteri rerata (MAP).',
        solution: 'MAP ≈ 80 + (120 - 80) / 3 = 80 + 13,3 = 93,3 mmHg.'
      },
      {
        title: 'Menghitung energi makanan',
        problem: 'Sepiring makanan mengandung 50 g karbohidrat, 20 g protein, dan 10 g lemak. Berapa energi totalnya?',
        solution: 'E = (4 × 50) + (4 × 20) + (9 × 10) = 200 + 80 + 90 = 370 kkal.'
      }
    ],
    misconceptions: [
      'Mengira semua arteri membawa darah kaya oksigen dan semua vena membawa darah miskin oksigen. Arteri pulmonalis membawa darah miskin O₂, sedangkan vena pulmonalis membawa darah kaya O₂.',
      'Menganggap otot dapat mendorong tulang. Otot hanya dapat menarik (kontraksi) sehingga untuk gerak berlawanan diperlukan otot antagonis.',
      'Menganggap lambung adalah tempat penyerapan utama. Sebagian besar penyerapan nutrisi terjadi di usus halus yang memiliki vili dan mikrovili.',
      'Mengira empedu mengandung enzim pencernaan lemak. Empedu hanya mengemulsi lemak (menjadi butiran kecil); pemecahan kimiawinya dilakukan enzim lipase.'
    ],
    tutorTip: 'Untuk soal perhitungan jantung, jaga satuan: HR dalam kali per menit dan SV dalam mL. Untuk soal enzim pencernaan, buat tabel tiga kolom: organ, enzim, substrat dan produk, lalu telusuri jalur makanan dari mulut sampai usus besar.'
  },
  questions: [
    dasar(
      'Sendi bahu yang memungkinkan gerakan ke segala arah termasuk sendi...',
      ['engsel', 'peluru', 'putar', 'pelana'],
      'B',
      'Sendi ini berbentuk bola dan mangkuk.',
      '**Konsep:** Sendi sinovial dikelompokkan berdasarkan bentuk permukaan tulang dan arah gerakan yang dimungkinkan, antara lain sendi engsel, putar, pelana, dan peluru.\n\n**Analisis:** Sendi peluru memiliki ujung tulang berbentuk bola yang masuk ke mangkuk pada tulang lain, sehingga memungkinkan gerakan ke segala arah (fleksi, ekstensi, abduksi, adduksi, dan rotasi). Contohnya sendi bahu dan sendi pinggul. Sendi engsel hanya memungkinkan gerakan satu arah (misalnya siku), sendi putar memungkinkan gerakan berputar (misalnya sendi leher), dan sendi pelana memungkinkan gerakan dua arah (misalnya ibu jari).\n\n**Kesimpulan:** Sendi bahu yang memungkinkan gerakan ke segala arah termasuk sendi peluru.'
    ),
    dasar(
      'Otot antagonis bagi otot biseps yang bekerja saat lengan diluruskan adalah...',
      ['brakialis', 'deltoid', 'triseps', 'latissimus dorsi'],
      'C',
      'Fleksor dan ekstensor bekerja berlawanan.',
      '**Konsep:** Otot bekerja secara antagonis, yaitu ketika satu otot berkontraksi, otot lain berelaksasi untuk menggerakkan tulang ke arah berlawanan.\n\n**Analisis:** Otot biseps adalah fleksor yang berkontraksi saat lengan ditekuk (fleksi). Otot yang bekerja berlawanan untuk meluruskan lengan (ekstensi) adalah triseps, yang merupakan ekstensor. Saat lengan diluruskan, triseps berkontraksi dan biseps berelaksasi. Brakialis dan deltoid membantu gerakan lengan tetapi bukan antagonis utama biseps, sedangkan latissimus dorsi menggerakkan lengan ke belakang pada sendi bahu.\n\n**Kesimpulan:** Otot antagonis bagi biseps saat lengan diluruskan adalah triseps.'
    ),
    dasar(
      'Komponen darah yang mengangkut oksigen karena mengandung hemoglobin adalah...',
      ['eritrosit', 'leukosit', 'trombosit', 'plasma darah'],
      'A',
      'Sel ini berwarna merah dan tidak berinti pada manusia dewasa.',
      '**Konsep:** Darah tersusun atas plasma darah dan sel-sel darah, yaitu eritrosit, leukosit, dan trombosit. Masing-masing memiliki fungsi utama yang berbeda.\n\n**Analisis:** Eritrosit (sel darah merah) mengandung hemoglobin, yaitu protein yang mengikat oksigen secara reversibel untuk diangkut dari paru-paru ke seluruh jaringan tubuh. Eritrosit manusia dewasa tidak berinti dan berjumlah paling banyak dalam darah. Leukosit berperan dalam sistem kekebalan tubuh, trombosit berperan dalam pembekuan darah, dan plasma darah mengangkut zat terlarut seperti nutrisi, hormon, dan sisa metabolisme.\n\n**Kesimpulan:** Komponen darah yang mengangkut oksigen karena mengandung hemoglobin adalah eritrosit.'
    ),
    dasar(
      'Ruang jantung yang memompa darah kaya oksigen ke seluruh tubuh melalui aorta adalah...',
      ['atrium kanan', 'atrium kiri', 'ventrikel kanan', 'ventrikel kiri'],
      'D',
      'Ruang ini berdinding paling tebal.',
      '**Konsep:** Jantung manusia memiliki empat ruang, yaitu atrium kanan, atrium kiri, ventrikel kanan, dan ventrikel kiri. Ventrikel memompa darah keluar dari jantung.\n\n**Analisis:** Ventrikel kiri menerima darah kaya oksigen dari atrium kiri yang baru kembali dari paru-paru, lalu memompanya ke aorta untuk diedarkan ke seluruh tubuh (sirkulasi sistemik). Dinding ventrikel kiri paling tebal karena harus melawan tekanan yang tinggi. Ventrikel kanan justru memompa darah miskin oksigen ke arteri pulmonalis menuju paru-paru, sedangkan atrium berfungsi menerima darah dari vena.\n\n**Kesimpulan:** Ruang jantung yang memompa darah kaya oksigen ke seluruh tubuh melalui aorta adalah ventrikel kiri.'
    ),
    dasar(
      'Pencernaan karbohidrat pertama kali terjadi di mulut oleh enzim...',
      ['pepsin', 'lipase', 'amilase ludah', 'tripsin'],
      'C',
      'Enzim ini mengubah pati menjadi maltosa.',
      '**Konsep:** Pencernaan kimiawi karbohidrat dimulai di mulut dengan bantuan enzim amilase yang terdapat dalam air ludah.\n\n**Analisis:** Amilase ludah (ptialin) bekerja pada pH netral di mulut untuk menghidrolisis pati (amilum) menjadi maltosa dan oligosakarida sederhana. Enzim ini bekerja optimal pada suhu tubuh dan dinonaktifkan oleh asam lambung setelah makanan ditelan. Pepsin dan tripsin adalah enzim protease yang mencerna protein, sedangkan lipase mencerna lemak.\n\n**Kesimpulan:** Pencernaan karbohidrat pertama kali terjadi di mulut oleh enzim amilase ludah.'
    ),
    sedang(
      'Cairan empedu berperan dalam pencernaan dengan cara...',
      ['memecah protein menjadi asam amino', 'mengubah pati menjadi maltosa', 'mengubah glukosa menjadi glikogen', 'mengemulsikan lemak menjadi butiran kecil agar mudah dicerna lipase'],
      'D',
      'Empedu tidak mengandung enzim pencernaan.',
      '**Konsep:** Empedu adalah cairan yang dihasilkan hati, disimpan di kantong empedu, dan dialirkan ke duodenum. Empedu tidak mengandung enzim pencernaan, tetapi mengandung garam empedu yang berperan dalam pencernaan lemak.\n\n**Analisis:** Garam empedu bersifat amfifilik sehingga dapat mengemulsikan lemak besar menjadi butiran-butiran lemak kecil yang terdispersi dalam air. Emulsifikasi memperbesar luas permukaan lemak sehingga enzim lipase dari pankreas dapat bekerja lebih efektif menghidrolisis trigliserida menjadi asam lemak dan gliserol. Memecah protein adalah fungsi pepsin dan tripsin, mengubah pati adalah fungsi amilase, dan mengubah glukosa menjadi glikogen adalah fungsi hati.\n\n**Kesimpulan:** Cairan empedu mengemulsikan lemak menjadi butiran kecil agar mudah dicerna lipase.'
    ),
    sedang(
      'Hasil pencernaan yang diserap oleh vili usus halus mengikuti jalur...',
      ['seluruhnya masuk ke kapiler darah', 'asam lemak dan gliserol ke pembuluh kil, sedangkan glukosa dan asam amino ke kapiler darah', 'glukosa ke pembuluh kil, sedangkan asam lemak ke kapiler darah', 'seluruhnya diserap di lambung lalu masuk ke jantung'],
      'B',
      'Lemak diserap lewat pembuluh limfa di dalam vili.',
      '**Konsep:** Vili usus halus memiliki kapiler darah dan pembuluh kil (pembuluh limfa) untuk menyerap hasil pencernaan. Jenis zat menentukan jalur penyerapannya.\n\n**Analisis:** Glukosa dan asam amino bersifat larut dalam air sehingga diserap ke dalam kapiler darah vili, lalu masuk ke vena porta menuju hati. Asam lemak dan gliserol bersifat tidak larut air dan setelah diserap sel epitel usus dibentuk lagi menjadi lemak (kilomikron) lalu masuk ke pembuluh kil (pembuluh limfa) di dalam vili. Dari sistem limfa, lemak akhirnya masuk ke peredaran darah melalui vena subklavia. Penyerapan utama terjadi di usus halus, bukan di lambung.\n\n**Kesimpulan:** Asam lemak dan gliserol masuk ke pembuluh kil, sedangkan glukosa dan asam amino masuk ke kapiler darah.'
    ),
    sedang(
      'Seseorang bergolongan darah AB disebut penerima universal karena...',
      ['darahnya tidak memiliki aglutinin anti-A maupun anti-B', 'darahnya tidak memiliki aglutinogen', 'darahnya mengandung aglutinin anti-A dan anti-B', 'darahnya hanya dapat menerima dari golongan AB'],
      'A',
      'Aglutinin ada pada plasma dan menyerang aglutinogen asing.',
      '**Konsep:** Golongan darah ABO ditentukan oleh aglutinogen (antigen) pada membran eritrosit dan aglutinin (antibodi) pada plasma darah. Reaksi aglutinasi terjadi bila aglutinogen bertemu aglutinin yang sesuai.\n\n**Analisis:** Golongan darah AB memiliki aglutinogen A dan B pada eritrositnya, tetapi tidak memiliki aglutinin anti-A maupun anti-B dalam plasma. Karena tidak ada aglutinin yang menyerang antigen asing, darah golongan AB dapat menerima darah dari golongan A, B, AB, maupun O tanpa terjadi aglutinasi (penerima universal). Sebaliknya, golongan O disebut pendonor universal karena eritrositnya tidak memiliki aglutinogen A maupun B.\n\n**Kesimpulan:** Golongan darah AB disebut penerima universal karena tidak memiliki aglutinin anti-A maupun anti-B.'
    ),
    sedang(
      'Denyut jantung seseorang 75 kali per menit dengan isi sekuncup 70 mL. Curah jantungnya adalah...',
      ['0,93 L/menit', '4,50 L/menit', '5,25 L/menit', '52,5 L/menit'],
      'C',
      'Gunakan CO = HR × SV, lalu ubah mL menjadi L.',
      '**Diketahui:** Denyut jantung $HR = 75\\ \\text{kali/menit}$ dan isi sekuncup $SV = 70\\ \\text{mL}$.\n\n**Ditanya:** Curah jantung ($CO$) dalam L/menit.\n\n**Langkah Penyelesaian:**\n1. Tuliskan rumus curah jantung:\n$$CO = HR \\times SV$$\n2. Substitusi nilai yang diketahui:\n$$CO = 75\\ \\text{kali/menit} \\times 70\\ \\text{mL} = 5.250\\ \\text{mL/menit}$$\n3. Ubah satuan mL menjadi L dengan membagi 1.000:\n$$CO = \\frac{5.250}{1.000} = 5{,}25\\ \\text{L/menit}$$\n\n**Kesimpulan:** Curah jantung orang tersebut adalah 5,25 L/menit.'
    ),
    sedang(
      'Pada kontraksi otot rangka, peristiwa yang terjadi pada sarkomer adalah...',
      ['filamen aktin dan miosin sama-sama memendek', 'filamen miosin berubah menjadi aktin', 'sarkomer memanjang karena filamen saling menjauh', 'filamen aktin bergeser ke tengah di antara filamen miosin sehingga sarkomer memendek, dengan bantuan ATP dan Ca²⁺'],
      'D',
      'Panjang filamen tidak berubah, hanya posisinya bergeser.',
      '**Konsep:** Kontraksi otot rangka dijelaskan oleh teori filamen geser (sliding filament). Sarkomer adalah unit kontraksi otot yang dibatasi oleh dua garis Z dan tersusun atas filamen aktin (tipis) dan miosin (tebal).\n\n**Analisis:** Saat kontraksi, ion Ca²⁺ terlepas dari retikulum sarkoplasma dan berikatan dengan troponin sehingga situs pengikatan pada aktin terbuka. Kepala miosin kemudian berikatan dengan aktin membentuk jembatan silang dan menarik filamen aktin bergeser ke arah tengah sarkomer menggunakan energi dari hidrolisis ATP. Akibatnya sarkomer memendek, tetapi panjang filamen aktin dan miosin itu sendiri tidak berubah. Filamen tidak berubah jenis dan sarkomer tidak memanjang saat kontraksi.\n\n**Kesimpulan:** Filamen aktin bergeser ke tengah di antara miosin sehingga sarkomer memendek dengan bantuan ATP dan Ca²⁺.'
    ),
    tantangan(
      'Tekanan darah seseorang 120/80 mmHg. Tekanan arteri rerata (MAP) = tekanan diastol + sepertiga selisih sistol dan diastol. Nilai MAP-nya sekitar...',
      ['93 mmHg', '100 mmHg', '87 mmHg', '120 mmHg'],
      'A',
      'Hitung selisih sistol dan diastol, bagi tiga, lalu tambahkan ke diastol.',
      '**Diketahui:** Tekanan darah $120/80\\ \\text{mmHg}$, dengan tekanan sistol $= 120\\ \\text{mmHg}$ dan tekanan diastol $= 80\\ \\text{mmHg}$.\n\n**Ditanya:** Tekanan arteri rerata (MAP).\n\n**Langkah Penyelesaian:**\n1. Tuliskan rumus MAP:\n$$\\text{MAP} = \\text{diastol} + \\frac{\\text{sistol} - \\text{diastol}}{3}$$\n2. Hitung selisih tekanan sistol dan diastol:\n$$120 - 80 = 40\\ \\text{mmHg}$$\n3. Bagi selisih dengan 3:\n$$\\frac{40}{3} \\approx 13{,}3\\ \\text{mmHg}$$\n4. Tambahkan hasil tersebut ke tekanan diastol:\n$$\\text{MAP} = 80 + 13{,}3 = 93{,}3\\ \\text{mmHg} \\approx 93\\ \\text{mmHg}$$\n\n**Kesimpulan:** Tekanan arteri rerata (MAP) orang tersebut sekitar 93 mmHg.'
    ),
    tantangan(
      'Urutan jalur sirkulasi paru (sirkulasi kecil) yang benar adalah...',
      ['ventrikel kiri - paru - atrium kanan', 'ventrikel kanan - arteri pulmonalis - paru - vena pulmonalis - atrium kiri', 'ventrikel kiri - aorta - paru', 'atrium kanan - paru - ventrikel kiri'],
      'B',
      'Darah miskin oksigen harus dipompa ke paru-paru untuk memperoleh oksigen.',
      '**Konsep:** Sirkulasi darah manusia terdiri atas sirkulasi paru (sirkulasi kecil) dan sirkulasi sistemik (sirkulasi besar). Sirkulasi paru mengedarkan darah antara jantung dan paru-paru untuk pertukaran gas.\n\n**Analisis:** Darah miskin oksigen dari seluruh tubuh masuk ke atrium kanan, kemudian ke ventrikel kanan. Ventrikel kanan memompa darah melalui arteri pulmonalis ke paru-paru, tempat darah melepaskan CO₂ dan mengikat O₂. Darah kaya oksigen kemudian kembali melalui vena pulmonalis menuju atrium kiri. Urutan yang benar adalah ventrikel kanan, arteri pulmonalis, paru-paru, vena pulmonalis, dan atrium kiri. Jalur yang melibatkan ventrikel kiri dan aorta merupakan bagian sirkulasi sistemik.\n\n**Kesimpulan:** Urutan sirkulasi paru yang benar adalah ventrikel kanan - arteri pulmonalis - paru-paru - vena pulmonalis - atrium kiri.'
    ),
    tantangan(
      'Sepiring makanan mengandung 50 g karbohidrat, 20 g protein, dan 10 g lemak. Energi total makanan tersebut adalah...',
      ['280 kkal', '320 kkal', '410 kkal', '370 kkal'],
      'D',
      'Gunakan 4 kkal/g untuk karbohidrat dan protein, 9 kkal/g untuk lemak.',
      '**Diketahui:** Karbohidrat = 50 g, protein = 20 g, dan lemak = 10 g. Nilai energi: karbohidrat dan protein masing-masing 4 kkal/g, lemak 9 kkal/g.\n\n**Ditanya:** Energi total makanan.\n\n**Langkah Penyelesaian:**\n1. Tuliskan rumus energi total:\n$$E = (4 \\times m_{\\text{karbohidrat}}) + (4 \\times m_{\\text{protein}}) + (9 \\times m_{\\text{lemak}})$$\n2. Hitung energi dari karbohidrat dan protein:\n$$E_{\\text{karbohidrat}} = 4 \\times 50 = 200\\ \\text{kkal}$$\n$$E_{\\text{protein}} = 4 \\times 20 = 80\\ \\text{kkal}$$\n3. Hitung energi dari lemak:\n$$E_{\\text{lemak}} = 9 \\times 10 = 90\\ \\text{kkal}$$\n4. Jumlahkan seluruh energi:\n$$E = 200 + 80 + 90 = 370\\ \\text{kkal}$$\n\n**Kesimpulan:** Energi total makanan tersebut adalah 370 kkal.'
    ),
    tantangan(
      'Seorang pasien mengalami aklorhidria (lambung hampir tidak menghasilkan HCl). Dampak yang paling mungkin adalah...',
      ['pepsinogen sulit diaktifkan menjadi pepsin sehingga pencernaan protein di lambung terganggu', 'pati tidak dapat dicerna sama sekali di mulut', 'empedu tidak dapat dibentuk oleh hati', 'penyerapan lemak di usus halus berhenti total'],
      'A',
      'HCl menciptakan suasana asam yang mengaktifkan enzim lambung.',
      '**Konsep:** Asam klorida (HCl) lambung berperan menciptakan suasana asam (pH sekitar 1,5-3), mengaktifkan pepsinogen menjadi pepsin, membunuh mikroorganisme, dan membantu denaturasi protein.\n\n**Analisis:** Pepsinogen yang disekresikan sel utama lambung adalah enzim tidak aktif dan memerlukan pH asam dari HCl untuk dipecah menjadi pepsin yang aktif. Tanpa HCl (aklorhidria), pepsinogen sulit diaktifkan sehingga pencernaan protein di lambung terganggu dan makanan lebih lama berada di lambung. Pencernaan pati di mulut oleh amilase ludah tidak bergantung pada HCl, empedu dibentuk oleh hati dan bukan oleh lambung, serta penyerapan lemak di usus halus tetap dapat berlangsung karena empedu dan lipase pankreas tidak bergantung langsung pada HCl.\n\n**Kesimpulan:** Dampak paling mungkin adalah pepsinogen sulit diaktifkan menjadi pepsin sehingga pencernaan protein di lambung terganggu.'
    ),
    tantangan(
      'Saat istirahat, denyut jantung 60 kali per menit dengan curah jantung 4,8 L/menit. Saat berolahraga denyut menjadi 150 kali per menit dan isi sekuncup naik 25 persen. Curah jantung saat berolahraga adalah...',
      ['12 L/menit', '18 L/menit', '15 L/menit', '10 L/menit'],
      'C',
      'Cari dahulu isi sekuncup saat istirahat dari CO dan HR.',
      '**Diketahui:** Saat istirahat $HR_1 = 60\\ \\text{kali/menit}$ dan $CO_1 = 4{,}8\\ \\text{L/menit}$. Saat berolahraga $HR_2 = 150\\ \\text{kali/menit}$ dan isi sekuncup naik 25%.\n\n**Ditanya:** Curah jantung saat berolahraga ($CO_2$).\n\n**Langkah Penyelesaian:**\n1. Ubah curah jantung istirahat ke mL/menit:\n$$CO_1 = 4{,}8\\ \\text{L/menit} = 4.800\\ \\text{mL/menit}$$\n2. Gunakan rumus $CO = HR \\times SV$ untuk mencari isi sekuncup saat istirahat:\n$$SV_1 = \\frac{CO_1}{HR_1} = \\frac{4.800}{60} = 80\\ \\text{mL}$$\n3. Hitung isi sekuncup saat berolahraga yang naik 25%:\n$$SV_2 = 80 \\times (1 + 0{,}25) = 80 \\times 1{,}25 = 100\\ \\text{mL}$$\n4. Hitung curah jantung saat berolahraga:\n$$CO_2 = HR_2 \\times SV_2 = 150 \\times 100 = 15.000\\ \\text{mL/menit}$$\n$$CO_2 = \\frac{15.000}{1.000} = 15\\ \\text{L/menit}$$\n\n**Kesimpulan:** Curah jantung saat berolahraga adalah 15 L/menit.'
    )
  ]
});
