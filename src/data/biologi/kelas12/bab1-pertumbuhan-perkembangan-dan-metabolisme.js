import { bab, dasar, sedang, tantangan } from '../author.js';

export default bab({
  grade: 12,
  number: 1,
  slug: 'pertumbuhan-perkembangan-dan-metabolisme',
  title: 'Pertumbuhan, Enzim, Katabolisme, dan Anabolisme',
  element: 'Pemahaman Biologi: fitohormon, sifat dan kinetika enzim, respirasi aerob (glikolisis-Krebs-transpor elektron), fermentasi, serta reaksi terang-gelap fotosintesis',
  summary: {
    overview: 'Metabolisme adalah seluruh reaksi kimia di dalam sel yang mencakup katabolisme (pemecahan senyawa kompleks untuk menghasilkan energi) dan anabolisme (penyusunan senyawa kompleks yang memerlukan energi). Bab ini membahas fitohormon pengatur pertumbuhan tumbuhan, sifat dan kinetika enzim, tahap respirasi aerob dari glikolisis sampai transpor elektron, fermentasi, reaksi terang dan siklus Calvin pada fotosintesis, serta kemosintesis dan perhitungan kuantitatif ATP, kuosien respirasi, dan laju enzim.',
    coreConcepts: [
      'Fitohormon dan Pertumbuhan Tumbuhan: Auksin memicu pemanjangan sel, fototropisme, dan dominansi apikal. Giberelin memicu perkecambahan dan pemanjangan batang. Sitokinin memicu pembelahan sel dan menunda penuaan daun. Etilen mempercepat pematangan buah dan gugurnya daun. Asam absisat menyebabkan dormansi biji dan penutupan stomata saat kekeringan.',
      'Sifat Enzim: Enzim adalah biokatalis protein yang menurunkan energi aktivasi, bersifat spesifik (kunci-gembok dan kecocokan induksi), dan tidak habis dalam reaksi. Aktivitasnya dipengaruhi suhu (suhu terlalu tinggi menyebabkan denaturasi), pH, konsentrasi substrat dan enzim, serta inhibitor. Inhibitor kompetitif bersaing dengan substrat pada sisi aktif, sedangkan inhibitor nonkompetitif mengikat sisi lain dan mengubah bentuk enzim.',
      'Respirasi Aerob: Glikolisis di sitosol memecah satu glukosa menjadi dua piruvat dengan hasil bersih 2 ATP dan 2 NADH. Dekarboksilasi oksidatif dan siklus Krebs di matriks mitokondria menghasilkan CO₂, NADH, FADH₂, dan sedikit ATP. Transpor elektron dan fosforilasi oksidatif pada membran dalam mitokondria memakai O₂ sebagai akseptor elektron akhir, menghasilkan H₂O dan sekitar 26-28 ATP, sehingga total sekitar 30-32 ATP per glukosa.',
      'Fermentasi: Dalam kondisi tanpa oksigen, piruvat diubah menjadi etanol dan CO₂ (fermentasi alkohol pada ragi) atau asam laktat (fermentasi asam laktat pada otot dan Lactobacillus). Hasil bersih hanya 2 ATP dari glikolisis, sedangkan tahap lanjutan meregenerasi NAD⁺ agar glikolisis berlanjut.',
      'Fotosintesis: Reaksi terang di membran tilakoid menggunakan cahaya untuk fotolisis air (menghasilkan O₂, proton, dan elektron) serta membentuk ATP dan NADPH. Siklus Calvin di stroma memakai ATP dan NADPH untuk memfiksasi CO₂ dengan bantuan RuBisCO menjadi gula (G3P). Tumbuhan C4 dan CAM memiliki adaptasi untuk mengurangi fotorespirasi di lingkungan panas dan kering.',
      'Kemosintesis dan Hubungan Metabolisme: Bakteri kemosintetik (nitrifikasi, belerang, besi) memperoleh energi dari oksidasi senyawa anorganik untuk mensintesis karbohidrat. Hasil fotosintesis (glukosa dan O₂) menjadi bahan baku respirasi, sedangkan hasil respirasi (CO₂ dan H₂O) menjadi bahan baku fotosintesis sehingga keduanya saling melengkapi.'
    ],
    keyFormulas: [
      { label: 'Respirasi Aerob', formula: '\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\longrightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{energi}\\ (\\approx 30\\text{-}32\\ \\text{ATP})' },
      { label: 'Fotosintesis', formula: '6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{cahaya}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2' },
      { label: 'Fermentasi Alkohol', formula: '\\text{C}_6\\text{H}_{12}\\text{O}_6 \\longrightarrow 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2 + 2\\text{ATP}' },
      { label: 'Kinetika Michaelis-Menten', formula: 'v = \\dfrac{V_{\\max}\\,[S]}{K_m + [S]}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung laju reaksi enzimatik',
        problem: 'Suatu enzim memiliki Vmax = 100 µmol/menit dan Km = 2 mM. Hitung laju reaksi pada konsentrasi substrat 2 mM dan 18 mM.',
        solution: 'Untuk [S] = 2 mM: v = 100 × 2 / (2 + 2) = 50 µmol/menit (setengah Vmax karena [S] = Km). Untuk [S] = 18 mM: v = 100 × 18 / (2 + 18) = 90 µmol/menit, mendekati Vmax.'
      },
      {
        title: 'Menentukan kuosien respirasi (RQ)',
        problem: 'Biji berlemak yang berkecambah melepaskan 7 mL CO₂ dan menyerap 10 mL O₂. Hitung RQ dan tentukan substrat respirasinya.',
        solution: 'RQ = CO₂ dilepas / O₂ dipakai = 7 / 10 = 0,7. Nilai RQ sekitar 0,7 menunjukkan lemak sebagai substrat (karbohidrat memberi RQ = 1, protein sekitar 0,8-0,9).'
      },
      {
        title: 'Menghitung kebutuhan ATP dan NADPH pada siklus Calvin',
        problem: 'Berapa ATP dan NADPH yang diperlukan untuk membentuk 2 molekul glukosa, jika satu glukosa memerlukan 18 ATP dan 12 NADPH?',
        solution: 'Untuk 2 glukosa: ATP = 2 × 18 = 36 dan NADPH = 2 × 12 = 24. Kebutuhan ini dipenuhi oleh hasil reaksi terang.'
      }
    ],
    misconceptions: [
      'Mengira enzim habis setelah satu reaksi. Enzim tidak ikut berubah pada akhir reaksi sehingga dapat dipakai berulang kali sampai rusak atau didenaturasi.',
      'Menganggap seluruh respirasi aerob berlangsung di mitokondria. Glikolisis berlangsung di sitosol; hanya tahap berikutnya yang berlangsung di mitokondria.',
      'Mengira O₂ hasil fotosintesis berasal dari CO₂. Oksigen berasal dari fotolisis air pada reaksi terang.',
      'Menganggap fermentasi tidak menghasilkan ATP. Fermentasi menghasilkan 2 ATP dari glikolisis, tetapi jauh lebih sedikit daripada respirasi aerob.'
    ],
    tutorTip: 'Untuk soal fotosintesis dan respirasi, tulis tiga hal pada tiap tahap: lokasi, masukan, dan hasil. Untuk soal enzim, gambar grafik: laju naik dengan suhu sampai optimum lalu turun tajam, dan laju jenuh (Vmax) pada konsentrasi substrat tinggi.'
  },
  questions: [
    dasar(
      'Hormon tumbuhan yang memicu pemanjangan sel dan mengarahkan fototropisme adalah...',
      ['auksin', 'etilen', 'sitokinin', 'asam absisat'],
      'A',
      'Hormon ini bergerak ke sisi yang tidak terkena cahaya.',
      '**Konsep:** Auksin adalah hormon tumbuhan yang diproduksi di ujung shoot (meristem apikal) dan berperan utama dalam pemanjangan sel serta fototropisme.\n\n**Analisis:** Saat batang terkena cahaya satu sisi, auksin berpindah ke sisi yang gelap (tidak terkena cahaya). Auksin di sisi gelap memicu pemanjangan sel sehingga sisi gelap lebih panjang daripada sisi terang dan batang melengkung ke arah cahaya. Etilen berperan mematangkan buah, sitokinin memicu pembelahan sel, dan asam absisat memicu dormansi serta penutupan stomata, sehingga bukan pemicu pemanjangan sel dan fototropisme.\n\n**Kesimpulan:** Hormon yang memicu pemanjangan sel dan mengarahkan fototropisme adalah auksin.'
    ),
    dasar(
      'Hormon tumbuhan berwujud gas yang mempercepat pematangan buah adalah...',
      ['giberelin', 'etilen', 'auksin', 'sitokinin'],
      'B',
      'Buah matang dapat mematangkan buah mentah di dekatnya.',
      '**Konsep:** Etilen adalah hormon tumbuhan berbentuk gas yang berperan dalam pematangan buah, pengguguran daun, dan penuaan organ.\n\n**Analisis:** Etilen yang dilepaskan oleh buah matang dapat mematangkan buah mentah di dekatnya. Giberelin memicu pemanjangan batang dan perkecambahan biji, auksin mengatur dominansi apikal dan fototropisme, sedangkan sitokinin merangsang pembelahan sel dan menunda penuaan. Karena berwujud gas dan mempercepat pematangan buah, hormon yang dimaksud adalah etilen.\n\n**Kesimpulan:** Hormon gas yang mempercepat pematangan buah adalah etilen.'
    ),
    dasar(
      'Cara kerja enzim dalam mempercepat reaksi kimia adalah dengan...',
      ['meningkatkan energi aktivasi reaksi', 'mengubah arah reaksi menjadi tidak dapat balik', 'menurunkan energi aktivasi reaksi', 'bereaksi lalu habis terpakai'],
      'C',
      'Enzim tidak mengubah hasil akhir reaksi, hanya laju tercapainya.',
      '**Konsep:** Enzim adalah biokatalis protein yang mempercepat reaksi dengan menurunkan energi aktivasi, yaitu energi minimum yang diperlukan agar reaksi dapat berlangsung.\n\n**Analisis:** Dengan menurunkan energi aktivasi, lebih banyak molekul substrat yang memiliki energi cukup untuk bereaksi sehingga laju reaksi meningkat. Enzim tidak mengubah arah reaksi maupun hasil akhir, tidak meningkatkan energi aktivasi, dan tidak habis terpakai karena dapat digunakan berulang kali. Enzim juga tidak mengubah kesetimbangan reaksi, hanya mempercepat tercapainya kesetimbangan.\n\n**Kesimpulan:** Enzim mempercepat reaksi kimia dengan cara menurunkan energi aktivasi reaksi.'
    ),
    dasar(
      'Glikolisis pada sel eukariotik berlangsung di...',
      ['matriks mitokondria', 'membran dalam mitokondria', 'stroma kloroplas', 'sitosol'],
      'D',
      'Tahap ini tidak memerlukan organel dan tidak memerlukan oksigen.',
      '**Konsep:** Glikolisis adalah tahap pertama respirasi yang memecah satu molekul glukosa menjadi dua molekul piruvat, dengan hasil bersih 2 ATP dan 2 NADH.\n\n**Analisis:** Glikolisis berlangsung di sitosol (sitosol/cytoplasm) dan tidak memerlukan oksigen maupun organel khusus, sehingga berlangsung pada sel prokariot dan eukariot. Setelah itu, piruvat masuk ke matriks mitokondria untuk diubah menjadi asetil koenzim A dan memasuki siklus Krebs. Siklus Krebs berlangsung di matriks mitokondria, sedangkan transpor elektron di membran dalam mitokondria. Stroma kloroplas adalah tempat siklus Calvin, bukan glikolisis.\n\n**Kesimpulan:** Glikolisis pada sel eukariotik berlangsung di sitosol.'
    ),
    dasar(
      'Akseptor elektron terakhir pada rantai transpor elektron respirasi aerob adalah...',
      ['NAD⁺', 'oksigen', 'karbon dioksida', 'piruvat'],
      'B',
      'Zat ini bergabung dengan proton membentuk air.',
      '**Konsep:** Pada rantai transpor elektron respirasi aerob, NADH dan $\\text{FADH}_2$ melepaskan elektron yang melewati kompleks protein di membran dalam mitokondria. Oksigen berperan sebagai akseptor elektron terakhir.\n\n**Analisis:** Elektron yang melewati rantai transpor akhirnya diterima oleh $\\text{O}_2$ yang juga mengikat proton ($\\text{H}^+$) membentuk $\\text{H}_2\\text{O}$. Tanpa oksigen, rantai transpor elektron terhenti karena tidak ada penerima elektron akhir, sehingga siklus Krebs juga terhambat. NAD⁺ berperan sebagai pembawa elektron (akseptor elektron pada glikolisis dan siklus Krebs), bukan akseptor terakhir; $\\text{CO}_2$ adalah limbah, dan piruvat adalah hasil glikolisis.\n\n**Kesimpulan:** Akseptor elektron terakhir pada rantai transpor elektron respirasi aerob adalah oksigen.'
    ),
    sedang(
      'Hasil fotolisis air pada reaksi terang fotosintesis adalah...',
      ['glukosa dan karbon dioksida', 'ribulosa bisfosfat (RuBP)', 'ATP saja', 'elektron, proton (H⁺), dan oksigen'],
      'D',
      'Fotolisis berarti pemecahan air oleh cahaya.',
      '**Konsep:** Fotolisis air adalah pemecahan molekul air oleh energi cahaya pada reaksi terang fotosintesis, yang terjadi di membran tilakoid.\n\n**Analisis:** Reaksi $\\text{H}_2\\text{O} \\rightarrow 2\\text{H}^+ + 2e^- + \\frac{1}{2}\\text{O}_2$ menghasilkan tiga komponen. Elektron menggantikan elektron yang hilang dari klorofil di pusat reaksi fotosistem II, proton ($\\text{H}^+$) menumpuk di dalam tilakoid membentuk gradien proton yang menggerakkan sintesis ATP, dan oksigen ($\\text{O}_2$) dilepaskan ke lingkungan sebagai hasil samping. Glukosa dihasilkan pada siklus Calvin, sedangkan RuBP adalah akseptor $\\text{CO}_2$ pada siklus Calvin.\n\n**Kesimpulan:** Hasil fotolisis air adalah elektron, proton ($\\text{H}^+$), dan oksigen.'
    ),
    sedang(
      'Fermentasi alkohol oleh ragi menghasilkan...',
      ['asam laktat dan 2 ATP', 'etanol dan oksigen', 'etanol, CO₂, dan 2 ATP', 'air, CO₂, dan sekitar 30 ATP'],
      'C',
      'Ragi memecah piruvat tanpa oksigen.',
      '**Konsep:** Fermentasi alkohol adalah respirasi anaerob yang dilakukan oleh ragi (Saccharomyces cerevisiae) dan beberapa bakteri.\n\n**Analisis:** Pada fermentasi alkohol, piruvat hasil glikolisis diubah menjadi asetaldehida yang melepaskan $\\text{CO}_2$, lalu asetaldehida direduksi oleh NADH menjadi etanol. Karena hanya glikolisis yang menghasilkan ATP, hasil bersihnya 2 ATP per glukosa. Hasil ini berbeda dari fermentasi asam laktat yang menghasilkan asam laktat tanpa $\\text{CO}_2$. Oksigen tidak dihasilkan pada fermentasi, dan pembentukan air dengan sekitar 30 ATP adalah ciri respirasi aerob.\n\n**Kesimpulan:** Fermentasi alkohol oleh ragi menghasilkan etanol, $\\text{CO}_2$, dan 2 ATP.'
    ),
    sedang(
      'Aktivitas enzim menurun drastis pada suhu jauh di atas suhu optimum karena...',
      ['struktur protein enzim terdenaturasi sehingga sisi aktif berubah bentuk', 'substrat habis lebih cepat', 'enzim larut sempurna dalam air', 'kofaktor terbentuk berlebihan'],
      'A',
      'Enzim adalah protein yang rentan panas.',
      '**Konsep:** Enzim bekerja pada suhu optimum tertentu. Sebagian besar enzim adalah protein yang struktur tiga dimensinya dijaga oleh ikatan lemah seperti ikatan hidrogen dan interaksi hidrofobik.\n\n**Analisis:** Pada suhu jauh di atas suhu optimum, energi panas memutus ikatan lemah penentu struktur tiga dimensi enzim sehingga enzim mengalami denaturasi. Sisi aktif berubah bentuk dan tidak dapat mengikat substrat lagi, akibatnya aktivitas enzim menurun drastis dan umumnya tidak dapat pulih. Alasan lain seperti substrat habis, enzim larut dalam air, atau kofaktor berlebihan tidak menjelaskan penurunan aktivitas yang mendadak oleh suhu tinggi.\n\n**Kesimpulan:** Penurunan drastis aktivitas enzim pada suhu tinggi disebabkan denaturasi struktur protein enzim sehingga sisi aktifnya berubah bentuk.'
    ),
    sedang(
      'Siklus Calvin berlangsung di...',
      ['membran tilakoid', 'stroma kloroplas', 'membran luar kloroplas', 'sitosol sel mesofil'],
      'B',
      'Bagian cairan kloroplas yang mengelilingi tilakoid.',
      '**Konsep:** Fotosintesis terdiri atas reaksi terang di membran tilakoid dan siklus Calvin (reaksi gelap) di stroma kloroplas.\n\n**Analisis:** Reaksi terang menyerap energi cahaya, melakukan fotolisis air, dan menghasilkan ATP serta NADPH. ATP dan NADPH kemudian digunakan pada siklus Calvin yang berlangsung di stroma, yaitu cairan kloroplas yang mengelilingi tilakoid, untuk memfiksasi $\\text{CO}_2$ menjadi glukosa melalui enzim RuBisCO. Membran tilakoid adalah tempat reaksi terang, bukan siklus Calvin, sedangkan sitosol dan membran luar kloroplas bukan tempat siklus Calvin.\n\n**Kesimpulan:** Siklus Calvin berlangsung di stroma kloroplas.'
    ),
    sedang(
      'Hormon tumbuhan yang memicu pembelahan sel dan menunda penuaan daun adalah...',
      ['auksin', 'etilen', 'sitokinin', 'asam absisat'],
      'C',
      'Hormon ini sering dipakai pada kultur jaringan bersama auksin.',
      '**Konsep:** Sitokinin adalah hormon tumbuhan yang berperan merangsang pembelahan sel (sitokinesis), pertumbuhan tunas samping, dan menunda penuaan daun.\n\n**Analisis:** Sitokinin bekerja bersama auksin dalam kultur jaringan untuk memicu pembelahan sel dan pembentukan tunas. Sitokinin juga menghambat penuaan dengan menjaga kandungan klorofil dan protein dalam daun. Auksin lebih berperan pada pemanjangan sel dan dominansi apikal, etilen mematangkan buah dan menggugurkan daun, sedangkan asam absisat memicu dormansi serta penutupan stomata saat kekeringan.\n\n**Kesimpulan:** Hormon yang memicu pembelahan sel dan menunda penuaan daun adalah sitokinin.'
    ),
    tantangan(
      'Enzim memiliki Vmax = 100 µmol/menit dan Km = 2 mM. Laju reaksi pada [S] = 18 mM adalah...',
      ['50 µmol/menit', '75 µmol/menit', '82 µmol/menit', '90 µmol/menit'],
      'D',
      'Gunakan v = Vmax[S] / (Km + [S]).',
      '**Diketahui:**\n- $V_{\\max} = 100\\ \\mu\\text{mol/menit}$\n- $K_m = 2\\ \\text{mM}$\n- $[S] = 18\\ \\text{mM}$\n\n**Ditanya:** Laju reaksi $v$ pada konsentrasi substrat tersebut.\n\n**Langkah Penyelesaian:**\n1. Gunakan persamaan Michaelis-Menten untuk laju reaksi enzim:\n$$v = \\frac{V_{\\max}[S]}{K_m + [S]}$$\n2. Substitusikan nilai $V_{\\max}$, $K_m$, dan $[S]$ ke dalam persamaan:\n$$v = \\frac{100 \\times 18}{2 + 18} = \\frac{1800}{20} = 90\\ \\mu\\text{mol/menit}$$\n3. Karena $[S] = 18\\ \\text{mM}$ jauh lebih besar daripada $K_m = 2\\ \\text{mM}$ (9 kali lipat), enzim hampir semua berikatan dengan substrat sehingga laju mendekati $V_{\\max}$, yaitu 90 dari 100 µmol/menit.\n\n**Kesimpulan:** Laju reaksi enzim adalah $90\\ \\mu\\text{mol/menit}$.'
    ),
    tantangan(
      'Pernyataan yang benar mengenai inhibitor kompetitif adalah...',
      ['bersaing dengan substrat pada sisi aktif, dan efeknya dapat dikurangi dengan menaikkan konsentrasi substrat', 'mengikat sisi selain sisi aktif dan tidak dipengaruhi konsentrasi substrat', 'selalu menurunkan Vmax tanpa dapat dipulihkan', 'menaikkan energi aktivasi dengan mengubah suhu reaksi'],
      'A',
      'Kata kompetitif berarti bersaing dengan substrat.',
      '**Konsep:** Inhibitor kompetitif adalah molekul yang bentuknya mirip substrat sehingga dapat menempati sisi aktif enzim dan bersaing dengan substrat untuk berikatan.\n\n**Analisis:** Karena berikatan pada sisi aktif yang sama, inhibitor kompetitif dan substrat saling menekan peluang masing-masing untuk berikatan dengan enzim. Jika konsentrasi substrat dinaikkan, peluang substrat menempati sisi aktif menjadi lebih besar sehingga efek inhibitor dapat diatasi dan $V_{\\max}$ tetap dapat tercapai. Hal ini berbeda dengan inhibitor nonkompetitif yang mengikat sisi selain sisi aktif, menurunkan $V_{\\max}$, dan tidak dipulihkan dengan penambahan substrat.\n\n**Kesimpulan:** Pernyataan yang benar adalah inhibitor kompetitif bersaing dengan substrat pada sisi aktif dan efeknya dapat dikurangi dengan menaikkan konsentrasi substrat.'
    ),
    tantangan(
      'Biji yang berkecambah melepaskan 7 mL CO₂ dan menyerap 10 mL O₂. Nilai RQ dan substrat respirasi yang paling mungkin adalah...',
      ['1,43 dan substrat karbohidrat', '0,70 dan substrat karbohidrat', '0,70 dan substrat lemak', '1,43 dan substrat lemak'],
      'C',
      'RQ = CO₂ dilepas dibagi O₂ dipakai; karbohidrat memiliki RQ sekitar 1.',
      '**Diketahui:**\n- Volume $\\text{CO}_2$ yang dilepaskan = 7 mL\n- Volume $\\text{O}_2$ yang diserap = 10 mL\n\n**Ditanya:** Nilai RQ (quotient respirasi) dan substrat respirasi yang paling mungkin.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus quotient respirasi:\n$$\\text{RQ} = \\frac{\\text{volume CO}_2\\ \\text{dilepaskan}}{\\text{volume O}_2\\ \\text{diserap}}$$\n2. Substitusikan volume gas yang diukur:\n$$\\text{RQ} = \\frac{7}{10} = 0{,}70$$\n3. Nilai RQ sekitar 0,7 menunjukkan substrat lemak, karena lemak mengandung lebih sedikit oksigen sehingga memerlukan lebih banyak $\\text{O}_2$ per $\\text{CO}_2$ yang dihasilkan. Karbohidrat memiliki RQ sekitar 1, sedangkan nilai 1,43 tidak sesuai dengan substrat karbohidrat maupun lemak.\n\n**Kesimpulan:** Nilai RQ = 0,70 dengan substrat respirasi berupa lemak.'
    ),
    tantangan(
      'Anggap respirasi aerob menghasilkan 30 ATP per glukosa dan fermentasi 2 ATP per glukosa. Selisih ATP dari 5 mol glukosa yang diproses secara aerob dan fermentasi adalah...',
      ['150 ATP', '10 ATP', '160 ATP', '140 ATP'],
      'D',
      'Hitung selisih per glukosa terlebih dahulu.',
      '**Diketahui:**\n- Respirasi aerob menghasilkan 30 ATP per glukosa\n- Fermentasi menghasilkan 2 ATP per glukosa\n- Jumlah glukosa yang diproses = 5 mol\n\n**Ditanya:** Selisih jumlah ATP yang dihasilkan dari 5 mol glukosa secara aerob dan fermentasi.\n\n**Langkah Penyelesaian:**\n1. Hitung selisih ATP per satu molekul glukosa:\n$$\\Delta \\text{ATP per glukosa} = 30 - 2 = 28\\ \\text{ATP}$$\n2. Kalikan selisih per glukosa dengan jumlah mol glukosa:\n$$\\Delta \\text{ATP total} = 5 \\times 28 = 140\\ \\text{ATP}$$\n3. Jadi respirasi aerob menghasilkan $5 \\times 30 = 150$ ATP, sedangkan fermentasi menghasilkan $5 \\times 2 = 10$ ATP, dengan selisih $150 - 10 = 140$ ATP.\n\n**Kesimpulan:** Selisih ATP dari 5 mol glukosa antara respirasi aerob dan fermentasi adalah 140 ATP.'
    ),
    tantangan(
      'Untuk menyintesis 2 molekul glukosa pada siklus Calvin (satu glukosa memerlukan 18 ATP dan 12 NADPH), jumlah ATP dan NADPH yang diperlukan adalah...',
      ['18 ATP dan 12 NADPH', '36 ATP dan 24 NADPH', '12 ATP dan 18 NADPH', '36 ATP dan 12 NADPH'],
      'B',
      'Kalikan kebutuhan satu glukosa dengan jumlah glukosa.',
      '**Diketahui:**\n- Kebutuhan sintesis 1 glukosa pada siklus Calvin = 18 ATP dan 12 NADPH\n- Jumlah glukosa yang disintesis = 2 molekul\n\n**Ditanya:** Total ATP dan NADPH yang diperlukan untuk 2 molekul glukosa.\n\n**Langkah Penyelesaian:**\n1. Total ATP dihitung dengan mengalikan kebutuhan per glukosa dengan jumlah glukosa:\n$$\\text{ATP} = 2 \\times 18 = 36\\ \\text{ATP}$$\n2. Total NADPH dihitung dengan cara yang sama:\n$$\\text{NADPH} = 2 \\times 12 = 24\\ \\text{NADPH}$$\n3. ATP dan NADPH tersebut diperoleh dari reaksi terang fotosintesis di membran tilakoid.\n\n**Kesimpulan:** Untuk menyintesis 2 molekul glukosa diperlukan 36 ATP dan 24 NADPH.'
    )
  ]
});
