import { bab, soal } from '../author.js';

export default bab({
  grade: 11,
  number: 3,
  slug: 'dinamika-rotasi-dan-kesetimbangan',
  title: 'Dinamika Rotasi dan Kesetimbangan Benda Tegar',
  element: 'Pemahaman Fisika: mekanika, dinamika rotasi, dan kesetimbangan benda tegar',
  summary: {
    overview: 'Mengapa gagang pintu dipasang jauh dari engsel, bagaimana penari es dapat mempercepat putarannya hanya dengan merapatkan tangan, dan mengapa tangga bisa tergelincir jika terlalu landai? Bab ini membahas torsi (momen gaya), momen inersia benda tegar, Hukum II Newton untuk gerak rotasi dan gerak menggelinding, hukum kekekalan momentum sudut, syarat kesetimbangan statis benda tegar, serta penentuan titik berat benda.',
    coreConcepts: [
      'Momen Gaya (Torsi): Torsi ($\\tau$) adalah besaran yang menyebabkan benda berputar terhadap suatu poros: $\\tau = r F \\sin\\theta$, dengan $r$ jarak dari poros ke titik kerja gaya dan $\\theta$ sudut antara $\\vec{r}$ dan $\\vec{F}$. Gaya yang garis kerjanya melewati poros ($\\theta = 0^\\circ$ atau $180^\\circ$) menghasilkan torsi nol. Tanda torsi dibedakan berdasarkan kecenderungan putaran searah atau berlawanan jarum jam.',
      'Momen Inersia Partikel dan Benda Tegar: Momen inersia ($I$) mengukur kelembaman benda terhadap perubahan gerak rotasi. Untuk sistem partikel diskret $I = \\sum m_i r_i^2$, sedangkan untuk benda tegar simetris berbentuk $I = k m R^2$: silinder pejal $k = \\tfrac{1}{2}$, silinder tipis berongga $k = 1$, bola pejal $k = \\tfrac{2}{5}$, dan bola berongga $k = \\tfrac{2}{3}$. Batang homogen bermassa $m$ dan panjang $L$ memiliki $I = \\tfrac{1}{12}mL^2$ di pusat dan $I = \\tfrac{1}{3}mL^2$ di ujung.',
      'Hukum II Newton Rotasi dan Gerak Menggelinding: Hubungan torsi total dengan percepatan sudut adalah $\\Sigma\\tau = I\\alpha$. Benda yang menggelinding tanpa selip memadukan gerak translasi dan rotasi ($v = \\omega R$, $a = \\alpha R$), sehingga energi kinetik totalnya $E_k = \\tfrac{1}{2}mv^2 + \\tfrac{1}{2}I\\omega^2 = \\tfrac{1}{2}mv^2(1 + k)$ dan percepatannya menuruni bidang miring adalah $a = \\dfrac{g\\sin\\theta}{1 + k}$.',
      'Momentum Sudut dan Kekekalannya: Momentum sudut benda berputar didefinisikan sebagai $L = I\\omega$. Jika resultan torsi eksternal terhadap poros nol ($\\Sigma\\tau = 0$), momentum sudut sistem kekal: $I_1\\omega_1 = I_2\\omega_2$. Ketika penari es merapatkan lengannya, momen inersia $I$ mengecil sehingga kecepatan sudut $\\omega$ meningkat.',
      'Syarat Kesetimbangan Benda Tegar: Benda tegar berada dalam kesetimbangan statis bila tidak mengalami percepatan translasi maupun rotasi, yakni memenuhi syarat $\\Sigma F_x = 0$, $\\Sigma F_y = 0$, dan $\\Sigma\\tau = 0$ terhadap titik poros mana pun yang dipilih.',
      'Titik Berat Benda: Titik berat adalah titik tangkap resultan gaya berat seluruh bagian benda. Untuk gabungan bangun datar homogen dengan luas $A_i$ dan titik berat $(x_i, y_i)$, koordinat titik berat gabungan ditentukan oleh $x_0 = \\dfrac{\\sum A_i x_i}{\\sum A_i}$ dan $y_0 = \\dfrac{\\sum A_i y_i}{\\sum A_i}$. Kesetimbangan benda dapat bersifat stabil, labil, atau netral.'
    ],
    keyFormulas: [
      { label: 'Momen gaya (torsi)', formula: '\\tau = r F \\sin\\theta' },
      { label: 'Momen inersia & Hukum II Newton rotasi', formula: 'I = \\sum m_i r_i^2 \\qquad \\Sigma\\tau = I\\alpha' },
      { label: 'Energi kinetik menggelinding', formula: 'E_{k,\\text{tot}} = \\tfrac{1}{2}mv^2 + \\tfrac{1}{2}I\\omega^2 = \\tfrac{1}{2}mv^2\\left(1 + \\dfrac{I}{mR^2}\\right)' },
      { label: 'Kekekalan momentum sudut', formula: 'L = I\\omega \\qquad I_1\\omega_1 = I_2\\omega_2' },
      { label: 'Kesetimbangan & titik berat', formula: '\\Sigma F = 0,\\ \\Sigma\\tau = 0 \\qquad x_0 = \\dfrac{\\sum A_i x_i}{\\sum A_i},\\quad y_0 = \\dfrac{\\sum A_i y_i}{\\sum A_i}' }
    ],
    workedExamples: [
      {
        title: 'Resultan torsi pada batang',
        problem: 'Batang ringan AC sepanjang $4\\text{ m}$ berporos di titik A. Pada jarak $2\\text{ m}$ dari A bekerja gaya $F_1 = 15\\text{ N}$ tegak lurus batang ke atas, dan di ujung C ($4\\text{ m}$ dari A) bekerja gaya $F_2 = 20\\text{ N}$ ke bawah membentuk sudut $30^\\circ$ terhadap batang. Hitung resultan torsi terhadap poros A.',
        solution: 'Torsi $F_1$ memutar berlawanan jarum jam: $\\tau_1 = 2 \\times 15 \\times \\sin 90^\\circ = 30\\text{ N}\\cdot\\text{m}$.\nTorsi $F_2$ memutar searah jarum jam: $\\tau_2 = 4 \\times 20 \\times \\sin 30^\\circ = 40\\text{ N}\\cdot\\text{m}$.\nResultan torsi: $\\Sigma\\tau = 40 - 30 = 10\\text{ N}\\cdot\\text{m}$ searah jarum jam.'
      },
      {
        title: 'Katrol bermassa menarik beban',
        problem: 'Katrol berbentuk silinder pejal bermassa $4\\text{ kg}$ ($I = \\tfrac{1}{2}m_k R^2$) berputar bebas pada porosnya. Tali yang melilit katrol digantungi beban bermassa $6\\text{ kg}$ ($g = 10\\text{ m/s}^2$). Tentukan percepatan turunnya beban.',
        solution: 'Pada beban: $mg - T = ma$. Pada katrol: $TR = I\\alpha = \\tfrac{1}{2}m_k R^2 \\cdot \\dfrac{a}{R} \\Rightarrow T = \\tfrac{1}{2}m_k a$.\nGabungkan keduanya: $mg = (m + \\tfrac{1}{2}m_k)a \\Rightarrow 60 = (6 + 2)a \\Rightarrow a = 7{,}5\\text{ m/s}^2$.'
      },
      {
        title: 'Titik berat bidang homogen bentuk huruf L',
        problem: 'Sebuah pelat tipis homogen terdiri atas persegi panjang mendatar $6\\text{ cm} \\times 2\\text{ cm}$ ($x \\in [0,6], y \\in [0,2]$) dan persegi panjang tegak $2\\text{ cm} \\times 4\\text{ cm}$ di kiri atasnya ($x \\in [0,2], y \\in [2,6]$). Tentukan koordinat titik berat pelat.',
        solution: 'Bagian 1: $A_1 = 12\\text{ cm}^2$, $(x_1, y_1) = (3, 1)$.\nBagian 2: $A_2 = 8\\text{ cm}^2$, $(x_2, y_2) = (1, 4)$.\n$x_0 = \\dfrac{12(3) + 8(1)}{12 + 8} = \\dfrac{44}{20} = 2{,}2\\text{ cm}$, dan $y_0 = \\dfrac{12(1) + 8(4)}{20} = 2{,}2\\text{ cm}$.'
      }
    ],
    misconceptions: [
      'Menganggap torsi selalu sama dengan $r \\times F$ tanpa memperhitungkan sudut kerja gaya. Jika gaya sejajar dengan lengan posisi ($\\theta = 0^\\circ$), torsinya nol.',
      'Mengira benda bermassa lebih besar akan lebih cepat menuruni bidang miring saat menggelinding. Percepatan menggelinding bergantung pada faktor bentuk $k = I/(mR^2)$, bukan massa maupun jari-jarinya.',
      'Menganggap benda yang memenuhi $\\Sigma F = 0$ pasti diam setimbang. Jika terdapat pasangan gaya sejajar berlawanan arah (kopel), $\\Sigma F = 0$ tetapi $\\Sigma\\tau \\neq 0$ sehingga benda tetap berotasi.'
    ],
    tutorTip: 'Dalam soal kesetimbangan benda tegar (batang bersandar atau berengsel), pilihlah titik poros tepat di tempat gaya reaksi engsel bekerja agar gaya yang tidak diketahui itu tidak masuk ke persamaan $\\Sigma\\tau = 0$.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Sebuah kunci pas sepanjang $0{,}4\\text{ m}$ digunakan untuk memutar baut dengan gaya tarik $50\\text{ N}$ membentuk sudut $30^\\circ$ terhadap lengan kunci pas. Besar momen gaya (torsi) yang dihasilkan terhadap poros baut adalah...',
      options: ['10 N·m', '20 N·m', '17,3 N·m', '5 N·m'],
      answer: 'A',
      hint: 'Gunakan $\\tau = r F \\sin\\theta$ dengan $\\sin 30^\\circ = 0{,}5$.',
      solution: '**Diketahui:**\n- Panjang lengan kunci pas $r = 0{,}4\\text{ m}$\n- Gaya tarik $F = 50\\text{ N}$\n- Sudut antara gaya dan lengan $θ = 30^\\circ$ dengan $\\sin 30^\\circ = 0{,}5$\n\n**Ditanya:** Besar momen gaya terhadap poros baut ($\\tau$).\n\n**Langkah Penyelesaian:**\n1. Momen gaya besarnya hasil kali lengan, gaya, dan sinus sudut antara gaya dengan lengan:\n$$\\tau = r F \\sin\\theta$$\n2. Substitusi nilai dengan satuan:\n$$\\tau = 0{,}4\\text{ m} \\times 50\\text{ N} \\times \\sin 30^\\circ = 0{,}4\\text{ m} \\times 50\\text{ N} \\times 0{,}5 = 10\\text{ N}\\cdot\\text{m}$$\n\n**Kesimpulan:** Momen gaya yang dihasilkan terhadap poros baut adalah $10\\text{ N}\\cdot\\text{m}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Tiga partikel identik masing-masing bermassa $2\\text{ kg}$ terpasang pada batang ringan tak bermassa: partikel pertama di poros ($r_1 = 0$), partikel kedua berjarak $1\\text{ m}$, dan partikel ketiga berjarak $2\\text{ m}$ dari poros. Momen inersia sistem terhadap poros tersebut adalah...',
      options: ['6 kg·m²', '14 kg·m²', '8 kg·m²', '10 kg·m²'],
      answer: 'D',
      hint: 'Jumlahkan $m_i r_i^2$ untuk seluruh partikel.',
      solution: '**Diketahui:**\n- Tiga partikel identik, masing-masing bermassa $m = 2\\text{ kg}$\n- Jarak terhadap poros: $r_1 = 0$, $r_2 = 1\\text{ m}$, $r_3 = 2\\text{ m}$\n- Batang penghubung ringan tak bermassa\n\n**Ditanya:** Momen inersia sistem terhadap poros ($I$).\n\n**Langkah Penyelesaian:**\n1. Momen inersia sistem partikel adalah jumlah hasil kali massa dengan kuadrat jarak terhadap poros:\n$$I = \\sum m_i r_i^2 = m(r_1^2 + r_2^2 + r_3^2)$$\n2. Substitusi nilai:\n$$I = 2\\text{ kg} \\times \\left((0\\text{ m})^2 + (1\\text{ m})^2 + (2\\text{ m})^2\\right) = 2\\text{ kg} \\times (0 + 1 + 4)\\text{ m}^2 = 2 \\times 5\\text{ kg}\\cdot\\text{m}^2 = 10\\text{ kg}\\cdot\\text{m}^2$$\n\n**Kesimpulan:** Momen inersia total ketiga partikel terhadap poros adalah $10\\text{ kg}\\cdot\\text{m}^2$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Seorang penari es yang sedang berputar cepat merapatkan kedua lengannya ke tubuh sehingga kecepatan sudutnya meningkat drastis. Penjelasan fisika yang tepat atas peristiwa ini adalah...',
      options: [
        'torsi eksternal bertambah besar karena lengan ditarik ke dalam',
        'momen inersia mengecil sehingga kecepatan sudut membesar agar momentum sudut $I\\omega$ tetap',
        'energi kinetik rotasi tetap konstan selama penari merapatkan lengan',
        'momen inersia membesar berbanding lurus dengan kecepatan sudut'
      ],
      answer: 'B',
      hint: 'Tidak ada torsi luar berarti momentum sudut $L = I\\omega$ bersifat kekal.',
      solution: '**Konsep:** Pada gerak rotasi, momentum sudut didefinisikan $L = I\\omega$. Jika tidak ada torsi dari luar yang bekerja pada sistem, momentum sudut sistem bersifat kekal.\n\n**Analisis:** Saat penari merapatkan kedua lengannya ke tubuh, massa tubuhnya menjadi lebih dekat ke sumbu putar sehingga momen inersia $I$ mengecil. Karena tidak ada torsi luar, momentum sudut $L = I\\omega$ harus tetap. Agar hasil kali $I\\omega$ konstan ketika $I$ mengecil, kecepatan sudut $\\omega$ harus membesar. Energi kinetik rotasi tidak tetap karena penari melakukan usaha saat menarik lengannya ke dalam.\n\n**Kesimpulan:** Momen inersia yang mengecil menyebabkan kecepatan sudut penari membesar agar momentum sudut tetap kekal.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Suatu benda tegar dikatakan berada dalam kesetimbangan statis sempurna apabila memenuhi syarat...',
      options: [
        'resultan gaya sama dengan nol meskipun resultan torsi tidak nol',
        'resultan torsi sama dengan nol meskipun benda masih bergerak dipercepat',
        'resultan gaya sama dengan nol dan resultan momen gaya terhadap titik mana pun sama dengan nol',
        'kecepatan sudut benda terus bertambah secara beraturan'
      ],
      answer: 'C',
      hint: 'Kesetimbangan benda tegar menuntut tidak adanya percepatan translasi dan percepatan rotasi.',
      solution: '**Konsep:** Benda tegar berada dalam kesetimbangan statis sempurna apabila tidak mengalami percepatan translasi maupun percepatan rotasi. Artinya, benda tersebut tidak bergerak atau diam.\n\n**Analisis:** Syarat pertama adalah resultan gaya sama dengan nol, $\\Sigma F = 0$, agar titik pusat massa tidak mengalami percepatan translasi. Syarat kedua adalah resultan momen gaya sama dengan nol terhadap titik mana pun, $\\Sigma\\tau = 0$, agar benda tidak mengalami percepatan sudut. Kedua syarat harus dipenuhi bersama-sama; resultan gaya nol saja belum menjamin kesetimbangan jika masih ada resultan torsi yang memutar benda.\n\n**Kesimpulan:** Kesetimbangan statis sempurna memenuhi $\\Sigma F = 0$ dan $\\Sigma\\tau = 0$ terhadap titik mana pun.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebuah bola pejal ($I = \\tfrac{2}{5}mR^2$), silinder pejal ($I = \\tfrac{1}{2}mR^2$), dan cincin tipis berongga ($I = mR^2$) dilepaskan bersamaan dari puncak bidang miring dan menggelinding tanpa selip. Urutan benda yang paling cepat hingga paling lambat tiba di dasar bidang miring adalah...',
      options: [
        'bola pejal, silinder pejal, lalu cincin tipis',
        'cincin tipis, silinder pejal, lalu bola pejal',
        'silinder pejal, bola pejal, lalu cincin tipis',
        'ketiganya tiba bersamaan jika massanya sama'
      ],
      answer: 'A',
      hint: 'Percepatan di bidang miring adalah $a = \\dfrac{g\\sin\\theta}{1 + k}$; semakin kecil nilai $k$, semakin besar percepatannya.',
      solution: '**Konsep:** Benda yang menggelinding tanpa selip dari puncak bidang miring mengalami percepatan pusat massa yang bergantung pada bentuk benda melalui hubungan $I = k m R^2$.\n\n**Analisis:** Untuk bola pejal $k = \\frac{2}{5} = 0{,}4$, silinder pejal $k = \\frac{1}{2} = 0{,}5$, dan cincin tipis $k = 1$. Dengan menggabungkan gerak translasi dan rotasi, percepatan di bidang miring adalah:\n$$a = \\frac{g\\sin\\theta}{1 + k}$$\nKarena $g$ dan $\\theta$ sama untuk ketiganya, semakin kecil nilai $k$ semakin besar percepatan sehingga semakin cepat tiba di dasar. Urutan $k$ dari terkecil adalah bola pejal, silinder pejal, lalu cincin tipis. Massa tidak memengaruhi hasil karena faktor massa saling meniadakan.\n\n**Kesimpulan:** Urutan dari paling cepat hingga paling lambat adalah bola pejal, silinder pejal, lalu cincin tipis.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Perhatikan batang ringan yang seimbang pada gambar. Sebuah beban seberat $w = 300\\text{ N}$ diletakkan pada jarak $1\\text{ m}$ di sebelah kiri titik tumpu. Jika gaya penyeimbang $F$ bekerja tegak lurus batang pada jarak $2\\text{ m}$ di sebelah kanan titik tumpu, besar gaya $F$ agar memenuhi $\\Sigma\\tau = 0$ adalah...',
      options: ['100 N', '600 N', '150 N', '200 N'],
      answer: 'C',
      hint: 'Samakan torsi berlawanan jarum jam oleh beban dengan torsi searah jarum jam oleh gaya $F$.',
      solution: '**Diketahui:**\n- Berat beban $w = 300\\text{ N}$ bekerja pada jarak $L_1 = 1\\text{ m}$ di kiri titik tumpu\n- Gaya penyeimbang $F$ bekerja tegak lurus batang pada jarak $L_2 = 2\\text{ m}$ di kanan titik tumpu\n- Batang ringan seimbang\n\n**Ditanya:** Besar gaya $F$.\n\n**Langkah Penyelesaian:**\n1. Ambil titik tumpu sebagai poros. Beban di kiri menghasilkan torsi berlawanan arah jarum jam, sedangkan gaya $F$ di kanan menghasilkan torsi searah jarum jam. Syarat kesetimbangan rotasi:\n$$\\Sigma\\tau = 0 \\Rightarrow w L_1 = F L_2$$\n2. Substitusi nilai:\n$$300\\text{ N} \\times 1\\text{ m} = F \\times 2\\text{ m}$$\n3. Selesaikan untuk $F$:\n$$F = \\frac{300\\text{ N}\\cdot\\text{m}}{2\\text{ m}} = 150\\text{ N}$$\n\n**Kesimpulan:** Agar batang tetap seimbang, gaya penyeimbang di kanan titik tumpu harus sebesar $150\\text{ N}$.\n\nJawaban: **C**.',
      visual: {
        type: 'lever',
        props: {
          title: 'Kesetimbangan Torsi pada Batang',
          loadLabel: 'w = 300 N',
          effortLabel: 'F = ?',
          loadArmLabel: '1 m',
          effortArmLabel: '2 m',
          ratio: 2
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah roda berbentuk silinder pejal homogen bermassa $4\\text{ kg}$ dan berjari-jari $0{,}5\\text{ m}$ ($I = \\tfrac{1}{2}mR^2$) ditarik tali secara tangensial dengan gaya tetap $10\\text{ N}$. Percepatan sudut yang dialami roda tersebut adalah...',
      options: ['5 rad/s²', '10 rad/s²', '20 rad/s²', '2,5 rad/s²'],
      answer: 'B',
      hint: 'Hitung dulu momen inersia $I$ dan torsi $\\tau = R \\times F$, lalu cari $\\alpha = \\tau / I$.',
      solution: '**Diketahui:**\n- Massa roda $m = 4\\text{ kg}$\n- Jari-jari roda $R = 0{,}5\\text{ m}$\n- Momen inersia silinder pejal $I = \\frac{1}{2} m R^2$\n- Gaya tangensial tetap $F = 10\\text{ N}$\n\n**Ditanya:** Percepatan sudut roda ($\\alpha$).\n\n**Langkah Penyelesaian:**\n1. Hitung momen inersia roda:\n$$I = \\frac{1}{2} m R^2 = \\frac{1}{2} \\times 4\\text{ kg} \\times (0{,}5\\text{ m})^2 = 2 \\times 0{,}25\\text{ kg}\\cdot\\text{m}^2 = 0{,}5\\text{ kg}\\cdot\\text{m}^2$$\n2. Hitung torsi yang dihasilkan gaya tangensial:\n$$\\tau = R F = 0{,}5\\text{ m} \\times 10\\text{ N} = 5\\text{ N}\\cdot\\text{m}$$\n3. Terapkan Hukum II Newton untuk rotasi:\n$$\\alpha = \\frac{\\tau}{I} = \\frac{5\\text{ N}\\cdot\\text{m}}{0{,}5\\text{ kg}\\cdot\\text{m}^2} = 10\\text{ rad/s}^2$$\n\n**Kesimpulan:** Roda mengalami percepatan sudut sebesar $10\\text{ rad/s}^2$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah bola pejal bermassa $5\\text{ kg}$ ($I = \\tfrac{2}{5}mR^2$) menggelinding tanpa selip di lantai datar dengan kelajuan pusat massa $4\\text{ m/s}$. Energi kinetik total bola tersebut adalah...',
      options: ['40 J', '16 J', '80 J', '56 J'],
      answer: 'D',
      hint: 'Jumlahkan energi kinetik translasi dan rotasi: $E_k = \\tfrac{1}{2}mv^2(1 + k)$ dengan $k = \\tfrac{2}{5}$.',
      solution: '**Diketahui:**\n- Massa bola pejal $m = 5\\text{ kg}$\n- Kelajuan pusat massa $v = 4\\text{ m/s}$\n- Bola menggelinding tanpa selip di lantai datar\n- Untuk bola pejal $I = \\frac{2}{5} m R^2$, sehingga $k = \\frac{2}{5}$\n\n**Ditanya:** Energi kinetik total bola ($E_k$).\n\n**Langkah Penyelesaian:**\n1. Energi kinetik total merupakan jumlah energi kinetik translasi dan rotasi:\n$$E_k = \\frac{1}{2} m v^2 + \\frac{1}{2} I \\omega^2$$\n2. Untuk menggelinding tanpa selip, $\\omega = \\frac{v}{R}$, sehingga:\n$$E_k = \\frac{1}{2} m v^2 + \\frac{1}{2} \\left(\\frac{2}{5} m R^2\\right)\\left(\\frac{v}{R}\\right)^2 = \\frac{1}{2} m v^2\\left(1 + \\frac{2}{5}\\right)$$\n3. Substitusi nilai:\n$$E_k = \\frac{1}{2} \\times 5\\text{ kg} \\times (4\\text{ m/s})^2 \\times \\frac{7}{5} = 40\\text{ J} \\times \\frac{7}{5} = 56\\text{ J}$$\nRinciannya: energi translasi $40\\text{ J}$ dan energi rotasi $16\\text{ J}$.\n\n**Kesimpulan:** Energi kinetik total bola yang menggelinding tanpa selip adalah $56\\text{ J}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah cakram bermomen inersia $I_1 = 4\\text{ kg}\\cdot\\text{m}^2$ berputar dengan kecepatan sudut $6\\text{ rad/s}$. Di atasnya dijatuhkan pelan-pelan cakram kedua yang diam dan seporos dengan momen inersia $I_2 = 2\\text{ kg}\\cdot\\text{m}^2$ sehingga keduanya berputar bersama. Kecepatan sudut gabungan kedua cakram adalah...',
      options: ['4 rad/s', '3 rad/s', '12 rad/s', '2 rad/s'],
      answer: 'A',
      hint: 'Gunakan kekekalan momentum sudut $I_1\\omega_1 = (I_1 + I_2)\\omega\'$.',
      solution: '**Diketahui:**\n- Cakram pertama $I_1 = 4\\text{ kg}\\cdot\\text{m}^2$ berputar dengan $\\omega_1 = 6\\text{ rad/s}$\n- Cakram kedua $I_2 = 2\\text{ kg}\\cdot\\text{m}^2$ mula-mula diam, $\\omega_2 = 0$\n- Kedua cakram seporos dan berputar bersama setelah digabung\n\n**Ditanya:** Kecepatan sudut gabungan ($\\omega\'$).\n\n**Langkah Penyelesaian:**\n1. Karena tidak ada torsi luar, momentum sudut sistem kekal:\n$$I_1 \\omega_1 + I_2 \\omega_2 = (I_1 + I_2)\\omega\'$$\n2. Cakram kedua mula-mula diam, sehingga momentum sudut awalnya nol:\n$$4 \\times 6 + 0 = (4 + 2)\\omega\'$$\n$$24 = 6\\omega\'$$\n3. Selesaikan untuk $\\omega\'$:\n$$\\omega\' = \\frac{24}{6}\\text{ rad/s} = 4\\text{ rad/s}$$\n\n**Kesimpulan:** Setelah kedua cakram berputar bersama, kecepatan sudut gabungannya adalah $4\\text{ rad/s}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah pelat tipis homogen berbentuk persegi panjang berukuran $4\\text{ cm} \\times 6\\text{ cm}$ diletakkan berdiri pada alas $4\\text{ cm}$ dan tinggi $6\\text{ cm}$. Tepat di sisi atasnya ($y = 6\\text{ cm}$ hingga $y = 9\\text{ cm}$) disambung segitiga sama kaki beralas $4\\text{ cm}$ dan tinggi $3\\text{ cm}$. Tinggi titik berat bangun gabungan diukur dari alas bawahnya adalah...',
      options: ['3,5 cm', '4,0 cm', '3,8 cm', '4,5 cm'],
      answer: 'C',
      hint: 'Titik berat segitiga terletak pada $\\tfrac{1}{3}$ tinggi dari alasnya ($y_2 = 6 + \\tfrac{1}{3}(3)$).',
      solution: '**Diketahui:**\n- Persegi panjang berukuran $4\\text{ cm} \\times 6\\text{ cm}$ berdiri pada alas $4\\text{ cm}$ dan tinggi $6\\text{ cm}$\n- Segitiga sama kaki beralas $4\\text{ cm}$ dan tinggi $3\\text{ cm}$ disambung di atas persegi panjang ($y = 6\\text{ cm}$ sampai $y = 9\\text{ cm}$)\n- Bangun homogen tipis\n\n**Ditanya:** Tinggi titik berat bangun gabungan dari alas bawah ($y_0$).\n\n**Langkah Penyelesaian:**\n1. Bagi bangun menjadi persegi panjang (bagian 1) dan segitiga (bagian 2).\n2. Persegi panjang: luas $A_1 = 4\\text{ cm} \\times 6\\text{ cm} = 24\\text{ cm}^2$ dan titik berat di tengah tingginya $y_1 = \\frac{6}{2} = 3\\text{ cm}$.\n3. Segitiga: luas $A_2 = \\frac{1}{2} \\times 4\\text{ cm} \\times 3\\text{ cm} = 6\\text{ cm}^2$. Titik berat segitiga terletak pada sepertiga tingginya diukur dari alas segitiga, yaitu $y_2 = 6\\text{ cm} + \\frac{1}{3}(3\\text{ cm}) = 7\\text{ cm}$.\n4. Gunakan rumus titik berat gabungan:\n$$y_0 = \\frac{A_1 y_1 + A_2 y_2}{A_1 + A_2} = \\frac{24\\text{ cm}^2 \\times 3\\text{ cm} + 6\\text{ cm}^2 \\times 7\\text{ cm}}{24\\text{ cm}^2 + 6\\text{ cm}^2}$$\n$$y_0 = \\frac{72 + 42}{30}\\text{ cm} = \\frac{114}{30}\\text{ cm} = 3{,}8\\text{ cm}$$\n\n**Kesimpulan:** Titik berat bangun gabungan berada pada ketinggian $3{,}8\\text{ cm}$ dari alas bawah.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah batang ringan AB sepanjang $4\\text{ m}$ berporos di titik A. Pada jarak $2\\text{ m}$ dari A bekerja gaya $F_1 = 15\\text{ N}$ tegak lurus batang ke atas, dan di ujung B ($4\\text{ m}$ dari A) bekerja gaya $F_2 = 20\\text{ N}$ ke bawah membentuk sudut $30^\\circ$ terhadap batang. Besar dan arah torsi total terhadap poros A adalah...',
      options: [
        '70 N·m searah jarum jam',
        '10 N·m berlawanan jarum jam',
        '50 N·m searah jarum jam',
        '10 N·m searah jarum jam'
      ],
      answer: 'D',
      hint: 'Gaya $F_1$ ke atas memutar batang berlawanan jarum jam, sedangkan $F_2$ ke bawah memutar searah jarum jam.',
      solution: '**Diketahui:**\n- Batang ringan AB panjang $4\\text{ m}$ berporos di A\n- Gaya $F_1 = 15\\text{ N}$ bekerja ke atas pada jarak $2\\text{ m}$ dari A, tegak lurus batang\n- Gaya $F_2 = 20\\text{ N}$ bekerja ke bawah di B ($4\\text{ m}$ dari A) membentuk sudut $30^\\circ$ terhadap batang\n\n**Ditanya:** Besar dan arah torsi total terhadap poros A.\n\n**Langkah Penyelesaian:**\n1. Gaya $F_1$ ke atas memutar batang berlawanan arah jarum jam:\n$$\\tau_1 = r_1 F_1 \\sin 90^\\circ = 2\\text{ m} \\times 15\\text{ N} \\times 1 = 30\\text{ N}\\cdot\\text{m} \\text{ (berlawanan jarum jam)}$$\n2. Gaya $F_2$ ke bawah di B memutar batang searah jarum jam. Komponen gaya yang tegak lurus batang adalah $F_2 \\sin 30^\\circ$:\n$$\\tau_2 = r_2 F_2 \\sin 30^\\circ = 4\\text{ m} \\times 20\\text{ N} \\times 0{,}5 = 40\\text{ N}\\cdot\\text{m} \\text{ (searah jarum jam)}$$\n3. Karena kedua torsi berlawanan arah, resultannya adalah selisihnya. Torsi searah jarum jam lebih besar:\n$$\\tau_{\\text{total}} = \\tau_2 - \\tau_1 = 40\\text{ N}\\cdot\\text{m} - 30\\text{ N}\\cdot\\text{m} = 10\\text{ N}\\cdot\\text{m} \\text{ searah jarum jam}$$\n\n**Kesimpulan:** Torsi total terhadap poros A sebesar $10\\text{ N}\\cdot\\text{m}$ searah jarum jam.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah katrol berbentuk silinder pejal bermassa $4\\text{ kg}$ ($I = \\tfrac{1}{2}m_k R^2$) berputar bebas pada porosnya. Seutas tali ringan dililitkan pada katrol dan ujungnya digantungi beban bermassa $6\\text{ kg}$ ($g = 10\\text{ m/s}^2$). Ketika beban dilepaskan dari keadaan diam, percepatan gerak turunnya beban adalah...',
      options: ['6,0 m/s²', '7,5 m/s²', '10,0 m/s²', '5,0 m/s²'],
      answer: 'B',
      hint: 'Gabungkan persamaan translasi beban ($mg - T = ma$) dengan rotasi katrol ($TR = I\\alpha = \\tfrac{1}{2}m_k R a$).',
      solution: '**Diketahui:**\n- Katrol berbentuk silinder pejal, massa $m_k = 4\\text{ kg}$, $I = \\frac{1}{2} m_k R^2$\n- Beban tergantung massa $m = 6\\text{ kg}$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n- Beban dilepaskan dari keadaan diam\n\n**Ditanya:** Percepatan turun beban ($a$).\n\n**Langkah Penyelesaian:**\n1. Untuk beban yang bergerak turun, berlaku Hukum II Newton translasi:\n$$m g - T = m a$$\n2. Untuk katrol yang berputar, torsi oleh tegangan tali menghasilkan percepatan sudut. Karena tali tidak selip, $\\alpha = \\frac{a}{R}$:\n$$T R = I \\alpha = \\left(\\frac{1}{2} m_k R^2\\right)\\left(\\frac{a}{R}\\right) \\Rightarrow T = \\frac{1}{2} m_k a = \\frac{1}{2} \\times 4\\text{ kg} \\times a = 2a$$\n3. Substitusi $T = 2a$ ke persamaan beban:\n$$6\\text{ kg} \\times 10\\text{ m/s}^2 - 2a = 6\\text{ kg} \\times a$$\n$$60 - 2a = 6a \\Rightarrow 8a = 60 \\Rightarrow a = 7{,}5\\text{ m/s}^2$$\nTegangan tali menjadi $T = 2 \\times 7{,}5 = 15\\text{ N}$.\n\n**Kesimpulan:** Karena sebagian gaya berat digunakan untuk memutar katrol, percepatan turun beban menjadi $7{,}5\\text{ m/s}^2$, lebih kecil dari $g$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah bola pejal ($I = \\tfrac{2}{5}mR^2$) dilepaskan dari keadaan diam di puncak bidang miring setinggi $h = 7\\text{ m}$ dan menggelinding tanpa selip hingga ke dasar ($g = 10\\text{ m/s}^2$). Kelajuan pusat massa bola saat tiba di dasar bidang miring adalah...',
      options: ['10 m/s', '14 m/s', '7 m/s', '12 m/s'],
      answer: 'A',
      hint: 'Gunakan kekekalan energi mekanik: $mgh = \\tfrac{1}{2}mv^2 + \\tfrac{1}{2}I\\omega^2$ dengan $\\omega = v/R$.',
      solution: '**Diketahui:**\n- Bola pejal dengan $I = \\frac{2}{5} m R^2$\n- Ketinggian awal $h = 7\\text{ m}$\n- Bola dilepaskan dari keadaan diam dan menggelinding tanpa selip\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Kelajuan pusat massa bola saat tiba di dasar ($v$).\n\n**Langkah Penyelesaian:**\n1. Energi mekanik kekal. Energi potensial di puncak berubah menjadi energi kinetik translasi dan rotasi di dasar:\n$$m g h = \\frac{1}{2} m v^2 + \\frac{1}{2} I \\omega^2$$\n2. Untuk menggelinding tanpa selip, $\\omega = \\frac{v}{R}$. Substitusi $I = \\frac{2}{5} m R^2$:\n$$m g h = \\frac{1}{2} m v^2 + \\frac{1}{2}\\left(\\frac{2}{5} m R^2\\right)\\left(\\frac{v}{R}\\right)^2 = \\frac{1}{2} m v^2 + \\frac{1}{5} m v^2 = \\frac{7}{10} m v^2$$\n3. Massa $m$ dapat dicoret, lalu selesaikan untuk $v$:\n$$v^2 = \\frac{10}{7} g h = \\frac{10}{7} \\times 10\\text{ m/s}^2 \\times 7\\text{ m} = 100\\text{ m}^2/\\text{s}^2 \\Rightarrow v = 10\\text{ m/s}$$\n\n**Kesimpulan:** Kelajuan pusat massa bola saat tiba di dasar bidang miring adalah $10\\text{ m/s}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah batang homogen AB bermassa $4\\text{ kg}$ dan panjang $3\\text{ m}$ berengsel di dinding pada ujung A dan ditahan mendatar oleh seutas tali di ujung B yang membentuk sudut $30^\\circ$ terhadap batang ($g = 10\\text{ m/s}^2$). Besar gaya tegangan tali penahan batang tersebut adalah...',
      options: ['20 N', '30 N', '40 N', '80 N'],
      answer: 'C',
      hint: 'Pilih engsel A sebagai poros; gaya berat bekerja di tengah batang ($1{,}5\\text{ m}$ dari A).',
      solution: '**Diketahui:**\n- Batang homogen AB bermassa $m = 4\\text{ kg}$ dan panjang $L = 3\\text{ m}$\n- Batang berengsel di A dan ditahan tali di B\n- Tali di B membentuk sudut $30^\\circ$ terhadap batang mendatar\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Besar tegangan tali ($T$).\n\n**Langkah Penyelesaian:**\n1. Berat batang bekerja di titik tengah, jarak $\\frac{L}{2} = 1{,}5\\text{ m}$ dari A:\n$$w = m g = 4\\text{ kg} \\times 10\\text{ m/s}^2 = 40\\text{ N}$$\n2. Ambil engsel A sebagai poros sehingga gaya reaksi engsel tidak menghasilkan torsi. Berat batang cenderung memutar searah jarum jam, sedangkan komponen vertikal tegangan tali $T\\sin 30^\\circ$ di B memutar berlawanan arah jarum jam dengan lengan $L = 3\\text{ m}$:\n$$\\Sigma\\tau_A = 0 \\Rightarrow w \\times \\frac{L}{2} = (T\\sin 30^\\circ) \\times L$$\n3. Substitusi nilai:\n$$40\\text{ N} \\times 1{,}5\\text{ m} = (T \\times 0{,}5) \\times 3\\text{ m}$$\n$$60\\text{ N}\\cdot\\text{m} = 1{,}5\\text{ m} \\times T \\Rightarrow T = \\frac{60}{1{,}5}\\text{ N} = 40\\text{ N}$$\n\n**Kesimpulan:** Tegangan tali yang menahan batang di ujung B adalah $40\\text{ N}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah tangga homogen bermassa $10\\text{ kg}$ bersandar pada dinding vertikal licin dan bertumpu pada lantai mendatar kasar. Jika sudut kemiringan tangga terhadap lantai adalah $53^\\circ$ ($\\tan 53^\\circ = \\tfrac{4}{3}$), koefisien gesek statis minimum antara kaki tangga dan lantai agar tangga tidak tergelincir adalah...',
      options: ['0,750', '0,500', '0,667', '0,375'],
      answer: 'D',
      hint: 'Ambil poros di kaki tangga: $w(\\tfrac{L}{2}\\cos\\theta) = N_{\\text{dinding}}(L\\sin\\theta)$ dan syarat batas $N_{\\text{dinding}} = f_s \\le \\mu_s w$.',
      solution: '**Diketahui:**\n- Tangga homogen bermassa $m = 10\\text{ kg}$, panjang $L$, berat $w = mg = 100\\text{ N}$\n- Dinding vertikal licin, lantai mendatar kasar\n- Sudut kemiringan tangga terhadap lantai $\\theta = 53^\\circ$ dengan $\\tan 53^\\circ = \\frac{4}{3}$\n\n**Ditanya:** Koefisien gesek statis minimum agar tangga tidak tergelincir ($\\mu_{s,\\min}$).\n\n**Langkah Penyelesaian:**\n1. Pada dinding licin tidak ada gesekan, sehingga dinding hanya memberikan gaya normal horizontal $N_{\\text{dinding}}$. Kesetimbangan vertikal memberi gaya normal lantai $N_{\\text{lantai}} = w$, dan kesetimbangan horizontal memberi gaya gesek lantai $f_s = N_{\\text{dinding}}$.\n2. Ambil poros di kaki tangga agar gaya normal lantai dan gaya gesek lantai tidak memberikan torsi. Berat bekerja di tengah tangga $\\frac{L}{2}$ dengan lengan horizontal $\\frac{L}{2}\\cos\\theta$, sedangkan $N_{\\text{dinding}}$ bekerja di ujung atas setinggi $L\\sin\\theta$:\n$$\\Sigma\\tau_{\\text{kaki}} = 0 \\Rightarrow w\\left(\\frac{L}{2}\\cos\\theta\\right) = N_{\\text{dinding}}(L\\sin\\theta)$$\n$$N_{\\text{dinding}} = \\frac{w}{2}\\frac{\\cos\\theta}{\\sin\\theta} = \\frac{w}{2\\tan\\theta} = \\frac{w}{2 \\times \\frac{4}{3}} = \\frac{3w}{8} = 0{,}375w$$\n3. Syarat tangga tidak tergelincir adalah $f_s \\le \\mu_s N_{\\text{lantai}}$:\n$$N_{\\text{dinding}} \\le \\mu_s w \\Rightarrow \\mu_s \\ge \\frac{N_{\\text{dinding}}}{w} = \\frac{0{,}375w}{w} = 0{,}375$$\n\n**Kesimpulan:** Koefisien gesek statis minimum antara kaki tangga dan lantai agar tangga tidak tergelincir adalah $0{,}375$.\n\nJawaban: **D**.'
    })
  ]
});
