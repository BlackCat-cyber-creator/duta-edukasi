import { bab, dasar, sedang, tantangan } from '../author.js';

export default bab({
  grade: 11,
  number: 5,
  slug: 'sistem-imun-dan-reproduksi',
  title: 'Sistem Pertahanan Tubuh dan Sistem Reproduksi',
  element: 'Pemahaman Biologi: imunitas nonspesifik dan spesifik (antibodi/limfosit), gametogenesis, siklus menstruasi, serta perkembangan embrio',
  summary: {
    overview: 'Sistem pertahanan tubuh melindungi manusia dari patogen, sedangkan sistem reproduksi menjamin kelangsungan spesies. Bab ini membahas imunitas nonspesifik dan spesifik (limfosit B dan T, antibodi, sel memori), jenis imunitas dan vaksinasi, gangguan imun, spermatogenesis dan oogenesis, siklus menstruasi dengan pengaturan hormonnya, fertilisasi, implantasi, perkembangan embrio, serta perhitungan ambang kekebalan kelompok dan hari ovulasi.',
    coreConcepts: [
      'Pertahanan Nonspesifik: Lini pertama meliputi kulit, lendir, silia saluran napas, lisozim pada air mata dan ludah, serta asam lambung. Lini kedua meliputi fagositosis oleh neutrofil dan makrofag, sel NK, reaksi radang (histamin memicu vasodilatasi), demam, interferon, dan protein komplemen. Pertahanan ini tidak membedakan jenis patogen dan tidak membentuk memori.',
      'Imunitas Spesifik: Respons dipicu antigen dan dilakukan limfosit. Limfosit B menghasilkan antibodi (imunitas humoral) melalui sel plasma dan sel memori. Limfosit T helper mengaktifkan sistem imun, sedangkan limfosit T sitotoksik membunuh sel terinfeksi (imunitas selular). Paparan kedua pada antigen yang sama menghasilkan respons lebih cepat dan kuat karena sel memori.',
      'Jenis Imunitas dan Gangguan Imun: Imunitas aktif alami diperoleh setelah sakit, aktif buatan melalui vaksin, pasif alami melalui antibodi ibu (plasenta dan ASI), dan pasif buatan melalui serum antibodi. Gangguan meliputi alergi (hipersensitivitas), penyakit autoimun (lupus, diabetes tipe 1), dan imunodefisiensi seperti AIDS akibat HIV yang menyerang limfosit T helper.',
      'Gametogenesis: Spermatogenesis di tubulus seminiferus menghasilkan empat sperma haploid dari satu spermatogonium. Oogenesis di ovarium menghasilkan satu ovum fungsional dan tiga badan polar dari satu oogonium; meiosis II ovum baru selesai setelah fertilisasi. FSH dan LH mengatur proses ini bersama testosteron, estrogen, dan progesteron.',
      'Siklus Menstruasi: Siklus rata-rata 28 hari terdiri atas fase menstruasi (peluruhan endometrium), fase folikuler (FSH memicu perkembangan folikel dan estrogen menebalkan endometrium), ovulasi sekitar hari ke-14 akibat lonjakan LH, serta fase luteal (korpus luteum menghasilkan progesteron yang mempertahankan endometrium).',
      'Fertilisasi dan Perkembangan Embrio: Fertilisasi terjadi di tuba falopi. Zigot membelah menjadi morula, blastosis, lalu menempel di endometrium (implantasi). Gastrulasi membentuk tiga lapisan lembaga: ektoderm (kulit, saraf), mesoderm (otot, tulang, jantung), dan endoderm (saluran cerna, paru). Plasenta menghasilkan hCG yang dideteksi pada tes kehamilan.'
    ],
    keyFormulas: [
      { label: 'Ambang Kekebalan Kelompok', formula: 'H = 1 - \\dfrac{1}{R_0}' },
      { label: 'Hari Ovulasi', formula: '\\text{hari ovulasi} \\approx \\text{panjang siklus} - 14' },
      { label: 'Hasil Gametogenesis', formula: '1\\ \\text{spermatogonium} \\to 4\\ \\text{sperma} \\qquad 1\\ \\text{oogonium} \\to 1\\ \\text{ovum} + 3\\ \\text{badan polar}' },
      { label: 'Jumlah Kromosom Gamet Manusia', formula: '2n = 46 \\xrightarrow{\\text{meiosis}} n = 23' }
    ],
    workedExamples: [
      {
        title: 'Menghitung ambang kekebalan kelompok',
        problem: 'Suatu penyakit memiliki bilangan reproduksi dasar R₀ = 4. Berapa persen populasi yang harus kebal agar penularan berhenti?',
        solution: 'H = 1 - 1/R₀ = 1 - 1/4 = 0,75 sehingga minimal 75 persen populasi harus kebal. Pada R₀ = 15 (campak), H = 1 - 1/15 ≈ 93 persen.'
      },
      {
        title: 'Memprediksi hari ovulasi',
        problem: 'Seorang wanita memiliki siklus menstruasi 30 hari. Kapan ovulasi terjadi jika hari pertama menstruasi dihitung hari ke-1?',
        solution: 'Fase luteal relatif tetap sekitar 14 hari sehingga ovulasi terjadi sekitar hari ke-(30 - 14) = hari ke-16.'
      },
      {
        title: 'Menghitung jumlah gamet',
        problem: 'Sebanyak 200 spermatogonium dan 200 oogonium menyelesaikan gametogenesis. Hitung jumlah sperma dan ovum yang terbentuk.',
        solution: 'Sperma = 200 × 4 = 800. Ovum = 200 × 1 = 200 (ditambah 600 badan polar yang tidak fungsional).'
      }
    ],
    misconceptions: [
      'Mengira vaksin mengandung antibodi. Vaksin mengandung antigen yang dilemahkan atau dimatikan sehingga tubuh sendiri membentuk antibodi dan sel memori.',
      'Menyamakan HIV dengan AIDS. HIV adalah virus penyebab, sedangkan AIDS adalah sindrom kekurangan kekebalan yang muncul setelah sel T helper menurun drastis.',
      'Menganggap fertilisasi terjadi di rahim. Fertilisasi berlangsung di tuba falopi, lalu zigot bergerak ke rahim untuk implantasi.',
      'Mengira satu oogonium menghasilkan empat ovum. Pembelahan sitoplasma tidak seimbang sehingga hanya satu ovum fungsional terbentuk bersama tiga badan polar kecil.'
    ],
    tutorTip: 'Untuk soal gametogenesis, tulis alurnya dengan jumlah sel dan jenis pembelahan (mitosis, meiosis I, meiosis II) lalu hitung. Untuk soal imun, tanyakan: apakah tubuh membuat antibodi sendiri (aktif) atau menerima antibodi jadi (pasif), dan apakah sumbernya alami atau buatan.'
  },
  questions: [
    dasar(
      'Contoh pertahanan nonspesifik lini pertama pada manusia adalah...',
      ['limfosit B', 'antibodi', 'kulit dan lendir serta silia saluran napas', 'sel memori'],
      'C',
      'Lini pertama berupa penghalang fisik dan kimia.',
      '**Konsep:** Pertahanan tubuh nonspesifik lini pertama berupa penghalang fisik, kimia, dan mekanis yang mencegah patogen masuk ke dalam tubuh.\n\n**Analisis:** Kulit yang utuh, lendir yang menjebak mikroorganisme, silia saluran napas yang menyapu kotoran, serta asam lambung merupakan contoh pertahanan nonspesifik lini pertama karena bekerja terhadap berbagai patogen tanpa mengenali jenis antigen tertentu. Limfosit B, antibodi, dan sel memori justru termasuk pertahanan spesifik lini ketiga karena merespons antigen secara khusus.\n\n**Kesimpulan:** Contoh pertahanan nonspesifik lini pertama adalah kulit, lendir, dan silia saluran napas.'
    ),
    dasar(
      'Sel yang menghasilkan dan melepaskan antibodi adalah...',
      ['sel plasma yang berasal dari limfosit B', 'limfosit T sitotoksik', 'eritrosit', 'trombosit'],
      'A',
      'Limfosit B yang aktif berdiferensiasi menjadi sel ini.',
      '**Konsep:** Antibodi dihasilkan oleh sel plasma yang merupakan hasil diferensiasi limfosit B yang teraktivasi oleh antigen.\n\n**Analisis:** Setelah limfosit B mengenali antigen yang cocok, sel tersebut berproliferasi dan berdiferensiasi menjadi sel plasma dan sel memori. Sel plasma mensekresikan antibodi ke dalam cairan tubuh untuk menetralkan atau menandai antigen. Limfosit T sitotoksik menghancurkan sel yang terinfeksi, eritrosit berfungsi mengangkut O₂, dan trombosit berperan dalam pembekuan darah, sehingga ketiganya bukan penghasil antibodi.\n\n**Kesimpulan:** Sel yang menghasilkan dan melepaskan antibodi adalah sel plasma yang berasal dari limfosit B.'
    ),
    dasar(
      'Hormon yang pelepasannya memicu terjadinya ovulasi adalah...',
      ['FSH', 'progesteron', 'testosteron', 'LH'],
      'D',
      'Lonjakan hormon ini terjadi sekitar hari ke-14 siklus.',
      '**Konsep:** Ovulasi dipicu oleh lonjakan hormon luteinizing hormone (LH) dari hipofisis anterior.\n\n**Analisis:** Selama fase folikuler, FSH merangsang pematangan folikel dan folikel menghasilkan estrogen. Kadar estrogen yang tinggi kemudian memicu lonjakan LH sekitar pertengahan siklus (sekitar hari ke-14 pada siklus 28 hari). Lonjakan LH inilah yang menyebabkan folikel matang pecah dan melepaskan oosit sekunder (ovulasi). Progesteron berfungsi mempertahankan endometrium, sedangkan testosteron adalah hormon seks pria.\n\n**Kesimpulan:** Hormon yang pelepasannya memicu ovulasi adalah LH.'
    ),
    dasar(
      'Pada manusia, fertilisasi (pembuahan) terjadi di...',
      ['rahim (uterus)', 'tuba falopi (oviduk)', 'ovarium', 'vagina'],
      'B',
      'Zigot kemudian bergerak ke rahim untuk implantasi.',
      '**Konsep:** Fertilisasi (pembuahan) pada manusia terjadi di tuba falopi (oviduk), yaitu tempat bertemunya sperma dan oosit sekunder.\n\n**Analisis:** Setelah ovulasi, oosit sekunder ditangkap fimbria dan bergerak masuk ke tuba falopi. Sperma yang telah mengalami kapasitasi berenang menuju ampula tuba falopi dan menembus sel telur di sana. Zigot yang terbentuk kemudian membelah (klivasi) sambil bergerak menuju rahim dan menempel pada endometrium (implantasi). Rahim, ovarium, dan vagina bukan tempat terjadinya fertilisasi.\n\n**Kesimpulan:** Fertilisasi pada manusia terjadi di tuba falopi (oviduk).'
    ),
    dasar(
      'Bayi memperoleh antibodi dari ibunya melalui plasenta dan ASI. Hal ini merupakan contoh imunitas...',
      ['aktif alami', 'aktif buatan', 'pasif buatan', 'pasif alami'],
      'D',
      'Bayi menerima antibodi jadi tanpa membuatnya sendiri.',
      '**Konsep:** Imunitas pasif alami terjadi ketika seseorang memperoleh antibodi siap pakai secara alami dari orang lain, dalam hal ini dari ibu ke bayi.\n\n**Analisis:** Antibodi IgG dari ibu dapat menembus plasenta dan masuk ke sirkulasi janin, sedangkan antibodi IgA juga terdapat dalam kolostrum dan ASI. Bayi menerima antibodi tersebut tanpa harus membentuknya sendiri sehingga kekebalannya bersifat pasif dan berlangsung sementara. Imunitas aktif alami timbul setelah infeksi, imunitas aktif buatan berasal dari vaksinasi, dan imunitas pasif buatan berasal dari suntikan antibodi atau antitoksin.\n\n**Kesimpulan:** Antibodi yang diperoleh bayi dari ibunya melalui plasenta dan ASI merupakan contoh imunitas pasif alami.'
    ),
    sedang(
      'Vaksin campak memberikan perlindungan karena...',
      ['mengandung antibodi siap pakai yang langsung menetralkan virus', 'mengandung antigen yang dilemahkan atau dimatikan sehingga memicu pembentukan antibodi dan sel memori', 'membunuh virus campak secara langsung dalam darah', 'menggantikan fungsi limfosit T helper'],
      'B',
      'Vaksin melatih sistem imun, bukan memberi antibodi.',
      '**Konsep:** Vaksin bekerja dengan memberikan antigen yang sudah dilemahkan atau dimatikan agar sistem imun membentuk antibodi dan sel memori tanpa menimbulkan penyakit.\n\n**Analisis:** Antigen dalam vaksin dipresentasikan kepada limfosit T helper yang kemudian mengaktifkan limfosit B. Limfosit B berdiferensiasi menjadi sel plasma penghasil antibodi dan sel memori. Ketika virus campak yang sesungguhnya menginfeksi tubuh, sel memori segera mengenali antigen tersebut dan memicu respons sekunder yang lebih cepat dan lebih kuat. Vaksin tidak memberi antibodi siap pakai (itu ciri imunisasi pasif) dan tidak membunuh virus secara langsung.\n\n**Kesimpulan:** Vaksin campak melindungi karena mengandung antigen yang dilemahkan atau dimatikan sehingga memicu pembentukan antibodi dan sel memori.'
    ),
    sedang(
      'Human Immunodeficiency Virus (HIV) melemahkan sistem imun dengan cara menyerang...',
      ['limfosit T helper (CD4)', 'eritrosit', 'trombosit', 'neutrofil'],
      'A',
      'Sel ini mengoordinasikan respons imun spesifik.',
      '**Konsep:** HIV melemahkan sistem kekebalan tubuh dengan menginfeksi dan menghancurkan limfosit T helper (CD4).\n\n**Analisis:** HIV mengenali reseptor CD4 pada limfosit T helper dan ikut menggunakan koreseptor untuk masuk ke dalam sel. Virus kemudian bereplikasi dan membunuh sel tersebut. Karena limfosit T helper berperan mengoordinasikan aktivasi limfosit B, limfosit T sitotoksik, dan makrofag, jumlahnya yang terus menurun membuat respons imun spesifik melemah. Akibatnya penderita mudah terkena infeksi oportunistik, kondisi yang disebut AIDS. HIV tidak menyerang eritrosit, trombosit, maupun neutrofil sebagai sel target utama.\n\n**Kesimpulan:** HIV melemahkan sistem imun dengan menyerang limfosit T helper (CD4).'
    ),
    sedang(
      'Satu spermatogonium yang menyelesaikan spermatogenesis menghasilkan...',
      ['1 sperma haploid', '2 sperma diploid', '4 sperma haploid', '4 sperma diploid'],
      'C',
      'Meiosis menghasilkan empat sel haploid.',
      '**Konsep:** Spermatogenesis adalah proses pembentukan sperma dari spermatogonium melalui mitosis, meiosis, dan diferensiasi.\n\n**Analisis:** Spermatogonium (2n) tumbuh menjadi spermatosit primer (2n). Meiosis I menghasilkan dua spermatosit sekunder yang haploid (n), lalu meiosis II menghasilkan empat spermatid haploid (n). Keempat spermatid berdiferensiasi menjadi empat spermatozoa haploid yang fungsional. Jadi setiap satu spermatogonium yang menyelesaikan spermatogenesis menghasilkan 4 sperma haploid, bukan 1 atau 2 sperma diploid.\n\n**Kesimpulan:** Satu spermatogonium menghasilkan 4 sperma haploid.'
    ),
    sedang(
      'Satu oogonium yang menyelesaikan oogenesis menghasilkan...',
      ['4 ovum fungsional', '2 ovum fungsional', '3 ovum dan 1 badan polar', '1 ovum fungsional dan 3 badan polar'],
      'D',
      'Pembelahan sitoplasma pada oogenesis tidak seimbang.',
      '**Konsep:** Oogenesis adalah pembentukan ovum dari oogonium melalui meiosis dengan pembelahan sitoplasma yang tidak seimbang.\n\n**Analisis:** Oogonium (2n) berkembang menjadi oosit primer (2n). Meiosis I dengan sitokinesis tidak seimbang menghasilkan satu oosit sekunder (n) yang besar dan satu badan polar pertama yang kecil. Meiosis II kembali membelah tidak seimbang sehingga menghasilkan satu ovum fungsional (n) dan satu badan polar kedua. Badan polar pertama juga dapat membelah menjadi dua badan polar, sehingga total terbentuk 1 ovum fungsional dan 3 badan polar yang tidak berfungsi. Berbeda dengan spermatogenesis yang menghasilkan empat gamet fungsional, oogenesis hanya mempertahankan satu sel telur besar yang kaya sitoplasma.\n\n**Kesimpulan:** Satu oogonium yang menyelesaikan oogenesis menghasilkan 1 ovum fungsional dan 3 badan polar.'
    ),
    sedang(
      'Pada siklus menstruasi 28 hari, ovulasi umumnya terjadi sekitar hari ke...',
      ['7', '10', '14', '21'],
      'C',
      'Fase luteal berlangsung sekitar 14 hari.',
      '**Konsep:** Pada siklus menstruasi rata-rata 28 hari, ovulasi terjadi sekitar pertengahan siklus, yaitu sekitar hari ke-14.\n\n**Analisis:** Siklus menstruasi terbagi menjadi fase folikuler dan fase luteal. Fase folikuler berlangsung sekitar 14 hari dan ditandai pematangan folikel serta peningkatan estrogen. Estrogen yang tinggi memicu lonjakan LH sehingga ovulasi terjadi sekitar hari ke-14. Setelah ovulasi, fase luteal berlangsung sekitar 14 hari hingga menstruasi berikutnya. Jadi ovulasi umumnya terjadi sekitar hari ke-14 pada siklus 28 hari.\n\n**Kesimpulan:** Ovulasi pada siklus 28 hari umumnya terjadi sekitar hari ke-14.'
    ),
    tantangan(
      'Pada paparan pertama antigen X respons imun lambat dan lemah, sedangkan pada paparan kedua respons sangat cepat dan kuat. Penyebab utamanya adalah...',
      ['antibodi pasif dari ibu', 'sel memori yang terbentuk setelah paparan pertama', 'meningkatnya jumlah makrofag secara permanen', 'interferon yang tersimpan di plasma'],
      'B',
      'Respons sekunder bergantung pada ingatan imunologis.',
      '**Konsep:** Respons imun sekunder terjadi lebih cepat dan lebih kuat karena adanya sel memori yang terbentuk setelah paparan antigen pertama.\n\n**Analisis:** Pada paparan pertama, limfosit B dan T yang spesifik terhadap antigen X harus mengalami seleksi klon, proliferasi, dan diferensiasi lebih dahulu sehingga respons berlangsung lambat dan lemah. Proses ini juga menghasilkan limfosit B dan T memori berumur panjang. Ketika antigen X masuk untuk kedua kalinya, sel memori langsung mengenali antigen, membelah dengan cepat, dan berdiferensiasi menjadi sel plasma serta sel T efektor dalam jumlah besar, sehingga antibodi diproduksi lebih cepat dan lebih banyak. Pilihan lain tidak tepat karena antibodi pasif dari ibu bukan mekanisme respons sekunder, jumlah makrofag tidak meningkat permanen, dan interferon tidak disimpan di plasma dengan cara demikian.\n\n**Kesimpulan:** Respons cepat dan kuat pada paparan kedua disebabkan oleh sel memori yang terbentuk setelah paparan pertama.'
    ),
    tantangan(
      'Suatu penyakit memiliki bilangan reproduksi dasar R₀ = 5. Persentase minimal populasi yang harus kebal agar kekebalan kelompok tercapai adalah...',
      ['80 persen', '20 persen', '50 persen', '95 persen'],
      'A',
      'Gunakan ambang H = 1 - 1/R₀.',
      '**Diketahui:** Bilangan reproduksi dasar $R_0 = 5$.\n\n**Ditanya:** Persentase minimal populasi yang harus kebal agar kekebalan kelompok (herd immunity) tercapai.\n\n**Langkah Penyelesaian:**\n1. Ambang kekebalan kelompok dihitung dengan rumus:\n$$H = 1 - \\frac{1}{R_0}$$\n2. Substitusi nilai $R_0 = 5$:\n$$H = 1 - \\frac{1}{5} = 1 - 0{,}2 = 0{,}8$$\n3. Ubah bentuk desimal menjadi persen:\n$$H = 0{,}8 \\times 100\\% = 80\\%$$\n\n**Kesimpulan:** Persentase minimal populasi yang harus kebal adalah 80 persen.'
    ),
    tantangan(
      'Seorang wanita memiliki siklus menstruasi 35 hari. Dengan fase luteal yang tetap sekitar 14 hari, ovulasi terjadi sekitar hari ke...',
      ['14', '17', '18', '21'],
      'D',
      'Hari ovulasi = panjang siklus dikurangi panjang fase luteal.',
      '**Diketahui:** Panjang siklus menstruasi = 35 hari dan fase luteal tetap sekitar 14 hari.\n\n**Ditanya:** Perkiraan hari terjadinya ovulasi.\n\n**Langkah Penyelesaian:**\n1. Ovulasi terjadi pada akhir fase folikuler, dan menstruasi berikutnya datang setelah fase luteal selesai, sehingga:\n$$\\text{Hari ovulasi} = \\text{panjang siklus} - \\text{panjang fase luteal}$$\n2. Substitusi angka:\n$$\\text{Hari ovulasi} = 35 - 14 = 21$$\n3. Artinya fase folikuler memanjang menjadi sekitar 21 hari, sedangkan fase luteal tetap 14 hari, sehingga ovulasi terjadi sekitar hari ke-21.\n\n**Kesimpulan:** Ovulasi diperkirakan terjadi sekitar hari ke-21.'
    ),
    tantangan(
      'Di testis terdapat 100 spermatogonium dan di ovarium 100 oogonium. Jika semuanya menyelesaikan gametogenesis, jumlah sperma dan ovum fungsional yang terbentuk adalah...',
      ['400 sperma dan 100 ovum', '100 sperma dan 400 ovum', '400 sperma dan 400 ovum', '100 sperma dan 100 ovum'],
      'A',
      'Satu sel germinal jantan menghasilkan 4 gamet, sedangkan betina 1 gamet fungsional.',
      '**Diketahui:**\n- Jumlah spermatogonium = 100\n- Jumlah oogonium = 100\n- Satu spermatogonium menghasilkan 4 sperma fungsional\n- Satu oogonium menghasilkan 1 ovum fungsional dan 3 badan polar\n\n**Ditanya:** Jumlah sperma dan ovum fungsional yang terbentuk.\n\n**Langkah Penyelesaian:**\n1. Hitung jumlah sperma:\n$$\\text{Sperma} = 100 \\times 4 = 400$$\n2. Hitung jumlah ovum fungsional:\n$$\\text{Ovum fungsional} = 100 \\times 1 = 100$$\n3. Sisa sel dari oogenesis berupa $100 \\times 3 = 300$ badan polar yang tidak berfungsi.\n\n**Kesimpulan:** Terbentuk 400 sperma dan 100 ovum fungsional.'
    ),
    tantangan(
      'Tes kehamilan mendeteksi hormon hCG. Hormon ini dihasilkan oleh...',
      ['kelenjar hipofisis anterior ibu', 'sel-sel trofoblas embrio (calon plasenta) setelah implantasi', 'korpus luteum secara mandiri sebelum pembuahan', 'ovarium sebelum ovulasi'],
      'B',
      'hCG baru muncul setelah implantasi dan mempertahankan korpus luteum.',
      '**Konsep:** Human chorionic gonadotropin (hCG) adalah hormon yang dihasilkan oleh sel-sel trofoblas embrio setelah implantasi dan menjadi dasar tes kehamilan.\n\n**Analisis:** Setelah blastosit menempel dan menanamkan diri di endometrium, sel-sel trofoblas (calon plasenta) mulai memproduksi hCG. Hormon ini masuk ke darah dan diekskresikan melalui urin sehingga dapat dideteksi oleh tes kehamilan. Fungsi utama hCG adalah mempertahankan korpus luteum agar terus menghasilkan progesteron dan estrogen, sehingga endometrium tidak meluruh dan kehamilan dapat berlanjut sampai plasenta mengambil alih fungsi tersebut. Kelenjar hipofisis ibu, korpus luteum sebelum pembuahan, dan ovarium sebelum ovulasi tidak menghasilkan hCG.\n\n**Kesimpulan:** Hormon hCG yang dideteksi tes kehamilan dihasilkan oleh sel-sel trofoblas embrio (calon plasenta) setelah implantasi.'
    )
  ]
});
