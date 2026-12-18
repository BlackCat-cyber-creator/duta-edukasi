import { bab, soal } from '../author.js';

export default bab({
  grade: 6,
  number: 1,
  slug: 'rangka-dan-mekanika-gerak-tubuh',
  title: 'Rangka, Otot, dan Mekanika Gerak Tubuh',
  element: 'Pemahaman IPAS: sistem organ gerak manusia, mekanika tuas, dan menjaga kesehatan tubuh',
  summary: {
    overview: 'Setiap langkah kaki, ayunan tangan, dan anggukan kepala terjadi berkat kerja sama rangka, sendi, dan otot. Bab ini membahas fungsi rangka dan tulang utama tubuh manusia, berbagai jenis sendi, cara kerja otot secara berpasangan (antagonis), hubungan gerak lengan dan kaki dengan prinsip tuas sederhana secara konseptual, serta cara menjaga kesehatan tulang dan postur tubuh.',
    coreConcepts: [
      'Fungsi Rangka dan Tulang Utama: Rangka merupakan alat gerak pasif yang memberi bentuk tubuh, menegakkan tubuh, menjadi tempat melekatnya otot, melindungi organ vital (tengkorak melindungi otak; tulang rusuk dan dada melindungi jantung serta paru-paru), dan membentuk sel darah di sumsum tulang. Tulang utama terbagi menjadi rangka kepala (tengkorak), rangka badan (tulang belakang, tulang dada, tulang rusuk, panggul), serta rangka anggota gerak atas (lengan) dan bawah (tungkai).',
      'Jenis-Jenis Sendi dan Arah Geraknya: Sendi menghubungkan antartulang sehingga tubuh dapat digerakkan. Lima jenis sendi gerak: sendi engsel bergerak satu arah (siku dan lutut), sendi peluru bergerak ke segala arah (bahu dan pangkal paha), sendi putar bergerak memutar pada satu poros (tulang leher dengan tengkorak), sendi pelana bergerak dua arah (pangkal ibu jari), dan sendi geser memungkinkan gerakan menggeser sedikit (antartulang pergelangan tangan dan kaki).',
      'Cara Kerja Otot dan Gerak Antagonis: Otot adalah alat gerak aktif karena mampu berkontraksi (memendek dan mengeras) serta berelaksasi (memanjang dan mengendur). Otot rangka melekat pada tulang melalui tendon dan bekerja secara sadar. Dua otot yang bekerja berlawanan disebut antagonis: saat lengan ditekuk, otot bisep berkontraksi sedangkan otot trisep berelaksasi; saat lengan diluruskan, bisep berelaksasi dan trisep berkontraksi.',
      'Prinsip Tuas pada Gerak Lengan dan Kaki: Gerak tulang yang ditarik otot di sekitar sendi bekerja seperti tuas sederhana: sendi sebagai titik tumpu, tarikan otot sebagai kuasa, dan berat bagian tubuh atau benda sebagai beban. Tuas jenis pertama memiliki titik tumpu di tengah (sendi leher saat menengadah); jenis kedua memiliki beban di tengah (kaki berjinjit dengan tumpuan ujung jari kaki); jenis ketiga memiliki kuasa di tengah (lengan bawah mengangkat benda dengan tumpuan siku). Makin panjang lengan kuasa dibanding lengan beban, makin kecil gaya yang diperlukan.',
      'Menjaga Kesehatan Tulang dan Postur Tubuh: Kebiasaan duduk atau membawa tas yang salah memicu kelainan tulang belakang: kifosis (melengkung ke belakang/membungkuk), lordosis (terlalu melengkung ke depan), dan skoliosis (melengkung ke samping menyerupai huruf S atau C). Kekurangan vitamin D menyebabkan rakitis, sedangkan kekurangan kalsium memicu pengeroposan tulang (osteoporosis). Jaga tulang dengan makan makanan kaya kalsium dan vitamin D, berjemur sinar matahari pagi, berolahraga teratur, duduk tegak, dan memakai tas ransel di kedua bahu.'
    ],
    keyFormulas: [
      { label: 'Peran bagian tubuh pada tuas', formula: '\\text{Sendi} = \\text{titik tumpu}, \\quad \\text{Otot} = \\text{kuasa}, \\quad \\text{Benda/anggota tubuh} = \\text{beban}' },
      { label: 'Keseimbangan tuas sederhana', formula: '\\text{beban} \\times \\text{lengan beban} = \\text{kuasa} \\times \\text{lengan kuasa}' },
      { label: 'Posisi tengah tuas I, II, dan III', formula: '\\text{Jenis I: Tumpu} \\qquad \\text{Jenis II: Beban} \\qquad \\text{Jenis III: Kuasa}' }
    ],
    workedExamples: [
      {
        title: 'Menentukan kerja otot bisep dan trisep',
        problem: 'Dito menekuk sikunya ke atas untuk mengangkat tas sekolah. Bagaimana keadaan otot bisep dan trisep pada lengan atas Dito?',
        solution: 'Saat siku ditekuk, **otot bisep berkontraksi** (memendek dan menegang) untuk menarik lengan bawah ke atas, sedangkan **otot trisep berelaksasi** (memanjang dan mengendur). Kerja berlawanan ini disebut kerja antagonis.'
      },
      {
        title: 'Mengenali jenis tuas pada gerak tubuh',
        problem: 'Mengapa gerakan kaki saat berjinjit termasuk tuas jenis kedua, sedangkan lengan bawah saat mengangkat buku termasuk tuas jenis ketiga?',
        solution: 'Saat berjinjit, ujung jari kaki menjadi titik tumpu, berat tubuh berada di tengah sebagai beban, dan otot betis menarik tumit ke atas sebagai kuasa; beban di tengah = **tuas jenis kedua**. Saat lengan mengangkat buku, siku menjadi titik tumpu, otot bisep menarik di dekat siku sebagai kuasa di tengah, dan buku di telapak tangan sebagai beban; kuasa di tengah = **tuas jenis ketiga**.'
      },
      {
        title: 'Menghitung gaya pada model tuas sederhana',
        problem: 'Sebuah model tuas jenis pertama menahan beban 40 N pada jarak 10 cm dari titik tumpu. Jika gaya kuasa diberikan pada jarak 20 cm di sisi lain titik tumpu, berapa gaya kuasa minimal agar tuas seimbang?',
        solution: 'Lengan kuasa (20 cm) panjangnya **2 kali** lengan beban (10 cm), sehingga gaya kuasa yang dibutuhkan cukup setengah dari beban: $40 : 2 = \\mathbf{20\\ \\text{N}}$ (sesuai $40 \\times 10 = 20 \\times 20$).'
      }
    ],
    misconceptions: [
      'Menganggap tulang dapat bergerak sendiri tanpa bantuan otot. Tulang adalah alat gerak pasif; gerak hanya terjadi jika otot berkontraksi menarik tulang.',
      'Menganggap otot dapat mendorong tulang kembali ke posisi semula. Otot hanya mampu menarik ketika berkontraksi, sehingga diperlukan otot pasangan (antagonis) untuk menarik ke arah sebaliknya.',
      'Menganggap semua sendi dapat bergerak bebas ke segala arah. Bentuk ujung tulang membatasi arah gerak sendi, misalnya sendi engsel pada siku hanya bergerak satu arah.'
    ],
    tutorTip: 'Ingat singkatan "T-B-K" untuk bagian yang berada di TENGAH pada tuas jenis I–II–III: Tumpu (I: leher menengadah), Beban (II: kaki berjinjit), dan Kuasa (III: lengan bawah mengangkat beban).'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Bagian rangka manusia yang berfungsi melindungi organ penting seperti jantung dan paru-paru adalah...',
      options: [
        'tulang lengan dan tulang paha',
        'tulang rusuk dan tulang dada',
        'tulang telapak tangan dan jari',
        'tulang pengumpil dan hasta'
      ],
      answer: 'B',
      hint: 'Organ jantung dan paru-paru terletak di rongga dada.',
      solution: '**Konsep:** Rangka manusia tidak hanya menopang tubuh dan tempat melekatnya otot, tetapi juga melindungi organ-organ penting di dalam tubuh.\n\n**Analisis:** Jantung dan paru-paru terletak di dalam rongga dada. Tulang rusuk melengkung membentuk sangkar dan bersambung di depan dengan tulang dada (sternum), sehingga keduanya membentuk pelindung kokoh bagi jantung dan paru-paru. Sebaliknya, tulang lengan dan tulang paha berperan dalam gerakan, sedangkan tulang telapak tangan, jari, pengumpil, dan hasta menyusun alat gerak bagian atas yang lentur, bukan pelindung organ dada.\n\n**Kesimpulan:** Bagian rangka yang melindungi jantung dan paru-paru adalah tulang rusuk dan tulang dada.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Dalam sistem gerak manusia, otot disebut alat gerak aktif sedangkan tulang disebut alat gerak pasif karena...',
      options: [
        'otot dapat berkontraksi dan berelaksasi untuk menarik tulang agar bergerak',
        'tulang lebih lunak daripada otot sehingga tidak bisa menahan tubuh',
        'otot tidak menempel pada tulang dan hanya melindungi organ dalam',
        'tulang dapat memendek dan memanjang sendiri tanpa bantuan otot'
      ],
      answer: 'A',
      hint: 'Pikirkan bagian tubuh mana yang mampu memendek dan menghasilkan tarikan.',
      solution: '**Konsep:** Dalam sistem gerak, otot disebut alat gerak aktif, sedangkan tulang disebut alat gerak pasif.\n\n**Analisis:** Otot memiliki kemampuan berkontraksi (memendek dan menebal) serta berelaksasi (memanjang). Ketika berkontraksi, otot menghasilkan tarikan pada tulang tempat ia melekat sehingga tulang ikut bergerak. Tulang sendiri tidak dapat memendek, memanjang, atau bergerak tanpa tarikan otot; tulang hanya menjadi tuas yang diarahkan oleh otot. Pernyataan bahwa tulang lebih lunak daripada otot jelas keliru karena tulang justru keras dan kuat menopang tubuh, dan otot justru melekat pada tulang melalui tendon.\n\n**Kesimpulan:** Otot aktif karena dapat berkontraksi dan berelaksasi untuk menarik tulang, sedangkan tulang pasif karena hanya bergerak jika ditarik otot.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sendi yang terdapat pada siku dan lutut hanya memungkinkan gerakan satu arah untuk menekuk dan meluruskan, yaitu sendi...',
      options: ['peluru', 'putar', 'pelana', 'engsel'],
      answer: 'D',
      hint: 'Sendi ini memiliki satu poros gerak seperti gerakan bukaan daun pintu.',
      solution: '**Konsep:** Sendi adalah hubungan antartulang yang memungkinkan gerakan. Setiap jenis sendi memiliki arah gerak yang khas.\n\n**Analisis:** Sendi engsel memiliki satu poros gerak sehingga hanya dapat menekuk dan meluruskan ke satu arah, seperti bukaan pintu. Sendi ini terdapat pada siku, lutut, dan ruas jari. Sementara itu, sendi peluru dapat bergerak ke segala arah (misalnya bahu), sendi putar memungkinkan gerakan berputar pada porosnya (misalnya leher), dan sendi pelana memungkinkan gerakan dua arah (misalnya pangkal ibu jari).\n\n**Kesimpulan:** Sendi pada siku dan lutut yang hanya memungkinkan gerakan menekuk dan meluruskan adalah sendi engsel.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Saat berenang atau melempar bola, lengan kita dapat berputar ke berbagai arah dari pangkal bahu. Jenis sendi pada bahu adalah...',
      options: ['sendi geser', 'sendi putar', 'sendi peluru', 'sendi engsel'],
      answer: 'C',
      hint: 'Salah satu ujung tulangnya berbentuk bulat seperti bola yang masuk ke mangkuk tulang.',
      solution: '**Konsep:** Jenis sendi ditentukan oleh bentuk ujung tulang yang bersambung dan arah gerak yang dihasilkannya.\n\n**Analisis:** Pada bahu, ujung tulang lengan atas berbentuk bulat seperti bola dan masuk ke mangkuk pada tulang belikat. Bentuk ini memungkinkan lengan berputar ke segala arah, termasuk saat berenang atau melempar bola. Sendi geser hanya memungkinkan pergeseran kecil, sendi putar hanya memungkinkan gerakan berputar pada satu poros, dan sendi engsel hanya menekuk serta meluruskan ke satu arah.\n\n**Kesimpulan:** Sendi pada pangkal bahu yang memungkinkan gerakan ke segala arah adalah sendi peluru.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Kebiasaan mengonsumsi susu atau ikan teri serta berjemur di bawah sinar matahari pagi bermanfaat bagi tulang karena membantu memenuhi kebutuhan...',
      options: [
        'vitamin C dan zat besi',
        'kalsium dan vitamin D',
        'karbohidrat dan lemak',
        'protein dan serat kasar'
      ],
      answer: 'B',
      hint: 'Kekurangan kedua zat ini membuat tulang rapuh atau mudah bengkok.',
      solution: '**Konsep:** Kesehatan tulang bergantung pada kecukupan mineral pembentuk tulang, terutama kalsium, serta vitamin D yang membantu penyerapan kalsium.\n\n**Analisis:** Susu dan ikan teri merupakan sumber kalsium yang baik untuk menjaga kepadatan dan kekuatan tulang. Sinar matahari pagi membantu kulit membentuk vitamin D, yang selanjutnya memungkinkan usus menyerap kalsium secara optimal. Jika kalsium dan vitamin D kurang, tulang menjadi rapuh dan mudah bengkok. Vitamin C dan zat besi lebih berkaitan dengan daya tahan tubuh dan pembentukan sel darah, sedangkan karbohidrat, lemak, protein, dan serat berperan sebagai sumber energi serta bahan pembangun jaringan lain.\n\n**Kesimpulan:** Kebiasaan tersebut membantu memenuhi kebutuhan kalsium dan vitamin D bagi tulang.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Ketika kita meluruskan lengan bawah kembali ke posisi semula setelah mengangkat benda, kondisi otot bisep dan otot trisep yang tepat adalah...',
      options: [
        'bisep dan trisep sama-sama berkontraksi',
        'bisep berkontraksi dan trisep berelaksasi',
        'bisep dan trisep sama-sama berelaksasi',
        'bisep berelaksasi dan trisep berkontraksi'
      ],
      answer: 'D',
      hint: 'Otot bisep berada di depan lengan atas untuk menekuk lengan; otot pasangannya di belakang bekerja berlawanan.',
      solution: '**Konsep:** Otot bisep dan trisep pada lengan atas bekerja secara antagonis, artinya jika satu berkontraksi, otot pasangannya berelaksasi.\n\n**Analisis:** Otot bisep berada di bagian depan lengan atas dan bertugas menekuk lengan. Sebaliknya, otot trisep berada di bagian belakang dan bertugas meluruskan lengan. Saat lengan mengangkat benda dan menekuk, bisep berkontraksi sedangkan trisep berelaksasi. Ketika lengan diluruskan kembali, keadaan berbalik: bisep mengendur (berelaksasi) dan trisep berkontraksi untuk menarik tulang lengan bawah menjadi lurus. Kedua otot tidak mungkin berkontraksi atau berelaksasi bersamaan karena gerakan yang dihasilkan akan saling meniadakan.\n\n**Kesimpulan:** Saat meluruskan lengan, otot bisep berelaksasi dan otot trisep berkontraksi.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Gerakan menolehkan kepala ke kiri dan ke kanan melibatkan sendi antara tulang tengkorak dan tulang leher teratas yang bekerja sebagai...',
      options: ['sendi putar', 'sendi pelana', 'sendi engsel', 'sendi geser'],
      answer: 'A',
      hint: 'Satu tulang menjadi poros agar tulang lainnya dapat berputar.',
      solution: '**Konsep:** Sendi putar adalah sendi yang memungkinkan satu tulang berputar terhadap tulang lain yang berfungsi sebagai poros.\n\n**Analisis:** Tulang leher teratas (atlas) bersambung dengan tulang tengkorak melalui sendi putar. Ketika atlas menjadi poros dan tengkorak berputar di atasnya, kepala dapat menoleh ke kiri dan ke kanan. Sendi pelana memungkinkan gerakan dua arah, sendi engsel hanya menekuk dan meluruskan satu arah, dan sendi geser hanya memungkinkan pergeseran terbatas, sehingga ketiganya tidak sesuai dengan gerakan menoleh.\n\n**Kesimpulan:** Sendi antara tulang tengkorak dan tulang leher teratas yang memungkinkan kepala menoleh adalah sendi putar.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Rani sering membawa tas sekolah yang sangat berat hanya di bahu kanan dan duduk dengan posisi tubuh miring ke satu sisi. Kebiasaan ini dapat menyebabkan kelainan tulang belakang yang melengkung ke samping, yaitu...',
      options: ['kifosis', 'lordosis', 'skoliosis', 'osteoporosis'],
      answer: 'C',
      hint: 'Tulang belakang melengkung ke kiri atau ke kanan menyerupai huruf S atau C.',
      solution: '**Konsep:** Kelainan tulang belakang dapat dibedakan berdasarkan arah kelengkungannya.\n\n**Analisis:** Membawa beban berat hanya di satu bahu dan duduk miring membebani tulang belakang secara tidak seimbang, sehingga tulang belakang melengkung ke samping kiri atau kanan. Kelainan ini disebut skoliosis. Sebagai pembanding, kifosis adalah kelengkungan berlebihan ke arah belakang (membungkuk), lordosis adalah kelengkungan berlebihan ke arah depan, dan osteoporosis adalah menurunnya kepadatan massa tulang sehingga tulang mudah rapuh, bukan kelengkungan postur akibat kebiasaan membawa beban.\n\n**Kesimpulan:** Kelainan tulang belakang yang melengkung ke samping akibat kebiasaan tersebut adalah skoliosis.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Saat tangan memegang sebuah buku dan siku menekuk, lengan bekerja seperti tuas sederhana. Pasangan peran bagian tubuh yang benar adalah...',
      options: [
        'buku sebagai kuasa, siku sebagai beban, otot bisep sebagai titik tumpu',
        'siku sebagai titik tumpu, otot bisep sebagai kuasa, buku sebagai beban',
        'otot bisep sebagai titik tumpu, buku sebagai kuasa, siku sebagai beban',
        'siku sebagai kuasa, otot bisep sebagai beban, buku sebagai titik tumpu'
      ],
      answer: 'B',
      hint: 'Sendi menjadi poros gerakan dan tarikan otot menjadi gaya penggerak.',
      solution: '**Konsep:** Tuas atau pengungkit bekerja dengan tiga komponen utama, yaitu titik tumpu, kuasa (gaya penggerak), dan beban.\n\n**Analisis:** Saat tangan memegang buku dengan siku menekuk, sendi siku berfungsi sebagai poros gerakan atau titik tumpu. Otot bisep yang melekat dekat siku menghasilkan tarikan sebagai gaya kuasa. Buku yang dipegang di telapak tangan merupakan beban yang harus diangkat. Karena letak kuasa berada di antara titik tumpu dan beban, lengan termasuk tuas jenis ketiga. Susunan yang benar adalah siku sebagai titik tumpu, otot bisep sebagai kuasa, dan buku sebagai beban.\n\n**Kesimpulan:** Pasangan peran yang benar adalah siku sebagai titik tumpu, otot bisep sebagai kuasa, dan buku sebagai beban.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Gerakan kaki saat seseorang berjinjit untuk mengambil barang di rak tinggi menerapkan prinsip tuas jenis kedua karena...',
      options: [
        'titik tumpu berada di antara beban dan gaya otot betis',
        'gaya kuasa otot betis berada di antara ujung jari kaki dan beban tubuh',
        'ujung jari kaki berada di antara tumit dan lutut',
        'beban berat tubuh berada di antara titik tumpu ujung jari kaki dan kuasa otot betis'
      ],
      answer: 'D',
      hint: 'Tentukan letak ujung jari kaki (tumpu), berat badan (beban), dan tarikan otot betis di tumit (kuasa).',
      solution: '**Konsep:** Tuas jenis kedua memiliki ciri beban berada di antara titik tumpu dan gaya kuasa.\n\n**Analisis:** Saat berjinjit mengambil barang di rak tinggi, ujung jari kaki yang menempel di lantai berfungsi sebagai titik tumpu. Berat tubuh sebagai beban bekerja di bagian tengah telapak kaki, sedangkan otot betis yang menarik tumit di bagian belakang berfungsi sebagai kuasa. Karena beban terletak di antara titik tumpu (ujung jari) dan kuasa (tumit), gerakan ini merupakan penerapan tuas jenis kedua. Pernyataan lain menempatkan komponen secara terbalik atau tidak sesuai dengan posisi sebenarnya.\n\n**Kesimpulan:** Berjinjit termasuk tuas jenis kedua karena beban berat tubuh berada di antara titik tumpu di ujung jari kaki dan kuasa otot betis.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Gerak kepala saat menengadah bekerja seperti tuas jenis pertama dengan titik tumpu di leher. Perhatikan model tuas pada gambar: beban 60 N memiliki lengan beban 10 cm dan lengan kuasa 30 cm. Agar tuas seimbang, besar gaya kuasa minimal yang diperlukan adalah...',
      options: ['20 N', '30 N', '60 N', '180 N'],
      answer: 'A',
      hint: 'Bandingkan panjang lengan kuasa (30 cm) dengan lengan beban (10 cm), lalu bagi beban dengan perbandingannya.',
      solution: '**Diketahui:**\n- Beban $F_b = 60\\ \\text{N}$\n- Lengan beban $l_b = 10\\ \\text{cm}$\n- Lengan kuasa $l_k = 30\\ \\text{cm}$\n\n**Ditanya:** Gaya kuasa minimal $F_k$ agar tuas seimbang.\n\n**Langkah Penyelesaian:**\n1. Tuliskan syarat keseimbangan tuas, yaitu hasil kali gaya dengan lengannya sama besar:\n$$F_k \\times l_k = F_b \\times l_b$$\n2. Substitusikan nilai yang diketahui, lalu hitung gaya kuasa:\n$$F_k = \\frac{F_b \\times l_b}{l_k} = \\frac{60\\ \\text{N} \\times 10\\ \\text{cm}}{30\\ \\text{cm}}$$\n$$F_k = \\frac{600}{30}\\ \\text{N} = 20\\ \\text{N}$$\n3. Periksa kembali: $20\\ \\text{N} \\times 30\\ \\text{cm} = 600\\ \\text{N}\\cdot\\text{cm}$, sama dengan $60\\ \\text{N} \\times 10\\ \\text{cm} = 600\\ \\text{N}\\cdot\\text{cm}$, sehingga tuas seimbang. Lengan kuasa tiga kali lebih panjang, jadi gaya kuasa cukup sepertiga beban.\n\n**Kesimpulan:** Gaya kuasa minimal yang diperlukan agar tuas seimbang adalah $20\\ \\text{N}$.\n\nJawaban: **A**.',
      visual: {
        type: 'lever',
        props: {
          title: 'Model Tuas Jenis Pertama',
          loadLabel: 'w = 60 N',
          effortLabel: 'F = ?',
          loadArmLabel: '10 cm',
          effortArmLabel: '30 cm',
          ratio: 3
        }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Dua anak mengungkit sebuah batu besar menggunakan papan kayu yang bertumpu pada batu kecil. Anak pertama menekan ujung papan dekat titik tumpu, sedangkan anak kedua menekan ujung papan yang jauh dari titik tumpu. Anak kedua memerlukan gaya dorong yang...',
      options: [
        'sama besar karena berat batu tidak berubah',
        'lebih besar karena jaraknya dari titik tumpu terlalu jauh',
        'lebih kecil karena lengan kuasanya lebih panjang',
        'nol karena batu tidak ikut bergerak'
      ],
      answer: 'C',
      hint: 'Makin jauh titik dorong dari titik tumpu, makin panjang lengan kuasanya.',
      solution: '**Konsep:** Pada tuas berlaku $F_k \\times l_k = F_b \\times l_b$. Dengan beban dan lengan beban yang tetap, semakin panjang lengan kuasa, semakin kecil gaya kuasa yang dibutuhkan.\n\n**Analisis:** Anak kedua menekan ujung papan yang jauh dari titik tumpu, sehingga lengan kuasanya lebih panjang daripada lengan kuasa anak pertama. Keragaman ini meningkatkan keuntungan mekanis tuas, yaitu perbandingan lengan kuasa terhadap lengan beban. Akibatnya, untuk mengungkit batu yang sama, anak kedua hanya memerlukan gaya dorong yang lebih kecil. Berat batu tidak berubah, tetapi gaya yang dibutuhkan bergantung pada panjang lengan kuasa; jadi gaya tidak sama besar dan tidak mungkin nol selama batu masih perlu diangkat.\n\n**Kesimpulan:** Anak kedua memerlukan gaya yang lebih kecil karena lengan kuasanya lebih panjang.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Saat bermain bulu tangkis, seorang siswa mengayunkan lengan dari bahu ke segala arah, menekuk siku satu arah, dan menggerakkan pangkal ibu jari ke dua arah untuk memegang gagang raket. Jenis sendi yang bekerja pada bahu, siku, dan pangkal ibu jari secara berurutan adalah...',
      options: [
        'peluru, engsel, dan pelana',
        'putar, peluru, dan geser',
        'engsel, peluru, dan putar',
        'pelana, engsel, dan putar'
      ],
      answer: 'A',
      hint: 'Cocokkan masing-masing arah gerak dengan nama sendinya.',
      solution: '**Konsep:** Setiap jenis sendi memiliki jumlah dan arah gerak tertentu sesuai bentuk ujung tulang yang bersambung.\n\n**Analisis:** Gerakan mengayunkan lengan dari bahu ke segala arah menunjukkan sendi peluru, karena ujung tulang lengan atas yang bulat dapat berputar dalam mangkuk tulang belikat. Gerakan menekuk siku hanya ke satu arah menunjukkan sendi engsel. Gerakan pangkal ibu jari ke dua arah (membuka dan menutup telapak) menunjukkan sendi pelana. Dengan demikian, urutan sendi pada bahu, siku, dan pangkal ibu jari adalah peluru, engsel, dan pelana. Pilihan lain menukar atau salah mencocokkan jenis sendi dengan arah geraknya.\n\n**Kesimpulan:** Sendi yang bekerja secara berurutan pada bahu, siku, dan pangkal ibu jari adalah sendi peluru, engsel, dan pelana.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Saat lengan bawah menahan beban di telapak tangan secara mendatar, otot bisep menarik tulang lengan bawah di titik yang sangat dekat dengan siku. Secara prinsip tuas, akibat dari posisi tarikan otot yang dekat dengan titik tumpu tersebut adalah...',
      options: [
        'gaya tarikan otot bisep lebih kecil daripada berat beban karena dibantu sendi peluru',
        'otot bisep dan otot trisep tidak perlu berkontraksi',
        'gaya tarikan otot bisep harus lebih besar daripada berat beban karena lengan kuasanya lebih pendek daripada lengan beban',
        'siku berpindah posisi menjadi beban dan telapak tangan menjadi titik tumpu'
      ],
      answer: 'C',
      hint: 'Bandingkan panjang lengan kuasa (siku ke titik lekat bisep) dengan lengan beban (siku ke telapak tangan).',
      solution: '**Konsep:** Pada tuas berlaku $F_k \\times l_k = F_b \\times l_b$. Bila lengan kuasa lebih pendek daripada lengan beban, gaya kuasa harus lebih besar daripada beban.\n\n**Analisis:** Lengan bawah yang menahan beban di telapak tangan bekerja sebagai tuas jenis ketiga: siku adalah titik tumpu, otot bisep adalah kuasa yang melekat sangat dekat dengan siku, dan beban di telapak tangan berada jauh dari siku. Karena lengan kuasa (jarak siku ke titik lekat bisep) jauh lebih pendek daripada lengan beban (jarak siku ke telapak tangan), dari persamaan $F_k = F_b \\times \\frac{l_b}{l_k}$ dengan $l_b > l_k$ diperoleh $F_k > F_b$. Artinya, otot bisep harus menarik dengan gaya lebih besar daripada berat beban. Keuntungan susunan ini adalah ujung lengan dapat bergerak cepat dan leluasa. Sendi peluru dan trisep tidak mengubah prinsip perbandingan lengan tersebut.\n\n**Kesimpulan:** Gaya tarikan otot bisep harus lebih besar daripada berat beban karena lengan kuasanya lebih pendek daripada lengan beban.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Seorang siswa sering mengeluh punggungnya pegal dan tampak membungkuk karena meja belajarnya terlalu rendah, ditambah ia jarang minum susu serta jarang beraktivitas di luar rumah pada pagi hari. Kelainan postur yang paling berisiko dialaminya beserta langkah perbaikan yang tepat adalah...',
      options: [
        'skoliosis; mengatasinya dengan tidur tanpa bantal dan mengurangi olahraga',
        'kifosis; mengatasinya dengan menyesuaikan tinggi meja agar duduk tegak, rutin berjemur pagi, dan mencukupi asupan kalsium',
        'lordosis; mengatasinya dengan menunduk lebih rendah saat membaca agar otot punggung tertarik',
        'rakitis; mengatasinya dengan memakai tas selempang berat di satu sisi bahu saja'
      ],
      answer: 'B',
      hint: 'Kebiasaan membungkuk ke depan membuat tulang belakang bagian atas melengkung ke belakang.',
      solution: '**Konsep:** Postur tubuh yang benar dan gizi yang cukup menjaga kelainan tulang belakang serta kepadatan tulang.\n\n**Analisis:** Kebiasaan duduk membungkuk karena meja terlalu rendah membuat tulang belakang bagian atas melengkung berlebihan ke arah belakang, yaitu kifosis. Kurangnya asupan susu (kalsium) dan jarang berjemur pagi (vitamin D) melemahkan kepadatan tulang sehingga risiko kelainan postur makin besar. Perbaikan yang tepat adalah menyesuaikan tinggi meja dan kursi agar dapat duduk tegak, rutin berjemur pada pagi hari, mencukupi asupan kalsium, dan berolahraga teratur. Skoliosis melengkung ke samping, lordosis berlebihan ke depan, sedangkan rakitis adalah kelainan tulang akibat kekurangan vitamin D yang tidak diperbaiki dengan tas selempang berat di satu sisi.\n\n**Kesimpulan:** Kelainan yang berisiko dialami siswa tersebut adalah kifosis, dan perbaikan yang tepat adalah menyesuaikan tinggi meja, berjemur pagi, serta mencukupi kalsium.\n\nJawaban: **B**.'
    })
  ]
});
