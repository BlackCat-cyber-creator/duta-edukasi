import { bab, soal } from '../author.js';

export default bab({
  grade: 11,
  number: 5,
  slug: 'asam-basa-buffer-dan-hidrolisis',
  title: 'Asam–Basa, Larutan Penyangga, dan Hidrolisis Garam',
  element: 'Pemahaman Kimia: teori Arrhenius/Bronsted-Lowry/Lewis, perhitungan pH, titrasi, buffer, hidrolisis, dan Ksp',
  summary: {
    overview: 'Kesetimbangan ion dalam larutan berair mendasari konsep kekuatan asam–basa, titrasi netralisasi, sistem penyangga (buffer), hidrolisis garam, serta kesetimbangan kelarutan garam sukar larut. Bab ini membahas perkembangan teori asam–basa (Arrhenius, Brønsted–Lowry, dan Lewis), perhitungan pH asam dan basa kuat maupun lemah, analisis kurva dan stoikiometri titrasi, mekanisme serta pH larutan penyangga dan hidrolisis garam, hingga prediksi pengendapan melalui tetapan hasil kali kelarutan (Ksp).',
    coreConcepts: [
      'Teori Asam–Basa Arrhenius, Brønsted–Lowry, dan Lewis: Menurut Arrhenius, asam menghasilkan ion $\\text{H}^+$ dan basa menghasilkan ion $\\text{OH}^-$ dalam air. Brønsted–Lowry memperluas asam sebagai donor proton ($\\text{H}^+$) dan basa sebagai akseptor proton, sehingga terbentuk pasangan asam–basa konjugasi yang berselisih satu proton. Lewis mendefinisikan asam sebagai akseptor pasangan elektron bebas dan basa sebagai donor pasangan elektron bebas.',
      'Kekuatan Asam–Basa dan Skala pH: Pada suhu $25^\\circ\\text{C}$ berlaku $K_w = [\\text{H}^+][\\text{OH}^-] = 10^{-14}$ dan $\\text{pH} + \\text{pOH} = 14$. Asam dan basa kuat terionisasi sempurna ($[\\text{H}^+] = n_a M_a$ dan $[\\text{OH}^-] = n_b M_b$), sedangkan asam dan basa lemah terionisasi sebagian dengan tetapan $K_a$ atau $K_b$ ($[\\text{H}^+] = \\sqrt{K_a M_a}$ dan $[\\text{OH}^-] = \\sqrt{K_b M_b}$).',
      'Titrasi Asam–Basa dan Pemilihan Indikator: Pada titik ekuivalen titrasi, jumlah ekuivalen asam sama dengan jumlah ekuivalen basa ($n_a M_a V_a = n_b M_b V_b$). Titik ekuivalen bersifat netral ($\\text{pH} = 7$) untuk titrasi kuat–kuat, bersifat basa ($\\text{pH} > 7$) untuk asam lemah oleh basa kuat (cocok dengan fenolftalein), dan bersifat asam ($\\text{pH} < 7$) untuk basa lemah oleh asam kuat (cocok dengan metil merah).',
      'Larutan Penyangga dan Hidrolisis Garam: Larutan penyangga (buffer) mempertahankan pH relatif konstan saat ditambah sedikit asam, basa, atau diencerkan; terdiri atas asam lemah dengan basa konjugasinya ($[\\text{H}^+] = K_a \\frac{n_{\\text{asam}}}{n_{\\text{konjugat}}}$) atau basa lemah dengan asam konjugasinya ($[\\text{OH}^-] = K_b \\frac{n_{\\text{basa}}}{n_{\\text{konjugat}}}$). Sebaliknya, jika asam lemah dan basa kuat atau basa lemah dan asam kuat tepat habis bereaksi membentuk garam, terjadi hidrolisis sebagian pada ion lemah dengan $[\\text{OH}^-] = \\sqrt{\\frac{K_w}{K_a} M_{\\text{garam}}}$ atau $[\\text{H}^+] = \\sqrt{\\frac{K_w}{K_b} M_{\\text{garam}}}$.',
      'Kelarutan dan Hasil Kali Kelarutan Ksp: Untuk garam sukar larut $A_x B_y(s) \\rightleftharpoons x\\,A^{y+}(aq) + y\\,B^{x-}(aq)$, hasil kali kelarutan bernilai $K_{sp} = [A^{y+}]^x[B^{x-}]^y = x^x y^y s^{x+y}$. Adanya ion senama menurunkan kelarutan sesuai prinsip Le Chatelier. Pengendapan terjadi apabila kuosien hasil kali ion setelah pencampuran melebihi tetapan kelarutannya ($Q_{sp} > K_{sp}$).'
    ],
    keyFormulas: [
      { label: 'pH asam/basa lemah & hidrolisis garam', formula: '[\\text{H}^+]_{\\text{asam lemah}} = \\sqrt{K_a\\,M_a} \\qquad [\\text{OH}^-]_{\\text{garam basa}} = \\sqrt{\\dfrac{K_w}{K_a}\\,M_{\\text{anion}}}' },
      { label: 'Larutan penyangga asam & basa', formula: '[\\text{H}^+] = K_a\\,\\dfrac{n_{\\text{asam lemah}}}{n_{\\text{basa konjugasi}}} \\qquad [\\text{OH}^-] = K_b\\,\\dfrac{n_{\\text{basa lemah}}}{n_{\\text{asam konjugasi}}}' },
      { label: 'Stoikiometri titrasi netralisasi', formula: 'n_a\\,M_a\\,V_a = n_b\\,M_b\\,V_b' },
      { label: 'Hasil kali kelarutan garam', formula: 'K_{sp}(A_xB_y) = [A^{y+}]^x[B^{x-}]^y = x^x y^y\\,s^{x+y}' }
    ],
    workedExamples: [
      {
        title: 'Menentukan pH campuran penyangga tidak langsung',
        problem: 'Sebanyak $100\\text{ mL}$ $\\text{NH}_3\\ 0{,}3\\text{ M}$ ($K_b = 10^{-5}$) direaksikan dengan $100\\text{ mL}$ $\\text{HCl}\\ 0{,}1\\text{ M}$. Hitung $\\text{pH}$ larutan campuran ($\\log 2 = 0{,}3$).',
        solution: 'Mol awal $\\text{NH}_3 = 30\\text{ mmol}$ dan $\\text{HCl} = 10\\text{ mmol}$. Asam kuat habis bereaksi menghasilkan $10\\text{ mmol}$ $\\text{NH}_4^+$ serta menyisakan $30 - 10 = 20\\text{ mmol}$ $\\text{NH}_3$. Campuran membentuk buffer basa: $[\\text{OH}^-] = 10^{-5} \\times \\frac{20}{10} = 2 \\times 10^{-5}\\text{ M}$, sehingga $\\text{pOH} = 5 - 0{,}3 = 4{,}7$ dan $\\text{pH} = 14 - 4{,}7 = 9{,}3$.'
      },
      {
        title: 'Menentukan pH titik ekuivalen titrasi melalui hidrolisis garam',
        problem: 'Sebanyak $50\\text{ mL}$ $\\text{CH}_3\\text{COOH}\\ 0{,}2\\text{ M}$ ($K_a = 10^{-5}$) dititrasi tepat oleh $50\\text{ mL}$ $\\text{NaOH}\\ 0{,}2\\text{ M}$. Tentukan $\\text{pH}$ larutan pada titik ekuivalen ($K_w = 10^{-14}$).',
        solution: 'Kedua pereaksi berjumlah $10\\text{ mmol}$ sehingga tepat habis membentuk $10\\text{ mmol}$ $\\text{CH}_3\\text{COONa}$ dalam $V_{\\text{total}} = 100\\text{ mL}$ ($M_{\\text{garam}} = 0{,}1\\text{ M}$). Karena garam terhidrolisis bersifat basa, $[\\text{OH}^-] = \\sqrt{\\frac{10^{-14}}{10^{-5}} \\times 0{,}1} = \\sqrt{10^{-10}} = 10^{-5}\\text{ M}$, maka $\\text{pOH} = 5$ dan $\\text{pH} = 9$.'
      },
      {
        title: 'Menentukan kelarutan garam dalam larutan berion senama',
        problem: 'Diketahui $K_{sp}\\ \\text{AgCl} = 1{,}6 \\times 10^{-10}$. Hitung kelarutan molar $\\text{AgCl}$ di dalam larutan $\\text{CaCl}_2\\ 0{,}04\\text{ M}$.',
        solution: 'Disosiasi $\\text{CaCl}_2\\ 0{,}04\\text{ M}$ menghasilkan $[\\text{Cl}^-] = 2 \\times 0{,}04 = 0{,}08\\text{ M}$. Karena kelarutan $s$ amat kecil dibanding $0{,}08\\text{ M}$, substitusi ke $K_{sp} = [\\text{Ag}^+][\\text{Cl}^-]$ memberi $s \\times 0{,}08 = 1{,}6 \\times 10^{-10} \\implies s = 2{,}0 \\times 10^{-9}\\text{ M}$.'
      }
    ],
    misconceptions: [
      'Langsung memakai rumus buffer atau rumus hidrolisis tanpa membuat tabel reaksi stoikiometri terlebih dahulu ketika mencampurkan asam lemah dan basa kuat (atau basa lemah dan asam kuat). Jika spesi lemah tersisa, terbentuk buffer; jika kedua pereaksi tepat habis, terbentuk garam terhidrolisis.',
      'Lupa membagi mol garam hasil reaksi dengan volume total campuran sebelum memasukkan molaritas garam ke dalam rumus hidrolisis, serta lupa membagi konsentrasi awal dengan faktor pengenceran saat menghitung $Q_{sp}$ pencampuran.',
      'Menganggap ion $\\text{Cl}^-$ dalam $\\text{CaCl}_2\\ 0{,}04\\text{ M}$ berjumlah $0{,}04\\text{ M}$ saja, padahal $1\\text{ mol}$ $\\text{CaCl}_2$ melepas $2\\text{ mol}$ $\\text{Cl}^-$ sehingga $[\\text{Cl}^-] = 0{,}08\\text{ M}$.'
    ],
    tutorTip: 'Pada soal pencampuran asam dan basa, selalu buat hitungan mmol awal dan reaksi pembatasnya dulu: sisa komponen lemah berarti **Buffer** (pakai rasio mmol tanpa perlu $V_{\\text{total}}$), tepat habis berarti **Hidrolisis** (wajib cari $M_{\\text{garam}} = \\text{mmol} / V_{\\text{total}}$), sedangkan sisa komponen kuat berarti **pH Asam/Basa Kuat**.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Perhatikan reaksi kesetimbangan asam–basa berikut: $\\text{NH}_3(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{NH}_4^+(aq) + \\text{OH}^-(aq)$. Berdasarkan teori Brønsted–Lowry, pernyataan yang tepat mengenai peran spesi dalam reaksi tersebut adalah...',
      options: [
        '$\\text{NH}_3$ bertindak sebagai asam dan $\\text{NH}_4^+$ adalah asam konjugasinya',
        '$\\text{H}_2\\text{O}$ bertindak sebagai asam Brønsted–Lowry dan $\\text{OH}^-$ adalah basa konjugasinya',
        '$\\text{H}_2\\text{O}$ bertindak sebagai basa dan $\\text{NH}_4^+$ adalah basa konjugasinya',
        '$\\text{NH}_3$ bertindak sebagai donor proton kepada $\\text{H}_2\\text{O}$ untuk membentuk $\\text{OH}^-$'
      ],
      answer: 'B',
      hint: 'Asam Brønsted–Lowry melepaskan satu proton ($\\text{H}^+$) sehingga berubah menjadi basa konjugasinya.',
      solution: '**Konsep:** Menurut Brønsted–Lowry, asam adalah donor proton ($\\text{H}^+$) dan basa adalah akseptor proton. Setiap asam memiliki basa konjugasi (sisa setelah melepas satu proton), dan setiap basa memiliki asam konjugasi.\n\n**Analisis:** Perhatikan reaksi:\n$$\\text{NH}_3(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{NH}_4^+(aq) + \\text{OH}^-(aq)$$\nAir ($\\text{H}_2\\text{O}$) melepaskan satu proton kepada $\\text{NH}_3$, sehingga $\\text{H}_2\\text{O}$ berperan sebagai asam dan $\\text{OH}^-$ adalah basa konjugasinya. Sebaliknya, $\\text{NH}_3$ menerima proton dan berperan sebagai basa, dengan $\\text{NH}_4^+$ sebagai asam konjugasinya. Jadi pernyataan bahwa $\\text{NH}_3$ donor proton atau $\\text{H}_2\\text{O}$ basa tidak tepat.\n\n**Kesimpulan:** $\\text{H}_2\\text{O}$ berperan sebagai asam Brønsted–Lowry dan $\\text{OH}^-$ adalah basa konjugasinya.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pada reaksi pembentukan senyawa koordinasi $\\text{BF}_3 + \\text{NH}_3 \\longrightarrow \\text{F}_3\\text{B}-\\text{NH}_3$, menurut teori asam–basa Lewis peranan kedua pereaksi adalah...',
      options: [
        '$\\text{BF}_3$ sebagai asam Lewis karena menerima pasangan elektron bebas, dan $\\text{NH}_3$ sebagai basa Lewis',
        '$\\text{BF}_3$ sebagai basa Lewis karena memiliki pasangan elektron bebas pada boron, dan $\\text{NH}_3$ sebagai asam Lewis',
        'keduanya berperan sebagai basa Lewis karena tidak melibatkan transfer proton $\\text{H}^+$',
        '$\\text{NH}_3$ sebagai asam Lewis karena mendonorkan atom hidrogen kepada $\\text{BF}_3$'
      ],
      answer: 'A',
      hint: 'Atom N pada $\\text{NH}_3$ memiliki sepasang elektron bebas, sedangkan atom B pada $\\text{BF}_3$ hanya memiliki $6$ elektron valensi sehingga memiliki orbital kosong.',
      solution: '**Konsep:** Menurut teori Lewis, basa Lewis adalah donor (pemberi) pasangan elektron bebas, sedangkan asam Lewis adalah akseptor (penerima) pasangan elektron bebas untuk membentuk ikatan koordinasi.\n\n**Analisis:** Reaksi yang terjadi:\n$$\\text{BF}_3 + \\text{NH}_3 \\longrightarrow \\text{F}_3\\text{B}-\\text{NH}_3$$\nAtom N pada $\\text{NH}_3$ memiliki satu pasangan elektron bebas yang dapat didonorkan. Atom B pada $\\text{BF}_3$ hanya memiliki $6$ elektron valensi sehingga masih memiliki orbital kosong dan dapat menerima pasangan elektron. Ikatan koordinasi N–B terbentuk dari pasangan elektron yang berasal dari N. Jadi $\\text{NH}_3$ adalah basa Lewis (donor pasangan elektron) dan $\\text{BF}_3$ adalah asam Lewis (akseptor pasangan elektron). Tidak seperti teori Brønsted–Lowry, teori Lewis tidak mensyaratkan transfer proton $\\text{H}^+$.\n\n**Kesimpulan:** $\\text{BF}_3$ berperan sebagai asam Lewis dan $\\text{NH}_3$ sebagai basa Lewis.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Nilai $\\text{pH}$ larutan asam sulfat ($\\text{H}_2\\text{SO}_4$) $0{,}005\\text{ M}$ yang terionisasi sempurna dalam air adalah...',
      options: [
        '$5$',
        '$3$',
        '$1$',
        '$2$'
      ],
      answer: 'D',
      hint: 'Ingat bahwa $\\text{H}_2\\text{SO}_4$ merupakan asam kuat bervalensi dua sehingga menghasilkan $2\\text{ mol}$ ion $\\text{H}^+$ per mol asam.',
      solution: '**Diketahui:** Larutan $\\text{H}_2\\text{SO}_4$ $0{,}005\\text{ M}$ terionisasi sempurna; asam kuat bervalensi dua.\n\n**Ditanya:** Nilai $\\text{pH}$ larutan.\n\n**Langkah Penyelesaian:**\n1. Tuliskan ionisasi sempurna asam sulfat:\n$$\\text{H}_2\\text{SO}_4 \\longrightarrow 2\\text{H}^+ + \\text{SO}_4^{2-}$$\n2. Hitung konsentrasi ion $\\text{H}^+$ dengan mempertimbangkan koefisien $2$:\n$$[\\text{H}^+] = 2 \\times M_{\\text{asam}} = 2 \\times 0{,}005\\text{ M} = 0{,}01\\text{ M} = 10^{-2}\\text{ M}$$\n3. Hitung $\\text{pH}$:\n$$\\text{pH} = -\\log[\\text{H}^+] = -\\log(10^{-2}) = 2$$\n\n**Kesimpulan:** Nilai $\\text{pH}$ larutan $\\text{H}_2\\text{SO}_4$ tersebut adalah $2$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Larutan garam amonium klorida ($\\text{NH}_4\\text{Cl}$) dalam air mengalami hidrolisis sebagian sehingga larutan bersifat...',
      options: [
        'netral ($\\text{pH} = 7$) karena keduanya berasal dari elektrolit kuat',
        'basa ($\\text{pH} > 7$) karena ion $\\text{Cl}^-$ terhidrolisis menghasilkan $\\text{OH}^-$',
        'asam ($\\text{pH} < 7$) karena kation $\\text{NH}_4^+$ terhidrolisis menghasilkan ion $\\text{H}_3\\text{O}^+$',
        'amfoter karena baik $\\text{NH}_4^+$ maupun $\\text{Cl}^-$ bereaksi sempurna dengan air'
      ],
      answer: 'C',
      hint: 'Periksa asal asam dan basa pembentuk $\\text{NH}_4\\text{Cl}$; hanya ion yang berasal dari komponen lemah yang mengalami hidrolisis.',
      solution: '**Konsep:** Garam yang berasal dari asam kuat dan basa lemah mengalami hidrolisis sebagian (hidrolisis kation) sehingga larutannya bersifat asam ($\\text{pH} < 7$). Ion dari komponen kuat tidak terhidrolisis.\n\n**Analisis:** Garam $\\text{NH}_4\\text{Cl}$ terbentuk dari basa lemah $\\text{NH}_3$ dan asam kuat $\\text{HCl}$. Dalam air, $\\text{NH}_4\\text{Cl}$ terurai menjadi $\\text{NH}_4^+$ dan $\\text{Cl}^-$. Ion $\\text{Cl}^-$ berasal dari asam kuat sehingga tidak terhidrolisis dan tidak menghasilkan $\\text{OH}^-$. Kation $\\text{NH}_4^+$ berasal dari basa lemah dan terhidrolisis parsial:\n$$\\text{NH}_4^+ + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_3 + \\text{H}_3\\text{O}^+$$\nPembentukan $\\text{H}_3\\text{O}^+$ menaikkan konsentrasi ion hidrogen sehingga larutan bersifat asam dengan $\\text{pH} < 7$. Karena hanya kation yang terhidrolisis, hidrolisisnya disebut sebagian, bukan sempurna.\n\n**Kesimpulan:** Larutan $\\text{NH}_4\\text{Cl}$ bersifat asam ($\\text{pH} < 7$) karena kation $\\text{NH}_4^+$ terhidrolisis menghasilkan $\\text{H}_3\\text{O}^+$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pasangan campuran larutan berikut yang dapat membentuk larutan penyangga (buffer) adalah...',
      options: [
        '$50\\text{ mL}$ $\\text{HCl}\\ 0{,}1\\text{ M}$ dan $50\\text{ mL}$ $\\text{NaCl}\\ 0{,}1\\text{ M}$',
        '$50\\text{ mL}$ $\\text{NH}_3\\ 0{,}1\\text{ M}$ dan $50\\text{ mL}$ $\\text{NH}_4\\text{Cl}\\ 0{,}1\\text{ M}$',
        '$50\\text{ mL}$ $\\text{CH}_3\\text{COOH}\\ 0{,}1\\text{ M}$ dan $50\\text{ mL}$ $\\text{NaOH}\\ 0{,}2\\text{ M}$',
        '$50\\text{ mL}$ $\\text{NaOH}\\ 0{,}1\\text{ M}$ dan $50\\text{ mL}$ $\\text{Na}_2\\text{SO}_4\\ 0{,}1\\text{ M}$'
      ],
      answer: 'B',
      hint: 'Larutan penyangga tersusun dari pasangan asam lemah dengan basa konjugasinya atau basa lemah dengan asam konjugasinya.',
      solution: '**Konsep:** Larutan penyangga (buffer) terbentuk dari campuran asam lemah dengan basa konjugasinya, atau basa lemah dengan asam konjugasinya. Kedua komponen tersebut harus terdapat bersama dalam larutan.\n\n**Analisis:** Mari periksa setiap campuran:\n- $\\text{HCl}$ (asam kuat) + $\\text{NaCl}$ (garam netral) tidak mengandung asam lemah berpasangan dengan basa konjugasinya, sehingga bukan penyangga.\n- $\\text{NH}_3$ (basa lemah) + $\\text{NH}_4\\text{Cl}$ (garam yang mengandung $\\text{NH}_4^+$, asam konjugasi dari $\\text{NH}_3$) langsung merupakan pasangan basa lemah–asam konjugasi, sehingga membentuk penyangga basa.\n- $\\text{CH}_3\\text{COOH}$ $0{,}1\\text{ M}$ + $\\text{NaOH}$ $0{,}2\\text{ M}$ dalam volume sama berarti NaOH berlebih (basa kuat berlebih), sehingga asam lemah habis dinetralkan dan larutan bukan penyangga.\n- $\\text{NaOH}$ (basa kuat) + $\\text{Na}_2\\text{SO}_4$ (garam netral) juga tidak memiliki pasangan basa lemah–asam konjugasi.\n\n**Kesimpulan:** Campuran yang membentuk larutan penyangga adalah $\\text{NH}_3$ dan $\\text{NH}_4\\text{Cl}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Nilai $\\text{pH}$ larutan asam asetat ($\\text{CH}_3\\text{COOH}$) $0{,}1\\text{ M}$ yang mempunyai tetapan ionisasi $K_a = 1{,}0 \\times 10^{-5}$ adalah...',
      options: [
        '$1$',
        '$2$',
        '$5$',
        '$3$'
      ],
      answer: 'D',
      hint: 'Gunakan rumus konsentrasi ion hidrogen untuk asam lemah monoprotik: $[\\text{H}^+] = \\sqrt{K_a \\cdot M_a}$.',
      solution: '**Diketahui:** Larutan $\\text{CH}_3\\text{COOH}$ $M_a = 0{,}1\\text{ M}$; $K_a = 1{,}0 \\times 10^{-5}$; asam lemah monoprotik.\n\n**Ditanya:** Nilai $\\text{pH}$ larutan.\n\n**Langkah Penyelesaian:**\n1. Untuk asam lemah monoprotik yang terionisasi sebagian, gunakan rumus:\n$$[\\text{H}^+] = \\sqrt{K_a \\cdot M_a}$$\n2. Substitusikan nilai $K_a$ dan $M_a$:\n$$[\\text{H}^+] = \\sqrt{1{,}0 \\times 10^{-5} \\times 0{,}1} = \\sqrt{10^{-6}} = 10^{-3}\\text{ M}$$\n3. Hitung $\\text{pH}$:\n$$\\text{pH} = -\\log[\\text{H}^+] = -\\log(10^{-3}) = 3$$\n\n**Kesimpulan:** Nilai $\\text{pH}$ larutan asam asetat tersebut adalah $3$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebanyak $25\\text{ mL}$ larutan asam sulfat ($\\text{H}_2\\text{SO}_4$) tepat dititrasi hingga titik ekuivalen menggunakan $50\\text{ mL}$ larutan $\\text{NaOH}\\ 0{,}2\\text{ M}$. Kemolaran larutan $\\text{H}_2\\text{SO}_4$ tersebut adalah...',
      options: [
        '$0{,}4\\text{ M}$',
        '$0{,}1\\text{ M}$',
        '$0{,}2\\text{ M}$',
        '$0{,}8\\text{ M}$'
      ],
      answer: 'C',
      hint: 'Terapkan rumus titrasi $n_a M_a V_a = n_b M_b V_b$ dengan valensi asam $n_a = 2$ dan valensi basa $n_b = 1$.',
      solution: '**Diketahui:** Volume $\\text{H}_2\\text{SO}_4$ $V_a = 25\\text{ mL}$; volume $\\text{NaOH}$ $V_b = 50\\text{ mL}$ dengan $M_b = 0{,}2\\text{ M}$; valensi asam $n_a = 2$ (menghasilkan $2\\text{ H}^+$) dan valensi basa $n_b = 1$ (menghasilkan $1\\text{ OH}^-$); tepat titik ekuivalen.\n\n**Ditanya:** Kemolaran larutan $\\text{H}_2\\text{SO}_4$ ($M_a$).\n\n**Langkah Penyelesaian:**\n1. Pada titik ekuivalen, mol ekuivalen asam sama dengan mol ekuivalen basa:\n$$n_a M_a V_a = n_b M_b V_b$$\n2. Substitusikan nilai yang diketahui:\n$$2 \\times M_a \\times 25 = 1 \\times 0{,}2 \\times 50$$\n$$50 M_a = 10$$\n3. Selesaikan untuk $M_a$:\n$$M_a = \\frac{10}{50} = 0{,}2\\text{ M}$$\n\n**Kesimpulan:** Kemolaran larutan $\\text{H}_2\\text{SO}_4$ tersebut adalah $0{,}2\\text{ M}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebanyak $100\\text{ mL}$ larutan $\\text{CH}_3\\text{COOH}\\ 0{,}2\\text{ M}$ ($K_a = 10^{-5}$) dicampurkan dengan $100\\text{ mL}$ larutan $\\text{CH}_3\\text{COONa}\\ 0{,}2\\text{ M}$. Nilai $\\text{pH}$ larutan penyangga yang dihasilkan adalah...',
      options: [
        '$4$',
        '$5$',
        '$6$',
        '$9$'
      ],
      answer: 'B',
      hint: 'Hitung perbandingan mol asam lemah terhadap mol garam basa konjugasinya dan masukkan ke $[\\text{H}^+] = K_a \\cdot (n_a / n_g)$.',
      solution: '**Diketahui:** $100\\text{ mL}$ $\\text{CH}_3\\text{COOH}$ $0{,}2\\text{ M}$ ($K_a = 10^{-5}$) dicampur dengan $100\\text{ mL}$ $\\text{CH}_3\\text{COONa}$ $0{,}2\\text{ M}$.\n\n**Ditanya:** Nilai $\\text{pH}$ larutan penyangga yang dihasilkan.\n\n**Langkah Penyelesaian:**\n1. Hitung mol asam lemah dan basa konjugasi. Volume keduanya sama sehingga perbandingan mol sama dengan perbandingan konsentrasi:\n$$n_a = 100\\text{ mL} \\times 0{,}2\\text{ M} = 20\\text{ mmol}, \\quad n_g = 100\\text{ mL} \\times 0{,}2\\text{ M} = 20\\text{ mmol}$$\n2. Gunakan rumus penyangga asam:\n$$[\\text{H}^+] = K_a \\frac{n_a}{n_g} = 10^{-5} \\times \\frac{20}{20} = 10^{-5}\\text{ M}$$\n3. Hitung $\\text{pH}$:\n$$\\text{pH} = -\\log[\\text{H}^+] = -\\log(10^{-5}) = 5$$\n\n**Kesimpulan:** Nilai $\\text{pH}$ larutan penyangga tersebut adalah $5$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Jika diketahui $K_a\\ \\text{CH}_3\\text{COOH} = 10^{-5}$ dan $K_w = 10^{-14}$, nilai $\\text{pH}$ larutan garam natrium asetat ($\\text{CH}_3\\text{COONa}$) $0{,}1\\text{ M}$ adalah...',
      options: [
        '$9$',
        '$5$',
        '$8$',
        '$10$'
      ],
      answer: 'A',
      hint: 'Garam $\\text{CH}_3\\text{COONa}$ berasal dari asam lemah dan basa kuat sehingga bersifat basa; gunakan rumus hidrolisis $[\\text{OH}^-] = \\sqrt{(K_w / K_a) \\cdot M_{\\text{anion}}}$.',
      solution: '**Diketahui:** Garam $\\text{CH}_3\\text{COONa}$ $M = 0{,}1\\text{ M}$; $K_a\\ \\text{CH}_3\\text{COOH} = 10^{-5}$; $K_w = 10^{-14}$.\n\n**Ditanya:** Nilai $\\text{pH}$ larutan garam.\n\n**Langkah Penyelesaian:**\n1. Garam $\\text{CH}_3\\text{COONa}$ berasal dari asam lemah $\\text{CH}_3\\text{COOH}$ dan basa kuat $\\text{NaOH}$, sehingga anion $\\text{CH}_3\\text{COO}^-$ terhidrolisis dan larutan bersifat basa. Tetapan hidrolisisnya $K_h = K_w / K_a$.\n2. Hitung konsentrasi ion $\\text{OH}^-$:\n$$[\\text{OH}^-] = \\sqrt{\\frac{K_w}{K_a} \\cdot M} = \\sqrt{\\frac{10^{-14}}{10^{-5}} \\times 0{,}1} = \\sqrt{10^{-9} \\times 10^{-1}} = \\sqrt{10^{-10}} = 10^{-5}\\text{ M}$$\n3. Hitung $\\text{pOH}$ lalu $\\text{pH}$:\n$$\\text{pOH} = -\\log(10^{-5}) = 5 \\Rightarrow \\text{pH} = 14 - \\text{pOH} = 14 - 5 = 9$$\n\n**Kesimpulan:** Nilai $\\text{pH}$ larutan $\\text{CH}_3\\text{COONa}$ $0{,}1\\text{ M}$ adalah $9$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Diketahui tetapan hasil kali kelarutan ($K_{sp}$) magnesium hidroksida $\\text{Mg(OH)}_2$ pada suhu $25^\\circ\\text{C}$ adalah $4 \\times 10^{-12}$. Kelarutan molar ($s$) $\\text{Mg(OH)}_2$ dalam air murni pada suhu tersebut adalah...',
      options: [
        '$2 \\times 10^{-6}\\text{ M}$',
        '$1 \\times 10^{-6}\\text{ M}$',
        '$1 \\times 10^{-4}\\text{ M}$',
        '$4 \\times 10^{-4}\\text{ M}$'
      ],
      answer: 'C',
      hint: 'Tuliskan kesetimbangan kelarutan $\\text{Mg(OH)}_2(s) \\rightleftharpoons \\text{Mg}^{2+}(aq) + 2\\text{OH}^-(aq)$ untuk memperoleh ungkapan $K_{sp} = 4s^3$.',
      solution: '**Diketahui:** $K_{sp}\\ \\text{Mg(OH)}_2 = 4 \\times 10^{-12}$ pada $25^\\circ\\text{C}$.\n\n**Ditanya:** Kelarutan molar $s$ $\\text{Mg(OH)}_2$ dalam air murni.\n\n**Langkah Penyelesaian:**\n1. Tuliskan kesetimbangan pelarutan:\n$$\\text{Mg(OH)}_2(s) \\rightleftharpoons \\text{Mg}^{2+}(aq) + 2\\text{OH}^-(aq)$$\n2. Misalkan kelarutan molar $= s$, maka sesuai koefisien:\n$$[\\text{Mg}^{2+}] = s, \\quad [\\text{OH}^-] = 2s$$\n3. Substitusikan ke ungkapan $K_{sp}$:\n$$K_{sp} = [\\text{Mg}^{2+}][\\text{OH}^-]^2 = s(2s)^2 = 4s^3$$\n$$4s^3 = 4 \\times 10^{-12} \\Rightarrow s^3 = 10^{-12} \\Rightarrow s = \\sqrt[3]{10^{-12}} = 10^{-4}\\text{ M}$$\n\n**Kesimpulan:** Kelarutan molar $\\text{Mg(OH)}_2$ dalam air murni adalah $1 \\times 10^{-4}\\text{ M}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebanyak $100\\text{ mL}$ larutan $\\text{NH}_3\\ 0{,}3\\text{ M}$ ($K_b = 10^{-5}$) dicampurkan dengan $100\\text{ mL}$ larutan $\\text{HCl}\\ 0{,}1\\text{ M}$. Jika diketahui $\\log 2 = 0{,}3$, nilai $\\text{pH}$ larutan campuran tersebut adalah...',
      options: [
        '$4{,}7$',
        '$8{,}7$',
        '$9{,}0$',
        '$9{,}3$'
      ],
      answer: 'D',
      hint: 'Hitung mol sisa basa lemah $\\text{NH}_3$ dan mol garam $\\text{NH}_4\\text{Cl}$ yang terbentuk dari reaksi pembatas $\\text{HCl}$, lalu hitung $[\\text{OH}^-]$ sistem penyangga.',
      solution: '**Diketahui:** $100\\text{ mL}$ $\\text{NH}_3$ $0{,}3\\text{ M}$ ($K_b = 10^{-5}$) dicampur dengan $100\\text{ mL}$ $\\text{HCl}$ $0{,}1\\text{ M}$; $\\log 2 = 0{,}3$.\n\n**Ditanya:** Nilai $\\text{pH}$ larutan campuran.\n\n**Langkah Penyelesaian:**\n1. Hitung mol awal masing-masing:\n$$n_{\\text{NH}_3} = 100 \\times 0{,}3 = 30\\text{ mmol}, \\quad n_{\\text{HCl}} = 100 \\times 0{,}1 = 10\\text{ mmol}$$\n2. Reaksi penetralan $\\text{NH}_3 + \\text{HCl} \\longrightarrow \\text{NH}_4\\text{Cl}$ dibatasi oleh $\\text{HCl}$ ($10\\text{ mmol}$), sehingga tersisa basa lemah dan terbentuk garam/asam konjugasi:\n$$n_{\\text{NH}_3\\text{ sisa}} = 30 - 10 = 20\\text{ mmol}, \\quad n_{\\text{NH}_4^+} = 10\\text{ mmol}$$\nCampuran ini merupakan penyangga basa.\n3. Hitung $[\\text{OH}^-]$ dengan rumus penyangga basa:\n$$[\\text{OH}^-] = K_b \\frac{n_{\\text{basa}}}{n_{\\text{asam konjugasi}}} = 10^{-5} \\times \\frac{20}{10} = 2 \\times 10^{-5}\\text{ M}$$\n4. Hitung $\\text{pOH}$ dan $\\text{pH}$:\n$$\\text{pOH} = -\\log(2 \\times 10^{-5}) = 5 - \\log 2 = 5 - 0{,}3 = 4{,}7$$\n$$\\text{pH} = 14 - 4{,}7 = 9{,}3$$\n\n**Kesimpulan:** Nilai $\\text{pH}$ larutan campuran adalah $9{,}3$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebanyak $50\\text{ mL}$ larutan $\\text{CH}_3\\text{COOH}\\ 0{,}2\\text{ M}$ ($K_a = 10^{-5}$) dititrasi tepat mencapai titik ekuivalen oleh $50\\text{ mL}$ larutan $\\text{NaOH}\\ 0{,}2\\text{ M}$ ($K_w = 10^{-14}$). Nilai $\\text{pH}$ pada titik ekuivalen beserta indikator yang paling tepat untuk mendeteksinya adalah...',
      options: [
        '$\\text{pH} = 9$ dengan indikator fenolftalein (trayek $\\text{pH}\\ 8{,}3\\text{–}10{,}0$)',
        '$\\text{pH} = 7$ dengan indikator bromtimol biru (trayek $\\text{pH}\\ 6{,}0\\text{–}7{,}6$)',
        '$\\text{pH} = 5$ dengan indikator metil merah (trayek $\\text{pH}\\ 4{,}2\\text{–}6{,}3$)',
        '$\\text{pH} = 8{,}85$ dengan indikator metil jingga (trayek $\\text{pH}\\ 3{,}1\\text{–}4{,}4$)'
      ],
      answer: 'A',
      hint: 'Pada titik ekuivalen keduanya tepat habis membentuk garam $\\text{CH}_3\\text{COONa}$ dalam volume total $100\\text{ mL}$; hitung molaritas garam lalu terapkan rumus hidrolisis.',
      solution: '**Diketahui:** $50\\text{ mL}$ $\\text{CH}_3\\text{COOH}$ $0{,}2\\text{ M}$ ($K_a = 10^{-5}$) dititrasi dengan $50\\text{ mL}$ $\\text{NaOH}$ $0{,}2\\text{ M}$ ($K_w = 10^{-14}$) hingga titik ekuivalen.\n\n**Ditanya:** Nilai $\\text{pH}$ pada titik ekuivalen dan indikator yang tepat.\n\n**Langkah Penyelesaian:**\n1. Hitung mol asam dan basa:\n$$n_{\\text{asam}} = 50 \\times 0{,}2 = 10\\text{ mmol}, \\quad n_{\\text{basa}} = 50 \\times 0{,}2 = 10\\text{ mmol}$$\nKeduanya tepat habis bereaksi membentuk $10\\text{ mmol}$ garam $\\text{CH}_3\\text{COONa}$ dalam volume total $V = 50 + 50 = 100\\text{ mL}$.\n2. Hitung molaritas garam:\n$$M_{\\text{garam}} = \\frac{10\\text{ mmol}}{100\\text{ mL}} = 0{,}1\\text{ M}$$\n3. Garam berasal dari asam lemah dan basa kuat sehingga terhidrolisis basa (anion $\\text{CH}_3\\text{COO}^-$):\n$$[\\text{OH}^-] = \\sqrt{\\frac{K_w}{K_a} \\cdot M} = \\sqrt{\\frac{10^{-14}}{10^{-5}} \\times 0{,}1} = \\sqrt{10^{-10}} = 10^{-5}\\text{ M}$$\n$$\\text{pOH} = 5 \\Rightarrow \\text{pH} = 14 - 5 = 9$$\n4. Indikator harus memiliki trayek perubahan warna yang mencakup $\\text{pH} = 9$, yaitu fenolftalein (trayek pH $8{,}3$ sampai $10{,}0$). Metil merah, metil jingga, dan bromtimol biru memiliki trayek di sekitar asam atau netral sehingga tidak tepat.\n\n**Kesimpulan:** $\\text{pH}$ titik ekuivalen adalah $9$ dan indikator yang tepat adalah fenolftalein.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Suatu larutan penyangga bervolume $1\\text{ liter}$ mengandung $0{,}3\\text{ mol}$ $\\text{CH}_3\\text{COOH}$ ($K_a = 10^{-5}$) dan $0{,}3\\text{ mol}$ $\\text{CH}_3\\text{COONa}$ dengan $\\text{pH}$ awal $5{,}0$. Jika ke dalam larutan tersebut ditambahkan $0{,}1\\text{ mol}$ padatan $\\text{NaOH}$ (perubahan volume diabaikan) dan diketahui $\\log 2 = 0{,}3$, nilai $\\text{pH}$ larutan menjadi...',
      options: [
        '$4{,}7$',
        '$5{,}0$',
        '$5{,}3$',
        '$13{,}0$'
      ],
      answer: 'C',
      hint: 'Ion $\\text{OH}^-$ dari basa kuat $\\text{NaOH}$ akan bereaksi dengan asam lemah $\\text{CH}_3\\text{COOH}$ sehingga mol asam berkurang $0{,}1\\text{ mol}$ dan mol basa konjugasi bertambah $0{,}1\\text{ mol}$.',
      solution: '**Diketahui:** $V = 1\\text{ L}$; penyangga berisi $0{,}3\\text{ mol}$ $\\text{CH}_3\\text{COOH}$ dan $0{,}3\\text{ mol}$ $\\text{CH}_3\\text{COONa}$; $K_a = 10^{-5}$; ditambahkan $0{,}1\\text{ mol}$ $\\text{NaOH}$ padat; $\\log 2 = 0{,}3$; perubahan volume diabaikan.\n\n**Ditanya:** Nilai $\\text{pH}$ larutan setelah penambahan.\n\n**Langkah Penyelesaian:**\n1. Ion $\\text{OH}^-$ dari $\\text{NaOH}$ dinetralkan oleh asam lemah:\n$$\\text{CH}_3\\text{COOH} + \\text{OH}^- \\longrightarrow \\text{CH}_3\\text{COO}^- + \\text{H}_2\\text{O}$$\n2. Susun mol setelah reaksi (volume $1\\text{ L}$):\n$$n_{\\text{CH}_3\\text{COOH}} = 0{,}3 - 0{,}1 = 0{,}2\\text{ mol}, \\quad n_{\\text{CH}_3\\text{COO}^-} = 0{,}3 + 0{,}1 = 0{,}4\\text{ mol}$$\n3. Hitung $[\\text{H}^+]$ larutan penyangga:\n$$[\\text{H}^+] = K_a \\frac{n_{\\text{asam}}}{n_{\\text{basa konjugasi}}} = 10^{-5} \\times \\frac{0{,}2}{0{,}4} = 5 \\times 10^{-6}\\text{ M}$$\n4. Hitung $\\text{pH}$ dengan $\\log 5 = \\log(10/2) = 1 - \\log 2 = 0{,}7$:\n$$\\text{pH} = -\\log(5 \\times 10^{-6}) = 6 - \\log 5 = 6 - 0{,}7 = 5{,}3$$\n\n**Kesimpulan:** Nilai $\\text{pH}$ larutan penyangga setelah penambahan NaOH menjadi $5{,}3$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Diketahui tetapan hasil kali kelarutan $K_{sp}\\ \\text{AgCl} = 1{,}6 \\times 10^{-10}$ pada suhu $25^\\circ\\text{C}$. Kelarutan molar $\\text{AgCl}$ di dalam larutan kalsium klorida ($\\text{CaCl}_2$) $0{,}04\\text{ M}$ adalah...',
      options: [
        '$4{,}0 \\times 10^{-9}\\text{ M}$',
        '$2{,}0 \\times 10^{-9}\\text{ M}$',
        '$1{,}3 \\times 10^{-5}\\text{ M}$',
        '$6{,}4 \\times 10^{-12}\\text{ M}$'
      ],
      answer: 'B',
      hint: 'Perhatikan bahwa setiap $1\\text{ mol}$ $\\text{CaCl}_2$ terionisasi menghasilkan $2\\text{ mol}$ ion senama $\\text{Cl}^-$.',
      solution: '**Diketahui:** $K_{sp}\\ \\text{AgCl} = 1{,}6 \\times 10^{-10}$ pada $25^\\circ\\text{C}$; larutan $\\text{CaCl}_2$ $0{,}04\\text{ M}$.\n\n**Ditanya:** Kelarutan molar $\\text{AgCl}$ dalam larutan tersebut.\n\n**Langkah Penyelesaian:**\n1. Tuliskan ionisasi $\\text{CaCl}_2$ untuk menentukan konsentrasi ion senama $\\text{Cl}^-$:\n$$\\text{CaCl}_2 \\longrightarrow \\text{Ca}^{2+} + 2\\text{Cl}^-$$\n$$[\\text{Cl}^-] = 2 \\times 0{,}04\\text{ M} = 0{,}08\\text{ M}$$\n2. Misalkan kelarutan $\\text{AgCl}$ adalah $s$, maka:\n$$\\text{AgCl}(s) \\rightleftharpoons \\text{Ag}^+(aq) + \\text{Cl}^-(aq)$$\n$$[\\text{Ag}^+] = s, \\quad [\\text{Cl}^-] = 0{,}08 + s \\approx 0{,}08\\text{ M}$$\nKarena $s$ sangat kecil dibandingkan $0{,}08\\text{ M}$ (efek ion senama), $s$ pada $[\\text{Cl}^-]$ dapat diabaikan.\n3. Substitusikan ke $K_{sp}$:\n$$K_{sp} = [\\text{Ag}^+][\\text{Cl}^-] \\Rightarrow 1{,}6 \\times 10^{-10} = s \\times 0{,}08$$\n$$s = \\frac{1{,}6 \\times 10^{-10}}{8 \\times 10^{-2}} = 0{,}2 \\times 10^{-8} = 2{,}0 \\times 10^{-9}\\text{ M}$$\n\n**Kesimpulan:** Kelarutan molar $\\text{AgCl}$ dalam larutan $\\text{CaCl}_2$ $0{,}04\\text{ M}$ adalah $2{,}0 \\times 10^{-9}\\text{ M}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebanyak $100\\text{ mL}$ larutan $\\text{Pb(NO}_3)_2\\ 2 \\times 10^{-3}\\text{ M}$ dicampurkan dengan $100\\text{ mL}$ larutan $\\text{NaI}\\ 4 \\times 10^{-3}\\text{ M}$. Jika diketahui $K_{sp}\\ \\text{PbI}_2 = 8 \\times 10^{-9}$, pernyataan yang tepat mengenai keadaan campuran tersebut adalah...',
      options: [
        'tidak terbentuk endapan $\\text{PbI}_2$ karena $Q_{sp} = 4 \\times 10^{-9} < K_{sp}$',
        'tepat jenuh tanpa endapan karena $Q_{sp} = 8 \\times 10^{-9} = K_{sp}$',
        'terbentuk endapan $\\text{PbI}_2$ karena $Q_{sp} = 3{,}2 \\times 10^{-8} > K_{sp}$',
        'terbentuk endapan $\\text{PbI}_2$ karena $Q_{sp} = 2 \\times 10^{-6} > K_{sp}$'
      ],
      answer: 'A',
      hint: 'Hitung terlebih dahulu konsentrasi masing-masing ion setelah pengenceran dalam volume total $200\\text{ mL}$, lalu substitusikan ke $Q_{sp} = [\\text{Pb}^{2+}][\\text{I}^-]^2$.',
      solution: '**Diketahui:** $100\\text{ mL}$ $\\text{Pb(NO}_3)_2$ $2 \\times 10^{-3}\\text{ M}$ dicampur dengan $100\\text{ mL}$ $\\text{NaI}$ $4 \\times 10^{-3}\\text{ M}$; $K_{sp}\\ \\text{PbI}_2 = 8 \\times 10^{-9}$.\n\n**Ditanya:** Keadaan campuran (terbentuk endapan atau tidak) berdasarkan perbandingan $Q_{sp}$ dan $K_{sp}$.\n\n**Langkah Penyelesaian:**\n1. Hitung volume total dan konsentrasi ion setelah pengenceran:\n$$V_{\\text{total}} = 100 + 100 = 200\\text{ mL}$$\n$$[\\text{Pb}^{2+}] = \\frac{100}{200} \\times 2 \\times 10^{-3} = 1 \\times 10^{-3}\\text{ M}$$\n$$[\\text{I}^-] = \\frac{100}{200} \\times 4 \\times 10^{-3} = 2 \\times 10^{-3}\\text{ M}$$\n2. Hitung hasil kali ion untuk $\\text{PbI}_2$:\n$$\\text{PbI}_2(s) \\rightleftharpoons \\text{Pb}^{2+}(aq) + 2\\text{I}^-(aq)$$\n$$Q_{sp} = [\\text{Pb}^{2+}][\\text{I}^-]^2 = (1 \\times 10^{-3})(2 \\times 10^{-3})^2 = (1 \\times 10^{-3})(4 \\times 10^{-6}) = 4 \\times 10^{-9}$$\n3. Bandingkan $Q_{sp}$ dengan $K_{sp}$:\n$$Q_{sp} = 4 \\times 10^{-9} < K_{sp} = 8 \\times 10^{-9}$$\nKarena $Q_{sp} < K_{sp}$, larutan belum jenuh sehingga $\\text{PbI}_2$ belum mengendap.\n\n**Kesimpulan:** Tidak terbentuk endapan $\\text{PbI}_2$ karena $Q_{sp} < K_{sp}$.\n\nJawaban: **A**.'
    })
  ]
});
