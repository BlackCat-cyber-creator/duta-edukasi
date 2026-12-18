import { bab, soal } from '../author.js';

export default bab({
  grade: 11,
  number: 6,
  slug: 'kalor-dan-termodinamika',
  title: 'Suhu, Kalor, Teori Kinetik Gas, dan Termodinamika',
  element: 'Pemahaman Fisika: kalor, teori kinetik gas, dan termodinamika',
  summary: {
    overview: 'Mengapa suhu rata-rata Bumi meningkat akibat gas rumah kaca, bagaimana energi termal molekul gas menghasilkan tekanan pada dinding wadah, dan mengapa mesin kalor tidak pernah mencapai efisiensi 100%? Bab ini membahas asas Black dan pemuaian, perpindahan kalor (konduksi, konveksi, radiasi), teori kinetik gas ideal, usaha dan proses-proses termodinamika pada diagram P–V, Hukum I dan II Termodinamika, serta siklus mesin Carnot.',
    coreConcepts: [
      'Asas Black, Kalor, dan Pemuaian: Dalam sistem terisolasi, kalor yang dilepas benda panas sama dengan kalor yang diterima benda dingin ($Q_{\\text{lepas}} = Q_{\\text{terima}}$), dengan $Q = mc\\Delta T$ untuk perubahan suhu dan $Q = mL$ untuk perubahan wujud. Ketika dipanaskan, zat padat memuai mengikuti $\\Delta L = L_0\\alpha\\Delta T$ dan $\\Delta V = V_0\\gamma\\Delta T$ dengan $\\gamma = 3\\alpha$.',
      'Perpindahan Kalor dan Iklim Bumi: Laju konduksi melalui batang adalah $H = \\dfrac{Q}{t} = kA\\dfrac{\\Delta T}{L}$, konveksi berlangsung lewat aliran fluida, sedangkan laju radiasi termal mengikuti hukum Stefan–Boltzmann $P = e\\sigma A T^4$ (dengan $T$ dalam Kelvin). Penyerapan kembali radiasi inframerah gelombang panjang oleh gas rumah kaca meningkatkan energi termal atmosfer dan memicu pemanasan global.',
      'Persamaan Gas Ideal dan Teori Kinetik Gas: Gas ideal memenuhi persamaan keadaan $PV = nRT = Nk_B T$. Menurut teori kinetik gas, tekanan muncul dari tumbukan lenting molekul pada dinding wadah dengan energi kinetik translasi rata-rata $\\bar{E}_k = \\tfrac{3}{2}k_B T$, laju efektif $v_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}}$, dan energi dalam gas monoatomik $U = \\tfrac{3}{2}nRT = \\tfrac{3}{2}PV$.',
      'Usaha dan Proses-Proses Termodinamika: Usaha yang dilakukan gas saat volumenya berubah adalah luas di bawah kurva diagram $P\\text{--}V$: $W = \\int_{V_1}^{V_2} P\\,dV$. Pada proses isobarik ($P$ tetap) $W = P\\Delta V$; isokhorik ($V$ tetap) $W = 0$; isotermal ($T$ tetap) $W = nRT\\ln(V_2/V_1)$; dan adiabatik ($Q = 0$) berlaku $PV^\\gamma = \\text{konstan}$.',
      'Hukum I Termodinamika: Hukum kekekalan energi pada sistem termodinamika dinyatakan oleh $\\Delta U = Q - W$, di mana $Q > 0$ berarti sistem menyerap kalor, $W > 0$ berarti sistem melakukan usaha (memuai), dan $\\Delta U > 0$ menandakan energi dalam serta suhu gas meningkat.',
      'Hukum II Termodinamika dan Mesin Carnot: Kalor mengalir spontan dari benda bersuhu tinggi ke rendah dan tidak mungkin seluruh kalor diubah menjadi kerja dalam suatu siklus (entropi semesta selalu bertambah atau tetap). Mesin kalor ideal (siklus Carnot) yang bekerja antara reservoir panas $T_1$ dan dingin $T_2$ (dalam Kelvin) memiliki efisiensi maksimum $\\eta = \\left(1 - \\dfrac{T_2}{T_1}\\right)\\times 100\\% = \\dfrac{W}{Q_1}\\times 100\\%$.'
    ],
    keyFormulas: [
      { label: 'Asas Black & pemuaian panjang', formula: 'Q_{\\text{lepas}} = Q_{\\text{terima}} \\qquad \\Delta L = L_0\\,\\alpha\\,\\Delta T' },
      { label: 'Konduksi & radiasi Stefan–Boltzmann', formula: '\\dfrac{Q}{t} = kA\\dfrac{\\Delta T}{L} \\qquad P = e\\sigma A T^4' },
      { label: 'Gas ideal & energi kinetik gas', formula: 'PV = nRT = Nk_B T \\qquad \\bar{E}_k = \\tfrac{3}{2}k_B T \\qquad U_{\\text{mono}} = \\tfrac{3}{2}nRT' },
      { label: 'Usaha & Hukum I Termodinamika', formula: 'W = \\int_{V_1}^{V_2} P\\,dV \\qquad \\Delta U = Q - W' },
      { label: 'Usaha isobarik & isotermal', formula: 'W_{\\text{isobarik}} = P\\,\\Delta V \\qquad W_{\\text{isotermal}} = nRT\\ln\\left(\\dfrac{V_2}{V_1}\\right)' },
      { label: 'Efisiensi mesin Carnot', formula: '\\eta = \\left(1 - \\dfrac{T_2}{T_1}\\right) \\times 100\\% = \\dfrac{W}{Q_1} \\times 100\\%' }
    ],
    workedExamples: [
      {
        title: 'Asas Black pada pencampuran es dan air panas',
        problem: 'Sebanyak $100\\text{ g}$ es bersuhu $0^\\circ\\text{C}$ ($L = 80\\text{ kal/g}$) dimasukkan ke dalam $200\\text{ g}$ air bersuhu $55^\\circ\\text{C}$ ($c = 1\\text{ kal/g}^\\circ\\text{C}$). Berapa suhu akhir kesetimbangan campuran?',
        solution: 'Kalor untuk meleburkan seluruh es: $Q_{\\text{lebur}} = 100 \\times 80 = 8.000\\text{ kal}$.\nKalor maksimum yang dapat dilepas air panas hingga $0^\\circ\\text{C}$ adalah $200 \\times 1 \\times 55 = 11.000\\text{ kal} > 8.000\\text{ kal}$, sehingga seluruh es mencair.\nAsas Black: $8.000 + 100(1)(T - 0) = 200(1)(55 - T) \\Rightarrow 300T = 3.000 \\Rightarrow T = 10^\\circ\\text{C}$.'
      },
      {
        title: 'Suhu sambungan dua batang logam seri',
        problem: 'Batang P dan Q berukuran sama disambung seri dengan $k_P = 3k_Q$. Ujung bebas P bersuhu $100^\\circ\\text{C}$ dan ujung bebas Q bersuhu $20^\\circ\\text{C}$. Tentukan suhu tepat pada sambungannya.',
        solution: 'Pada keadaan tunak, laju rambatan kalor sama di kedua batang: $\\dfrac{k_P A(100 - T_s)}{L} = \\dfrac{k_Q A(T_s - 20)}{L}$.\n$3(100 - T_s) = T_s - 20 \\Rightarrow 300 - 3T_s = T_s - 20 \\Rightarrow 4T_s = 320 \\Rightarrow T_s = 80^\\circ\\text{C}$.'
      },
      {
        title: 'Efisiensi dan usaha mesin Carnot',
        problem: 'Sebuah mesin Carnot bekerja antara reservoir suhu tinggi $627^\\circ\\text{C}$ dan reservoir dingin $177^\\circ\\text{C}$ sambil menyerap kalor $2.400\\text{ J}$ per siklus. Tentukan efisiensi mesin dan usaha yang dihasilkannya.',
        solution: 'Ubah ke Kelvin: $T_1 = 627 + 273 = 900\\text{ K}$ dan $T_2 = 177 + 273 = 450\\text{ K}$.\nEfisiensi: $\\eta = 1 - \\dfrac{450}{900} = 0{,}5 = 50\\%$.\nUsaha per siklus: $W = \\eta Q_1 = 0{,}5 \\times 2.400 = 1.200\\text{ J}$.'
      }
    ],
    misconceptions: [
      'Memasukkan suhu dalam derajat Celsius ke dalam persamaan gas ideal ($PV = nRT$), radiasi ($T^4$), atau efisiensi Carnot ($1 - T_2/T_1$). Semua persamaan tersebut wajib memakai suhu mutlak dalam Kelvin ($T = t + 273$).',
      'Mengira proses isotermal ($\\Delta T = 0$) tidak memiliki perpindahan kalor maupun usaha. Pada pemuaian isotermal, $\\Delta U = 0$ sehingga seluruh kalor yang diserap diubah menjadi usaha luar ($Q = W$).',
      'Menyamakan proses adiabatik dengan proses bersuhu tetap. Adiabatik berarti tidak ada kalor masuk/keluar ($Q = 0$); ketika gas memuai secara adiabatik, suhunya justru turun karena energi dalam terpakai untuk melakukan usaha ($\\Delta U = -W$).'
    ],
    tutorTip: 'Ingat tiga identitas cepat Hukum I Termodinamika ($\\Delta U = Q - W$): Isokhorik $\\to W = 0$; Isotermal $\\to \\Delta U = 0$; Adiabatik $\\to Q = 0$. Dan selalu konversi suhu ke Kelvin kecuali saat menghitung selisih suhu $\\Delta T$!'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Sebatang baja sepanjang $2\\text{ m}$ pada suhu $20^\\circ\\text{C}$ dipanaskan hingga mencapai suhu $120^\\circ\\text{C}$. Jika koefisien muai panjang baja $\\alpha = 1{,}2 \\times 10^{-5}\\ /^\\circ\\text{C}$, pertambahan panjang baja tersebut adalah...',
      options: ['2,4 mm', '1,2 mm', '4,8 mm', '0,24 mm'],
      answer: 'A',
      hint: 'Hitung $\\Delta L = L_0 \\alpha \\Delta T$ dalam meter lalu ubah ke milimeter ($1\\text{ m} = 1.000\\text{ mm}$).',
      solution: '**Diketahui:**\n- Panjang awal baja $L_0 = 2\\text{ m}$\n- Suhu awal $T_0 = 20^\\circ\\text{C}$\n- Suhu akhir $T = 120^\\circ\\text{C}$\n- Koefisien muai panjang baja $\\alpha = 1{,}2 \\times 10^{-5}\\ /^\\circ\\text{C}$\n\n**Ditanya:** Pertambahan panjang baja ($\\Delta L$).\n\n**Langkah Penyelesaian:**\n1. Hitung perubahan suhu:\n$$\\Delta T = T - T_0 = 120^\\circ\\text{C} - 20^\\circ\\text{C} = 100^\\circ\\text{C}$$\n2. Gunakan rumus pemuaian panjang:\n$$\\Delta L = L_0 \\alpha \\Delta T$$\n3. Substitusikan angka dengan satuan:\n$$\\Delta L = (2\\text{ m})(1{,}2 \\times 10^{-5}\\ /^\\circ\\text{C})(100^\\circ\\text{C}) = 2{,}4 \\times 10^{-3}\\text{ m}$$\n4. Konversikan ke milimeter ($1\\text{ m} = 1.000\\text{ mm}$):\n$$\\Delta L = 2{,}4 \\times 10^{-3} \\times 1.000\\text{ mm} = 2{,}4\\text{ mm}$$\n\n**Kesimpulan:** Pertambahan panjang batang baja tersebut adalah $2{,}4\\text{ mm}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Bumi menerima radiasi gelombang pendek dari Matahari, lalu memancarkan kembali energi panas ke angkasa sebagai radiasi inframerah gelombang panjang yang sebagian diserap oleh gas rumah kaca di atmosfer. Dampak fisis meningkatnya konsentrasi gas rumah kaca terhadap keseimbangan energi termal Bumi adalah...',
      options: [
        'meningkatkan laju konduksi panas dari kerak bumi ke luar angkasa secara langsung',
        'menghalangi seluruh cahaya tampak Matahari masuk sehingga suhu Bumi terus menurun',
        'memerangkap lebih banyak radiasi inframerah yang dipancarkan Bumi sehingga suhu rata-rata permukaan naik',
        'menurunkan kalor jenis air laut sehingga lautan membeku lebih cepat'
      ],
      answer: 'C',
      hint: 'Gas rumah kaca transparan terhadap cahaya tampak Matahari tetapi menyerap dan memancarkan kembali radiasi inframerah termal.',
      solution: '**Konsep:** Bumi berada dalam keseimbangan energi termal: menyerap radiasi gelombang pendek (terutama cahaya tampak) dari Matahari dan memancarkan kembali energi panas ke angkasa sebagai radiasi inframerah gelombang panjang. Gas rumah kaca seperti $\\text{CO}_2$, uap air, dan metana relatif transparan terhadap cahaya tampak, tetapi menyerap radiasi inframerah dan memancarkannya kembali ke segala arah, termasuk kembali ke permukaan Bumi.\n\n**Analisis:** Ketika konsentrasi gas rumah kaca meningkat, lebih banyak radiasi inframerah yang dipancarkan permukaan Bumi diserap dan dipancarkan kembali ke arah Bumi, sehingga laju pelepasan kalor ke angkasa berkurang. Untuk mencapai keseimbangan energi yang baru, suhu rata-rata permukaan Bumi harus naik agar energi yang dipancarkan bertambah dan mengimbangi energi Matahari yang masuk. Pilihan tentang menghalangi cahaya tampak tidak tepat karena gas rumah kaca justru meneruskan sebagian besar cahaya tampak Matahari; pilihan tentang konduksi dari kerak bumi dan pembekuan laut tidak sesuai mekanisme radiasi atmosfer.\n\n**Kesimpulan:** Gas rumah kaca memerangkap lebih banyak radiasi inframerah dari Bumi sehingga suhu rata-rata permukaan naik (pemanasan global).\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sejumlah gas ideal berada dalam tabung tertutup bersuhu $27^\\circ\\text{C}$. Agar energi kinetik rata-rata molekul gas menjadi $2$ kali lipat semula, suhu gas harus dinaikkan menjadi...',
      options: ['54 °C', '300 °C', '600 °C', '327 °C'],
      answer: 'D',
      hint: 'Energi kinetik rata-rata $\\bar{E}_k = \\tfrac{3}{2}k_B T$ sebanding dengan suhu mutlak dalam Kelvin.',
      solution: '**Diketahui:**\n- Suhu gas $T_1 = 27^\\circ\\text{C}$\n- Energi kinetik rata-rata molekul gas menjadi $2$ kali semula\n- Gas ideal dalam tabung tertutup\n\n**Ditanya:** Suhu gas agar energi kinetik rata-rata molekul menjadi dua kali lipat.\n\n**Langkah Penyelesaian:**\n1. Ubah suhu ke skala Kelvin:\n$$T_1 = 27 + 273 = 300\\text{ K}$$\n2. Untuk gas ideal, energi kinetik translasi rata-rata molekul:\n$$\\bar{E}_k = \\frac{3}{2}k_B T \\quad\\Rightarrow\\quad \\bar{E}_k \\propto T$$\n3. Karena $\\bar{E}_{k,2} = 2\\bar{E}_{k,1}$, suhu mutlak harus dua kali lipat:\n$$\\frac{T_2}{T_1} = \\frac{\\bar{E}_{k,2}}{\\bar{E}_{k,1}} = 2 \\quad\\Rightarrow\\quad T_2 = 2(300\\text{ K}) = 600\\text{ K}$$\n4. Ubah kembali ke skala Celsius:\n$$T_2 = 600 - 273 = 327^\\circ\\text{C}$$\n\n**Kesimpulan:** Suhu gas harus dinaikkan menjadi $600\\text{ K}$ atau $327^\\circ\\text{C}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pada suatu proses termodinamika terhadap gas ideal dalam wadah tertutup, tidak ada kalor yang masuk maupun keluar sistem ($Q = 0$), tetapi gas memuai melakukan usaha luar sehingga suhunya turun. Proses ini disebut...',
      options: ['isotermal', 'adiabatik', 'isobarik', 'isokhorik'],
      answer: 'B',
      hint: 'Cari proses yang terisolasi secara termal ($Q = 0$).',
      solution: '**Konsep:** Proses termodinamika pada gas dibedakan berdasarkan besaran yang dijaga tetap: isotermal (suhu tetap), isobarik (tekanan tetap), isokhorik (volume tetap), dan adiabatik (tidak ada pertukaran kalor dengan lingkungan, $Q = 0$).\n\n**Analisis:** Pada soal dinyatakan tidak ada kalor yang masuk maupun keluar sistem, sehingga $Q = 0$. Proses semacam ini disebut proses adiabatik. Menurut Hukum I Termodinamika, $\\Delta U = Q - W$. Ketika gas memuai melakukan usaha luar, $W > 0$ (usaha oleh gas), sehingga $\\Delta U = 0 - W = -W < 0$. Artinya energi dalam gas berkurang dan suhunya turun, sesuai dengan proses pemuaian adiabatik. Proses isotermal justru menjaga suhu tetap, isobarik berlangsung pada tekanan tetap, dan isokhorik berlangsung pada volume tetap dengan $W = 0$.\n\n**Kesimpulan:** Proses tanpa pertukaran kalor ($Q = 0$) yang disertai pemuaian dan penurunan suhu adalah proses adiabatik.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebuah mesin Carnot beroperasi di antara reservoir suhu tinggi $627^\\circ\\text{C}$ dan reservoir suhu rendah $177^\\circ\\text{C}$. Efisiensi teoretis maksimum mesin Carnot tersebut adalah...',
      options: ['28%', '72%', '50%', '60%'],
      answer: 'C',
      hint: 'Ubah kedua suhu ke Kelvin ($+ 273$), lalu gunakan $\\eta = (1 - T_2/T_1) \\times 100\\%$.',
      solution: '**Diketahui:**\n- Suhu reservoir tinggi $T_1 = 627^\\circ\\text{C}$\n- Suhu reservoir rendah $T_2 = 177^\\circ\\text{C}$\n- Mesin bekerja dalam siklus Carnot\n\n**Ditanya:** Efisiensi teoretis maksimum mesin Carnot ($\\eta$).\n\n**Langkah Penyelesaian:**\n1. Suhu pada rumus efisiensi Carnot harus dinyatakan dalam Kelvin:\n$$T_1 = 627 + 273 = 900\\text{ K}$$\n$$T_2 = 177 + 273 = 450\\text{ K}$$\n2. Efisiensi mesin Carnot:\n$$\\eta = \\left(1 - \\frac{T_2}{T_1}\\right) \\times 100\\%$$\n3. Substitusikan suhu mutlak:\n$$\\eta = \\left(1 - \\frac{450\\text{ K}}{900\\text{ K}}\\right) \\times 100\\% = \\left(1 - \\frac{1}{2}\\right) \\times 100\\% = 50\\%$$\n\n**Kesimpulan:** Efisiensi maksimum mesin Carnot tersebut adalah 50%. Jika suhu Celsius langsung disubstitusikan tanpa dikonversi ke Kelvin, hasilnya akan salah.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebanyak $100\\text{ g}$ es bersuhu $0^\\circ\\text{C}$ ($L_{\\text{es}} = 80\\text{ kal/g}$) dicampur dengan $200\\text{ g}$ air bersuhu $55^\\circ\\text{C}$ ($c_{\\text{air}} = 1\\text{ kal/g}^\\circ\\text{C}$) dalam kalorimeter terisolasi. Suhu akhir campuran saat tercapai kesetimbangan termal adalah...',
      options: ['10 °C', '20 °C', '5 °C', '15 °C'],
      answer: 'A',
      hint: 'Kalor yang diserap es terdiri dari kalor lebur $m_{\\text{es}} L_{\\text{es}}$ ditambah kalor menaikkan suhu air hasil leburan dari $0^\\circ\\text{C}$ ke $T$.',
      solution: '**Diketahui:**\n- Massa es $m_{\\text{es}} = 100\\text{ g}$ pada suhu $0^\\circ\\text{C}$\n- Kalor lebur es $L_{\\text{es}} = 80\\text{ kal/g}$\n- Massa air $m_{\\text{air}} = 200\\text{ g}$ pada suhu $55^\\circ\\text{C}$\n- Kalor jenis air $c_{\\text{air}} = 1\\text{ kal/g}^\\circ\\text{C}$\n- Kalorimeter terisolasi sehingga tidak ada kalor yang keluar sistem\n\n**Ditanya:** Suhu akhir campuran pada kesetimbangan termal ($T$).\n\n**Langkah Penyelesaian:**\n1. Diperkirakan seluruh es melebur pada $0^\\circ\\text{C}$ terlebih dahulu, lalu air hasil leburan dan air panas mencapai suhu akhir $T$. Kalor yang diserap es (melebur + menaikkan suhu) sama dengan kalor yang dilepas air panas (Asas Black):\n$$Q_{\\text{serap}} = Q_{\\text{lepas}}$$\n$$m_{\\text{es}} L_{\\text{es}} + m_{\\text{es}} c_{\\text{air}}(T - 0) = m_{\\text{air}} c_{\\text{air}}(55 - T)$$\n2. Substitusikan angka dengan satuan kalori:\n$$(100\\text{ g})(80\\text{ kal/g}) + (100\\text{ g})(1\\text{ kal/g}^\\circ\\text{C})T = (200\\text{ g})(1\\text{ kal/g}^\\circ\\text{C})(55 - T)$$\n$$8.000 + 100T = 11.000 - 200T$$\n3. Selesaikan persamaan:\n$$100T + 200T = 11.000 - 8.000$$\n$$300T = 3.000 \\quad\\Rightarrow\\quad T = 10^\\circ\\text{C}$$\nKarena $T = 10^\\circ\\text{C} > 0^\\circ\\text{C}$, asumsi seluruh es melebur benar.\n\n**Kesimpulan:** Suhu akhir campuran saat kesetimbangan termal adalah $10^\\circ\\text{C}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Dua batang logam P dan Q yang panjang serta luas penampangnya sama disambungkan ujung ke ujung. Konduktivitas termal P tiga kali konduktivitas termal Q ($k_P = 3 k_Q$). Jika ujung bebas P dijaga pada suhu $100^\\circ\\text{C}$ dan ujung bebas Q pada $20^\\circ\\text{C}$, suhu tepat pada sambungan kedua batang dalam keadaan tunak adalah...',
      options: ['60 °C', '40 °C', '75 °C', '80 °C'],
      answer: 'D',
      hint: 'Samakan laju hantaran kalor konduksi $H_P = H_Q$ karena ukuran kedua batang identik.',
      solution: '**Diketahui:**\n- Panjang dan luas penampang batang P dan Q sama ($L_P = L_Q$, $A_P = A_Q$)\n- Konduktivitas termal $k_P = 3k_Q$\n- Suhu ujung bebas P $T_P = 100^\\circ\\text{C}$\n- Suhu ujung bebas Q $T_Q = 20^\\circ\\text{C}$\n- Keadaan tunak (steady state)\n\n**Ditanya:** Suhu tepat pada sambungan kedua batang ($T_s$).\n\n**Langkah Penyelesaian:**\n1. Laju hantaran kalor konduksi dirumuskan:\n$$H = \\frac{k A \\Delta T}{L}$$\n2. Dalam keadaan tunak, laju kalor yang melalui batang P sama dengan laju kalor yang melalui batang Q:\n$$H_P = H_Q$$\n$$\\frac{k_P A (T_P - T_s)}{L} = \\frac{k_Q A (T_s - T_Q)}{L}$$\n3. Karena $A$ dan $L$ sama, keduanya dapat dicoret. Substitusikan $k_P = 3k_Q$, $T_P = 100^\\circ\\text{C}$, dan $T_Q = 20^\\circ\\text{C}$:\n$$3k_Q(100 - T_s) = k_Q(T_s - 20)$$\n$$3(100 - T_s) = T_s - 20$$\n$$300 - 3T_s = T_s - 20$$\n$$4T_s = 320 \\quad\\Rightarrow\\quad T_s = 80^\\circ\\text{C}$$\n\n**Kesimpulan:** Suhu pada sambungan batang dalam keadaan tunak adalah $80^\\circ\\text{C}$. Suhu sambungan lebih dekat ke ujung P karena batang P tiga kali lebih konduktif sehingga gradien suhunya lebih kecil.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Gas ideal di dalam silinder bervolume $6\\text{ liter}$ memiliki tekanan $2 \\times 10^5\\text{ Pa}$ pada suhu $27^\\circ\\text{C}$. Gas kemudian dimampatkan hingga volumenya menjadi $2\\text{ liter}$ dan suhunya naik menjadi $127^\\circ\\text{C}$. Tekanan gas sekarang adalah...',
      options: ['6 × 10⁵ Pa', '8 × 10⁵ Pa', '4 × 10⁵ Pa', '12 × 10⁵ Pa'],
      answer: 'B',
      hint: 'Gunakan hukum gabungan gas ideal $\\dfrac{P_1 V_1}{T_1} = \\dfrac{P_2 V_2}{T_2}$ dengan $T$ dalam Kelvin.',
      solution: '**Diketahui:**\n- Volume awal $V_1 = 6\\text{ liter}$\n- Tekanan awal $P_1 = 2 \\times 10^5\\text{ Pa}$\n- Suhu awal $T_1 = 27^\\circ\\text{C}$\n- Volume akhir $V_2 = 2\\text{ liter}$\n- Suhu akhir $T_2 = 127^\\circ\\text{C}$\n\n**Ditanya:** Tekanan gas setelah dimampatkan dan dipanaskan ($P_2$).\n\n**Langkah Penyelesaian:**\n1. Ubah suhu ke Kelvin:\n$$T_1 = 27 + 273 = 300\\text{ K}$$\n$$T_2 = 127 + 273 = 400\\text{ K}$$\n2. Gunakan hukum gabungan gas ideal (jumlah mol tetap):\n$$\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2} \\quad\\Rightarrow\\quad P_2 = P_1 \\frac{V_1}{V_2} \\frac{T_2}{T_1}$$\n3. Substitusikan angka. Perbandingan volume dan suhu tidak bergantung pada konversi liter ke meter kubik karena satuannya saling membagi:\n$$P_2 = (2 \\times 10^5\\text{ Pa})\\left(\\frac{6\\text{ L}}{2\\text{ L}}\\right)\\left(\\frac{400\\text{ K}}{300\\text{ K}}\\right)$$\n$$P_2 = (2 \\times 10^5\\text{ Pa})(3)\\left(\\frac{4}{3}\\right) = 8 \\times 10^5\\text{ Pa}$$\n\n**Kesimpulan:** Tekanan gas sekarang adalah $8 \\times 10^5\\text{ Pa}$, naik empat kali dari tekanan awal karena volume diperkecil tiga kali dan suhu mutlak naik menjadi $\\frac{4}{3}$ kali.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah gas ideal mengalami proses isobarik pada tekanan tetap $2 \\times 10^5\\text{ Pa}$ sehingga volumenya mengembang dari $1\\text{ m}^3$ menjadi $4\\text{ m}^3$ seperti ditunjukkan pada diagram $P\\text{--}V$. Usaha yang dilakukan oleh gas pada proses tersebut adalah...',
      options: ['200 kJ', '400 kJ', '600 kJ', '800 kJ'],
      answer: 'C',
      hint: 'Pada proses isobarik, usaha sama dengan luas persegi panjang di bawah kurva $P\\text{--}V$: $W = P(V_2 - V_1)$.',
      solution: '**Diketahui:**\n- Proses isobarik pada tekanan tetap $P = 2 \\times 10^5\\text{ Pa}$\n- Volume awal $V_1 = 1\\text{ m}^3$\n- Volume akhir $V_2 = 4\\text{ m}^3$\n\n**Ditanya:** Usaha yang dilakukan oleh gas ($W$).\n\n**Langkah Penyelesaian:**\n1. Pada proses isobarik (tekanan tetap), usaha gas sama dengan luas daerah di bawah grafik $P\\text{--}V$, yaitu:\n$$W = P(V_2 - V_1)$$\n2. Hitung perubahan volume:\n$$\\Delta V = V_2 - V_1 = 4\\text{ m}^3 - 1\\text{ m}^3 = 3\\text{ m}^3$$\n3. Substitusikan angka:\n$$W = (2 \\times 10^5\\text{ Pa})(3\\text{ m}^3) = 6 \\times 10^5\\text{ J}$$\n4. Konversikan ke kilojoule ($1\\text{ kJ} = 1.000\\text{ J}$):\n$$W = 600\\text{ kJ}$$\n\n**Kesimpulan:** Usaha yang dilakukan gas pada proses isobarik tersebut adalah $6 \\times 10^5\\text{ J}$ atau $600\\text{ kJ}$.\n\nJawaban: **C**.',
      visual: {
        type: 'pv-diagram',
        props: {
          title: 'Diagram P–V Proses Isobarik',
          points: [[1, 2], [4, 2]],
          pTicks: [2],
          vTicks: [1, 4],
          pLabel: 'P (×10⁵ Pa)',
          vLabel: 'V (m³)',
          processLabel: 'Isobarik'
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Suatu sistem gas menyerap kalor sebesar $1.500\\text{ J}$ dari lingkungannya dan pada saat bersamaan dikenai usaha luar sebesar $500\\text{ J}$ karena dimampatkan. Perubahan energi dalam sistem gas tersebut adalah...',
      options: ['naik 2.000 J', 'naik 1.000 J', 'turun 1.000 J', 'turun 2.000 J'],
      answer: 'A',
      hint: 'Dalam $\\Delta U = Q - W$, kalor masuk bernilai positif ($+1.500\\text{ J}$) dan usaha yang dikenakan pada sistem bernilai negatif ($-500\\text{ J}$).',
      solution: '**Diketahui:**\n- Kalor yang diserap sistem $Q = +1.500\\text{ J}$ (masuk ke sistem)\n- Usaha luar yang dikenakan pada sistem $500\\text{ J}$ karena dimampatkan\n- Konvensi: $W$ adalah usaha yang dilakukan oleh gas, sehingga usaha yang dikenakan pada gas bernilai $W = -500\\text{ J}$\n\n**Ditanya:** Perubahan energi dalam sistem ($\\Delta U$).\n\n**Langkah Penyelesaian:**\n1. Gunakan Hukum I Termodinamika:\n$$\\Delta U = Q - W$$\n2. Substitusikan nilai $Q$ dan $W$ dengan memperhatikan tanda:\n$$\\Delta U = 1.500\\text{ J} - (-500\\text{ J}) = 1.500\\text{ J} + 500\\text{ J} = +2.000\\text{ J}$$\n3. Tanda positif menunjukkan energi dalam sistem bertambah.\n\n**Kesimpulan:** Energi dalam sistem gas naik sebesar $2.000\\text{ J}$, karena sistem menerima kalor sekaligus menerima usaha dari luar.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Gas ideal monoatomik di dalam wadah tertutup bervolume $4\\text{ liter}$ memiliki tekanan $3 \\times 10^5\\text{ Pa}$ ($1\\text{ liter} = 10^{-3}\\text{ m}^3$). Energi dalam total gas ideal tersebut adalah...',
      options: ['1.200 J', '2.400 J', '800 J', '1.800 J'],
      answer: 'D',
      hint: 'Untuk gas ideal monoatomik, gunakan $U = \\tfrac{3}{2} nRT = \\tfrac{3}{2} P V$.',
      solution: '**Diketahui:**\n- Gas ideal monoatomik dalam wadah tertutup\n- Volume $V = 4\\text{ liter} = 4 \\times 10^{-3}\\text{ m}^3$\n- Tekanan $P = 3 \\times 10^5\\text{ Pa}$\n\n**Ditanya:** Energi dalam total gas ideal ($U$).\n\n**Langkah Penyelesaian:**\n1. Untuk gas ideal monoatomik, energi dalam total:\n$$U = \\frac{3}{2} nRT = \\frac{3}{2} P V$$\n2. Hitung hasil kali $PV$ dengan satuan SI:\n$$PV = (3 \\times 10^5\\text{ Pa})(4 \\times 10^{-3}\\text{ m}^3) = 1.200\\text{ J}$$\n3. Substitusikan ke rumus energi dalam:\n$$U = \\frac{3}{2}(1.200\\text{ J}) = 1.800\\text{ J}$$\n\n**Kesimpulan:** Energi dalam total gas ideal monoatomik tersebut adalah $1.800\\text{ J}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah benda hitam sempurna memancarkan daya radiasi sebesar $P$ pada suhu $27^\\circ\\text{C}$. Jika suhu benda dinaikkan menjadi $327^\\circ\\text{C}$, daya radiasi yang dipancarkan menjadi...',
      options: ['4P', '16P', '8P', '2P'],
      answer: 'B',
      hint: 'Gunakan hukum Stefan–Boltzmann $P \\propto T^4$ dengan $T$ dinyatakan dalam Kelvin.',
      solution: '**Diketahui:**\n- Daya radiasi awal benda hitam sempurna $P_1 = P$ pada suhu $T_1 = 27^\\circ\\text{C}$\n- Suhu akhir benda $T_2 = 327^\\circ\\text{C}$\n\n**Ditanya:** Daya radiasi yang dipancarkan pada suhu akhir ($P_2$).\n\n**Langkah Penyelesaian:**\n1. Ubah kedua suhu ke Kelvin:\n$$T_1 = 27 + 273 = 300\\text{ K}$$\n$$T_2 = 327 + 273 = 600\\text{ K}$$\n2. Menurut hukum Stefan-Boltzmann, daya radiasi benda hitam:\n$$P = e\\sigma A T^4 \\quad\\Rightarrow\\quad P \\propto T^4$$\n3. Bandingkan daya radiasi akhir terhadap awal:\n$$\\frac{P_2}{P_1} = \\left(\\frac{T_2}{T_1}\\right)^4 = \\left(\\frac{600\\text{ K}}{300\\text{ K}}\\right)^4 = 2^4 = 16$$\n$$P_2 = 16 P_1 = 16P$$\n\n**Kesimpulan:** Karena suhu mutlak menjadi dua kali lipat, daya radiasi menjadi $2^4 = 16$ kali semula, yaitu $16P$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah mesin kalor bekerja dalam siklus tertutup berbentuk persegi panjang pada diagram $P\\text{--}V$ seperti pada gambar. Tekanan gas berubah antara $100\\text{ kPa}$ dan $400\\text{ kPa}$, sedangkan volumenya berubah antara $2\\text{ L}$ dan $6\\text{ L}$ ($1\\text{ L} = 10^{-3}\\text{ m}^3$). Jika siklus berjalan searah jarum jam dan kalor yang diserap dari reservoir panas dalam satu siklus sebesar $2.000\\text{ J}$, usaha bersih per siklus dan efisiensi termal mesin tersebut berturut-turut adalah...',
      options: [
        '1.200 J dan 60%',
        '1.600 J dan 80%',
        '800 J dan 40%',
        '1.200 J dan 40%'
      ],
      answer: 'A',
      hint: 'Usaha bersih satu siklus tertutup sama dengan luas persegi panjang $\\Delta P \\times \\Delta V$, lalu efisiensi $\\eta = (W / Q_1) \\times 100\\%$.',
      solution: '**Diketahui:**\n- Siklus tertutup berbentuk persegi panjang pada diagram $P\\text{--}V$, berjalan searah jarum jam\n- Tekanan antara $100\\text{ kPa}$ dan $400\\text{ kPa}$\n- Volume antara $2\\text{ L}$ dan $6\\text{ L}$ ($1\\text{ L} = 10^{-3}\\text{ m}^3$)\n- Kalor yang diserap dari reservoir panas $Q_1 = 2.000\\text{ J}$\n\n**Ditanya:** Usaha bersih per siklus ($W$) dan efisiensi termal mesin ($\\eta$).\n\n**Langkah Penyelesaian:**\n1. Usaha bersih satu siklus tertutup sama dengan luas daerah di dalam kurva pada diagram $P\\text{--}V$:\n$$W = \\Delta P \\cdot \\Delta V$$\n2. Hitung selisih tekanan dan volume dalam satuan SI:\n$$\\Delta P = 400\\text{ kPa} - 100\\text{ kPa} = 300\\text{ kPa} = 3 \\times 10^5\\text{ Pa}$$\n$$\\Delta V = 6\\text{ L} - 2\\text{ L} = 4\\text{ L} = 4 \\times 10^{-3}\\text{ m}^3$$\n3. Hitung usaha bersih:\n$$W = (3 \\times 10^5\\text{ Pa})(4 \\times 10^{-3}\\text{ m}^3) = 1.200\\text{ J}$$\n4. Efisiensi termal mesin:\n$$\\eta = \\frac{W}{Q_1} \\times 100\\% = \\frac{1.200\\text{ J}}{2.000\\text{ J}} \\times 100\\% = 0{,}6 \\times 100\\% = 60\\%$$\n\n**Kesimpulan:** Usaha bersih per siklus adalah $1.200\\text{ J}$ dan efisiensi termal mesin $60\\%$.\n\nJawaban: **A**.',
      visual: {
        type: 'pv-diagram',
        props: {
          title: 'Siklus Termodinamika P–V',
          points: [[2, 400], [6, 400], [6, 100], [2, 100]],
          pTicks: [100, 400],
          vTicks: [2, 6],
          pLabel: 'P (kPa)',
          vLabel: 'V (L)',
          closed: true
        }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebanyak $2\\text{ mol}$ gas ideal monoatomik mengalami pemuaian isobarik sehingga melakukan usaha luar sebesar $400\\text{ J}$. Besar perubahan energi dalam dan kalor yang diserap gas selama proses tersebut berturut-turut adalah...',
      options: [
        '400 J dan 800 J',
        '600 J dan 800 J',
        '600 J dan 1.000 J',
        '1.000 J dan 1.400 J'
      ],
      answer: 'C',
      hint: 'Pada proses isobarik $W = P\\Delta V = nR\\Delta T$, sedangkan pada gas monoatomik $\\Delta U = \\tfrac{3}{2}nR\\Delta T = \\tfrac{3}{2}W$.',
      solution: '**Diketahui:**\n- Gas ideal monoatomik $n = 2\\text{ mol}$\n- Proses pemuaian isobarik (tekanan tetap)\n- Usaha luar yang dilakukan gas $W = 400\\text{ J}$\n\n**Ditanya:** Perubahan energi dalam ($\\Delta U$) dan kalor yang diserap gas ($Q$).\n\n**Langkah Penyelesaian:**\n1. Pada proses isobarik, usaha gas memenuhi:\n$$W = P\\Delta V = nR\\Delta T = 400\\text{ J}$$\n2. Untuk gas ideal monoatomik, energi dalam $U = \\frac{3}{2}nRT$, sehingga perubahan energi dalamnya:\n$$\\Delta U = \\frac{3}{2}nR\\Delta T = \\frac{3}{2}W = \\frac{3}{2}(400\\text{ J}) = 600\\text{ J}$$\n3. Menurut Hukum I Termodinamika:\n$$Q = \\Delta U + W = 600\\text{ J} + 400\\text{ J} = 1.000\\text{ J}$$\n\n**Kesimpulan:** Perubahan energi dalam gas $600\\text{ J}$ dan kalor yang diserap gas $1.000\\text{ J}$. Perhatikan bahwa jumlah mol tidak diperlukan karena $\\Delta U$ dan $W$ keduanya sebanding dengan $nR\\Delta T$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah mesin Carnot yang menggunakan reservoir dingin bersuhu $300\\text{ K}$ memiliki efisiensi $40\\%$. Agar efisiensinya meningkat menjadi $60\\%$ dengan suhu reservoir dingin tetap $300\\text{ K}$, suhu reservoir panas harus dinaikkan menjadi...',
      options: ['600 K', '900 K', '650 K', '750 K'],
      answer: 'D',
      hint: 'Gunakan rumus efisiensi Carnot $\\eta = 1 - \\dfrac{T_2}{T_1\'}$ langsung untuk kondisi akhir.',
      solution: '**Diketahui:**\n- Reservoir dingin $T_2 = 300\\text{ K}$\n- Efisiensi mesin Carnot yang diinginkan $\\eta\' = 60\\% = 0{,}6$\n- Suhu reservoir dingin tetap\n\n**Ditanya:** Suhu reservoir panas yang diperlukan ($T_1\'$).\n\n**Langkah Penyelesaian:**\n1. Efisiensi mesin Carnot dirumuskan:\n$$\\eta = 1 - \\frac{T_2}{T_1}$$\n2. Untuk kondisi akhir dengan $\\eta\' = 0{,}6$:\n$$0{,}6 = 1 - \\frac{300\\text{ K}}{T_1\'} \\quad\\Rightarrow\\quad \\frac{300\\text{ K}}{T_1\'} = 1 - 0{,}6 = 0{,}4$$\n3. Selesaikan untuk $T_1\'$:\n$$T_1\' = \\frac{300\\text{ K}}{0{,}4} = 750\\text{ K}$$\n\n**Kesimpulan:** Agar efisiensi meningkat menjadi 60% dengan reservoir dingin tetap $300\\text{ K}$, suhu reservoir panas harus dinaikkan menjadi $750\\text{ K}$ (sebelumnya $T_1 = 300/0{,}6 = 500\\text{ K}$ pada efisiensi 40%).\n\nJawaban: **D**.'
    })
  ]
});
