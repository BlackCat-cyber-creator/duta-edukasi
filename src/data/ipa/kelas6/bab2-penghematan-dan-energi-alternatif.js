import { bab, soal } from '../author.js';

export default bab({
  grade: 6,
  number: 2,
  slug: 'penghematan-dan-energi-alternatif',
  title: 'Efisiensi Energi dan Energi Terbarukan',
  element: 'Pemahaman IPAS: penghematan energi, energi alternatif, dan mitigasi perubahan iklim',
  summary: {
    overview: 'Lampu di ruang kelas, kipas angin, dan kendaraan bermotor membutuhkan energi agar dapat bekerja. Sebagian besar energi kita masih berasal dari bahan bakar fosil yang terbatas dan memicu pemanasan global. Bab ini membahas keterbatasan energi fosil dan krisis energi, cara menghemat energi di rumah dan sekolah, pemanfaatan berbagai sumber energi terbarukan di sekitar kita, serta peran efisiensi dan energi bersih dalam mitigasi perubahan iklim.',
    coreConcepts: [
      'Keterbatasan Energi Fosil dan Krisis Energi: Bahan bakar fosil seperti minyak bumi, batu bara, dan gas alam terbentuk dari sisa makhluk hidup yang tertimbun jutaan tahun lalu. Karena pembentukannya sangat lambat sementara pemakaian manusia sangat cepat, sumber energi ini bersifat tak terbarukan dan persediaannya makin menipis. Jika kebutuhan listrik dan bahan bakar terus naik sedangkan pasokan menipis, dapat terjadi krisis energi sekaligus meningkatnya emisi gas rumah kaca.',
      'Cara Menghemat Energi di Rumah dan Sekolah: Menghemat energi berarti menggunakan energi secara bijak sesuai kebutuhan agar tidak terbuang percuma. Contoh nyata: mematikan lampu, televisi, kipas, dan AC saat tidak digunakan; mengganti lampu pijar dengan lampu LED hemat energi; memanfaatkan cahaya matahari dan ventilasi alami pada siang hari; menyetrika pakaian sekaligus dalam jumlah banyak; serta berjalan kaki, bersepeda, atau naik angkutan umum untuk jarak dekat guna menghemat bahan bakar minyak.',
      'Energi Surya, Angin, dan Air: Sumber energi terbarukan berasal dari alam yang terus tersedia dan rendah emisi karbon. Panel surya pada pembangkit listrik tenaga surya (PLTS) mengubah energi cahaya matahari langsung menjadi energi listrik. Pembangkit listrik tenaga bayu atau angin (PLTB) memakai kincir untuk memutar turbin dan generator sehingga energi gerak angin berubah menjadi listrik. Pembangkit listrik tenaga air (PLTA) dan mikrohidro memanfaatkan energi gerak aliran atau jatuhan air sungai dan bendungan untuk memutar turbin penghasil listrik.',
      'Energi Panas Bumi, Biomassa, dan Biogas: Indonesia berada di jalur gunung api sehingga kaya energi panas bumi (geotermal); uap panas dari dalam bumi dialirkan untuk memutar turbin pembangkit listrik tenaga panas bumi (PLTP). Biomassa berasal dari bahan organik seperti kayu, sekam padi, dan limbah pertanian yang dapat dimanfaatkan sebagai sumber energi. Kotoran ternak dan sampah organik juga dapat difermentasi dalam tangki kedap udara menjadi biogas untuk bahan bakar memasak dan penerangan.',
      'Mitigasi Perubahan Iklim dengan Energi Bersih: Pembakaran batu bara dan bensin melepaskan gas rumah kaca seperti karbon dioksida yang menahan panas matahari di atmosfer, sehingga memicu pemanasan global, cuaca ekstrem, dan mencairnya es kutub. Upaya mitigasi bertujuan mengurangi sumber penyebabnya: menghemat pemakaian listrik dan bahan bakar, beralih ke sumber energi alternatif sesuai potensi sumber daya alam di lingkungan sekitar, serta menanam pohon untuk menyerap karbon dioksida.'
    ],
    keyFormulas: [
      { label: 'Pemakaian energi listrik', formula: '\\text{Energi (Wh)} = \\text{Daya (watt)} \\times \\text{Waktu (jam)}' },
      { label: 'Konversi satuan listrik rumah tangga', formula: '1\\ \\text{kWh} = 1.000\\ \\text{Wh}' },
      { label: 'Perubahan bentuk energi pembangkit', formula: '\\text{PLTS: cahaya} \\to \\text{listrik} \\qquad \\text{PLTA/PLTB: gerak} \\to \\text{listrik}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung penghematan lampu LED',
        problem: 'Sebuah ruang kelas memiliki 4 lampu pijar masing-masing 40 watt yang menyala 5 jam per hari. Jika diganti dengan 4 lampu LED masing-masing 10 watt untuk waktu yang sama, berapa Wh energi listrik yang dihemat setiap hari?',
        solution: 'Pemakaian awal: $4 \\times 40 \\times 5 = 800\\ \\text{Wh}$.\nSetelah diganti LED: $4 \\times 10 \\times 5 = 200\\ \\text{Wh}$.\nPenghematan harian: $800 - 200 = \\mathbf{600\\ \\text{Wh}}$.'
      },
      {
        title: 'Menentukan perubahan energi pada pembangkit',
        problem: 'Tuliskan perubahan bentuk energi yang terjadi pada PLTS dan PLTB.',
        solution: 'Pada **PLTS (panel surya)**, energi cahaya matahari diubah langsung menjadi **energi listrik**. Pada **PLTB (turbin angin)**, energi gerak angin memutar bilah kincir dan generator menjadi **energi listrik**.'
      },
      {
        title: 'Memilih energi alternatif sesuai potensi desa',
        problem: 'Desa Mekarsari berada di daerah pegunungan yang dialiri sungai berarus deras dan banyak warganya memelihara sapi perah. Sumber energi alternatif apa yang paling sesuai dikembangkan di desa itu?',
        solution: 'Aliran sungai berarus deras cocok untuk pembangkit listrik tenaga **mikrohidro** sebagai sumber listrik ramah lingkungan, sedangkan kotoran sapi perah dapat diolah menjadi **biogas** untuk bahan bakar memasak warga.'
      }
    ],
    misconceptions: [
      'Menganggap penggunaan listrik di rumah tidak memengaruhi lingkungan karena tidak mengeluarkan asap di rumah. Di banyak daerah, listrik masih dibangkitkan oleh PLTU batu bara yang menghasilkan emisi karbon dioksida.',
      'Menganggap pengisi daya ponsel yang tetap tertancap tanpa ponsel tidak memakan listrik sama sekali. Pengisi daya tersebut tetap menyerap arus kecil dan berisiko cepat panas.',
      'Menganggap semua jenis energi terbarukan cocok dibangun di sembarang tempat. Pemilihan pembangkit harus menyesuaikan potensi alam setempat, seperti angin kencang untuk PLTB atau aliran air deras untuk PLTA.'
    ],
    tutorTip: 'Untuk soal energi terbarukan, perhatikan tiga hal: potensi alam di lokasi yang disebut (matahari, angin, air, gunung api, atau limbah ternak), perubahan energinya, dan dampaknya dalam menekan gas rumah kaca.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Sumber energi berikut yang tergolong bahan bakar fosil dan persediaannya akan habis jika terus dipakai adalah...',
      options: ['cahaya matahari', 'aliran air sungai', 'batu bara', 'panas bumi'],
      answer: 'C',
      hint: 'Sumber energi ini terbentuk dari sisa tumbuhan purba yang tertimbun jutaan tahun.',
      solution: '**Konsep:** Bahan bakar fosil adalah sumber energi tidak terbarukan yang terbentuk dari sisa makhluk hidup yang tertimbun dan terproses selama jutaan tahun, sehingga persediaannya dapat habis.\n\n**Analisis:** Batu bara terbentuk dari sisa tumbuhan purba yang tertimbun di dalam tanah selama jutaan tahun. Karena proses pembentukannya sangat lama, batu bara tidak dapat diperbarui dalam waktu singkat dan akan habis jika terus digunakan. Sebaliknya, cahaya matahari, aliran air sungai, dan panas bumi merupakan sumber energi terbarukan yang terus tersedia secara alami sehingga bukan bahan bakar fosil.\n\n**Kesimpulan:** Sumber energi yang tergolong bahan bakar fosil dan persediaannya akan habis adalah batu bara.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Panel surya yang dipasang di atap rumah bekerja dengan mengubah...',
      options: [
        'energi cahaya matahari menjadi energi listrik',
        'energi panas bumi menjadi energi gerak',
        'energi angin menjadi energi kimia',
        'energi listrik menjadi energi cahaya'
      ],
      answer: 'A',
      hint: 'Panel surya menerima sinar matahari pada siang hari untuk menyalakan alat rumah tangga.',
      solution: '**Konsep:** Panel surya (PLTS) bekerja memanfaatkan efek fotovoltaik, yaitu kemampuan sel surya mengubah energi cahaya menjadi energi listrik.\n\n**Analisis:** Ketika sinar matahari mengenai panel surya di atap rumah, sel-sel surya di dalamnya menyerap energi cahaya dan mengubahnya langsung menjadi energi listrik. Listrik yang dihasilkan kemudian disimpan atau dialirkan untuk menyalakan alat rumah tangga. Perubahan panas bumi menjadi energi gerak adalah prinsip PLTP, perubahan angin menjadi energi kimia tidak sesuai dengan cara kerja panel surya, sedangkan perubahan listrik menjadi cahaya adalah fungsi lampu, bukan panel surya.\n\n**Kesimpulan:** Panel surya mengubah energi cahaya matahari menjadi energi listrik.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bahan bakar gas ramah lingkungan yang dihasilkan dari fermentasi kotoran ternak dan sampah organik di dalam tangki tertutup disebut...',
      options: ['bensin', 'solar', 'avtur', 'biogas'],
      answer: 'D',
      hint: 'Kata "bio" merujuk pada sumber dari makhluk hidup atau bahan organik.',
      solution: '**Konsep:** Biogas adalah bahan bakar gas terbarukan yang dihasilkan dari fermentasi anaerob (tanpa oksigen) bahan organik oleh mikroorganisme.\n\n**Analisis:** Kotoran ternak dan sampah organik dimasukkan ke dalam tangki tertutup kedap udara. Bakteri pengurai menguraikan bahan organik tersebut dan menghasilkan gas yang sebagian besar berupa metana. Gas inilah yang disebut biogas dan dapat digunakan untuk memasak atau menyalakan lampu. Bensin, solar, dan avtur berasal dari pengolahan minyak bumi (fosil), bukan hasil fermentasi kotoran ternak dan sampah organik.\n\n**Kesimpulan:** Bahan bakar gas ramah lingkungan hasil fermentasi kotoran ternak dan sampah organik disebut biogas.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Kebiasaan di sekolah yang paling efektif untuk menghemat energi listrik adalah...',
      options: [
        'menyalakan semua lampu kelas meskipun cahaya matahari sangat terang',
        'mematikan lampu, kipas angin, dan proyektor segera setelah kelas selesai digunakan',
        'membuka pintu ruangan saat pendingin udara (AC) menyala',
        'membiarkan komputer menyala terus sepanjang malam'
      ],
      answer: 'B',
      hint: 'Pilih tindakan yang mencegah alat listrik bekerja tanpa keperluan.',
      solution: '**Konsep:** Penghematan energi listrik dilakukan dengan mengurangi waktu dan jumlah pemakaian alat listrik yang tidak diperlukan.\n\n**Analisis:** Mematikan lampu, kipas angin, dan proyektor segera setelah kelas selesai digunakan mencegah alat-alat listrik bekerja tanpa keperluan sehingga konsumsi listrik berkurang secara langsung. Menyalakan semua lampu meskipun ruangan sudah terang membuang energi, membuka pintu saat AC menyala membuat pendingin bekerja lebih keras, dan membiarkan komputer menyala sepanjang malam juga memboroskan listrik. Oleh karena itu, kebiasaan yang paling efektif adalah mematikan alat listrik setelah tidak digunakan.\n\n**Kesimpulan:** Kebiasaan paling efektif untuk menghemat listrik di sekolah adalah mematikan lampu, kipas angin, dan proyektor segera setelah kelas selesai.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Indonesia memiliki potensi besar pembangkit listrik tenaga panas bumi (PLTP) karena wilayah Indonesia...',
      options: [
        'memiliki banyak gunung api aktif',
        'berada di daerah beriklim dingin',
        'tidak memiliki hutan hujan tropis',
        'hanya terdiri atas padang pasir luas'
      ],
      answer: 'A',
      hint: 'Uap panas berasal dari batuan panas di bawah permukaan bumi.',
      solution: '**Konsep:** Pembangkit listrik tenaga panas bumi (PLTP) memanfaatkan uap panas dari dalam bumi untuk memutar turbin dan menghasilkan listrik.\n\n**Analisis:** Indonesia terletak pada jalur pertemuan lempeng tektonik sehingga memiliki banyak gunung api aktif. Aktifnya gunung api menandakan adanya panas dan kantong uap alam di bawah permukaan bumi yang dapat dimanfaatkan sebagai sumber energi panas bumi. Iklim tropis, hutan hujan yang luas, dan bukan padang pasir justru menunjukkan bahwa pilihan lain tidak menggambarkan alasan potensi PLTP di Indonesia.\n\n**Kesimpulan:** Indonesia memiliki potensi PLTP besar karena memiliki banyak gunung api aktif.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah kipas angin berdaya 50 watt dinyalakan selama 4 jam untuk mendinginkan ruang belajar. Energi listrik yang digunakan kipas angin tersebut adalah...',
      options: ['54 Wh', '12,5 Wh', '200 Wh', '2.000 Wh'],
      answer: 'C',
      hint: 'Kalikan daya listrik (watt) dengan lama pemakaian (jam).',
      solution: '**Diketahui:**\n- Daya kipas angin $P = 50\\ \\text{watt}$\n- Lama pemakaian $t = 4\\ \\text{jam}$\n\n**Ditanya:** Energi listrik yang digunakan kipas angin.\n\n**Langkah Penyelesaian:**\n1. Tuliskan rumus energi listrik, yaitu hasil kali daya dan waktu pemakaian:\n$$E = P \\times t$$\n2. Substitusikan nilai daya dan waktu yang sudah dalam satuan watt dan jam:\n$$E = 50\\ \\text{watt} \\times 4\\ \\text{jam} = 200\\ \\text{Wh}$$\n3. Hasil $200\\ \\text{Wh}$ setara dengan $0{,}2\\ \\text{kWh}$. Nilai ini bukan hasil penjumlahan daya dan waktu, bukan pembagian, dan bukan hasil mengalikan dengan waktu yang salah.\n\n**Kesimpulan:** Energi listrik yang digunakan kipas angin selama 4 jam adalah $200\\ \\text{Wh}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Mengganti lampu pijar 40 watt dengan lampu LED 10 watt yang sama terangnya termasuk upaya mitigasi perubahan iklim karena...',
      options: [
        'lampu LED menghasilkan lebih banyak karbon dioksida',
        'lampu LED menyerap panas dari luar angkasa',
        'lampu LED mengubah seluruh listrik menjadi panas ruangan',
        'pemakaian listrik berkurang sehingga emisi gas rumah kaca dari pembangkit fosil ikut menurun'
      ],
      answer: 'D',
      hint: 'Sebagian besar pembangkit listrik masih memakai batu bara.',
      solution: '**Konsep:** Penggunaan listrik yang lebih hemat mengurangi pembakaran bahan bakar fosil di pembangkit listrik, sehingga emisi gas rumah kaca ikut menurun.\n\n**Analisis:** Lampu LED 10 watt menghasilkan terang yang setara dengan lampu pijar 40 watt, sehingga dengan waktu pemakaian yang sama setiap lampu LED menghemat 30 watt daya listrik. Pengurangan kebutuhan listrik ini mengurangi jumlah bahan bakar fosil, terutama batu bara, yang harus dibakar di pembangkit listrik, sehingga emisi karbon dioksida sebagai gas rumah kaca ikut berkurang. Lampu LED tidak menyerap panas dari luar angkasa, tidak mengubah seluruh listrik menjadi panas, dan tidak menambah emisi.\n\n**Kesimpulan:** Mengganti lampu pijar 40 watt dengan lampu LED 10 watt mengurangi pemakaian listrik sehingga emisi gas rumah kaca dari pembangkit fosil menurun.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Pada pembangkit listrik tenaga air (PLTA), air bendungan dialirkan deras melalui pipa menuju turbin dan generator. Urutan perubahan bentuk energi yang terjadi adalah...',
      options: [
        'energi kimia → energi panas → energi cahaya',
        'energi gerak air → energi gerak turbin → energi listrik',
        'energi cahaya → energi listrik → energi gerak',
        'energi listrik → energi bunyi → energi gerak'
      ],
      answer: 'B',
      hint: 'Aliran air mendorong sudu turbin hingga berputar dan memutar generator.',
      solution: '**Konsep:** Pada pembangkit listrik tenaga air (PLTA), energi kinetik aliran air diubah menjadi energi listrik melalui turbin dan generator.\n\n**Analisis:** Air bendungan yang dialirkan deras memiliki energi gerak. Aliran air tersebut mendorong sudu-sudu turbin sehingga turbin berputar (energi gerak turbin). Poros turbin kemudian memutar generator, dan generator mengubah energi gerak tersebut menjadi energi listrik yang dialirkan ke jaringan. Urutan yang benar adalah energi gerak air menuju energi gerak turbin, lalu menjadi energi listrik, bukan perubahan bentuk energi kimia, panas, cahaya, atau bunyi seperti pada pilihan pengecoh.\n\n**Kesimpulan:** Urutan perubahan energinya adalah energi gerak air menjadi energi gerak turbin, lalu menjadi energi listrik.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Selain membuat cadangan minyak dan batu bara cepat habis, penggunaan bahan bakar fosil secara berlebihan berdampak buruk bagi bumi karena...',
      options: [
        'melepaskan gas rumah kaca yang memicu pemanasan global dan perubahan iklim',
        'membuat lapisan ozon menebal terlalu cepat',
        'mengubah air laut menjadi air tawar secara tiba-tiba',
        'menghilangkan gaya gravitasi bumi di atmosfer'
      ],
      answer: 'A',
      hint: 'Pembakaran fosil menghasilkan gas karbon dioksida di atmosfer.',
      solution: '**Konsep:** Pembakaran bahan bakar fosil menghasilkan gas rumah kaca, terutama karbon dioksida, yang berperan dalam pemanasan global.\n\n**Analisis:** Ketika minyak, batu bara, dan gas bumi dibakar, karbon di dalamnya bereaksi dengan oksigen dan menghasilkan karbon dioksida dalam jumlah besar. Gas karbon dioksida di atmosfer menahan sebagian panas bumi sehingga suhu rata-rata bumi meningkat, memicu pemanasan global dan perubahan iklim. Pembakaran fosil tidak menebalkan lapisan ozon, tidak mengubah air laut menjadi tawar secara tiba-tiba, dan tidak menghilangkan gaya gravitasi bumi.\n\n**Kesimpulan:** Penggunaan bahan bakar fosil berlebihan melepaskan gas rumah kaca yang memicu pemanasan global dan perubahan iklim.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sinta tinggal hanya 500 meter dari sekolah. Ia memilih berjalan kaki atau bersepeda bersama teman daripada diantar mobil setiap hari. Manfaat pilihan Sinta terhadap energi dan lingkungan adalah...',
      options: [
        'memboroskan bahan bakar minyak dan menambah kemacetan',
        'mengurangi kebugaran tubuh dan menambah polusi asap',
        'menghemat bahan bakar minyak sekaligus mengurangi polusi udara dan emisi karbon',
        'meningkatkan kebutuhan listrik dari pembangkit tenaga angin'
      ],
      answer: 'C',
      hint: 'Kendaraan bermotor memakai bensin atau solar yang menghasilkan gas buang.',
      solution: '**Konsep:** Penghematan energi dan pengurangan emisi dapat dilakukan dengan memilih transportasi yang tidak memakai bahan bakar fosil untuk jarak dekat.\n\n**Analisis:** Berjalan kaki atau bersepeda bersama teman untuk menempuh jarak 500 meter tidak memerlukan bensin atau solar. Dengan demikian, pilihan Sinta menghemat bahan bakar minyak sekaligus mengurangi gas buang kendaraan bermotor yang mencemari udara dan menambah emisi karbon. Selain itu, berjalan dan bersepeda justru menjaga kebugaran tubuh serta mengurangi kemacetan, sehingga tidak berkaitan dengan peningkatan kebutuhan listrik dari pembangkit angin.\n\n**Kesimpulan:** Pilihan Sinta menghemat bahan bakar minyak sekaligus mengurangi polusi udara dan emisi karbon.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Di sebuah ruang kelas terdapat 5 buah lampu masing-masing berdaya 20 watt. Biasanya semua lampu menyala 6 jam per hari. Setelah jendela dibuka agar cahaya matahari masuk, lampu cukup dinyalakan 2 jam per hari. Energi listrik yang berhasil dihemat setiap hari adalah...',
      options: ['100 Wh', '400 Wh', '600 Wh', '200 Wh'],
      answer: 'B',
      hint: 'Hitung dulu daya total 5 lampu, lalu kalikan dengan selisih jam menyala (6 − 2 jam).',
      solution: '**Diketahui:**\n- Jumlah lampu = 5 buah\n- Daya tiap lampu = $20\\ \\text{watt}$\n- Lama menyala semula = 6 jam per hari\n- Lama menyala setelah hemat = 2 jam per hari\n\n**Ditanya:** Energi listrik yang berhasil dihemat setiap hari.\n\n**Langkah Penyelesaian:**\n1. Hitung daya total semua lampu:\n$$P_{\\text{total}} = 5 \\times 20\\ \\text{watt} = 100\\ \\text{watt}$$\n2. Hitung selisih waktu menyala per hari:\n$$\\Delta t = 6\\ \\text{jam} - 2\\ \\text{jam} = 4\\ \\text{jam}$$\n3. Hitung energi yang dihemat dengan mengalikan daya total dan selisih waktu:\n$$E_{\\text{hemat}} = 100\\ \\text{watt} \\times 4\\ \\text{jam} = 400\\ \\text{Wh}$$\n4. Cara lain: pemakaian semula $100 \\times 6 = 600\\ \\text{Wh}$ dan pemakaian baru $100 \\times 2 = 200\\ \\text{Wh}$, sehingga selisihnya $600 - 200 = 400\\ \\text{Wh}$.\n\n**Kesimpulan:** Energi listrik yang berhasil dihemat setiap hari adalah $400\\ \\text{Wh}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Suatu daerah pesisir pantai memiliki angin laut yang bertiup kencang sepanjang tahun dan sinar matahari yang terik, tetapi tidak memiliki sungai berarus deras maupun gunung api. Kombinasi pembangkit energi terbarukan yang paling cocok dikembangkan di wilayah tersebut adalah...',
      options: [
        'PLTA dan PLTP panas bumi',
        'PLTU batu bara dan PLTP panas bumi',
        'PLTA dan pembangkit mikrohidro',
        'PLTB tenaga angin dan PLTS panel surya'
      ],
      answer: 'D',
      hint: 'Sesuaikan pilihan pembangkit dengan kondisi alam angin kencang dan matahari terik.',
      solution: '**Konsep:** Jenis pembangkit energi terbarukan harus disesuaikan dengan potensi alam yang tersedia di suatu wilayah.\n\n**Analisis:** Daerah pesisir tersebut memiliki angin laut yang bertiup kencang sepanjang tahun dan sinar matahari yang terik. Angin kencang cocok dimanfaatkan oleh PLTB (pembangkit listrik tenaga bayu/angin) untuk memutar turbin angin, sedangkan sinar matahari terik cocok dimanfaatkan oleh PLTS (panel surya) untuk menghasilkan listrik. PLTA dan mikrohidro membutuhkan sungai berarus deras, PLTP membutuhkan sumber panas bumi seperti gunung api aktif, dan PLTU batu bara bukan energi terbarukan, sehingga semuanya tidak cocok untuk wilayah tersebut.\n\n**Kesimpulan:** Kombinasi pembangkit yang paling cocok dikembangkan di wilayah pesisir tersebut adalah PLTB tenaga angin dan PLTS panel surya.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah desa peternak sapi mengolah kotoran sapi menjadi biogas sebagai pengganti kayu bakar dan minyak tanah. Alasan program ini memberi manfaat ganda bagi mitigasi perubahan iklim adalah...',
      options: [
        'mencegah pelepasan gas metana dari tumpukan kotoran sekaligus mengurangi penebangan pohon dan pemakaian bahan bakar fosil',
        'menghilangkan seluruh oksigen di kandang agar sapi tumbuh lebih cepat',
        'mengubah kotoran sapi menjadi batu bara dan minyak bumi dalam satu hari',
        'membuat udara desa lebih panas agar tanaman cepat kering'
      ],
      answer: 'A',
      hint: 'Pikirkan dampak limbah kotoran yang dibiarkan menumpuk dan dampak bahan bakar yang digantikan.',
      solution: '**Konsep:** Biogas merupakan energi terbarukan yang pengolahannya dapat mengurangi emisi gas rumah kaca sekaligus menggantikan bahan bakar yang merusak lingkungan.\n\n**Analisis:** Kotoran sapi yang dibiarkan menumpuk akan terurai dan melepaskan gas metana ke atmosfer; metana adalah gas rumah kaca yang jauh lebih kuat daripada karbon dioksida. Pengolahan kotoran dalam tangki biogas menangkap dan memanfaatkan metana tersebut sehingga tidak lepas bebas. Gas biogas yang dihasilkan kemudian menggantikan kayu bakar sehingga mengurangi penebangan pohon, serta menggantikan minyak tanah yang berasal dari bahan bakar fosil. Program ini tidak menghilangkan oksigen di kandang, tidak mengubah kotoran menjadi batu bara dalam sehari, dan tidak bertujuan memanaskan udara desa.\n\n**Kesimpulan:** Program biogas bermanfaat ganda karena mencegah pelepasan gas metana sekaligus mengurangi penebangan pohon dan pemakaian bahan bakar fosil.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Pemakaian listrik rumah keluarga Pak Amir pada bulan Januari tercatat 300 kWh. Setelah menerapkan kebiasaan hemat energi dan memakai lampu LED, pemakaian listrik bulan Februari turun menjadi 240 kWh. Persentase penghematan energi listrik yang berhasil dicapai adalah...',
      options: ['15%', '25%', '20%', '60%'],
      answer: 'C',
      hint: 'Hitung selisih pemakaian, lalu bandingkan dengan pemakaian awal bulan Januari.',
      solution: '**Diketahui:**\n- Pemakaian listrik Januari = $300\\ \\text{kWh}$\n- Pemakaian listrik Februari = $240\\ \\text{kWh}$\n\n**Ditanya:** Persentase penghematan energi listrik.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih pemakaian listrik (penghematan):\n$$\\text{Penghematan} = 300\\ \\text{kWh} - 240\\ \\text{kWh} = 60\\ \\text{kWh}$$\n2. Hitung persentase penghematan dengan membandingkan penghematan terhadap pemakaian awal bulan Januari:\n$$\\text{Persentase} = \\frac{60}{300} \\times 100\\% = \\frac{1}{5} \\times 100\\% = 20\\%$$\n3. Perhatikan bahwa pembandingnya adalah pemakaian awal $300\\ \\text{kWh}$, bukan pemakaian Februari $240\\ \\text{kWh}$ dan bukan angka $60$ secara langsung.\n\n**Kesimpulan:** Persentase penghematan energi listrik yang berhasil dicapai adalah $20\\%$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah sekolah memasang panel surya (PLTS) di atap gedung, lalu melengkapinya dengan baterai penyimpan energi berkapasitas besar. Fungsi utama baterai pada sistem PLTS tersebut adalah...',
      options: [
        'memperbesar intensitas sinar matahari yang jatuh ke atap sekolah',
        'menyimpan energi listrik yang dihasilkan pada siang hari agar tetap dapat dipakai saat malam hari atau cuaca mendung',
        'mengubah energi listrik kembali menjadi bahan bakar minyak',
        'menarik angin agar panel surya tetap dingin sepanjang hari'
      ],
      answer: 'B',
      hint: 'Matahari tidak bersinar pada malam hari.',
      solution: '**Konsep:** Panel surya hanya menghasilkan energi listrik ketika ada cahaya matahari, sehingga sistem PLTS memerlukan penyimpan energi untuk menjaga pasokan listrik.\n\n**Analisis:** Pada siang hari ketika matahari bersinar terang, panel surya dapat menghasilkan listrik yang melebihi kebutuhan sekolah. Kelebihan energi listrik tersebut disimpan di dalam baterai berkapasitas besar. Pada malam hari atau saat cuaca mendung ketika panel surya tidak atau kurang menghasilkan listrik, energi dari baterai dapat digunakan kembali. Baterai tidak memperbesar intensitas sinar matahari, tidak mengubah listrik menjadi bahan bakar minyak, dan tidak menarik angin untuk mendinginkan panel.\n\n**Kesimpulan:** Fungsi utama baterai pada sistem PLTS adalah menyimpan energi listrik yang dihasilkan pada siang hari agar tetap dapat dipakai saat malam hari atau cuaca mendung.\n\nJawaban: **B**.'
    })
  ]
});
