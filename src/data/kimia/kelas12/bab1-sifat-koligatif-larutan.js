import { bab, soal } from '../author.js';

export default bab({
  grade: 12,
  number: 1,
  slug: 'sifat-koligatif-larutan',
  title: 'Sifat Koligatif Larutan Elektrolit dan Nonelektrolit',
  element: "Pemahaman Kimia: molalitas, fraksi mol, penurunan tekanan uap, kenaikan titik didih, penurunan titik beku, tekanan osmotik, dan faktor van't Hoff",
  summary: {
    overview: 'Sifat koligatif larutan adalah sifat fisis larutan yang hanya bergantung pada jumlah partikel zat terlarut dan tidak bergantung pada jenis zat terlarutnya. Bab ini membahas satuan konsentrasi molalitas dan fraksi mol, empat sifat koligatif utama—penurunan tekanan uap (Hukum Raoult), kenaikan titik didih, penurunan titik beku, dan tekanan osmotik—perbandingan antara larutan nonelektrolit dan elektrolit melalui faktor van\'t Hoff, pembacaan diagram fase P-T, serta penerapannya dalam industri dan kesehatan.',
    coreConcepts: [
      'Molalitas dan Fraksi Mol: Molalitas ($m$) menyatakan jumlah mol zat terlarut dalam $1\\text{ kg}$ pelarut ($m = \\frac{n}{p(\\text{kg})}$) dan tidak dipengaruhi suhu. Fraksi mol ($X$) menyatakan perbandingan mol suatu komponen terhadap jumlah mol total larutan, dengan $X_{\\text{terlarut}} + X_{\\text{pelarut}} = 1$.',
      'Penurunan Tekanan Uap Menurut Hukum Raoult: Kehadiran zat terlarut yang sukar menguap menghalangi penguapan molekul pelarut di permukaan, sehingga tekanan uap larutan lebih rendah daripada pelarut murni ($P = P^0 \\cdot X_{\\text{pelarut}}$ dan $\\Delta P = P^0 \\cdot X_{\\text{terlarut}}$).',
      'Kenaikan Titik Didih dan Penurunan Titik Beku: Penurunan tekanan uap larutan menyebabkan rentang wujud cair melebar: titik didih larutan naik sebesar $\\Delta T_b = m \\cdot K_b \\cdot i$ dan titik bekunya turun sebesar $\\Delta T_f = m \\cdot K_f \\cdot i$. Pada diagram fase $P$-$T$, kurva larutan bergeser di bawah dan di kiri kurva pelarut murni.',
      'Tekanan Osmotik dan Keseimbangan Cairan: Tekanan osmotik ($\\Pi = M \\cdot R \\cdot T \\cdot i$) adalah tekanan luar minimum yang diperlukan untuk menghentikan aliran pelarut melalui membran semipermeabel dari larutan encer ke larutan pekat. Larutan dengan tekanan osmotik sama disebut isotonik; lebih rendah disebut hipotonik; lebih tinggi disebut hipertonik.',
      "Faktor van't Hoff pada Larutan Elektrolit: Zat elektrolit terionisasi menghasilkan lebih banyak partikel terlarut dibandingkan jumlah mol mula-mulanya. Faktor pengali koligatif dirumuskan $i = 1 + (n - 1)\\alpha$, dengan $n$ jumlah ion per rumus kimia dan $\\alpha$ derajat ionisasi ($\\alpha = 1$ untuk elektrolit kuat; $0 < \\alpha < 1$ untuk elektrolit lemah; $i = 1$ untuk nonelektrolit)."
    ],
    keyFormulas: [
      { label: 'Molalitas & Fraksi Mol', formula: 'm = \\dfrac{\\text{massa}}{M_r} \\times \\dfrac{1000}{p(\\text{g})} \\qquad X_t = \\dfrac{n_t}{n_t + n_p}' },
      { label: 'Penurunan Tekanan Uap', formula: '\\Delta P = P^0 - P = P^0 \\cdot X_t \\qquad P = P^0 \\cdot X_p' },
      { label: 'Titik Didih & Titik Beku', formula: '\\Delta T_b = m \\cdot K_b \\cdot i \\qquad \\Delta T_f = m \\cdot K_f \\cdot i' },
      { label: "Tekanan Osmotik & van't Hoff", formula: '\\Pi = M \\cdot R \\cdot T \\cdot i \\qquad i = 1 + (n - 1)\\alpha' }
    ],
    workedExamples: [
      {
        title: 'Menentukan massa molar zat dari kenaikan titik didih',
        problem: 'Sebanyak $12\\text{ g}$ zat nonelektrolit dilarutkan dalam $250\\text{ g}$ air sehingga larutan mendidih pada $100{,}208^\\circ\\text{C}$. Jika $K_b\\text{ air} = 0{,}52^\\circ\\text{C/m}$, hitunglah massa molar ($M_r$) zat tersebut.',
        solution: '$\\Delta T_b = 100{,}208 - 100 = 0{,}208^\\circ\\text{C}$. Karena nonelektrolit, $i = 1$. Maka $m = \\dfrac{\\Delta T_b}{K_b} = \\dfrac{0{,}208}{0{,}52} = 0{,}4\\text{ m}$. Selanjutnya $0{,}4 = \\dfrac{12}{M_r} \\times \\dfrac{1000}{250} = \\dfrac{48}{M_r}$, sehingga $M_r = \\dfrac{48}{0{,}4} = \\mathbf{120\\text{ g/mol}}$.'
      },
      {
        title: 'Menghitung titik beku larutan elektrolit kuat',
        problem: 'Sebanyak $14{,}2\\text{ g}$ $\\text{Na}_2\\text{SO}_4$ ($M_r = 142$) dilarutkan dalam $500\\text{ g}$ air ($K_f = 1{,}86^\\circ\\text{C/m}$). Jika $\\text{Na}_2\\text{SO}_4$ terionisasi sempurna, tentukan titik beku larutan tersebut.',
        solution: '$\\text{Na}_2\\text{SO}_4 \\longrightarrow 2\\text{Na}^+ + \\text{SO}_4^{2-}$ menghasilkan $n = 3$ ion. Karena terionisasi sempurna ($\\alpha = 1$), maka $i = 3$. Molalitas $m = \\dfrac{14{,}2}{142} \\times \\dfrac{1000}{500} = 0{,}2\\text{ m}$. Penurunan titik beku $\\Delta T_f = 0{,}2 \\times 1{,}86 \\times 3 = 1{,}116^\\circ\\text{C}$, sehingga titik beku larutan $T_f = 0 - 1{,}116 = \\mathbf{-1{,}116^\\circ\\text{C}}$.'
      },
      {
        title: 'Menghitung tekanan osmotik dan kesetaraan isotonik',
        problem: 'Hitung tekanan osmotik larutan urea $0{,}2\\text{ M}$ pada suhu $27^\\circ\\text{C}$ ($R = 0{,}082\\text{ L}\\cdot\\text{atm}\\cdot\\text{mol}^{-1}\\text{K}^{-1}$), dan tentukan konsentrasi larutan $\\text{NaCl}$ ($\\alpha = 1$) yang isotonik dengannya.',
        solution: '$T = 27 + 273 = 300\\text{ K}$. Untuk urea ($i = 1$), $\\Pi = 0{,}2 \\times 0{,}082 \\times 300 \\times 1 = \\mathbf{4{,}92\\text{ atm}}$. Agar isotonik, $(M \\cdot i)_{\\text{NaCl}} = (M \\cdot i)_{\\text{urea}}$. Karena $i_{\\text{NaCl}} = 2$, diperoleh $M_{\\text{NaCl}} \\times 2 = 0{,}2 \\implies M_{\\text{NaCl}} = \\mathbf{0{,}1\\text{ M}}$.'
      }
    ],
    misconceptions: [
      'Menyamakan rumus molaritas ($M$, per liter larutan) dengan molalitas ($m$, per kilogram pelarut). Untuk $\\Delta T_b$ dan $\\Delta T_f$ digunakan molalitas ($m$), sedangkan untuk $\\Pi$ digunakan molaritas ($M$).',
      'Lupa mengalikan faktor van\'t Hoff ($i$) pada larutan elektrolit, atau keliru menghitung $n$ dengan memecah ion poliatomik (misalnya $\\text{Na}_2\\text{SO}_4$ memiliki $n = 3$, bukan $7$).',
      'Menganggap penurunan tekanan uap $\\Delta P$ dihitung memakai fraksi mol pelarut ($X_p$), padahal $\\Delta P = P^0 X_{\\text{terlarut}}$ sedangkan tekanan uap larutan $P = P^0 X_{\\text{pelarut}}$.',
      'Menyangka titik beku larutan lebih tinggi daripada titik beku pelarut murni; seharusnya titik beku justru turun ($T_f = T_f^0 - \\Delta T_f$, misalnya menjadi negatif pada pelarut air).'
    ],
    tutorTip: 'Saat membandingkan sifat koligatif beberapa larutan dengan konsentrasi setara, cukup bandingkan hasil kali konsentrasi dan jumlah partikel ($m \\cdot i$ atau $M \\cdot i$). Semakin besar nilainya, semakin besar $\\Delta P$, $\\Delta T_b$, $\\Delta T_f$, dan $\\Pi$, sehingga titik didih makin tinggi tetapi titik beku dan tekanan uap makin rendah.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Pernyataan yang paling tepat mengenai sifat koligatif larutan adalah sifat larutan yang hanya bergantung pada...',
      options: [
        'jenis zat terlarut dan jenis pelarut yang digunakan',
        'jumlah partikel zat terlarut dalam larutan',
        'massa molekul relatif ($M_r$) zat terlarut',
        'derajat keasaman ($\\text{pH}$) larutan yang terbentuk'
      ],
      answer: 'B',
      hint: 'Ingat kata kunci "koligatif" yang merujuk pada kumpulan atau banyaknya partikel.',
      solution: '**Konsep:** Sifat koligatif larutan adalah sifat fisik larutan yang besarnya hanya bergantung pada **jumlah partikel zat terlarut** (molekul atau ion) dalam sejumlah tertentu pelarut, bukan pada jenis atau sifat kimia zat terlarutnya. Contohnya penurunan tekanan uap, kenaikan titik didih, penurunan titik beku, dan tekanan osmotik.\n\n**Analisis:** Karena yang menentukan adalah banyaknya partikel, larutan elektrolit dengan jumlah ion lebih banyak akan memberikan efek koligatif lebih besar daripada larutan nonelektrolit pada konsentrasi sama. Jenis zat, massa molekul relatif, dan pH tidak menjadi penentu utama selama jumlah partikelnya sama.\n\n**Kesimpulan:** Pernyataan yang paling tepat adalah sifat koligatif bergantung pada jumlah partikel zat terlarut dalam larutan.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebanyak $18\\text{ g}$ glukosa ($M_r = 180$) dilarutkan dalam $250\\text{ g}$ air. Molalitas larutan glukosa tersebut adalah...',
      options: [
        '$0{,}4\\text{ m}$',
        '$0{,}2\\text{ m}$',
        '$0{,}5\\text{ m}$',
        '$0{,}8\\text{ m}$'
      ],
      answer: 'A',
      hint: 'Gunakan rumus $m = \\dfrac{\\text{massa}}{M_r} \\times \\dfrac{1000}{p(\\text{g})}$.',
      solution: '**Diketahui:**\n- Massa glukosa $= 18\\text{ g}$\n- $M_r$ glukosa $= 180\\text{ g/mol}$\n- Massa air (pelarut) $= 250\\text{ g} = 0{,}25\\text{ kg}$\n\n**Ditanya:** Molalitas larutan glukosa ($m$).\n\n**Langkah Penyelesaian:**\n1. Hitung mol glukosa:\n$$n = \\frac{\\text{massa}}{M_r} = \\frac{18}{180} = 0{,}1\\text{ mol}$$\n2. Gunakan rumus molalitas, yaitu mol zat terlarut per kilogram pelarut:\n$$m = \\frac{n}{p(\\text{kg})} = \\frac{0{,}1}{0{,}25} = 0{,}4\\text{ m}$$\n\n**Kesimpulan:** Molalitas larutan glukosa tersebut adalah $0{,}4\\text{ m}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebanyak $1\\text{ mol}$ urea dilarutkan ke dalam $162\\text{ g}$ air ($M_r\\text{ air} = 18$). Fraksi mol urea dalam larutan tersebut adalah...',
      options: [
        '$0{,}09$',
        '$0{,}11$',
        '$0{,}90$',
        '$0{,}10$'
      ],
      answer: 'D',
      hint: 'Hitung mol air terlebih dahulu, lalu bagi mol urea dengan jumlah mol total.',
      solution: '**Diketahui:**\n- Mol urea $= 1\\text{ mol}$\n- Massa air $= 162\\text{ g}$\n- $M_r$ air $= 18\\text{ g/mol}$\n\n**Ditanya:** Fraksi mol urea ($X_{\\text{urea}}$).\n\n**Langkah Penyelesaian:**\n1. Hitung mol pelarut (air):\n$$n_{\\text{air}} = \\frac{162}{18} = 9\\text{ mol}$$\n2. Jumlah mol total dalam larutan:\n$$n_{\\text{total}} = n_{\\text{urea}} + n_{\\text{air}} = 1 + 9 = 10\\text{ mol}$$\n3. Hitung fraksi mol urea:\n$$X_{\\text{urea}} = \\frac{n_{\\text{urea}}}{n_{\\text{total}}} = \\frac{1}{10} = 0{,}10$$\n\n**Kesimpulan:** Fraksi mol urea dalam larutan adalah $0{,}10$ (sedangkan fraksi mol air $= 0{,}90$).\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Penerapan sifat koligatif berupa penurunan titik beku dalam kehidupan sehari-hari ditunjukkan oleh peristiwa...',
      options: [
        'penyerapan air oleh akar tanaman melalui membran sel',
        'penggunaan cairan infus yang isotonik dengan sel darah',
        'penaburan garam dapur di jalan raya bersalju pada musim dingin',
        'desalinasi air laut menjadi air tawar melalui osmosis balik'
      ],
      answer: 'C',
      hint: 'Garam yang larut dalam lelehan es menurunkan titik beku air sehingga es mencair di bawah $0^\\circ\\text{C}$.',
      solution: '**Konsep:** Penurunan titik beku adalah sifat koligatif: zat terlarut menurunkan titik beku pelarut sehingga larutan memiliki titik beku lebih rendah daripada pelarut murninya.\n\n**Analisis:** Penaburan garam dapur di jalan bersalju membuat garam larut dalam lapisan air/es dan membentuk larutan dengan titik beku di bawah $0^\\circ\\text{C}$. Akibatnya es mencair meskipun suhu lingkungan belum melewati $0^\\circ\\text{C}$. Peristiwa penyerapan air oleh akar, penggunaan cairan infus isotonik, dan desalinasi osmosis balik berkaitan dengan peristiwa osmosis/tekanan osmotik, bukan penurunan titik beku.\n\n**Kesimpulan:** Penerapan penurunan titik beku ditunjukkan oleh penaburan garam dapur di jalan raya bersalju.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Jika kalsium klorida ($\\text{CaCl}_2$) dilarutkan dalam air dan terionisasi sempurna ($\\alpha = 1$), nilai faktor van\'t Hoff ($i$) larutan tersebut adalah...',
      options: [
        '$3$',
        '$2$',
        '$4$',
        '$1$'
      ],
      answer: 'A',
      hint: 'Tuliskan reaksi ionisasi $\\text{CaCl}_2$ untuk mengetahui jumlah total ion ($n$).',
      solution: '**Diketahui:** $\\text{CaCl}_2$ terionisasi sempurna dengan derajat ionisasi $\\alpha = 1$.\n\n**Ditanya:** Faktor van\'t Hoff ($i$).\n\n**Langkah Penyelesaian:**\n1. Tuliskan reaksi ionisasi $\\text{CaCl}_2$:\n$$\\text{CaCl}_2(aq) \\rightarrow \\text{Ca}^{2+}(aq) + 2\\text{Cl}^-(aq)$$\n2. Jumlah ion yang dihasilkan ($n$) adalah $1 + 2 = 3$.\n3. Gunakan rumus faktor van\'t Hoff:\n$$i = 1 + (n - 1)\\alpha = 1 + (3 - 1)(1) = 3$$\n\n**Kesimpulan:** Karena terionisasi sempurna menjadi $3$ ion, faktor van\'t Hoff larutan $\\text{CaCl}_2$ adalah $3$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebanyak $30\\text{ g}$ urea ($M_r = 60$) dilarutkan dalam $81\\text{ g}$ air ($M_r = 18$) pada suhu $25^\\circ\\text{C}$. Jika tekanan uap jenuh air murni pada suhu tersebut $25\\text{ mmHg}$, tekanan uap jenuh larutan adalah...',
      options: [
        '$2{,}5\\text{ mmHg}$',
        '$20{,}0\\text{ mmHg}$',
        '$22{,}5\\text{ mmHg}$',
        '$24{,}0\\text{ mmHg}$'
      ],
      answer: 'C',
      hint: 'Tekanan uap larutan dihitung dengan $P = P^0 \\cdot X_{\\text{pelarut}}$.',
      solution: '**Diketahui:**\n- Massa urea $= 30\\text{ g}$, $M_r$ urea $= 60\\text{ g/mol}$\n- Massa air $= 81\\text{ g}$, $M_r$ air $= 18\\text{ g/mol}$\n- Tekanan uap jenuh air murni $P^0 = 25\\text{ mmHg}$\n\n**Ditanya:** Tekanan uap jenuh larutan ($P$).\n\n**Langkah Penyelesaian:**\n1. Hitung mol masing-masing komponen:\n$$n_{\\text{urea}} = \\frac{30}{60} = 0{,}5\\text{ mol}, \\qquad n_{\\text{air}} = \\frac{81}{18} = 4{,}5\\text{ mol}$$\n2. Fraksi mol pelarut (air):\n$$X_{\\text{air}} = \\frac{n_{\\text{air}}}{n_{\\text{urea}} + n_{\\text{air}}} = \\frac{4{,}5}{0{,}5 + 4{,}5} = 0{,}9$$\n3. Menurut Hukum Raoult:\n$$P = P^0 \\cdot X_{\\text{air}} = 25 \\times 0{,}9 = 22{,}5\\text{ mmHg}$$\n\n**Kesimpulan:** Tekanan uap jenuh larutan adalah $22{,}5\\text{ mmHg}$ (turun sebesar $2{,}5\\text{ mmHg}$ dari air murni).\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebanyak $9\\text{ g}$ suatu zat nonelektrolit dilarutkan ke dalam $200\\text{ g}$ air. Larutan mendidih pada suhu $100{,}13^\\circ\\text{C}$ pada tekanan $1\\text{ atm}$ ($K_b\\text{ air} = 0{,}52^\\circ\\text{C/m}$). Massa molar zat tersebut adalah...',
      options: [
        '$90\\text{ g/mol}$',
        '$180\\text{ g/mol}$',
        '$120\\text{ g/mol}$',
        '$342\\text{ g/mol}$'
      ],
      answer: 'B',
      hint: 'Cari molalitas larutan terlebih dahulu dari $\\Delta T_b = m \\cdot K_b$.',
      solution: '**Diketahui:**\n- Massa zat nonelektrolit $= 9\\text{ g}$\n- Massa air $= 200\\text{ g} = 0{,}2\\text{ kg}$\n- Titik didih larutan $= 100{,}13^\\circ\\text{C}$ pada $1\\text{ atm}$, titik didih air murni $= 100^\\circ\\text{C}$\n- $K_b$ air $= 0{,}52^\\circ\\text{C/m}$\n\n**Ditanya:** Massa molar zat ($M_r$).\n\n**Langkah Penyelesaian:**\n1. Hitung kenaikan titik didih:\n$$\\Delta T_b = 100{,}13 - 100 = 0{,}13^\\circ\\text{C}$$\n2. Dari $\\Delta T_b = m \\cdot K_b$, hitung molalitas:\n$$m = \\frac{\\Delta T_b}{K_b} = \\frac{0{,}13}{0{,}52} = 0{,}25\\text{ m}$$\n3. Karena zat nonelektrolit ($i = 1$), gunakan definisi molalitas:\n$$m = \\frac{\\text{massa}}{M_r} \\times \\frac{1000}{p(\\text{g})} \\Rightarrow 0{,}25 = \\frac{9}{M_r} \\times \\frac{1000}{200} = \\frac{45}{M_r}$$\n4. Selesaikan untuk $M_r$:\n$$M_r = \\frac{45}{0{,}25} = 180\\text{ g/mol}$$\n\n**Kesimpulan:** Massa molar zat nonelektrolit tersebut adalah $180\\text{ g/mol}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Larutan asam asetat ($\\text{CH}_3\\text{COOH}$) $0{,}5\\text{ m}$ dalam air ($K_f = 1{,}86^\\circ\\text{C/m}$) mengalami ionisasi sebesar $20\\%$. Titik beku larutan tersebut adalah...',
      options: [
        '$-0{,}930^\\circ\\text{C}$',
        '$+1{,}116^\\circ\\text{C}$',
        '$-1{,}860^\\circ\\text{C}$',
        '$-1{,}116^\\circ\\text{C}$'
      ],
      answer: 'D',
      hint: 'Asam asetat terionisasi menjadi 2 ion ($\\text{H}^+$ dan $\\text{CH}_3\\text{COO}^-$) dengan $\\alpha = 0{,}2$.',
      solution: '**Diketahui:**\n- Molalitas $\\text{CH}_3\\text{COOH} = 0{,}5\\text{ m}$\n- $K_f$ air $= 1{,}86^\\circ\\text{C/m}$\n- Derajat ionisasi $\\alpha = 20\\% = 0{,}2$\n- Asam asetat terionisasi menjadi $2$ ion: $\\text{CH}_3\\text{COOH} \\rightleftharpoons \\text{H}^+ + \\text{CH}_3\\text{COO}^-$\n\n**Ditanya:** Titik beku larutan ($T_f$).\n\n**Langkah Penyelesaian:**\n1. Hitung faktor van\'t Hoff dengan $n = 2$:\n$$i = 1 + (n - 1)\\alpha = 1 + (2 - 1)(0{,}2) = 1{,}2$$\n2. Hitung penurunan titik beku:\n$$\\Delta T_f = m \\cdot K_f \\cdot i = 0{,}5 \\times 1{,}86 \\times 1{,}2 = 1{,}116^\\circ\\text{C}$$\n3. Titik beku larutan:\n$$T_f = 0^\\circ\\text{C} - \\Delta T_f = -1{,}116^\\circ\\text{C}$$\n\n**Kesimpulan:** Titik beku larutan asam asetat tersebut adalah $-1{,}116^\\circ\\text{C}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Tekanan osmotik larutan $\\text{NaCl}$ $0{,}1\\text{ M}$ (terionisasi sempurna) pada suhu $27^\\circ\\text{C}$ ($R = 0{,}082\\text{ L}\\cdot\\text{atm}\\cdot\\text{mol}^{-1}\\text{K}^{-1}$) adalah...',
      options: [
        '$4{,}92\\text{ atm}$',
        '$2{,}46\\text{ atm}$',
        '$0{,}492\\text{ atm}$',
        '$9{,}84\\text{ atm}$'
      ],
      answer: 'A',
      hint: 'Ubah suhu ke Kelvin ($T = 27 + 273$) dan kalikan rumus $\\Pi = M R T i$ dengan $i = 2$.',
      solution: '**Diketahui:**\n- Konsentrasi $\\text{NaCl} = 0{,}1\\text{ M}$\n- Terionisasi sempurna: $\\text{NaCl} \\rightarrow \\text{Na}^+ + \\text{Cl}^-$, sehingga $n = 2$ dan $i = 2$\n- Suhu $= 27^\\circ\\text{C} = 27 + 273 = 300\\text{ K}$\n- $R = 0{,}082\\text{ L}\\cdot\\text{atm}\\cdot\\text{mol}^{-1}\\text{K}^{-1}$\n\n**Ditanya:** Tekanan osmotik larutan ($\\Pi$).\n\n**Langkah Penyelesaian:**\n1. Konversi suhu ke Kelvin dan tentukan $i$:\n$$T = 300\\text{ K}, \\qquad i = 1 + (2 - 1)(1) = 2$$\n2. Gunakan rumus tekanan osmotik larutan elektrolit:\n$$\\Pi = M \\cdot R \\cdot T \\cdot i$$\n3. Substitusi angka:\n$$\\Pi = 0{,}1 \\times 0{,}082 \\times 300 \\times 2 = 4{,}92\\text{ atm}$$\n\n**Kesimpulan:** Tekanan osmotik larutan $\\text{NaCl}$ $0{,}1\\text{ M}$ pada $27^\\circ\\text{C}$ adalah $4{,}92\\text{ atm}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Di antara larutan berair berikut (garam dianggap terionisasi sempurna), larutan yang memiliki titik didih paling tinggi adalah...',
      options: [
        'glukosa $0{,}4\\text{ m}$',
        '$\\text{NaCl}$ $0{,}2\\text{ m}$',
        '$\\text{Na}_2\\text{SO}_4$ $0{,}2\\text{ m}$',
        '$\\text{AlCl}_3$ $0{,}1\\text{ m}$'
      ],
      answer: 'C',
      hint: 'Bandingkan nilai molalitas partikel total ($m \\cdot i$) dari keempat larutan.',
      solution: '**Konsep:** Kenaikan titik didih sebanding dengan molalitas partikel efektif, yaitu $m \\cdot i$ (molalitas dikalikan faktor van\'t Hoff). Semakin besar nilai $m \\cdot i$, semakin tinggi titik didih larutan.\n\n**Analisis:**\n- Glukosa (nonelektrolit, $i = 1$): $0{,}4 \\times 1 = 0{,}4\\text{ m}$\n- $\\text{NaCl}$ ($n = 2$, $i = 2$): $0{,}2 \\times 2 = 0{,}4\\text{ m}$\n- $\\text{Na}_2\\text{SO}_4$ ($n = 3$, $i = 3$): $0{,}2 \\times 3 = 0{,}6\\text{ m}$\n- $\\text{AlCl}_3$ ($n = 4$, $i = 4$): $0{,}1 \\times 4 = 0{,}4\\text{ m}$\n\nNilai $m \\cdot i$ terbesar dimiliki oleh $\\text{Na}_2\\text{SO}_4$ $0{,}2\\text{ m}$, yaitu $0{,}6\\text{ m}$, sehingga kenaikan titik didihnya paling besar.\n\n**Kesimpulan:** Larutan dengan titik didih paling tinggi adalah $\\text{Na}_2\\text{SO}_4$ $0{,}2\\text{ m}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebanyak $11{,}1\\text{ g}$ $\\text{CaCl}_2$ ($M_r = 111$) dilarutkan ke dalam $500\\text{ g}$ air ($K_f = 1{,}86^\\circ\\text{C/m}$). Jika larutan tersebut membeku pada suhu $-1{,}0416^\\circ\\text{C}$, derajat ionisasi $\\text{CaCl}_2$ dalam larutan adalah...',
      options: [
        '$0{,}75$',
        '$0{,}80$',
        '$0{,}85$',
        '$0{,}90$'
      ],
      answer: 'D',
      hint: 'Tentukan nilai $i$ terlebih dahulu dari $\\Delta T_f = m \\cdot K_f \\cdot i$, lalu substitusi ke $i = 1 + (n - 1)\\alpha$.',
      solution: '**Diketahui:**\n- Massa $\\text{CaCl}_2 = 11{,}1\\text{ g}$, $M_r = 111\\text{ g/mol}$\n- Massa air $= 500\\text{ g} = 0{,}5\\text{ kg}$\n- $K_f$ air $= 1{,}86^\\circ\\text{C/m}$\n- Titik beku larutan $= -1{,}0416^\\circ\\text{C}$, sehingga $\\Delta T_f = 1{,}0416^\\circ\\text{C}$\n- $\\text{CaCl}_2$ menghasilkan $n = 3$ ion\n\n**Ditanya:** Derajat ionisasi $\\alpha$.\n\n**Langkah Penyelesaian:**\n1. Hitung molalitas $\\text{CaCl}_2$:\n$$m = \\frac{11{,}1}{111} \\times \\frac{1000}{500} = 0{,}1 \\times 2 = 0{,}2\\text{ m}$$\n2. Hitung faktor van\'t Hoff dari $\\Delta T_f = m \\cdot K_f \\cdot i$:\n$$1{,}0416 = 0{,}2 \\times 1{,}86 \\times i = 0{,}372\\,i \\Rightarrow i = \\frac{1{,}0416}{0{,}372} = 2{,}8$$\n3. Gunakan $i = 1 + (n - 1)\\alpha$ dengan $n = 3$:\n$$2{,}8 = 1 + (3 - 1)\\alpha \\Rightarrow 1{,}8 = 2\\alpha \\Rightarrow \\alpha = 0{,}90$$\n\n**Kesimpulan:** Derajat ionisasi $\\text{CaCl}_2$ dalam larutan tersebut adalah $0{,}90$ (90%).\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Pada suhu yang sama, $500\\text{ mL}$ larutan glukosa ($M_r = 180$) ternyata isotonik dengan $250\\text{ mL}$ larutan $\\text{BaCl}_2$ $0{,}1\\text{ M}$ yang terionisasi sempurna. Massa glukosa yang terlarut dalam larutan tersebut adalah...',
      options: [
        '$18\\text{ g}$',
        '$27\\text{ g}$',
        '$9\\text{ g}$',
        '$54\\text{ g}$'
      ],
      answer: 'B',
      hint: 'Isotonik pada suhu sama berarti $\\Pi_1 = \\Pi_2 \\implies (M \\cdot i)_1 = (M \\cdot i)_2$.',
      solution: '**Diketahui:**\n- Larutan glukosa ($i = 1$) volume $500\\text{ mL} = 0{,}5\\text{ L}$, $M_r = 180\\text{ g/mol}$\n- Larutan $\\text{BaCl}_2$ $0{,}1\\text{ M}$ terionisasi sempurna menjadi $3$ ion ($\\text{Ba}^{2+} + 2\\text{Cl}^-$), sehingga $i = 3$\n- Kedua larutan isotonik pada suhu yang sama\n\n**Ditanya:** Massa glukosa.\n\n**Langkah Penyelesaian:**\n1. Syarat isotonik pada suhu sama adalah tekanan osmotik sama:\n$$\\Pi_{\\text{glukosa}} = \\Pi_{\\text{BaCl}_2} \\Rightarrow (M \\cdot i)_{\\text{glukosa}} = (M \\cdot i)_{\\text{BaCl}_2}$$\n2. Hitung konsentrasi efektif $\\text{BaCl}_2$:\n$$M_{\\text{glukosa}} \\times 1 = 0{,}1 \\times 3 = 0{,}3\\text{ M}$$\n3. Hitung mol glukosa dalam $0{,}5\\text{ L}$:\n$$n = M \\times V = 0{,}3 \\times 0{,}5 = 0{,}15\\text{ mol}$$\n4. Hitung massa glukosa:\n$$\\text{massa} = n \\times M_r = 0{,}15 \\times 180 = 27\\text{ g}$$\n\n**Kesimpulan:** Massa glukosa yang terlarut adalah $27\\text{ g}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Suatu senyawa organik nonelektrolit memiliki rumus empiris $\\text{CH}_2\\text{O}$ ($A_r\\text{ C}=12, \\text{H}=1, \\text{O}=16$). Sebanyak $15\\text{ g}$ senyawa ini dilarutkan dalam air hingga volume $500\\text{ mL}$ pada suhu $27^\\circ\\text{C}$ dan memberikan tekanan osmotik $4{,}1\\text{ atm}$ ($R = 0{,}082\\text{ L}\\cdot\\text{atm}\\cdot\\text{mol}^{-1}\\text{K}^{-1}$). Rumus molekul senyawa tersebut adalah...',
      options: [
        '$\\text{C}_6\\text{H}_{12}\\text{O}_6$',
        '$\\text{C}_3\\text{H}_6\\text{O}_3$',
        '$\\text{C}_4\\text{H}_8\\text{O}_4$',
        '$\\text{C}_2\\text{H}_4\\text{O}_2$'
      ],
      answer: 'A',
      hint: 'Hitung $M_r$ senyawa dari persamaan $\\Pi = \\dfrac{\\text{massa}}{M_r \\cdot V} R T$, lalu bandingkan dengan massa rumus empiris $\\text{CH}_2\\text{O}$.',
      solution: '**Diketahui:**\n- Massa senyawa $= 15\\text{ g}$, volume larutan $= 500\\text{ mL} = 0{,}5\\text{ L}$\n- Suhu $= 27^\\circ\\text{C} = 300\\text{ K}$, $R = 0{,}082\\text{ L}\\cdot\\text{atm}\\cdot\\text{mol}^{-1}\\text{K}^{-1}$\n- Tekanan osmotik $\\Pi = 4{,}1\\text{ atm}$, zat nonelektrolit ($i = 1$)\n- Rumus empiris $\\text{CH}_2\\text{O}$ dengan $A_r$ C $= 12$, H $= 1$, O $= 16$\n\n**Ditanya:** Rumus molekul senyawa.\n\n**Langkah Penyelesaian:**\n1. Dari $\\Pi = \\dfrac{n}{V}RT = \\dfrac{\\text{massa}}{M_r \\cdot V}RT$, hitung $M_r$:\n$$M_r = \\frac{\\text{massa} \\cdot R \\cdot T}{\\Pi \\cdot V} = \\frac{15 \\times 0{,}082 \\times 300}{4{,}1 \\times 0{,}5} = \\frac{369}{2{,}05} = 180\\text{ g/mol}$$\n2. Massa rumus empiris $\\text{CH}_2\\text{O} = 12 + 2(1) + 16 = 30$.\n3. Tentukan kelipatan:\n$$n = \\frac{M_r}{M_r\\text{ empiris}} = \\frac{180}{30} = 6$$\n4. Kalikan rumus empiris dengan $6$:\n$$\\text{C}_6\\text{H}_{12}\\text{O}_6$$\n\n**Kesimpulan:** Rumus molekul senyawa tersebut adalah $\\text{C}_6\\text{H}_{12}\\text{O}_6$ (glukosa).\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah larutan zat nonelektrolit dalam air ($M_r = 18$, $K_f = 1{,}86^\\circ\\text{C/m}$) menyebabkan tekanan uap jenuh air turun dari $25{,}9\\text{ mmHg}$ menjadi $25{,}0\\text{ mmHg}$. Penurunan titik beku larutan tersebut adalah...',
      options: [
        '$1{,}86^\\circ\\text{C}$',
        '$2{,}79^\\circ\\text{C}$',
        '$3{,}72^\\circ\\text{C}$',
        '$5{,}58^\\circ\\text{C}$'
      ],
      answer: 'C',
      hint: 'Dari perbandingan $\\dfrac{n_t}{n_p} = \\dfrac{\\Delta P}{P}$, ubah $n_p$ menjadi massa air dalam kilogram untuk memperoleh molalitas.',
      solution: '**Diketahui:**\n- $P^0 = 25{,}9\\text{ mmHg}$, $P = 25{,}0\\text{ mmHg}$, sehingga $\\Delta P = 0{,}9\\text{ mmHg}$\n- Zat nonelektrolit ($i = 1$), $M_r$ air $= 18$, $K_f = 1{,}86^\\circ\\text{C/m}$\n\n**Ditanya:** Penurunan titik beku larutan ($\\Delta T_f$).\n\n**Langkah Penyelesaian:**\n1. Menurut Hukum Raoult:\n$$X_t = \\frac{\\Delta P}{P^0} = \\frac{0{,}9}{25{,}9} = \\frac{9}{259}, \\qquad X_p = 1 - \\frac{9}{259} = \\frac{250}{259}$$\n2. Perbandingan mol zat terlarut dan pelarut:\n$$\\frac{n_t}{n_p} = \\frac{X_t}{X_p} = \\frac{9}{250}$$\n3. Dalam $1\\text{ kg}$ air, $n_p = \\dfrac{1000}{18}\\text{ mol}$, sehingga molalitas:\n$$m = \\frac{n_t}{n_p} \\times \\frac{1000}{18} = \\frac{9}{250} \\times \\frac{1000}{18} = 2{,}0\\text{ m}$$\n4. Hitung penurunan titik beku:\n$$\\Delta T_f = m \\cdot K_f \\cdot i = 2{,}0 \\times 1{,}86 \\times 1 = 3{,}72^\\circ\\text{C}$$\n\n**Kesimpulan:** Penurunan titik beku larutan tersebut adalah $3{,}72^\\circ\\text{C}$ (titik beku larutan $-3{,}72^\\circ\\text{C}$).\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebanyak $6\\text{ g}$ urea ($M_r = 60$) dan $5{,}85\\text{ g}$ $\\text{NaCl}$ ($M_r = 58{,}5$, terionisasi sempurna) dilarutkan bersama ke dalam $500\\text{ g}$ air ($K_b = 0{,}52^\\circ\\text{C/m}$). Titik didih larutan campuran tersebut pada tekanan $1\\text{ atm}$ adalah...',
      options: [
        '$100{,}104^\\circ\\text{C}$',
        '$100{,}156^\\circ\\text{C}$',
        '$100{,}208^\\circ\\text{C}$',
        '$100{,}312^\\circ\\text{C}$'
      ],
      answer: 'D',
      hint: 'Sifat koligatif bergantung pada jumlah mol total seluruh partikel terlarut (molekul urea + ion $\\text{Na}^+$ dan $\\text{Cl}^-$).',
      solution: '**Diketahui:**\n- Urea $= 6\\text{ g}$, $M_r = 60\\text{ g/mol}$ (nonelektrolit, $i = 1$)\n- $\\text{NaCl} = 5{,}85\\text{ g}$, $M_r = 58{,}5\\text{ g/mol}$, terionisasi sempurna ($i = 2$)\n- Massa air $= 500\\text{ g} = 0{,}5\\text{ kg}$, $K_b = 0{,}52^\\circ\\text{C/m}$\n\n**Ditanya:** Titik didih larutan campuran.\n\n**Langkah Penyelesaian:**\n1. Hitung mol partikel urea:\n$$n_{\\text{urea}} = \\frac{6}{60} \\times 1 = 0{,}1\\text{ mol}$$\n2. Hitung mol partikel $\\text{NaCl}$ (setiap mol $\\text{NaCl}$ menghasilkan $2$ mol ion):\n$$n_{\\text{NaCl}} = \\frac{5{,}85}{58{,}5} \\times 2 = 0{,}1 \\times 2 = 0{,}2\\text{ mol}$$\n3. Total mol partikel terlarut dan molalitas efektif:\n$$n_{\\text{total}} = 0{,}1 + 0{,}2 = 0{,}3\\text{ mol}, \\qquad m_{\\text{efektif}} = \\frac{0{,}3}{0{,}5} = 0{,}6\\text{ m}$$\n4. Kenaikan titik didih dan titik didih larutan:\n$$\\Delta T_b = m_{\\text{efektif}} \\cdot K_b = 0{,}6 \\times 0{,}52 = 0{,}312^\\circ\\text{C}$$\n$$T_b = 100 + 0{,}312 = 100{,}312^\\circ\\text{C}$$\n\n**Kesimpulan:** Titik didih larutan campuran tersebut pada tekanan $1\\text{ atm}$ adalah $100{,}312^\\circ\\text{C}$.\n\nJawaban: **D**.'
    })
  ]
});
