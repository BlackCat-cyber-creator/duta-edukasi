import { bab, dasar, sedang, tantangan } from '../author.js';

export default bab({
  grade: 11,
  number: 1,
  slug: 'sel-dan-bioproses-membran',
  title: 'Struktur Sel dan Bioproses Transpor Membran',
  element: 'Pemahaman Biologi: perbedaan sel prokariotik-eukariotik, organel sel hewan-tumbuhan, difusi, osmosis, transpor aktif, dan endositosis-eksositosis',
  summary: {
    overview: 'Sel adalah unit struktural dan fungsional terkecil makhluk hidup. Bab ini membahas teori sel, perbedaan sel prokariotik dan eukariotik, struktur serta fungsi organel pada sel hewan dan tumbuhan, model mosaik cair membran plasma, hubungan ukuran sel dengan rasio luas permukaan terhadap volume, serta mekanisme transpor melintasi membran: difusi, osmosis, transpor aktif, endositosis, dan eksositosis.',
    coreConcepts: [
      'Teori Sel dan Tipe Sel: Semua makhluk hidup tersusun atas sel, sel adalah unit fungsional terkecil, dan sel berasal dari sel yang sudah ada. Sel prokariotik tidak memiliki membran inti (DNA di nukleoid) dan ribosom 70S, sedangkan sel eukariotik memiliki inti sejati dan organel bermembran. Sel tumbuhan memiliki dinding selulosa, kloroplas, dan vakuola sentral besar; sel hewan memiliki sentriol dan lisosom.',
      'Organel dan Fungsinya: Inti menyimpan DNA dan mengendalikan sel; RE kasar (berribosom) mensintesis protein, RE halus mensintesis lipid dan detoksifikasi; badan Golgi memodifikasi, mengemas, dan mensekresikan produk sel; mitokondria menghasilkan ATP melalui respirasi aerob; kloroplas melakukan fotosintesis; lisosom mencerna dengan enzim hidrolitik; vakuola menyimpan air dan zat.',
      'Teori Endosimbiosis: Mitokondria dan kloroplas diduga berasal dari prokariota yang hidup di dalam sel inang. Buktinya, kedua organel memiliki DNA sirkuler sendiri, ribosom 70S, membran ganda, dan membelah sendiri seperti bakteri.',
      'Membran Plasma Model Mosaik Cair: Membran tersusun atas lapisan ganda fosfolipid (kepala hidrofilik di luar, ekor hidrofobik di dalam) yang disisipi protein integral dan perifer, kolesterol, serta glikoprotein. Membran bersifat selektif permeabel: molekul kecil nonpolar lewat mudah, sedangkan ion dan molekul polar memerlukan protein pengangkut.',
      'Transpor Pasif dan Osmosis: Difusi memindahkan zat dari konsentrasi tinggi ke rendah tanpa energi; difusi terfasilitasi memakai protein kanal atau pembawa. Osmosis adalah difusi air melewati membran dari potensial air tinggi ke rendah. Dalam larutan hipotonik sel hewan menggembung dan dapat lisis, sedangkan sel tumbuhan menjadi turgid; dalam larutan hipertonik sel hewan mengerut dan sel tumbuhan mengalami plasmolisis.',
      'Transpor Aktif dan Vesikular: Transpor aktif memindahkan zat melawan gradien konsentrasi dengan energi ATP, misalnya pompa Na⁺/K⁺ yang memompa 3 Na⁺ keluar dan 2 K⁺ masuk per siklus. Endositosis (fagositosis, pinositosis) memasukkan partikel besar lewat vesikel, sedangkan eksositosis mengeluarkannya.'
    ],
    keyFormulas: [
      { label: 'Rasio Luas Permukaan terhadap Volume Sel Kubus', formula: '\\dfrac{L}{V} = \\dfrac{6s^2}{s^3} = \\dfrac{6}{s}' },
      { label: 'Potensial Air Sel Tumbuhan', formula: '\\Psi = \\Psi_s + \\Psi_p' },
      { label: 'Perbesaran Mikroskop', formula: 'M = \\dfrac{\\text{ukuran bayangan}}{\\text{ukuran sebenarnya}}' },
      { label: 'Laju Difusi', formula: '\\text{laju difusi} \\propto \\dfrac{A \\cdot \\Delta C}{d}' }
    ],
    workedExamples: [
      {
        title: 'Membandingkan rasio luas permukaan terhadap volume',
        problem: 'Sel berbentuk kubus A bersisi 2 µm dan sel B bersisi 4 µm. Sel mana yang pertukaran zatnya lebih efisien?',
        solution: 'Rasio L/V = 6/s. Sel A: 6/2 = 3 µm⁻¹. Sel B: 6/4 = 1,5 µm⁻¹. Sel A memiliki rasio lebih besar sehingga difusi zat ke seluruh bagian sel lebih cepat dan efisien. Karena itu sel berukuran kecil.'
      },
      {
        title: 'Menghitung potensial air sel tumbuhan',
        problem: 'Sel tumbuhan memiliki potensial osmotik (Ψs) -0,6 MPa dan potensial tekanan (Ψp) +0,4 MPa. Hitung potensial airnya, dan prediksi arah gerak air bila sel direndam dalam air murni (Ψ = 0).',
        solution: 'Ψ sel = Ψs + Ψp = -0,6 + 0,4 = -0,2 MPa. Air bergerak dari potensial air lebih tinggi ke lebih rendah. Air murni (0) lebih tinggi daripada sel (-0,2), sehingga air masuk ke sel sampai sel turgid.'
      },
      {
        title: 'Menghitung muatan dan ATP pada pompa Na⁺/K⁺',
        problem: 'Pompa Na⁺/K⁺ bekerja 1.000 siklus. Berapa ion yang dipindahkan dan berapa ATP yang dipakai jika satu siklus memakai satu ATP?',
        solution: 'Tiap siklus mengeluarkan 3 Na⁺ dan memasukkan 2 K⁺. Dalam 1.000 siklus, 3.000 Na⁺ keluar dan 2.000 K⁺ masuk, dengan 1.000 ATP terpakai. Muatan neto yang keluar adalah 1.000 muatan positif sehingga bagian dalam sel menjadi lebih negatif.'
      }
    ],
    misconceptions: [
      'Mengira osmosis adalah perpindahan zat terlarut. Osmosis hanyalah perpindahan air melintasi membran semipermeabel menurut gradien potensial air.',
      'Menganggap mitokondria hanya ada pada hewan. Sel tumbuhan juga memiliki mitokondria karena memerlukan respirasi selular selain fotosintesis di kloroplas.',
      'Mengira sel tumbuhan akan pecah dalam larutan hipotonik. Dinding sel selulosa menahan tekanan sehingga sel menjadi turgid, bukan lisis.',
      'Menganggap transpor aktif tidak memerlukan protein. Transpor aktif selalu melibatkan protein pembawa atau pompa dan energi ATP untuk melawan gradien konsentrasi.'
    ],
    tutorTip: 'Untuk soal osmosis, tentukan dahulu larutan yang memiliki potensial air lebih tinggi (lebih encer); air selalu bergerak menuju potensial air lebih rendah (lebih pekat). Untuk soal rasio L/V, ingat bahwa semakin kecil sel semakin besar L/V.'
  },
  questions: [
    dasar(
      'Organel yang berfungsi menghasilkan ATP melalui respirasi aerob adalah...',
      ['mitokondria', 'ribosom', 'lisosom', 'badan Golgi'],
      'A',
      'Organel ini disebut pembangkit energi sel.',
      '**Konsep:** Mitokondria adalah organel bermembran ganda yang menjadi tempat utama respirasi aerob dan menghasilkan ATP melalui fosforilasi oksidatif.\n\n**Analisis:** Mitokondria memiliki membran dalam berlekuk menjadi krista yang memperluas permukaan untuk rantai transpor elektron dan ATP sintase. Ribosom berfungsi menyintesis protein, lisosom mencerna zat atau organel rusak dengan enzim hidrolitik, dan badan Golgi memodifikasi, menyortir, serta mengemas produk sel. Ketiga organel tersebut tidak berperan utama sebagai penghasil ATP lewat respirasi aerob.\n\n**Kesimpulan:** Organel yang menghasilkan ATP melalui respirasi aerob adalah mitokondria.'
    ),
    dasar(
      'Struktur yang hanya dimiliki sel tumbuhan dan tidak ditemukan pada sel hewan adalah...',
      ['membran plasma', 'mitokondria', 'ribosom', 'kloroplas dan dinding sel selulosa'],
      'D',
      'Ingat organel fotosintesis dan lapisan pelindung luar membran.',
      '**Konsep:** Sel tumbuhan dan sel hewan adalah sel eukariotik yang sama-sama memiliki membran plasma, sitoplasma, nukleus, mitokondria, ribosom, dan retikulum endoplasma, tetapi memiliki beberapa struktur pembeda.\n\n**Analisis:** Sel tumbuhan memiliki kloroplas untuk fotosintesis dan dinding sel dari selulosa sebagai pelindung serta penopang bentuk sel. Kedua struktur ini tidak dimiliki sel hewan. Sebaliknya, membran plasma, mitokondria, dan ribosom justru terdapat pada kedua jenis sel sehingga bukan pembeda. Sel hewan memiliki sentriol dan lisosom yang lebih menonjol, sedangkan sel tumbuhan memiliki vakuola sentral besar.\n\n**Kesimpulan:** Struktur yang hanya dimiliki sel tumbuhan adalah kloroplas dan dinding sel selulosa.'
    ),
    dasar(
      'Perpindahan molekul dari daerah berkonsentrasi tinggi ke rendah tanpa memerlukan energi disebut...',
      ['transpor aktif', 'endositosis', 'difusi', 'eksositosis'],
      'C',
      'Perhatikan kata kunci tanpa energi.',
      '**Konsep:** Transpor zat melalui membran dibedakan menjadi transpor pasif dan transpor aktif. Transpor pasif mengikuti gradien konsentrasi dan tidak memerlukan energi, sedangkan transpor aktif melawan gradien dan memerlukan ATP.\n\n**Analisis:** Difusi adalah perpindahan molekul dari daerah berkonsentrasi tinggi ke daerah berkonsentrasi rendah secara spontan tanpa energi. Transpor aktif memerlukan ATP untuk memompa zat melawan gradien. Endositosis dan eksositosis melibatkan pembentukan atau peleburan vesikel yang membutuhkan energi dan perubahan sitoskeleton.\n\n**Kesimpulan:** Perpindahan molekul dari konsentrasi tinggi ke rendah tanpa energi disebut difusi.'
    ),
    dasar(
      'Menurut model mosaik cair, membran plasma tersusun atas...',
      ['lapisan tunggal protein tanpa lipid', 'lapisan ganda fosfolipid yang disisipi protein', 'selulosa dan lignin yang tersusun rapat', 'kitin yang berlapis-lapis'],
      'B',
      'Bagian fosfolipid memiliki kepala hidrofilik dan ekor hidrofobik.',
      '**Konsep:** Model mosaik cair menggambarkan membran plasma sebagai lapisan ganda fosfolipid yang bersifat cair dan dinamis, dengan molekul protein tersebar di dalamnya seperti mozaik.\n\n**Analisis:** Setiap fosfolipid memiliki kepala hidrofilik yang menghadap ke air di luar dan dalam sel serta ekor hidrofobik yang saling berhadapan di bagian tengah. Protein integral menembus lapisan fosfolipid, sedangkan protein perifer menempel di permukaannya. Karbohidrat dapat terikat pada protein atau lipid untuk pengenalan sel. Selulosa dan lignin menyusun dinding sel tumbuhan, sedangkan kitin menyusun dinding sel fungi, bukan membran plasma.\n\n**Kesimpulan:** Menurut model mosaik cair, membran plasma tersusun atas lapisan ganda fosfolipid yang disisipi protein.'
    ),
    dasar(
      'Sel darah merah yang dimasukkan ke dalam air murni akan...',
      ['mengerut (krenasi)', 'tetap berbentuk semula', 'mengalami plasmolisis', 'membengkak dan pecah (lisis)'],
      'D',
      'Air murni bersifat hipotonik terhadap isi sel darah merah.',
      '**Konsep:** Osmosis adalah perpindahan air melalui membran selektif permeabel dari larutan dengan potensial air tinggi (hipotonik) ke larutan dengan potensial air rendah (hipertonik).\n\n**Analisis:** Air murni bersifat hipotonik terhadap sitoplasma sel darah merah karena konsentrasi zat terlarut di dalam sel lebih tinggi. Akibatnya air masuk ke dalam sel secara osmosis, sel membengkak, dan karena tidak memiliki dinding sel yang kaku, membran plasma akhirnya pecah (lisis). Krenasi (mengerut) terjadi jika sel berada di larutan hipertonik, sedangkan plasmolisis hanya terjadi pada sel tumbuhan yang memiliki dinding sel.\n\n**Kesimpulan:** Sel darah merah dalam air murni akan membengkak dan pecah (lisis).'
    ),
    sedang(
      'Fungsi utama retikulum endoplasma kasar adalah...',
      ['mensintesis lipid dan steroid sel', 'mensintesis protein untuk sekresi atau membran', 'menghasilkan ATP lewat respirasi aerob', 'menetralkan racun dengan enzim detoksifikasi'],
      'B',
      'Permukaannya ditempeli ribosom.',
      '**Konsep:** Retikulum endoplasma (RE) terbagi menjadi RE kasar yang permukaannya ditempeli ribosom dan RE halus yang tidak memiliki ribosom.\n\n**Analisis:** Ribosom pada RE kasar menyintesis protein yang ditujukan untuk sekresi, protein membran, atau protein yang akan diproses lebih lanjut di badan Golgi. Protein masuk ke lumen RE untuk dilipat dan dimodifikasi awal. Sintesis lipid dan steroid serta detoksifikasi racun merupakan fungsi RE halus, sedangkan produksi ATP melalui respirasi aerob merupakan fungsi mitokondria.\n\n**Kesimpulan:** Fungsi utama retikulum endoplasma kasar adalah menyintesis protein untuk sekresi atau membran.'
    ),
    sedang(
      'Pernyataan yang benar mengenai sel prokariotik adalah...',
      ['memiliki mitokondria dan retikulum endoplasma', 'memiliki membran inti yang membungkus DNA sirkuler', 'DNA di nukleoid tanpa membran inti, ribosom 70S', 'memiliki banyak organel bermembran seperti badan Golgi'],
      'C',
      'Bandingkan lokasi DNA dan jenis organel pada prokariota.',
      '**Konsep:** Sel prokariotik tidak memiliki membran inti dan tidak memiliki organel bermembran seperti mitokondria, retikulum endoplasma, atau badan Golgi. Sel eukariotik memiliki inti sejati dan organel bermembran.\n\n**Analisis:** DNA prokariotik berupa DNA sirkuler yang terkonsentrasi di daerah sitoplasma bernama nukleoid tanpa dibungkus membran inti. Ribosom prokariotik berukuran 70S, lebih kecil daripada ribosom eukariotik (80S). Organel bermembran seperti mitokondria, RE, dan badan Golgi hanya dimiliki eukariota. Dengan demikian, pernyataan yang benar adalah DNA di nukleoid tanpa membran inti dengan ribosom 70S.\n\n**Kesimpulan:** Ciri prokariotik yang tepat adalah DNA berada di nukleoid tanpa membran inti dan ribosomnya 70S.'
    ),
    sedang(
      'Sel berbentuk kubus bersisi 2 µm memiliki rasio luas permukaan terhadap volume sebesar...',
      ['3 µm⁻¹', '6 µm⁻¹', '12 µm⁻¹', '1,5 µm⁻¹'],
      'A',
      'Gunakan L/V = 6/s untuk kubus.',
      '**Diketahui:** Sel berbentuk kubus dengan panjang sisi $s = 2\\ \\mu\\text{m}$.\n\n**Ditanya:** Rasio luas permukaan terhadap volume ($L/V$).\n\n**Langkah Penyelesaian:**\n1. Tuliskan rumus luas permukaan dan volume kubus:\n$$L = 6s^2, \\qquad V = s^3$$\n2. Substitusi $s = 2\\ \\mu\\text{m}$ untuk menghitung luas permukaan:\n$$L = 6(2)^2 = 6 \\times 4 = 24\\ \\mu\\text{m}^2$$\n3. Hitung volume kubus:\n$$V = (2)^3 = 8\\ \\mu\\text{m}^3$$\n4. Bagi luas permukaan dengan volume:\n$$\\frac{L}{V} = \\frac{24\\ \\mu\\text{m}^2}{8\\ \\mu\\text{m}^3} = 3\\ \\mu\\text{m}^{-1}$$\n\n**Kesimpulan:** Rasio luas permukaan terhadap volume sel kubus tersebut adalah $3\\ \\mu\\text{m}^{-1}$.'
    ),
    sedang(
      'Pada satu siklus kerja pompa natrium-kalium, yang terjadi adalah...',
      ['2 ion Na⁺ keluar dan 3 ion K⁺ masuk dengan energi ATP', '3 ion K⁺ keluar dan 2 ion Na⁺ masuk', '3 ion Na⁺ keluar dan 2 ion K⁺ masuk memakai ATP', '1 ion Na⁺ keluar dan 1 ion K⁺ masuk tanpa energi'],
      'C',
      'Pompa ini memelihara gradien Na⁺ tinggi di luar dan K⁺ tinggi di dalam sel.',
      '**Konsep:** Pompa natrium-kalium (Na⁺/K⁺-ATPase) adalah protein transpor aktif yang memindahkan ion melawan gradien konsentrasi menggunakan energi dari hidrolisis ATP.\n\n**Analisis:** Dalam satu siklus kerja, pompa mengikat 3 ion Na⁺ dari sitoplasma dan 2 ion K⁺ dari luar sel. Hidrolisis satu ATP menyebabkan fosforilasi protein pompa sehingga 3 ion Na⁺ dikeluarkan dari sel dan 2 ion K⁺ dimasukkan ke dalam sel. Proses ini melawan gradien karena Na⁺ lebih tinggi di luar sel dan K⁺ lebih tinggi di dalam sel, sehingga harus memerlukan ATP. Pilihan lain keliru karena menukar arah atau jumlah ion maupun menyatakan tanpa energi.\n\n**Kesimpulan:** Pada satu siklus, pompa Na⁺/K⁺ mengeluarkan 3 ion Na⁺ dan memasukkan 2 ion K⁺ dengan memakai ATP.'
    ),
    sedang(
      'Sel epidermis bawang direndam dalam larutan gula pekat (hipertonik). Peristiwa yang terjadi adalah...',
      ['sel menjadi sangat turgid lalu dindingnya pecah', 'air keluar sehingga membran plasma terlepas dari dinding', 'air masuk berlebihan sehingga dinding sel terkoyak', 'tidak ada perubahan karena dinding sel kedap air sepenuhnya'],
      'B',
      'Air bergerak menuju larutan yang potensial airnya lebih rendah.',
      '**Konsep:** Jika sel ditempatkan pada larutan hipertonik (konsentrasi zat terlarut tinggi, potensial air rendah), air akan keluar dari sel secara osmosis. Pada sel tumbuhan peristiwa ini disebut plasmolisis.\n\n**Analisis:** Larutan gula pekat bersifat hipertonik terhadap isi sel epidermis bawang. Air berpindah dari sitoplasma dan vakuola menuju larutan gula di luar sel karena potensial air di dalam sel lebih tinggi. Volume sitoplasma menyusut sehingga membran plasma tertarik menjauh dan terlepas dari dinding sel, sedangkan dinding sel tetap utuh. Sel tidak menjadi turgid karena turgid terjadi bila air masuk ke sel dalam larutan hipotonik.\n\n**Kesimpulan:** Sel epidermis bawang mengalami plasmolisis, yaitu air keluar sehingga membran plasma terlepas dari dinding sel.'
    ),
    tantangan(
      'Sel tumbuhan memiliki Ψs = -0,8 MPa dan Ψp = +0,3 MPa. Sel tersebut direndam dalam larutan bernilai Ψ = -0,3 MPa. Pernyataan yang benar adalah...',
      ['Ψ sel = -0,5 MPa dan air bergerak masuk ke dalam sel', 'Ψ sel = -1,1 MPa dan air bergerak keluar sel', 'Ψ sel = -0,5 MPa dan air bergerak keluar sel', 'Ψ sel = +0,3 MPa dan tidak ada pergerakan air'],
      'A',
      'Hitung Ψ sel, lalu bandingkan dengan Ψ larutan.',
      '**Diketahui:** Potensial osmotik sel $\\Psi_s = -0{,}8\\ \\text{MPa}$, potensial tekanan $\\Psi_p = +0{,}3\\ \\text{MPa}$, dan potensial air larutan $\\Psi_{\\text{larutan}} = -0{,}3\\ \\text{MPa}$.\n\n**Ditanya:** Potensial air sel dan arah pergerakan air.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus potensial air sel:\n$$\\Psi_{\\text{sel}} = \\Psi_s + \\Psi_p$$\n2. Substitusi nilai yang diketahui:\n$$\\Psi_{\\text{sel}} = (-0{,}8) + (+0{,}3) = -0{,}5\\ \\text{MPa}$$\n3. Bandingkan dengan potensial air larutan. Air selalu bergerak dari potensial air tinggi ke potensial air rendah. Karena $\\Psi_{\\text{larutan}} = -0{,}3\\ \\text{MPa}$ lebih tinggi daripada $\\Psi_{\\text{sel}} = -0{,}5\\ \\text{MPa}$, air bergerak dari larutan masuk ke dalam sel.\n\n**Kesimpulan:** Potensial air sel adalah $-0{,}5\\ \\text{MPa}$ dan air bergerak masuk ke dalam sel.'
    ),
    tantangan(
      'Potongan kentang direndam dalam larutan sukrosa: 0 M massanya naik 10 persen, 0,2 M naik 4 persen, 0,4 M turun 2 persen, 0,6 M turun 8 persen. Konsentrasi larutan yang isotonik dengan sel kentang kira-kira...',
      ['0,20 M', '0,40 M', '0,60 M', '0,33 M'],
      'D',
      'Titik isotonik adalah ketika perubahan massa nol; cari dengan interpolasi linear.',
      '**Diketahui:** Perubahan massa kentang pada berbagai konsentrasi sukrosa: 0 M naik 10%, 0,2 M naik 4%, 0,4 M turun 2%, dan 0,6 M turun 8%.\n\n**Ditanya:** Konsentrasi larutan sukrosa yang isotonik dengan sel kentang (perubahan massa nol).\n\n**Langkah Penyelesaian:**\n1. Titik isotonik terjadi ketika tidak ada pergerakan air neto, yaitu perubahan massa 0%. Perubahan massa nol berada di antara 0,2 M (+4%) dan 0,4 M (-2%).\n2. Gunakan interpolasi linear. Selisih perubahan massa dari 0,2 M ke 0,4 M adalah:\n$$\\Delta m = 4\\% - (-2\\%) = 6\\%$$\n3. Misalkan $x$ adalah konsentrasi isotonik, maka fraksi jarak dari 0,2 M menuju titik nol adalah $4/6$:\n$$x = 0{,}2 + \\frac{4}{6}(0{,}4 - 0{,}2)$$\n$$x = 0{,}2 + \\frac{4}{6}(0{,}2) = 0{,}2 + 0{,}133 \\approx 0{,}33\\ \\text{M}$$\n\n**Kesimpulan:** Larutan yang isotonik dengan sel kentang kira-kira berkonsentrasi 0,33 M.'
    ),
    tantangan(
      'Suatu racun menghambat rantai transpor elektron mitokondria sehingga produksi ATP turun drastis. Proses transpor yang paling cepat terganggu adalah...',
      ['difusi oksigen melalui lapisan ganda fosfolipid', 'osmosis air melewati membran', 'pompa Na⁺/K⁺ yang melawan gradien konsentrasi', 'difusi terfasilitasi glukosa melalui protein kanal'],
      'C',
      'Cari proses yang bergantung langsung pada ATP.',
      '**Konsep:** Transpor pasif (difusi sederhana, osmosis, difusi terfasilitasi) mengikuti gradien konsentrasi dan tidak memerlukan ATP. Transpor aktif memerlukan ATP untuk memindahkan zat melawan gradien konsentrasi.\n\n**Analisis:** Rantai transpor elektron di membran dalam mitokondria menghasilkan sebagian besar ATP sel melalui fosforilasi oksidatif. Jika rantai ini dihambat, pasokan ATP turun drastis. Pompa Na⁺/K⁺ bekerja melawan gradien konsentrasi dan bergantung langsung pada hidrolisis ATP, sehingga paling cepat terganggu. Difusi oksigen melalui fosfolipid, osmosis air, dan difusi terfasilitasi glukosa melalui protein kanal berlangsung secara pasif mengikuti gradien sehingga tidak membutuhkan ATP.\n\n**Kesimpulan:** Proses yang paling cepat terganggu adalah pompa Na⁺/K⁺ yang melawan gradien konsentrasi.'
    ),
    tantangan(
      'Makrofag menelan bakteri dengan membentuk vesikel. Urutan peristiwa selanjutnya yang tepat adalah...',
      ['fagosom bergabung dengan lisosom, lalu enzim mencerna bakteri', 'lisosom mensintesis bakteri baru di dalam fagosom sel', 'fagosom langsung pecah di sitoplasma tanpa melibatkan lisosom', 'bakteri keluar lagi lewat eksositosis tanpa pernah dicerna'],
      'A',
      'Fagositosis diikuti pencernaan intraselular oleh enzim dalam lisosom.',
      '**Konsep:** Fagositosis adalah bentuk endositosis berupa penelanan partikel besar seperti bakteri oleh sel fagosit (misalnya makrofag) dengan membentuk vesikel bernama fagosom.\n\n**Analisis:** Setelah fagosom terbentuk di dalam sitoplasma, fagosom bergerak dan bergabung dengan lisosom membentuk fagolisosom. Lisosom membawa enzim hidrolitik (protease, nuklease, lipase) yang mencerna bakteri menjadi molekul kecil yang dapat diserap sel. Sisa materi yang tidak tercerna kemudian dikeluarkan melalui eksositosis. Lisosom tidak menyintesis bakteri, fagosom tidak langsung pecah tanpa pencernaan, dan bakteri tidak dikeluarkan kembali tanpa dicerna.\n\n**Kesimpulan:** Urutan yang tepat adalah fagosom bergabung dengan lisosom, lalu enzim lisosom mencerna bakteri.'
    ),
    tantangan(
      'Sel A berbentuk kubus bersisi 1 µm dan sel B bersisi 10 µm. Pernyataan yang benar adalah...',
      ['sel B memiliki rasio L/V lebih besar sehingga pertukaran zatnya efisien', 'sel A memiliki rasio L/V sepuluh kali sel B sehingga lebih efisien', 'kedua sel memiliki rasio L/V yang sama karena berbentuk kubus', 'sel B lebih efisien karena volumenya jauh lebih besar dari sel A'],
      'B',
      'Hitung L/V = 6/s untuk masing-masing sel.',
      '**Diketahui:** Sel A berbentuk kubus dengan sisi $s_A = 1\\ \\mu\\text{m}$ dan sel B berbentuk kubus dengan sisi $s_B = 10\\ \\mu\\text{m}$.\n\n**Ditanya:** Perbandingan rasio luas permukaan terhadap volume ($L/V$) kedua sel dan sel yang lebih efisien dalam pertukaran zat.\n\n**Langkah Penyelesaian:**\n1. Untuk kubus, $L = 6s^2$ dan $V = s^3$, sehingga:\n$$\\frac{L}{V} = \\frac{6s^2}{s^3} = \\frac{6}{s}$$\n2. Hitung rasio untuk sel A:\n$$\\frac{L_A}{V_A} = \\frac{6}{1\\ \\mu\\text{m}} = 6\\ \\mu\\text{m}^{-1}$$\n3. Hitung rasio untuk sel B:\n$$\\frac{L_B}{V_B} = \\frac{6}{10\\ \\mu\\text{m}} = 0{,}6\\ \\mu\\text{m}^{-1}$$\n4. Bandingkan keduanya:\n$$\\frac{(L/V)_A}{(L/V)_B} = \\frac{6}{0{,}6} = 10$$\n5. Rasio $L/V$ yang lebih besar berarti luas permukaan per satuan volume lebih besar, sehingga pertukaran zat lebih efisien.\n\n**Kesimpulan:** Sel A memiliki rasio $L/V$ sepuluh kali sel B sehingga pertukaran zatnya lebih efisien.'
    )
  ]
});
