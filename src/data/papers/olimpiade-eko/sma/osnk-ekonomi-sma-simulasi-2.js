/**
 * Paket Soal Terstruktur: Simulasi OSN-K Ekonomi SMA — Paket 2
 * Materi kurasi asli Tim Akademik Duta e-dukasi (10 Pilihan Ganda @ 1 poin + 5 Isian Numerik @ 3 poin = 25 poin).
 */
const OK_PG = [{ code: 'A1', text: 'Jawaban pilihan ganda tepat sesuai pembahasan.' }];

export default {
  id: 'osnk-eko-sma-simulasi-2',
  slug: 'osnk-ekonomi-sma-simulasi-2',
  subject: 'olimpiade-eko',
  grade: 11,
  track: 'olimpiade-sma',
  accessTier: 'free',
  topic:
    'Simulasi OSN-K Ekonomi SMA: permintaan dan penawaran, elastisitas, biaya peluang, kebijakan fiskal dan moneter, inflasi dan PDB, bunga majemuk, diversifikasi risiko, serta interpretasi data ekonomi',
  relatedChapterIds: [
    'sma10-bab5-spltv-sptldv',
    'sma10-bab7-statistika',
    'sma11-bab5-turunan',
    'sma12-bab2-investasi-pinjaman'
  ],
  lang: 'id',
  langDisplay: 'ID',
  competition: 'OSN-K',
  title: 'Simulasi OSN-K Ekonomi SMA \u2014 Paket 2',
  totalMarks: 25,
  instructions:
    'Paket simulasi ini terdiri atas 15 soal orisinal tingkat OSN-K Ekonomi SMA: 10 soal Pilihan Ganda pada Bagian A (masing-masing bernilai 1 poin) dan 5 soal Isian Numerik pada Bagian B (masing-masing bernilai 3 poin; total 25 poin). Gunakan model ekonomi sederhana tanpa pajak kecuali dinyatakan lain. Untuk soal Bagian B, tuliskan jawaban akhir berupa bilangan sesuai satuan yang diminta; bulatkan persentase hingga satu angka di belakang koma.',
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
            'Fungsi permintaan pasar sebuah barang adalah $Q_d = 120 - 2P$, sedangkan fungsi penawarannya $Q_s = 3P - 30$. Harga keseimbangan pasar barang tersebut adalah ....\n\nA. $20$\nB. $25$\nC. $30$\nD. $35$\nE. $40$',
          answer: 'C. $30$',
          principle:
            'Keseimbangan pasar tercapai ketika jumlah yang diminta sama dengan jumlah yang ditawarkan, $Q_d = Q_s$; harga keseimbangan diperoleh dengan menyelesaikan persamaan tersebut.',
          solution:
            'Samakan jumlah diminta dan jumlah ditawarkan:\n$$120 - 2P = 3P - 30.$$\n\nSederhanakan:\n$$150 = 5P \\implies P = 30.$$\n\nPada harga tersebut, $Q_d = 120 - 60 = 60$ dan $Q_s = 90 - 30 = 60$, sehingga pasar berada dalam keseimbangan. Jadi harga keseimbangannya adalah $P = 30$.',
          rubric: OK_PG
        },
        {
          label: '2',
          marks: 1,
          prompt:
            'Fungsi permintaan sebuah tiket konser dinyatakan oleh $P = 500 - 2Q$. Pada tingkat kuantitas $Q = 100$ tiket, elastisitas harga permintaan terhadap harga adalah ....\n\nA. $-0{,}50$\nB. $-0{,}75$\nC. $-1{,}00$\nD. $-1{,}50$\nE. $-2{,}00$',
          answer: 'D. $-1{,}50$',
          principle:
            'Elastisitas harga titik dihitung dengan $E_d = \\frac{dQ}{dP}\\cdot\\frac{P}{Q}$; dari fungsi invers $P = a - bQ$ diperoleh $\\frac{dQ}{dP} = -\\frac{1}{b}$.',
          solution:
            'Pada $Q = 100$, harga tiketnya:\n$$P = 500 - 2(100) = 300.$$\n\nUbah fungsi menjadi bentuk $Q$ sebagai fungsi $P$:\n$$Q = 250 - 0{,}5P \\implies \\frac{dQ}{dP} = -0{,}5.$$\n\nMaka elastisitas harga titiknya:\n$$E_d = \\frac{dQ}{dP}\\cdot\\frac{P}{Q} = (-0{,}5)\\times\\frac{300}{100} = -1{,}50.$$\n\nKarena $|E_d| > 1$, permintaan bersifat elastis.',
          rubric: OK_PG
        },
        {
          label: '3',
          marks: 1,
          prompt:
            'Seorang lulusan SMA mempertimbangkan untuk kuliah selama satu tahun. Biaya kuliah adalah Rp24 juta, biaya buku dan kebutuhan hidup Rp6 juta, sedangkan apabila ia bekerja ia dapat memperoleh gaji Rp6 juta per bulan. Biaya peluang (*opportunity cost*) kuliah selama satu tahun tersebut adalah ....\n\nA. Rp72 juta\nB. Rp96 juta\nC. Rp102 juta\nD. Rp108 juta\nE. Rp120 juta',
          answer: 'C. Rp102 juta',
          principle:
            'Biaya peluang mencakup biaya eksplisit (pengeluaran langsung) dan biaya implisit (pendapatan yang dikorbankan) dari suatu pilihan.',
          solution:
            'Biaya eksplisit kuliah selama satu tahun:\n$$24 + 6 = 30\\ \\text{juta rupiah}.$$\n\nBiaya implisit berupa gaji yang dikorbankan:\n$$6\\ \\text{juta/bulan} \\times 12\\ \\text{bulan} = 72\\ \\text{juta rupiah}.$$\n\nBiaya peluang total:\n$$30 + 72 = 102\\ \\text{juta rupiah}.$$',
          rubric: OK_PG
        },
        {
          label: '4',
          marks: 1,
          prompt:
            'Dalam sebuah perekonomian tertutup sederhana tanpa pajak, kecenderungan mengonsumsi marjinal (*marginal propensity to consume*) adalah $MPC = 0{,}75$. Pemerintah menambah pengeluaran sebesar Rp80 triliun. Tambahan pendapatan nasional keseimbangan yang dihasilkan adalah ....\n\nA. Rp80 triliun\nB. Rp240 triliun\nC. Rp300 triliun\nD. Rp320 triliun\nE. Rp400 triliun',
          answer: 'D. Rp320 triliun',
          principle:
            'Angka pengganda pengeluaran pemerintah pada perekonomian sederhana adalah $k_G = \\frac{1}{1 - MPC}$, sehingga $\\Delta Y = k_G\\,\\Delta G$.',
          solution:
            'Hitung angka pengganda:\n$$k_G = \\frac{1}{1 - 0{,}75} = \\frac{1}{0{,}25} = 4.$$\n\nTambahan pendapatan nasional:\n$$\\Delta Y = k_G\\,\\Delta G = 4 \\times 80 = 320\\ \\text{triliun rupiah}.$$',
          rubric: OK_PG
        },
        {
          label: '5',
          marks: 1,
          prompt:
            'Pada suatu tahun, PDB nominal sebuah negara tumbuh $8\\%$ dibandingkan tahun sebelumnya, sedangkan deflator PDB tumbuh $3\\%$. Laju pertumbuhan PDB riil negara tersebut adalah ....\n\nA. $3{,}00\\%$\nB. $4{,}00\\%$\nC. $4{,}85\\%$\nD. $5{,}00\\%$\nE. $8{,}00\\%$',
          answer: 'C. $4{,}85\\%$',
          principle:
            'PDB riil diperoleh dengan mendeflasikan PDB nominal menggunakan deflator, sehingga pertumbuhan riil memenuhi $1 + g_{\\text{riil}} = \\frac{1 + g_{\\text{nominal}}}{1 + g_{\\text{deflator}}}$.',
          solution:
            'Gunakan hubungan pertumbuhan:\n$$1 + g_{\\text{riil}} = \\frac{1 + 0{,}08}{1 + 0{,}03} = \\frac{1{,}08}{1{,}03} \\approx 1{,}0485.$$\n\nMaka:\n$$g_{\\text{riil}} \\approx 0{,}0485 = 4{,}85\\%.$$\n\nJadi pertumbuhan PDB riil sekitar $4{,}85\\%$, bukan sekadar selisih $8\\% - 3\\% = 5\\%$.',
          rubric: OK_PG
        },
        {
          label: '6',
          marks: 1,
          prompt:
            'Indeks Harga Konsumen (IHK) suatu negara tercatat $125$ pada tahun 2025 dan $132$ pada tahun 2026. Laju inflasi tahun 2026 berdasarkan IHK tersebut adalah ....\n\nA. $5{,}0\\%$\nB. $5{,}6\\%$\nC. $6{,}4\\%$\nD. $7{,}0\\%$\nE. $32{,}0\\%$',
          answer: 'B. $5{,}6\\%$',
          principle:
            'Laju inflasi dihitung dari perubahan IHK: $\\pi_t = \\frac{\\text{IHK}_t - \\text{IHK}_{t-1}}{\\text{IHK}_{t-1}} \\times 100\\%$.',
          solution:
            'Hitung perubahan IHK:\n$$\\Delta \\text{IHK} = 132 - 125 = 7.$$\n\nLaju inflasi:\n$$\\pi_{2026} = \\frac{7}{125} \\times 100\\% = 5{,}6\\%.$$',
          rubric: OK_PG
        },
        {
          label: '7',
          marks: 1,
          prompt:
            'Sebuah negara mengalami inflasi yang tinggi dan terus meningkat. Kebijakan moneter kontraktif yang paling tepat untuk menekan inflasi tersebut adalah ....\n\nA. menaikkan suku bunga acuan dan menjual surat berharga negara di pasar terbuka\nB. menurunkan suku bunga acuan dan membeli surat berharga negara di pasar terbuka\nC. menurunkan giro wajib minimum bank umum\nD. menaikkan belanja pemerintah untuk memperluas permintaan agregat\nE. memberikan subsidi bunga kredit konsumsi',
          answer: 'A. menaikkan suku bunga acuan dan menjual surat berharga negara di pasar terbuka',
          principle:
            'Kebijakan moneter kontraktif mengurangi jumlah uang beredar dan permintaan agregat melalui kenaikan suku bunga acuan serta penjualan surat berharga oleh bank sentral.',
          solution:
            'Untuk menekan inflasi akibat permintaan agregat yang terlalu kuat, bank sentral menerapkan kebijakan moneter **kontraktif**: menaikkan suku bunga acuan agar biaya pinjaman meningkat dan konsumsi/investasi melambat, serta menjual surat berharga negara di pasar terbuka untuk menyerap likuiditas dari perbankan.\n\nOpsi B, C, dan E justru bersifat ekspansif karena menambah likuiditas atau menurunkan biaya kredit. Opsi D adalah kebijakan fiskal ekspansif yang dapat memperburuk inflasi.',
          rubric: OK_PG
        },
        {
          label: '8',
          marks: 1,
          prompt:
            'Seorang investor menempatkan dana Rp10 juta pada deposito dengan bunga majemuk $8\\%$ per tahun yang dikreditkan setiap akhir tahun. Nilai investasi tersebut setelah tiga tahun adalah ....\n\nA. Rp11,60 juta\nB. Rp12,00 juta\nC. Rp12,40 juta\nD. Rp12,60 juta\nE. Rp13,60 juta',
          answer: 'D. Rp12,60 juta',
          principle:
            'Nilai akhir bunga majemuk adalah $FV = PV(1 + r)^n$, dengan $PV$ nilai awal, $r$ suku bunga per periode, dan $n$ jumlah periode.',
          solution:
            'Gunakan rumus bunga majemuk:\n$$FV = 10\\,(1 + 0{,}08)^3 = 10 \\times (1{,}08)^3.$$\n\nHitung $(1{,}08)^3$:\n$$(1{,}08)^3 = 1{,}259712.$$\n\nMaka:\n$$FV = 10 \\times 1{,}259712 = 12{,}59712\\ \\text{juta rupiah} \\approx \\text{Rp}12{,}60\\ \\text{juta}.$$',
          rubric: OK_PG
        },
        {
          label: '9',
          marks: 1,
          prompt:
            'Seorang investor menggabungkan beberapa aset yang korelasinya tidak sempurna ke dalam satu portofolio. Pernyataan yang paling tepat mengenai manfaat diversifikasi tersebut adalah ....\n\nA. menjamin tingkat pengembalian portofolio selalu lebih tinggi daripada aset tunggal\nB. menghilangkan seluruh risiko pasar karena aset saling menutupi\nC. meningkatkan risiko unik agar tingkat pengembalian ikut meningkat\nD. tidak berpengaruh terhadap risiko karena jumlah aset tidak mengubah varians portofolio\nE. mengurangi risiko unik melalui korelasi antaraset yang tidak sempurna, tetapi risiko pasar tetap ada',
          answer:
            'E. mengurangi risiko unik melalui korelasi antaraset yang tidak sempurna, tetapi risiko pasar tetap ada',
          principle:
            'Diversifikasi menurunkan risiko idiosinkratik (unik) karena fluktuasi masing-masing aset saling meredam, tetapi risiko sistematis (pasar) tidak dapat dihilangkan sepenuhnya.',
          solution:
            'Risiko portofolio terdiri atas risiko sistematis (pasar) dan risiko tidak sistematis (unik). Dengan menggabungkan aset yang korelasinya tidak sempurna, sebagian fluktuasi unik masing-masing aset saling meniadakan sehingga varians portofolio menurun tanpa harus menurunkan tingkat pengembalian yang diharapkan secara proporsional.\n\nNamun, diversifikasi tidak dapat menghilangkan risiko pasar karena seluruh aset tetap terpapar guncangan ekonomi makro. Diversifikasi juga tidak menjamin pengembalian lebih tinggi. Jadi pernyataan yang tepat adalah E.',
          rubric: OK_PG
        },
        {
          label: '10',
          marks: 1,
          prompt:
            'Perhatikan data lima negara berikut (inflasi tahunan, tingkat pengangguran, dan pertumbuhan PDB riil):\n- Negara $P$: inflasi $2\\%$, pengangguran $4\\%$, pertumbuhan $5\\%$\n- Negara $Q$: inflasi $8\\%$, pengangguran $9\\%$, pertumbuhan $1\\%$\n- Negara $R$: inflasi $3\\%$, pengangguran $5\\%$, pertumbuhan $2\\%$\n- Negara $S$: inflasi $1\\%$, pengangguran $12\\%$, pertumbuhan $6\\%$\n- Negara $T$: inflasi $6\\%$, pengangguran $4\\%$, pertumbuhan $4\\%$\n\nNegara yang mengalami stagflasi adalah ....\n\nA. $P$\nB. $Q$\nC. $R$\nD. $S$\nE. $T$',
          answer: 'B. $Q$',
          principle:
            'Stagflasi adalah kondisi ketika inflasi tinggi dan pengangguran tinggi terjadi bersamaan dengan pertumbuhan ekonomi yang lemah atau stagnan.',
          solution:
            'Periksa indikator setiap negara:\n- $P$: inflasi rendah ($2\\%$), pengangguran rendah ($4\\%$), pertumbuhan tinggi ($5\\%$) — kondisi ekonomi sehat.\n- $Q$: inflasi tinggi ($8\\%$), pengangguran tinggi ($9\\%$), pertumbuhan sangat rendah ($1\\%$) — memenuhi ciri **stagflasi**.\n- $R$: inflasi rendah, pengangguran sedang, pertumbuhan rendah — melambat, tetapi bukan stagflasi.\n- $S$: inflasi sangat rendah, pengangguran sangat tinggi, pertumbuhan tinggi — lebih mirip masalah struktural ketenagakerjaan.\n- $T$: inflasi sedang, pengangguran rendah, pertumbuhan moderat — bukan stagflasi.\n\nJadi negara yang mengalami stagflasi adalah $Q$.',
          rubric: OK_PG
        }
      ]
    },
    {
      no: 2,
      title: 'Bagian B: Soal Isian Numerik',
      marks: 15,
      stem: 'Selesaikan kelima soal berikut dan tuliskan jawaban akhir sesuai satuan yang diminta (nomor 11\u201315, masing-masing bernilai 3 poin).',
      parts: [
        {
          label: '11',
          marks: 3,
          prompt:
            'Fungsi permintaan suatu barang adalah $Q_d = 150 - P$ dan fungsi penawaran sebelum pajak adalah $Q_s = 2P - 30$. Pemerintah mengenakan pajak per unit sebesar Rp15 yang dibebankan kepada produsen. Tentukan kuantitas keseimbangan pasar setelah pajak.',
          answer: '$80$',
          principle:
            'Pajak per unit yang dibebankan pada produsen menggeser kurva penawaran: pada harga konsumen $P$, produsen hanya menerima $P - t$, sehingga $Q_s = 2(P - t) - 30$.',
          solution:
            'Setelah pajak $t = 15$, fungsi penawaran menjadi:\n$$Q_s = 2(P - 15) - 30 = 2P - 60.$$\n\nSamakan dengan fungsi permintaan:\n$$150 - P = 2P - 60.$$\n\nSederhanakan:\n$$210 = 3P \\implies P = 70.$$\n\nKuantitas keseimbangan:\n$$Q = 150 - 70 = 80.$$\n\nPemeriksaan dari sisi penawaran: $Q_s = 2(70) - 60 = 80$. Jadi kuantitas keseimbangan setelah pajak adalah $80$ unit.',
          rubric: [
            {
              code: 'B1',
              text: 'Menggeser fungsi penawaran menjadi $Q_s = 2(P - 15) - 30 = 2P - 60$.'
            },
            {
              code: 'M1',
              text: 'Menyamakan $Q_d = Q_s$ untuk memperoleh harga konsumen $P = 70$.'
            },
            {
              code: 'A1',
              text: 'Menghitung kuantitas keseimbangan $Q = 80$ unit.'
            }
          ]
        },
        {
          label: '12',
          marks: 3,
          prompt:
            'Data sebuah negara (dalam triliun rupiah) tercatat sebagai berikut: pada tahun 2025, PDB nominal $2.070$ dan PDB riil $1.800$; pada tahun 2026, PDB nominal $2.400$ dan PDB riil $2.000$. Tentukan laju inflasi tahun 2026 berdasarkan deflator PDB (dalam persen, satu angka di belakang koma).',
          answer: '$4.3$',
          principle:
            'Deflator PDB adalah $\\frac{\\text{PDB nominal}}{\\text{PDB riil}} \\times 100$, dan laju inflasi antartahun dihitung dari perubahan deflator: $\\pi = \\frac{D_{2026} - D_{2025}}{D_{2025}} \\times 100\\%$.',
          solution:
            'Hitung deflator PDB setiap tahun:\n$$D_{2025} = \\frac{2.070}{1.800} \\times 100 = 115{,}0,$$\n$$D_{2026} = \\frac{2.400}{2.000} \\times 100 = 120{,}0.$$\n\nLaju inflasi tahun 2026:\n$$\\pi_{2026} = \\frac{120{,}0 - 115{,}0}{115{,}0} \\times 100\\% = \\frac{5{,}0}{115{,}0} \\times 100\\% \\approx 4{,}35\\%.$$\n\nDengan satu angka di belakang koma, laju inflasinya $4{,}3\\%$.',
          rubric: [
            {
              code: 'B1',
              text: 'Menghitung deflator PDB 2025 $= 115{,}0$ dan 2026 $= 120{,}0$.'
            },
            {
              code: 'M1',
              text: 'Menyusun laju inflasi dari perubahan deflator, $\\frac{120 - 115}{115} \\times 100\\%$.'
            },
            {
              code: 'A1',
              text: 'Memperoleh laju inflasi $\\approx 4{,}3\\%$.'
            }
          ]
        },
        {
          label: '13',
          marks: 3,
          prompt:
            'Seorang nasabah menyimpan Rp5.000.000 pada rekening dengan bunga majemuk $10\\%$ per tahun yang dikreditkan setiap akhir tahun. Tentukan total bunga yang diperoleh setelah tiga tahun (dalam rupiah).',
          answer: '$1.655.000$',
          principle:
            'Bunga majemuk menghasilkan $FV = PV(1 + r)^n$, sedangkan total bunga adalah selisih nilai akhir dan nilai awal, $FV - PV$.',
          solution:
            'Hitung nilai akhir setelah tiga tahun:\n$$FV = 5.000.000 \\times (1 + 0{,}10)^3 = 5.000.000 \\times 1{,}331.$$\n\nMaka:\n$$FV = 6.655.000\\ \\text{rupiah}.$$\n\nTotal bunga yang diperoleh:\n$$6.655.000 - 5.000.000 = 1.655.000\\ \\text{rupiah}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menggunakan rumus bunga majemuk $FV = PV(1 + r)^n$ dengan $n = 3$.'
            },
            {
              code: 'M1',
              text: 'Menghitung nilai akhir $FV = 5.000.000 \\times 1{,}331 = 6.655.000$.'
            },
            {
              code: 'A1',
              text: 'Menghitung total bunga $6.655.000 - 5.000.000 = 1.655.000$ rupiah.'
            }
          ]
        },
        {
          label: '14',
          marks: 3,
          prompt:
            'Sebuah bank menawarkan suku bunga nominal $9\\%$ per tahun, sedangkan laju inflasi pada periode yang sama adalah $4\\%$. Dengan menggunakan persamaan Fisher yang tepat, tentukan suku bunga riil yang diterima deposan (dalam persen, satu angka di belakang koma).',
          answer: '$4.8$',
          principle:
            'Persamaan Fisher lengkap: $(1 + i) = (1 + r)(1 + \\pi)$, sehingga $r = \\frac{1 + i}{1 + \\pi} - 1$; pendekatan $r \\approx i - \\pi$ hanya berlaku untuk inflasi kecil.',
          solution:
            'Gunakan persamaan Fisher lengkap:\n$$1 + r = \\frac{1 + i}{1 + \\pi} = \\frac{1{,}09}{1{,}04}.$$\n\nHitung:\n$$1 + r \\approx 1{,}04808 \\implies r \\approx 0{,}04808.$$\n\nDalam persen:\n$$r \\approx 4{,}81\\% \\approx 4{,}8\\%.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menuliskan persamaan Fisher $(1 + i) = (1 + r)(1 + \\pi)$.'
            },
            {
              code: 'M1',
              text: 'Menghitung $1 + r = 1{,}09/1{,}04 \\approx 1{,}04808$.'
            },
            {
              code: 'A1',
              text: 'Memperoleh suku bunga riil $\\approx 4{,}8\\%$.'
            }
          ]
        },
        {
          label: '15',
          marks: 3,
          prompt:
            'Angkatan kerja suatu negara berjumlah $130$ juta orang, sedangkan penduduk yang bekerja berjumlah $120$ juta orang. Tentukan tingkat pengangguran terbuka negara tersebut (dalam persen, satu angka di belakang koma).',
          answer: '$7.7$',
          principle:
            'Tingkat pengangguran terbuka adalah perbandingan jumlah penganggur terhadap angkatan kerja, bukan terhadap seluruh penduduk: $u = \\frac{\\text{angkatan kerja} - \\text{bekerja}}{\\text{angkatan kerja}} \\times 100\\%$.',
          solution:
            'Jumlah penganggur:\n$$130 - 120 = 10\\ \\text{juta orang}.$$\n\nTingkat pengangguran terbuka:\n$$u = \\frac{10}{130} \\times 100\\% \\approx 7{,}692\\%.$$\n\nDengan satu angka di belakang koma:\n$$u \\approx 7{,}7\\%.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menghitung jumlah penganggur $= 130 - 120 = 10$ juta orang.'
            },
            {
              code: 'M1',
              text: 'Menggunakan angkatan kerja sebagai penyebut, $u = 10/130 \\times 100\\%$.'
            },
            {
              code: 'A1',
              text: 'Memperoleh tingkat pengangguran $\\approx 7{,}7\\%$.'
            }
          ]
        }
      ]
    }
  ]
};
