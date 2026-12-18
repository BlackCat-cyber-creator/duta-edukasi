import { bab, soal } from '../author.js';

export default bab({
  grade: 11,
  number: 4,
  slug: 'fluida-statis-dan-dinamis',
  title: 'Mekanika Fluida Statis dan Dinamis',
  element: 'Pemahaman Fisika: mekanika fluida statis dan dinamis',
  summary: {
    overview: 'Bagaimana dongkrak hidrolik mengangkat mobil berat, mengapa kapal baja bermassa ribuan ton bisa mengapung, dan apa yang membuat sayap pesawat menghasilkan gaya angkat di udara? Bab ini mempelajari fluida statis — tekanan hidrostatis, pipa U, hukum Pascal, hukum Archimedes, tegangan permukaan, dan kapilaritas — serta fluida dinamis melalui persamaan kontinuitas, hukum Bernoulli, dan berbagai penerapannya.',
    coreConcepts: [
      'Tekanan Hidrostatis dan Pipa U: Tekanan total pada kedalaman $h$ di bawah permukaan fluida terbuka adalah $P = P_0 + \\rho g h$, dengan $P_0$ tekanan atmosfer. Berdasarkan hukum pokok hidrostatika, titik-titik pada kedalaman sama dalam satu jenis fluida homogen yang terhubung memiliki tekanan sama; pada pipa U berisi dua cairan tak bercampur berlaku $\\rho_1 h_1 = \\rho_2 h_2$.',
      'Hukum Pascal dan Sistem Hidrolik: Tekanan yang diberikan pada fluida tertutup diteruskan sama besar ke segala arah: $\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}$. Karena luas penampang lingkaran sebanding dengan kuadrat diameternya ($A \\propto d^2$), perbandingan gaya menjadi $\\dfrac{F_2}{F_1} = \\left(\\dfrac{d_2}{d_1}\\right)^2$, yang dimanfaatkan pada dongkrak, rem, dan mesin pres hidrolik.',
      'Hukum Archimedes dan Gaya Apung: Setiap benda yang tercelup sebagian atau seluruhnya dalam fluida mengalami gaya ke atas sebesar berat fluida yang dipindahkan: $F_A = \\rho_f g V_{\\text{tercelup}}$. Benda terapung jika $\\rho_b < \\rho_f$ dengan fraksi tercelup $\\dfrac{V_{\\text{tercelup}}}{V_b} = \\dfrac{\\rho_b}{\\rho_f}$ dan $F_A = w$; melayang jika $\\rho_b = \\rho_f$; serta tenggelam jika $\\rho_b > \\rho_f$.',
      'Tegangan Permukaan dan Kapilaritas: Tegangan permukaan ($\\gamma = F/L$, atau $F/(2L)$ untuk selaput ganda) muncul akibat gaya tarik antarmolekul di permukaan cairan. Perbandingan gaya kohesi dan adhesi menentukan bentuk meniskus (cekung untuk air di kaca, cembung untuk raksa) serta kenaikan atau penurunan cairan di pipa sempit (kapilaritas): $h = \\dfrac{2\\gamma\\cos\\theta}{\\rho g r}$.',
      'Fluida Ideal dan Persamaan Kontinuitas: Fluida ideal bersifat tak termampatkan, tunak (stasioner), non-viskos, dan tak berolak. Pada aliran fluida tunak, debit aliran $Q = \\dfrac{V}{t} = A v$ bernilai konstan sepanjang pipa sehingga berlaku persamaan kontinuitas $A_1 v_1 = A_2 v_2$: kelajuan fluida meningkat ketika melewati penampang yang lebih sempit.',
      'Hukum Bernoulli dan Penerapannya: Hukum Bernoulli menyatakan kekekalan energi mekanik per satuan volume pada aliran fluida ideal: $P + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{konstan}$. Pada bagian pipa berkecepatan tinggi, tekanan statisnya turun. Prinsip ini menjelaskan teorema Torricelli pada tangki bocor ($v = \\sqrt{2gh}$), alat ukur debit venturimeter, karburator, serta gaya angkat sayap pesawat $F = \\tfrac{1}{2}\\rho_{\\text{udara}}(v_{\\text{atas}}^2 - v_{\\text{bawah}}^2)A$.'
    ],
    keyFormulas: [
      { label: 'Tekanan hidrostatis & pipa U', formula: 'P = P_0 + \\rho g h \\qquad \\rho_1 h_1 = \\rho_2 h_2' },
      { label: 'Hukum Pascal & Archimedes', formula: '\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2} \\qquad F_A = \\rho_f\\, g\\, V_{\\text{tercelup}}' },
      { label: 'Tegangan permukaan & kapilaritas', formula: '\\gamma = \\dfrac{F}{L} \\qquad h = \\dfrac{2\\gamma\\cos\\theta}{\\rho g r}' },
      { label: 'Debit & kontinuitas', formula: 'Q = \\dfrac{V}{t} = A v \\qquad A_1 v_1 = A_2 v_2' },
      { label: 'Persamaan Bernoulli & Torricelli', formula: 'P + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{konstan} \\qquad v = \\sqrt{2gh}' },
      { label: 'Gaya angkat sayap pesawat', formula: 'F_{\\text{angkat}} = \\tfrac{1}{2}\\rho_{\\text{udara}}(v_{\\text{atas}}^2 - v_{\\text{bawah}}^2)A' }
    ],
    workedExamples: [
      {
        title: 'Menentukan massa jenis cairan pada pipa U',
        problem: 'Pipa U berisi air ($\\rho_a = 1.000\\text{ kg/m}^3$), lalu salah satu kakinya diisi minyak setinggi $15\\text{ cm}$. Jika selisih ketinggian permukaan air pada kedua kaki pipa $12\\text{ cm}$, berapa massa jenis minyak?',
        solution: 'Tarik garis bidang batas minyak–air: tekanan di kedua kaki pada ketinggian tersebut sama.\n$\\rho_m h_m = \\rho_a h_a \\Rightarrow \\rho_m(15) = 1.000(12) \\Rightarrow \\rho_m = \\dfrac{12.000}{15} = 800\\text{ kg/m}^3$.'
      },
      {
        title: 'Hukum Kontinuitas dan Bernoulli pada pipa mendatar',
        problem: 'Air ($\\rho = 1.000\\text{ kg/m}^3$) mengalir melalui pipa mendatar dari penampang $A_1 = 20\\text{ cm}^2$ berkecepatan $2\\text{ m/s}$ dan tekanan $150\\text{ kPa}$ menuju penampang sempit $A_2 = 10\\text{ cm}^2$. Hitung kelajuan dan tekanan air pada penampang sempit.',
        solution: 'Kontinuitas: $v_2 = \\dfrac{A_1}{A_2}v_1 = \\dfrac{20}{10} \\times 2 = 4\\text{ m/s}$.\nBernoulli ($h_1 = h_2$): $P_2 = P_1 - \\tfrac{1}{2}\\rho(v_2^2 - v_1^2) = 150.000 - 500(16 - 4) = 150.000 - 6.000 = 144.000\\text{ Pa} = 144\\text{ kPa}$.'
      },
      {
        title: 'Jarak pancaran tangki bocor (Torricelli)',
        problem: 'Sebuah tangki berisi air setinggi $5\\text{ m}$ memiliki lubang kecil pada dindingnya pada ketinggian $3{,}2\\text{ m}$ di atas lantai ($g = 10\\text{ m/s}^2$). Berapa jarak mendatar jatuhnya air di lantai dari dinding tangki?',
        solution: 'Kedalaman lubang dari permukaan air $h_1 = 5 - 3{,}2 = 1{,}8\\text{ m}$, sehingga $v = \\sqrt{2gh_1} = \\sqrt{2 \\times 10 \\times 1{,}8} = 6\\text{ m/s}$.\nWaktu jatuh dari ketinggian $h_2 = 3{,}2\\text{ m}$: $t = \\sqrt{\\dfrac{2h_2}{g}} = \\sqrt{\\dfrac{6{,}4}{10}} = 0{,}8\\text{ s}$.\nJarak mendatar: $x = v \\cdot t = 6 \\times 0{,}8 = 4{,}8\\text{ m}$.'
      }
    ],
    misconceptions: [
      'Menganggap tekanan fluida paling besar di bagian pipa yang paling sempit karena alirannya berdesakan. Menurut kontinuitas laju aliran justru membesar di bagian sempit, sehingga menurut Bernoulli tekanan statisnya malah turun.',
      'Mengira benda terapung menerima gaya apung yang lebih besar daripada beratnya. Selama benda diam terapung, gaya apung tepat sama besar dengan berat benda ($F_A = w$), hanya saja bagian yang tercelup kurang dari volume totalnya.',
      'Mengukur nilai $h$ pada rumus semburan Torricelli ($v = \\sqrt{2gh}$) dari dasar wadah. Nilai $h$ adalah kedalaman lubang diukur dari permukaan bebas fluida di bagian atas.'
    ],
    tutorTip: 'Jika soal Pascal atau Kontinuitas membandingkan diameter pipa ($d_1$ dan $d_2$), ingat bahwa luas $A \\propto d^2$: jika diameter menjadi dua kali lipat, luas menjadi empat kali lipat!'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Seorang penyelam berada pada kedalaman $20\\text{ m}$ di bawah permukaan air danau ($\\rho = 1.000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$). Jika tekanan udara di permukaan danau sebesar $P_0 = 1 \\times 10^5\\text{ Pa}$, tekanan mutlak (total) yang dialami penyelam adalah...',
      options: ['2 × 10⁵ Pa', '3 × 10⁵ Pa', '1 × 10⁵ Pa', '2,2 × 10⁵ Pa'],
      answer: 'B',
      hint: 'Tekanan mutlak menjumlahkan tekanan atmosfer $P_0$ dan tekanan hidrostatis $\\rho g h$.',
      solution: '**Diketahui:**\n- Kedalaman penyelam $h = 20\\text{ m}$\n- Massa jenis air $\\rho = 1.000\\text{ kg/m}^3$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n- Tekanan udara permukaan $P_0 = 1 \\times 10^5\\text{ Pa}$\n\n**Ditanya:** Tekanan mutlak (total) yang dialami penyelam.\n\n**Langkah Penyelesaian:**\n1. Tekanan mutlak adalah jumlah tekanan atmosfer dan tekanan hidrostatis air:\n$$P_{\\text{mutlak}} = P_0 + P_h = P_0 + \\rho g h$$\n2. Substitusikan nilai besaran dengan satuannya:\n$$P_h = (1.000\\text{ kg/m}^3)(10\\text{ m/s}^2)(20\\text{ m}) = 2 \\times 10^5\\text{ Pa}$$\n$$P_{\\text{mutlak}} = 1 \\times 10^5\\text{ Pa} + 2 \\times 10^5\\text{ Pa} = 3 \\times 10^5\\text{ Pa}$$\n\n**Kesimpulan:** Tekanan total yang dialami penyelam adalah $3 \\times 10^5\\text{ Pa}$, yaitu tekanan atmosfer ditambah tekanan hidrostatis kolom air setinggi 20 m.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Raksa di dalam pipa kaca sempit membentuk meniskus cembung dan permukaannya turun lebih rendah daripada permukaan raksa di luar pipa. Penyebab utama fenomena kapilaritas tersebut adalah...',
      options: [
        'gaya adhesi antara raksa dan kaca lebih besar daripada gaya kohesi antarpartikel raksa',
        'tekanan atmosfer di dalam pipa kapiler selalu lebih besar daripada di luar pipa',
        'massa jenis raksa lebih kecil daripada massa jenis air',
        'gaya kohesi antarpartikel raksa lebih besar daripada gaya adhesi antara raksa dan kaca'
      ],
      answer: 'D',
      hint: 'Bandingkan gaya tarik antarmolekul sejenis (kohesi) dengan gaya tarik terhadap dinding kaca (adhesi).',
      solution: '**Konsep:** Kapilaritas adalah peristiwa naik atau turunnya permukaan zat cair di dalam pipa sempit. Arah dan bentuk meniskusnya ditentukan oleh perbandingan gaya kohesi (tarik-menarik antarmolekul zat cair sejenis) dan gaya adhesi (tarik-menarik antara zat cair dan dinding pipa).\n\n**Analisis:** Raksa memiliki gaya kohesi antarpartikel yang lebih besar daripada gaya adhesi antara raksa dan dinding kaca. Akibatnya, molekul raksa cenderung saling menarik ke dalam dan tidak "membasahi" dinding kaca, sehingga terbentuk meniskus cembung dengan sudut kontak tumpul. Gradien tekanan pada permukaan cembung mendorong permukaan raksa di dalam pipa sempit turun lebih rendah daripada permukaan raksa di luar pipa (kapilaritas negatif). Pernyataan tentang adhesi lebih besar daripada kohesi justru terjadi pada air yang membasahi kaca dan mengalami kenaikan kapiler.\n\n**Kesimpulan:** Fenomena turunnya raksa dalam pipa sempit disebabkan gaya kohesi antarpartikel raksa lebih besar daripada gaya adhesi antara raksa dan kaca.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Air mengalir tenang melalui pipa berpenampang lingkaran. Di bagian berdiameter $d_1 = 6\\text{ cm}$, kelajuan air adalah $v_1 = 2\\text{ m/s}$. Ketika melewati bagian yang menyempit dengan diameter $d_2 = 3\\text{ cm}$, kelajuan aliran air menjadi...',
      options: ['8 m/s', '4 m/s', '1 m/s', '0,5 m/s'],
      answer: 'A',
      hint: 'Karena $A \\propto d^2$, persamaan kontinuitas memberi $v_2 = v_1 (d_1 / d_2)^2$.',
      solution: '**Diketahui:**\n- Diameter penampang besar $d_1 = 6\\text{ cm}$\n- Kelajuan aliran di penampang besar $v_1 = 2\\text{ m/s}$\n- Diameter penampang sempit $d_2 = 3\\text{ cm}$\n\n**Ditanya:** Kelajuan aliran air di bagian yang menyempit ($v_2$).\n\n**Langkah Penyelesaian:**\n1. Untuk fluida tak termampatkan yang mengalir tenang, berlaku persamaan kontinuitas:\n$$A_1 v_1 = A_2 v_2 \\quad\\Rightarrow\\quad v_2 = v_1 \\frac{A_1}{A_2}$$\n2. Karena penampang berbentuk lingkaran, $A = \\frac{\\pi d^2}{4}$ sehingga $A_1/A_2 = (d_1/d_2)^2$:\n$$v_2 = v_1 \\left(\\frac{d_1}{d_2}\\right)^2 = (2\\text{ m/s})\\left(\\frac{6\\text{ cm}}{3\\text{ cm}}\\right)^2$$\n$$v_2 = (2\\text{ m/s})(2)^2 = (2\\text{ m/s})(4) = 8\\text{ m/s}$$\n\n**Kesimpulan:** Saat pipa menyempit menjadi setengah diameter semula, luas penampang menjadi seperempat dan kelajuan aliran naik empat kali lipat menjadi $8\\text{ m/s}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pesawat terbang memperoleh gaya angkat ke atas akibat desain penampang sayap (airfoil) yang lebih cembung di bagian atas. Menurut prinsip Bernoulli, keadaan aliran udara yang menghasilkan gaya angkat tersebut adalah...',
      options: [
        'laju udara di bawah sayap lebih besar sehingga tekanannya lebih besar daripada di atas sayap',
        'laju udara di atas sayap lebih kecil sehingga tekanannya lebih kecil daripada di bawah sayap',
        'laju udara di atas sayap lebih besar sehingga tekanannya lebih kecil daripada di bawah sayap',
        'laju udara di atas dan bawah sayap sama besar, tetapi massa jenis udara di bawah lebih kecil'
      ],
      answer: 'C',
      hint: 'Pada Hukum Bernoulli, kelajuan aliran fluida yang lebih tinggi menghasilkan tekanan statis yang lebih rendah.',
      solution: '**Konsep:** Prinsip Bernoulli menyatakan bahwa pada aliran fluida ideal yang mendatar, tempat dengan kelajuan aliran lebih besar memiliki tekanan statis lebih kecil, sesuai persamaan $P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{konstan}$.\n\n**Analisis:** Penampang sayap (airfoil) lebih cembung di bagian atas sehingga aliran udara di sisi atas harus menempuh lintasan lebih panjang dan bergerak lebih cepat daripada udara di sisi bawah. Menurut prinsip Bernoulli, kelajuan udara yang lebih besar di atas sayap menghasilkan tekanan statis yang lebih kecil di atas sayap dibandingkan tekanan di bawah sayap. Selisih tekanan $\\Delta P = P_{\\text{bawah}} - P_{\\text{atas}}$ yang bekerja pada luas sayap inilah yang menghasilkan gaya angkat ke atas. Sebaliknya, jika kelajuan di bawah lebih besar atau kelajuan di atas lebih kecil, selisih tekanan justru akan berlawanan arah.\n\n**Kesimpulan:** Gaya angkat timbul karena laju udara di atas sayap lebih besar sehingga tekanannya lebih kecil daripada tekanan di bawah sayap.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Perhatikan sistem dongkrak hidrolik pada gambar. Pengisap kecil berluas penampang $A_1 = 25\\text{ cm}^2$ dan pengisap besar berluas penampang $A_2 = 500\\text{ cm}^2$. Untuk menahan beban seberat $F_2 = 16.000\\text{ N}$ pada pengisap besar secara setimbang, gaya tekan minimal $F_1$ pada pengisap kecil adalah...',
      options: ['320 N', '800 N', '400 N', '1.600 N'],
      answer: 'B',
      hint: 'Gunakan Hukum Pascal $\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}$.',
      solution: '**Diketahui:**\n- Luas pengisap kecil $A_1 = 25\\text{ cm}^2$\n- Luas pengisap besar $A_2 = 500\\text{ cm}^2$\n- Beban pada pengisap besar $F_2 = 16.000\\text{ N}$\n\n**Ditanya:** Gaya tekan minimal pada pengisap kecil ($F_1$) agar sistem setimbang.\n\n**Langkah Penyelesaian:**\n1. Menurut Hukum Pascal, tekanan yang diberikan pada fluida dalam ruang tertutup diteruskan sama besar ke segala arah:\n$$\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\quad\\Rightarrow\\quad F_1 = F_2 \\frac{A_1}{A_2}$$\n2. Satuan luas dapat disederhanakan karena berupa perbandingan, lalu substitusikan angka:\n$$F_1 = (16.000\\text{ N}) \\frac{25\\text{ cm}^2}{500\\text{ cm}^2} = (16.000\\text{ N}) \\frac{1}{20}$$\n$$F_1 = 800\\text{ N}$$\n\n**Kesimpulan:** Dengan perbandingan luas 1 : 20, gaya pada pengisap kecil cukup $800\\text{ N}$ untuk menahan beban $16.000\\text{ N}$ pada pengisap besar.\n\nJawaban: **B**.',
      visual: {
        type: 'hydraulic',
        props: {
          title: 'Dongkrak Hidrolik',
          smallForce: 'F₁ = ?',
          smallArea: 'A₁ = 25 cm²',
          bigForce: 'F₂ = 16.000 N',
          bigArea: 'A₂ = 500 cm²'
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah pipa U mula-mula diisi air bermassa jenis $1.000\\text{ kg/m}^3$. Ke dalam salah satu kaki pipa dituangkan minyak setinggi $15\\text{ cm}$ yang tidak bercampur dengan air sehingga terjadi selisih tinggi permukaan air sebesar $12\\text{ cm}$. Massa jenis minyak tersebut adalah...',
      options: ['1.250 kg/m³', '900 kg/m³', '750 kg/m³', '800 kg/m³'],
      answer: 'D',
      hint: 'Samakan tekanan hidrostatis di bidang batas minyak dan air: $\\rho_{\\text{minyak}} h_{\\text{minyak}} = \\rho_{\\text{air}} h_{\\text{air}}$.',
      solution: '**Diketahui:**\n- Massa jenis air $\\rho_{\\text{air}} = 1.000\\text{ kg/m}^3$\n- Tinggi kolom minyak $h_{\\text{minyak}} = 15\\text{ cm} = 0{,}15\\text{ m}$\n- Selisih tinggi permukaan air $h_{\\text{air}} = 12\\text{ cm} = 0{,}12\\text{ m}$\n\n**Ditanya:** Massa jenis minyak ($\\rho_{\\text{minyak}}$).\n\n**Langkah Penyelesaian:**\n1. Pada pipa U, tekanan di bidang batas minyak dan air pada kedua kaki harus sama. Tekanan hidrostatis kolom minyak setimbang dengan tekanan hidrostatis kolom air setinggi selisih permukaannya:\n$$\\rho_{\\text{minyak}} g h_{\\text{minyak}} = \\rho_{\\text{air}} g h_{\\text{air}}$$\n2. Bagi kedua ruas dengan $g$, lalu substitusikan nilai:\n$$\\rho_{\\text{minyak}} (0{,}15\\text{ m}) = (1.000\\text{ kg/m}^3)(0{,}12\\text{ m})$$\n$$\\rho_{\\text{minyak}} = \\frac{1.000 \\times 0{,}12}{0{,}15}\\text{ kg/m}^3 = \\frac{120}{0{,}15}\\text{ kg/m}^3 = 800\\text{ kg/m}^3$$\n\n**Kesimpulan:** Massa jenis minyak adalah $800\\text{ kg/m}^3$, lebih kecil daripada air sehingga kolom minyak harus lebih tinggi untuk menghasilkan tekanan yang sama.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah balok es bermassa jenis $900\\text{ kg/m}^3$ terapung di permukaan larutan garam bermassa jenis $1.200\\text{ kg/m}^3$. Persentase volume balok es yang muncul di atas permukaan larutan adalah...',
      options: ['25%', '75%', '33%', '20%'],
      answer: 'A',
      hint: 'Hitung terlebih dahulu fraksi volume yang tercelup dari $V_{\\text{celup}} / V = \\rho_b / \\rho_f$, lalu kurangkan dari $100\\%$.',
      solution: '**Diketahui:**\n- Massa jenis es $\\rho_b = 900\\text{ kg/m}^3$\n- Massa jenis larutan garam $\\rho_f = 1.200\\text{ kg/m}^3$\n\n**Ditanya:** Persentase volume balok es yang muncul di atas permukaan larutan.\n\n**Langkah Penyelesaian:**\n1. Untuk benda terapung, gaya apung sama dengan berat benda:\n$$\\rho_f g V_{\\text{celup}} = \\rho_b g V \\quad\\Rightarrow\\quad \\frac{V_{\\text{celup}}}{V} = \\frac{\\rho_b}{\\rho_f}$$\n2. Hitung fraksi volume yang tercelup:\n$$\\frac{V_{\\text{celup}}}{V} = \\frac{900\\text{ kg/m}^3}{1.200\\text{ kg/m}^3} = 0{,}75 = 75\\%$$\n3. Volume yang muncul di atas permukaan adalah sisanya:\n$$\\frac{V_{\\text{muncul}}}{V} = 1 - 0{,}75 = 0{,}25 = 25\\%$$\n\n**Kesimpulan:** Sebanyak 75% volume es tercelup dan 25% volume es muncul di atas permukaan larutan garam.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah logam berbentuk kubus ditimbang di udara memiliki berat $50\\text{ N}$, sedangkan ketika dicelupkan seluruhnya ke dalam air ($\\rho = 1.000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$) berat semunya terbaca $30\\text{ N}$. Massa jenis logam tersebut adalah...',
      options: ['1.500 kg/m³', '3.000 kg/m³', '2.500 kg/m³', '5.000 kg/m³'],
      answer: 'C',
      hint: 'Selisih berat di udara dan di air sama dengan gaya apung $F_A = \\rho_{\\text{air}} g V$, dari situ cari volume benda $V$.',
      solution: '**Diketahui:**\n- Berat logam di udara $w = 50\\text{ N}$\n- Berat semu logam di air $w\' = 30\\text{ N}$\n- Massa jenis air $\\rho_{\\text{air}} = 1.000\\text{ kg/m}^3$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Massa jenis logam ($\\rho$).\n\n**Langkah Penyelesaian:**\n1. Gaya apung sama dengan selisih berat di udara dan berat semu:\n$$F_A = w - w\' = 50\\text{ N} - 30\\text{ N} = 20\\text{ N}$$\n2. Gunakan $F_A = \\rho_{\\text{air}} g V$ untuk mencari volume logam yang tercelup (seluruh volume):\n$$V = \\frac{F_A}{\\rho_{\\text{air}} g} = \\frac{20\\text{ N}}{(1.000\\text{ kg/m}^3)(10\\text{ m/s}^2)} = 2 \\times 10^{-3}\\text{ m}^3$$\n3. Massa logam dari beratnya di udara:\n$$m = \\frac{w}{g} = \\frac{50\\text{ N}}{10\\text{ m/s}^2} = 5\\text{ kg}$$\n4. Hitung massa jenis:\n$$\\rho = \\frac{m}{V} = \\frac{5\\text{ kg}}{2 \\times 10^{-3}\\text{ m}^3} = 2.500\\text{ kg/m}^3$$\n\n**Kesimpulan:** Massa jenis logam tersebut adalah $2.500\\text{ kg/m}^3$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah kawat lurus sepanjang $10\\text{ cm}$ ditempatkan mendatar pada bingkai U yang dicelupkan ke larutan sabun sehingga terbentuk selaput sabun berpermukaan ganda. Jika gaya minimum sebesar $0{,}012\\text{ N}$ diperlukan untuk menahan kawat agar tidak tertarik selaput, besar tegangan permukaan larutan sabun tersebut adalah...',
      options: ['0,12 N/m', '0,06 N/m', '0,03 N/m', '0,24 N/m'],
      answer: 'B',
      hint: 'Selaput sabun memiliki dua permukaan (depan dan belakang), sehingga panjang efektif batas permukaannya $2L$.',
      solution: '**Diketahui:**\n- Panjang kawat $L = 10\\text{ cm} = 0{,}1\\text{ m}$\n- Gaya minimum untuk menahan kawat $F = 0{,}012\\text{ N}$\n- Selaput sabun memiliki dua permukaan (permukaan ganda)\n\n**Ditanya:** Tegangan permukaan larutan sabun ($\\gamma$).\n\n**Langkah Penyelesaian:**\n1. Tegangan permukaan didefinisikan sebagai gaya per satuan panjang garis kontak. Karena selaput sabun berpermukaan ganda, panjang efektif garis kontak adalah $2L$:\n$$\\gamma = \\frac{F}{2L}$$\n2. Substitusikan nilai panjang dalam meter dan gaya dalam newton:\n$$\\gamma = \\frac{0{,}012\\text{ N}}{2 \\times 0{,}1\\text{ m}} = \\frac{0{,}012\\text{ N}}{0{,}2\\text{ m}} = 0{,}06\\text{ N/m}$$\n\n**Kesimpulan:** Tegangan permukaan larutan sabun adalah $0{,}06\\text{ N/m}$. Jika faktor dua permukaan diabaikan, hasilnya keliru dua kali lipat.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Air naik setinggi $4\\text{ cm}$ di dalam pipa kapiler kaca berjari-jari $r$. Jika digunakan pipa kapiler kaca kedua berisi air yang sama namun berjari-jari $\\tfrac{1}{2}r$, ketinggian kenaikan air di pipa kedua adalah...',
      options: ['8 cm', '2 cm', '16 cm', '1 cm'],
      answer: 'A',
      hint: 'Pada rumus kapilaritas $h = \\dfrac{2\\gamma\\cos\\theta}{\\rho g r}$, tinggi kenaikan berbanding terbalik dengan jari-jari pipa.',
      solution: '**Diketahui:**\n- Kenaikan air di pipa pertama $h_1 = 4\\text{ cm}$\n- Jari-jari pipa pertama $r_1 = r$\n- Jari-jari pipa kedua $r_2 = \\frac{1}{2}r$\n- Jenis zat cair dan sudut kontaknya sama\n\n**Ditanya:** Ketinggian kenaikan air di pipa kapiler kedua ($h_2$).\n\n**Langkah Penyelesaian:**\n1. Ketinggian kapilaritas dirumuskan:\n$$h = \\frac{2\\gamma \\cos\\theta}{\\rho g r}$$\n2. Untuk zat cair dan pipa yang sama, besaran $\\gamma$, $\\theta$, $\\rho$, dan $g$ tetap sehingga $h$ berbanding terbalik dengan $r$:\n$$\\frac{h_2}{h_1} = \\frac{r_1}{r_2} = \\frac{r}{\\frac{1}{2}r} = 2$$\n3. Hitung ketinggian pipa kedua:\n$$h_2 = 2 h_1 = 2 \\times 4\\text{ cm} = 8\\text{ cm}$$\n\n**Kesimpulan:** Karena jari-jari pipa kedua setengah dari pipa pertama, kenaikan air menjadi dua kali lipat, yaitu $8\\text{ cm}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Air ($\\rho = 1.000\\text{ kg/m}^3$) mengalir dalam pipa mendatar dari bagian berpenampang $A_1 = 40\\text{ cm}^2$ menuju bagian menyempit $A_2 = 10\\text{ cm}^2$. Jika kelajuan air di penampang besar $v_1 = 2\\text{ m/s}$ dan tekanannya $P_1 = 120\\text{ kPa}$, tekanan air di penampang kecil adalah...',
      options: ['150 kPa', '108 kPa', '60 kPa', '90 kPa'],
      answer: 'D',
      hint: 'Hitung $v_2$ dengan $A_1 v_1 = A_2 v_2$, lalu gunakan $P_1 + \\tfrac{1}{2}\\rho v_1^2 = P_2 + \\tfrac{1}{2}\\rho v_2^2$.',
      solution: '**Diketahui:**\n- Massa jenis air $\\rho = 1.000\\text{ kg/m}^3$\n- Luas penampang besar $A_1 = 40\\text{ cm}^2$\n- Luas penampang kecil $A_2 = 10\\text{ cm}^2$\n- Kelajuan di penampang besar $v_1 = 2\\text{ m/s}$\n- Tekanan di penampang besar $P_1 = 120\\text{ kPa} = 120.000\\text{ Pa}$\n- Pipa mendatar sehingga $h_1 = h_2$\n\n**Ditanya:** Tekanan air di penampang kecil ($P_2$).\n\n**Langkah Penyelesaian:**\n1. Cari kelajuan di penampang kecil dengan persamaan kontinuitas:\n$$A_1 v_1 = A_2 v_2 \\quad\\Rightarrow\\quad v_2 = \\frac{A_1}{A_2} v_1 = \\frac{40\\text{ cm}^2}{10\\text{ cm}^2} (2\\text{ m/s}) = 8\\text{ m/s}$$\n2. Gunakan persamaan Bernoulli untuk pipa mendatar:\n$$P_1 + \\frac{1}{2}\\rho v_1^2 = P_2 + \\frac{1}{2}\\rho v_2^2$$\n$$P_2 = P_1 + \\frac{1}{2}\\rho \\left(v_1^2 - v_2^2\\right)$$\n3. Substitusikan angka:\n$$P_2 = 120.000\\text{ Pa} + \\frac{1}{2}(1.000\\text{ kg/m}^3)\\left((2\\text{ m/s})^2 - (8\\text{ m/s})^2\\right)$$\n$$P_2 = 120.000\\text{ Pa} + 500\\left(4 - 64\\right)\\text{ Pa} = 120.000\\text{ Pa} - 30.000\\text{ Pa} = 90.000\\text{ Pa}$$\n\n**Kesimpulan:** Tekanan di bagian menyempit turun menjadi $90.000\\text{ Pa}$ atau $90\\text{ kPa}$ karena kelajuan air di sana lebih besar.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah tangki terbuka berisi air setinggi $5\\text{ m}$ dari tanah. Pada dinding tangki terdapat lubang kebocoran kecil pada ketinggian $3{,}2\\text{ m}$ di atas tanah ($g = 10\\text{ m/s}^2$). Jarak mendatar jatuhnya pancaran air pertama kali di tanah diukur dari dinding tangki adalah...',
      options: ['2,4 m', '3,6 m', '4,8 m', '6,0 m'],
      answer: 'C',
      hint: 'Kedalaman lubang dari permukaan air $h_1 = 5 - 3{,}2 = 1{,}8\\text{ m}$; gunakan $x = 2\\sqrt{h_1 h_2}$.',
      solution: '**Diketahui:**\n- Tinggi permukaan air dari tanah $H = 5\\text{ m}$\n- Tinggi lubang dari tanah $h_2 = 3{,}2\\text{ m}$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Jarak mendatar jatuhnya pancaran air di tanah ($x$).\n\n**Langkah Penyelesaian:**\n1. Kedalaman lubang di bawah permukaan air:\n$$h_1 = H - h_2 = 5\\text{ m} - 3{,}2\\text{ m} = 1{,}8\\text{ m}$$\n2. Kelajuan semburan air menurut Torricelli:\n$$v = \\sqrt{2 g h_1} = \\sqrt{2(10\\text{ m/s}^2)(1{,}8\\text{ m})} = \\sqrt{36}\\text{ m/s} = 6\\text{ m/s}$$\n3. Waktu air jatuh dari ketinggian $h_2$ (gerak parabola, kecepatan awal vertikal nol):\n$$t = \\sqrt{\\frac{2h_2}{g}} = \\sqrt{\\frac{2(3{,}2\\text{ m})}{10\\text{ m/s}^2}} = \\sqrt{0{,}64}\\text{ s} = 0{,}8\\text{ s}$$\n4. Jarak mendatar:\n$$x = v t = (6\\text{ m/s})(0{,}8\\text{ s}) = 4{,}8\\text{ m}$$\nHasil ini juga sesuai rumus $x = 2\\sqrt{h_1 h_2} = 2\\sqrt{(1{,}8)(3{,}2)}\\text{ m} = 2(2{,}4)\\text{ m} = 4{,}8\\text{ m}$.\n\n**Kesimpulan:** Pancaran air pertama kali mengenai tanah pada jarak mendatar $4{,}8\\text{ m}$ dari dinding tangki.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah pesawat ringan memiliki luas total kedua sayap sebesar $20\\text{ m}^2$. Saat terbang mendatar, kelajuan aliran udara di atas sayap adalah $80\\text{ m/s}$ dan di bawah sayap adalah $60\\text{ m/s}$. Jika massa jenis udara $1{,}2\\text{ kg/m}^3$, besar gaya angkat yang bekerja pada sayap pesawat adalah...',
      options: ['16,8 kN', '33,6 kN', '28,0 kN', '67,2 kN'],
      answer: 'B',
      hint: 'Gunakan $F_{\\text{angkat}} = \\tfrac{1}{2}\\rho_{\\text{udara}}(v_{\\text{atas}}^2 - v_{\\text{bawah}}^2)A$.',
      solution: '**Diketahui:**\n- Luas total kedua sayap $A = 20\\text{ m}^2$\n- Kelajuan udara di atas sayap $v_{\\text{atas}} = 80\\text{ m/s}$\n- Kelajuan udara di bawah sayap $v_{\\text{bawah}} = 60\\text{ m/s}$\n- Massa jenis udara $\\rho = 1{,}2\\text{ kg/m}^3$\n\n**Ditanya:** Gaya angkat pada sayap pesawat ($F_{\\text{angkat}}$).\n\n**Langkah Penyelesaian:**\n1. Selisih tekanan dari prinsip Bernoulli:\n$$\\Delta P = \\frac{1}{2}\\rho\\left(v_{\\text{atas}}^2 - v_{\\text{bawah}}^2\\right)$$\n2. Gaya angkat sama dengan selisih tekanan dikali luas sayap:\n$$F_{\\text{angkat}} = \\Delta P \\cdot A = \\frac{1}{2}\\rho\\left(v_{\\text{atas}}^2 - v_{\\text{bawah}}^2\\right)A$$\n3. Substitusikan angka dengan satuan:\n$$F_{\\text{angkat}} = \\frac{1}{2}(1{,}2\\text{ kg/m}^3)\\left((80\\text{ m/s})^2 - (60\\text{ m/s})^2\\right)(20\\text{ m}^2)$$\n$$F_{\\text{angkat}} = (0{,}6)(6.400 - 3.600)(20)\\text{ N} = (0{,}6)(2.800)(20)\\text{ N} = 33.600\\text{ N}$$\n\n**Kesimpulan:** Gaya angkat yang bekerja pada sayap adalah $33.600\\text{ N}$ atau $33{,}6\\text{ kN}$ ke atas.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Air mengalir melalui venturimeter tanpa manometer dengan luas penampang besar $A_1 = 10\\text{ cm}^2$ dan penampang sempit $A_2 = 5\\text{ cm}^2$. Jika selisih ketinggian kolom air pada kedua tabung vertikal di atasnya adalah $60\\text{ cm}$ ($g = 10\\text{ m/s}^2$), kelajuan air pada penampang besar adalah...',
      options: ['2 m/s', '4 m/s', '1 m/s', '3 m/s'],
      answer: 'A',
      hint: 'Substitusikan $v_2 = 2 v_1$ ke persamaan $\\rho g h = \\tfrac{1}{2}\\rho(v_2^2 - v_1^2)$.',
      solution: '**Diketahui:**\n- Luas penampang besar $A_1 = 10\\text{ cm}^2$\n- Luas penampang sempit $A_2 = 5\\text{ cm}^2$\n- Selisih tinggi kolom air $h = 60\\text{ cm} = 0{,}6\\text{ m}$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Kelajuan air pada penampang besar ($v_1$).\n\n**Langkah Penyelesaian:**\n1. Dari persamaan kontinuitas:\n$$A_1 v_1 = A_2 v_2 \\quad\\Rightarrow\\quad v_2 = \\frac{A_1}{A_2}v_1 = \\frac{10\\text{ cm}^2}{5\\text{ cm}^2}v_1 = 2v_1$$\n2. Selisih tekanan antara kedua penampang setara dengan tekanan hidrostatis kolom air setinggi $h$. Dengan Bernoulli pada venturimeter mendatar:\n$$\\rho g h = \\frac{1}{2}\\rho\\left(v_2^2 - v_1^2\\right) \\quad\\Rightarrow\\quad g h = \\frac{1}{2}\\left(v_2^2 - v_1^2\\right)$$\n3. Substitusikan $v_2 = 2v_1$ dan angka yang diketahui:\n$$(10\\text{ m/s}^2)(0{,}6\\text{ m}) = \\frac{1}{2}\\left((2v_1)^2 - v_1^2\\right)$$\n$$6\\text{ m}^2/\\text{s}^2 = \\frac{1}{2}\\left(4v_1^2 - v_1^2\\right) = \\frac{3}{2}v_1^2$$\n$$v_1^2 = \\frac{2 \\times 6}{3}\\text{ m}^2/\\text{s}^2 = 4\\text{ m}^2/\\text{s}^2 \\quad\\Rightarrow\\quad v_1 = 2\\text{ m/s}$$\n\n**Kesimpulan:** Kelajuan air pada penampang besar adalah $2\\text{ m/s}$, sedangkan pada penampang sempit $4\\text{ m/s}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah balok kayu bervolume $0{,}008\\text{ m}^3$ dan bermassa jenis $600\\text{ kg/m}^3$ terapung di air ($\\rho_{\\text{air}} = 1.000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$). Massa beban maksimum yang dapat diletakkan di atas balok agar permukaan atas balok tepat sejajar dengan permukaan air adalah...',
      options: ['4,8 kg', '8,0 kg', '3,2 kg', '2,4 kg'],
      answer: 'C',
      hint: 'Saat permukaan atas balok sejajar air, seluruh volume balok tercelup sehingga gaya apung mencapai nilai maksimum $\\rho_{\\text{air}} g V$.',
      solution: '**Diketahui:**\n- Volume balok kayu $V = 0{,}008\\text{ m}^3$\n- Massa jenis kayu $\\rho_{\\text{kayu}} = 600\\text{ kg/m}^3$\n- Massa jenis air $\\rho_{\\text{air}} = 1.000\\text{ kg/m}^3$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Massa beban maksimum agar permukaan atas balok tepat sejajar permukaan air.\n\n**Langkah Penyelesaian:**\n1. Saat permukaan atas balok tepat sejajar air, seluruh volume balok tercelup sehingga gaya apung maksimum:\n$$F_{A,\\text{maks}} = \\rho_{\\text{air}} g V = (1.000\\text{ kg/m}^3)(10\\text{ m/s}^2)(0{,}008\\text{ m}^3) = 80\\text{ N}$$\n2. Berat balok kayu:\n$$w_{\\text{kayu}} = \\rho_{\\text{kayu}} V g = (600\\text{ kg/m}^3)(0{,}008\\text{ m}^3)(10\\text{ m/s}^2) = 48\\text{ N}$$\n3. Dalam keadaan setimbang, gaya apung maksimum menopang berat kayu dan berat beban:\n$$w_{\\text{beban}} = F_{A,\\text{maks}} - w_{\\text{kayu}} = 80\\text{ N} - 48\\text{ N} = 32\\text{ N}$$\n$$m_{\\text{beban}} = \\frac{w_{\\text{beban}}}{g} = \\frac{32\\text{ N}}{10\\text{ m/s}^2} = 3{,}2\\text{ kg}$$\n\n**Kesimpulan:** Massa beban maksimum yang dapat diletakkan di atas balok adalah $3{,}2\\text{ kg}$.\n\nJawaban: **C**.'
    })
  ]
});
