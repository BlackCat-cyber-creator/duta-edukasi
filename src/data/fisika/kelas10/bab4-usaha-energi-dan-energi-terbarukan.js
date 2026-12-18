import { bab, soal } from '../author.js';

export default bab({
  grade: 10,
  number: 4,
  slug: 'usaha-energi-dan-energi-terbarukan',
  title: 'Usaha, Energi, dan Energi Terbarukan',
  element: 'Energi dan perubahannya: usaha, energi, dan energi terbarukan',
  summary: {
    overview: 'Konsep usaha dan energi menjadi dasar untuk memahami cara kerja mesin hingga pembangkit listrik modern. Bab ini membahas usaha oleh gaya yang membentuk sudut, energi kinetik, energi potensial gravitasi dan pegas, teorema usaha-energi, hukum kekekalan energi mekanik beserta peran gaya gesek, daya dan efisiensi konversi energi, serta pemanfaatan sumber energi terbarukan (PLTS, PLTB, PLTA, dan PLTP) untuk mengatasi krisis energi.',
    coreConcepts: [
      'Usaha oleh Gaya Membentuk Sudut: Usaha oleh gaya konstan $\\vec{F}$ yang menyebabkan perpindahan $\\vec{s}$ dirumuskan $W = F s\\cos\\theta$, dengan $\\theta$ adalah sudut antara arah gaya dan arah perpindahan. Usaha bernilai positif bila gaya searah atau membantu gerak ($0^\\circ \\le \\theta < 90^\\circ$), bernilai nol bila tegak lurus perpindahan ($\\theta = 90^\\circ$), dan bernilai negatif bila berlawanan arah gerak ($90^\\circ < \\theta \\le 180^\\circ$, seperti gaya gesek).',
      'Energi Kinetik dan Energi Potensial: Energi kinetik dimiliki benda bergerak sebesar $E_k = \\tfrac{1}{2}m v^2$. Energi potensial gravitasi di dekat permukaan bumi adalah $E_p = m g h$, sedangkan energi potensial elastis pegas yang diregangkan atau dimampatkan sejauh $\\Delta x$ adalah $E_{pp} = \\tfrac{1}{2}k(\\Delta x)^2$, dengan $k$ konstanta pegas ($F = k\\,\\Delta x$).',
      'Teorema Usaha-Energi dan Kekekalan Energi Mekanik: Usaha total oleh resultan gaya sama dengan perubahan energi kinetik benda: $W_{\\text{total}} = \\Delta E_k = \\tfrac{1}{2}m(v_2^2 - v_1^2)$. Jika hanya gaya konservatif (gravitasi atau pegas) yang bekerja, energi mekanik $E_m = E_p + E_k$ kekal ($E_{m1} = E_{m2}$). Bila ada gaya gesek, berlaku $W_{\\text{gesek}} = E_{m2} - E_{m1}$.',
      'Daya dan Efisiensi Konversi Energi: Daya adalah laju perpindahan atau perubahan energi tiap satuan waktu: $P = \\dfrac{W}{t} = F v\\cos\\theta$ (watt). Dalam setiap proses konversi energi nyata, sebagian energi terbuang menjadi kalor atau bunyi sehingga efisiensi sistem adalah $\\eta = \\dfrac{E_{\\text{keluaran}}}{E_{\\text{masukan}}} \\times 100\\% = \\dfrac{P_{\\text{keluaran}}}{P_{\\text{masukan}}} \\times 100\\%$.',
      'Energi Terbarukan Mengatasi Krisis Energi: Menipisnya cadangan bahan bakar fosil dan tingginya emisi karbon menuntut transisi ke energi terbarukan. Sumber utamanya meliputi PLTS (panel surya fotovoltaik mengubah cahaya matahari langsung menjadi listrik), PLTB (turbin angin mengubah energi kinetik angin), PLTA/mikrohidro (memanfaatkan energi potensial air mengalir dengan daya input $P = \\rho Q g h$), serta PLTP (memanfaatkan uap panas bumi sebagai energi dasar yang stabil di daerah vulkanik seperti Indonesia).'
    ],
    keyFormulas: [
      { label: 'Usaha & teorema usaha-energi', formula: 'W = F s\\cos\\theta \\qquad W_{\\text{total}} = \\Delta E_k = \\tfrac{1}{2}m(v_2^2 - v_1^2)' },
      { label: 'Energi kinetik & potensial', formula: 'E_k = \\tfrac{1}{2}m v^2 \\qquad E_p = m g h \\qquad E_{pp} = \\tfrac{1}{2}k(\\Delta x)^2' },
      { label: 'Kekekalan energi mekanik', formula: 'E_{p1} + E_{k1} = E_{p2} + E_{k2}' },
      { label: 'Daya & efisiensi konversi', formula: 'P = \\dfrac{W}{t} \\qquad \\eta = \\dfrac{P_{\\text{keluaran}}}{P_{\\text{masukan}}} \\times 100\\%' }
    ],
    workedExamples: [
      {
        title: 'Usaha gaya membentuk sudut',
        problem: 'Sebuah koper ditarik dengan gaya $40\\text{ N}$ membentuk sudut $37^\\circ$ terhadap lantai mendatar sejauh $5\\text{ m}$ ($\\cos 37^\\circ = 0{,}8$). Hitung usaha yang dilakukan gaya tersebut.',
        solution: '$W = F s\\cos\\theta = 40 \\times 5 \\times 0{,}8 = 160\\text{ J}$.'
      },
      {
        title: 'Kekekalan energi mekanik dengan gesekan',
        problem: 'Benda $2\\text{ kg}$ meluncur dari keadaan diam di puncak bidang miring kasar setinggi $5\\text{ m}$ ($g = 10\\text{ m/s}^2$). Di dasar bidang kecepatannya $8\\text{ m/s}$. Berapa energi yang hilang akibat gesekan?',
        solution: '$E_{m1} = m g h = 2 \\times 10 \\times 5 = 100\\text{ J}$.\n$E_{m2} = \\tfrac{1}{2}m v^2 = \\tfrac{1}{2}(2)(8^2) = 64\\text{ J}$.\nEnergi hilang oleh gesekan $= 100 - 64 = 36\\text{ J}$.'
      },
      {
        title: 'Menghitung daya listrik PLTA',
        problem: 'Air terjun setinggi $20\\text{ m}$ mengalir dengan debit $2\\text{ m}^3/\\text{s}$ ($\\rho = 1.000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$). Jika efisiensi PLTA $80\\%$, berapa daya listrik yang dihasilkan?',
        solution: 'Daya air masukan $P_{\\text{in}} = \\rho Q g h = 1.000 \\times 2 \\times 10 \\times 20 = 400.000\\text{ W} = 400\\text{ kW}$.\nDaya listrik keluaran $P_{\\text{out}} = 0{,}80 \\times 400\\text{ kW} = 320\\text{ kW}$.'
      }
    ],
    misconceptions: [
      'Mengira gaya yang sangat besar selalu menghasilkan usaha. Jika benda tidak berpindah ($s = 0$) atau arah gaya tegak lurus perpindahan ($\\theta = 90^\\circ$), usaha gaya itu nol.',
      'Menganggap energi hilang atau musnah saat ada gaya gesek. Energi total alam semesta tetap kekal; energi mekanik hanya berubah menjadi energi termal (kalor) dan bunyi.',
      'Menganggap panel surya (PLTS) memakai turbin seperti PLTA atau PLTB. Sel fotovoltaik mengubah energi cahaya langsung menjadi energi listrik arus searah tanpa bagian berputar.'
    ],
    tutorTip: 'Jika soal hanya menanyakan kelajuan atau pemampatan maksimum tanpa menanyakan waktu, hampir selalu lebih cepat diselesaikan dengan Kekekalan Energi Mekanik atau Teorema Usaha-Energi daripada persamaan kinematika dan Hukum Newton.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Sebuah peti ditarik di atas lantai datar dengan gaya $50\\text{ N}$ yang membentuk sudut $60^\\circ$ terhadap arah perpindahan horizontal. Jika peti berpindah sejauh $8\\text{ m}$, usaha yang dilakukan gaya tersebut adalah...',
      options: ['200 J', '400 J', '$200\\sqrt{3}\\text{ J}$', '100 J'],
      answer: 'A',
      hint: 'Gunakan rumus usaha $W = F s\\cos\\theta$ dengan $\\cos 60^\\circ = 0{,}5$.',
      solution: '**Diketahui:**\n- Gaya tarik $F = 50\\text{ N}$\n- Perpindahan $s = 8\\text{ m}$\n- Sudut gaya terhadap perpindahan $\\theta = 60^\\circ$\n- $\\cos 60^\\circ = 0{,}5$\n\n**Ditanya:** Usaha $W$ oleh gaya tarik tersebut.\n\n**Langkah Penyelesaian:**\n1. Usaha oleh gaya tetap yang membentuk sudut terhadap perpindahan dihitung dengan komponen gaya yang searah perpindahan:\n$$W = F\\,s\\cos\\theta$$\n2. Substitusi nilai besaran yang diketahui:\n$$W = 50\\text{ N} \\times 8\\text{ m} \\times \\cos 60^\\circ$$\n$$W = 400\\text{ N}\\cdot\\text{m} \\times 0{,}5 = 200\\text{ J}$$\n3. Nilai $400\\text{ J}$ akan diperoleh bila gaya dianggap sejajar perpindahan ($\\cos\\theta = 1$), sedangkan $200\\sqrt{3}\\text{ J}$ muncul bila tertukar dengan $\\sin 60^\\circ$. Karena sudutnya $60^\\circ$, hanya separuh gaya yang melakukan usaha.\n\n**Kesimpulan:** Usaha yang dilakukan gaya tersebut adalah $200\\text{ J}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Seorang siswa mengangkat tas bermassa $3\\text{ kg}$ (berat $30\\text{ N}$) setinggi pinggang, lalu berjalan lurus mendatar sejauh $10\\text{ m}$ dengan kecepatan tetap. Usaha yang dilakukan oleh gaya angkat tangan ke atas terhadap perpindahan mendatar tas tersebut adalah...',
      options: ['300 J', '30 J', '3 J', '0 J'],
      answer: 'D',
      hint: 'Perhatikan sudut antara gaya angkat (vertikal ke atas) dan arah perpindahan (horizontal).',
      solution: '**Konsep:** Usaha oleh gaya konstan dirumuskan $W = F s \\cos\\theta$, dengan $\\theta$ adalah sudut antara arah gaya dan arah perpindahan.\n\n**Analisis:** Gaya angkat tangan siswa berarah vertikal ke atas, sedangkan perpindahan tas saat berjalan mendatar berarah horizontal. Sudut antara keduanya adalah $\\theta = 90^\\circ$, sehingga:\n$$W = F s \\cos 90^\\circ = F \\times 10\\text{ m} \\times 0 = 0\\text{ J}$$\nSaat mengangkat tas dari posisi semula memang ada usaha, tetapi ketika berjalan mendatar dengan kecepatan tetap gaya angkat ke atas tidak searah dengan perpindahan. Berat $30\\text{ N}$ dan massa $3\\text{ kg}$ tidak boleh langsung dikalikan dengan jarak $10\\text{ m}$ karena arahnya tegak lurus terhadap perpindahan.\n\n**Kesimpulan:** Usaha gaya angkat tangan selama berjalan mendatar adalah $0\\text{ J}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebuah pegas memiliki konstanta pegas $k = 200\\text{ N/m}$. Jika pegas ditarik hingga bertambah panjang $0{,}2\\text{ m}$, energi potensial elastis yang tersimpan dalam pegas adalah...',
      options: ['2 J', '4 J', '20 J', '40 J'],
      answer: 'B',
      hint: 'Gunakan rumus energi potensial pegas $E_{pp} = \\tfrac{1}{2} k (\\Delta x)^2$.',
      solution: '**Diketahui:**\n- Konstanta pegas $k = 200\\text{ N/m}$\n- Pertambahan panjang pegas $\\Delta x = 0{,}2\\text{ m}$\n\n**Ditanya:** Energi potensial elastis pegas $E_{pp}$.\n\n**Langkah Penyelesaian:**\n1. Energi potensial elastis pegas yang ditarik atau dimampatkan sejauh $\\Delta x$ dirumuskan:\n$$E_{pp} = \\frac{1}{2}k(\\Delta x)^2$$\n2. Kuadratkan pertambahan panjang lalu substitusi nilai $k$ dan $\\Delta x$:\n$$E_{pp} = \\frac{1}{2} \\times 200\\text{ N/m} \\times (0{,}2\\text{ m})^2$$\n$$E_{pp} = 100\\text{ N/m} \\times 0{,}04\\text{ m}^2 = 4\\text{ J}$$\n3. Satuan $\\text{N/m}\\cdot\\text{m}^2 = \\text{N}\\cdot\\text{m} = \\text{J}$ sesuai satuan energi. Bila faktor $\\frac{1}{2}$ terlupa, hasilnya menjadi dua kali lipat, sehingga tidak sesuai rumus energi potensial elastis.\n\n**Kesimpulan:** Energi potensial elastis yang tersimpan dalam pegas adalah $4\\text{ J}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pembangkit listrik tenaga terbarukan yang mengubah energi radiasi cahaya matahari secara langsung menjadi energi listrik tanpa melalui turbin dan generator mekanis adalah...',
      options: [
        'PLTA (Pembangkit Listrik Tenaga Air)',
        'PLTB (Pembangkit Listrik Tenaga Bayu)',
        'PLTS (Pembangkit Listrik Tenaga Surya)',
        'PLTP (Pembangkit Listrik Tenaga Panas Bumi)'
      ],
      answer: 'C',
      hint: 'Sel fotovoltaik menghasilkan arus listrik ketika terkena foton cahaya.',
      solution: '**Konsep:** Pembangkit Listrik Tenaga Surya (PLTS) memanfaatkan sel fotovoltaik yang mengubah energi foton cahaya matahari langsung menjadi energi listrik melalui efek fotovoltaik.\n\n**Analisis:** Pada sel surya, foton dengan energi cukup membebaskan elektron sehingga muncul beda potensial dan arus listrik searah. Proses ini tidak memerlukan air yang mengalir, angin yang memutar bilah turbin, ataupun uap panas bumi yang menggerakkan generator. PLTA memanfaatkan energi potensial air, PLTB memanfaatkan energi kinetik angin untuk memutar turbin, dan PLTP memanfaatkan uap panas bumi untuk memutar turbin. Hanya PLTS yang mengubah energi radiasi matahari secara langsung menjadi energi listrik tanpa melalui turbin dan generator mekanis.\n\n**Kesimpulan:** Pembangkit yang mengubah energi radiasi cahaya matahari langsung menjadi energi listrik adalah PLTS.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Indonesia memiliki potensi besar untuk pengembangan PLTP (Pembangkit Listrik Tenaga Panas Bumi). Keunggulan utama PLTP dibandingkan PLTS dan PLTB dalam penyediaan listrik adalah...',
      options: [
        'tidak memerlukan jaringan kabel transmisi',
        'dapat beroperasi terus-menerus sepanjang hari tanpa bergantung pada cuaca maupun waktu siang-malam',
        'dapat dibangun di semua halaman rumah penduduk',
        'tidak melibatkan perubahan energi mekanik sama sekali'
      ],
      answer: 'B',
      hint: 'Bandingkan kestabilan pasokan panas dari dalam bumi dengan intensitas matahari atau kecepatan angin.',
      solution: '**Konsep:** Kestabilan pasokan energi menentukan keandalan pembangkit listrik. Energi panas bumi berasal dari panas internal Bumi sehingga tersedia terus-menerus.\n\n**Analisis:** PLTP memanfaatkan uap air panas dari reservoir geotermal yang dipanaskan oleh panas dalam Bumi. Pasokan uap ini tidak bergantung pada intensitas cahaya matahari seperti PLTS, kecepatan angin seperti PLTB, maupun curah hujan seperti PLTA, sehingga PLTP dapat beroperasi 24 jam stabil sebagai pembangkit beban dasar. PLTP tetap memerlukan jaringan transmisi untuk menyalurkan listrik dan tetap memakai turbin serta generator yang mengubah energi mekanik uap menjadi energi listrik, sehingga alasan tanpa transmisi atau tanpa perubahan energi mekanik tidak tepat.\n\n**Kesimpulan:** Keunggulan utama PLTP adalah pasokan energinya kontinu sehingga dapat beroperasi sepanjang hari tanpa bergantung pada cuaca dan waktu siang-malam.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah balok bermassa $4\\text{ kg}$ ditarik naik sepanjang bidang miring kasar bersudut kemiringan $30^\\circ$ oleh gaya sejajar bidang $F = 35\\text{ N}$ seperti pada gambar. Jika gaya gesek kinetis antara balok dan bidang $f = 5\\text{ N}$ ($g = 10\\text{ m/s}^2$), usaha total yang bekerja pada balok saat berpindah sejauh $6\\text{ m}$ ke atas bidang adalah...',
      options: ['60 J', '180 J', '210 J', '90 J'],
      answer: 'A',
      hint: 'Hitung resultan gaya sejajar bidang miring $\\Sigma F = F - m g\\sin 30^\\circ - f$, lalu kalikan dengan perpindahan $6\\text{ m}$.',
      solution: '**Diketahui:**\n- Massa balok $m = 4\\text{ kg}$\n- Sudut bidang miring $\\theta = 30^\\circ$\n- Gaya sejajar bidang miring $F = 35\\text{ N}$\n- Gaya gesek kinetis $f = 5\\text{ N}$\n- Perpindahan sepanjang bidang $s = 6\\text{ m}$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Usaha total yang bekerja pada balok $W_{\\text{total}}$.\n\n**Langkah Penyelesaian:**\n1. Komponen berat yang menahan balok sejajar bidang miring:\n$$w_{\\text{sejajar}} = m g \\sin\\theta$$\n$$w_{\\text{sejajar}} = 4\\text{ kg} \\times 10\\text{ m/s}^2 \\times \\sin 30^\\circ = 40\\text{ N} \\times 0{,}5 = 20\\text{ N}$$\n2. Resultan gaya sejajar bidang miring dengan arah ke atas bidang sebagai positif:\n$$\\Sigma F = F - w_{\\text{sejajar}} - f = 35\\text{ N} - 20\\text{ N} - 5\\text{ N} = 10\\text{ N}$$\n3. Usaha total adalah usaha resultan gaya sepanjang perpindahan:\n$$W_{\\text{total}} = \\Sigma F \\cdot s = 10\\text{ N} \\times 6\\text{ m} = 60\\text{ J}$$\n4. Bila dihitung per gaya: $W_F = 35\\text{ N} \\times 6\\text{ m} = 210\\text{ J}$, $W_{\\text{berat}} = -20\\text{ N} \\times 6\\text{ m} = -120\\text{ J}$, dan $W_{\\text{gesek}} = -5\\text{ N} \\times 6\\text{ m} = -30\\text{ J}$, sehingga totalnya $210 - 120 - 30 = 60\\text{ J}$.\n\n**Kesimpulan:** Usaha total yang bekerja pada balok adalah $60\\text{ J}$.\n\nJawaban: **A**.',
      visual: {
        type: 'inclined-plane',
        props: {
          title: 'Balok pada Bidang Miring',
          angleLabel: '30°',
          massLabel: '4 kg',
          forceLabel: 'F = 35 N',
          frictionLabel: 'f = 5 N'
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah benda bermassa $2\\text{ kg}$ mula-mula bergerak dengan kelajuan $4\\text{ m/s}$, lalu dipercepat sehingga kelajuannya menjadi $10\\text{ m/s}$. Usaha total yang dilakukan pada benda tersebut adalah...',
      options: ['16 J', '100 J', '36 J', '84 J'],
      answer: 'D',
      hint: 'Gunakan teorema usaha-energi $W_{\\text{total}} = \\tfrac{1}{2}m(v_2^2 - v_1^2)$.',
      solution: '**Diketahui:**\n- Massa benda $m = 2\\text{ kg}$\n- Kelajuan awal $v_1 = 4\\text{ m/s}$\n- Kelajuan akhir $v_2 = 10\\text{ m/s}$\n\n**Ditanya:** Usaha total pada benda $W_{\\text{total}}$.\n\n**Langkah Penyelesaian:**\n1. Menurut teorema usaha-energi, usaha total sama dengan perubahan energi kinetik benda:\n$$W_{\\text{total}} = \\Delta E_k = \\frac{1}{2}m\\left(v_2^2 - v_1^2\\right)$$\n2. Substitusi massa dan kedua kelajuan:\n$$W_{\\text{total}} = \\frac{1}{2} \\times 2\\text{ kg} \\times \\left((10\\text{ m/s})^2 - (4\\text{ m/s})^2\\right)$$\n$$W_{\\text{total}} = 1\\text{ kg} \\times (100 - 16)\\text{ m}^2/\\text{s}^2 = 84\\text{ J}$$\n3. Jika hanya energi kinetik akhir yang dihitung, hasilnya $100\\text{ J}$, tetapi itu bukan usaha tambahan karena benda sudah memiliki energi kinetik awal $\\frac{1}{2} \\times 2 \\times 4^2 = 16\\text{ J}$.\n\n**Kesimpulan:** Usaha total yang dilakukan pada benda adalah $84\\text{ J}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah bola bermassa $0{,}5\\text{ kg}$ dilempar vertikal ke atas dari tanah dengan kelajuan awal $20\\text{ m/s}$ ($g = 10\\text{ m/s}^2$, gesekan udara diabaikan). Energi kinetik bola saat berada pada ketinggian $15\\text{ m}$ adalah...',
      options: ['75 J', '25 J', '100 J', '50 J'],
      answer: 'B',
      hint: 'Terapkan hukum kekekalan energi mekanik: $E_{k1} + 0 = E_{p2} + E_{k2}$.',
      solution: '**Diketahui:**\n- Massa bola $m = 0{,}5\\text{ kg}$\n- Kelajuan awal $v_0 = 20\\text{ m/s}$\n- Ketinggian yang ditinjau $h = 15\\text{ m}$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n- Gesekan udara diabaikan\n\n**Ditanya:** Energi kinetik bola pada ketinggian $15\\text{ m}$, $E_k$.\n\n**Langkah Penyelesaian:**\n1. Energi mekanik awal di tanah seluruhnya berupa energi kinetik:\n$$E_{m1} = E_{k1} = \\frac{1}{2}m v_0^2 = \\frac{1}{2} \\times 0{,}5\\text{ kg} \\times (20\\text{ m/s})^2 = 100\\text{ J}$$\n2. Pada ketinggian $h = 15\\text{ m}$, energi potensial bola adalah:\n$$E_p = mgh = 0{,}5\\text{ kg} \\times 10\\text{ m/s}^2 \\times 15\\text{ m} = 75\\text{ J}$$\n3. Karena tidak ada gesekan udara, energi mekanik kekal:\n$$E_{m1} = E_p + E_k \\Rightarrow E_k = 100\\text{ J} - 75\\text{ J} = 25\\text{ J}$$\n\n**Kesimpulan:** Energi kinetik bola saat berada $15\\text{ m}$ di atas tanah adalah $25\\text{ J}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah panel surya memiliki luas penampang $2\\text{ m}^2$ dan menerima intensitas cahaya matahari sebesar $800\\text{ W/m}^2$. Jika efisiensi panel surya tersebut $20\\%$, daya listrik yang dihasilkannya adalah...',
      options: ['1.600 W', '160 W', '320 W', '640 W'],
      answer: 'C',
      hint: 'Hitung daya masukan $P_{\\text{in}} = I \\times A$, lalu kalikan dengan efisiensi $\\eta$.',
      solution: '**Diketahui:**\n- Luas panel surya $A = 2\\text{ m}^2$\n- Intensitas cahaya matahari $I = 800\\text{ W/m}^2$\n- Efisiensi panel $\\eta = 20\\% = 0{,}2$\n\n**Ditanya:** Daya listrik keluaran panel $P_{\\text{out}}$.\n\n**Langkah Penyelesaian:**\n1. Daya radiasi matahari yang diterima panel adalah intensitas dikalikan luas:\n$$P_{\\text{in}} = I \\times A$$\n$$P_{\\text{in}} = 800\\text{ W/m}^2 \\times 2\\text{ m}^2 = 1.600\\text{ W}$$\n2. Daya listrik yang dihasilkan adalah daya masukan dikalikan efisiensi:\n$$P_{\\text{out}} = \\eta \\times P_{\\text{in}} = 0{,}2 \\times 1.600\\text{ W} = 320\\text{ W}$$\n3. Nilai $1.600\\text{ W}$ adalah daya masukan total, bukan daya listrik. Angka $640\\text{ W}$ akan muncul bila efisiensi dianggap $40\\%$, sehingga tidak sesuai dengan efisiensi $20\\%$.\n\n**Kesimpulan:** Daya listrik yang dihasilkan panel surya adalah $320\\text{ W}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah mesin derek mengangkat beban bermassa $400\\text{ kg}$ secara vertikal setinggi $15\\text{ m}$ dalam waktu $20\\text{ s}$ ($g = 10\\text{ m/s}^2$). Daya keluaran rata-rata mesin derek tersebut adalah...',
      options: ['3.000 W', '60.000 W', '300 W', '1.200 W'],
      answer: 'A',
      hint: 'Hitung usaha mengangkat beban $W = m g h$, lalu bagi dengan selang waktu $t$.',
      solution: '**Diketahui:**\n- Massa beban $m = 400\\text{ kg}$\n- Ketinggian angkat $h = 15\\text{ m}$\n- Waktu $t = 20\\text{ s}$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Daya keluaran rata-rata mesin derek $P$.\n\n**Langkah Penyelesaian:**\n1. Usaha untuk mengangkat beban setinggi $h$ sama dengan pertambahan energi potensialnya:\n$$W = mgh$$\n$$W = 400\\text{ kg} \\times 10\\text{ m/s}^2 \\times 15\\text{ m} = 60.000\\text{ J}$$\n2. Daya rata-rata adalah usaha dibagi selang waktu:\n$$P = \\frac{W}{t} = \\frac{60.000\\text{ J}}{20\\text{ s}} = 3.000\\text{ W}$$\n3. Angka $60.000\\text{ W}$ keliru karena usaha tidak dibagi waktu, sedangkan $300\\text{ W}$ muncul bila waktu atau massa salah dikonversi.\n\n**Kesimpulan:** Daya keluaran rata-rata mesin derek adalah $3.000\\text{ W}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah balok bermassa $2\\text{ kg}$ dilepas dari keadaan diam sehingga meluncur menuruni bidang miring licin bersudut kemiringan $30^\\circ$ seperti pada gambar ($g = 10\\text{ m/s}^2$). Setelah balok menempuh jarak $10\\text{ m}$ sepanjang bidang miring, energi kinetik balok adalah...',
      options: ['200 J', '$100\\sqrt{3}\\text{ J}$', '50 J', '100 J'],
      answer: 'D',
      hint: 'Cari penurunan ketinggian vertikal $h = s\\sin 30^\\circ$, lalu gunakan kekekalan energi mekanik $E_k = m g h$.',
      solution: '**Diketahui:**\n- Massa balok $m = 2\\text{ kg}$\n- Sudut kemiringan $\\theta = 30^\\circ$\n- Jarak tempuh sepanjang bidang $s = 10\\text{ m}$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n- Bidang licin dan balok dilepas dari keadaan diam\n\n**Ditanya:** Energi kinetik balok setelah menempuh $10\\text{ m}$, $E_k$.\n\n**Langkah Penyelesaian:**\n1. Penurunan ketinggian vertikal balok diperoleh dari proyeksi jarak sepanjang bidang miring:\n$$h = s \\sin\\theta = 10\\text{ m} \\times \\sin 30^\\circ = 10\\text{ m} \\times 0{,}5 = 5\\text{ m}$$\n2. Karena bidang licin, energi mekanik kekal. Energi kinetik di dasar sama dengan hilangnya energi potensial:\n$$E_k = mgh = 2\\text{ kg} \\times 10\\text{ m/s}^2 \\times 5\\text{ m} = 100\\text{ J}$$\n3. Jika jarak $10\\text{ m}$ keliru dianggap sebagai ketinggian vertikal, hasilnya $200\\text{ J}$. Padahal ketinggian vertikalnya hanya $5\\text{ m}$ karena lintasannya miring.\n\n**Kesimpulan:** Energi kinetik balok setelah menempuh $10\\text{ m}$ sepanjang bidang miring adalah $100\\text{ J}$.\n\nJawaban: **D**.',
      visual: {
        type: 'inclined-plane',
        props: {
          title: 'Bidang Miring Licin',
          angleLabel: '30°',
          massLabel: '2 kg'
        }
      }
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah benda bermassa $3\\text{ kg}$ meluncur dari puncak lintasan lengkung kasar setinggi $10\\text{ m}$ dari keadaan diam ($g = 10\\text{ m/s}^2$). Jika kelajuan benda saat tiba di dasar lintasan adalah $12\\text{ m/s}$, energi mekanik yang berubah menjadi kalor akibat gaya gesek adalah...',
      options: ['216 J', '84 J', '300 J', '156 J'],
      answer: 'B',
      hint: 'Hitung selisih antara energi mekanik awal di puncak dan energi mekanik akhir di dasar lintasan.',
      solution: '**Diketahui:**\n- Massa benda $m = 3\\text{ kg}$\n- Ketinggian awal $h = 10\\text{ m}$\n- Kelajuan di dasar lintasan $v = 12\\text{ m/s}$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n- Benda mulai meluncur dari keadaan diam\n\n**Ditanya:** Energi mekanik yang berubah menjadi kalor akibat gesekan, $Q$.\n\n**Langkah Penyelesaian:**\n1. Energi mekanik awal di puncak seluruhnya berupa energi potensial:\n$$E_{m1} = mgh = 3\\text{ kg} \\times 10\\text{ m/s}^2 \\times 10\\text{ m} = 300\\text{ J}$$\n2. Energi mekanik akhir di dasar seluruhnya berupa energi kinetik:\n$$E_{m2} = \\frac{1}{2}mv^2 = \\frac{1}{2} \\times 3\\text{ kg} \\times (12\\text{ m/s})^2 = \\frac{1}{2} \\times 3 \\times 144 = 216\\text{ J}$$\n3. Selisih energi mekanik berubah menjadi kalor karena adanya gaya gesek:\n$$Q = E_{m1} - E_{m2} = 300\\text{ J} - 216\\text{ J} = 84\\text{ J}$$\n\n**Kesimpulan:** Energi mekanik yang berubah menjadi kalor akibat gaya gesek adalah $84\\text{ J}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah balok bermassa $1\\text{ kg}$ meluncur di atas lantai datar licin dengan kelajuan $6\\text{ m/s}$ lalu menumbuk ujung bebas sebuah pegas mendatar berkonstanta $k = 400\\text{ N/m}$ hingga berhenti sesaat. Pemampatan maksimum pegas tersebut adalah...',
      options: ['0,03 m', '0,09 m', '0,30 m', '0,60 m'],
      answer: 'C',
      hint: 'Seluruh energi kinetik balok diubah menjadi energi potensial pegas: $\\tfrac{1}{2}m v^2 = \\tfrac{1}{2}k(\\Delta x)^2$.',
      solution: '**Diketahui:**\n- Massa balok $m = 1\\text{ kg}$\n- Kelajuan balok $v = 6\\text{ m/s}$\n- Konstanta pegas $k = 400\\text{ N/m}$\n- Lantai licin dan pegas mendatar\n\n**Ditanya:** Pemampatan maksimum pegas $\\Delta x$.\n\n**Langkah Penyelesaian:**\n1. Pada pemampatan maksimum, balok berhenti sesaat sehingga seluruh energi kinetiknya berubah menjadi energi potensial elastis pegas:\n$$\\frac{1}{2}mv^2 = \\frac{1}{2}k(\\Delta x)^2$$\n2. Faktor $\\frac{1}{2}$ dapat dihilangkan dari kedua ruas, lalu substitusi angka:\n$$mv^2 = k(\\Delta x)^2 \\Rightarrow (\\Delta x)^2 = \\frac{mv^2}{k}$$\n$$(\\Delta x)^2 = \\frac{1\\text{ kg} \\times (6\\text{ m/s})^2}{400\\text{ N/m}} = \\frac{36}{400}\\text{ m}^2 = 0{,}09\\text{ m}^2$$\n3. Tarik akar kuadrat untuk memperoleh pemampatan pegas:\n$$\\Delta x = \\sqrt{0{,}09\\text{ m}^2} = 0{,}30\\text{ m}$$\n\n**Kesimpulan:** Pemampatan maksimum pegas adalah $0{,}30\\text{ m}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah PLTA memanfaatkan air terjun setinggi $40\\text{ m}$ dengan debit aliran air $5\\text{ m}^3/\\text{s}$ ($\\rho_{\\text{air}} = 1.000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$). Jika efisiensi sistem turbin dan generator mencapai $75\\%$, daya listrik yang dihasilkan PLTA tersebut adalah...',
      options: ['1,5 MW', '2,0 MW', '150 kW', '2,67 MW'],
      answer: 'A',
      hint: 'Hitung daya potensial air masukan $P_{\\text{in}} = \\rho Q g h$, lalu kalikan dengan efisiensi $75\\%$.',
      solution: '**Diketahui:**\n- Tinggi air terjun $h = 40\\text{ m}$\n- Debit aliran air $Q = 5\\text{ m}^3/\\text{s}$\n- Massa jenis air $\\rho = 1.000\\text{ kg/m}^3$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n- Efisiensi sistem turbin dan generator $\\eta = 75\\% = 0{,}75$\n\n**Ditanya:** Daya listrik yang dihasilkan PLTA $P_{\\text{out}}$.\n\n**Langkah Penyelesaian:**\n1. Daya potensial air yang masuk turbin adalah laju massa air ($\\rho Q$) dikalikan $g h$:\n$$P_{\\text{in}} = \\rho Q g h$$\n$$P_{\\text{in}} = 1.000\\text{ kg/m}^3 \\times 5\\text{ m}^3/\\text{s} \\times 10\\text{ m/s}^2 \\times 40\\text{ m}$$\n$$P_{\\text{in}} = 2.000.000\\text{ W} = 2{,}0\\text{ MW}$$\n2. Daya listrik keluaran memperhitungkan efisiensi sistem:\n$$P_{\\text{out}} = \\eta P_{\\text{in}} = 0{,}75 \\times 2{,}0\\text{ MW} = 1{,}5\\text{ MW}$$\n3. Nilai $2{,}0\\text{ MW}$ adalah daya masukan air sebelum dikurangi kerugian pada turbin dan generator, sehingga bukan daya listrik bersih.\n\n**Kesimpulan:** Daya listrik yang dihasilkan PLTA tersebut adalah $1{,}5\\text{ MW}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah rumah membutuhkan energi listrik rata-rata $6\\text{ kWh}$ per hari. Rumah tersebut memasang sistem PLTS atap berkapasitas $2\\text{ kW}_\\text{p}$ dengan penyinaran matahari efektif rata-rata $4\\text{ jam}$ per hari serta efisiensi keseluruhan inverter dan baterai sebesar $90\\%$. Evaluasi yang paling tepat mengenai kecukupan energi harian sistem tersebut adalah...',
      options: [
        'tidak mencukupi karena energi yang dihasilkan hanya $5{,}4\\text{ kWh/hari}$',
        'mencukupi secara pas dengan keluaran bersih tepat $6{,}0\\text{ kWh/hari}$',
        'hanya dapat memenuhi kebutuhan listrik pada siang hari karena energi surya tidak bisa disimpan',
        'mencukupi kebutuhan harian dengan keluaran bersih $7{,}2\\text{ kWh/hari}$ dan menyisakan cadangan $1{,}2\\text{ kWh/hari}$'
      ],
      answer: 'D',
      hint: 'Kalikan kapasitas panel dengan jam penyinaran efektif lalu kalikan efisiensi sistem $90\\%$, kemudian bandingkan dengan kebutuhan $6\\text{ kWh/hari}$.',
      solution: '**Diketahui:**\n- Kapasitas sistem PLTS atap $P = 2\\text{ kW}_\\text{p}$\n- Waktu penyinaran matahari efektif $t = 4\\text{ jam/hari}$\n- Efisiensi keseluruhan inverter dan baterai $\\eta = 90\\% = 0{,}90$\n- Kebutuhan listrik rumah $E_{\\text{butuh}} = 6\\text{ kWh/hari}$\n\n**Ditanya:** Kecukupan energi harian sistem PLTS atap tersebut.\n\n**Langkah Penyelesaian:**\n1. Energi bruto yang dihasilkan panel per hari:\n$$E_{\\text{bruto}} = P \\times t = 2\\text{ kW} \\times 4\\text{ jam} = 8\\text{ kWh/hari}$$\n2. Energi bersih setelah memperhitungkan efisiensi inverter dan baterai:\n$$E_{\\text{bersih}} = \\eta \\times E_{\\text{bruto}} = 0{,}90 \\times 8\\text{ kWh/hari} = 7{,}2\\text{ kWh/hari}$$\n3. Bandingkan dengan kebutuhan harian untuk melihat cadangannya:\n$$E_{\\text{cadangan}} = 7{,}2\\text{ kWh/hari} - 6\\text{ kWh/hari} = 1{,}2\\text{ kWh/hari}$$\nKarena $7{,}2 > 6$, sistem mencukupi kebutuhan dan menyisakan cadangan $1{,}2\\text{ kWh/hari}$ yang dapat disimpan di baterai untuk malam hari. Angka $5{,}4\\text{ kWh/hari}$ keliru karena faktor efisiensi dikenakan pada kebutuhan $6\\text{ kWh/hari}$, bukan pada energi bruto.\n\n**Kesimpulan:** Sistem mencukupi kebutuhan harian dengan keluaran bersih $7{,}2\\text{ kWh/hari}$ dan cadangan $1{,}2\\text{ kWh/hari}$.\n\nJawaban: **D**.'
    })
  ]
});
