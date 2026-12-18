import { bab, dasar, sedang, tantangan } from '../author.js';

export default bab({
  grade: 11,
  number: 4,
  slug: 'sistem-respirasi-ekskresi-dan-koordinasi',
  title: 'Sistem Respirasi, Ekskresi Ginjal, dan Koordinasi Saraf–Hormon',
  element: 'Pemahaman Biologi: mekanisme pernapasan dan pertukaran gas, proses filtrasi-reabsorpsi-augmentasi nefron, impuls saraf, dan sistem endokrin',
  summary: {
    overview: 'Sistem respirasi, ekskresi, dan koordinasi menjaga homeostasis tubuh manusia. Bab ini membahas mekanisme ventilasi paru dan pertukaran gas di alveolus, pengangkutan O₂ dan CO₂ dalam darah, volume dan kapasitas paru, pembentukan urin pada nefron (filtrasi, reabsorpsi, augmentasi), penghantaran impuls saraf melalui potensial aksi dan sinaps, lengkung refleks, serta peran hormon dan umpan balik negatif.',
    coreConcepts: [
      'Mekanisme Ventilasi Paru: Saat inspirasi diafragma berkontraksi dan mendatar serta otot interkostal eksternal berkontraksi sehingga volume rongga dada naik dan tekanan udara paru turun di bawah tekanan atmosfer; udara masuk. Saat ekspirasi otot-otot rileks, volume rongga dada turun, tekanan naik, dan udara keluar.',
      'Pertukaran dan Pengangkutan Gas: Pertukaran gas di alveolus berlangsung secara difusi melalui epitel pipih selapis. Oksigen diangkut sebagian besar sebagai oksihemoglobin, sedangkan CO₂ terutama diangkut sebagai ion bikarbonat (sekitar 70 persen), sisanya sebagai karbaminohemoglobin dan terlarut. CO mengikat hemoglobin jauh lebih kuat daripada O₂.',
      'Volume dan Kapasitas Paru: Volume tidal (VT) sekitar 500 mL. Kapasitas vital = VT + volume cadangan inspirasi + volume cadangan ekspirasi. Volume residu tetap tertinggal di paru. Gangguan pernapasan meliputi asma, bronkitis, emfisema, pneumonia, dan TBC.',
      'Sistem Ekskresi dan Nefron: Urin dibentuk melalui filtrasi di glomerulus (menghasilkan urin primer), reabsorpsi glukosa, asam amino, air, dan ion di tubulus kontortus proksimal serta lengkung Henle, dan augmentasi (penambahan zat sisa seperti H⁺, K⁺, NH₃) di tubulus kontortus distal. Hormon ADH dan aldosteron mengatur reabsorpsi air dan Na⁺.',
      'Sistem Saraf dan Impuls: Neuron sensorik, interneuron, dan neuron motorik menghantarkan impuls. Potensial istirahat sekitar -70 mV; depolarisasi terjadi saat Na⁺ masuk melalui kanal bergerbang voltase sampai sekitar +30 mV, kemudian repolarisasi saat K⁺ keluar. Pada sinaps, impuls dihantarkan secara kimiawi oleh neurotransmiter seperti asetilkolin. Lengkung refleks melibatkan reseptor, neuron sensorik, sumsum tulang belakang, neuron motorik, dan efektor.',
      'Sistem Endokrin dan Umpan Balik: Hormon dihasilkan kelenjar endokrin dan bekerja pada sel target. Tiroksin mengatur metabolisme, insulin menurunkan glukosa darah, glukagon meningkatkannya, dan adrenalin menyiapkan respons siaga. Pengaturan kadar hormon berlangsung melalui umpan balik negatif; kelainannya meliputi gondok, diabetes melitus, dan gigantisme.'
    ],
    keyFormulas: [
      { label: 'Kapasitas Vital dan Total Paru', formula: 'KV = VT + IRV + ERV \\qquad KTP = KV + VR' },
      { label: 'Ventilasi Alveolar', formula: '\\dot{V}_A = f \\times (V_T - V_D)' },
      { label: 'Klirens Ginjal', formula: 'C = \\dfrac{U \\cdot \\dot{V}}{P}' },
      { label: 'Potensial Aksi Neuron', formula: '-70\\ \\text{mV} \\xrightarrow{\\text{depolarisasi}} +30\\ \\text{mV} \\xrightarrow{\\text{repolarisasi}} -70\\ \\text{mV}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung kapasitas vital paru',
        problem: 'Volume tidal 500 mL, volume cadangan inspirasi 3.000 mL, volume cadangan ekspirasi 1.100 mL, dan volume residu 1.200 mL. Hitung kapasitas vital dan kapasitas total paru.',
        solution: 'KV = 500 + 3.000 + 1.100 = 4.600 mL. KTP = KV + VR = 4.600 + 1.200 = 5.800 mL.'
      },
      {
        title: 'Menghitung ventilasi alveolar',
        problem: 'Seseorang bernapas 16 kali per menit dengan volume tidal 500 mL dan ruang rugi 150 mL. Hitung ventilasi total dan ventilasi alveolar.',
        solution: 'Ventilasi total = 16 × 500 = 8.000 mL/menit. Ventilasi alveolar = 16 × (500 - 150) = 16 × 350 = 5.600 mL/menit.'
      },
      {
        title: 'Menghitung klirens kreatinin',
        problem: 'Konsentrasi kreatinin urin 120 mg/mL, laju urin 1 mL/menit, dan konsentrasi kreatinin plasma 1 mg/mL. Hitung klirens kreatinin.',
        solution: 'C = (U × V) / P = (120 × 1) / 1 = 120 mL/menit, yang mendekati laju filtrasi glomerulus normal.'
      }
    ],
    misconceptions: [
      'Mengira diafragma melengkung ke atas saat inspirasi. Saat inspirasi diafragma berkontraksi dan mendatar sehingga rongga dada membesar.',
      'Menyamakan respirasi dengan pernapasan. Pernapasan (ventilasi dan pertukaran gas) adalah proses fisik, sedangkan respirasi sel di mitokondria adalah proses kimiawi penghasil ATP.',
      'Menganggap urin primer sama dengan urin sesungguhnya. Urin primer masih mengandung glukosa dan asam amino yang hampir seluruhnya direabsorpsi sebelum menjadi urin sekunder.',
      'Menganggap impuls saraf adalah aliran elektron seperti dalam kabel. Impuls adalah perubahan potensial membran akibat pergerakan ion Na⁺ dan K⁺.'
    ],
    tutorTip: 'Untuk soal nefron, ingat tempat dan zatnya: filtrasi di glomerulus (semua molekul kecil), reabsorpsi di tubulus proksimal (glukosa dan asam amino hampir seluruhnya), augmentasi di tubulus distal. Untuk soal impuls, ingat urutan ion: Na⁺ masuk (naik), K⁺ keluar (turun).'
  },
  questions: [
    dasar(
      'Pertukaran oksigen dan karbon dioksida antara udara dan darah terjadi di...',
      ['bronkus', 'trakea', 'bronkiolus', 'alveolus'],
      'D',
      'Struktur ini berdinding sangat tipis dan dikelilingi kapiler darah.',
      '**Konsep:** Pertukaran gas (difusi O₂ dan CO₂) antara udara dan darah berlangsung di alveolus paru.\n\n**Analisis:** Alveolus tersusun atas epitel tipis satu lapis yang langsung dikelilingi kapiler darah, sehingga jarak difusi sangat pendek dan pertukaran O₂ serta CO₂ berlangsung cepat. Bronkus, trakea, dan bronkiolus hanyalah saluran penghantar udara yang berdinding lebih tebal sehingga tidak menjadi tempat pertukaran gas.\n\n**Kesimpulan:** Tempat pertukaran oksigen dan karbon dioksida adalah alveolus.'
    ),
    dasar(
      'Pada saat inspirasi, otot diafragma...',
      ['berkontraksi dan mendatar sehingga volume rongga dada bertambah', 'berkontraksi dan melengkung ke atas', 'berelaksasi dan melengkung ke atas', 'tidak berubah karena hanya otot dada yang bekerja'],
      'A',
      'Volume rongga dada harus naik agar tekanan udara paru turun.',
      '**Konsep:** Inspirasi terjadi ketika otot diafragma berkontraksi dan posisinya mendatar, sehingga volume rongga dada membesar.\n\n**Analisis:** Saat inspirasi, diafragma berkontraksi dan mendatar, dibantu otot antartulang rusuk eksternal yang mengangkat tulang rusuk. Volume rongga dada bertambah, tekanan udara di dalam paru turun di bawah tekanan atmosfer, lalu udara masuk ke paru. Sebaliknya, saat ekspirasi diafragma berelaksasi dan melengkung ke atas sehingga volume rongga dada mengecil dan udara keluar.\n\n**Kesimpulan:** Pada inspirasi, diafragma berkontraksi dan mendatar sehingga volume rongga dada bertambah.'
    ),
    dasar(
      'Proses pembentukan urin primer di glomerulus dan kapsul Bowman disebut...',
      ['reabsorpsi', 'filtrasi', 'augmentasi', 'ekskresi'],
      'B',
      'Tekanan darah di glomerulus mendorong cairan keluar dari kapiler.',
      '**Konsep:** Pembentukan urin dimulai dengan filtrasi plasma darah di glomerulus dan kapsul Bowman yang menghasilkan urin primer.\n\n**Analisis:** Tekanan darah di glomerulus mendorong air, glukosa, asam amino, dan sisa metabolisme keluar dari kapiler ke kapsul Bowman, sedangkan sel darah dan protein besar tetap tertahan. Proses ini disebut filtrasi. Setelah itu urin primer mengalami reabsorpsi di tubulus proksimal, lalu augmentasi (sekresi) di tubulus distal dan duktus koligen untuk membentuk urin sesungguhnya.\n\n**Kesimpulan:** Proses pembentukan urin primer di glomerulus dan kapsul Bowman disebut filtrasi.'
    ),
    dasar(
      'Hormon yang menurunkan kadar glukosa darah adalah...',
      ['glukagon', 'adrenalin', 'insulin', 'tiroksin'],
      'C',
      'Hormon ini dihasilkan oleh sel beta pulau Langerhans.',
      '**Konsep:** Insulin adalah hormon yang dihasilkan sel beta pulau Langerhans pankreas dan berfungsi menurunkan kadar glukosa darah.\n\n**Analisis:** Insulin meningkatkan penyerapan glukosa oleh sel jaringan dan merangsang pembentukan glikogen dari glukosa di hati serta otot, sehingga glukosa darah turun. Sebaliknya, glukagon (sel alfa pankreas) memicu glikogenolisis dan adrenalin memicu pelepasan glukosa dari hati sehingga keduanya menaikkan kadar glukosa darah. Tiroksin mainly mengatur laju metabolisme tubuh.\n\n**Kesimpulan:** Hormon yang menurunkan kadar glukosa darah adalah insulin.'
    ),
    dasar(
      'Bagian neuron yang menerima rangsangan dan menghantarkannya ke badan sel adalah...',
      ['dendrit', 'akson', 'selubung mielin', 'sinaps'],
      'A',
      'Bagian ini bercabang-cabang pendek di dekat badan sel.',
      '**Konsep:** Neuron memiliki bagian utama berupa dendrit, badan sel, akson, dan sinaps.\n\n**Analisis:** Dendrit adalah percabangan pendek di sekitar badan sel yang berfungsi menerima rangsangan dari reseptor atau neuron lain dan menghantarkannya menuju badan sel. Akson merupakan serabut panjang yang membawa impuls menjauhi badan sel, selubung mielin mempercepat rambatan impuls, dan sinaps adalah tempat penghubung antarneuron.\n\n**Kesimpulan:** Bagian neuron yang menerima rangsangan dan menghantarkannya ke badan sel adalah dendrit.'
    ),
    sedang(
      'Sebagian besar karbon dioksida diangkut dalam darah dalam bentuk...',
      ['terlarut bebas dalam plasma', 'karbaminohemoglobin', 'ion bikarbonat (HCO₃⁻)', 'karboksihemoglobin'],
      'C',
      'Enzim karbonat anhidrase mengubah CO₂ dan air di dalam eritrosit.',
      '**Konsep:** Karbon dioksida diangkut dari jaringan ke paru melalui tiga bentuk utama, yaitu ion bikarbonat, karbaminohemoglobin, dan CO₂ terlarut.\n\n**Analisis:** Sekitar 70 persen CO₂ di dalam eritrosit bereaksi dengan air membentuk asam karbonat yang dibantu enzim karbonat anhidrase:\n$$\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{CO}_3 \\rightleftharpoons \\text{H}^+ + \\text{HCO}_3^-$$\nIon bikarbonat kemudian keluar ke plasma dan diangkut menuju paru. Sekitar 20-23 persen CO₂ berikatan dengan hemoglobin sebagai karbaminohemoglobin, dan sekitar 7 persen terlarut dalam plasma. Karboksihemoglobin adalah ikatan hemoglobin dengan CO, bukan bentuk angkutan CO₂.\n\n**Kesimpulan:** Sebagian besar CO₂ diangkut dalam darah sebagai ion bikarbonat (HCO₃⁻).'
    ),
    sedang(
      'Gas karbon monoksida (CO) berbahaya karena...',
      ['bereaksi dengan asam lambung dan merusak lambung', 'merusak dinding alveolus secara langsung', 'meningkatkan jumlah sel darah merah secara drastis', 'mengikat hemoglobin lebih kuat daripada O₂ sehingga pengangkutan oksigen menurun'],
      'D',
      'Afinitas CO terhadap hemoglobin sekitar 200 kali lebih besar daripada oksigen.',
      '**Konsep:** Karbon monoksida (CO) berbahaya karena berikatan sangat kuat dengan hemoglobin dan menggeser oksigen dari pengangkutannya.\n\n**Analisis:** Afinitas CO terhadap hemoglobin sekitar 200 kali lebih besar daripada afinitas O₂. CO membentuk karboksihemoglobin yang stabil sehingga tempat ikatan O₂ pada hemoglobin tidak dapat diisi oksigen. Akibatnya jumlah oksigen yang diangkut darah menurun tajam dan jaringan mengalami kekurangan oksigen. CO tidak berhubungan dengan asam lambung, kerusakan alveolus langsung, maupun peningkatan sel darah merah.\n\n**Kesimpulan:** CO meracuni tubuh dengan mengikat hemoglobin lebih kuat daripada O₂ sehingga pengangkutan oksigen menurun.'
    ),
    sedang(
      'Glukosa dan asam amino pada filtrat glomerulus hampir seluruhnya direabsorpsi di...',
      ['glomerulus', 'tubulus kontortus proksimal', 'tubulus kontortus distal saja', 'duktus koligen'],
      'B',
      'Tubulus ini berselaput mikrovili sehingga permukaan serapnya luas.',
      '**Konsep:** Setelah filtrasi di glomerulus, zat-zat yang masih berguna bagi tubuh direabsorpsi di tubulus renalis, terutama di tubulus kontortus proksimal.\n\n**Analisis:** Tubulus kontortus proksimal memiliki selaput mukosa bermikrovili yang memperluas permukaan penyerapan. Hampir seluruh glukosa dan asam amino dalam filtrat glomerulus diserap kembali di sini melalui transpor aktif, bersama sebagian besar air dan ion. Glomerulus hanya tempat filtrasi, sedangkan tubulus kontortus distal dan duktus koligen berperan dalam augmentasi serta pengaturan reabsorpsi air.\n\n**Kesimpulan:** Glukosa dan asam amino hampir seluruhnya direabsorpsi di tubulus kontortus proksimal.'
    ),
    sedang(
      'Urutan jalur impuls pada gerak refleks yang benar adalah...',
      ['reseptor - neuron sensorik - sumsum tulang belakang - neuron motorik - efektor', 'reseptor - otak - neuron motorik - efektor', 'efektor - neuron motorik - sumsum tulang belakang - neuron sensorik - reseptor', 'reseptor - neuron motorik - sumsum tulang belakang - neuron sensorik - efektor'],
      'A',
      'Refleks tidak melewati otak sebelum respons terjadi.',
      '**Konsep:** Gerak refleks adalah respons cepat dan tidak disadari yang jalurnya melewati sumsum tulang belakang, bukan otak.\n\n**Analisis:** Pada refleks, rangsangan diterima reseptor, lalu impuls dibawa neuron sensorik (aferen) ke sumsum tulang belakang. Di sana interneuron menghubungkan neuron sensorik dengan neuron motorik (eferen) yang membawa impuls ke efektor, misalnya otot, tanpa melibatkan otak terlebih dahulu. Urutan ini membuat respons terjadi sangat cepat sebelum impuls sempat mencapai otak.\n\n**Kesimpulan:** Urutan jalur refleks yang benar adalah reseptor - neuron sensorik - sumsum tulang belakang - neuron motorik - efektor.'
    ),
    sedang(
      'Kekurangan yodium dalam makanan dalam waktu lama dapat menyebabkan...',
      ['diabetes insipidus', 'gondok (pembesaran kelenjar tiroid)', 'gigantisme', 'akromegali'],
      'B',
      'Yodium diperlukan untuk menyusun hormon tiroksin.',
      '**Konsep:** Yodium merupakan bahan baku penyusunan hormon tiroksin oleh kelenjar tiroid.\n\n**Analisis:** Jika kekurangan yodium dalam waktu lama, kelenjar tiroid tidak mampu menghasilkan tiroksin dalam jumlah cukup. Kadar tiroksin yang rendah mengurangi umpan balik negatif ke hipofisis anterior, sehingga hipofisis terus mengeluarkan TSH yang merangsang tiroid. Rangsangan berulang membuat sel-sel tiroid membesar dan kelenjar tiroid membengkak, kondisi yang disebut gondok. Diabetes insipidus berkaitan dengan kekurangan ADH, sedangkan gigantisme dan akromegali akibat kelebihan hormon pertumbuhan.\n\n**Kesimpulan:** Kekurangan yodium dalam waktu lama menyebabkan gondok (pembesaran kelenjar tiroid).'
    ),
    tantangan(
      'Volume tidal 500 mL, volume cadangan inspirasi 3.000 mL, volume cadangan ekspirasi 1.100 mL, dan volume residu 1.200 mL. Kapasitas vital paru tersebut adalah...',
      ['3.500 mL', '4.100 mL', '4.600 mL', '5.800 mL'],
      'C',
      'Kapasitas vital tidak mencakup volume residu.',
      '**Diketahui:**\n- Volume tidal $V_T = 500\\text{ mL}$\n- Volume cadangan inspirasi $\\text{IRV} = 3.000\\text{ mL}$\n- Volume cadangan ekspirasi $\\text{ERV} = 1.100\\text{ mL}$\n- Volume residu $\\text{RV} = 1.200\\text{ mL}$\n\n**Ditanya:** Kapasitas vital paru.\n\n**Langkah Penyelesaian:**\n1. Kapasitas vital adalah volume maksimum yang dapat dihirup lalu dihembuskan setelah inspirasi maksimum, dan tidak mencakup volume residu:\n$$\\text{KV} = V_T + \\text{IRV} + \\text{ERV}$$\n2. Substitusi nilai yang diketahui:\n$$\\text{KV} = 500 + 3.000 + 1.100 = 4.600\\text{ mL}$$\n3. Sebagai pembanding, kapasitas total paru adalah $\\text{KV} + \\text{RV} = 4.600 + 1.200 = 5.800\\text{ mL}$.\n\n**Kesimpulan:** Kapasitas vital paru tersebut adalah 4.600 mL.'
    ),
    tantangan(
      'Seseorang bernapas 16 kali per menit dengan volume tidal 500 mL dan ruang rugi 150 mL. Ventilasi alveolarnya adalah...',
      ['8.000 mL/menit', '2.400 mL/menit', '7.400 mL/menit', '5.600 mL/menit'],
      'D',
      'Ruang rugi tidak ikut pertukaran gas.',
      '**Diketahui:**\n- Frekuensi pernapasan $f = 16\\text{ kali/menit}$\n- Volume tidal $V_T = 500\\text{ mL}$\n- Volume ruang rugi $V_D = 150\\text{ mL}$\n\n**Ditanya:** Ventilasi alveolar.\n\n**Langkah Penyelesaian:**\n1. Udara yang benar-benar mencapai alveolus setiap kali bernapas adalah volume tidal dikurangi volume ruang rugi:\n$$V_A = V_T - V_D$$\n2. Substitusi angka:\n$$V_A = 500 - 150 = 350\\text{ mL}$$\n3. Kalikan dengan frekuensi pernapasan untuk mendapatkan ventilasi alveolar per menit:\n$$\\text{Ventilasi alveolar} = f \\times V_A = 16 \\times 350 = 5.600\\text{ mL/menit}$$\n\n**Kesimpulan:** Ventilasi alveolar orang tersebut adalah 5.600 mL/menit.'
    ),
    tantangan(
      'Pada fase depolarisasi potensial aksi neuron, peristiwa yang terjadi adalah...',
      ['ion K⁺ keluar dari akson melalui kanal kalium', 'ion Na⁺ masuk melalui kanal natrium bergerbang voltase sehingga bagian dalam membran menjadi positif', 'ion Cl⁻ masuk dan memperkuat muatan negatif', 'pompa Na⁺/K⁺ langsung menaikkan potensial membran'],
      'B',
      'Depolarisasi menaikkan potensial dari sekitar -70 mV menjadi positif.',
      '**Konsep:** Depolarisasi adalah tahap potensial aksi ketika potensial membran berubah dari sekitar -70 mV menjadi positif (sekitar +30 mV).\n\n**Analisis:** Rangsangan yang mencapai ambang membuka kanal natrium bergerbang voltase. Ion Na⁺ kemudian masuk ke akson mengikuti gradien elektrokimianya, sehingga bagian dalam membran menjadi lebih positif. Peristiwa ini disebut depolarisasi. Keluarnya ion K⁺ melalui kanal kalium terjadi setelahnya dan menyebabkan repolarisasi, masuknya Cl⁻ menguatkan muatan negatif, sedangkan pompa Na⁺/K⁺ bekerja memulihkan gradien ion setelah potensial aksi.\n\n**Kesimpulan:** Pada depolarisasi, ion Na⁺ masuk melalui kanal natrium bergerbang voltase sehingga bagian dalam membran menjadi positif.'
    ),
    tantangan(
      'Konsentrasi kreatinin urin 120 mg/mL, laju pembentukan urin 1 mL/menit, dan konsentrasi kreatinin plasma 1 mg/mL. Klirens kreatinin adalah...',
      ['12 mL/menit', '60 mL/menit', '120 mL/menit', '240 mL/menit'],
      'C',
      'Klirens = (U × V) dibagi P.',
      '**Diketahui:**\n- Konsentrasi kreatinin urin $U = 120\\text{ mg/mL}$\n- Laju pembentukan urin $V = 1\\text{ mL/menit}$\n- Konsentrasi kreatinin plasma $P = 1\\text{ mg/mL}$\n\n**Ditanya:** Klirens kreatinin.\n\n**Langkah Penyelesaian:**\n1. Klirens kreatinin adalah volume plasma yang dibersihkan dari kreatinin per satuan waktu, dirumuskan:\n$$C = \\frac{U \\times V}{P}$$\n2. Substitusi nilai beserta satuannya:\n$$C = \\frac{120\\text{ mg/mL} \\times 1\\text{ mL/menit}}{1\\text{ mg/mL}}$$\n3. Lakukan operasi hitung:\n$$C = \\frac{120}{1} = 120\\text{ mL/menit}$$\n\n**Kesimpulan:** Klirens kreatinin pasien tersebut adalah 120 mL/menit.'
    ),
    tantangan(
      'Seorang pasien memiliki kadar glukosa darah sangat tinggi dan urinnya mengandung glukosa, tetapi tidak mengandung protein. Penyebab yang paling mungkin adalah...',
      ['insulin kurang sehingga beban glukosa pada filtrat melampaui kapasitas reabsorpsi tubulus proksimal', 'filtrasi glomerulus rusak sehingga protein bocor ke urin', 'ADH berlebih yang menahan air dalam darah', 'aldosteron kurang sehingga natrium terbuang'],
      'A',
      'Urin tanpa protein menandakan filtrasi glomerulus masih normal.',
      '**Konsep:** Glukosuria tanpa proteinuria menunjukkan kadar glukosa darah sangat tinggi melewati ambang reabsorpsi tubulus, tetapi saringan glomerulus masih utuh.\n\n**Analisis:** Pada diabetes melitus, kekurangan insulin membuat glukosa darah tetap tinggi sehingga jumlah glukosa dalam filtrat glomerulus melebihi kapasitas transpor maksimum tubulus kontortus proksimal. Kelebihan glukosa tidak terserap kembali dan keluar bersama urin (glukosuria). Tidak ditemukannya protein dalam urin menandakan selaput filtrasi glomerulus masih bekerja normal sehingga protein plasma tidak bocor; jika glomerulus rusak, protein justru akan muncul dalam urin. Pilihan lain tidak sesuai karena ADH berlebih menurunkan volume urin, sedangkan aldosteron kurang terutama mengganggu keseimbangan natrium.\n\n**Kesimpulan:** Penyebab yang paling mungkin adalah kekurangan insulin sehingga beban glukosa pada filtrat melampaui kapasitas reabsorpsi tubulus proksimal.'
    )
  ]
});
