import { bab, soal } from '../author.js';

export default bab({
  grade: 4,
  number: 3,
  slug: 'energi-dan-perubahannya',
  title: 'Sumber dan Perubahan Bentuk Energi',
  element: 'Pemahaman IPAS (Energi dan Perubahannya): sumber, bentuk, dan perubahan bentuk energi',
  summary: {
    overview: 'Semua aktivitas kita—mulai dari berjalan, memasak, menyalakan kipas angin, hingga menerangi ruang kelas—memerlukan energi. Bab ini membahas berbagai sumber energi di alam dan sekitar kita, bentuk-bentuk energi, serta perubahan bentuk energi pada peralatan rumah tangga dan pembangkit listrik sederhana.',
    coreConcepts: [
      'Sumber Energi di Sekitar Kita: Energi adalah kemampuan untuk melakukan kerja atau aktivitas. Sumber energi berasal dari alam maupun buatan, seperti matahari (sumber energi panas dan cahaya terbesar di bumi), air yang mengalir, angin yang bertiup, makanan bagi manusia dan hewan, baterai, serta bahan bakar seperti bensin dan gas elpiji.',
      'Bentuk-Bentuk Energi: Energi hadir dalam berbagai bentuk. Energi panas (kalor) menghangatkan atau memasak (api, matahari). Energi cahaya menerangi tempat gelap (matahari, lampu). Energi gerak dimiliki benda bergerak (kipas berputar, air sungai). Energi bunyi berasal dari benda bergetar (gitar, bel). Energi listrik menggerakkan alat elektronik. Energi kimia tersimpan dalam makanan, baterai, dan bahan bakar.',
      'Perubahan Energi pada Alat Rumah Tangga: Energi dapat berubah dari satu bentuk ke bentuk lain yang berguna. Setrika listrik, pengering rambut, dan penanak nasi mengubah energi listrik → energi panas. Kipas angin dan blender mengubah energi listrik → energi gerak. Lampu mengubah energi listrik → energi cahaya (dan sedikit panas). Televisi mengubah energi listrik → energi cahaya dan bunyi.',
      'Perubahan Energi pada Alat Bertumpu Baterai dan Bahan Bakar: Senter mengubah energi kimia pada baterai → energi listrik → energi cahaya. Jam dinding baterai mengubah energi kimia → listrik → gerak jarum jam. Pada kendaraan bermotor, bahan bakar bensin menyimpan energi kimia yang diubah mesin menjadi energi panas dan energi gerak.',
      'Panel Surya dan Pembangkit Listrik Sederhana: Sumber energi alam seperti matahari, air, dan angin dapat dimanfaatkan untuk menghasilkan listrik. Panel surya (sel surya) mengubah energi cahaya matahari langsung menjadi energi listrik. Pembangkit listrik tenaga air (PLTA) memakai aliran air untuk memutar turbin hingga menghasilkan listrik (energi gerak → energi listrik), sedangkan kincir angin memakai energi gerak angin menjadi energi listrik.',
      'Perilaku Hemat Energi: Menggunakan energi secara bijak membantu menjaga ketersediaan sumber energi alam dan mengurangi pencemaran. Contoh perilaku hemat energi adalah mematikan lampu dan kipas saat ruangan kosong, membuka jendela pada siang hari agar mendapat cahaya alami, serta berjalan kaki atau bersepeda untuk jarak dekat.'
    ],
    keyFormulas: [
      { label: 'Setrika & penanak nasi', formula: '\\text{Energi listrik} \\to \\text{Energi panas}' },
      { label: 'Kipas angin & blender', formula: '\\text{Energi listrik} \\to \\text{Energi gerak}' },
      { label: 'Panel surya', formula: '\\text{Energi cahaya matahari} \\to \\text{Energi listrik}' },
      { label: 'Senter baterai', formula: '\\text{Energi kimia} \\to \\text{Energi listrik} \\to \\text{Energi cahaya}' }
    ],
    workedExamples: [
      {
        title: 'Menentukan perubahan energi pada alat rumah tangga',
        problem: 'Ibu menyalakan setrika listrik untuk merapikan seragam sekolah, sementara di ruang tengah kipas angin dinyalakan agar udara terasa sejuk. Jelaskan perubahan bentuk energi pada kedua alat tersebut.',
        solution: 'Pada **setrika listrik**, energi listrik berubah menjadi **energi panas** untuk menghaluskan pakaian.\nPada **kipas angin**, energi listrik berubah menjadi **energi gerak** untuk memutar baling-baling.'
      },
      {
        title: 'Merunut rantai perubahan energi pada senter',
        problem: 'Saat mati lampu, Dina menyalakan senter yang berisi dua buah baterai hingga ruangan menjadi terang. Bagaimana urutan perubahan bentuk energi yang terjadi?',
        solution: 'Baterai menyimpan **energi kimia**. Ketika sakelar senter ditekan, energi kimia berubah menjadi **energi listrik**, lalu bohlam senter mengubahnya menjadi **energi cahaya**.'
      },
      {
        title: 'Memanfaatkan sumber energi alam menjadi listrik',
        problem: 'Sebuah desa pegunungan yang memiliki aliran sungai deras dan curah sinar matahari cerah ingin membangun pembangkit listrik ramah lingkungan. Alat apa yang cocok dipasang dan bagaimana perubahan energinya?',
        solution: 'Desa dapat memasang **kincir air (PLTA sederhana)** yang mengubah **energi gerak air menjadi energi listrik**, serta **panel surya** di atap rumah yang mengubah **energi cahaya matahari menjadi energi listrik**.'
      }
    ],
    misconceptions: [
      'Mengira energi yang telah dipakai langsung lenyap begitu saja. Energi tidak hilang, melainkan berubah menjadi bentuk lain—misalnya lampu yang dinyalakan menghasilkan cahaya sekaligus sedikit panas.',
      'Menganggap makanan hanya menghilangkan rasa lapar dan bukan sumber energi. Makanan menyimpan energi kimia yang diubah tubuh menjadi energi gerak untuk beraktivitas dan panas untuk menjaga suhu tubuh.',
      'Mengira baterai langsung menyimpan cahaya atau gerak. Di dalam baterai tersimpan energi kimia yang baru berubah menjadi listrik ketika dipasang pada rangkaian tertutup.'
    ],
    tutorTip: 'Untuk menentukan perubahan energi pada suatu alat, tanyakan dua hal: energi apa yang dimasukkan agar alat hidup (misal listrik, baterai, atau angin), lalu energi apa yang menjadi kegunaan utamanya!'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Sumber energi panas dan cahaya terbesar yang menerangi dan menghangatkan bumi adalah...',
      options: ['baterai', 'matahari', 'minyak bumi', 'angin'],
      answer: 'B',
      hint: 'Benda langit yang memancarkan sinar sangat terang pada siang hari.',
      solution: '**Konsep:** Matahari merupakan sumber energi panas dan cahaya terbesar bagi bumi.\n\n**Analisis:** Matahari memancarkan energi cahaya dan panas yang sangat besar sehingga menerangi serta menghangatkan bumi dan mendukung kehidupan makhluk hidup. Baterai, minyak bumi, dan angin juga merupakan sumber energi, tetapi bukan sumber energi panas dan cahaya terbesar yang menerangi bumi.\n\n**Kesimpulan:** Sumber energi panas dan cahaya terbesar adalah matahari.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Manusia membutuhkan makanan setiap hari agar memiliki tenaga untuk berjalan, berlari, dan belajar. Bentuk energi yang tersimpan di dalam makanan adalah...',
      options: ['energi listrik', 'energi bunyi', 'energi cahaya', 'energi kimia'],
      answer: 'D',
      hint: 'Bentuk energi ini juga tersimpan di dalam baterai dan bahan bakar.',
      solution: '**Konsep:** Energi kimia adalah energi yang tersimpan dalam bahan, makanan, atau bahan bakar dan dilepaskan melalui reaksi kimia.\n\n**Analisis:** Makanan mengandung zat-zat kimia seperti karbohidrat, protein, dan lemak yang menyimpan energi kimia. Setelah dicerna tubuh, energi tersebut diubah menjadi energi gerak untuk beraktivitas dan energi panas untuk menjaga suhu tubuh. Makanan tidak menyimpan energi listrik, bunyi, atau cahaya.\n\n**Kesimpulan:** Energi yang tersimpan di dalam makanan adalah energi kimia.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Alat rumah tangga berikut yang mengubah energi listrik menjadi energi panas adalah...',
      options: ['setrika listrik', 'kipas angin', 'radio', 'bel listrik'],
      answer: 'A',
      hint: 'Pilih alat yang dimanfaatkan rasa panasnya.',
      solution: '**Konsep:** Perubahan energi listrik menjadi energi panas terjadi pada alat yang kegunaan utamanya menghasilkan kalor.\n\n**Analisis:** Setrika listrik memakai energi listrik untuk memanaskan elemen pemanas sehingga panasnya dapat merapikan pakaian. Jadi perubahan utamanya adalah energi listrik menjadi energi panas. Sebaliknya, kipas angin mengubah listrik menjadi gerak, sedangkan radio dan bel listrik mengubah listrik menjadi bunyi.\n\n**Kesimpulan:** Alat yang mengubah energi listrik menjadi energi panas adalah setrika listrik.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Ketika kipas angin dihubungkan ke stopkontak dan tombolnya ditekan, baling-baling kipas berputar kencang. Perubahan bentuk energi yang terjadi adalah...',
      options: [
        'energi panas menjadi energi gerak',
        'energi gerak menjadi energi listrik',
        'energi listrik menjadi energi gerak',
        'energi bunyi menjadi energi cahaya'
      ],
      answer: 'C',
      hint: 'Kipas memakai listrik untuk memutar baling-balingnya.',
      solution: '**Konsep:** Perubahan bentuk energi terjadi ketika energi berpindah atau diubah dari satu bentuk ke bentuk lain.\n\n**Analisis:** Kipas angin menerima energi listrik dari stopkontak. Energi listrik tersebut diubah oleh motor kipas menjadi energi gerak sehingga baling-baling berputar kencang. Perubahan yang terjadi adalah listrik menjadi gerak, bukan panas menjadi gerak, gerak menjadi listrik, atau bunyi menjadi cahaya.\n\n**Kesimpulan:** Perubahan energi pada kipas angin adalah energi listrik menjadi energi gerak.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Dika memetik senar gitar sehingga terdengar alunan nada yang merdu. Perubahan bentuk energi yang terjadi saat senar dipetik adalah...',
      options: [
        'energi listrik menjadi energi bunyi',
        'energi gerak menjadi energi bunyi',
        'energi panas menjadi energi gerak',
        'energi cahaya menjadi energi bunyi'
      ],
      answer: 'B',
      hint: 'Senar bergerak bergetar saat dipetik sehingga terdengar suara.',
      solution: '**Konsep:** Energi bunyi dihasilkan oleh benda yang bergetar, dan getaran tersebut berasal dari energi gerak.\n\n**Analisis:** Saat senar gitar dipetik, jari menggerakkan senar sehingga senar bergetar. Getaran senar kemudian menggetarkan udara di sekitarnya dan terdengar sebagai bunyi merdu. Dengan demikian, energi gerak dari petikan berubah menjadi energi bunyi, bukan dari listrik, panas, atau cahaya.\n\n**Kesimpulan:** Perubahan energi saat senar gitar dipetik adalah energi gerak menjadi energi bunyi.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Di atap gedung sekolah dipasang panel surya untuk membantu menyalakan lampu ruang kelas. Perubahan bentuk energi yang terjadi pada panel surya tersebut adalah...',
      options: [
        'energi angin menjadi energi panas',
        'energi listrik menjadi energi cahaya',
        'energi panas bumi menjadi energi gerak',
        'energi cahaya matahari menjadi energi listrik'
      ],
      answer: 'D',
      hint: 'Kata "surya" berarti matahari.',
      solution: '**Konsep:** Panel surya mengubah energi cahaya matahari menjadi energi listrik.\n\n**Analisis:** Panel surya dipasang di atap untuk menangkap cahaya matahari. Energi cahaya yang diserap sel surya diubah langsung menjadi energi listrik, yang kemudian dapat digunakan untuk menyalakan lampu kelas atau peralatan listrik lain. Panel surya tidak memanfaatkan angin, panas bumi, atau mengubah listrik menjadi cahaya.\n\n**Kesimpulan:** Perubahan energi pada panel surya adalah energi cahaya matahari menjadi energi listrik.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Saat senter bertenaga baterai dinyalakan untuk menerangi jalan yang gelap, urutan perubahan bentuk energi yang paling tepat adalah...',
      options: [
        'energi kimia → energi listrik → energi cahaya',
        'energi listrik → energi kimia → energi gerak',
        'energi panas → energi listrik → energi bunyi',
        'energi gerak → energi kimia → energi cahaya'
      ],
      answer: 'A',
      hint: 'Ingat bentuk energi yang tersimpan di dalam baterai sebelum menyalakan lampu senter.',
      solution: '**Konsep:** Rangkaian perubahan energi pada alat listrik mengikuti urutan sumber energi hingga keluaran yang dimanfaatkan.\n\n**Analisis:** Baterai senter menyimpan energi kimia. Ketika sakelar dinyalakan, energi kimia diubah menjadi energi listrik yang mengalir ke lampu. Bohlam senter kemudian mengubah energi listrik menjadi energi cahaya untuk menerangi jalan. Urutan yang benar adalah kimia, lalu listrik, lalu cahaya.\n\n**Kesimpulan:** Urutan perubahan energinya adalah energi kimia menjadi energi listrik menjadi energi cahaya.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Contoh pemanfaatan langsung energi panas dan cahaya matahari dalam kegiatan sehari-hari di rumah adalah...',
      options: [
        'menyalakan televisi di ruang keluarga',
        'menggerakkan jarum jam dinding dengan baterai',
        'mengeringkan pakaian basah dan ikan asin di halaman',
        'memutar pisau blender untuk menghaluskan buah'
      ],
      answer: 'C',
      hint: 'Cari kegiatan yang memakai panas dan sinar matahari tanpa kabel listrik.',
      solution: '**Konsep:** Energi panas dan cahaya matahari dapat dimanfaatkan secara langsung dalam kehidupan sehari-hari.\n\n**Analisis:** Menjemur pakaian basah dan ikan asin di halaman memanfaatkan panas matahari untuk menguapkan air sehingga bahan menjadi kering, serta memanfaatkan cahaya matahari secara langsung tanpa listrik. Menyalakan televisi, menggerakkan jam dengan baterai, dan memutar blender semuanya memerlukan energi listrik atau energi kimia dari baterai.\n\n**Kesimpulan:** Contoh pemanfaatan langsung energi panas dan cahaya matahari adalah mengeringkan pakaian basah dan ikan asin.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Pada pembangkit listrik tenaga air (PLTA), aliran air sungai yang deras diarahkan untuk memutar turbin yang terhubung dengan generator. Perubahan bentuk energi utama pada proses tersebut adalah...',
      options: [
        'energi kimia menjadi energi panas',
        'energi gerak menjadi energi listrik',
        'energi cahaya menjadi energi bunyi',
        'energi listrik menjadi energi kimia'
      ],
      answer: 'B',
      hint: 'Air yang mengalir memiliki energi gerak untuk memutar turbin.',
      solution: '**Konsep:** Pada pembangkit listrik tenaga air, energi gerak air diubah menjadi energi listrik melalui turbin dan generator.\n\n**Analisis:** Aliran air sungai yang deras memiliki energi gerak. Air tersebut diarahkan untuk memutar turbin, lalu putaran turbin memutar generator yang mengubah energi gerak menjadi energi listrik. Proses utama ini bukan perubahan energi kimia menjadi panas, cahaya menjadi bunyi, atau listrik menjadi kimia.\n\n**Kesimpulan:** Perubahan energi utama pada PLTA adalah energi gerak menjadi energi listrik.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sepeda motor dapat berjalan di jalan raya setelah tangkinya diisi bahan bakar bensin. Perubahan bentuk energi yang terjadi di dalam mesin sepeda motor adalah...',
      options: [
        'energi kimia menjadi energi panas dan energi gerak',
        'energi listrik menjadi energi cahaya saja',
        'energi gerak menjadi energi kimia di dalam tangki',
        'energi bunyi menjadi energi listrik'
      ],
      answer: 'A',
      hint: 'Bensin menyimpan energi kimia yang dibakar mesin agar kendaraan melaju.',
      solution: '**Konsep:** Bahan bakar menyimpan energi kimia yang ketika dibakar menghasilkan energi panas dan dapat diubah menjadi energi gerak.\n\n**Analisis:** Bensin di dalam tangki mengandung energi kimia. Di dalam mesin, bensin dibakar sehingga menghasilkan energi panas yang mendorong piston dan memutar roda. Dengan demikian, energi kimia berubah menjadi energi panas dan energi gerak sehingga sepeda motor dapat melaju. Perubahan yang terjadi bukan listrik menjadi cahaya atau bunyi menjadi listrik.\n\n**Kesimpulan:** Perubahan energi di dalam mesin sepeda motor adalah energi kimia menjadi energi panas dan energi gerak.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah daerah pesisir pantai memiliki hembusan angin yang kencang dan stabil hampir sepanjang hari. Sumber energi ramah lingkungan yang paling sesuai dikembangkan untuk menghasilkan listrik di daerah itu adalah...',
      options: [
        'pembakaran batu bara dalam jumlah besar',
        'baterai sekali pakai untuk setiap rumah',
        'tenaga angin menggunakan kincir atau turbin angin',
        'kompor minyak tanah di sepanjang pantai'
      ],
      answer: 'C',
      hint: 'Manfaatkan potensi alam yang berlimpah dan dapat diperbarui di pesisir tersebut.',
      solution: '**Konsep:** Energi angin merupakan sumber energi terbarukan yang ramah lingkungan dan dapat diubah menjadi energi listrik menggunakan turbin angin.\n\n**Analisis:** Daerah pesisir memiliki hembusan angin yang kencang dan stabil hampir sepanjang hari. Potensi ini paling sesuai dimanfaatkan dengan kincir atau turbin angin yang berputar karena dorongan angin untuk menghasilkan listrik. Pembakaran batu bara dan kompor minyak tanah justru mencemari udara, sedangkan baterai sekali pakai tidak memanfaatkan energi angin dan menghasilkan limbah.\n\n**Kesimpulan:** Sumber energi ramah lingkungan yang paling sesuai adalah tenaga angin menggunakan kincir atau turbin angin.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Pada beberapa sepeda, terdapat alat kecil bernama dinamo yang menempel di ban sepeda. Saat anak mengayuh sepeda pada malam hari, putaran roda menggerakkan dinamo sehingga lampu depan sepeda menyala. Urutan perubahan energi sejak tubuh mengayuh hingga lampu menyala adalah...',
      options: [
        'energi cahaya → energi listrik → energi gerak',
        'energi panas → energi bunyi → energi cahaya',
        'energi listrik → energi kimia → energi gerak',
        'energi kimia makanan → energi gerak → energi listrik → energi cahaya'
      ],
      answer: 'D',
      hint: 'Mulai dari energi dalam tubuh pengayuh, putaran roda, dinamo, sampai lampu menyala.',
      solution: '**Konsep:** Energi dapat mengalami beberapa kali perubahan dari sumbernya hingga menjadi bentuk energi yang dimanfaatkan.\n\n**Analisis:** Tubuh pengayuh mengolah energi kimia dari makanan menjadi energi gerak untuk mengayuh sepeda. Putaran roda kemudian menggerakkan dinamo. Dinamo mengubah energi gerak menjadi energi listrik, dan energi listrik tersebut dialirkan ke lampu sehingga berubah menjadi energi cahaya. Urutan yang lengkap adalah kimia makanan, gerak, listrik, lalu cahaya.\n\n**Kesimpulan:** Urutan perubahan energinya adalah energi kimia makanan menjadi energi gerak menjadi energi listrik menjadi energi cahaya.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Perhatikan daftar pasangan alat dan perubahan energi utamanya berikut: (1) pemanggang roti: listrik → panas, (2) televisi: listrik → cahaya dan bunyi, (3) blender: listrik → panas, (4) bel listrik: listrik → cahaya. Pasangan yang tepat ditunjukkan oleh nomor...',
      options: ['(1) dan (3)', '(1) dan (2)', '(2) dan (4)', '(3) dan (4)'],
      answer: 'B',
      hint: 'Periksa kegunaan utama blender (memutar pisau) dan bel listrik (mengeluarkan suara).',
      solution: '**Konsep:** Setiap alat listrik memiliki perubahan energi utama sesuai fungsinya.\n\n**Analisis:** Pemanggang roti memanfaatkan panas sehingga perubahan utamanya listrik menjadi panas, sehingga nomor (1) benar. Televisi menghasilkan gambar dan suara sehingga listrik berubah menjadi cahaya dan bunyi, sehingga nomor (2) benar. Blender memutar pisau sehingga perubahan utamanya listrik menjadi gerak, bukan panas, dan bel listrik menghasilkan bunyi, bukan cahaya, sehingga nomor (3) dan (4) salah.\n\n**Kesimpulan:** Pasangan alat dan perubahan energi yang tepat ditunjukkan oleh nomor (1) dan (2).\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah lampu meja yang dinyalakan selama dua jam terasa hangat ketika bagian kap di dekat bohlam didekati tangan. Pengamatan ini menunjukkan bahwa...',
      options: [
        'lampu menghilangkan sebagian energi listrik sehingga musnah',
        'energi listrik di kabel berubah menjadi energi kimia',
        'sebagian energi listrik juga berubah menjadi energi panas selain energi cahaya',
        'energi cahaya berubah kembali menjadi energi gerak'
      ],
      answer: 'C',
      hint: 'Energi tidak hilang, melainkan dapat berubah menjadi lebih dari satu bentuk energi.',
      solution: '**Konsep:** Hukum kekekalan energi menyatakan energi tidak dapat dimusnahkan, melainkan hanya berubah bentuk, dan satu alat dapat menghasilkan lebih dari satu bentuk energi.\n\n**Analisis:** Lampu meja memanfaatkan energi listrik terutama untuk menghasilkan energi cahaya. Namun, sebagian energi listrik juga berubah menjadi energi panas sehingga kap lampu terasa hangat saat didekati. Panas tersebut bukan tanda energi musnah atau berubah menjadi energi kimia, melainkan perubahan bentuk energi yang menyertai kerja lampu.\n\n**Kesimpulan:** Sebagian energi listrik juga berubah menjadi energi panas selain energi cahaya.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Pada siang hari yang cerah, jendela kelas sudah dibuka sehingga cahaya matahari menerangi ruangan dengan baik, tetapi lampu kelas masih menyala dan kipas angin tetap berputar saat semua siswa keluar beristirahat. Sikap penghematan energi yang paling tepat adalah...',
      options: [
        'mematikan lampu dan kipas angin saat kelas kosong serta memanfaatkan cahaya matahari',
        'menutup rapat semua tirai jendela lalu menyalakan seluruh lampu kelas',
        'membiarkan kipas tetap menyala agar ruangan terlihat lebih terang',
        'mengganti jendela kaca dengan dinding tertutup agar udara tidak keluar'
      ],
      answer: 'A',
      hint: 'Jangan biarkan alat listrik menyala sia-sia ketika tidak dipakai.',
      solution: '**Konsep:** Penghematan energi dilakukan dengan menggunakan energi secukupnya dan tidak membiarkan alat listrik menyala saat tidak diperlukan.\n\n**Analisis:** Pada siang hari yang cerah, cahaya matahari sudah cukup menerangi kelas. Saat semua siswa keluar beristirahat, lampu dan kipas angin yang tetap menyala hanya membuang energi secara sia-sia. Sikap paling tepat adalah mematikan lampu dan kipas angin saat kelas kosong serta memanfaatkan cahaya matahari secara alami. Menutup tirai lalu menyalakan semua lampu, membiarkan kipas menyala, atau menutup jendela justru meningkatkan pemborosan energi.\n\n**Kesimpulan:** Sikap penghematan energi yang paling tepat adalah mematikan lampu dan kipas angin saat kelas kosong serta memanfaatkan cahaya matahari.\n\nJawaban: **A**.'
    })
  ]
});
