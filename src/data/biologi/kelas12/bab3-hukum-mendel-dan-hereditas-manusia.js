import { bab, dasar, sedang, tantangan } from '../author.js';

export default bab({
  grade: 12,
  number: 3,
  slug: 'hukum-mendel-dan-hereditas-manusia',
  title: 'Hukum Mendel, Penyimpangan Semu, dan Hereditas Manusia',
  element: 'Pemahaman Biologi: persilangan monohibrid-dihibrid, epistasis, pautan dan pindah silang, mutasi kromosom/gen, serta penurunan kelainan genetik dan golongan darah',
  summary: {
    overview: 'Pewarisan sifat dipelajari melalui hukum Mendel yang menjelaskan segregasi alel dan pemilahan bebas, serta berbagai penyimpangan semu seperti dominansi tidak sempurna, kodominansi, alel ganda, epistasis, pautan, dan pindah silang. Bab ini juga membahas hereditas manusia: golongan darah ABO, pautan seks (hemofilia dan buta warna), silsilah, serta kelainan akibat mutasi kromosom, dilengkapi perhitungan peluang, rasio fenotipe, dan nilai pindah silang.',
    coreConcepts: [
      'Istilah dan Hukum Mendel I: Gen menempati lokus pada kromosom dan memiliki bentuk alternatif yang disebut alel. Genotipe adalah susunan alel, fenotipe adalah sifat yang tampak. Hukum Mendel I (segregasi) menyatakan pasangan alel berpisah saat pembentukan gamet. Persilangan monohibrid Tt × Tt menghasilkan fenotipe 3:1 dan genotipe 1:2:1 pada F2. Uji silang dengan homozigot resesif mengungkap genotipe individu dominan.',
      'Hukum Mendel II dan Peluang: Hukum pemilahan bebas menyatakan alel dari gen berbeda memilah secara bebas. Persilangan dihibrid AaBb × AaBb menghasilkan fenotipe 9:3:3:1. Jumlah macam gamet 2 pangkat n dan jumlah genotipe F2 adalah 3 pangkat n. Peluang kejadian bebas dikalikan, sedangkan peluang kejadian saling lepas dijumlahkan.',
      'Penyimpangan Semu Hukum Mendel: Dominansi tidak sempurna menghasilkan fenotipe intermediet (rasio 1:2:1, contohnya bunga Mirabilis jalapa). Kodominansi menampakkan kedua alel (golongan darah AB). Alel ganda dijumpai pada golongan darah ABO (Iᴬ, Iᴮ, i). Epistasis memodifikasi rasio 9:3:3:1 menjadi 9:3:4, 12:3:1, 9:7, atau 15:1.',
      'Pautan dan Pindah Silang: Gen-gen pada kromosom yang sama cenderung diwariskan bersama (pautan). Pindah silang pada profase I meiosis menghasilkan gamet rekombinan. Nilai pindah silang (NPS) = jumlah rekombinan dibagi total keturunan dikali 100 persen, dan 1 persen NPS setara dengan 1 centiMorgan sebagai jarak antargen pada peta kromosom.',
      'Hereditas pada Manusia: Penentuan jenis kelamin XX (perempuan) dan XY (laki-laki). Hemofilia dan buta warna diwariskan secara resesif terpaut X; perempuan XᴴXʰ adalah pembawa, sedangkan laki-laki cukup satu alel resesif untuk sakit. Kelainan autosomal contohnya albino (resesif) dan polidaktili (dominan). Silsilah (pedigree) membantu menelusuri pola pewarisan.',
      'Mutasi Kromosom dan Kelainan Genetik: Kelainan jumlah kromosom (aneuploidi) akibat gagal berpisah (nondisjunction) meliputi sindrom Down (trisomi 21, 47 kromosom), Turner (45,X), dan Klinefelter (47,XXY). Perubahan struktur kromosom meliputi delesi, duplikasi, inversi, dan translokasi. Mutagen seperti radiasi dan bahan kimia dapat meningkatkan laju mutasi.'
    ],
    keyFormulas: [
      { label: 'Jumlah Gamet dan Genotipe F2', formula: '\\text{jumlah gamet} = 2^{n} \\qquad \\text{genotipe F}_2 = 3^{n} \\quad (n = \\text{jumlah gen heterozigot})' },
      { label: 'Aturan Peluang', formula: 'P(A \\text{ dan } B) = P(A) \\times P(B) \\qquad P(A \\text{ atau } B) = P(A) + P(B)' },
      { label: 'Rasio Fenotipe Dihibrid dan Modifikasinya', formula: '9:3:3:1 \\qquad 9:3:4 \\qquad 12:3:1 \\qquad 9:7 \\qquad 15:1' },
      { label: 'Nilai Pindah Silang', formula: '\\text{NPS} = \\dfrac{\\text{jumlah rekombinan}}{\\text{total keturunan}} \\times 100\\%' }
    ],
    workedExamples: [
      {
        title: 'Persilangan monohibrid dan perkiraan jumlah keturunan',
        problem: 'Tanaman tinggi (T) dominan atas pendek (t). Tt × Tt menghasilkan 160 keturunan. Berapa perkiraan keturunan tinggi dan pendek, dan genotipenya?',
        solution: 'Rasio genotipe 1 TT : 2 Tt : 1 tt sehingga 40 TT, 80 Tt, 40 tt. Fenotipe tinggi = 40 + 80 = 120 dan pendek = 40 (rasio 3:1).'
      },
      {
        title: 'Persilangan dihibrid dan perkiraan jumlah keturunan',
        problem: 'RrYy × RrYy (R bulat dominan, Y kuning dominan) menghasilkan 160 keturunan. Tentukan jumlah tiap fenotipe.',
        solution: 'Rasio 9:3:3:1 dari 16 bagian sehingga satu bagian = 160 / 16 = 10. Bulat kuning 90, bulat hijau 30, keriput kuning 30, keriput hijau 10.'
      },
      {
        title: 'Menghitung nilai pindah silang',
        problem: 'Uji silang menghasilkan 400 keturunan, dengan 340 bertipe parental dan 60 bertipe rekombinan. Hitung NPS dan jarak antargen.',
        solution: 'NPS = 60 / 400 × 100% = 15%. Jarak antargen pada peta kromosom adalah 15 centiMorgan.'
      }
    ],
    misconceptions: [
      'Menganggap alel dominan selalu paling banyak di populasi. Dominan hanya menggambarkan alel yang tampak pada heterozigot, bukan frekuensinya.',
      'Menganggap fenotipe sepenuhnya ditentukan genotipe. Fenotipe dipengaruhi genotipe bersama lingkungan, misalnya warna bunga hortensia yang dipengaruhi pH tanah.',
      'Mengira rasio 9:3:3:1 selalu berlaku pada dihibrid. Rasio ini berubah bila terjadi pautan, epistasis, atau penyimpangan lain.',
      'Menganggap laki-laki dapat menjadi pembawa hemofilia. Laki-laki hanya memiliki satu kromosom X sehingga satu alel resesif sudah menyebabkan sakit.'
    ],
    tutorTip: 'Untuk soal peluang, urai persilangan multi-gen menjadi persilangan monohibrid terpisah lalu kalikan peluangnya. Untuk soal pautan seks, tulis genotipe lengkap (XᴴXʰ, XᴴY) dan gunakan kotak Punnett.'
  },
  questions: [
    dasar(
      'Individu dengan genotipe Tt disebut...',
      ['homozigot dominan', 'heterozigot', 'homozigot resesif', 'hemizigot'],
      'B',
      'Heterozigot memiliki dua alel yang berbeda.',
      '**Konsep:** Genotipe adalah susunan gen yang dimiliki suatu individu. Alel adalah bentuk alternatif dari suatu gen yang menempati lokus yang sama pada kromosom homolog.\n\n**Analisis:** Individu dengan genotipe Tt memiliki dua alel yang berbeda untuk sifat tinggi, yaitu alel dominan T dan alel resesif t. Keadaan dengan dua alel berbeda disebut heterozigot. Homozigot dominan ditulis TT (dua alel sama dominan), homozigot resesif ditulis tt (dua alel sama resesif), sedangkan hemizigot adalah keadaan hanya memiliki satu alel pada kromosom kelamin, misalnya pada laki-laki untuk gen terpaut X.\n\n**Kesimpulan:** Individu dengan genotipe Tt disebut heterozigot.'
    ),
    dasar(
      'Hukum Mendel I dikenal juga sebagai hukum...',
      ['pemilahan bebas', 'dominansi mutlak', 'pautan gen', 'segregasi (pemisahan alel pada pembentukan gamet)'],
      'D',
      'Pasangan alel berpisah ketika gamet dibentuk.',
      '**Konsep:** Hukum Mendel I disebut hukum segregasi (pemisahan), sedangkan Hukum Mendel II disebut hukum pemilahan (asortasi) bebas.\n\n**Analisis:** Hukum Mendel I menyatakan bahwa pada pembentukan gamet, pasangan alel yang bersifat heterozigot akan memisah (bersegregasi) sehingga setiap gamet hanya menerima satu alel dari setiap pasangan gen. Pemisahan ini terjadi karena kromosom homolog memisah saat meiosis. Hukum pemilahan bebas adalah Hukum Mendel II yang menjelaskan pemilahan dua gen atau lebih secara independen. Karena itu, Hukum Mendel I dikenal sebagai hukum segregasi.\n\n**Kesimpulan:** Hukum Mendel I dikenal juga sebagai hukum segregasi (pemisahan alel pada pembentukan gamet).'
    ),
    dasar(
      'Rasio fenotipe F2 persilangan monohibrid dengan dominansi penuh adalah...',
      ['3 : 1', '9 : 3 : 3 : 1', '1 : 1', '1 : 2 : 1'],
      'A',
      'Tt × Tt menghasilkan tiga individu dominan untuk satu resesif.',
      '**Konsep:** Persilangan monohibrid dengan dominansi penuh adalah persilangan dua individu yang berbeda dalam satu sifat, dengan alel dominan menutupi sepenuhnya ekspresi alel resesif.\n\n**Analisis:** Persilangan induk homozigot dominan (TT) dengan homozigot resesif (tt) menghasilkan F1 yang semuanya heterozigot (Tt) dan berfenotipe dominan. Jika sesama F1 disilangkan, Tt × Tt, maka kotak Punnett menghasilkan genotipe 1 TT : 2 Tt : 1 tt. Individu TT dan Tt (3 bagian) berfenotipe dominan, sedangkan tt (1 bagian) berfenotipe resesif. Jadi rasio fenotipe F2 adalah 3 : 1. Rasio 9 : 3 : 3 : 1 adalah rasio dihibrid, dan 1 : 2 : 1 adalah rasio pada dominansi tidak sempurna.\n\n**Kesimpulan:** Rasio fenotipe F2 persilangan monohibrid dengan dominansi penuh adalah 3 : 1.'
    ),
    dasar(
      'Genotipe AaBb dapat menghasilkan macam gamet sebanyak...',
      ['1', '2', '4', '8'],
      'C',
      'Gunakan 2 pangkat jumlah gen heterozigot.',
      '**Diketahui:**\n- Genotipe individu = AaBb\n- Individu heterozigot untuk dua gen (n = 2 gen heterozigot)\n\n**Ditanya:** Banyak macam gamet yang dapat dihasilkan.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus banyaknya macam gamet untuk gen yang memisah bebas:\n$$\\text{jumlah macam gamet} = 2^n$$\ndengan $n$ adalah jumlah gen dalam keadaan heterozigot.\n2. Substitusikan $n = 2$ karena genotipe AaBb memiliki dua gen heterozigot:\n$$2^2 = 4\\ \\text{macam gamet}$$\n3. Keempat macam gamet tersebut adalah AB, Ab, aB, dan ab, masing-masing terbentuk dengan peluang yang sama bila gen-gen memisah bebas.\n\n**Kesimpulan:** Genotipe AaBb dapat menghasilkan 4 macam gamet.'
    ),
    dasar(
      'Gen penyebab hemofilia terletak pada...',
      ['autosom dan bersifat dominan', 'kromosom Y', 'kromosom 21', 'kromosom X dan bersifat resesif'],
      'D',
      'Hemofilia lebih sering ditemukan pada laki-laki.',
      '**Konsep:** Hemofilia adalah kelainan pembekuan darah yang disebabkan gen resesif terpaut kromosom X. Kromosom Y tidak memiliki alel pasangannya untuk gen tersebut.\n\n**Analisis:** Gen hemofilia terletak pada kromosom X dan bersifat resesif, sehingga laki-laki cukup membawa satu alel hemofilia pada kromosom X-nya ($X^hY$) untuk menderita hemofilia. Perempuan harus memiliki dua alel hemofilia ($X^hX^h$) agar menderita, sedangkan perempuan heterozigot ($X^HX^h$) hanya menjadi pembawa (carrier). Karena itu hemofilia lebih sering ditemukan pada laki-laki. Gen ini tidak terletak pada autosom, kromosom Y, atau kromosom 21.\n\n**Kesimpulan:** Gen penyebab hemofilia terletak pada kromosom X dan bersifat resesif.'
    ),
    sedang(
      'Bunga Mirabilis jalapa merah (MM) disilangkan dengan putih (mm) menghasilkan F1 merah muda. Rasio fenotipe F2 hasil persilangan sesama F1 adalah...',
      ['3 merah : 1 putih', '9 : 3 : 3 : 1', '1 merah : 2 merah muda : 1 putih', '1 merah : 1 putih'],
      'C',
      'Dominansi tidak sempurna menghasilkan fenotipe intermediet.',
      '**Konsep:** Dominansi tidak sempurna terjadi ketika alel dominan tidak sepenuhnya menutupi alel resesif, sehingga individu heterozigot memiliki fenotipe intermediet (di antara kedua induknya).\n\n**Analisis:** Persilangan MM (merah) × mm (putih) menghasilkan F1 semua Mm yang berfenotipe merah muda. Persilangan sesama F1, Mm × Mm, menghasilkan genotipe dengan perbandingan 1 MM : 2 Mm : 1 mm. Karena dominansi tidak sempurna, setiap genotipe menunjukkan fenotipe berbeda: MM merah, Mm merah muda, dan mm putih. Jadi rasio fenotipe F2 adalah 1 merah : 2 merah muda : 1 putih, bukan 3 : 1 seperti dominansi penuh.\n\n**Kesimpulan:** Rasio fenotipe F2 persilangan sesama F1 adalah 1 merah : 2 merah muda : 1 putih.'
    ),
    sedang(
      'Seorang ibu bergolongan darah A heterozigot (IAi) menikah dengan ayah bergolongan darah B heterozigot (IBi). Kemungkinan golongan darah anaknya adalah...',
      ['A, B, AB, dan O masing-masing 25 persen', 'hanya AB', 'hanya O', 'hanya A dan B'],
      'A',
      'Buat kotak Punnett dari gamet IA, i dengan IB, i.',
      '**Diketahui:**\n- Ibu bergolongan darah A heterozigot: $I^A i$\n- Ayah bergolongan darah B heterozigot: $I^B i$\n\n**Ditanya:** Kemungkinan golongan darah anak beserta peluangnya.\n\n**Langkah Penyelesaian:**\n1. Tentukan gamet masing-masing induk:\n- Gamet ibu: $I^A$ dan $i$\n- Gamet ayah: $I^B$ dan $i$\n2. Gabungkan gamet dalam kotak Punnett:\n- $I^A$ dengan $I^B$ menghasilkan $I^A I^B$ (golongan AB)\n- $I^A$ dengan $i$ menghasilkan $I^A i$ (golongan A)\n- $i$ dengan $I^B$ menghasilkan $I^B i$ (golongan B)\n- $i$ dengan $i$ menghasilkan $ii$ (golongan O)\n3. Keempat kombinasi memiliki peluang masing-masing $\\frac{1}{4}$ atau 25%. Jadi kemungkinan golongan darah anak adalah A, B, AB, dan O masing-masing 25%.\n\n**Kesimpulan:** Anak dapat bergolongan darah A, B, AB, dan O dengan peluang sama, yaitu 25% masing-masing.'
    ),
    sedang(
      'Pada persilangan RrYy × RrYy, peluang diperoleh keturunan bulat-kuning ($\\text{R\\_Y\\_}$) adalah...',
      ['3/16', '9/16', '1/16', '3/4'],
      'B',
      'Peluang R_ = 3/4 dan peluang Y_ = 3/4.',
      '**Diketahui:**\n- Persilangan = RrYy × RrYy\n- R dan Y dominan terhadap r dan y, gen-gen memisah bebas\n\n**Ditanya:** Peluang keturunan berfenotipe bulat-kuning ($\\text{R\\_Y\\_}$).\n\n**Langkah Penyelesaian:**\n1. Hitung peluang untuk masing-masing gen secara terpisah karena memisah bebas. Dari Rr × Rr, peluang munculnya fenotipe dominan R_ adalah:\n$$P(R\\_) = \\frac{3}{4}$$\n2. Dari Yy × Yy, peluang munculnya fenotipe dominan Y_ adalah:\n$$P(Y\\_) = \\frac{3}{4}$$\n3. Kalikan peluang kedua peristiwa yang saling bebas:\n$$P(\\text{R\\_Y\\_}) = P(R\\_) \\times P(Y\\_) = \\frac{3}{4} \\times \\frac{3}{4} = \\frac{9}{16}$$\n\n**Kesimpulan:** Peluang diperoleh keturunan bulat-kuning ($\\text{R\\_Y\\_}$) adalah $\\frac{9}{16}$.'
    ),
    sedang(
      'Seorang perempuan pembawa hemofilia (XᴴXʰ) menikah dengan laki-laki normal (XᴴY). Peluang mereka memiliki anak laki-laki penderita hemofilia dari seluruh anak adalah...',
      ['25 persen', '50 persen', '0 persen', '100 persen'],
      'A',
      'Gunakan kotak Punnett dan perhatikan genotipe anak laki-laki XʰY.',
      '**Diketahui:**\n- Ibu pembawa hemofilia: $X^H X^h$\n- Ayah normal: $X^H Y$\n\n**Ditanya:** Peluang memiliki anak laki-laki penderita hemofilia dari seluruh anak.\n\n**Langkah Penyelesaian:**\n1. Tentukan gamet masing-masing induk:\n- Gamet ibu: $X^H$ dan $X^h$\n- Gamet ayah: $X^H$ dan $Y$\n2. Gabungkan gamet dalam kotak Punnett:\n- $X^H X^H$: perempuan normal\n- $X^H X^h$: perempuan pembawa\n- $X^H Y$: laki-laki normal\n- $X^h Y$: laki-laki hemofilia\n3. Keempat kemungkinan memiliki peluang sama, yaitu $\\frac{1}{4}$. Anak laki-laki penderita hemofilia ($X^hY$) hanya satu dari empat kemungkinan:\n$$P(X^hY) = \\frac{1}{4} = 25\\%$$\n\n**Kesimpulan:** Peluang mereka memiliki anak laki-laki penderita hemofilia dari seluruh anak adalah 25 persen.'
    ),
    sedang(
      'Pada persilangan AaBb × AaBb dengan epistasis resesif (aa menutupi ekspresi gen B), rasio fenotipe F2 adalah...',
      ['9 : 3 : 3 : 1', '12 : 3 : 1', '9 : 7', '9 : 3 : 4'],
      'D',
      'Kelas aa__ (4 bagian dari 16) berfenotipe sama.',
      '**Konsep:** Epistasis resesif terjadi ketika gen resesif homozigot (aa) menutupi ekspresi gen lain (B/b), sehingga kelas genotipe yang mengandung aa berfenotipe sama.\n\n**Analisis:** Persilangan AaBb × AaBb menghasilkan 16 kombinasi dengan rasio genotipe dasar 9 (A–B–) : 3 (A–bb) : 3 (aaB–) : 1 (aabb). Karena aa bersifat epistasis resesif, gen B tidak dapat diekspresikan ketika individu bergenotipe aa. Akibatnya kelas aaB– (3 bagian) dan aabb (1 bagian) bergabung menjadi satu fenotipe yang sama, berjumlah 4 bagian. Rasio fenotipe menjadi 9 : 3 : 4, yaitu 9 (A–B–) : 3 (A–bb) : 4 (aa––). Rasio 9 : 3 : 3 : 1 adalah rasio dihibrid tanpa epistasis, 12 : 3 : 1 adalah epistasis dominan, dan 9 : 7 adalah epistasis komplementer.\n\n**Kesimpulan:** Rasio fenotipe F2 pada epistasis resesif adalah 9 : 3 : 4.'
    ),
    tantangan(
      'Tanaman berbunga ungu (dominan) disilangkan dengan tanaman berbunga putih (resesif) dan menghasilkan 50 persen ungu dan 50 persen putih. Genotipe tanaman ungu tersebut adalah...',
      ['homozigot dominan', 'heterozigot', 'homozigot resesif', 'tidak dapat ditentukan'],
      'B',
      'Keturunan putih hanya mungkin jika induk ungu membawa alel resesif.',
      '**Konsep:** Persilangan antara individu berfenotipe dominan dengan individu resesif digunakan untuk mengetahui genotipe individu dominan (uji silang). Individu resesif selalu bergenotipe homozigot resesif.\n\n**Analisis:** Tanaman putih bersifat resesif sehingga bergenotipe pp, dan tanaman ungu memiliki alel dominan P (PP atau Pp). Jika tanaman ungu homozigot dominan (PP), persilangan PP × pp hanya menghasilkan keturunan Pp yang semuanya berfenotipe ungu. Namun data menunjukkan 50% ungu dan 50% putih, yang hanya mungkin terjadi jika tanaman ungu menyumbangkan alel P dan alel p. Persilangan Pp × pp menghasilkan 50% Pp (ungu) dan 50% pp (putih). Jadi tanaman ungu tersebut pastilah heterozigot.\n\n**Kesimpulan:** Genotipe tanaman ungu tersebut adalah heterozigot.'
    ),
    tantangan(
      'Uji silang menghasilkan 400 keturunan, 340 bertipe parental dan 60 bertipe rekombinan. Nilai pindah silangnya adalah...',
      ['6 persen', '10 persen', '15 persen', '85 persen'],
      'C',
      'NPS dihitung dari keturunan rekombinan saja.',
      '**Diketahui:**\n- Jumlah keturunan uji silang = 400\n- Keturunan bertipe parental = 340\n- Keturunan bertipe rekombinan = 60\n\n**Ditanya:** Nilai pindah silang (NPS).\n\n**Langkah Penyelesaian:**\n1. Nilai pindah silang dihitung dari perbandingan keturunan rekombinan terhadap seluruh keturunan:\n$$\\text{NPS} = \\frac{\\text{jumlah keturunan rekombinan}}{\\text{jumlah seluruh keturunan}} \\times 100\\%$$\n2. Substitusikan angka yang diketahui:\n$$\\text{NPS} = \\frac{60}{400} \\times 100\\% = 0{,}15 \\times 100\\% = 15\\%$$\n3. Semakin kecil NPS, semakin besar jarak gen atau semakin erat pautan; nilai 15% menunjukkan 15 unit peta. Keturunan parental (340) tidak dimasukkan ke pembilang karena merupakan hasil kombinasi tetua yang tidak mengalami pindah silang.\n\n**Kesimpulan:** Nilai pindah silangnya adalah 15 persen.'
    ),
    tantangan(
      'Pada persilangan AaBbCc × AaBbCc, peluang keturunan berfenotipe $\\text{A\\_bbC\\_}$ adalah...',
      ['9/64', '27/64', '3/16', '1/64'],
      'A',
      'Kalikan peluang tiap gen: A_, bb, dan C_.',
      '**Diketahui:**\n- Persilangan = AaBbCc × AaBbCc\n- Gen A, B, dan C memisah bebas dengan dominansi penuh\n\n**Ditanya:** Peluang keturunan berfenotipe $\\text{A\\_bbC\\_}$.\n\n**Langkah Penyelesaian:**\n1. Hitung peluang tiap gen secara terpisah karena memisah bebas:\n- Dari Aa × Aa: $P(A\\_) = \\frac{3}{4}$\n- Dari Bb × Bb: $P(bb) = \\frac{1}{4}$\n- Dari Cc × Cc: $P(C\\_) = \\frac{3}{4}$\n2. Kalikan peluang ketiga gen yang saling bebas:\n$$P(A\\_bbC\\_) = P(A\\_) \\times P(bb) \\times P(C\\_)$$\n$$P(A\\_bbC\\_) = \\frac{3}{4} \\times \\frac{1}{4} \\times \\frac{3}{4} = \\frac{9}{64}$$\n\n**Kesimpulan:** Peluang keturunan berfenotipe $\\text{A\\_bbC\\_}$ adalah $\\frac{9}{64}$.'
    ),
    tantangan(
      'Persilangan AaBb × AaBb dengan epistasis dominan (adanya A menutupi ekspresi B) menghasilkan rasio 12 : 3 : 1. Jika terdapat 160 keturunan, jumlah keturunan pada kelas terbesar adalah...',
      ['90', '100', '120', '30'],
      'C',
      'Satu bagian = jumlah keturunan dibagi 16.',
      '**Diketahui:**\n- Persilangan AaBb × AaBb dengan epistasis dominan\n- Rasio fenotipe F2 = 12 : 3 : 1\n- Jumlah keturunan = 160\n\n**Ditanya:** Jumlah keturunan pada kelas terbesar.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan seluruh bagian perbandingan rasio:\n$$\\text{total bagian} = 12 + 3 + 1 = 16$$\n2. Hitung jumlah keturunan yang diwakili satu bagian:\n$$\\text{satu bagian} = \\frac{160}{16} = 10\\ \\text{individu}$$\n3. Kelas terbesar adalah kelas dengan 12 bagian, yaitu genotipe yang memiliki alel dominan A penutup ekspresi B:\n$$\\text{kelas terbesar} = 12 \\times 10 = 120\\ \\text{individu}$$\n\n**Kesimpulan:** Jumlah keturunan pada kelas terbesar adalah 120 individu.'
    ),
    tantangan(
      'Seorang anak sindrom Down memiliki 47 kromosom dengan trisomi 21. Penyebab yang paling tepat adalah...',
      ['delesi lengan kromosom 21', 'kesalahan mitosis pada sel somatik anak', 'mutasi gen tunggal yang bersifat resesif', 'kegagalan pemisahan kromosom 21 (nondisjunction) saat meiosis pembentukan gamet'],
      'D',
      'Jumlah kromosom 47 menunjukkan kelebihan satu kromosom.',
      '**Konsep:** Sindrom Down (trisomi 21) adalah kelainan kromosom berupa kelebihan satu kromosom 21 sehingga jumlah kromosom menjadi 47. Penyebab utamanya adalah nondisjunction (gagal berpisah) saat meiosis.\n\n**Analisis:** Nondisjunction terjadi ketika sepasang kromosom homolog atau kromatid saudara gagal memisah pada meiosis I atau meiosis II, sehingga menghasilkan gamet yang memiliki dua kromosom 21 (n + 1). Jika gamet tersebut dibuahi oleh gamet normal (n), terbentuk zigot dengan tiga kromosom 21 (2n + 1 = 47). Ini bukan delesi lengan kromosom, bukan mutasi gen tunggal, dan bukan kesalahan mitosis pada sel somatik anak karena kelainan sudah dibawa sejak pembentukan gamet.\n\n**Kesimpulan:** Penyebab sindrom Down dengan trisomi 21 adalah kegagalan pemisahan kromosom 21 (nondisjunction) saat meiosis pembentukan gamet.'
    )
  ]
});
