import { bab, soal } from '../author.js';

export default bab({
  grade: 11,
  number: 2,
  slug: 'termokimia',
  title: 'Termokimia dan Perubahan Entalpi',
  element: 'Pemahaman Kimia: reaksi eksoterm-endoterm, kalorimetri, Hukum Hess, entalpi pembentukan standar, dan energi ikatan',
  summary: {
    overview: 'Termokimia mempelajari perubahan energi kalor yang menyertai reaksi kimia dan perubahan fasa pada tekanan tetap sebagai perubahan entalpi (Delta H). Bab ini membahas pembedaan sistem dan lingkungan pada reaksi eksoterm dan endoterm, penulisan persamaan termokimia serta jenis entalpi standar, pengukuran kalor reaksi dengan kalorimetri, serta perhitungan perubahan entalpi secara tidak langsung melalui Hukum Hess, data entalpi pembentukan standar, dan energi ikatan rata-rata.',
    coreConcepts: [
      'Sistem, Lingkungan, Reaksi Eksoterm dan Endoterm: Sistem adalah bagian yang menjadi pusat pengamatan (pereaksi dan produk), sedangkan lingkungan adalah segala sesuatu di luar sistem (pelarut, wadah, udara). Pada reaksi eksoterm, sistem melepas kalor ke lingkungan sehingga suhu lingkungan naik dan $\\Delta H = H_{\\text{produk}} - H_{\\text{reaktan}} < 0$. Pada reaksi endoterm, sistem menyerap kalor dari lingkungan sehingga suhu lingkungan turun dan $\\Delta H > 0$.',
      'Persamaan Termokimia dan Entalpi Standar: Persamaan termokimia mencantumkan koefisien stoikiometri, wujud zat ($s, l, g, aq$), dan nilai $\\Delta H$. Jika koefisien reaksi dikali $k$, nilai $\\Delta H$ ikut dikali $k$; jika reaksi dibalik, tanda $\\Delta H$ berubah berlawanan. Jenis entalpi standar ($25^\\circ\\text{C}, 1\\text{ atm}$) meliputi entalpi pembentukan standar ($\\Delta H^\\circ_f$, membentuk $1\\text{ mol}$ senyawa dari unsur stabilnya), penguraian standar ($\\Delta H^\\circ_d$), dan pembakaran standar ($\\Delta H^\\circ_c$).',
      'Kalorimetri dan Perhitungan Kalor Reaksi: Pada tekanan tetap, kalor reaksi sama dengan perubahan entalpi ($q_p = \\Delta H$). Energi kalor yang diserap atau dilepaskan larutan dan kalorimeter dihitung dari $q_{\\text{larutan}} = m\\,c\\,\\Delta T$ dan $q_{\\text{kal}} = C_{\\text{kal}}\\,\\Delta T$. Berdasarkan hukum kekekalan energi, $q_{\\text{reaksi}} = -(q_{\\text{larutan}} + q_{\\text{kal}})$, lalu entalpi molar diperoleh dengan membagi $q_{\\text{reaksi}}$ oleh jumlah mol zat bereaksi ($\\Delta H = q_{\\text{reaksi}} / n$).',
      'Hukum Hess dan Entalpi Pembentukan Standar: Menurut Hukum Hess, perubahan entalpi reaksi tidak bergantung pada lintasan atau jumlah tahap reaksi, melainkan hanya pada keadaan awal dan akhir. Dengan demikian, beberapa persamaan reaksi dapat dibalik, dikalikan, dan dijumlahkan untuk memperoleh reaksi target. Secara umum dari data pembentukan standar berlaku $\\Delta H_{\\text{reaksi}} = \\sum n\\,\\Delta H^\\circ_{f,\\text{produk}} - \\sum m\\,\\Delta H^\\circ_{f,\\text{reaktan}}$, dengan $\\Delta H^\\circ_f$ unsur bebas stabil bernilai nol.',
      'Energi Ikatan Rata-Rata: Reaksi kimia dapat dipandang sebagai pemutusan ikatan pada reaktan (memerlukan energi, endoterm) diikuti pembentukan ikatan baru pada produk (melepaskan energi, eksoterm). Nilai perubahan entalpi reaksi dalam fasa gas dapat diperkirakan menggunakan energi ikatan rata-rata melalui persamaan $\\Delta H_{\\text{reaksi}} = \\sum E_{\\text{ikatan putus (reaktan)}} - \\sum E_{\\text{ikatan terbentuk (produk)}}$.'
    ],
    keyFormulas: [
      { label: 'Kalorimetri pada tekanan tetap', formula: 'q_{\\text{reaksi}} = -\\left(m\\,c\\,\\Delta T + C_{\\text{kal}}\\,\\Delta T\\right) \\qquad \\Delta H = \\dfrac{q_{\\text{reaksi}}}{n}' },
      { label: 'Entalpi dari data pembentukan standar', formula: '\\Delta H_{\\text{reaksi}} = \\sum n\\,\\Delta H^\\circ_{f,\\text{produk}} - \\sum m\\,\\Delta H^\\circ_{f,\\text{reaktan}}' },
      { label: 'Entalpi dari energi ikatan rata-rata', formula: '\\Delta H_{\\text{reaksi}} = \\sum E_{\\text{pemutusan (reaktan)}} - \\sum E_{\\text{pembentukan (produk)}}' }
    ],
    workedExamples: [
      {
        title: 'Menentukan entalpi netralisasi dengan kalorimetri',
        problem: 'Sebanyak $50\\text{ mL}$ $\\text{HCl}\\ 1\\text{ M}$ dicampurkan dengan $50\\text{ mL}$ $\\text{NaOH}\\ 1\\text{ M}$ dalam kalorimeter sederhana ($C_{\\text{kal}} = 0$). Suhu awal $25{,}0^\\circ\\text{C}$ naik menjadi $31{,}5^\\circ\\text{C}$. Jika $\\rho = 1\\text{ g/mL}$ dan $c = 4{,}2\\text{ J/(g}\\cdot^\\circ\\text{C)}$, tentukan $\\Delta H$ netralisasi per mol air.',
        solution: 'Massa total larutan $m = (50 + 50)\\text{ mL} \\times 1\\text{ g/mL} = 100\\text{ g}$, dengan $\\Delta T = 31{,}5 - 25{,}0 = 6{,}5^\\circ\\text{C}$. Kalor yang diserap larutan $q_{\\text{larutan}} = 100 \\times 4{,}2 \\times 6{,}5 = 2730\\text{ J} = 2{,}73\\text{ kJ}$, sehingga $q_{\\text{reaksi}} = -2{,}73\\text{ kJ}$. Jumlah mol $\\text{H}_2\\text{O}$ yang terbentuk $= 0{,}05\\text{ L} \\times 1\\text{ M} = 0{,}05\\text{ mol}$. Maka $\\Delta H = \\frac{-2{,}73\\text{ kJ}}{0{,}05\\text{ mol}} = -54{,}6\\text{ kJ/mol}$.'
      },
      {
        title: 'Menghitung perubahan entalpi dengan Hukum Hess',
        problem: 'Diketahui $\\text{C}(s) + \\text{O}_2(g) \\longrightarrow \\text{CO}_2(g)\\ (\\Delta H = -394\\text{ kJ})$ dan $\\text{CO}(g) + \\frac{1}{2}\\text{O}_2(g) \\longrightarrow \\text{CO}_2(g)\\ (\\Delta H = -283\\text{ kJ})$. Hitung $\\Delta H$ reaksi $\\text{C}(s) + \\frac{1}{2}\\text{O}_2(g) \\longrightarrow \\text{CO}(g)$.',
        solution: 'Reaksi pertama dipertahankan ($\\Delta H_1 = -394\\text{ kJ}$), sedangkan reaksi kedua dibalik agar $\\text{CO}(g)$ berada di sisi produk ($\\Delta H_2 = +283\\text{ kJ}$). Penjumlahan kedua reaksi mengeliminasi $\\text{CO}_2(g)$ dan $\\frac{1}{2}\\text{O}_2(g)$, sehingga menghasilkan $\\Delta H = -394 + 283 = -111\\text{ kJ}$.'
      },
      {
        title: 'Menghitung perubahan entalpi dari data energi ikatan',
        problem: 'Hitung $\\Delta H$ reaksi $\\text{H}_2(g) + \\text{Cl}_2(g) \\longrightarrow 2\\text{HCl}(g)$ jika diketahui $E_{\\text{H}-\\text{H}} = 436\\text{ kJ/mol}$, $E_{\\text{Cl}-\\text{Cl}} = 242\\text{ kJ/mol}$, dan $E_{\\text{H}-\\text{Cl}} = 431\\text{ kJ/mol}$.',
        solution: 'Energi pemutusan ikatan reaktan $= 1(436) + 1(242) = 678\\text{ kJ}$. Energi pembentukan ikatan produk $= 2(431) = 862\\text{ kJ}$. Jadi $\\Delta H = 678 - 862 = -184\\text{ kJ}$.'
      }
    ],
    misconceptions: [
      'Mengira reaksi yang membuat gelas reaksi terasa panas adalah reaksi endoterm, padahal rasa panas menunjukkan kalor dilepas dari sistem reaksi ke lingkungan (termometer dan tangan) sehingga tergolong eksoterm ($\\Delta H < 0$).',
      'Membalik rumus energi ikatan menjadi produk dikurangi reaktan seperti rumus $\\Delta H^\\circ_f$. Pada $\\Delta H^\\circ_f$ rumusnya $\\text{produk} - \\text{reaktan}$, sedangkan pada energi ikatan rumusnya $\\text{reaktan (putus)} - \\text{produk (terbentuk)}$.',
      'Lupa membagi nilai $q_{\\text{reaksi}}$ dengan jumlah mol zat yang bereaksi ketika melaporkan entalpi molar ($\\text{kJ/mol}$).'
    ],
    tutorTip: 'Ingat pasangan tanda berlawanan antara kalor dan entalpi: jika termometer naik ($\\Delta T > 0$), reaksi melepas kalor (eksoterm, $\\Delta H$ negatif). Selain itu, hafalkan perbedaan dua rumus selisih: $\\Delta H^\\circ_f$ pakai "Kanan kurang Kiri", sedangkan Energi Ikatan pakai "Kiri kurang Kanan" (Putus kurang Bentuk).'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Ketika serbuk urea dilarutkan ke dalam gelas kimia berisi air, dinding gelas terasa dingin dan suhu air pada termometer turun. Berdasarkan pengamatan tersebut, pelarutan urea tergolong...',
      options: [
        'reaksi eksoterm karena sistem melepaskan kalor ke lingkungan dengan $\\Delta H < 0$',
        'reaksi eksoterm karena suhu lingkungan meningkat akibat pelepasan energi',
        'reaksi endoterm karena sistem menyerap kalor dari lingkungan dengan $\\Delta H > 0$',
        'reaksi endoterm karena sistem melepaskan kalor ke udara sekitar dengan $\\Delta H < 0$'
      ],
      answer: 'C',
      hint: 'Air dan gelas kimia berperan sebagai lingkungan; turunnya suhu lingkungan menandakan kalor berpindah masuk ke dalam sistem.',
      solution: '**Diketahui:** Serbuk urea dilarutkan dalam air; dinding gelas kimia terasa dingin dan suhu air turun.\n\n**Ditanya:** Jenis reaksi berdasarkan arah perpindahan kalor dan tanda $\\Delta H$.\n\n**Langkah Penyelesaian:**\n1. Dalam proses pelarutan, air beserta gelas kimia berperan sebagai lingkungan, sedangkan campuran urea dan air merupakan sistem.\n2. Suhu air (lingkungan) turun menunjukkan lingkungan melepaskan kalor, yang berarti kalor berpindah dari lingkungan ke dalam sistem.\n3. Reaksi yang menyerap kalor dari lingkungan disebut reaksi endoterm. Energi sistem bertambah sehingga entalpi produk lebih tinggi daripada reaktan dan $\\Delta H = H_{\\text{produk}} - H_{\\text{reaktan}} > 0$.\n\n**Kesimpulan:** Pelarutan urea tergolong reaksi endoterm karena sistem menyerap kalor dari lingkungan dengan $\\Delta H > 0$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Persamaan termokimia yang tepat untuk menyatakan entalpi pembentukan standar ($\\Delta H^\\circ_f$) gas amonia adalah...',
      options: [
        '$\\frac{1}{2}\\text{N}_2(g) + \\frac{3}{2}\\text{H}_2(g) \\longrightarrow \\text{NH}_3(g) \\quad \\Delta H^\\circ = -46\\text{ kJ}$',
        '$\\text{N}_2(g) + 3\\text{H}_2(g) \\longrightarrow 2\\text{NH}_3(g) \\quad \\Delta H^\\circ = -92\\text{ kJ}$',
        '$\\text{N}(g) + 3\\text{H}(g) \\longrightarrow \\text{NH}_3(g) \\quad \\Delta H^\\circ = -1170\\text{ kJ}$',
        '$\\text{NH}_3(g) \\longrightarrow \\frac{1}{2}\\text{N}_2(g) + \\frac{3}{2}\\text{H}_2(g) \\quad \\Delta H^\\circ = +46\\text{ kJ}$'
      ],
      answer: 'A',
      hint: 'Entalpi pembentukan standar selalu didefinisikan untuk pembentukan tepat $1\\text{ mol}$ senyawa dari unsur-unsur bebasnya dalam wujud standar.',
      solution: '**Konsep:** Entalpi pembentukan standar ($\\Delta H^\\circ_f$) adalah perubahan entalpi pembentukan tepat $1\\text{ mol}$ senyawa dari unsur-unsur bebasnya dalam wujud paling stabil pada keadaan standar ($25^\\circ\\text{C}$, $1\\text{ atm}$).\n\n**Analisis:** Pembentukan $\\text{NH}_3(g)$ harus berasal dari unsur bebas stabilnya, yaitu $\\text{N}_2(g)$ dan $\\text{H}_2(g)$, dan jumlah $\\text{NH}_3$ yang terbentuk harus tepat $1\\text{ mol}$. Persamaan $\\frac{1}{2}\\text{N}_2(g) + \\frac{3}{2}\\text{H}_2(g) \\longrightarrow \\text{NH}_3(g)$ memenuhi kedua syarat tersebut sehingga $\\Delta H^\\circ$ reaksi ini sama dengan $\\Delta H^\\circ_f$ gas amonia. Persamaan yang menghasilkan $2\\text{NH}_3$ menyatakan pembentukan $2\\text{ mol}$; persamaan dari atom N dan H bebas bukan dari unsur stabil berwujud gas diatomik; sedangkan penguraian $\\text{NH}_3$ merupakan kebalikan reaksi pembentukan sehingga $\\Delta H$ bernilai positif.\n\n**Kesimpulan:** Persamaan yang tepat adalah $\\frac{1}{2}\\text{N}_2(g) + \\frac{3}{2}\\text{H}_2(g) \\longrightarrow \\text{NH}_3(g)$ dengan $\\Delta H^\\circ = -46\\text{ kJ}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pada diagram tingkat energi suatu reaksi eksoterm, posisi tingkat energi produk dan nilai perubahan entalpinya yang benar adalah...',
      options: [
        'entalpi produk lebih tinggi daripada reaktan dan $\\Delta H > 0$',
        'entalpi produk sama dengan reaktan dan $\\Delta H = 0$',
        'entalpi produk lebih rendah daripada reaktan dan $\\Delta H > 0$',
        'entalpi produk lebih rendah daripada reaktan dan $\\Delta H < 0$'
      ],
      answer: 'D',
      hint: 'Gunakan hubungan $\\Delta H = H_{\\text{produk}} - H_{\\text{reaktan}}$ dan ingat bahwa reaksi eksoterm melepaskan energi.',
      solution: '**Konsep:** Perubahan entalpi dihitung dengan $\\Delta H = H_{\\text{produk}} - H_{\\text{reaktan}}$, dan reaksi eksoterm melepaskan kalor ke lingkungan.\n\n**Analisis:** Pada reaksi eksoterm, energi sistem berkurang karena sebagian energi dilepaskan sebagai kalor ke lingkungan. Akibatnya kandungan entalpi produk lebih rendah daripada entalpi reaktan, $H_{\\text{produk}} < H_{\\text{reaktan}}$, sehingga $\\Delta H = H_{\\text{produk}} - H_{\\text{reaktan}}$ bernilai negatif ($\\Delta H < 0$). Dalam diagram tingkat energi, tingkat produk digambarkan lebih rendah daripada tingkat reaktan.\n\n**Kesimpulan:** Reaksi eksoterm memiliki tingkat energi produk lebih rendah daripada reaktan dengan $\\Delta H < 0$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Hukum Hess menyatakan bahwa perubahan entalpi suatu reaksi kimia...',
      options: [
        'selalu berbanding terbalik dengan jumlah mol pereaksi yang digunakan',
        'hanya bergantung pada keadaan awal dan keadaan akhir, tidak bergantung pada lintasan reaksinya',
        'hanya berlaku apabila reaksi berlangsung dalam satu tahap pada suhu ruang',
        'sama dengan selisih energi aktivasi reaksi maju dan energi kalorimeter'
      ],
      answer: 'B',
      hint: 'Entalpi termasuk fungsi keadaan dalam termodinamika.',
      solution: '**Konsep:** Hukum Hess menyatakan bahwa perubahan entalpi suatu reaksi hanya bergantung pada keadaan awal (reaktan) dan keadaan akhir (produk), tidak bergantung pada lintasan atau tahapan reaksinya.\n\n**Analisis:** Entalpi ($H$) merupakan fungsi keadaan, sehingga selisih entalpi antara produk dan reaktan hanya ditentukan oleh identitas dan wujud zat pada keadaan awal dan akhir. Apabila suatu reaksi berlangsung melalui beberapa tahap, jumlah $\\Delta H$ seluruh tahap tetap sama dengan $\\Delta H$ reaksi total yang berlangsung satu tahap. Pernyataan tentang berbanding terbalik dengan mol, hanya berlaku pada satu tahap, atau berkaitan dengan energi aktivasi dan kalorimeter tidak sesuai dengan definisi Hukum Hess.\n\n**Kesimpulan:** Menurut Hukum Hess, $\\Delta H$ hanya bergantung pada keadaan awal dan akhir, tidak bergantung pada lintasan reaksi.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Di antara zat berikut ini, spesi yang memiliki nilai entalpi pembentukan standar ($\\Delta H^\\circ_f$) sama dengan nol pada kondisi $25^\\circ\\text{C}, 1\\text{ atm}$ adalah...',
      options: [
        '$\\text{CO}_2(g)$',
        '$\\text{H}_2\\text{O}(l)$',
        '$\\text{O}_2(g)$',
        '$\\text{O}_3(g)$'
      ],
      answer: 'C',
      hint: 'Nilai $\\Delta H^\\circ_f = 0$ dimiliki oleh unsur bebas dalam bentuk alotropi yang paling stabil pada keadaan standar.',
      solution: '**Konsep:** Entalpi pembentukan standar unsur bebas dalam bentuk alotropi paling stabil pada keadaan standar ($25^\\circ\\text{C}$, $1\\text{ atm}$) ditetapkan bernilai nol ($\\Delta H^\\circ_f = 0$).\n\n**Analisis:** Gas oksigen $\\text{O}_2(g)$ adalah bentuk stabil unsur oksigen pada kondisi standar sehingga $\\Delta H^\\circ_f\\ \\text{O}_2(g) = 0$. Ozon $\\text{O}_3(g)$ merupakan alotropi oksigen yang kurang stabil, sehingga $\\Delta H^\\circ_f$ bernilai positif. Sementara itu, $\\text{CO}_2(g)$ dan $\\text{H}_2\\text{O}(l)$ adalah senyawa (bukan unsur bebas) sehingga memiliki $\\Delta H^\\circ_f$ negatif.\n\n**Kesimpulan:** Zat dengan $\\Delta H^\\circ_f = 0$ pada $25^\\circ\\text{C}$ dan $1\\text{ atm}$ adalah $\\text{O}_2(g)$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebanyak $50\\text{ mL}$ larutan $\\text{HCl}\\ 1\\text{ M}$ dicampurkan dengan $50\\text{ mL}$ larutan $\\text{NaOH}\\ 1\\text{ M}$ dalam kalorimeter plastik (kapasitas kalor kalorimeter diabaikan). Suhu awal kedua larutan $25{,}0^\\circ\\text{C}$ naik menjadi $31{,}5^\\circ\\text{C}$. Jika massa jenis larutan $1\\text{ g/mL}$ dan kalor jenis larutan $4{,}2\\text{ J/(g}\\cdot^\\circ\\text{C)}$, nilai $\\Delta H$ netralisasi per mol $\\text{H}_2\\text{O}$ yang terbentuk adalah...',
      options: [
        '$-54{,}6\\text{ kJ/mol}$',
        '$+54{,}6\\text{ kJ/mol}$',
        '$-2{,}73\\text{ kJ/mol}$',
        '$-27{,}3\\text{ kJ/mol}$'
      ],
      answer: 'A',
      hint: 'Hitung kalor larutan $q = m\\,c\\,\\Delta T$ dengan massa total $100\\text{ g}$, lalu ubah tandanya menjadi negatif dan bagi dengan $0{,}05\\text{ mol}$.',
      solution: '**Diketahui:** $50\\text{ mL}$ $\\text{HCl}\\ 1\\text{ M}$ dicampur dengan $50\\text{ mL}$ $\\text{NaOH}\\ 1\\text{ M}$; suhu naik dari $25{,}0^\\circ\\text{C}$ menjadi $31{,}5^\\circ\\text{C}$; massa jenis larutan $1\\text{ g/mL}$; kalor jenis $c = 4{,}2\\text{ J/(g}\\cdot^\\circ\\text{C)}$; kapasitas kalor kalorimeter diabaikan.\n\n**Ditanya:** $\\Delta H$ netralisasi per mol $\\text{H}_2\\text{O}$ yang terbentuk.\n\n**Langkah Penyelesaian:**\n1. Massa total larutan: $m = \\rho \\times V = 1\\text{ g/mL} \\times 100\\text{ mL} = 100\\text{ g}$.\n2. Kenaikan suhu: $\\Delta T = 31{,}5 - 25{,}0 = 6{,}5^\\circ\\text{C}$.\n3. Kalor yang diserap larutan:\n$$q_{\\text{larutan}} = m\\,c\\,\\Delta T = 100 \\times 4{,}2 \\times 6{,}5 = 2730\\text{ J} = 2{,}73\\text{ kJ}$$\n4. Kalor reaksi bernilai negatif karena dilepaskan sistem: $q_{\\text{reaksi}} = -2{,}73\\text{ kJ}$.\n5. Reaksi $\\text{HCl}(aq) + \\text{NaOH}(aq) \\longrightarrow \\text{NaCl}(aq) + \\text{H}_2\\text{O}(l)$. Mol $\\text{H}_2\\text{O}$ yang terbentuk $= 0{,}05\\text{ L} \\times 1\\text{ M} = 0{,}05\\text{ mol}$.\n6. Entalpi netralisasi per mol: $\\Delta H = \\frac{-2{,}73\\text{ kJ}}{0{,}05\\text{ mol}} = -54{,}6\\text{ kJ/mol}$.\n\n**Kesimpulan:** Nilai $\\Delta H$ netralisasi per mol $\\text{H}_2\\text{O}$ adalah $-54{,}6\\text{ kJ/mol}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Diketahui persamaan termokimia pembakaran gas metana: $\\text{CH}_4(g) + 2\\text{O}_2(g) \\longrightarrow \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)\\quad \\Delta H = -890\\text{ kJ}$. Jika $3{,}2\\text{ gram}$ gas metana ($M_r = 16$) dibakar sempurna, besarnya kalor yang dibebaskan adalah...',
      options: [
        '$89\\text{ kJ}$',
        '$178\\text{ kJ}$',
        '$356\\text{ kJ}$',
        '$445\\text{ kJ}$'
      ],
      answer: 'B',
      hint: 'Hitung jumlah mol metana terlebih dahulu dengan $n = m / M_r$, kemudian kalikan dengan kalor pembakaran per mol.',
      solution: '**Diketahui:** $\\text{CH}_4(g) + 2\\text{O}_2(g) \\longrightarrow \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)$ dengan $\\Delta H = -890\\text{ kJ}$. Massa metana yang dibakar $3{,}2\\text{ gram}$ dan $M_r\\ \\text{CH}_4 = 16$.\n\n**Ditanya:** Kalor yang dibebaskan.\n\n**Langkah Penyelesaian:**\n1. Hitung mol metana: $n = \\frac{m}{M_r} = \\frac{3{,}2\\text{ g}}{16\\text{ g/mol}} = 0{,}2\\text{ mol}$.\n2. Persamaan termokimia menunjukkan pembakaran $1\\text{ mol}$ $\\text{CH}_4$ membebaskan $890\\text{ kJ}$.\n3. Kalor untuk $0{,}2\\text{ mol}$: $q = 0{,}2\\text{ mol} \\times 890\\text{ kJ/mol} = 178\\text{ kJ}$.\n\n**Kesimpulan:** Pembakaran $3{,}2\\text{ gram}$ metana membebaskan kalor sebesar $178\\text{ kJ}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Diketahui dua persamaan termokimia berikut:\n(1) $\\text{C}(s) + \\text{O}_2(g) \\longrightarrow \\text{CO}_2(g) \\quad \\Delta H = -394\\text{ kJ}$\n(2) $\\text{CO}(g) + \\frac{1}{2}\\text{O}_2(g) \\longrightarrow \\text{CO}_2(g) \\quad \\Delta H = -283\\text{ kJ}$\nBerdasarkan Hukum Hess, perubahan entalpi untuk reaksi $\\text{C}(s) + \\frac{1}{2}\\text{O}_2(g) \\longrightarrow \\text{CO}(g)$ adalah...',
      options: [
        '$-677\\text{ kJ}$',
        '$+111\\text{ kJ}$',
        '$+677\\text{ kJ}$',
        '$-111\\text{ kJ}$'
      ],
      answer: 'D',
      hint: 'Pertahankan reaksi (1) dan balik reaksi (2) agar $\\text{CO}(g)$ berada di sisi produk sebelum menjumlahkan kedua persamaan.',
      solution: '**Diketahui:**\n(1) $\\text{C}(s) + \\text{O}_2(g) \\longrightarrow \\text{CO}_2(g)\\quad \\Delta H_1 = -394\\text{ kJ}$\n(2) $\\text{CO}(g) + \\frac{1}{2}\\text{O}_2(g) \\longrightarrow \\text{CO}_2(g)\\quad \\Delta H_2 = -283\\text{ kJ}$\n\n**Ditanya:** $\\Delta H$ untuk $\\text{C}(s) + \\frac{1}{2}\\text{O}_2(g) \\longrightarrow \\text{CO}(g)$.\n\n**Langkah Penyelesaian:**\n1. Reaksi target memiliki $\\text{C}(s)$ di kiri dan $\\text{CO}(g)$ di kanan, sehingga reaksi (1) dipertahankan: $\\Delta H_1 = -394\\text{ kJ}$.\n2. Reaksi (2) dibalik agar $\\text{CO}(g)$ berada di produk: $\\text{CO}_2(g) \\longrightarrow \\text{CO}(g) + \\frac{1}{2}\\text{O}_2(g)$ dengan $\\Delta H = +283\\text{ kJ}$.\n3. Jumlahkan kedua reaksi: $\\text{C}(s) + \\text{O}_2(g) + \\text{CO}_2(g) \\longrightarrow \\text{CO}_2(g) + \\text{CO}(g) + \\frac{1}{2}\\text{O}_2(g)$. Setelah $\\text{CO}_2(g)$ dan $\\frac{1}{2}\\text{O}_2(g)$ saling meniadakan, diperoleh $\\text{C}(s) + \\frac{1}{2}\\text{O}_2(g) \\longrightarrow \\text{CO}(g)$.\n4. Sesuai Hukum Hess: $\\Delta H = -394 + 283 = -111\\text{ kJ}$.\n\n**Kesimpulan:** Perubahan entalpi reaksi tersebut adalah $-111\\text{ kJ}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Diketahui data entalpi pembentukan standar: $\\Delta H^\\circ_f\\ \\text{C}_2\\text{H}_6(g) = -85\\text{ kJ/mol}$, $\\Delta H^\\circ_f\\ \\text{CO}_2(g) = -394\\text{ kJ/mol}$, dan $\\Delta H^\\circ_f\\ \\text{H}_2\\text{O}(l) = -286\\text{ kJ/mol}$. Perubahan entalpi untuk reaksi pembakaran $1\\text{ mol}$ gas etana: $\\text{C}_2\\text{H}_6(g) + \\frac{7}{2}\\text{O}_2(g) \\longrightarrow 2\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(l)$ adalah...',
      options: [
        '$-1731\\text{ kJ}$',
        '$-1476\\text{ kJ}$',
        '$-1561\\text{ kJ}$',
        '$-595\\text{ kJ}$'
      ],
      answer: 'C',
      hint: 'Gunakan rumus $\\Delta H = \\sum n\\,\\Delta H^\\circ_{f,\\text{produk}} - \\sum m\\,\\Delta H^\\circ_{f,\\text{reaktan}}$ dan ingat $\\Delta H^\\circ_f\\ \\text{O}_2(g) = 0$.',
      solution: '**Diketahui:** $\\Delta H^\\circ_f\\ \\text{C}_2\\text{H}_6(g) = -85\\text{ kJ/mol}$, $\\Delta H^\\circ_f\\ \\text{CO}_2(g) = -394\\text{ kJ/mol}$, $\\Delta H^\\circ_f\\ \\text{H}_2\\text{O}(l) = -286\\text{ kJ/mol}$, dan $\\Delta H^\\circ_f\\ \\text{O}_2(g) = 0$.\n\n**Ditanya:** $\\Delta H$ pembakaran $1\\text{ mol}$ etana: $\\text{C}_2\\text{H}_6(g) + \\frac{7}{2}\\text{O}_2(g) \\longrightarrow 2\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(l)$.\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus $\\Delta H = \\sum n\\,\\Delta H^\\circ_{f,\\text{produk}} - \\sum m\\,\\Delta H^\\circ_{f,\\text{reaktan}}$.\n2. Jumlah entalpi pembentukan produk: $2(-394) + 3(-286) = -788 - 858 = -1646\\text{ kJ}$.\n3. Jumlah entalpi pembentukan reaktan: $1(-85) + \\frac{7}{2}(0) = -85\\text{ kJ}$.\n4. Hitung selisihnya: $\\Delta H = -1646 - (-85) = -1646 + 85 = -1561\\text{ kJ}$.\n\n**Kesimpulan:** Perubahan entalpi pembakaran $1\\text{ mol}$ gas etana adalah $-1561\\text{ kJ}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Diketahui data energi ikatan rata-rata: $\\text{H}-\\text{H} = 436\\text{ kJ/mol}$, $\\text{Cl}-\\text{Cl} = 242\\text{ kJ/mol}$, dan $\\text{H}-\\text{Cl} = 431\\text{ kJ/mol}$. Nilai perubahan entalpi untuk reaksi $\\text{H}_2(g) + \\text{Cl}_2(g) \\longrightarrow 2\\text{HCl}(g)$ adalah...',
      options: [
        '$-184\\text{ kJ}$',
        '$+184\\text{ kJ}$',
        '$+247\\text{ kJ}$',
        '$-247\\text{ kJ}$'
      ],
      answer: 'A',
      hint: 'Hitung jumlah energi pemutusan ikatan reaktan dikurangi jumlah energi pembentukan ikatan produk.',
      solution: '**Diketahui:** Energi ikatan rata-rata $\\text{H}-\\text{H} = 436\\text{ kJ/mol}$, $\\text{Cl}-\\text{Cl} = 242\\text{ kJ/mol}$, dan $\\text{H}-\\text{Cl} = 431\\text{ kJ/mol}$. Reaksi: $\\text{H}_2(g) + \\text{Cl}_2(g) \\longrightarrow 2\\text{HCl}(g)$.\n\n**Ditanya:** Perubahan entalpi reaksi ($\\Delta H$).\n\n**Langkah Penyelesaian:**\n1. Rumus: $\\Delta H = \\sum E_{\\text{ikatan putus}} - \\sum E_{\\text{ikatan terbentuk}}$.\n2. Energi ikatan yang diputus pada reaktan: $1(\\text{H}-\\text{H}) + 1(\\text{Cl}-\\text{Cl}) = 436 + 242 = 678\\text{ kJ}$.\n3. Energi ikatan yang terbentuk pada produk: $2(\\text{H}-\\text{Cl}) = 2 \\times 431 = 862\\text{ kJ}$.\n4. Hitung $\\Delta H = 678 - 862 = -184\\text{ kJ}$.\n\n**Kesimpulan:** Perubahan entalpi reaksi pembentukan $2\\text{ mol}$ $\\text{HCl}$ adalah $-184\\text{ kJ}$ (reaksi eksoterm).\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Pembakaran sempurna $1{,}2\\text{ gram}$ karbon grafit ($A_r\\ \\text{C} = 12$) di dalam kalorimeter bom yang berisi $500\\text{ gram}$ air menaikkan suhu sistem dari $24{,}0^\\circ\\text{C}$ menjadi $39{,}0^\\circ\\text{C}$. Jika kalor jenis air $4{,}2\\text{ J/(g}\\cdot^\\circ\\text{C)}$ dan kapasitas kalor kalorimeter bom adalah $520\\text{ J/}^\\circ\\text{C}$, entalpi pembakaran molar karbon ($\\Delta H_c^\\circ$) adalah...',
      options: [
        '$-315\\text{ kJ/mol}$',
        '$-393\\text{ kJ/mol}$',
        '$-471\\text{ kJ/mol}$',
        '$-786\\text{ kJ/mol}$'
      ],
      answer: 'B',
      hint: 'Jumlahkan kalor yang diserap oleh air dan oleh kalorimeter bom sebelum membagi dengan jumlah mol karbon ($0{,}1\\text{ mol}$).',
      solution: '**Diketahui:** $1{,}2\\text{ gram}$ karbon grafit ($A_r\\ \\text{C} = 12$) dibakar dalam kalorimeter bom; $500\\text{ gram}$ air mengalami kenaikan suhu dari $24{,}0^\\circ\\text{C}$ menjadi $39{,}0^\\circ\\text{C}$; kalor jenis air $4{,}2\\text{ J/(g}\\cdot^\\circ\\text{C)}$; kapasitas kalor kalorimeter bom $520\\text{ J/}^\\circ\\text{C}$.\n\n**Ditanya:** $\\Delta H_c^\\circ$ karbon per mol.\n\n**Langkah Penyelesaian:**\n1. Kenaikan suhu: $\\Delta T = 39{,}0 - 24{,}0 = 15{,}0^\\circ\\text{C}$.\n2. Kalor yang diserap air: $q_{\\text{air}} = m\\,c\\,\\Delta T = 500 \\times 4{,}2 \\times 15{,}0 = 31500\\text{ J} = 31{,}5\\text{ kJ}$.\n3. Kalor yang diserap kalorimeter bom: $q_{\\text{kal}} = C\\,\\Delta T = 520 \\times 15{,}0 = 7800\\text{ J} = 7{,}8\\text{ kJ}$.\n4. Total kalor yang dilepaskan reaksi: $q_{\\text{reaksi}} = -(31{,}5 + 7{,}8) = -39{,}3\\text{ kJ}$.\n5. Mol karbon: $n = \\frac{1{,}2\\text{ g}}{12\\text{ g/mol}} = 0{,}1\\text{ mol}$.\n6. Entalpi pembakaran molar: $\\Delta H_c^\\circ = \\frac{-39{,}3\\text{ kJ}}{0{,}1\\text{ mol}} = -393\\text{ kJ/mol}$.\n\n**Kesimpulan:** Entalpi pembakaran molar karbon grafit adalah $-393\\text{ kJ/mol}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Diketahui tiga persamaan termokimia berikut:\n(1) $\\text{C}_2\\text{H}_4(g) + 3\\text{O}_2(g) \\longrightarrow 2\\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l) \\quad \\Delta H = -1411\\text{ kJ}$\n(2) $2\\text{C}_2\\text{H}_6(g) + 7\\text{O}_2(g) \\longrightarrow 4\\text{CO}_2(g) + 6\\text{H}_2\\text{O}(l) \\quad \\Delta H = -3120\\text{ kJ}$\n(3) $2\\text{H}_2(g) + \\text{O}_2(g) \\longrightarrow 2\\text{H}_2\\text{O}(l) \\quad \\Delta H = -572\\text{ kJ}$\nNilai perubahan entalpi untuk reaksi hidrogenasi etena $\\text{C}_2\\text{H}_4(g) + \\text{H}_2(g) \\longrightarrow \\text{C}_2\\text{H}_6(g)$ adalah...',
      options: [
        '$-423\\text{ kJ}$',
        '$+137\\text{ kJ}$',
        '$-286\\text{ kJ}$',
        '$-137\\text{ kJ}$'
      ],
      answer: 'D',
      hint: 'Kalikan reaksi (2) dan (3) dengan $\\frac{1}{2}$, balik reaksi (2), lalu jumlahkan ketiganya bersama reaksi (1).',
      solution: '**Diketahui:**\n(1) $\\text{C}_2\\text{H}_4(g) + 3\\text{O}_2(g) \\longrightarrow 2\\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)\\quad \\Delta H_1 = -1411\\text{ kJ}$\n(2) $2\\text{C}_2\\text{H}_6(g) + 7\\text{O}_2(g) \\longrightarrow 4\\text{CO}_2(g) + 6\\text{H}_2\\text{O}(l)\\quad \\Delta H_2 = -3120\\text{ kJ}$\n(3) $2\\text{H}_2(g) + \\text{O}_2(g) \\longrightarrow 2\\text{H}_2\\text{O}(l)\\quad \\Delta H_3 = -572\\text{ kJ}$\n\n**Ditanya:** $\\Delta H$ reaksi $\\text{C}_2\\text{H}_4(g) + \\text{H}_2(g) \\longrightarrow \\text{C}_2\\text{H}_6(g)$.\n\n**Langkah Penyelesaian:**\n1. Reaksi (1) dipertahankan: $\\text{C}_2\\text{H}_4(g) + 3\\text{O}_2(g) \\longrightarrow 2\\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)$, $\\Delta H = -1411\\text{ kJ}$.\n2. Reaksi (2) dibalik lalu dikali $\\frac{1}{2}$ agar $\\text{C}_2\\text{H}_6(g)$ berada di produk: $2\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(l) \\longrightarrow \\text{C}_2\\text{H}_6(g) + \\frac{7}{2}\\text{O}_2(g)$, $\\Delta H = +\\frac{1}{2}(3120) = +1560\\text{ kJ}$.\n3. Reaksi (3) dikali $\\frac{1}{2}$: $\\text{H}_2(g) + \\frac{1}{2}\\text{O}_2(g) \\longrightarrow \\text{H}_2\\text{O}(l)$, $\\Delta H = \\frac{1}{2}(-572) = -286\\text{ kJ}$.\n4. Jumlahkan ketiganya; $\\text{CO}_2$, $\\text{H}_2\\text{O}$, dan $\\text{O}_2$ yang muncul di kedua sisi saling meniadakan sehingga diperoleh reaksi target.\n5. Total: $\\Delta H = -1411 + 1560 - 286 = -137\\text{ kJ}$.\n\n**Kesimpulan:** Perubahan entalpi reaksi hidrogenasi etena tersebut adalah $-137\\text{ kJ}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Diketahui reaksi hidrogenasi etena: $\\text{CH}_2=\\text{CH}_2(g) + \\text{H}_2(g) \\longrightarrow \\text{CH}_3-\\text{CH}_3(g)\\quad \\Delta H = -137\\text{ kJ}$. Jika diketahui energi ikatan rata-rata $\\text{C}-\\text{H} = 413\\text{ kJ/mol}$, $\\text{H}-\\text{H} = 436\\text{ kJ/mol}$, dan $\\text{C}-\\text{C} = 348\\text{ kJ/mol}$, besar energi ikatan rata-rata $\\text{C}=\\text{C}$ adalah...',
      options: [
        '$512\\text{ kJ/mol}$',
        '$738\\text{ kJ/mol}$',
        '$601\\text{ kJ/mol}$',
        '$464\\text{ kJ/mol}$'
      ],
      answer: 'C',
      hint: 'Hitung jumlah ikatan pada struktur Lewis $\\text{C}_2\\text{H}_4$ (empat $\\text{C}-\\text{H}$ dan satu $\\text{C}=\\text{C}$) serta $\\text{C}_2\\text{H}_6$ (enam $\\text{C}-\\text{H}$ dan satu $\\text{C}-\\text{C}$).',
      solution: '**Diketahui:** $\\text{CH}_2=\\text{CH}_2(g) + \\text{H}_2(g) \\longrightarrow \\text{CH}_3-\\text{CH}_3(g)$ dengan $\\Delta H = -137\\text{ kJ}$. Energi ikatan rata-rata: $\\text{C}-\\text{H} = 413\\text{ kJ/mol}$, $\\text{H}-\\text{H} = 436\\text{ kJ/mol}$, dan $\\text{C}-\\text{C} = 348\\text{ kJ/mol}$.\n\n**Ditanya:** Energi ikatan rata-rata $\\text{C}=\\text{C}$.\n\n**Langkah Penyelesaian:**\n1. Ikatan pada $\\text{C}_2\\text{H}_4$: $4$ ikatan $\\text{C}-\\text{H}$ dan $1$ ikatan $\\text{C}=\\text{C}$. Ikatan pada $\\text{H}_2$: $1$ ikatan $\\text{H}-\\text{H}$.\n2. Total energi ikatan putus (reaktan): $E_{\\text{C}=\\text{C}} + 4(413) + 436 = E_{\\text{C}=\\text{C}} + 1652 + 436 = E_{\\text{C}=\\text{C}} + 2088$.\n3. Ikatan pada $\\text{C}_2\\text{H}_6$ (produk): $6$ ikatan $\\text{C}-\\text{H}$ dan $1$ ikatan $\\text{C}-\\text{C}$, sehingga total energi ikatan terbentuk $= 6(413) + 348 = 2478 + 348 = 2826\\text{ kJ}$.\n4. Gunakan $\\Delta H = E_{\\text{putus}} - E_{\\text{terbentuk}}$:\n$$-137 = (E_{\\text{C}=\\text{C}} + 2088) - 2826 = E_{\\text{C}=\\text{C}} - 738$$\n5. Maka $E_{\\text{C}=\\text{C}} = -137 + 738 = 601\\text{ kJ/mol}$.\n\n**Kesimpulan:** Energi ikatan rata-rata $\\text{C}=\\text{C}$ adalah $601\\text{ kJ/mol}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Pembakaran sempurna $11\\text{ gram}$ gas propana ($\\text{C}_3\\text{H}_8$, $M_r = 44$) pada keadaan standar melepaskan kalor sebesar $555\\text{ kJ}$. Jika diketahui $\\Delta H^\\circ_f\\ \\text{CO}_2(g) = -394\\text{ kJ/mol}$ dan $\\Delta H^\\circ_f\\ \\text{H}_2\\text{O}(l) = -286\\text{ kJ/mol}$, nilai entalpi pembentukan standar ($\\Delta H^\\circ_f$) gas propana adalah...',
      options: [
        '$+106\\text{ kJ/mol}$',
        '$-106\\text{ kJ/mol}$',
        '$-212\\text{ kJ/mol}$',
        '$-154\\text{ kJ/mol}$'
      ],
      answer: 'B',
      hint: 'Cari dahulu $\\Delta H_c^\\circ$ untuk $1\\text{ mol}$ $\\text{C}_3\\text{H}_8$, lalu gunakan persamaan $\\Delta H_c^\\circ = [3\\,\\Delta H^\\circ_f(\\text{CO}_2) + 4\\,\\Delta H^\\circ_f(\\text{H}_2\\text{O})] - \\Delta H^\\circ_f(\\text{C}_3\\text{H}_8)$.',
      solution: '**Diketahui:** Pembakaran sempurna $11\\text{ gram}$ propana ($\\text{C}_3\\text{H}_8$, $M_r = 44$) melepaskan $555\\text{ kJ}$. $\\Delta H^\\circ_f\\ \\text{CO}_2(g) = -394\\text{ kJ/mol}$ dan $\\Delta H^\\circ_f\\ \\text{H}_2\\text{O}(l) = -286\\text{ kJ/mol}$.\n\n**Ditanya:** $\\Delta H^\\circ_f$ gas propana.\n\n**Langkah Penyelesaian:**\n1. Mol propana: $n = \\frac{11\\text{ g}}{44\\text{ g/mol}} = 0{,}25\\text{ mol}$.\n2. Entalpi pembakaran per mol: $\\Delta H_c^\\circ = \\frac{-555\\text{ kJ}}{0{,}25\\text{ mol}} = -2220\\text{ kJ/mol}$.\n3. Persamaan pembakaran: $\\text{C}_3\\text{H}_8(g) + 5\\text{O}_2(g) \\longrightarrow 3\\text{CO}_2(g) + 4\\text{H}_2\\text{O}(l)$.\n4. Jumlah entalpi pembentukan produk: $3(-394) + 4(-286) = -1182 - 1144 = -2326\\text{ kJ}$.\n5. Gunakan $\\Delta H_c^\\circ = \\sum \\Delta H^\\circ_{f,\\text{produk}} - \\sum \\Delta H^\\circ_{f,\\text{reaktan}}$, dengan $\\Delta H^\\circ_f\\ \\text{O}_2(g) = 0$:\n$$-2220 = -2326 - \\Delta H^\\circ_f(\\text{C}_3\\text{H}_8)$$\n6. Diperoleh $\\Delta H^\\circ_f(\\text{C}_3\\text{H}_8) = -2326 + 2220 = -106\\text{ kJ/mol}$.\n\n**Kesimpulan:** Entalpi pembentukan standar gas propana adalah $-106\\text{ kJ/mol}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Diketahui $\\Delta H_c^\\circ\\ \\text{CH}_4(g) = -890\\text{ kJ/mol}$ ($M_r = 16$) dan $\\Delta H_c^\\circ\\ \\text{C}_3\\text{H}_8(g) = -2220\\text{ kJ/mol}$ ($M_r = 44$). Apabila suatu proses pemanasan memerlukan energi kalor sebesar $4440\\text{ kJ}$ melalui pembakaran sempurna, kesimpulan yang paling tepat mengenai perbandingan kedua bahan bakar tersebut adalah...',
      options: [
        'propana memiliki nilai kalor per gram lebih tinggi daripada metana sehingga massanya lebih hemat',
        'kedua bahan bakar mengemisikan jumlah mol $\\text{CO}_2$ yang tepat sama untuk menghasilkan $4440\\text{ kJ}$',
        'metana memerlukan massa lebih besar dan menghasilkan emisi $\\text{CO}_2$ lebih banyak daripada propana',
        'metana memiliki nilai kalor per gram lebih tinggi ($55{,}6\\text{ kJ/g}$ vs $50{,}5\\text{ kJ/g}$) dan mengemisikan $\\text{CO}_2$ lebih sedikit ($< 5\\text{ mol}$) dibandingkan propana ($6\\text{ mol}$)'
      ],
      answer: 'D',
      hint: 'Hitung kalor per gram ($|\\Delta H_c^\\circ| / M_r$) dan jumlah mol $\\text{CO}_2$ yang terbentuk untuk menghasilkan kalor $4440\\text{ kJ}$ pada masing-masing bahan bakar.',
      solution: '**Diketahui:** $\\Delta H_c^\\circ\\ \\text{CH}_4(g) = -890\\text{ kJ/mol}$ ($M_r = 16$) dan $\\Delta H_c^\\circ\\ \\text{C}_3\\text{H}_8(g) = -2220\\text{ kJ/mol}$ ($M_r = 44$). Kebutuhan energi $4440\\text{ kJ}$.\n\n**Ditanya:** Perbandingan nilai kalor per gram dan emisi $\\text{CO}_2$ kedua bahan bakar.\n\n**Langkah Penyelesaian:**\n1. Nilai kalor per gram: metana $= \\frac{890}{16} \\approx 55{,}6\\text{ kJ/g}$; propana $= \\frac{2220}{44} \\approx 50{,}5\\text{ kJ/g}$. Jadi metana memiliki nilai kalor per gram lebih tinggi.\n2. Untuk menghasilkan $4440\\text{ kJ}$ dengan propana: $n = \\frac{4440}{2220} = 2\\text{ mol}$ ($88\\text{ g}$). Karena $\\text{C}_3\\text{H}_8 + 5\\text{O}_2 \\longrightarrow 3\\text{CO}_2 + 4\\text{H}_2\\text{O}$, emisi $\\text{CO}_2 = 2 \\times 3 = 6\\text{ mol}$.\n3. Untuk metana: $n = \\frac{4440}{890} \\approx 4{,}99\\text{ mol}$ ($\\approx 79{,}8\\text{ g}$). Dari $\\text{CH}_4 + 2\\text{O}_2 \\longrightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O}$, emisi $\\text{CO}_2 \\approx 4{,}99\\text{ mol}$ (kurang dari $5\\text{ mol}$).\n4. Metana menghasilkan $\\text{CO}_2$ lebih sedikit dan massa yang dibutuhkan juga lebih kecil dibandingkan propana.\n\n**Kesimpulan:** Metana memiliki nilai kalor per gram lebih tinggi ($55{,}6$ vs $50{,}5\\text{ kJ/g}$) dan emisi $\\text{CO}_2$ lebih sedikit ($<5\\text{ mol}$) dibandingkan propana ($6\\text{ mol}$).\n\nJawaban: **D**.'
    })
  ]
});
