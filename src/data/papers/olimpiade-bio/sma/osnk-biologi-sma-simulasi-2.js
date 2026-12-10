/**
 * Paket Soal Terstruktur: Simulasi OSN-K Biologi SMA — Paket 2
 * Sumber: Kurasi asli Tim Akademik Duta e-dukasi (10 Pilihan Ganda @ 1 poin + 5 Isian Numerik @ 3 poin = 25 poin).
 */
const OK_PG = [{ code: 'A1', text: 'Jawaban pilihan ganda tepat sesuai pembahasan.' }];

export default {
  id: 'osnk-bio-sma-simulasi-2',
  slug: 'osnk-biologi-sma-simulasi-2',
  subject: 'olimpiade-bio',
  grade: 11,
  track: 'olimpiade-sma',
  accessTier: 'free',
  topic:
    'Simulasi OSN-K Biologi SMA: sel dan bioproses, genetika, fisiologi manusia, ekologi, evolusi, serta bioteknologi',
  relatedChapterIds: [
    'biologi11-bab1-sel-dan-bioproses-membran',
    'biologi11-bab3-sistem-gerak-sirkulasi-dan-pencernaan',
    'biologi11-bab4-sistem-respirasi-ekskresi-dan-koordinasi',
    'biologi12-bab1-pertumbuhan-perkembangan-dan-metabolisme',
    'biologi12-bab2-substansi-genetik-dan-pembelahan-sel',
    'biologi12-bab3-hukum-mendel-dan-hereditas-manusia',
    'biologi12-bab4-evolusi-dan-bioteknologi'
  ],
  lang: 'id',
  langDisplay: 'ID',
  competition: 'OSN-K',
  title: 'Simulasi OSN-K Biologi SMA \u2014 Paket 2',
  totalMarks: 25,
  instructions:
    'Paket simulasi ini terdiri atas 15 soal orisinal tingkat OSN-K Biologi SMA: 10 soal Pilihan Ganda pada Bagian A (masing-masing bernilai 1 poin) dan 5 soal Isian Numerik pada Bagian B (masing-masing bernilai 3 poin; total 25 poin). Untuk soal Bagian B, tuliskan hasil perhitungan akhir sesuai satuan dan ketelitian yang diminta pada soal.',
  source: {
    org: 'Tim Akademik Duta e-dukasi',
    file: 'original-curated-batch-11',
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
            'Sepotong jaringan daun *Rhoeo discolor* direndam dalam larutan sukrosa $0{,}40\\ \\text{M}$ yang bersifat hipertonik terhadap cairan sel. Setelah $15$ menit, keadaan yang paling mungkin teramati pada sel-sel epidermis daun tersebut adalah ....\n\nA. sel menjadi turgid karena air masuk ke dalam vakuola\nB. sel mengalami plasmolisis karena air keluar dari vakuola\nC. sel mengalami lisis karena membran plasma pecah\nD. sel mengalami krenasi karena air masuk ke sitoplasma\nE. volume sel tidak berubah karena dinding sel kaku',
          answer: 'B. sel mengalami plasmolisis karena air keluar dari vakuola',
          principle:
            'Osmosis bergerak dari larutan hipotonik ke hipertonik; pada sel tumbuhan dalam larutan hipertonik, air keluar dari vakuola sehingga protoplas menyusut dan terlepas dari dinding sel (plasmolisis).',
          solution:
            'Larutan sukrosa $0{,}40\\ \\text{M}$ bersifat **hipertonik** terhadap cairan sel, sehingga potensial air di luar sel lebih rendah daripada di dalam sel. Air bergerak secara osmosis keluar dari vakuola dan sitoplasma menuju larutan sukrosa.\n\nAkibat kehilangan air, volume vakuola menyusut dan membran plasma beserta protoplas terlepas dari dinding sel. Peristiwa ini disebut **plasmolisis**. Sel tumbuhan tidak mengalami lisis karena memiliki dinding sel yang kaku, sedangkan krenasi adalah pengerutan sel hewan tanpa dinding sel.',
          rubric: OK_PG
        },
        {
          label: '2',
          marks: 1,
          prompt:
            'Reaksi terang fotosintesis menghasilkan ATP dan NADPH yang kemudian digunakan pada reaksi gelap. Tempat berlangsungnya reaksi terang dan enzim utama yang bekerja di dalamnya adalah ....\n\nA. stroma kloroplas; enzim Rubisco\nB. membran tilakoid; kompleks fotosistem dan ATP sintase\nC. sitosol; enzim glikolisis\nD. matriks mitokondria; kompleks rantai transpor elektron\nE. ruang antarmembran nukleus; RNA polimerase',
          answer: 'B. membran tilakoid; kompleks fotosistem dan ATP sintase',
          principle:
            'Reaksi terang berlangsung pada membran tilakoid yang memuat fotosistem, rantai transpor elektron, dan ATP sintase; reaksi gelap berlangsung di stroma dengan enzim Rubisco.',
          solution:
            'Reaksi terang fotosintesis melibatkan penyerapan cahaya oleh **fotosistem II dan I** yang tertanam pada **membran tilakoid**, pemecahan air (fotolisis), transpor elektron, dan pembentukan gradien proton yang menggerakkan **ATP sintase** untuk menghasilkan ATP. NADPH dibentuk oleh reduksi $\\mathrm{NADP^+}$ pada sisi stroma.\n\nSebaliknya, reaksi gelap (siklus Calvin) berlangsung di **stroma** dan menggunakan enzim **Rubisco**. Jadi tempat reaksi terang beserta kompleks enzimatiknya adalah membran tilakoid.',
          rubric: OK_PG
        },
        {
          label: '3',
          marks: 1,
          prompt:
            'Suatu untai DNA cetakan memiliki urutan basa $3\'\\text{-TAC GGA TTC-}5\'$. Jika transkripsi berlangsung normal, asam amino pertama yang dikodekan oleh mRNA hasil transkripsi tersebut adalah ....\n\nA. metionin\nB. prolin\nC. lisin\nD. tirosin\nE. tidak ada asam amino karena kodon pertama merupakan kodon stop',
          answer: 'A. metionin',
          principle:
            'Transkripsi membentuk mRNA komplementer dan antiparalel terhadap untai DNA cetakan; kodon start AUG mengode metionin.',
          solution:
            'Untai DNA cetakan dibaca dari arah $3\'$ ke $5\'$, sehingga mRNA disintesis dari $5\'$ ke $3\'$ dengan basa komplementer:\n$$3\'\\text{-TAC GGA TTC-}5\' \\;\\longrightarrow\\; 5\'\\text{-AUG CCU AAG-}3\'.$$\n\nKodon pertama adalah **AUG**, yang pada kode genetik standar merupakan kodon start sekaligus mengode asam amino **metionin**. Kodon berikutnya, CCU, mengode prolin, dan AAG mengode lisin.',
          rubric: OK_PG
        },
        {
          label: '4',
          marks: 1,
          prompt:
            'Seorang laki-laki dan seorang perempuan sama-sama karier albino, yaitu bergenotipe $Aa$. Pasangan tersebut merencanakan dua anak. Peluang anak pertama menderita albino ($aa$) dan anak kedua normal ($A\\_$) adalah ....\n\nA. $\\frac{1}{16}$\nB. $\\frac{3}{16}$\nC. $\\frac{1}{4}$\nD. $\\frac{9}{16}$\nE. $\\frac{3}{4}$',
          answer: 'B. $\\frac{3}{16}$',
          principle:
            'Persilangan monohibrid $Aa \\times Aa$ menghasilkan keturunan dengan peluang $\\frac{1}{4}aa$ dan $\\frac{3}{4}A\\_$; peluang dua kejadian anak yang saling bebas dikalikan.',
          solution:
            'Dari persilangan $Aa \\times Aa$, peluang setiap anak bergenotipe $aa$ (albino) adalah $\\frac{1}{4}$, sedangkan peluang bergenotipe $A\\_$ (normal) adalah $\\frac{3}{4}$.\n\nGenotipe seorang anak tidak memengaruhi genotipe anak berikutnya, sehingga kedua kejadian saling bebas. Peluang anak pertama albino **dan** anak kedua normal adalah:\n$$P = P(aa) \\times P(A\\_) = \\frac{1}{4} \\times \\frac{3}{4} = \\frac{3}{16}.$$',
          rubric: OK_PG
        },
        {
          label: '5',
          marks: 1,
          prompt:
            'Pada proses pembentukan urin di nefron ginjal manusia, peristiwa yang berlangsung di tubulus kontortus proksimal adalah ....\n\nA. filtrasi darah oleh glomerulus menjadi filtrat glomerulus\nB. reabsorpsi aktif glukosa dan asam amino dari filtrat\nC. reabsorpsi air yang diatur oleh hormon ADH\nD. augmentasi zat sisa dan sekresi ion hidrogen di tubulus distal\nE. pengumpulan urin sekunder sebelum menuju pelvis ginjal',
          answer: 'B. reabsorpsi aktif glukosa dan asam amino dari filtrat',
          principle:
            'Setiap bagian nefron memiliki fungsi khas: filtrasi di glomerulus, reabsorpsi zat berguna di tubulus proksimal, dan pengaturan reabsorpsi air oleh ADH di duktus kolektivus.',
          solution:
            'Urutan pembentukan urin adalah filtrasi di **glomerulus**, reabsorpsi di **tubulus kontortus proksimal**, augmentasi di tubulus distal, dan pengaturan akhir konsentrasi urin di **duktus kolektivus** di bawah kendali ADH.\n\nDi tubulus kontortus proksimal terjadi reabsorpsi aktif sekitar $65\\%$ air dan hampir seluruh **glukosa serta asam amino** kembali ke darah melalui transpor aktif dan kotranspor natrium. Filtrasi berlangsung di glomerulus (pilihan A), sedangkan reabsorpsi air oleh ADH berlangsung di duktus kolektivus (pilihan C).',
          rubric: OK_PG
        },
        {
          label: '6',
          marks: 1,
          prompt:
            'Seorang atlet memiliki volume sekuncup $70\\ \\text{mL}$ dan frekuensi denyut jantung $75$ kali per menit saat beristirahat. Curah jantung (cardiac output) atlet tersebut adalah ....\n\nA. $3{,}75\\ \\text{L/menit}$\nB. $4{,}50\\ \\text{L/menit}$\nC. $5{,}25\\ \\text{L/menit}$\nD. $6{,}00\\ \\text{L/menit}$\nE. $7{,}50\\ \\text{L/menit}$',
          answer: 'C. $5{,}25\\ \\text{L/menit}$',
          principle:
            'Curah jantung adalah hasil kali volume sekuncup dengan frekuensi denyut jantung: $CO = SV \\times HR$.',
          solution:
            'Gunakan hubungan curah jantung:\n$$CO = SV \\times HR = (70\\ \\text{mL})(75\\ \\text{denyut/menit}) = 5250\\ \\text{mL/menit}.$$\n\nKonversikan ke liter per menit:\n$$CO = \\frac{5250}{1000} = 5{,}25\\ \\text{L/menit}.$$',
          rubric: OK_PG
        },
        {
          label: '7',
          marks: 1,
          prompt:
            'Dalam suatu ekosistem sawah, produsen menfiksasi energi sebesar $20\\,000\\ \\text{kJ}$ per satuan luas per tahun. Jika efisiensi transfer energi antar-tingkat trofik rata-rata $10\\%$, energi yang tersedia bagi konsumen tersier pada ekosistem tersebut adalah ....\n\nA. $2\\ \\text{kJ}$\nB. $20\\ \\text{kJ}$\nC. $200\\ \\text{kJ}$\nD. $2000\\ \\text{kJ}$\nE. $20\\,000\\ \\text{kJ}$',
          answer: 'B. $20\\ \\text{kJ}$',
          principle:
            'Hanya sekitar $10\\%$ energi pada suatu tingkat trofik yang berpindah ke tingkat berikutnya; konsumen tersier berada tiga kali perpindahan dari produsen.',
          solution:
            'Energi menurun dengan faktor $10\\%$ pada setiap perpindahan tingkat trofik:\n- Produsen: $20\\,000\\ \\text{kJ}$.\n- Konsumen primer: $10\\% \\times 20\\,000 = 2000\\ \\text{kJ}$.\n- Konsumen sekunder: $10\\% \\times 2000 = 200\\ \\text{kJ}$.\n- Konsumen tersier: $10\\% \\times 200 = 20\\ \\text{kJ}$.\n\nSecara ringkas:\n$$E_{\\text{tersier}} = 20\\,000 \\times (0{,}10)^3 = 20\\ \\text{kJ}.$$',
          rubric: OK_PG
        },
        {
          label: '8',
          marks: 1,
          prompt:
            'Suatu biakan bakteri dimulai dari $1000$ sel dan membelah setiap $30$ menit pada kondisi optimum. Setelah $3$ jam, jumlah sel bakteri tersebut adalah ....\n\nA. $6000$ sel\nB. $8000$ sel\nC. $32\\,000$ sel\nD. $64\\,000$ sel\nE. $128\\,000$ sel',
          answer: 'D. $64\\,000$ sel',
          principle:
            'Pembelahan biner menyebabkan pertumbuhan eksponensial $N_t = N_0 \\cdot 2^n$, dengan $n$ adalah jumlah generasi (selang waktu dibagi waktu generasi).',
          solution:
            'Jumlah generasi selama $3$ jam $= 180$ menit dengan waktu generasi $30$ menit:\n$$n = \\frac{180}{30} = 6\\ \\text{generasi}.$$\n\nJumlah sel setelah $6$ generasi:\n$$N = N_0 \\cdot 2^n = 1000 \\cdot 2^6 = 1000 \\cdot 64 = 64\\,000\\ \\text{sel}.$$',
          rubric: OK_PG
        },
        {
          label: '9',
          marks: 1,
          prompt:
            'Di suatu populasi manusia yang berada dalam kesetimbangan Hardy-Weinberg, $1$ dari $10\\,000$ orang menderita kelainan genetik resesif autosomal. Persentase individu pembawa (karier) alel kelainan tersebut dalam populasi adalah ....\n\nA. $0{,}01\\%$\nB. $0{,}99\\%$\nC. $1{,}98\\%$\nD. $3{,}96\\%$\nE. $9{,}90\\%$',
          answer: 'C. $1{,}98\\%$',
          principle:
            'Pada kesetimbangan Hardy-Weinberg, frekuensi genotipe resesif adalah $q^2$ dan frekuensi karier adalah $2pq$, dengan $p + q = 1$.',
          solution:
            'Frekuensi individu resesif ($aa$) adalah:\n$$q^2 = \\frac{1}{10\\,000} = 0{,}0001 \\implies q = \\sqrt{0{,}0001} = 0{,}01.$$\n\nFrekuensi alel dominan:\n$$p = 1 - q = 1 - 0{,}01 = 0{,}99.$$\n\nFrekuensi individu karier ($Aa$) adalah:\n$$2pq = 2(0{,}99)(0{,}01) = 0{,}0198 = 1{,}98\\%.$$',
          rubric: OK_PG
        },
        {
          label: '10',
          marks: 1,
          prompt:
            'Dalam teknik DNA rekombinan, enzim yang berperan memotong molekul DNA pada situs pengenalan spesifik agar fragmen gen dapat disisipkan ke dalam plasmid adalah ....\n\nA. DNA ligase\nB. DNA polimerase\nC. endonuklease restriksi\nD. reverse transcriptase\nE. helikase',
          answer: 'C. endonuklease restriksi',
          principle:
            'Kloning gen memerlukan pemotongan DNA pada situs spesifik oleh enzim restriksi dan penyambungan fragmen oleh DNA ligase.',
          solution:
            '**Endonuklease restriksi** (enzim restriksi) mengenali urutan nukleotida spesifik dan memotong DNA pada atau di dekat situs tersebut, menghasilkan ujung lengket atau ujung tumpul yang dapat disambung dengan plasmid yang dipotong oleh enzim yang sama.\n\nPeran enzim lain berbeda: DNA ligase menyambung ikatan fosfodiester, DNA polimerase menyintesis DNA baru, reverse transcriptase menyintesis cDNA dari RNA, dan helikase membuka pilinan DNA.',
          rubric: OK_PG
        }
      ]
    },
    {
      no: 2,
      title: 'Bagian B: Soal Isian Numerik',
      marks: 15,
      stem: 'Selesaikan kelima soal berikut dan tuliskan hasil numerik akhirnya sesuai satuan yang diminta (nomor 11\u201315, masing-masing bernilai 3 poin).',
      parts: [
        {
          label: '11',
          marks: 3,
          prompt:
            'Sebuah fragmen DNA untai ganda memiliki $600$ pasangan basa. Diketahui $30\\%$ dari seluruh basa pada fragmen tersebut adalah adenin. Tentukan jumlah total ikatan hidrogen yang menghubungkan kedua untai DNA tersebut.',
          answer: '$1440$',
          principle:
            'Aturan Chargaff: pada DNA untai ganda, $A = T$ dan $G = C$; pasangan A-T dihubungkan dua ikatan hidrogen, sedangkan pasangan G-C dihubungkan tiga ikatan hidrogen.',
          solution:
            'Langkah 1: jumlah total basa pada $600$ pasangan basa adalah $1200$ basa. Karena adenin $30\\%$:\n$$n_A = 0{,}30 \\times 1200 = 360 \\implies n_T = 360.$$\n\nLangkah 2: sisa basa adalah guanin dan sitosin dengan jumlah sama:\n$$n_G = n_C = \\frac{1200 - 360 - 360}{2} = \\frac{480}{2} = 240.$$\n\nLangkah 3: setiap pasangan A-T memiliki $2$ ikatan hidrogen dan setiap pasangan G-C memiliki $3$ ikatan hidrogen:\n$$H = 2(360) + 3(240) = 720 + 720 = 1440.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menghitung jumlah basa $A = T = 360$ dan $G = C = 240$ dari aturan Chargaff.'
            },
            {
              code: 'M1',
              text: 'Menentukan jumlah ikatan hidrogen pasangan A-T ($2$) dan G-C ($3$).'
            },
            {
              code: 'A1',
              text: 'Menghitung total ikatan hidrogen $1440$.'
            }
          ]
        },
        {
          label: '12',
          marks: 3,
          prompt:
            'Dua individu bergenotipe $AaBbCc$ disilangkan, dengan gen $A/a$, $B/b$, dan $C/c$ berada pada kromosom berbeda sehingga bersegregasi secara independen. Dari $640$ keturunan yang dihasilkan, berapa banyak individu yang diharapkan bergenotipe $aabbcc$?',
          answer: '$10$',
          principle:
            'Hukum asortasi bebas Mendel: peluang genotipe gabungan dari beberapa gen independen adalah hasil kali peluang genotipe masing-masing gen.',
          solution:
            'Untuk setiap gen, persilangan $Aa \\times Aa$ menghasilkan peluang genotipe resesif homozigot:\n$$P(aa) = \\frac{1}{4}.$$\n\nKarena ketiga gen bersegregasi independen, peluang genotipe $aabbcc$ adalah:\n$$P(aabbcc) = P(aa) \\times P(bb) \\times P(cc) = \\left(\\frac{1}{4}\\right)^3 = \\frac{1}{64}.$$\n\nJumlah individu yang diharapkan dari $640$ keturunan:\n$$N = \\frac{1}{64} \\times 640 = 10\\ \\text{individu}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menentukan peluang genotipe resesif homozigot untuk setiap gen $P(aa) = 1/4$.'
            },
            {
              code: 'M1',
              text: 'Menggabungkan peluang ketiga gen $P(aabbcc) = (1/4)^3 = 1/64$.'
            },
            {
              code: 'A1',
              text: 'Menghitung jumlah individu yang diharapkan $640/64 = 10$.'
            }
          ]
        },
        {
          label: '13',
          marks: 3,
          prompt:
            'Seorang pasien memiliki curah jantung $5{,}6\\ \\text{L/menit}$ dan frekuensi denyut jantung $70$ kali per menit. Tentukan volume sekuncup (stroke volume) pasien tersebut dalam mililiter.',
          answer: '$80$',
          principle:
            'Curah jantung adalah hasil kali volume sekuncup dan frekuensi denyut jantung, sehingga $SV = CO/HR$ dengan satuan volume yang konsisten.',
          solution:
            'Konversikan curah jantung ke mililiter per menit:\n$$CO = 5{,}6\\ \\text{L/menit} = 5600\\ \\text{mL/menit}.$$\n\nGunakan hubungan $CO = SV \\times HR$:\n$$SV = \\frac{CO}{HR} = \\frac{5600\\ \\text{mL/menit}}{70\\ \\text{denyut/menit}} = 80\\ \\text{mL/denyut}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Mengonversi curah jantung menjadi $5600\\ \\text{mL/menit}$.'
            },
            {
              code: 'M1',
              text: 'Menyusun hubungan $SV = CO/HR$.'
            },
            {
              code: 'A1',
              text: 'Menghitung volume sekuncup $80\\ \\text{mL}$.'
            }
          ]
        },
        {
          label: '14',
          marks: 3,
          prompt:
            'Untuk menduga ukuran populasi ikan di sebuah kolam, $80$ ekor ikan ditangkap, ditandai, lalu dilepaskan kembali. Setelah beberapa waktu, ditangkap $60$ ekor ikan secara acak dan ternyata $12$ ekor di antaranya bertanda. Dengan metode tangkap-tandai-tangkap kembali (mark-recapture), perkiraan ukuran populasi ikan di kolam tersebut adalah ... ekor.',
          answer: '$400$',
          principle:
            'Metode mark-recapture (Lincoln-Petersen) mengasumsikan proporsi individu bertanda dalam sampel kedua sama dengan proporsi individu bertanda dalam populasi: $\\frac{M}{N} = \\frac{m}{n}$.',
          solution:
            'Misalkan $N$ adalah ukuran populasi total, $M = 80$ ekor ditandai, $n = 60$ ekor ditangkap kembali, dan $m = 12$ ekor di antaranya bertanda. Proporsi individu bertanda pada sampel kedua adalah:\n$$\\frac{m}{n} = \\frac{12}{60} = 0{,}20.$$\n\nDengan asumsi sampel acak representatif, proporsi tersebut sama dengan proporsi di seluruh populasi:\n$$\\frac{M}{N} = 0{,}20 \\implies N = \\frac{80}{0{,}20} = 400\\ \\text{ekor}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menentukan proporsi ikan bertanda pada sampel kedua $m/n = 0{,}20$.'
            },
            {
              code: 'M1',
              text: 'Menyusun persamaan Lincoln-Petersen $M/N = m/n$.'
            },
            {
              code: 'A1',
              text: 'Menghitung perkiraan populasi $N = 400$ ekor.'
            }
          ]
        },
        {
          label: '15',
          marks: 3,
          prompt:
            'Sebuah reaksi PCR dimulai dari $5$ molekul DNA target untai ganda. Jika setiap siklus berjalan dengan efisiensi $100\\%$, jumlah molekul DNA target setelah $8$ siklus amplifikasi adalah ....',
          answer: '$1280$',
          principle:
            'Amplifikasi PCR bersifat eksponensial: setiap siklus menggandakan jumlah molekul target, sehingga $N_n = N_0 \\cdot 2^n$.',
          solution:
            'Jumlah molekul setelah $n$ siklus dengan efisiensi $100\\%$ memenuhi:\n$$N_n = N_0 \\cdot 2^n.$$\n\nSubstitusi $N_0 = 5$ molekul dan $n = 8$ siklus:\n$$N_8 = 5 \\cdot 2^8 = 5 \\cdot 256 = 1280\\ \\text{molekul}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menuliskan model amplifikasi eksponensial $N_n = N_0 \\cdot 2^n$.'
            },
            {
              code: 'M1',
              text: 'Menghitung faktor penggandaan $2^8 = 256$.'
            },
            {
              code: 'A1',
              text: 'Menghitung jumlah molekul akhir $1280$.'
            }
          ]
        }
      ]
    }
  ]
};
