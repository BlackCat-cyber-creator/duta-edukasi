import { bab, soal } from '../author.js';

export default bab({
  grade: 5,
  number: 1,
  slug: 'cahaya-dan-sifatnya',
  title: 'Cahaya dan Alat Optik Sederhana',
  element: 'Gelombang cahaya: sifat-sifat cahaya, penglihatan, dan alat optik sederhana',
  summary: {
    overview: 'Kita dapat melihat buku, pepohonan, dan langit biru karena ada cahaya yang masuk ke mata kita. Bab ini mempelajari lima sifat utama cahaya, pembentukan bayangan pada cermin datar, cekung, dan cembung, bagian-bagian mata serta cara kerja penglihatan, hingga cara menjaga kesehatan mata dan pemanfaatan alat optik sederhana seperti lup, periskop, dan kamera.',
    coreConcepts: [
      'Sifat-Sifat Cahaya: Cahaya memiliki lima sifat utama. Pertama, merambat lurus, tampak pada sorot lampu senter dan terbentuknya bayang-bayang di belakang benda gelap. Kedua, menembus benda bening seperti kaca jendela dan air jernih (berbeda dengan benda buram seperti kertas minyak atau benda gelap seperti kayu). Ketiga, dapat dipantulkan secara teratur oleh permukaan licin seperti cermin, atau memantul baur pada permukaan kasar. Keempat, dapat dibiaskan (dibelokkan) saat melewati dua zat bening berbeda kerapatan, misalnya udara ke air. Kelima, dapat diuraikan menjadi spektrum warna (merah, jingga, kuning, hijau, biru, nila, ungu) seperti pada pelangi.',
      'Cermin Datar, Cekung, dan Cembung: Cermin datar memiliki permukaan rata dan menghasilkan bayangan maya, tegak, sama besar, serta berkebalikan kiri–kanan, dipakai sebagai cermin rias dan pada periskop. Cermin cekung melengkung ke dalam dan mengumpulkan cahaya; bayangannya tegak dan diperbesar bila benda dekat (dipakai cermin rias pembesar, dokter gigi, dan reflektor lampu senter). Cermin cembung melengkung ke luar dan menyebarkan cahaya; bayangannya selalu tegak, maya, dan diperkecil sehingga daerah pandang lebih luas, dipakai pada kaca spion kendaraan dan cermin tikungan jalan.',
      'Bagian Mata dan Cara Kerja Penglihatan: Bagian luar mata melindungi mata: alis menahan keringat, kelopak mata berkedip membasahi bola mata, dan bulu mata menyaring debu. Bagian dalam mata meliputi kornea (selaput bening terluar penerus cahaya), iris (selaput berwarna pengatur pupil), pupil (lubang tempat masuknya cahaya; mengecil saat terang dan membesar saat redup), lensa mata (memfokuskan cahaya agar jatuh tepat di retina), retina (layar penangkap bayangan), dan saraf optik (pengirim sinyal ke otak). Cahaya dari benda masuk melalui kornea → pupil → lensa → retina → saraf optik → otak.',
      'Gangguan dan Menjaga Kesehatan Mata: Gangguan penglihatan yang umum dijumpai antara lain rabun jauh (sulit melihat benda jauh dengan jelas), rabun dekat (sulit melihat benda dekat dengan jelas), dan buta warna. Agar mata tetap sehat, bacalah buku sambil duduk tegak dengan jarak sekitar 30 cm di ruangan yang cukup terang, hindari menatap layar gawai terlalu lama tanpa istirahat, jangan mengucek mata dengan tangan kotor, dan perbanyak makanan kaya vitamin A seperti wortel, bayam, pepaya, dan telur.',
      'Alat Optik Sederhana: Alat optik membantu penglihatan manusia dengan memanfaatkan sifat cahaya. Lup (kaca pembesar) menggunakan satu lensa cembung untuk mengamati benda kecil agar tampak lebih besar dan tegak. Periskop berbentuk tabung dengan dua cermin datar sejajar yang dipasang miring 45° untuk melihat benda di balik penghalang atau di permukaan laut dari kapal selam. Kamera sederhana memiliki lensa pemfokus cahaya, diafragma pengatur banyaknya cahaya seperti pupil mata, dan sensor atau film penangkap gambar seperti retina.'
    ],
    keyFormulas: [
      { label: 'Alur penglihatan pada mata', formula: '\\text{Cahaya} \\to \\text{Kornea} \\to \\text{Pupil} \\to \\text{Lensa} \\to \\text{Retina} \\to \\text{Saraf Optik} \\to \\text{Otak}' },
      { label: 'Cermin pada periskop', formula: '\\text{2 cermin datar sejajar miring } 45^\\circ \\;(\\text{memantulkan cahaya } 90^\\circ)' },
      { label: 'Urutan warna pelangi', formula: '\\text{Cahaya putih} \\to \\text{Me - Ji - Ku - Hi - Bi - Ni - U}' }
    ],
    workedExamples: [
      {
        title: 'Mengidentifikasi sifat pembiasan cahaya',
        problem: 'Saat berenang di kolam berair jernih, kaki kita terlihat lebih pendek dan dasar kolam tampak lebih dangkal daripada sebenarnya. Sifat cahaya apakah yang menyebabkan peristiwa ini?',
        solution: 'Cahaya dari kaki di dalam air keluar menuju udara, yaitu melewati dua zat bening berbeda kerapatan, sehingga arah rambatnya berbelok. Peristiwa pembelokan cahaya tersebut adalah **pembiasan cahaya**.'
      },
      {
        title: 'Memilih jenis cermin di tikungan jalan',
        problem: 'Di sebuah tikungan jalan yang sempit dan tajam sering terjadi tabrakan karena pengendara tidak melihat kendaraan dari arah berlawanan. Jenis cermin apa yang sebaiknya dipasang di tikungan tersebut?',
        solution: 'Sebaiknya dipasang **cermin cembung**, karena bayangan yang terbentuk selalu tegak dan diperkecil sehingga mampu menampilkan area jalan yang jauh lebih luas bagi pengendara.'
      },
      {
        title: 'Cara kerja pupil dan iris di ruang redup',
        problem: 'Siti masuk dari halaman yang sangat terik ke dalam ruangan yang agak gelap. Setelah beberapa saat, matanya mulai dapat melihat benda-benda di ruangan tersebut. Bagaimana mata menyesuaikan cahaya yang masuk?',
        solution: 'Di ruangan yang redup, **iris** akan melebarkan ukuran **pupil** agar cahaya yang masuk ke lensa dan retina lebih banyak, sehingga benda di dalam ruangan tampak lebih jelas.'
      }
    ],
    misconceptions: [
      'Menganggap mata memancarkan sinar ke arah benda agar bisa melihat. Mata sebenarnya menerima cahaya yang dipantulkan benda; tanpa sumber cahaya, mata tidak dapat melihat apa pun.',
      'Mengira pensil di dalam gelas berisi air benar-benar bengkok atau patah. Pensil tetap lurus, hanya cahaya yang keluar dari air dibelokkan (dibiaskan) sebelum sampai ke mata.',
      'Menganggap kaca spion dan cermin tikungan jalan memakai cermin cekung karena cakupannya lebar. Keduanya memakai cermin cembung karena menghasilkan bayangan tegak dan diperkecil sehingga bidang pandang luas.'
    ],
    tutorTip: 'Bandingkan bagian mata dengan kamera agar mudah diingat: pupil mengatur masuknya cahaya seperti diafragma kamera, lensa mata memfokuskan bayangan seperti lensa kamera, dan retina menangkap gambar seperti sensor kamera.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Sinar matahari yang masuk melalui celah genting rumah ke dalam ruangan gelap tampak berupa berkas garis lurus. Peristiwa ini membuktikan bahwa cahaya memiliki sifat...',
      options: ['dapat diuraikan', 'merambat lurus', 'dapat dibiaskan', 'menembus benda gelap'],
      answer: 'B',
      hint: 'Amati bentuk berkas sinar yang masuk melalui celah sempit.',
      solution: '**Konsep:** Salah satu sifat cahaya adalah merambat lurus selama melewati medium yang seragam.\n\n**Analisis:** Berkas sinar matahari yang masuk melalui celah genting di ruangan gelap terlihat sebagai garis-garis lurus. Cahaya tidak membelok dengan sendirinya di udara yang seragam, sehingga bentuk lurus tersebut merupakan bukti langsung bahwa cahaya merambat lurus. Sifat dapat diuraikan terlihat pada pelangi, pembiasan terjadi saat cahaya melewati dua medium berbeda, dan cahaya tidak dapat menembus benda gelap.\n\n**Kesimpulan:** Peristiwa berkas cahaya yang tampak lurus melalui celah membuktikan sifat cahaya merambat lurus.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Benda berikut yang tergolong benda bening sehingga mudah ditembus cahaya dengan jelas adalah...',
      options: ['kaca jendela polos', 'papan kayu jati', 'kertas karton tebal', 'lembaran seng'],
      answer: 'A',
      hint: 'Pilih benda yang memungkinkan kita melihat pemandangan di baliknya dengan jelas.',
      solution: '**Konsep:** Benda bening adalah benda yang dapat ditembus cahaya dengan jelas sehingga benda di baliknya terlihat nyata.\n\n**Analisis:** Kaca jendela polos bersifat bening dan meneruskan hampir seluruh cahaya yang mengenainya, sehingga pemandangan di luar jendela tampak jelas. Sebaliknya, papan kayu jati, kertas karton tebal, dan lembaran seng merupakan benda gelap yang tidak dapat ditembus cahaya sehingga menghalangi pandangan.\n\n**Kesimpulan:** Di antara pilihan yang tersedia, kaca jendela polos adalah benda bening yang mudah ditembus cahaya.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bagian mata yang berfungsi mengatur besar kecilnya pupil agar jumlah cahaya yang masuk ke mata sesuai kebutuhan adalah...',
      options: ['kornea', 'retina', 'saraf optik', 'iris'],
      answer: 'D',
      hint: 'Bagian ini juga memberi warna pada mata manusia.',
      solution: '**Konsep:** Mata memiliki beberapa bagian dengan fungsi khusus, salah satunya iris yang mengatur jumlah cahaya yang masuk.\n\n**Analisis:** Iris adalah selaput berwarna pada mata yang membentuk celah bernama pupil. Saat lingkungan terang, iris memperkecil pupil agar cahaya yang masuk ke retina tidak berlebihan. Saat lingkungan redup, iris melebarkan pupil agar lebih banyak cahaya masuk. Kornea berfungsi melindungi dan meneruskan cahaya, retina adalah layar tempat bayangan terbentuk, dan saraf optik meneruskan impuls ke otak.\n\n**Kesimpulan:** Bagian mata yang mengatur besar kecilnya pupil sesuai kebutuhan cahaya adalah iris.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Ketika Budi berdiri di depan cermin datar di kamar mandi, sifat bayangan tubuh Budi yang terbentuk adalah...',
      options: [
        'nyata, terbalik, dan diperbesar',
        'maya, tegak, dan diperkecil',
        'maya, tegak, dan sama besar',
        'nyata, tegak, dan sama besar'
      ],
      answer: 'C',
      hint: 'Bandingkan ukuran tubuhmu dengan bayangan saat bercermin di cermin datar.',
      solution: '**Konsep:** Cermin datar menghasilkan bayangan yang bersifat maya, tegak, sama besar dengan benda, dan posisi kiri-kanannya bertukar.\n\n**Analisis:** Ketika Budi berdiri di depan cermin datar, berkas cahaya dari tubuhnya dipantulkan oleh permukaan cermin yang rata secara teratur. Perpanjangan sinar pantul membentuk bayangan di belakang cermin yang tidak dapat ditangkap layar (maya), berorientasi tegak, dan ukurannya sama dengan tubuh Budi. Bayangan nyata dan diperbesar bukan sifat cermin datar, melainkan dapat dihasilkan oleh cermin cekung pada kondisi tertentu.\n\n**Kesimpulan:** Sifat bayangan tubuh Budi pada cermin datar adalah maya, tegak, dan sama besar.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Alat optik sederhana yang terdiri atas satu lensa cembung untuk mengamati benda-benda kecil agar tampak lebih besar adalah...',
      options: ['lup (kaca pembesar)', 'periskop', 'cermin datar', 'teropong pantul'],
      answer: 'A',
      hint: 'Sering digunakan oleh tukang jam atau siswa saat mengamati bagian bunga.',
      solution: '**Konsep:** Lup atau kaca pembesar adalah alat optik sederhana yang memanfaatkan satu lensa cembung untuk memperbesar benda kecil.\n\n**Analisis:** Lensa cembung bersifat mengumpulkan cahaya dan dapat membentuk bayangan tegak serta diperbesar bila benda berada di antara titik fokus dan lensa. Karena itu lup banyak digunakan untuk mengamati bagian bunga, komponen jam, atau tulisan kecil. Periskop memakai dua cermin datar atau prisma untuk melihat di balik penghalang, cermin datar hanya membentuk bayangan sama besar, dan teropong pantul menggunakan cermin lengkung untuk benda jauh.\n\n**Kesimpulan:** Alat optik sederhana dengan satu lensa cembung untuk memperbesar benda kecil adalah lup.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Pelangi sering muncul di langit setelah hujan reda saat matahari masih bersinar. Munculnya warna merah hingga ungu pada pelangi menunjukkan bahwa cahaya putih matahari dapat...',
      options: [
        'merambat melewati ruang hampa',
        'membuat bayangan di balik awan',
        'diuraikan menjadi berbagai warna melalui tetesan air hujan',
        'dipantulkan secara baur oleh tanah basah'
      ],
      answer: 'C',
      hint: 'Tetesan air hujan bertindak seperti prisma kecil.',
      solution: '**Konsep:** Cahaya putih matahari tersusun atas berbagai warna yang dapat dipisahkan melalui peristiwa dispersi atau penguraian cahaya.\n\n**Analisis:** Tetesan air hujan di udara berperan seperti prisma kecil. Ketika cahaya putih matahari masuk ke tetesan air, cahaya dibiaskan dan dipantulkan di dalamnya, lalu keluar terurai menjadi spektrum warna merah, jingga, kuning, hijau, biru, nila, dan ungu yang membentuk pelangi. Peristiwa ini menunjukkan sifat cahaya dapat diuraikan, bukan sekadar merambat atau memantul secara baur.\n\n**Kesimpulan:** Munculnya warna-warna pelangi membuktikan cahaya putih matahari dapat diuraikan menjadi berbagai warna oleh tetesan air hujan.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Seorang siswa memasukkan sendok logam ke dalam gelas bening berisi air jernih. Dari samping, sendok tampak seperti patah di perbatasan air dan udara. Sifat cahaya yang menyebabkan kejadian tersebut adalah...',
      options: [
        'pemantulan teratur pada permukaan sendok',
        'penyerapan cahaya oleh dinding gelas',
        'penguraian cahaya menjadi warna pelangi',
        'pembiasan cahaya karena melewati dua medium berbeda kerapatan'
      ],
      answer: 'D',
      hint: 'Cahaya berpindah dari air ke udara sebelum sampai ke mata.',
      solution: '**Konsep:** Pembiasan cahaya adalah pembelokan arah rambat cahaya saat berpindah dari satu medium ke medium lain yang kerapatannya berbeda.\n\n**Analisis:** Bagian sendok di dalam air memantulkan cahaya yang kemudian merambat dari air menuju udara sebelum sampai ke mata pengamat. Karena kerapatan air dan udara berbeda, cahaya dibelokkan di perbatasan kedua medium tersebut. Akibatnya, posisi ujung sendok tampak bergeser sehingga sendok terlihat seolah-olah patah. Peristiwa ini bukan pemantulan teratur, penyerapan, maupun penguraian warna.\n\n**Kesimpulan:** Sendok tampak patah di perbatasan air dan udara karena pembiasan cahaya yang melewati dua medium berbeda kerapatan.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Di pertigaan jalan perumahan yang sempit dipasang sebuah cermin bundar besar di tiang agar pengendara dapat melihat kendaraan yang datang dari arah samping. Jenis cermin dan sifat bayangan yang dimanfaatkan adalah...',
      options: [
        'cermin cekung; bayangan terbalik dan diperbesar',
        'cermin cembung; bayangan selalu tegak dan diperkecil sehingga daerah pandang luas',
        'cermin datar; bayangan sama besar dan berjarak sama',
        'cermin cekung; bayangan maya dan sama besar'
      ],
      answer: 'B',
      hint: 'Cermin ini juga digunakan sebagai kaca spion mobil dan motor.',
      solution: '**Konsep:** Cermin cembung memiliki permukaan melengkung ke luar dan bersifat menyebarkan cahaya pantul.\n\n**Analisis:** Cermin cembung selalu membentuk bayangan maya, tegak, dan diperkecil. Karena bayangannya diperkecil dan cahaya pantul menyebar, cermin ini menghasilkan daerah pandang yang luas. Sifat inilah yang dimanfaatkan pada cermin tikungan jalan dan kaca spion kendaraan agar pengendara dapat melihat kendaraan dari arah samping atau belakang. Cermin cekung justru mengumpulkan cahaya dan dapat menghasilkan bayangan terbalik atau diperbesar.\n\n**Kesimpulan:** Cermin bundar di pertigaan jalan adalah cermin cembung yang memanfaatkan bayangan tegak dan diperkecil agar daerah pandang luas.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Urutan jalannya cahaya pada mata manusia hingga otak dapat mengenali bentuk suatu benda adalah...',
      options: [
        'kornea → pupil → lensa mata → retina → saraf optik → otak',
        'pupil → kornea → retina → lensa mata → saraf optik → otak',
        'kornea → lensa mata → pupil → saraf optik → retina → otak',
        'iris → kornea → lensa mata → retina → pupil → otak'
      ],
      answer: 'A',
      hint: 'Cahaya pertama kali masuk melewati bagian bening paling luar mata, lalu melalui lubang hitam pupil.',
      solution: '**Konsep:** Proses melihat dimulai dari masuknya cahaya ke mata hingga impuls saraf diterima otak.\n\n**Analisis:** Cahaya dari benda pertama kali melewati kornea, yaitu bagian bening paling depan mata. Setelah itu cahaya melewati pupil, lubang yang lebarnya diatur oleh iris, kemudian difokuskan oleh lensa mata. Bayangan benda terbentuk di retina, yaitu lapisan peka cahaya pada bagian belakang mata. Impuls yang dihasilkan retina diteruskan oleh saraf optik menuju otak untuk diterjemahkan sebagai bentuk benda.\n\n**Kesimpulan:** Urutan yang benar adalah kornea, pupil, lensa mata, retina, saraf optik, lalu otak.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Ketika listrik padam di malam hari dan tirai jendela tertutup rapat, kita tidak dapat melihat kursi di dalam kamar meskipun mata terbuka lebar. Penyebabnya adalah...',
      options: [
        'lensa mata berhenti memfokuskan bayangan pada malam hari',
        'udara di ruangan gelap menghalangi gerak pupil',
        'tidak ada cahaya yang dipantulkan oleh kursi menuju ke mata kita',
        'kursi menyerap seluruh bagian retina'
      ],
      answer: 'C',
      hint: 'Kita bisa melihat suatu benda yang bukan sumber cahaya apabila ada cahaya yang memantul darinya.',
      solution: '**Konsep:** Benda yang bukan sumber cahaya dapat dilihat apabila ada cahaya yang mengenai benda itu lalu dipantulkan masuk ke mata.\n\n**Analisis:** Kursi tidak memancarkan cahaya sendiri. Saat malam hari, tirai tertutup rapat, dan listrik padam, tidak ada sumber cahaya di dalam kamar. Dengan demikian tidak ada cahaya yang mengenai kursi dan dipantulkan menuju mata, sehingga mata tidak menerima informasi visual tentang kursi tersebut meskipun pupil terbuka lebar. Lensa mata dan retina berfungsi normal, tetapi tetap memerlukan adanya cahaya pantul dari objek.\n\n**Kesimpulan:** Kursi tidak terlihat karena tidak ada cahaya yang dipantulkan oleh kursi menuju ke mata.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Dita membuat periskop sederhana dari kotak kardus berbentuk tegak dan dua cermin datar untuk melihat pemandangan di balik tembok. Agar cahaya dari luar masuk dari lubang atas dan memantul tepat ke mata Dita di lubang bawah, kedua cermin datar harus dipasang...',
      options: [
        'tegak lurus satu sama lain di bagian tengah tabung',
        'mendatar sejajar lantai di bagian atas dan bawah',
        'berhadapan pada jarak dekat dengan sudut sembarang',
        'sejajar dengan kemiringan 45° menghadap lubang masuk dan lubang pengintip'
      ],
      answer: 'D',
      hint: 'Cahaya datang mendatar harus dibelokkan 90° ke bawah, lalu dibelokkan 90° lagi ke arah mata.',
      solution: '**Konsep:** Periskop sederhana menggunakan dua cermin datar untuk mengubah arah rambat cahaya melalui pemantulan.\n\n**Analisis:** Cahaya dari pemandangan di balik tembok masuk secara mendatar melalui lubang atas. Cermin atas dipasang miring 45 derajat terhadap arah datang sehingga membelokkan cahaya 90 derajat ke bawah. Setelah merambat turun di dalam tabung, cahaya mengenai cermin bawah yang juga miring 45 derajat dan sejajar dengan cermin atas, lalu dibelokkan 90 derajat lagi menuju lubang pengintip di depan mata. Posisi tegak lurus, mendatar, atau sudut sembarang tidak akan mengarahkan cahaya tepat ke mata.\n\n**Kesimpulan:** Kedua cermin datar harus dipasang sejajar dengan kemiringan 45 derajat menghadap lubang masuk dan lubang pengintip.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Raka menyinari cermin datar dan tembok putih yang permukaannya agak kasar menggunakan lampu ruangan. Raka dapat melihat bayangan wajahnya dengan jelas di cermin, tetapi tidak di tembok. Penjelasan yang paling tepat adalah...',
      options: [
        'tembok membiaskan semua cahaya ke dalam dinding',
        'permukaan tembok tidak rata sehingga memantulkan cahaya ke segala arah (pemantulan baur)',
        'tembok menyerap cahaya dan memancarkannya kembali sebagai bunyi',
        'cermin hanya memantulkan cahaya dari jarak jauh saja'
      ],
      answer: 'B',
      hint: 'Bandingkan kehalusan permukaan cermin dan tembok.',
      solution: '**Konsep:** Pemantulan teratur terjadi pada permukaan rata dan menghasilkan bayangan jelas, sedangkan pemantulan baur terjadi pada permukaan kasar.\n\n**Analisis:** Permukaan cermin sangat halus dan rata sehingga sinar pantul memiliki arah yang teratur dan membentuk bayangan wajah Raka dengan jelas. Sebaliknya, permukaan tembok yang agak kasar membuat sinar pantul menyebar ke segala arah atau terjadi pemantulan baur. Karena arah pantulan tidak teratur, bayangan wajah tidak terbentuk di tembok meskipun tembok tersebut memantulkan cahaya. Tembok tidak membiaskan atau mengubah cahaya menjadi bunyi.\n\n**Kesimpulan:** Wajah hanya terlihat jelas di cermin karena cermin memantulkan cahaya secara teratur, sedangkan tembok yang kasar memantulkannya secara baur ke segala arah.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Lampu senter menggunakan cermin lengkung di belakang bohlamnya agar cahaya berkumpul dan menyorot jauh ke depan, sedangkan kaca spion mobil memakai cermin lengkung lain agar bidang pandang lebar. Jenis cermin pada lampu senter dan kaca spion secara berturut-turut adalah...',
      options: [
        'cermin cekung dan cermin cembung',
        'cermin cembung dan cermin cekung',
        'cermin datar dan cermin cekung',
        'cermin cembung dan cermin datar'
      ],
      answer: 'A',
      hint: 'Cermin yang mengumpulkan sinar bersifat cekung, sedangkan yang menyebarkan sinar bersifat cembung.',
      solution: '**Konsep:** Cermin cekung mengumpulkan cahaya pantul, sedangkan cermin cembung menyebarkan cahaya pantul dan memperluas bidang pandang.\n\n**Analisis:** Reflektor di belakang bohlam lampu senter menggunakan cermin cekung agar cahaya dari bohlam yang berada di sekitar titik fokus dipantulkan sejajar dan terkumpul menjadi berkas yang menyorot jauh ke depan. Pada kaca spion mobil dan motor digunakan cermin cembung karena bayangannya selalu tegak dan diperkecil sehingga bidang pandang menjadi lebar. Urutan yang sesuai untuk lampu senter dan kaca spion adalah cermin cekung lalu cermin cembung.\n\n**Kesimpulan:** Lampu senter memakai cermin cekung dan kaca spion memakai cermin cembung.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Ani mengamati pupil mata kucing peliharaannya: saat berada di halaman siang hari yang terik celah pupilnya menyempit tajam, tetapi saat di dalam kamar redup pupilnya membesar lebar. Manfaat perubahan ukuran pupil tersebut adalah...',
      options: [
        'mengubah warna mata agar sesuai warna lingkungan',
        'membuat lensa mata berubah menjadi cermin datar',
        'membatasi cahaya berlebih saat terang dan memasukkan cukup cahaya saat redup agar penglihatan tetap jelas serta retina aman',
        'memperbesar ukuran benda jauh agar tampak dekat'
      ],
      answer: 'C',
      hint: 'Pikirkan apa akibatnya jika terlalu banyak cahaya terang masuk ke retina atau terlalu sedikit cahaya saat gelap.',
      solution: '**Konsep:** Pupil merupakan lubang pengatur jumlah cahaya yang masuk ke mata dan bekerja bersama iris.\n\n**Analisis:** Pada siang hari yang terik, cahaya sangat berlimpah sehingga pupil menyempit tajam. Tujuannya membatasi jumlah cahaya yang masuk agar retina tidak silau dan tidak rusak, serta bayangan tetap tajam. Sebaliknya, di kamar redup pupil melebar agar lebih banyak cahaya masuk dan mengenai retina sehingga mata masih dapat melihat dengan jelas. Perubahan pupil tidak mengubah warna mata, tidak mengubah lensa menjadi cermin, dan tidak memperbesar benda jauh.\n\n**Kesimpulan:** Penyempitan pupil saat terang dan pelebaran saat redup berfungsi mengatur jumlah cahaya yang masuk agar penglihatan jelas dan retina aman.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Budi sering membaca komik dengan jarak sangat dekat sambil berbaring di kamar yang lampunya redup. Kebiasaan ini membuat matanya cepat perih dan buram saat melihat papan tulis di kelas. Cara memperbaiki kebiasaan Budi agar kesehatan matanya terjaga adalah...',
      options: [
        'tetap berbaring namun mengganti buku dengan layar ponsel bercahaya redup',
        'membaca sambil duduk tegak dengan jarak sekitar 30 cm di tempat bercahaya cukup terang dan mengistirahatkan mata secara berkala',
        'mengucek mata berulang kali setiap kali tulisan tampak kabur',
        'menutup satu mata secara bergantian saat membaca di tempat gelap'
      ],
      answer: 'B',
      hint: 'Perhatikan posisi tubuh, jarak membaca ideal, dan pencahayaan.',
      solution: '**Konsep:** Kesehatan mata perlu dijaga dengan kebiasaan membaca yang benar, yaitu posisi tubuh baik, jarak cukup, pencahayaan memadai, dan istirahat teratur.\n\n**Analisis:** Membaca sambil berbaring dengan jarak sangat dekat di ruangan redup memaksa otot pengatur lensa mata bekerja keras terus-menerus. Akibatnya mata cepat lelah, perih, dan penglihatan menjadi buram. Kebiasaan ini sebaiknya diperbaiki dengan membaca sambil duduk tegak, menjaga jarak baca sekitar 30 cm, menggunakan penerangan yang cukup, serta mengistirahatkan mata secara berkala dengan melihat objek jauh. Mengucek mata atau membaca di tempat gelap justru dapat memperburuk iritasi dan kelelahan mata.\n\n**Kesimpulan:** Cara yang tepat adalah membaca sambil duduk tegak pada jarak sekitar 30 cm di tempat terang dan mengistirahatkan mata secara berkala.\n\nJawaban: **B**.'
    })
  ]
});
