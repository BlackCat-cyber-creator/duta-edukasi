import { bab, soal } from '../author.js';

const SAWAH = {
  type: 'food-web',
  props: {
    title: 'Jaring-Jaring Makanan di Sawah',
    caption: '*Arah panah: dari yang dimakan ke yang memakan',
    nodes: [
      { id: 'padi', label: 'Padi', x: 0.0, y: 0.85 },
      { id: 'belalang', label: 'Belalang', x: 0.35, y: 0.55 },
      { id: 'tikus', label: 'Tikus', x: 0.35, y: 1.0 },
      { id: 'katak', label: 'Katak', x: 0.7, y: 0.4 },
      { id: 'ular', label: 'Ular', x: 1.0, y: 0.75 },
      { id: 'elang', label: 'Elang', x: 1.0, y: 0.0 }
    ],
    edges: [['padi', 'belalang'], ['padi', 'tikus'], ['belalang', 'katak'], ['katak', 'ular'], ['tikus', 'ular'], ['ular', 'elang']]
  }
};

export default bab({
  grade: 7,
  number: 6,
  slug: 'ekologi-keanekaragaman-hayati',
  title: 'Ekologi dan Pelestarian Lingkungan',
  element: 'Makhluk hidup dan lingkungannya: interaksi dan upaya mengatasi perubahan iklim',
  summary: {
    overview: 'Makhluk hidup tidak dapat hidup sendiri; ia berinteraksi dengan makhluk hidup lain dan lingkungan tak hidupnya. Bab ini membahas pengaruh lingkungan terhadap organisme, interaksi antarkomponen ekosistem (rantai dan jaring makanan, pola interaksi), keanekaragaman hayati Indonesia, serta pengaruh manusia terhadap ekosistem dan upaya pelestariannya di tengah perubahan iklim.',
    coreConcepts: [
      'Komponen dan Tingkatan Organisasi Ekosistem: Ekosistem terdiri atas komponen biotik (makhluk hidup) dan abiotik (air, tanah, udara, cahaya, suhu). Tingkatan organisasi: individu (satu makhluk hidup) → populasi (sekelompok individu sejenis di satu tempat) → komunitas (beberapa populasi berbeda) → ekosistem (komunitas + lingkungan abiotiknya) → bioma → biosfer.',
      'Peran Makhluk Hidup dalam Ekosistem: Produsen (tumbuhan hijau) membuat makanan sendiri melalui fotosintesis. Konsumen memakan makhluk hidup lain: konsumen I (herbivor) memakan produsen, konsumen II memakan konsumen I, dan seterusnya. Dekomposer (bakteri, jamur) menguraikan sisa makhluk hidup menjadi zat hara.',
      'Rantai Makanan, Jaring Makanan, dan Piramida Ekologi: Rantai makanan adalah urutan makan-dimakan dengan arah tertentu (panah menunjuk ke pemakan). Jaring makanan adalah gabungan beberapa rantai makanan yang saling berhubungan. Energi berkurang di setiap tingkat trofik (hanya sekitar 10% yang diteruskan), sehingga piramida energi selalu meruncing ke atas.',
      'Pola Interaksi: Simbiosis mutualisme (keduanya untung, contoh lebah dan bunga), komensalisme (satu untung, yang lain tidak dirugikan, contoh anggrek pada pohon), parasitisme (satu untung, yang lain rugi, contoh benalu pada pohon mangga). Ada juga predasi (pemangsaan) dan kompetisi (persaingan memperebutkan makanan atau tempat).',
      'Keanekaragaman Hayati Indonesia: Keanekaragaman tingkat gen (variasi dalam satu jenis, misal mangga harum manis dan mangga golek), tingkat jenis (berbagai spesies dalam satu genus/famili, misal harimau dan kucing), dan tingkat ekosistem (hutan hujan, mangrove, terumbu karang). Garis Wallace dan Weber membagi fauna Indonesia menjadi tipe Asiatis (barat), peralihan (Sulawesi, Nusa Tenggara), dan Australis (timur).',
      'Pelestarian dan Perubahan Iklim: Pelestarian in situ dilakukan di habitat aslinya (taman nasional, cagar alam), sedangkan ex situ di luar habitat aslinya (kebun binatang, kebun raya, bank biji). Penebangan dan pembakaran hutan mengurangi penyerap karbon dioksida sehingga memperparah pemanasan global. Upaya mitigasi: reboisasi, menanam mangrove, menghemat energi, dan mengurangi sampah.'
    ],
    keyFormulas: [
      { label: 'Tingkatan organisasi', formula: '\\text{individu} \\to \\text{populasi} \\to \\text{komunitas} \\to \\text{ekosistem} \\to \\text{bioma} \\to \\text{biosfer}' },
      { label: 'Aliran energi (aturan 10%)', formula: 'E_{\\text{tingkat berikutnya}} \\approx 10\\% \\times E_{\\text{tingkat sebelumnya}}' }
    ],
    workedExamples: [
      {
        title: 'Menentukan peran dalam rantai makanan',
        problem: 'Rantai makanan: rumput → kelinci → ular → elang. Tentukan produsen, konsumen I, konsumen II, dan konsumen puncak.',
        solution: 'Produsen = rumput; konsumen I (herbivor) = kelinci; konsumen II = ular; konsumen III sekaligus konsumen puncak = elang.'
      },
      {
        title: 'Menghitung energi dengan aturan 10%',
        problem: 'Produsen dalam suatu ekosistem menyimpan 20.000 kJ energi. Berapa energi yang sampai ke konsumen II?',
        solution: 'Konsumen I ≈ 10% × 20.000 = 2.000 kJ. Konsumen II ≈ 10% × 2.000 = **200 kJ**.'
      },
      {
        title: 'Menebak dampak gangguan',
        problem: 'Pada rantai padi → tikus → ular, ular banyak diburu manusia. Apa yang terjadi?',
        solution: 'Pemangsa tikus berkurang sehingga populasi tikus meningkat, akibatnya tanaman padi banyak dimakan dan panen menurun. Keseimbangan ekosistem terganggu.'
      }
    ],
    misconceptions: [
      'Menggambar panah rantai makanan dari pemakan ke yang dimakan. Panah menunjukkan arah aliran energi, yaitu dari yang dimakan menuju yang memakan.',
      'Menganggap populasi berisi berbagai jenis makhluk hidup. Populasi hanya berisi satu jenis; kumpulan berbagai jenis disebut komunitas.',
      'Menganggap dekomposer tidak penting. Tanpa dekomposer, zat hara tidak kembali ke tanah dan produsen kekurangan nutrisi.'
    ],
    tutorTip: 'Untuk soal jaring makanan, telusuri satu per satu jalur panahnya dengan jari, lalu hitung tingkat trofik dari produsen (tingkat I). Satu hewan bisa menjadi konsumen I di satu rantai dan konsumen II di rantai lain.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Sekelompok rusa sejenis yang hidup di padang rumput Taman Nasional Baluran disebut...',
      options: ['individu', 'populasi', 'komunitas', 'ekosistem'],
      answer: 'B',
      hint: 'Kelompok makhluk hidup sejenis di satu tempat.',
      solution: '**Konsep:** Individu adalah satu makhluk hidup tunggal. Populasi adalah sekelompok individu sejenis yang hidup di tempat dan waktu yang sama. Komunitas adalah kumpulan berbagai populasi yang hidup bersama di suatu tempat. Ekosistem adalah komunitas beserta komponen abiotiknya.\n\n**Analisis:** Sekelompok rusa sejenis yang hidup di padang rumput Taman Nasional Baluran merupakan kumpulan individu dari satu spesies yang sama pada tempat dan waktu yang sama. Kumpulan ini belum mencakup spesies lain sehingga belum membentuk komunitas, dan belum melibatkan komponen tak hidup sehingga belum membentuk ekosistem.\n\n**Kesimpulan:** Sekelompok rusa sejenis tersebut disebut populasi.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Berikut ini yang termasuk komponen abiotik dalam ekosistem kolam adalah...',
      options: ['ikan dan air', 'ganggang dan lumpur', 'katak dan bakteri', 'cahaya matahari dan suhu'],
      answer: 'D',
      hint: 'Abiotik = komponen tak hidup.',
      solution: '**Konsep:** Komponen ekosistem dibedakan menjadi komponen biotik (makhluk hidup) dan komponen abiotik (benda tak hidup seperti cahaya, suhu, air, tanah, dan udara).\n\n**Analisis:** Cahaya matahari dan suhu merupakan komponen tak hidup sehingga termasuk abiotik. Pilihan A mencampur ikan (biotik) dengan air (abiotik). Pilihan B mencampur ganggang (biotik) dengan lumpur (campuran bahan tak hidup dan sisa organisme). Pilihan C berisi katak dan bakteri yang keduanya biotik. Jadi hanya pilihan D yang seluruhnya abiotik.\n\n**Kesimpulan:** Yang termasuk komponen abiotik adalah cahaya matahari dan suhu.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bunga anggrek menempel pada batang pohon untuk mendapatkan cahaya matahari, sedangkan pohon tidak dirugikan. Hubungan ini disebut simbiosis...',
      options: ['mutualisme', 'parasitisme', 'komensalisme', 'predasi'],
      answer: 'C',
      hint: 'Satu pihak untung, pihak lain tidak untung dan tidak rugi.',
      solution: '**Konsep:** Simbiosis komensalisme adalah hubungan antara dua makhluk hidup yang satu pihak diuntungkan dan pihak lain tidak diuntungkan tetapi juga tidak dirugikan. Mutualisme sama-sama untung, parasitisme satu untung dan satu rugi, sedangkan predasi adalah hubungan pemangsa dan mangsanya.\n\n**Analisis:** Anggrek yang menempel pada pohon memperoleh tempat tumbuh yang lebih tinggi sehingga mendapat cahaya matahari lebih banyak. Pohon tidak dirugikan karena anggrek hanya menempel dan tidak mengisap zat makanan dari pohon; anggrek membuat makanan sendiri melalui fotosintesis. Sesuai dengan ciri komensalisme.\n\n**Kesimpulan:** Hubungan anggrek dan pohon tersebut adalah simbiosis komensalisme.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bakteri dan jamur yang menguraikan sisa-sisa makhluk hidup yang mati berperan sebagai...',
      options: ['dekomposer', 'produsen', 'konsumen I', 'konsumen puncak'],
      answer: 'A',
      hint: 'Mereka "mendaur ulang" zat hara ke tanah.',
      solution: '**Konsep:** Dalam ekosistem, produsen membuat makanan sendiri melalui fotosintesis, konsumen memakan organisme lain, dan dekomposer menguraikan sisa-sisa makhluk hidup yang mati.\n\n**Analisis:** Bakteri dan jamur menguraikan senyawa organik dari sisa makhluk hidup yang mati menjadi zat hara anorganik yang dapat diserap kembali oleh tumbuhan. Peran ini disebut dekomposer atau pengurai. Produsen seperti tumbuhan hijau justru menghasilkan bahan organik, konsumen I adalah herbivor, dan konsumen puncak adalah predator teratas dalam rantai makanan.\n\n**Kesimpulan:** Bakteri dan jamur yang menguraikan sisa makhluk hidup berperan sebagai dekomposer.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pelestarian hewan langka komodo di Taman Nasional Komodo, habitat aslinya, termasuk pelestarian...',
      options: ['ex situ', 'in situ', 'budidaya', 'reboisasi'],
      answer: 'B',
      hint: 'Pelestarian jenis ini dilakukan langsung di habitat atau ekosistem asli tempat makhluk hidup tersebut berada.',
      solution: '**Konsep:** Pelestarian keanekaragaman hayati dibedakan menjadi pelestarian in situ dan ex situ. In situ adalah pelestarian yang dilakukan di habitat asli makhluk hidup, sedangkan ex situ dilakukan di luar habitat asli, misalnya kebun binatang, kebun raya, atau taman safari.\n\n**Analisis:** Komodo dilindungi di Taman Nasional Komodo yang merupakan habitat aslinya. Perlindungan yang dilakukan langsung di ekosistem asli tersebut termasuk pelestarian in situ. Pelestarian ex situ contohnya memelihara komodo di kebun binatang. Budidaya dan reboisasi bukan istilah yang tepat untuk pelestarian jenis di habitat aslinya.\n\n**Kesimpulan:** Pelestarian komodo di Taman Nasional Komodo termasuk pelestarian in situ.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Perhatikan jaring-jaring makanan di sawah pada gambar. Organisme yang berperan sebagai konsumen I adalah...',
      options: ['padi dan belalang', 'katak dan tikus', 'belalang dan tikus', 'ular dan elang'],
      answer: 'C',
      hint: 'Konsumen I memakan produsen (padi) secara langsung.',
      solution: '**Konsep:** Dalam jaring-jaring makanan, produsen adalah organisme autotrof seperti padi. Konsumen I adalah organisme yang memakan produsen secara langsung (herbivor). Konsumen II memakan konsumen I, dan seterusnya. Arah panah menunjukkan alur energi dari yang dimakan menuju yang memakan.\n\n**Analisis:** Pada jaring-jaring makanan sawah, panah dari padi menuju belalang dan tikus menunjukkan bahwa belalang dan tikus memakan padi secara langsung. Keduanya menduduki tingkat trofik konsumen I. Padi adalah produsen, sedangkan katak, ular, dan elang menempati tingkat konsumen yang lebih tinggi karena memakan hewan lain.\n\n**Kesimpulan:** Organisme yang berperan sebagai konsumen I adalah belalang dan tikus.\n\nJawaban: **C**.',
      visual: SAWAH
    }),
    soal({
      level: 'Sedang',
      q: 'Berdasarkan jaring-jaring makanan di sawah pada gambar, jika populasi ular menurun drastis karena diburu, yang paling mungkin terjadi adalah...',
      options: [
        'populasi tikus dan katak meningkat',
        'populasi padi meningkat',
        'populasi elang meningkat',
        'populasi belalang menurun karena tidak ada makanan'
      ],
      answer: 'A',
      hint: 'Ular memakan tikus dan katak.',
      solution: '**Konsep:** Dalam jaring-jaring makanan, setiap populasi dikendalikan oleh pemangsanya. Jika populasi pemangsa menurun, populasi mangsa cenderung meningkat karena berkurangnya tekanan predasi.\n\n**Analisis:** Ular memangsa tikus dan katak. Jika populasi ular menurun drastis karena diburu, populasi tikus dan katak tidak lagi banyak dimakan sehingga cenderung meningkat. Tikus yang meningkat akan memakan lebih banyak padi sehingga populasi padi justru menurun. Elang sebagai pemakan ular dan hewan lain juga kekurangan makanan sehingga populasinya menurun, bukan meningkat. Belalang tidak bergantung langsung pada ular, sehingga tidak serta-merta menurun.\n\n**Kesimpulan:** Akibat yang paling mungkin adalah populasi tikus dan katak meningkat.\n\nJawaban: **A**.',
      visual: SAWAH
    }),
    soal({
      level: 'Sedang',
      q: 'Varietas mangga harum manis, mangga golek, dan mangga manalagi menunjukkan keanekaragaman hayati tingkat...',
      options: ['ekosistem', 'jenis', 'kingdom', 'gen'],
      answer: 'D',
      hint: 'Semuanya masih satu spesies, yaitu Mangifera indica.',
      solution: '**Konsep:** Keanekaragaman hayati tingkat gen adalah variasi sifat dalam satu spesies yang sama akibat perbedaan susunan gen. Keanekaragaman tingkat jenis adalah variasi antarspecies dalam satu genus atau famili, sedangkan keanekaragaman tingkat ekosistem adalah variasi ekosistem pada suatu wilayah.\n\n**Analisis:** Mangga harum manis, mangga golek, dan mangga manalagi merupakan varietas dari satu spesies yang sama, yaitu *Mangifera indica*. Perbedaan rasa, bentuk buah, dan ukuran buah pada ketiganya timbul dari perbedaan susunan gen dalam spesies yang sama. Karena masih satu spesies, keanekaragaman ini bukan tingkat jenis, apalagi tingkat ekosistem atau kingdom.\n\n**Kesimpulan:** Varietas mangga tersebut menunjukkan keanekaragaman hayati tingkat gen.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Fauna Indonesia bagian timur seperti kanguru pohon dan burung cenderawasih termasuk tipe...',
      options: ['Asiatis', 'Australis', 'peralihan', 'Oriental'],
      answer: 'B',
      hint: 'Fauna di timur garis Weber mirip fauna benua Australia.',
      solution: '**Konsep:** Fauna Indonesia dibagi menjadi tiga tipe berdasarkan garis Wallace dan garis Weber: tipe Asiatis di bagian barat, tipe peralihan di wilayah tengah (Sulawesi, Nusa Tenggara, dan Maluku), serta tipe Australis di bagian timur.\n\n**Analisis:** Garis Weber berada di sebelah timur Indonesia tengah. Fauna di sebelah timur garis Weber, terutama Papua dan sekitarnya, memiliki ciri mirip fauna benua Australia. Kanguru pohon dan burung cenderawasih merupakan contoh khas fauna tipe Australis. Fauna Asiatis contohnya gajah dan harimau, sedangkan fauna peralihan contohnya anoa dan komodo.\n\n**Kesimpulan:** Kanguru pohon dan burung cenderawasih termasuk fauna tipe Australis.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Lebah mengisap nektar bunga, sementara bunga terbantu penyerbukannya. Pola interaksi yang sama ditunjukkan oleh...',
      options: [
        'benalu dan pohon mangga',
        'ikan remora dan ikan hiu',
        'burung jalak dan kerbau',
        'kucing dan tikus'
      ],
      answer: 'C',
      hint: 'Lebah dan bunga sama-sama untung (mutualisme).',
      solution: '**Konsep:** Simbiosis mutualisme adalah hubungan dua makhluk hidup yang saling menguntungkan. Parasitisme satu pihak untung dan satu rugi, komensalisme satu untung dan satu tidak dirugikan, sedangkan predasi adalah hubungan pemangsa dan mangsa.\n\n**Analisis:** Lebah mengisap nektar bunga sehingga mendapat makanan, sementara bunga terbantu proses penyerbukannya. Keduanya saling untung, jadi pola interaksi ini adalah mutualisme. Burung jalak memakan kutu di tubuh kerbau sehingga jalak mendapat makanan dan kerbau terbebas dari kutu, sehingga juga mutualisme. Benalu dan pohon mangga adalah parasitisme, ikan remora dan hiu adalah komensalisme, sedangkan kucing dan tikus adalah predasi.\n\n**Kesimpulan:** Pola interaksi yang sama ditunjukkan oleh burung jalak dan kerbau.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Perhatikan jaring-jaring makanan di sawah pada gambar. Ular dapat menempati tingkat trofik yang berbeda. Pernyataan yang benar adalah...',
      options: [
        'ular hanya sebagai konsumen II',
        'ular sebagai konsumen II pada rantai melalui tikus dan konsumen III pada rantai melalui katak',
        'ular sebagai konsumen I karena memakan katak',
        'ular sebagai konsumen puncak pada semua rantai'
      ],
      answer: 'B',
      hint: 'Hitung tingkat trofik pada rantai padi → tikus → ular dan padi → belalang → katak → ular.',
      solution: '**Konsep:** Tingkat trofik dalam rantai makanan menunjukkan posisi organisme: produsen (trofik I), konsumen I (trofik II), konsumen II (trofik III), konsumen III (trofik IV), dan seterusnya. Organisme dapat menempati tingkat trofik berbeda jika memakan organisme dari berbagai tingkat trofik.\n\n**Analisis:** Pada rantai padi → tikus → ular, ular memakan konsumen I (tikus) sehingga ular berperan sebagai konsumen II. Pada rantai padi → belalang → katak → ular, ular memakan konsumen II (katak) sehingga ular berperan sebagai konsumen III. Elang menempati tingkat yang lebih tinggi dan berperan sebagai konsumen puncak, bukan ular.\n\n**Kesimpulan:** Ular berperan sebagai konsumen II pada rantai melalui tikus dan konsumen III pada rantai melalui katak.\n\nJawaban: **B**.',
      visual: SAWAH
    }),
    soal({
      level: 'Tantangan',
      q: 'Produsen pada suatu ekosistem mengandung energi 50.000 kJ. Jika hanya 10% energi yang diteruskan ke setiap tingkat trofik berikutnya, energi yang diterima konsumen III adalah...',
      options: ['5.000 kJ', '500 kJ', '50 kJ', '5 kJ'],
      answer: 'C',
      hint: 'Produsen → konsumen I → konsumen II → konsumen III: tiga kali dikali 10%.',
      solution: '**Diketahui:**\n- Energi produsen = $50.000\\text{ kJ}$\n- Efisiensi antar tingkat trofik = $10\\% = 0{,}1$ per tingkat\n\n**Ditanya:** Energi yang diterima konsumen III.\n\n**Langkah Penyelesaian:**\n1. Tuliskan pola perpindahan energi: produsen → konsumen I → konsumen II → konsumen III. Setiap tingkat hanya meneruskan $10\\%$ energi ke tingkat berikutnya, sehingga energi konsumen III adalah energi produsen dikali $(0{,}1)^3$.\n2. Hitung energi tiap tingkat secara berurutan:\n\n$$E_{\\text{konsumen I}} = 50.000 \\times 0{,}1 = 5.000\\text{ kJ}$$\n\n$$E_{\\text{konsumen II}} = 5.000 \\times 0{,}1 = 500\\text{ kJ}$$\n\n$$E_{\\text{konsumen III}} = 500 \\times 0{,}1 = 50\\text{ kJ}$$\n\n3. Atau secara langsung: $50.000 \\times (0{,}1)^3 = 50.000 \\times 0{,}001 = 50\\text{ kJ}$.\n\n**Kesimpulan:** Energi yang diterima konsumen III adalah $50\\text{ kJ}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Di sebuah daerah, petani menyemprotkan pestisida secara berlebihan sehingga banyak katak dan burung pemakan serangga mati. Akibat jangka panjang yang paling mungkin adalah...',
      options: [
        'populasi serangga hama makin tidak terkendali karena pemangsanya berkurang',
        'populasi serangga hama hilang selamanya',
        'tanaman padi tumbuh lebih subur',
        'ekosistem sawah menjadi lebih seimbang'
      ],
      answer: 'A',
      hint: 'Pikirkan siapa yang mengendalikan populasi serangga secara alami.',
      solution: '**Konsep:** Dalam ekosistem, katak dan burung pemakan serangga berperan sebagai predator alami yang mengendalikan populasi serangga. Pestisida berlebihan dapat membunuh predator tersebut dan meninggalkan serangga hama yang kebal.\n\n**Analisis:** Jika katak dan burung pemakan serangga mati terkena pestisida, serangga hama tidak lagi banyak dimangsa. Serangga hama yang resisten terhadap pestisida akan berkembang biak dengan cepat sehingga populasinya makin tidak terkendali. Akibatnya tanaman padi makin banyak dimakan hama, bukan makin subur, dan keseimbangan ekosistem sawah terganggu. Serangga hama tidak hilang karena justru kehilangan pemangsanya.\n\n**Kesimpulan:** Akibat jangka panjang yang paling mungkin adalah populasi serangga hama makin tidak terkendali karena pemangsanya berkurang.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Hutan mangrove di pantai banyak ditebang untuk tambak. Selain merusak tempat berkembang biak ikan, dampak penebangan mangrove terhadap perubahan iklim adalah...',
      options: [
        'menambah oksigen di udara',
        'mengurangi tumbuhan penyerap karbon dioksida sehingga memperparah pemanasan global',
        'menurunkan suhu permukaan laut',
        'tidak berpengaruh karena mangrove tumbuh di air'
      ],
      answer: 'B',
      hint: 'Tumbuhan menyerap CO₂ saat fotosintesis.',
      solution: '**Konsep:** Tumbuhan seperti mangrove menyerap karbon dioksida ($\\text{CO}_2$) dari udara pada proses fotosintesis dan menyimpannya dalam bentuk karbon organik di jaringan tumbuhan serta sedimen. Karbon dioksida adalah gas rumah kaca utama.\n\n**Analisis:** Hutan mangrove merupakan penyerap dan penyimpan karbon dalam jumlah besar. Ketika mangrove ditebang untuk dijadikan tambak, kemampuan menyerap $\\text{CO}_2$ berkurang, sementara karbon yang tersimpan dalam tumbuhan dan tanah dapat terlepas kembali ke atmosfer. Akibatnya konsentrasi gas rumah kaca meningkat sehingga pemanasan global makin parah. Mangrove di air tetap berperan dalam siklus karbon, sehingga pernyataan tidak berpengaruh tidak tepat.\n\n**Kesimpulan:** Penebangan mangrove mengurangi tumbuhan penyerap karbon dioksida sehingga memperparah pemanasan global.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Bunga bangkai (*Amorphophallus titanum*) yang terancam punah dikembangbiakkan di Kebun Raya Bogor, sementara habitat aslinya di hutan Sumatra juga dilindungi. Kesimpulan yang tepat adalah...',
      options: [
        'kedua upaya termasuk pelestarian in situ',
        'kedua upaya termasuk pelestarian ex situ',
        'pengembangbiakan di kebun raya termasuk in situ, perlindungan hutan termasuk ex situ',
        'pengembangbiakan di kebun raya termasuk ex situ, perlindungan hutan termasuk in situ'
      ],
      answer: 'D',
      hint: 'Bedakan di habitat asli dan di luar habitat asli.',
      solution: '**Konsep:** Pelestarian in situ adalah pelestarian yang dilakukan di habitat asli spesies tersebut. Pelestarian ex situ adalah pelestarian yang dilakukan di luar habitat asli, misalnya di kebun raya, kebun binatang, atau penangkaran.\n\n**Analisis:** Bunga bangkai yang dikembangbiakkan di Kebun Raya Bogor berada di luar habitat aslinya, sehingga upaya tersebut termasuk pelestarian ex situ. Sementara itu, perlindungan hutan Sumatra sebagai habitat asli bunga bangkai merupakan pelestarian in situ. Kedua upaya tersebut saling melengkapi untuk menjaga kelestarian spesies yang terancam punah.\n\n**Kesimpulan:** Pengembangbiakan di kebun raya termasuk ex situ, sedangkan perlindungan hutan Sumatra termasuk in situ.\n\nJawaban: **D**.'
    })
  ]
});
