/**
 * Paket Soal Terstruktur: Simulasi OSN-K Kimia SMA — Paket 2
 * Sumber: Kurasi asli Tim Akademik Duta e-dukasi (10 Pilihan Ganda @ 1 poin + 5 Isian Numerik @ 3 poin = 25 poin).
 */
const OK_PG = [{ code: 'A1', text: 'Jawaban pilihan ganda tepat sesuai pembahasan.' }];

export default {
  id: 'osnk-kim-sma-simulasi-2',
  slug: 'osnk-kimia-sma-simulasi-2',
  subject: 'olimpiade-kim',
  grade: 11,
  track: 'olimpiade-sma',
  accessTier: 'free',
  topic:
    'Simulasi OSN-K Kimia SMA: stoikiometri, struktur atom dan ikatan, termokimia, kesetimbangan, asam-basa, redoks dan elektrokimia, serta kimia organik dasar',
  relatedChapterIds: [
    'kimia10-bab2-sistem-periodik-unsur',
    'kimia10-bab3-ikatan-kimia-dan-bentuk-molekul',
    'kimia10-bab4-hukum-dasar-dan-stoikiometri',
    'kimia11-bab2-termokimia',
    'kimia11-bab4-kesetimbangan-kimia',
    'kimia11-bab5-asam-basa-buffer-dan-hidrolisis',
    'kimia12-bab2-redoks-dan-elektrokimia',
    'kimia12-bab4-senyawa-karbon-dan-makromolekul'
  ],
  lang: 'id',
  langDisplay: 'ID',
  competition: 'OSN-K',
  title: 'Simulasi OSN-K Kimia SMA \u2014 Paket 2',
  totalMarks: 25,
  instructions:
    'Paket simulasi ini terdiri atas 15 soal orisinal tingkat OSN-K Kimia SMA: 10 soal Pilihan Ganda pada Bagian A (masing-masing bernilai 1 poin) dan 5 soal Isian Numerik pada Bagian B (masing-masing bernilai 3 poin; total 25 poin). Gunakan $A_r$ H $= 1$, C $= 12$, N $= 14$, O $= 16$, Al $= 27$, Cl $= 35{,}5$, Fe $= 56$, Cu $= 63{,}5$, dan $F = 96\\,500\\ \\text{C/mol}$ bila diperlukan. Untuk soal Bagian B, tuliskan nilai numerik akhir dengan ketelitian yang diminta pada soal.',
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
            'Sebanyak $5{,}6\\ \\text{g}$ besi ($A_r = 56$) direaksikan dengan asam klorida berlebih menurut persamaan:\n$$\\mathrm{Fe}(s) + 2\\mathrm{HCl}(aq) \\rightarrow \\mathrm{FeCl_2}(aq) + \\mathrm{H_2}(g)$$\nVolume gas hidrogen yang dihasilkan pada keadaan STP ($V_m = 22{,}4\\ \\text{L/mol}$) adalah ....\n\nA. $1{,}12\\ \\text{L}$\nB. $2{,}24\\ \\text{L}$\nC. $3{,}36\\ \\text{L}$\nD. $4{,}48\\ \\text{L}$\nE. $5{,}60\\ \\text{L}$',
          answer: 'B. $2{,}24\\ \\text{L}$',
          principle:
            'Stoikiometri reaksi didasarkan pada perbandingan koefisien; volume gas pada STP dihitung dari mol gas dikalikan $22{,}4\\ \\text{L/mol}$.',
          solution:
            'Langkah 1: hitung mol besi yang bereaksi:\n$$n_{\\mathrm{Fe}} = \\frac{5{,}6\\ \\text{g}}{56\\ \\text{g/mol}} = 0{,}10\\ \\text{mol}.$$\n\nLangkah 2: dari koefisien reaksi, $1\\ \\text{mol Fe}$ menghasilkan $1\\ \\text{mol}\\ \\mathrm{H_2}$, sehingga:\n$$n_{\\mathrm{H_2}} = n_{\\mathrm{Fe}} = 0{,}10\\ \\text{mol}.$$\n\nLangkah 3: volume gas pada STP:\n$$V_{\\mathrm{H_2}} = n_{\\mathrm{H_2}} \\times 22{,}4\\ \\text{L/mol} = (0{,}10)(22{,}4) = 2{,}24\\ \\text{L}.$$',
          rubric: OK_PG
        },
        {
          label: '2',
          marks: 1,
          prompt:
            'Suatu senyawa organik hanya tersusun atas karbon, hidrogen, dan oksigen. Analisis menunjukkan komposisi massa $40{,}0\\%$ C, $6{,}7\\%$ H, dan $53{,}3\\%$ O ($A_r$ C $= 12$, H $= 1$, O $= 16$). Rumus empiris senyawa tersebut adalah ....\n\nA. $\\mathrm{CH_2O}$\nB. $\\mathrm{C_2H_4O_2}$\nC. $\\mathrm{CH_4O}$\nD. $\\mathrm{C_2H_6O}$\nE. $\\mathrm{C_3H_6O_3}$',
          answer: 'A. $\\mathrm{CH_2O}$',
          principle:
            'Rumus empiris diperoleh dengan membandingkan mol setiap unsur (massa dibagi $A_r$) lalu membaginya dengan nilai terkecil.',
          solution:
            'Andaikan massa sampel $100\\ \\text{g}$, maka mol setiap unsur adalah:\n$$n_{\\mathrm{C}} = \\frac{40{,}0}{12} = 3{,}33\\ \\text{mol}, \\qquad n_{\\mathrm{H}} = \\frac{6{,}7}{1} = 6{,}7\\ \\text{mol}, \\qquad n_{\\mathrm{O}} = \\frac{53{,}3}{16} = 3{,}33\\ \\text{mol}.$$\n\nBagi dengan nilai terkecil ($3{,}33$):\n$$n_{\\mathrm{C}} : n_{\\mathrm{H}} : n_{\\mathrm{O}} = 1 : 2 : 1.$$\n\nJadi rumus empirisnya adalah $\\mathrm{CH_2O}$. Pilihan $\\mathrm{C_2H_4O_2}$ dan $\\mathrm{C_3H_6O_3}$ merupakan kelipatan rumus empiris tersebut, bukan rumus empirisnya.',
          rubric: OK_PG
        },
        {
          label: '3',
          marks: 1,
          prompt:
            'Atom nitrogen pada molekul amonia ($\\mathrm{NH_3}$) membentuk tiga ikatan kovalen dengan atom hidrogen dan masih memiliki satu pasangan elektron bebas. Tipe hibridisasi atom nitrogen serta bentuk geometri molekul $\\mathrm{NH_3}$ adalah ....\n\nA. $sp^2$; trigonal planar\nB. $sp^3$; piramida trigonal\nC. $sp^3$; tetrahedral\nD. $sp^2$; bentuk bengkok (V)\nE. $sp$; linear',
          answer: 'B. $sp^3$; piramida trigonal',
          principle:
            'Teori VSEPR menentukan geometri dari jumlah domain elektron (pasangan ikatan + pasangan bebas); empat domain elektron pada atom pusat menghasilkan hibridisasi $sp^3$.',
          solution:
            'Atom nitrogen memiliki konfigurasi valensi $2s^2 2p^3$ dengan lima elektron valensi. Pada $\\mathrm{NH_3}$, nitrogen membentuk tiga pasangan elektron ikatan dengan tiga atom H dan menyisakan satu pasangan elektron bebas, sehingga jumlah domain elektronnya:\n$$3\\ \\text{pasangan ikatan} + 1\\ \\text{pasangan bebas} = 4 \\implies \\text{hibridisasi } sp^3.$$\n\nEmpat domain elektron tersusun tetrahedral, tetapi satu domain berupa pasangan bebas yang tidak terlihat. Akibatnya, atom-atom dalam molekul hanya menempati tiga dari empat posisi, membentuk **piramida trigonal** dengan sudut ikatan $\\mathrm{H{-}N{-}H}$ sekitar $107^\\circ$.',
          rubric: OK_PG
        },
        {
          label: '4',
          marks: 1,
          prompt:
            'Diketahui entalpi pembentukan standar $\\Delta H_f^\\circ$: $\\mathrm{C_3H_8}(g) = -103{,}8\\ \\text{kJ/mol}$, $\\mathrm{CO_2}(g) = -393{,}5\\ \\text{kJ/mol}$, dan $\\mathrm{H_2O}(l) = -285{,}8\\ \\text{kJ/mol}$. Entalpi pembakaran standar propana menurut reaksi:\n$$\\mathrm{C_3H_8}(g) + 5\\mathrm{O_2}(g) \\rightarrow 3\\mathrm{CO_2}(g) + 4\\mathrm{H_2O}(l)$$\nadalah ....\n\nA. $-2044\\ \\text{kJ/mol}$\nB. $-2220\\ \\text{kJ/mol}$\nC. $-2324\\ \\text{kJ/mol}$\nD. $-2440\\ \\text{kJ/mol}$\nE. $-2560\\ \\text{kJ/mol}$',
          answer: 'B. $-2220\\ \\text{kJ/mol}$',
          principle:
            'Hukum Hess: $\\Delta H_{\\text{reaksi}} = \\sum \\Delta H_f^\\circ(\\text{produk}) - \\sum \\Delta H_f^\\circ(\\text{reaktan})$, dengan $\\Delta H_f^\\circ$ unsur bebas bernilai nol.',
          solution:
            'Terapkan hukum Hess pada reaksi pembakaran propana:\n$$\\Delta H_{\\text{reaksi}} = \\left[3\\Delta H_f^\\circ(\\mathrm{CO_2}) + 4\\Delta H_f^\\circ(\\mathrm{H_2O})\\right] - \\left[\\Delta H_f^\\circ(\\mathrm{C_3H_8}) + 5\\Delta H_f^\\circ(\\mathrm{O_2})\\right].$$\n\nKarena $\\Delta H_f^\\circ(\\mathrm{O_2}) = 0$:\n$$\\Delta H_{\\text{reaksi}} = \\left[3(-393{,}5) + 4(-285{,}8)\\right] - (-103{,}8)$$\n$$= \\left[-1180{,}5 - 1143{,}2\\right] + 103{,}8 = -2323{,}7 + 103{,}8 = -2219{,}9\\ \\text{kJ/mol}.$$\n\nDengan pembulatan yang sesuai data, entalpi pembakaran standar propana adalah $-2220\\ \\text{kJ/mol}$.',
          rubric: OK_PG
        },
        {
          label: '5',
          marks: 1,
          prompt:
            'Reaksi pembentukan sulfur trioksida dalam proses kontak bersifat eksoterm:\n$$2\\mathrm{SO_2}(g) + \\mathrm{O_2}(g) \\rightleftharpoons 2\\mathrm{SO_3}(g) \\qquad \\Delta H < 0$$\nTindakan yang dapat meningkatkan jumlah $\\mathrm{SO_3}$ pada keadaan setimbang adalah ....\n\nA. menaikkan suhu sistem\nB. memperbesar volume wadah reaksi\nC. menambahkan katalis $\\mathrm{V_2O_5}$\nD. menambahkan gas $\\mathrm{O_2}$ ke dalam sistem\nE. menambahkan gas $\\mathrm{SO_3}$ ke dalam sistem',
          answer: 'D. menambahkan gas $\\mathrm{O_2}$ ke dalam sistem',
          principle:
            'Menurut asas Le Chatelier, penambahan salah satu reaktan menggeser kesetimbangan ke arah produk; katalis hanya mempercepat tercapainya kesetimbangan tanpa mengubah posisinya.',
          solution:
            'Evaluasi setiap tindakan:\n- A. Menaikkan suhu pada reaksi eksoterm menggeser kesetimbangan ke arah reaktan (endoterm), sehingga $\\mathrm{SO_3}$ berkurang.\n- B. Memperbesar volume menurunkan tekanan; kesetimbangan bergeser ke arah jumlah mol gas yang lebih banyak, yaitu sisi reaktan ($3$ mol gas berbanding $2$ mol gas), sehingga $\\mathrm{SO_3}$ berkurang.\n- C. Katalis $\\mathrm{V_2O_5}$ mempercepat laju reaksi maju dan balik secara sama, tetapi tidak menggeser posisi kesetimbangan.\n- D. Menambahkan $\\mathrm{O_2}$ (reaktan) menggeser kesetimbangan ke kanan, sehingga jumlah $\\mathrm{SO_3}$ bertambah.\n- E. Menambahkan $\\mathrm{SO_3}$ (produk) justru menggeser kesetimbangan ke kiri.\n\nJadi tindakan yang tepat adalah **D. menambahkan gas $\\mathrm{O_2}$**.',
          rubric: OK_PG
        },
        {
          label: '6',
          marks: 1,
          prompt:
            'Larutan asam lemah monoprotik HA memiliki konsentrasi $0{,}010\\ \\text{M}$ dan tetapan ionisasi $K_a = 1{,}0 \\times 10^{-5}$. pH larutan tersebut adalah ....\n\nA. $2{,}0$\nB. $3{,}0$\nC. $3{,}5$\nD. $4{,}0$\nE. $5{,}0$',
          answer: 'C. $3{,}5$',
          principle:
            'Untuk asam lemah dengan ionisasi kecil, $[\\mathrm{H^+}] \\approx \\sqrt{K_a C}$; pH dihitung sebagai $-\\log[\\mathrm{H^+}]$.',
          solution:
            'Karena $K_a$ kecil, derajat ionisasi dapat diabaikan terhadap konsentrasi awal, sehingga:\n$$[\\mathrm{H^+}] \\approx \\sqrt{K_a C} = \\sqrt{(1{,}0 \\times 10^{-5})(0{,}010)} = \\sqrt{1{,}0 \\times 10^{-7}} = 3{,}16 \\times 10^{-4}\\ \\text{M}.$$\n\npH larutan:\n$$\\mathrm{pH} = -\\log(3{,}16 \\times 10^{-4}) = 4 - \\log 3{,}16 \\approx 4 - 0{,}50 = 3{,}5.$$\n\nPemeriksaan asumsi: $3{,}16 \\times 10^{-4} \\ll 0{,}010$, sehingga pendekatan $[\\mathrm{HA}] \\approx C$ sahih.',
          rubric: OK_PG
        },
        {
          label: '7',
          marks: 1,
          prompt:
            'Sebanyak $25\\ \\text{mL}$ larutan $\\mathrm{Fe^{2+}}$ $0{,}10\\ \\text{M}$ dititrasi dengan larutan $\\mathrm{KMnO_4}$ $0{,}020\\ \\text{M}$ dalam suasana asam menurut reaksi:\n$$\\mathrm{MnO_4^-}(aq) + 5\\mathrm{Fe^{2+}}(aq) + 8\\mathrm{H^+}(aq) \\rightarrow \\mathrm{Mn^{2+}}(aq) + 5\\mathrm{Fe^{3+}}(aq) + 4\\mathrm{H_2O}(l)$$\nVolume $\\mathrm{KMnO_4}$ yang diperlukan untuk mencapai titik ekuivalen adalah ....\n\nA. $5\\ \\text{mL}$\nB. $10\\ \\text{mL}$\nC. $25\\ \\text{mL}$\nD. $50\\ \\text{mL}$\nE. $125\\ \\text{mL}$',
          answer: 'C. $25\\ \\text{mL}$',
          principle:
            'Titrasi redoks diselesaikan dengan perbandingan mol ekuivalen; dari persamaan setara, $1\\ \\text{mol}\\ \\mathrm{MnO_4^-}$ tepat mengoksidasi $5\\ \\text{mol}\\ \\mathrm{Fe^{2+}}$.',
          solution:
            'Mol ion besi(II) dalam sampel:\n$$n_{\\mathrm{Fe^{2+}}} = (0{,}025\\ \\text{L})(0{,}10\\ \\text{M}) = 2{,}5 \\times 10^{-3}\\ \\text{mol}.$$\n\nDari koefisien reaksi, $n_{\\mathrm{MnO_4^-}} = \\frac{1}{5}n_{\\mathrm{Fe^{2+}}}$:\n$$n_{\\mathrm{MnO_4^-}} = \\frac{2{,}5 \\times 10^{-3}}{5} = 5{,}0 \\times 10^{-4}\\ \\text{mol}.$$\n\nVolume larutan $\\mathrm{KMnO_4}$ $0{,}020\\ \\text{M}$ yang diperlukan:\n$$V = \\frac{n}{M} = \\frac{5{,}0 \\times 10^{-4}}{0{,}020} = 2{,}5 \\times 10^{-2}\\ \\text{L} = 25\\ \\text{mL}.$$',
          rubric: OK_PG
        },
        {
          label: '8',
          marks: 1,
          prompt:
            'Diketahui potensial reduksi standar $E^\\circ(\\mathrm{Ag^+}/\\mathrm{Ag}) = +0{,}80\\ \\text{V}$ dan $E^\\circ(\\mathrm{Zn^{2+}}/\\mathrm{Zn}) = -0{,}76\\ \\text{V}$. Potensial sel standar untuk reaksi:\n$$\\mathrm{Zn}(s) + 2\\mathrm{Ag^+}(aq) \\rightarrow \\mathrm{Zn^{2+}}(aq) + 2\\mathrm{Ag}(s)$$\nadalah ....\n\nA. $+0{,}04\\ \\text{V}$\nB. $+0{,}76\\ \\text{V}$\nC. $+1{,}56\\ \\text{V}$\nD. $+2{,}36\\ \\text{V}$\nE. $-1{,}56\\ \\text{V}$',
          answer: 'C. $+1{,}56\\ \\text{V}$',
          principle:
            'Potensial sel standar adalah selisih potensial reduksi katoda dan anoda: $E^\\circ_{\\text{sel}} = E^\\circ_{\\text{katoda}} - E^\\circ_{\\text{anoda}}$.',
          solution:
            'Pada reaksi tersebut, perak mengalami reduksi (katoda) dan zink mengalami oksidasi (anoda):\n$$E^\\circ_{\\text{katoda}} = E^\\circ(\\mathrm{Ag^+}/\\mathrm{Ag}) = +0{,}80\\ \\text{V}, \\qquad E^\\circ_{\\text{anoda}} = E^\\circ(\\mathrm{Zn^{2+}}/\\mathrm{Zn}) = -0{,}76\\ \\text{V}.$$\n\nMaka:\n$$E^\\circ_{\\text{sel}} = +0{,}80 - (-0{,}76) = +1{,}56\\ \\text{V}.$$\n\nNilai positif menunjukkan bahwa reaksi berlangsung spontan pada kondisi standar.',
          rubric: OK_PG
        },
        {
          label: '9',
          marks: 1,
          prompt:
            'Nama IUPAC yang tepat untuk senyawa dengan rumus struktur $\\mathrm{CH_3CH(CH_3)CH_2CH_2OH}$ adalah ....\n\nA. 2-metilbutan-1-ol\nB. 3-metilbutan-1-ol\nC. 2-metilbutan-2-ol\nD. 3-metilbutanal\nE. pentan-1-ol',
          answer: 'B. 3-metilbutan-1-ol',
          principle:
            'Penamaan IUPAC alkohol: rantai induk adalah rantai terpanjang yang memuat gugus $-\\mathrm{OH}$, penomoran dimulai dari ujung terdekat gugus $-\\mathrm{OH}$, dan gugus alkil diberi nomor sesuai posisinya.',
          solution:
            'Rantai terpanjang yang memuat atom karbon pemilik gugus $-\\mathrm{OH}$ memiliki empat atom karbon, sehingga induknya **butan-1-ol**. Gugus $-\\mathrm{OH}$ terikat pada ujung rantai, sehingga penomoran dimulai dari karbon tersebut:\n$$\\mathrm{C^1H_2(OH){-}C^2H_2{-}C^3H(CH_3){-}C^4H_3}.$$\n\nGugus metil berada pada karbon nomor $3$, bukan nomor $2$, karena penomoran dari ujung yang terdekat dengan $-\\mathrm{OH}$ menghasilkan lokasi substituen $3$. Jadi namanya adalah **3-metilbutan-1-ol**.',
          rubric: OK_PG
        },
        {
          label: '10',
          marks: 1,
          prompt:
            'Besi memiliki nomor atom $26$. Konfigurasi elektron ion $\\mathrm{Fe^{3+}}$ yang paling tepat adalah ....\n\nA. $\\mathrm{[Ar]\\,3d^6}$\nB. $\\mathrm{[Ar]\\,3d^5}$\nC. $\\mathrm{[Ar]\\,3d^4\\,4s^1}$\nD. $\\mathrm{[Ar]\\,3d^3\\,4s^2}$\nE. $\\mathrm{[Ar]\\,3d^5\\,4s^1}$',
          answer: 'B. $\\mathrm{[Ar]\\,3d^5}$',
          principle:
            'Elektron pada subkulit $4s$ memiliki energi lebih tinggi daripada $3d$ setelah atom terisi, sehingga ion logam transisi terbentuk dengan melepaskan elektron $4s$ terlebih dahulu.',
          solution:
            'Konfigurasi elektron atom netral Fe ($Z = 26$) adalah:\n$$\\mathrm{Fe: [Ar]\\,3d^6\\,4s^2}.$$\n\nPembentukan ion positif terjadi dengan melepaskan elektron dari subkulit dengan energi tertinggi, yaitu $4s$, sebelum melepaskan elektron $3d$. Untuk $\\mathrm{Fe^{3+}}$, tiga elektron dilepaskan: dua dari $4s$ dan satu dari $3d$:\n$$\\mathrm{Fe^{3+}: [Ar]\\,3d^5}.$$\n\nKonfigurasi $3d^5$ juga merupakan konfigurasi setengah terisi yang relatif stabil.',
          rubric: OK_PG
        }
      ]
    },
    {
      no: 2,
      title: 'Bagian B: Soal Isian Numerik',
      marks: 15,
      stem: 'Selesaikan kelima soal berikut dan tuliskan hasil numerik akhirnya sesuai ketelitian yang diminta (nomor 11\u201315, masing-masing bernilai 3 poin).',
      parts: [
        {
          label: '11',
          marks: 3,
          prompt:
            'Sebanyak $10{,}8\\ \\text{g}$ aluminium ($A_r = 27$) direaksikan dengan $0{,}30\\ \\text{mol}$ besi(III) oksida menurut reaksi:\n$$2\\mathrm{Al}(s) + \\mathrm{Fe_2O_3}(s) \\rightarrow \\mathrm{Al_2O_3}(s) + 2\\mathrm{Fe}(s)$$\nTentukan massa besi yang terbentuk (dalam gram, satu angka di belakang koma).',
          answer: '$22.4$',
          principle:
            'Pereaksi pembatas menentukan hasil reaksi; hasil teoritis dihitung dari mol pereaksi pembatas melalui perbandingan koefisien.',
          solution:
            'Langkah 1: hitung mol aluminium:\n$$n_{\\mathrm{Al}} = \\frac{10{,}8\\ \\text{g}}{27\\ \\text{g/mol}} = 0{,}40\\ \\text{mol}.$$\n\nLangkah 2: tentukan pereaksi pembatas. Untuk menghabiskan $0{,}40\\ \\text{mol Al}$ diperlukan:\n$$n_{\\mathrm{Fe_2O_3}} = \\frac{1}{2}(0{,}40) = 0{,}20\\ \\text{mol}.$$\n\nKarena tersedia $0{,}30\\ \\text{mol}\\ \\mathrm{Fe_2O_3}$ (lebih dari $0{,}20\\ \\text{mol}$), aluminium merupakan **pereaksi pembatas**.\n\nLangkah 3: dari koefisien reaksi, $2\\ \\text{mol Al}$ menghasilkan $2\\ \\text{mol Fe}$, sehingga:\n$$n_{\\mathrm{Fe}} = n_{\\mathrm{Al}} = 0{,}40\\ \\text{mol}.$$\n\nMassa besi yang terbentuk:\n$$m_{\\mathrm{Fe}} = (0{,}40\\ \\text{mol})(56\\ \\text{g/mol}) = 22{,}4\\ \\text{g}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menghitung $n_{\\mathrm{Al}} = 0{,}40\\ \\text{mol}$ dan kebutuhan $\\mathrm{Fe_2O_3}$ sebesar $0{,}20\\ \\text{mol}$.'
            },
            {
              code: 'M1',
              text: 'Menetapkan aluminium sebagai pereaksi pembatas dan $n_{\\mathrm{Fe}} = 0{,}40\\ \\text{mol}$.'
            },
            {
              code: 'A1',
              text: 'Menghitung massa besi $m = 22{,}4\\ \\text{g}$.'
            }
          ]
        },
        {
          label: '12',
          marks: 3,
          prompt:
            'Sebanyak $100\\ \\text{mL}$ larutan $\\mathrm{HCl}$ $0{,}50\\ \\text{M}$ dicampur dengan $100\\ \\text{mL}$ larutan $\\mathrm{NaOH}$ $0{,}50\\ \\text{M}$ dalam kalorimeter sederhana. Suhu campuran naik $3{,}4\\,^\\circ\\mathrm{C}$. Dengan menganggap massa jenis dan kalor jenis campuran sama dengan air ($\\rho = 1\\ \\text{g/mL}$, $c = 4{,}2\\ \\text{J g}^{-1}\\,^\\circ\\mathrm{C}^{-1}$) serta kalor kalorimeter diabaikan, tentukan entalpi netralisasi reaksi tersebut (dalam $\\text{kJ/mol}$, tanda negatif disertakan, satu angka di belakang koma).',
          answer: '$-57.1$',
          principle:
            'Kalor reaksi dihitung dari $q = mc\\Delta T$, lalu entalpi netralisasi per mol air yang terbentuk adalah $\\Delta H = -q/n$ karena kalor dilepaskan ke lingkungan.',
          solution:
            'Langkah 1: hitung kalor yang diserap campuran. Massa total campuran $200\\ \\text{mL}$ setara $200\\ \\text{g}$:\n$$q = mc\\Delta T = (200)(4{,}2)(3{,}4) = 2856\\ \\text{J}.$$\n\nLangkah 2: hitung mol air yang terbentuk dari reaksi netralisasi $\\mathrm{HCl} + \\mathrm{NaOH} \\rightarrow \\mathrm{NaCl} + \\mathrm{H_2O}$. Karena kedua pereaksi memiliki mol yang sama, keduanya habis bereaksi:\n$$n_{\\mathrm{H_2O}} = (0{,}100\\ \\text{L})(0{,}50\\ \\text{mol/L}) = 0{,}050\\ \\text{mol}.$$\n\nLangkah 3: entalpi netralisasi per mol air:\n$$\\Delta H = -\\frac{q}{n} = -\\frac{2856\\ \\text{J}}{0{,}050\\ \\text{mol}} = -57\\,120\\ \\text{J/mol} = -57{,}1\\ \\text{kJ/mol}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menghitung kalor yang dilepas reaksi $q = mc\\Delta T = 2856\\ \\text{J}$.'
            },
            {
              code: 'M1',
              text: 'Menghitung mol air yang terbentuk $n = 0{,}050\\ \\text{mol}$ dan menyusun $\\Delta H = -q/n$.'
            },
            {
              code: 'A1',
              text: 'Menghitung entalpi netralisasi $-57{,}1\\ \\text{kJ/mol}$.'
            }
          ]
        },
        {
          label: '13',
          marks: 3,
          prompt:
            'Sebanyak $0{,}40\\ \\text{mol}$ gas HI dimasukkan ke dalam wadah bervolume $1{,}0\\ \\text{L}$ pada suhu tertentu. Setelah kesetimbangan tercapai, terdapat $0{,}10\\ \\text{mol}$ gas $\\mathrm{I_2}$ menurut reaksi:\n$$2\\mathrm{HI}(g) \\rightleftharpoons \\mathrm{H_2}(g) + \\mathrm{I_2}(g)$$\nTentukan nilai $K_c$ reaksi tersebut (dua angka di belakang koma).',
          answer: '$0.25$',
          principle:
            'Tabel ICE (initial-change-equilibrium) menentukan konsentrasi setiap spesi pada kesetimbangan, lalu $K_c$ dihitung dari hasil kali konsentrasi produk dibagi hasil kali konsentrasi reaktan yang dipangkatkan koefisiennya.',
          solution:
            'Susun tabel ICE untuk volume $1{,}0\\ \\text{L}$ (konsentrasi sama dengan mol):\n- Awal: $[\\mathrm{HI}] = 0{,}40\\ \\text{M}$, $[\\mathrm{H_2}] = 0$, $[\\mathrm{I_2}] = 0$.\n- Perubahan: $[\\mathrm{I_2}]$ bertambah $+0{,}10\\ \\text{M}$, maka $[\\mathrm{H_2}]$ bertambah $+0{,}10\\ \\text{M}$ dan $[\\mathrm{HI}]$ berkurang $2(0{,}10) = 0{,}20\\ \\text{M}$.\n- Setimbang: $[\\mathrm{HI}] = 0{,}40 - 0{,}20 = 0{,}20\\ \\text{M}$, $[\\mathrm{H_2}] = 0{,}10\\ \\text{M}$, $[\\mathrm{I_2}] = 0{,}10\\ \\text{M}$.\n\nUngkapan tetapan kesetimbangan:\n$$K_c = \\frac{[\\mathrm{H_2}][\\mathrm{I_2}]}{[\\mathrm{HI}]^2} = \\frac{(0{,}10)(0{,}10)}{(0{,}20)^2} = \\frac{0{,}010}{0{,}040} = 0{,}25.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menyusun tabel ICE dan menentukan $[\\mathrm{HI}] = 0{,}20\\ \\text{M}$, $[\\mathrm{H_2}] = [\\mathrm{I_2}] = 0{,}10\\ \\text{M}$.'
            },
            {
              code: 'M1',
              text: 'Menuliskan ungkapan $K_c = [\\mathrm{H_2}][\\mathrm{I_2}]/[\\mathrm{HI}]^2$.'
            },
            {
              code: 'A1',
              text: 'Menghitung $K_c = 0{,}25$.'
            }
          ]
        },
        {
          label: '14',
          marks: 3,
          prompt:
            'Arus listrik sebesar $2{,}0\\ \\text{A}$ dialirkan selama $9650\\ \\text{s}$ melalui larutan $\\mathrm{CuSO_4}$ menggunakan elektrode inert. Jika $F = 96\\,500\\ \\text{C/mol}$ dan $A_r\\ \\mathrm{Cu} = 63{,}5$, tentukan massa tembaga yang mengendap di katoda (dalam gram, dua angka di belakang koma).',
          answer: '$6.35$',
          principle:
            'Hukum Faraday I: jumlah mol elektron yang mengalir adalah $n_e = \\frac{It}{F}$; pada katoda, $\\mathrm{Cu^{2+}} + 2e^- \\rightarrow \\mathrm{Cu}$ sehingga $n_{\\mathrm{Cu}} = \\frac{1}{2}n_e$.',
          solution:
            'Langkah 1: hitung muatan listrik total dan mol elektron:\n$$Q = It = (2{,}0)(9650) = 19\\,300\\ \\text{C},$$\n$$n_e = \\frac{Q}{F} = \\frac{19\\,300}{96\\,500} = 0{,}20\\ \\text{mol}.$$\n\nLangkah 2: reduksi ion tembaga(II) memerlukan dua elektron per atom Cu:\n$$\\mathrm{Cu^{2+}}(aq) + 2e^- \\rightarrow \\mathrm{Cu}(s) \\implies n_{\\mathrm{Cu}} = \\frac{0{,}20}{2} = 0{,}10\\ \\text{mol}.$$\n\nLangkah 3: massa tembaga yang mengendap:\n$$m_{\\mathrm{Cu}} = n_{\\mathrm{Cu}} \\times A_r = (0{,}10)(63{,}5) = 6{,}35\\ \\text{g}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menghitung muatan $Q = 19\\,300\\ \\text{C}$ dan mol elektron $n_e = 0{,}20\\ \\text{mol}$.'
            },
            {
              code: 'M1',
              text: 'Menerapkan stoikiometri elektrolisis $n_{\\mathrm{Cu}} = n_e/2 = 0{,}10\\ \\text{mol}$.'
            },
            {
              code: 'A1',
              text: 'Menghitung massa tembaga $m = 6{,}35\\ \\text{g}$.'
            }
          ]
        },
        {
          label: '15',
          marks: 3,
          prompt:
            'Sebanyak $2{,}3\\ \\text{g}$ etanol ($\\mathrm{C_2H_5OH}$, $M_r = 46$) dibakar sempurna menurut reaksi:\n$$\\mathrm{C_2H_5OH}(l) + 3\\mathrm{O_2}(g) \\rightarrow 2\\mathrm{CO_2}(g) + 3\\mathrm{H_2O}(l)$$\nTentukan massa $\\mathrm{CO_2}$ yang dihasilkan (dalam gram, satu angka di belakang koma).',
          answer: '$4.4$',
          principle:
            'Pembakaran sempurna alkohol mengikuti stoikiometri reaksi; massa produk dihitung dari mol reaktan pembatas dikalikan perbandingan koefisien dan massa molarnya.',
          solution:
            'Langkah 1: hitung mol etanol:\n$$n_{\\mathrm{C_2H_5OH}} = \\frac{2{,}3\\ \\text{g}}{46\\ \\text{g/mol}} = 0{,}050\\ \\text{mol}.$$\n\nLangkah 2: dari koefisien reaksi, $1\\ \\text{mol}$ etanol menghasilkan $2\\ \\text{mol}\\ \\mathrm{CO_2}$:\n$$n_{\\mathrm{CO_2}} = 2(0{,}050) = 0{,}10\\ \\text{mol}.$$\n\nLangkah 3: massa karbon dioksida ($M_r\\ \\mathrm{CO_2} = 12 + 2(16) = 44$):\n$$m_{\\mathrm{CO_2}} = (0{,}10\\ \\text{mol})(44\\ \\text{g/mol}) = 4{,}4\\ \\text{g}.$$',
          rubric: [
            {
              code: 'B1',
              text: 'Menghitung mol etanol $n = 0{,}050\\ \\text{mol}$.'
            },
            {
              code: 'M1',
              text: 'Menentukan mol $\\mathrm{CO_2} = 2n_{\\text{etanol}} = 0{,}10\\ \\text{mol}$.'
            },
            {
              code: 'A1',
              text: 'Menghitung massa $\\mathrm{CO_2} = 4{,}4\\ \\text{g}$.'
            }
          ]
        }
      ]
    }
  ]
};
