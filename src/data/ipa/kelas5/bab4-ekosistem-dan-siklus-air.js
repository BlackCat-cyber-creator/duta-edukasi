import { bab, soal } from '../author.js';

const KEBUN = {
  type: 'food-web',
  props: {
    title: 'Jaring-Jaring Makanan di Kebun',
    caption: '*Arah panah: dari yang dimakan ke yang memakan',
    nodes: [
      { id: 'sawi', label: 'Sawi', x: 0.50, y: 1.00 },
      { id: 'ulat', label: 'Ulat', x: 0.26, y: 0.66 },
      { id: 'siput', label: 'Siput', x: 0.74, y: 0.66 },
      { id: 'ayam', label: 'Ayam', x: 0.50, y: 0.32 },
      { id: 'katak', label: 'Katak', x: 0.84, y: 0.32 },
      { id: 'elang', label: 'Elang', x: 0.62, y: 0.00 }
    ],
    edges: [
      ['sawi', 'ulat'],
      ['sawi', 'siput'],
      ['sawi', 'ayam'],
      ['ulat', 'ayam'],
      ['siput', 'ayam'],
      ['siput', 'katak'],
      ['ayam', 'elang'],
      ['katak', 'elang']
    ]
  }
};

export default bab({
  grade: 5,
  number: 4,
  slug: 'ekosistem-dan-siklus-air',
  title: 'Ekosistem, Aliran Energi, dan Siklus Air',
  element: 'Makhluk hidup, ekosistem, dan siklus air: aliran energi serta ketersediaan air bersih',
  summary: {
    overview: 'Di kebun sekolah, kolam, atau sawah, makhluk hidup selalu berinteraksi satu sama lain serta bergantung pada air, tanah, udara, dan cahaya matahari. Bab ini membahas komponen biotik dan abiotik ekosistem, rantai makanan dan jaring-jaring makanan, keseimbangan ekosistem, serta proses siklus air dan perannya dalam menjaga ketersediaan air bersih bagi kehidupan.',
    coreConcepts: [
      'Komponen Biotik dan Abiotik Ekosistem: Ekosistem adalah kesatuan interaksi antara makhluk hidup dan lingkungan tak hidupnya di suatu tempat. Komponen biotik mencakup seluruh makhluk hidup seperti tumbuhan, hewan, jamur, dan bakteri. Komponen abiotik mencakup benda tak hidup seperti cahaya matahari, air, udara, tanah, batu, dan suhu. Tumbuhan hijau membutuhkan cahaya matahari, air, dan zat hara tanah untuk membuat makanan, sedangkan keberadaan tumbuhan menjaga kelembapan tanah dan kesegaran udara.',
      'Rantai Makanan dan Jaring-Jaring Makanan: Rantai makanan adalah peristiwa makan dan dimakan dalam urutan tertentu; panahnya menunjukkan arah aliran energi dari yang dimakan ke yang memakan. Tumbuhan hijau berperan sebagai produsen (membuat makanan lewat fotosintesis). Hewan pemakan produsen disebut konsumen I, pemakan konsumen I disebut konsumen II, hingga konsumen puncak. Sisa makhluk hidup yang mati diuraikan oleh pengurai (dekomposer) seperti bakteri dan jamur menjadi zat hara tanah. Gabungan beberapa rantai makanan yang saling berhubungan disebut jaring-jaring makanan.',
      'Keseimbangan Ekosistem: Ekosistem dikatakan seimbang apabila jumlah produsen jauh lebih banyak daripada konsumen I, dan jumlah konsumen tingkat atas lebih sedikit daripada tingkat di bawahnya. Jika satu komponen berkurang drastis atau punah—misalnya ular sawah diburu habis atau katak hilang karena pestisida—populasi mangsanya akan melonjak tidak terkendali sementara pemangsanya kekurangan makanan. Pelestarian hutan, tidak membuang limbah sembarangan, dan menghindari perburuan liar membantu menjaga keseimbangan ekosistem.',
      'Tahapan Siklus Air: Air di bumi terus berputar melalui siklus air yang digerakkan oleh panas matahari dan gravitasi bumi. Pertama, evaporasi (penguapan air dari laut, sungai, dan danau) bersama transpirasi (penguapan air dari tumbuhan) menaikkan uap air ke langit. Kedua, kondensasi (pengembunan uap air di udara dingin membentuk awan). Ketiga, presipitasi (butiran air di awan jatuh sebagai hujan). Keempat, infiltrasi (peresapan air hujan ke dalam tanah menjadi air tanah), sementara sisanya mengalir di permukaan menuju sungai dan kembali ke laut.',
      'Dampak Siklus Air bagi Ketersediaan Air Bersih: Tahap infiltrasi sangat penting untuk mengisi kembali cadangan air tanah yang menjadi sumber air sumur dan mata air saat musim kemarau. Akar pepohonan di hutan memperlambat aliran air hujan sehingga air lebih banyak meresap ke tanah dan mencegah banjir maupun tanah longsor. Penebangan hutan, penutupan halaman dengan beton tanpa resapan, dan pencemaran sungai menurunkan ketersediaan air bersih. Kita dapat menjaganya dengan menghemat air, membuat lubang biopori, menanam pohon, dan tidak membuang limbah ke sungai.'
    ],
    keyFormulas: [
      { label: 'Alur energi rantai makanan', formula: '\\text{Produsen} \\to \\text{Konsumen I} \\to \\text{Konsumen II} \\to \\text{Konsumen Puncak} \\to \\text{Pengurai}' },
      { label: 'Tahapan utama siklus air', formula: '\\text{Evaporasi} \\to \\text{Kondensasi (Awan)} \\to \\text{Presipitasi (Hujan)} \\to \\text{Infiltrasi (Air Tanah)}' }
    ],
    workedExamples: [
      {
        title: 'Memprediksi dampak perubahan populasi',
        problem: 'Pada rantai makanan rumput → belalang → katak → ular, banyak katak ditangkap sehingga jumlahnya menurun tajam. Apa dampak langsung terhadap populasi belalang dan ular?',
        solution: 'Karena pemangsa belalang (katak) berkurang, **populasi belalang meningkat**. Sebaliknya, karena sumber makanan ular berkurang, **populasi ular menurun**.'
      },
      {
        title: 'Peran pengurai bagi produsen',
        problem: 'Daun-daun kering yang gugur di lantai hutan lama-kelamaan hancur dan tanah di sekitarnya menjadi subur bagi pohon muda. Organisme apakah yang berperan menguraikan daun tersebut dan apa manfaatnya bagi produsen?',
        solution: 'Organisme yang berperan adalah **pengurai (dekomposer)** seperti bakteri dan jamur. Pengurai mengubah sisa daun menjadi **zat hara (mineral)** tanah yang kembali diserap akar tumbuhan (produsen) agar tumbuh subur.'
      },
      {
        title: 'Dampak betonisasi terhadap siklus air',
        problem: 'Sebuah permukiman menutup hampir seluruh halaman tanah dengan semen tanpa lubang resapan. Jelaskan pengaruhnya terhadap tahap infiltrasi dan sumur warga saat kemarau!',
        solution: 'Semen menghalangi air hujan meresap ke tanah sehingga **infiltrasi menurun tajam**. Air hujan lebih banyak mengalir di permukaan (rawan genangan/banjir saat hujan), dan cadangan **air tanah berkurang** sehingga sumur warga mudah kering saat kemarau.'
      }
    ],
    misconceptions: [
      'Menggambar arah panah rantai makanan dari pemakan ke yang dimakan. Panah berarti "dimakan oleh" atau aliran energi, sehingga selalu mengarah dari yang dimakan menuju pemakannya (misal sawi → ulat).',
      'Mengira siklus air hanya berupa penguapan di laut dan hujan saja. Peresapan air ke tanah (infiltrasi) dan penguapan oleh tumbuhan (transpirasi) merupakan bagian penting yang menjaga ketersediaan air tanah.',
      'Menganggap bakteri dan jamur pengurai selalu merugikan. Tanpa pengurai, bangkai dan daun gugur menumpuk dan tanah akan kekurangan zat hara untuk tumbuhan.'
    ],
    tutorTip: 'Hafalkan empat tahap utama siklus air secara urut dengan singkatan "E-K-P-I": Evaporasi (menguap), Kondensasi (mengembun jadi awan), Presipitasi (turun hujan), dan Infiltrasi (meresap ke tanah).'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Komponen abiotik dalam ekosistem kebun yang sangat dibutuhkan tumbuhan hijau untuk membuat makanan sendiri (fotosintesis) adalah...',
      options: ['cacing tanah dan ulat', 'jamur dan bakteri', 'cahaya matahari dan air', 'burung dan serangga'],
      answer: 'C',
      hint: 'Abiotik berarti komponen tak hidup.',
      solution: '**Konsep:** Komponen ekosistem terdiri atas komponen biotik (makhluk hidup) dan komponen abiotik (benda tak hidup).\n\n**Analisis:** Tumbuhan hijau membutuhkan cahaya matahari sebagai sumber energi dan air sebagai bahan baku untuk melakukan fotosintesis. Cahaya matahari dan air merupakan komponen tak hidup sehingga tergolong abiotik. Cacing tanah, ulat, jamur, bakteri, burung, dan serangga semuanya merupakan makhluk hidup sehingga termasuk komponen biotik, bukan abiotik.\n\n**Kesimpulan:** Komponen abiotik yang sangat dibutuhkan tumbuhan hijau untuk fotosintesis adalah cahaya matahari dan air.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Dalam suatu rantai makanan di sawah, tanaman padi berperan sebagai...',
      options: ['produsen', 'konsumen tingkat I', 'konsumen puncak', 'pengurai'],
      answer: 'A',
      hint: 'Tanaman padi mampu membuat makanan sendiri menggunakan cahaya matahari.',
      solution: '**Konsep:** Dalam rantai makanan, produsen adalah organisme yang dapat membuat makanan sendiri melalui fotosintesis.\n\n**Analisis:** Tanaman padi memiliki klorofil dan mampu memanfaatkan cahaya matahari, air, serta karbon dioksida untuk membuat makanan sendiri melalui fotosintesis. Karena kemampuannya menghasilkan makanan sendiri, padi berkedudukan sebagai produsen pada rantai makanan di sawah. Konsumen tingkat I adalah hewan herbivora yang memakan produsen, konsumen puncak adalah pemangsa teratas, dan pengurai adalah bakteri atau jamur yang menguraikan sisa makhluk hidup.\n\n**Kesimpulan:** Tanaman padi berperan sebagai produsen dalam rantai makanan di sawah.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Tahap pada siklus air ketika air di laut, sungai, dan danau menguap menjadi uap air akibat panas matahari disebut...',
      options: ['kondensasi', 'presipitasi', 'infiltrasi', 'evaporasi'],
      answer: 'D',
      hint: 'Berasal dari kata yang berarti penguapan.',
      solution: '**Konsep:** Siklus air terdiri atas beberapa tahap, antara lain evaporasi, transpirasi, kondensasi, presipitasi, dan infiltrasi.\n\n**Analisis:** Evaporasi adalah proses penguapan air dari permukaan laut, sungai, dan danau menjadi uap air karena mendapat panas dari matahari. Uap air tersebut kemudian naik ke atmosfer dan mengalami kondensasi menjadi awan. Presipitasi adalah turunnya air hujan, sedangkan infiltrasi adalah meresapnya air ke dalam tanah. Pada soal, peristiwa air di laut, sungai, dan danau yang menguap akibat panas matahari tepat disebut evaporasi.\n\n**Kesimpulan:** Tahap ketika air menguap menjadi uap air akibat panas matahari disebut evaporasi.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bakteri dan jamur yang menghancurkan sisa daun gugur serta bangkai hewan sehingga kembali menjadi zat hara penyubur tanah berperan sebagai...',
      options: ['konsumen tingkat I', 'pengurai (dekomposer)', 'produsen', 'konsumen puncak'],
      answer: 'B',
      hint: 'Mereka menguraikan sisa makhluk hidup yang telah mati.',
      solution: '**Konsep:** Pengurai atau dekomposer adalah organisme yang menguraikan sisa-sisa makhluk hidup menjadi zat hara sederhana yang dapat diserap tumbuhan.\n\n**Analisis:** Bakteri dan jamur hidup dengan menguraikan sisa daun gugur, bangkai hewan, dan bahan organik lain. Hasil penguraiannya berupa zat hara mineral yang menyuburkan tanah dan dapat dimanfaatkan kembali oleh produsen. Karena peran tersebut, bakteri dan jamur berkedudukan sebagai pengurai atau dekomposer. Mereka bukan produsen karena tidak berfotosintesis, dan bukan konsumen karena tidak memakan makhluk hidup utuh.\n\n**Kesimpulan:** Bakteri dan jamur yang menghancurkan sisa daun gugur serta bangkai hewan berperan sebagai pengurai atau dekomposer.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Ketika uap air naik ke lapisan udara yang tinggi dan dingin, uap air tersebut berubah kembali menjadi titik-titik air halus membentuk awan. Proses ini disebut...',
      options: ['transpirasi', 'infiltrasi', 'kondensasi', 'limpasan'],
      answer: 'C',
      hint: 'Artinya pengembunan.',
      solution: '**Konsep:** Kondensasi adalah perubahan uap air menjadi titik-titik air ketika uap air mendingin di lapisan udara yang lebih tinggi.\n\n**Analisis:** Uap air yang naik ke atmosfer akan mengalami penurunan suhu karena lapisan udara di atas lebih dingin. Akibatnya uap air mengembun menjadi titik-titik air halus yang sangat ringan dan membentuk awan. Peristiwa pengembunan ini disebut kondensasi. Transpirasi adalah penguapan air dari tumbuhan, infiltrasi adalah peresapan air ke tanah, dan limpasan adalah aliran air di permukaan tanah.\n\n**Kesimpulan:** Perubahan uap air menjadi titik-titik air halus pembentuk awan disebut kondensasi.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Perhatikan jaring-jaring makanan di kebun pada gambar. Organisme yang dapat berperan sebagai konsumen tingkat I karena memakan sawi secara langsung adalah...',
      options: [
        'ulat dan katak saja',
        'ulat, siput, dan ayam',
        'katak dan elang',
        'ayam dan elang saja'
      ],
      answer: 'B',
      hint: 'Ikuti semua anak panah yang keluar langsung dari produsen (Sawi).',
      solution: '**Konsep:** Konsumen tingkat I adalah organisme yang memperoleh energi dengan memakan produsen secara langsung.\n\n**Analisis:** Pada jaring-jaring makanan tersebut, tanda panah yang keluar langsung dari produsen sawi menuju ke ulat, siput, dan ayam. Arah panah menunjukkan aliran energi, yaitu organisme yang memakan sawi. Dengan demikian ulat, siput, dan ayam dapat berperan sebagai konsumen tingkat I karena memakan sawi secara langsung. Katak dan elang tidak memakan sawi secara langsung sehingga bukan konsumen tingkat I.\n\n**Kesimpulan:** Organisme yang berperan sebagai konsumen tingkat I karena memakan sawi secara langsung adalah ulat, siput, dan ayam.\n\nJawaban: **B**.',
      visual: KEBUN
    }),
    soal({
      level: 'Sedang',
      q: 'Pada sebuah ekosistem padang rumput terdapat rantai makanan: rumput → rusa → harimau. Jika harimau banyak diburu sehingga jumlahnya berkurang drastis, perubahan yang paling mungkin terjadi selanjutnya adalah...',
      options: [
        'populasi rusa meningkat sehingga rumput makin banyak dimakan',
        'populasi rusa ikut punah dan rumput berhenti tumbuh',
        'populasi rumput bertambah lebat karena rusa berkurang',
        'tidak ada perubahan karena rusa tidak bergantung pada harimau'
      ],
      answer: 'A',
      hint: 'Jika pemangsa rusa berkurang, bagaimana jumlah rusa?',
      solution: '**Konsep:** Dalam rantai makanan, keseimbangan populasi antar tingkat trofik saling memengaruhi; berkurangnya pemangsa akan meningkatkan populasi mangsanya.\n\n**Analisis:** Rantai makanan pada soal adalah rumput, rusa, lalu harimau. Harimau berperan sebagai pemangsa rusa. Jika harimau banyak diburu sehingga jumlahnya berkurang drastis, jumlah rusa yang selama ini dimangsa harimau akan meningkat. Rusa yang bertambah banyak akan memakan rumput dalam jumlah lebih banyak sehingga rumput makin berkurang. Populasi rusa tidak langsung punah dan rumput tidak serta-merta bertambah lebat.\n\n**Kesimpulan:** Berkurangnya harimau menyebabkan populasi rusa meningkat sehingga rumput makin banyak dimakan.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Tahap siklus air ketika air hujan jatuh ke daratan lalu meresap melalui pori-pori tanah menuju lapisan air tanah disebut...',
      options: ['evaporasi', 'transpirasi', 'kondensasi', 'infiltrasi'],
      answer: 'D',
      hint: 'Proses ini mengisi kembali sumur dan mata air warga.',
      solution: '**Konsep:** Infiltrasi adalah proses meresapnya air hujan ke dalam tanah melalui pori-pori tanah menuju lapisan air tanah.\n\n**Analisis:** Ketika air hujan jatuh ke daratan, sebagian air masuk ke dalam tanah melalui pori-pori dan celah-celah tanah. Air tersebut kemudian bergerak ke lapisan yang lebih dalam dan mengisi cadangan air tanah, yang dapat dimanfaatkan sebagai sumber sumur dan mata air. Peristiwa peresapan air ini disebut infiltrasi. Evaporasi adalah penguapan, transpirasi adalah penguapan melalui tumbuhan, dan kondensasi adalah pengembunan uap air menjadi awan.\n\n**Kesimpulan:** Meresapnya air hujan melalui pori-pori tanah menuju lapisan air tanah disebut infiltrasi.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Di lingkungan sekolah, halaman sering tergenang saat hujan deras karena air tidak mudah meresap ke tanah. Upaya paling tepat yang dapat dilakukan warga sekolah untuk memperlancar tahap infiltrasi siklus air adalah...',
      options: [
        'menutup seluruh halaman yang masih bertanah dengan semen',
        'mengalirkan seluruh air hujan bersama sampah ke selokan',
        'membuat lubang resapan biopori dan menanam pohon di sekitar halaman',
        'menutup semua selokan dengan plastik agar air menguap lebih lambat'
      ],
      answer: 'C',
      hint: 'Air hujan perlu jalur agar mudah masuk ke dalam tanah.',
      solution: '**Konsep:** Infiltrasi siklus air adalah proses meresapnya air ke dalam tanah. Resapan dapat diperlancar dengan memperbanyak pori-pori tanah dan tutupan vegetasi.\n\n**Analisis:** Halaman sekolah yang tergenang saat hujan deras menunjukkan air sulit meresap ke tanah. Membuat lubang resapan biopori dan menanam pohon akan memperbanyak pori-pori tanah serta akar yang membantu air hujan masuk ke dalam tanah. Dengan cara ini infiltrasi menjadi lebih lancar dan genangan berkurang. Menutup halaman dengan semen justru menghambat resapan, mengalirkan sampah ke selokan mencemari air, dan menutup selokan dengan plastik tidak memperbaiki infiltrasi.\n\n**Kesimpulan:** Upaya yang tepat untuk memperlancar infiltrasi adalah membuat lubang resapan biopori dan menanam pohon di sekitar halaman.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Seorang petani menyemprot kebun buahnya dengan pestisida secara berlebihan. Selain membunuh ulat hama, racun itu ikut mematikan lebah penyerbuk dan burung pemakan serangga. Akibat buruk jangka panjang bagi kebun tersebut adalah...',
      options: [
        'tanaman buah berbuah lebih lebat tanpa bantuan serangga',
        'keseimbangan ekosistem kebun terganggu dan penyerbukan bunga menurun',
        'populasi burung pemangsa hama bertambah cepat',
        'kadar air tanah di kebun langsung meningkat drastis'
      ],
      answer: 'B',
      hint: 'Pikirkan fungsi lebah bagi bunga dan fungsi burung sebagai pengendali serangga.',
      solution: '**Konsep:** Setiap organisme dalam ekosistem memiliki peran penting sehingga terganggunya salah satu komponen dapat memengaruhi keseimbangan ekosistem secara keseluruhan.\n\n**Analisis:** Lebah berperan sebagai penyerbuk bunga sehingga membantu pembentukan buah. Burung pemakan serangga berperan sebagai pengendali alami populasi hama. Jika pestisida digunakan berlebihan dan membunuh lebah serta burung, penyerbukan bunga akan menurun sehingga hasil buah berkurang. Hilangnya burung pemakan serangga juga dapat menyebabkan ledakan hama. Akibatnya keseimbangan ekosistem kebun terganggu. Pestisida berlebihan tidak membuat buah lebih lebat atau menambah kadar air tanah.\n\n**Kesimpulan:** Penggunaan pestisida berlebihan dapat mengganggu keseimbangan ekosistem kebun dan menurunkan penyerbukan bunga karena lebah dan burung mati.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Perhatikan jaring-jaring makanan di kebun pada gambar. Apabila populasi katak menurun drastis karena banyak ditangkap, dampak yang paling masuk akal terjadi pada ekosistem kebun tersebut adalah...',
      options: [
        'populasi siput langsung habis dan sawi tumbuh tanpa gangguan',
        'populasi elang bertambah pesat karena makanannya bertambah',
        'populasi ulat langsung punah karena dimakan elang',
        'populasi siput cenderung meningkat sehingga daun sawi lebih banyak dimakan, dan elang lebih bergantung pada ayam'
      ],
      answer: 'D',
      hint: 'Perhatikan hewan apa yang dimakan katak dan hewan apa yang memakan katak.',
      solution: '**Konsep:** Dalam jaring-jaring makanan, perubahan populasi satu organisme akan memengaruhi populasi organisme yang menjadi mangsa maupun pemangsanya.\n\n**Analisis:** Pada jaring-jaring makanan kebun, katak memakan siput dan dimakan oleh elang. Jika populasi katak menurun drastis karena banyak ditangkap, pemangsa siput berkurang sehingga populasi siput cenderung meningkat. Siput yang lebih banyak akan memakan lebih banyak daun sawi. Selain itu, elang kehilangan salah satu sumber makanannya berupa katak sehingga elang lebih bergantung pada ayam sebagai sumber makanan. Populasi siput tidak langsung habis dan elang tidak bertambah pesat karena makanannya justru berkurang.\n\n**Kesimpulan:** Menurunnya populasi katak menyebabkan siput cenderung meningkat sehingga sawi lebih banyak dimakan, dan elang lebih bergantung pada ayam.\n\nJawaban: **D**.',
      visual: KEBUN
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah hutan di daerah perbukitan ditebang habis sehingga lahannya menjadi gundul tanpa pepohonan berakar kuat. Dampak paling tepat terhadap siklus air dan ketersediaan air bersih warga di kaki bukit adalah...',
      options: [
        'aliran permukaan meningkat memicu banjir saat hujan, dan mata air menyusut saat kemarau karena infiltrasi berkurang',
        'cadangan air tanah bertambah melimpah saat musim kemarau',
        'evaporasi berhenti sehingga awan hujan tidak pernah terbentuk lagi di langit',
        'air sungai menjadi jauh lebih jernih sepanjang tahun karena tidak ada daun gugur'
      ],
      answer: 'A',
      hint: 'Tanpa akar pohon penahan air, apakah air hujan sempat meresap ke tanah?',
      solution: '**Konsep:** Hutan dan pepohonan berperan penting dalam siklus air karena akar dan serasah membantu air hujan meresap ke dalam tanah serta menahan laju aliran permukaan.\n\n**Analisis:** Jika hutan ditebang habis hingga lahan gundul, air hujan tidak lagi tertahan oleh akar dan tajuk pepohonan. Air hujan sebagian besar langsung melimpas di permukaan tanah sehingga aliran permukaan meningkat dan dapat memicu banjir serta erosi saat hujan deras. Sebaliknya, air yang meresap ke dalam tanah atau infiltrasi berkurang, sehingga cadangan air tanah menipis dan mata air menyusut ketika musim kemarau. Evaporasi tidak berhenti total dan air sungai tidak menjadi lebih jernih karena erosi justru membawa lumpur.\n\n**Kesimpulan:** Penebangan hutan menyebabkan aliran permukaan meningkat dan banjir saat hujan, serta mata air menyusut saat kemarau karena infiltrasi berkurang.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dalam sebuah ekosistem kolam alami yang sehat dan seimbang, susunan perbandingan jumlah makhluk hidup dari yang paling banyak hingga paling sedikit yang paling wajar adalah...',
      options: [
        'ikan pemangsa paling banyak, lalu ikan kecil, dan tumbuhan air paling sedikit',
        'jumlah tumbuhan air, ikan kecil, dan burung bangau harus sama persis',
        'tumbuhan air paling banyak, diikuti ikan kecil pemakan tumbuhan, dan burung bangau paling sedikit',
        'burung bangau paling banyak agar kolam bebas dari ikan kecil'
      ],
      answer: 'C',
      hint: 'Produsen harus cukup banyak untuk menopang konsumen di atasnya.',
      solution: '**Konsep:** Dalam ekosistem yang seimbang, jumlah produsen harus paling banyak untuk menopang konsumen di atasnya, dan jumlah konsumen puncak paling sedikit karena energi berkurang di setiap tingkat trofik.\n\n**Analisis:** Pada ekosistem kolam alami yang sehat, tumbuhan air berperan sebagai produsen sehingga populasinya paling banyak. Ikan kecil pemakan tumbuhan berperan sebagai konsumen tingkat I sehingga jumlahnya lebih sedikit daripada produsen. Burung bangau sebagai konsumen puncak berada di tingkat trofik tertinggi sehingga jumlahnya paling sedikit. Jika pemangsa puncak justru paling banyak, sumber makanan akan cepat habis dan ekosistem tidak seimbang.\n\n**Kesimpulan:** Susunan jumlah yang paling wajar adalah tumbuhan air paling banyak, diikuti ikan kecil pemakan tumbuhan, dan burung bangau paling sedikit.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Siswa kelas 5 membuat percobaan model siklus air menggunakan wadah kaca tertutup berisi air hangat di bagian bawah, lalu meletakkan es batu di atas plastik penutup wadah. Setelah beberapa menit terbentuk titik-titik air di bagian bawah plastik yang kemudian menetes jatuh kembali ke wadah. Tetesan air yang jatuh dari plastik menggambarkan tahap...',
      options: [
        'infiltrasi ke dalam batuan tanah',
        'presipitasi atau turunnya air hujan',
        'evaporasi dari sungai menuju atmosfer',
        'transpirasi melalui pori-pori daun'
      ],
      answer: 'B',
      hint: 'Titik-titik air di bagian plastik yang dingin berperan seperti awan yang sudah berat oleh butiran air.',
      solution: '**Konsep:** Siklus air meliputi evaporasi, kondensasi, presipitasi, dan infiltrasi. Model siklus air dapat dibuat dengan wadah tertutup berisi air hangat dan es batu di bagian atas.\n\n**Analisis:** Air hangat di bagian bawah wadah menguap dan mengalami evaporasi. Uap air naik lalu mengembun menjadi titik-titik air ketika bersentuhan dengan plastik penutup yang didinginkan es batu, peristiwa ini menirukan kondensasi. Ketika titik-titik air semakin berat, air menetes jatuh kembali ke wadah. Tetesan air yang jatuh dari plastik tersebut menggambarkan presipitasi atau turunnya air hujan. Infiltrasi adalah peresapan air ke tanah, sedangkan transpirasi adalah penguapan dari tumbuhan.\n\n**Kesimpulan:** Tetesan air yang jatuh dari plastik penutup wadah menggambarkan tahap presipitasi atau turunnya air hujan.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sungai di dekat permukiman warga tampak keruh, penuh sampah plastik, dan tercemar busa deterjen sehingga banyak ikan mati dan air tidak layak pakai. Tindakan terpadu yang paling efektif untuk memulihkan ekosistem sungai dan menjaga ketersediaan air bersih adalah...',
      options: [
        'menangkap semua ikan yang tersisa lalu menutup sungai dengan beton',
        'menyemprot permukaan sungai dengan pewangi agar bau hilang',
        'membuang sampah hanya pada malam hari agar tidak menyumbat di siang hari',
        'menghentikan pembuangan sampah serta limbah ke sungai, mengolah limbah rumah tangga, dan menanam vegetasi di tepi sungai'
      ],
      answer: 'D',
      hint: 'Atasi sumber pencemaran sekaligus pulihkan daya dukung tepian sungai.',
      solution: '**Konsep:** Pemulihan ekosistem sungai dan ketersediaan air bersih harus dilakukan secara terpadu dengan mengatasi sumber pencemaran dan memulihkan fungsi ekologis sungai.\n\n**Analisis:** Sungai yang keruh, penuh sampah plastik, dan tercemar deterjen mengalami penurunan kualitas air sehingga ikan mati dan air tidak layak pakai. Tindakan paling efektif adalah menghentikan pembuangan sampah serta limbah ke sungai, mengolah limbah rumah tangga sebelum dibuang, dan menanam vegetasi di tepi sungai agar akar tumbuhan menahan erosi serta menjaga daerah resapan. Menutup sungai dengan beton, menyemprot pewangi, atau membuang sampah pada malam hari tidak menyelesaikan sumber pencemaran.\n\n**Kesimpulan:** Tindakan terpadu yang paling efektif adalah menghentikan pembuangan sampah dan limbah ke sungai, mengolah limbah rumah tangga, dan menanam vegetasi di tepi sungai.\n\nJawaban: **D**.'
    })
  ]
});
