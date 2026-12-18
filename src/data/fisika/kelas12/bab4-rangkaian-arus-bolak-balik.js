import { bab, soal } from '../author.js';

export default bab({
  grade: 12,
  number: 4,
  slug: 'rangkaian-arus-bolak-balik',
  title: 'Rangkaian Arus Bolak-Balik (AC)',
  element: 'Pemahaman Fisika: kelistrikan dan kemagnetan (rangkaian arus bolak-balik)',
  summary: {
    overview: 'Listrik jaringan rumah tangga PLN maupun transmisi tenaga antarkota menggunakan arus bolak-balik (AC) karena mudah dinaik-turunkan tegangannya. Bab ini membahas nilai efektif dan nilai maksimum tegangan serta arus sinusoidal, perilaku resistor, induktor, dan kapasitor murni dalam rangkaian AC, reaktansi induktif dan kapasitif, impedansi dan diagram fasor rangkaian seri RLC, frekuensi resonansi, serta daya rata-rata dan faktor daya.',
    coreConcepts: [
      'Tegangan dan Arus Efektif vs Maksimum: Tegangan dan arus AC berubah secara sinusoidal terhadap waktu: $V(t) = V_{\\text{maks}}\\sin(\\omega t)$ dengan $\\omega = 2\\pi f$. Alat ukur multimeter AC maupun label tegangan rumah ($220\\ \\text{V}$) menyatakan nilai efektif (RMS), sedangkan osiloskop menampilkan nilai puncak ($V_{\\text{maks}}$) dan puncak-ke-puncak ($V_{\\text{pp}} = 2V_{\\text{maks}}$). Hubungannya adalah $V_{\\text{ef}} = \\dfrac{V_{\\text{maks}}}{\\sqrt{2}}$ dan $I_{\\text{ef}} = \\dfrac{I_{\\text{maks}}}{\\sqrt{2}}$.',
      'Komponen Murni dan Reaktansi AC: Pada resistor murni ($R$), tegangan dan arus sefase ($\\varphi = 0^\\circ$). Pada induktor murni ($L$), tegangan $V_L$ mendahului arus $I$ sebesar $90^\\circ$ dengan hambatan semu berupa reaktansi induktif $X_L = \\omega L = 2\\pi f L$. Pada kapasitor murni ($C$), arus $I$ mendahului tegangan $V_C$ sebesar $90^\\circ$ dengan reaktansi kapasitif $X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi f C}$.',
      'Impedansi, Diagram Fasor, dan Sudut Fase RLC Seri: Karena tegangan $V_R$, $V_L$, dan $V_C$ tidak sefase ($V_L$ dan $V_C$ berlawanan arah $180^\\circ$, keduanya tegak lurus terhadap $V_R$), penjumlahan dilakukan secara vektor (fasor). Impedansi total rangkaian seri RLC adalah $Z = \\sqrt{R^2 + (X_L - X_C)^2}$, tegangan total $V = \\sqrt{V_R^2 + (V_L - V_C)^2}$, arus $I = \\dfrac{V}{Z}$, dan sudut fase $\\tan\\varphi = \\dfrac{X_L - X_C}{R}$. Jika $X_L > X_C$ rangkaian bersifat induktif; jika $X_C > X_L$ bersifat kapasitif.',
      'Frekuensi Resonansi Rangkaian RLC: Resonansi terjadi saat $X_L = X_C$ ($\\omega_r L = \\dfrac{1}{\\omega_r C}$), sehingga impedansi mencapai nilai minimum ($Z = R$), arus mencapai nilai maksimum, dan tegangan serta arus kembali sefase ($\\varphi = 0^\\circ$). Frekuensi resonansinya memenuhi $f_r = \\dfrac{1}{2\\pi\\sqrt{LC}}$. Prinsip resonansi ini digunakan untuk memilih saluran frekuensi pada rangkaian penala (tuner) radio dan televisi.',
      'Daya Rata-Rata dan Faktor Daya: Induktor dan kapasitor ideal hanya menyimpan lalu mengembalikan energi ke sumber tanpa mendisipasi energi rata-rata, sehingga daya aktif rata-rata hanya diserap oleh komponen resistif: $P = V_{\\text{ef}} I_{\\text{ef}} \\cos\\varphi = I_{\\text{ef}}^2 R$. Besaran $\\cos\\varphi = \\dfrac{R}{Z} = \\dfrac{V_R}{V}$ disebut faktor daya (bernilai $0 \\le \\cos\\varphi \\le 1$). Pada instalasi industri, kapasitor ditambahkan untuk memperkecil selisih fase agar faktor daya mendekati 1.'
    ],
    keyFormulas: [
      { label: 'Nilai efektif & maksimum', formula: 'V_{\\text{ef}} = \\dfrac{V_{\\text{maks}}}{\\sqrt{2}} \\qquad I_{\\text{ef}} = \\dfrac{I_{\\text{maks}}}{\\sqrt{2}}' },
      { label: 'Reaktansi induktif & kapasitif', formula: 'X_L = \\omega L = 2\\pi f L \\qquad X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi f C}' },
      { label: 'Impedansi & tegangan fasor RLC', formula: 'Z = \\sqrt{R^2 + (X_L - X_C)^2} \\qquad V = \\sqrt{V_R^2 + (V_L - V_C)^2}' },
      { label: 'Sudut fase & frekuensi resonansi', formula: '\\tan\\varphi = \\dfrac{X_L - X_C}{R} \\qquad f_r = \\dfrac{1}{2\\pi\\sqrt{LC}}' },
      { label: 'Daya aktif & faktor daya', formula: 'P = V_{\\text{ef}} I_{\\text{ef}} \\cos\\varphi = I_{\\text{ef}}^2 R \\qquad \\cos\\varphi = \\dfrac{R}{Z}' }
    ],
    workedExamples: [
      {
        title: 'Membaca persamaan AC dan menghitung reaktansi',
        problem: 'Sumber tegangan AC memiliki persamaan $V(t) = 200\\sqrt{2}\\sin(100\\pi t)\\ \\text{V}$ dan dihubungkan ke induktor murni $L = \\dfrac{0{,}4}{\\pi}\\ \\text{H}$. Tentukan tegangan efektif, frekuensi sumber, dan arus efektif yang mengalir.',
        solution: 'Dari persamaan $V(t) = V_{\\text{maks}}\\sin(\\omega t)$:\n$V_{\\text{maks}} = 200\\sqrt{2}\\ \\text{V} \\implies V_{\\text{ef}} = \\dfrac{200\\sqrt{2}}{\\sqrt{2}} = 200\\ \\text{V}$.\n$\\omega = 100\\pi\\ \\text{rad/s} \\implies f = \\dfrac{\\omega}{2\\pi} = \\dfrac{100\\pi}{2\\pi} = 50\\ \\text{Hz}$.\nReaktansi induktif: $X_L = \\omega L = 100\\pi \\times \\dfrac{0{,}4}{\\pi} = 40\\ \\Omega$.\nArus efektif: $I_{\\text{ef}} = \\dfrac{V_{\\text{ef}}}{X_L} = \\dfrac{200}{40} = \\mathbf{5\\ A}$.'
      },
      {
        title: 'Impedansi, faktor daya, dan daya aktif rangkaian RLC seri',
        problem: 'Resistor $R = 30\\ \\Omega$, induktor $X_L = 80\\ \\Omega$, dan kapasitor $X_C = 40\\ \\Omega$ disusun seri pada sumber AC $100\\ \\text{V}$ (efektif). Tentukan impedansi, arus efektif, faktor daya, dan daya rata-rata rangkaian.',
        solution: 'Impedansi: $Z = \\sqrt{30^2 + (80 - 40)^2} = \\sqrt{30^2 + 40^2} = 50\\ \\Omega$.\nArus efektif: $I_{\\text{ef}} = \\dfrac{V_{\\text{ef}}}{Z} = \\dfrac{100}{50} = 2\\ \\text{A}$.\nFaktor daya: $\\cos\\varphi = \\dfrac{R}{Z} = \\dfrac{30}{50} = 0{,}6$ (sifat induktif karena $X_L > X_C$).\nDaya rata-rata: $P = I_{\\text{ef}}^2 R = 2^2 \\times 30 = \\mathbf{120\\ W}$.'
      },
      {
        title: 'Frekuensi resonansi',
        problem: 'Suatu rangkaian seri RLC tersusun atas resistor $50\\ \\Omega$, induktor $40\\ \\text{mH}$, dan kapasitor $1\\ \\mu\\text{F}$. Berapakah frekuensi resonansi rangkaian tersebut?',
        solution: 'Konversi satuan ke SI: $L = 40 \\times 10^{-3}\\ \\text{H}$ dan $C = 1 \\times 10^{-6}\\ \\text{F}$.\n$$f_r = \\dfrac{1}{2\\pi\\sqrt{LC}} = \\dfrac{1}{2\\pi\\sqrt{(40 \\times 10^{-3})(1 \\times 10^{-6})}} = \\dfrac{1}{2\\pi\\sqrt{4 \\times 10^{-8}}}$$\n$$f_r = \\dfrac{1}{2\\pi (2 \\times 10^{-4})} = \\mathbf{\\dfrac{2.500}{\\pi}\\ \\text{Hz} \\approx 796\\ \\text{Hz}}.$$'
      }
    ],
    misconceptions: [
      'Menjumlahkan langsung $V_R + V_L + V_C$ untuk mendapatkan tegangan sumber RLC seri. Karena berbeda fase $90^\\circ$ dan $180^\\circ$, penjumlahan harus menggunakan diagram fasor $V = \\sqrt{V_R^2 + (V_L - V_C)^2}$, sehingga tegangan komponen seperti $V_L$ atau $V_C$ bisa saja lebih besar daripada tegangan sumber.',
      'Mengira daya rata-rata rangkaian AC dihitung dengan $P = V_{\\text{ef}} I_{\\text{ef}}$ saja. Hasil kali $V_{\\text{ef}} I_{\\text{ef}}$ adalah daya semu (VA); daya aktif yang benar-benar menjadi energi/panas wajib dikalikan faktor daya $\\cos\\varphi = R/Z$.',
      'Menganggap menaikkan frekuensi selalu memperbesar impedansi rangkaian RLC. Jika rangkaian mula-mula bersifat kapasitif ($X_C > X_L$), menaikkan frekuensi memperbesar $X_L$ dan memperkecil $X_C$ sehingga selisih $|X_L - X_C|$ mengecil dan impedansi justru turun hingga titik resonansi.'
    ],
    tutorTip: 'Buat segitiga siku-siku impedansi di kertas coretan: sisi mendatar ke kanan adalah $R$, sisi vertikal ke atas adalah $X_L - X_C$, dan sisi miringnya adalah $Z$. Dari satu segitiga itu kamu langsung memperoleh $Z = \\sqrt{R^2 + (X_L - X_C)^2}$, $\\cos\\varphi = R/Z$, dan $\\tan\\varphi = (X_L - X_C)/R$.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Tegangan listrik AC rumah tangga dari PLN terukur sebesar $220\\ \\text{V}$ (tegangan efektif). Besar tegangan maksimum (tegangan puncak) dari sumber tersebut adalah...',
      options: ['$110\\sqrt{2}\\ \\text{V}$', '$220\\sqrt{2}\\ \\text{V}$', '$440\\ \\text{V}$', '$110\\ \\text{V}$'],
      answer: 'B',
      hint: 'Hubungan tegangan efektif dan maksimum adalah $V_{\\text{ef}} = V_{\\text{maks}} / \\sqrt{2}$.',
      solution: '**Diketahui:**\n- Tegangan efektif sumber AC: $V_{\\text{ef}} = 220\\ \\text{V}$.\n\n**Ditanya:** Tegangan maksimum (puncak) $V_{\\text{maks}}$.\n\n**Langkah Penyelesaian:**\n1. Hubungan tegangan efektif dan tegangan maksimum pada arus bolak-balik sinusoidal adalah:\n$$V_{\\text{ef}} = \\frac{V_{\\text{maks}}}{\\sqrt{2}} \\quad \\Longrightarrow \\quad V_{\\text{maks}} = V_{\\text{ef}}\\sqrt{2}$$\n2. Substitusi nilai tegangan efektif:\n$$V_{\\text{maks}} = 220\\ \\text{V} \\times \\sqrt{2} = 220\\sqrt{2}\\ \\text{V}$$\n\n**Kesimpulan:** Tegangan maksimum sumber listrik AC rumah tangga tersebut adalah $220\\sqrt{2}\\ \\text{V}$. Nilai $110\\sqrt{2}\\ \\text{V}$ terlalu kecil, sedangkan $440\\ \\text{V}$ dan $110\\ \\text{V}$ tidak sesuai karena faktor $\\sqrt{2}$ tidak diterapkan dengan benar.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pada rangkaian arus bolak-balik yang hanya berisi komponen induktor murni, hubungan fase antara tegangan induktor ($V_L$) dan arus listrik ($I$) adalah...',
      options: [
        'tegangan $V_L$ sefase dengan arus $I$',
        'arus $I$ mendahului tegangan $V_L$ sebesar $90^\\circ$',
        'tegangan $V_L$ mendahului arus $I$ sebesar $90^\\circ$',
        'tegangan $V_L$ berlawanan fase $180^\\circ$ terhadap arus $I$'
      ],
      answer: 'C',
      hint: 'Ingat sifat induktor yang menahan perubahan arus sehingga arus tertinggal terhadap tegangan.',
      solution: '**Konsep:** Pada induktor murni, tegangan mendahului arus sebesar $90^\\circ$ (atau arus tertinggal $90^\\circ$ dari tegangan).\n\n**Analisis:** Induktor menentang perubahan arus yang melaluinya. Ketika arus berubah, induktor membangkitkan GGL induksi yang melawan perubahan tersebut sehingga arus tidak dapat langsung mengalir bersamaan dengan tegangan. Pada rangkaian AC, arus mencapai nilai maksimumnya setelah tegangan mencapai nilai maksimumnya, yaitu tertinggal sebesar seperempat periode atau $90^\\circ$. Dengan demikian tegangan $V_L$ mendahului arus $I$ sebesar $90^\\circ$. Sifat ini berbeda dengan resistor yang sefase dan kapasitor yang arusnya mendahului tegangan sebesar $90^\\circ$.\n\n**Kesimpulan:** Pada induktor murni, tegangan $V_L$ mendahului arus $I$ sebesar $90^\\circ$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebuah induktor dengan induktansi $L = 0{,}2\\ \\text{H}$ dihubungkan ke sumber AC berfrekuensi sudut $\\omega = 150\\ \\text{rad/s}$. Reaktansi induktif induktor tersebut adalah...',
      options: ['$30\\ \\Omega$', '$750\\ \\Omega$', '$3\\ \\Omega$', '$15\\ \\Omega$'],
      answer: 'A',
      hint: 'Gunakan $X_L = \\omega L$.',
      solution: '**Diketahui:**\n- Induktansi induktor: $L = 0{,}2\\ \\text{H}$\n- Frekuensi sudut sumber AC: $\\omega = 150\\ \\text{rad/s}$\n\n**Ditanya:** Reaktansi induktif $X_L$.\n\n**Langkah Penyelesaian:**\n1. Reaktansi induktif dihitung dengan rumus:\n$$X_L = \\omega L$$\n2. Substitusi nilai besaran beserta satuannya:\n$$X_L = 150\\ \\text{rad/s} \\times 0{,}2\\ \\text{H} = 30\\ \\Omega$$\n\n**Kesimpulan:** Reaktansi induktif induktor tersebut adalah $30\\ \\Omega$. Pilihan lain keliru karena diperoleh dari operasi yang tidak sesuai, misalnya membagi atau mengalikan dengan angka yang salah.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebuah kapasitor berkapasitansi $C = 50\\ \\mu\\text{F}$ dihubungkan dengan sumber tegangan AC berfrekuensi sudut $\\omega = 200\\ \\text{rad/s}$. Besar reaktansi kapasitifnya adalah...',
      options: ['$10\\ \\Omega$', '$50\\ \\Omega$', '$250\\ \\Omega$', '$100\\ \\Omega$'],
      answer: 'D',
      hint: 'Gunakan $X_C = \\dfrac{1}{\\omega C}$ dengan $50\\ \\mu\\text{F} = 50 \\times 10^{-6}\\ \\text{F}$.',
      solution: '**Diketahui:**\n- Kapasitansi: $C = 50\\ \\mu\\text{F} = 50 \\times 10^{-6}\\ \\text{F} = 5 \\times 10^{-5}\\ \\text{F}$\n- Frekuensi sudut: $\\omega = 200\\ \\text{rad/s}$\n\n**Ditanya:** Reaktansi kapasitif $X_C$.\n\n**Langkah Penyelesaian:**\n1. Reaktansi kapasitif dirumuskan sebagai:\n$$X_C = \\frac{1}{\\omega C}$$\n2. Substitusi nilai dengan satuan SI:\n$$X_C = \\frac{1}{200\\ \\text{rad/s} \\times 50 \\times 10^{-6}\\ \\text{F}} = \\frac{1}{10^{-2}} = 100\\ \\Omega$$\n\n**Kesimpulan:** Reaktansi kapasitif kapasitor tersebut adalah $100\\ \\Omega$. Nilai $250\\ \\Omega$ keliru karena tidak mengubah mikrofara ke farad, sedangkan $10\\ \\Omega$ dan $50\\ \\Omega$ tidak sesuai hasil perhitungan.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Ketika sebuah rangkaian seri RLC berada dalam kondisi resonansi, pernyataan yang tepat adalah...',
      options: [
        'impedansi bernilai maksimum dan arus menjadi nol',
        '$X_L = X_C$ sehingga impedansi mencapai nilai minimum ($Z = R$)',
        'faktor daya bernilai $\\cos\\varphi = 0$',
        'tegangan sumber selalu lebih kecil daripada tegangan resistor $V_R$'
      ],
      answer: 'B',
      hint: 'Saat resonansi, efek induktor dan kapasitor saling meniadakan ($X_L - X_C = 0$).',
      solution: '**Konsep:** Resonansi pada rangkaian seri RLC terjadi ketika reaktansi induktif sama dengan reaktansi kapasitif, yaitu $X_L = X_C$.\n\n**Analisis:** Impedansi rangkaian seri RLC memenuhi:\n$$Z = \\sqrt{R^2 + (X_L - X_C)^2}$$\nSaat resonansi, $X_L = X_C$ sehingga suku reaktansi saling meniadakan dan $Z = \\sqrt{R^2} = R$. Impedansi berada pada nilai minimumnya, arus efektif $I = V/Z$ mencapai nilai maksimum, dan tegangan sefase dengan arus sehingga faktor daya $\\cos\\varphi = R/Z = 1$. Jadi impedansi tidak maksimum, arus tidak nol, dan faktor daya tidak nol.\n\n**Kesimpulan:** Saat resonansi, $X_L = X_C$ sehingga impedansi mencapai nilai minimum sebesar $R$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah sumber tegangan bolak-balik dinyatakan dengan persamaan $V(t) = 120\\sqrt{2}\\sin(100\\pi t)\\ \\text{V}$, dengan $t$ dalam sekon. Tegangan efektif dan frekuensi sumber AC tersebut berturut-turut adalah...',
      options: [
        '$120\\ \\text{V}$ dan $100\\ \\text{Hz}$',
        '$120\\sqrt{2}\\ \\text{V}$ dan $50\\ \\text{Hz}$',
        '$120\\ \\text{V}$ dan $50\\ \\text{Hz}$',
        '$60\\sqrt{2}\\ \\text{V}$ dan $50\\ \\text{Hz}$'
      ],
      answer: 'C',
      hint: 'Bandingkan dengan bentuk umum $V(t) = V_{\\text{maks}}\\sin(2\\pi f t)$.',
      solution: '**Diketahui:**\n- Persamaan tegangan: $V(t) = 120\\sqrt{2}\\sin(100\\pi t)\\ \\text{V}$\n- Bentuk umum: $V(t) = V_{\\text{maks}}\\sin(2\\pi f t)$\n\n**Ditanya:** Tegangan efektif $V_{\\text{ef}}$ dan frekuensi $f$.\n\n**Langkah Penyelesaian:**\n1. Dengan membandingkan persamaan, diperoleh $V_{\\text{maks}} = 120\\sqrt{2}\\ \\text{V}$. Tegangan efektif:\n$$V_{\\text{ef}} = \\frac{V_{\\text{maks}}}{\\sqrt{2}} = \\frac{120\\sqrt{2}\\ \\text{V}}{\\sqrt{2}} = 120\\ \\text{V}$$\n2. Dari koefisien waktu: $2\\pi f = 100\\pi$, sehingga:\n$$f = \\frac{100\\pi}{2\\pi} = 50\\ \\text{Hz}$$\n\n**Kesimpulan:** Tegangan efektif dan frekuensi sumber tersebut berturut-turut adalah $120\\ \\text{V}$ dan $50\\ \\text{Hz}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Resistor $R = 60\\ \\Omega$, induktor dengan reaktansi $X_L = 120\\ \\Omega$, dan kapasitor dengan reaktansi $X_C = 40\\ \\Omega$ dirangkai seri dan dihubungkan dengan sumber AC $200\\ \\text{V}$ (efektif). Kuat arus efektif yang mengalir dalam rangkaian adalah...',
      options: ['$2\\ \\text{A}$', '$1\\ \\text{A}$', '$3{,}33\\ \\text{A}$', '$4\\ \\text{A}$'],
      answer: 'A',
      hint: 'Hitung impedansi $Z = \\sqrt{R^2 + (X_L - X_C)^2}$ terlebih dahulu, lalu $I_{\\text{ef}} = V_{\\text{ef}} / Z$.',
      solution: '**Diketahui:**\n- Hambatan: $R = 60\\ \\Omega$\n- Reaktansi induktif: $X_L = 120\\ \\Omega$\n- Reaktansi kapasitif: $X_C = 40\\ \\Omega$\n- Tegangan efektif sumber: $V_{\\text{ef}} = 200\\ \\text{V}$\n\n**Ditanya:** Kuat arus efektif $I_{\\text{ef}}$.\n\n**Langkah Penyelesaian:**\n1. Hitung impedansi rangkaian seri RLC:\n$$Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{60^2 + (120 - 40)^2} = \\sqrt{60^2 + 80^2}$$\n$$Z = \\sqrt{3600 + 6400} = \\sqrt{10.000} = 100\\ \\Omega$$\n2. Hitung arus efektif dengan hukum Ohm untuk AC:\n$$I_{\\text{ef}} = \\frac{V_{\\text{ef}}}{Z} = \\frac{200\\ \\text{V}}{100\\ \\Omega} = 2\\ \\text{A}$$\n\n**Kesimpulan:** Kuat arus efektif yang mengalir dalam rangkaian adalah $2\\ \\text{A}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Dalam suatu rangkaian seri RLC, voltmeter AC mengukur tegangan efektif pada masing-masing komponen sebesar $V_R = 40\\ \\text{V}$, $V_L = 90\\ \\text{V}$, dan $V_C = 60\\ \\text{V}$. Besar tegangan efektif total sumber AC tersebut adalah...',
      options: ['$190\\ \\text{V}$', '$70\\ \\text{V}$', '$110\\ \\text{V}$', '$50\\ \\text{V}$'],
      answer: 'D',
      hint: 'Gunakan penjumlahan fasor tegangan: $V = \\sqrt{V_R^2 + (V_L - V_C)^2}$.',
      solution: '**Diketahui:**\n- Tegangan efektif resistor: $V_R = 40\\ \\text{V}$\n- Tegangan efektif induktor: $V_L = 90\\ \\text{V}$\n- Tegangan efektif kapasitor: $V_C = 60\\ \\text{V}$\n\n**Ditanya:** Tegangan efektif total sumber $V$.\n\n**Langkah Penyelesaian:**\n1. Tegangan pada RLC seri dijumlahkan secara fasor, bukan secara aljabar biasa:\n$$V = \\sqrt{V_R^2 + (V_L - V_C)^2}$$\n2. Substitusi nilai tegangan:\n$$V = \\sqrt{40^2 + (90 - 60)^2} = \\sqrt{40^2 + 30^2} = \\sqrt{1600 + 900}$$\n$$V = \\sqrt{2500} = 50\\ \\text{V}$$\n\n**Kesimpulan:** Tegangan efektif total sumber AC tersebut adalah $50\\ \\text{V}$. Penjumlahan aljabar $40 + 90 + 60 = 190\\ \\text{V}$ tidak berlaku karena adanya beda fase.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah rangkaian seri RLC memiliki induktor $L = 25\\ \\text{mH}$ dan kapasitor $C = 10\\ \\mu\\text{F}$. Frekuensi resonansi rangkaian tersebut adalah...',
      options: ['$\\dfrac{500}{\\pi}\\ \\text{Hz}$', '$\\dfrac{1.000}{\\pi}\\ \\text{Hz}$', '$\\dfrac{2.000}{\\pi}\\ \\text{Hz}$', '$\\dfrac{100}{\\pi}\\ \\text{Hz}$'],
      answer: 'B',
      hint: 'Gunakan $f_r = \\dfrac{1}{2\\pi\\sqrt{LC}}$ dengan $L = 25 \\times 10^{-3}\\ \\text{H}$ dan $C = 10 \\times 10^{-6}\\ \\text{F}$.',
      solution: '**Diketahui:**\n- Induktansi: $L = 25\\ \\text{mH} = 25 \\times 10^{-3}\\ \\text{H}$\n- Kapasitansi: $C = 10\\ \\mu\\text{F} = 10 \\times 10^{-6}\\ \\text{F}$\n\n**Ditanya:** Frekuensi resonansi $f_r$.\n\n**Langkah Penyelesaian:**\n1. Hitung hasil kali $LC$:\n$$LC = (25 \\times 10^{-3}\\ \\text{H})(10 \\times 10^{-6}\\ \\text{F}) = 250 \\times 10^{-9} = 25 \\times 10^{-8}\\ \\text{s}^2$$\n sehingga $\\sqrt{LC} = \\sqrt{25 \\times 10^{-8}} = 5 \\times 10^{-4}\\ \\text{s}$.\n2. Gunakan rumus frekuensi resonansi:\n$$f_r = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi \\times 5 \\times 10^{-4}\\ \\text{s}} = \\frac{10^4}{10\\pi} = \\frac{1.000}{\\pi}\\ \\text{Hz}$$\n\n**Kesimpulan:** Frekuensi resonansi rangkaian tersebut adalah $\\dfrac{1.000}{\\pi}\\ \\text{Hz}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Suatu rangkaian seri RLC memiliki nilai $R = 30\\ \\Omega$, $X_L = 50\\ \\Omega$, dan $X_C = 90\\ \\Omega$. Faktor daya ($\\cos\\varphi$) dan sifat rangkaian tersebut berturut-turut adalah...',
      options: [
        '$0{,}6$, bersifat induktif',
        '$0{,}8$, bersifat kapasitif',
        '$0{,}6$, bersifat kapasitif',
        '$0{,}8$, bersifat induktif'
      ],
      answer: 'C',
      hint: 'Hitung $Z$ lalu $\\cos\\varphi = R/Z$. Karena $X_C > X_L$, tentukan sifat rangkaiannya.',
      solution: '**Diketahui:**\n- Hambatan: $R = 30\\ \\Omega$\n- Reaktansi induktif: $X_L = 50\\ \\Omega$\n- Reaktansi kapasitif: $X_C = 90\\ \\Omega$\n\n**Ditanya:** Faktor daya $\\cos\\varphi$ dan sifat rangkaian.\n\n**Langkah Penyelesaian:**\n1. Hitung impedansi:\n$$Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{30^2 + (50 - 90)^2} = \\sqrt{30^2 + (-40)^2} = \\sqrt{2500} = 50\\ \\Omega$$\n2. Hitung faktor daya:\n$$\\cos\\varphi = \\frac{R}{Z} = \\frac{30}{50} = 0{,}6$$\n3. Karena $X_C = 90\\ \\Omega > X_L = 50\\ \\Omega$, reaktansi kapasitif lebih dominan sehingga arus mendahului tegangan dan rangkaian bersifat kapasitif.\n\n**Kesimpulan:** Faktor daya $0{,}6$ dan rangkaian bersifat kapasitif.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Suatu rangkaian seri RLC dengan $R = 40\\ \\Omega$, $X_L = 70\\ \\Omega$, dan $X_C = 40\\ \\Omega$ dihubungkan ke sumber AC bertegangan efektif $100\\ \\text{V}$. Daya aktif rata-rata yang diserap oleh rangkaian tersebut adalah...',
      options: ['$160\\ \\text{W}$', '$200\\ \\text{W}$', '$250\\ \\text{W}$', '$120\\ \\text{W}$'],
      answer: 'A',
      hint: 'Cari impedansi $Z$ dan arus efektif $I_{\\text{ef}}$, lalu hitung $P = I_{\\text{ef}}^2 R$ (atau $V_{\\text{ef}} I_{\\text{ef}} \\cos\\varphi$).',
      solution: '**Diketahui:**\n- Hambatan: $R = 40\\ \\Omega$\n- Reaktansi induktif: $X_L = 70\\ \\Omega$\n- Reaktansi kapasitif: $X_C = 40\\ \\Omega$\n- Tegangan efektif: $V_{\\text{ef}} = 100\\ \\text{V}$\n\n**Ditanya:** Daya aktif rata-rata $P$.\n\n**Langkah Penyelesaian:**\n1. Hitung impedansi rangkaian seri RLC:\n$$Z = \\sqrt{40^2 + (70 - 40)^2} = \\sqrt{40^2 + 30^2} = \\sqrt{2500} = 50\\ \\Omega$$\n2. Hitung arus efektif:\n$$I_{\\text{ef}} = \\frac{V_{\\text{ef}}}{Z} = \\frac{100\\ \\text{V}}{50\\ \\Omega} = 2\\ \\text{A}$$\n3. Daya aktif rata-rata hanya diserap oleh resistor:\n$$P = I_{\\text{ef}}^2 R = (2\\ \\text{A})^2 \\times 40\\ \\Omega = 4 \\times 40 = 160\\ \\text{W}$$\n\n**Kesimpulan:** Daya aktif rata-rata yang diserap rangkaian adalah $160\\ \\text{W}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah kumparan (yang memiliki hambatan dalam $R$ dan induktansi $L$ seri) menarik arus $2\\ \\text{A}$ ketika dihubungkan ke baterai DC $24\\ \\text{V}$. Saat kumparan yang sama dihubungkan ke sumber AC $100\\ \\text{V}$ (efektif) berfrekuensi sudut $\\omega = 160\\ \\text{rad/s}$, arus efektifnya $5\\ \\text{A}$. Nilai induktansi $L$ kumparan adalah...',
      options: ['$125\\ \\text{mH}$', '$75\\ \\text{mH}$', '$200\\ \\text{mH}$', '$100\\ \\text{mH}$'],
      answer: 'D',
      hint: 'Pada tegangan DC ($f = 0$), $X_L = 0$ sehingga langsung diperoleh $R$. Kemudian gunakan data AC untuk mencari $Z$ dan $X_L$.',
      solution: '**Diketahui:**\n- Pada sumber DC $24\\ \\text{V}$, arus $I_{DC} = 2\\ \\text{A}$ (kumparan hanya hambatan $R$).\n- Pada sumber AC $100\\ \\text{V}$ efektif, arus $I_{AC} = 5\\ \\text{A}$, frekuensi sudut $\\omega = 160\\ \\text{rad/s}$.\n\n**Ditanya:** Induktansi $L$ kumparan.\n\n**Langkah Penyelesaian:**\n1. Dari data DC, reaktansi induktif nol sehingga:\n$$R = \\frac{V_{DC}}{I_{DC}} = \\frac{24\\ \\text{V}}{2\\ \\text{A}} = 12\\ \\Omega$$\n2. Dari data AC, impedansi total:\n$$Z = \\frac{V_{AC}}{I_{AC}} = \\frac{100\\ \\text{V}}{5\\ \\text{A}} = 20\\ \\Omega$$\n3. Pada rangkaian RL seri, $Z^2 = R^2 + X_L^2$, sehingga:\n$$X_L = \\sqrt{Z^2 - R^2} = \\sqrt{20^2 - 12^2} = \\sqrt{256} = 16\\ \\Omega$$\n4. Dari $X_L = \\omega L$ diperoleh:\n$$L = \\frac{X_L}{\\omega} = \\frac{16\\ \\Omega}{160\\ \\text{rad/s}} = 0{,}1\\ \\text{H} = 100\\ \\text{mH}$$\n\n**Kesimpulan:** Induktansi kumparan tersebut adalah $100\\ \\text{mH}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Suatu rangkaian seri RLC memiliki $R = 80\\ \\Omega$, $X_L = 20\\ \\Omega$, dan $X_C = 80\\ \\Omega$ ketika dihubungkan ke sumber AC berfrekuensi sudut $\\omega$. Jika frekuensi sudut sumber dinaikkan menjadi $2\\omega$ dengan tegangan efektif tetap, impedansi rangkaian berubah dari $100\\ \\Omega$ menjadi...',
      options: ['$60\\ \\Omega$', '$80\\ \\Omega$', '$100\\ \\Omega$', '$140\\ \\Omega$'],
      answer: 'B',
      hint: 'Ingat bahwa $X_L \\propto \\omega$ sedangkan $X_C \\propto 1/\\omega$.',
      solution: '**Diketahui:**\n- Hambatan: $R = 80\\ \\Omega$\n- Pada frekuensi sudut $\\omega$: $X_L = 20\\ \\Omega$ dan $X_C = 80\\ \\Omega$\n- Frekuensi sudut dinaikkan menjadi $2\\omega$.\n\n**Ditanya:** Impedansi baru $Z\'$.\n\n**Langkah Penyelesaian:**\n1. Periksa impedansi awal:\n$$Z = \\sqrt{80^2 + (20 - 80)^2} = \\sqrt{6400 + 3600} = 100\\ \\Omega$$\n2. Karena $X_L \\propto \\omega$ dan $X_C \\propto 1/\\omega$, saat frekuensi menjadi $2\\omega$:\n$$X_L\' = 2 \\times 20\\ \\Omega = 40\\ \\Omega, \\qquad X_C\' = \\frac{80\\ \\Omega}{2} = 40\\ \\Omega$$\n3. Reaktansi induktif dan kapasitif kini sama besar sehingga terjadi resonansi:\n$$Z\' = \\sqrt{R^2 + (X_L\' - X_C\')^2} = \\sqrt{80^2 + (40 - 40)^2} = 80\\ \\Omega$$\n\n**Kesimpulan:** Impedansi rangkaian berubah menjadi $80\\ \\Omega$ karena rangkaian berada dalam kondisi resonansi.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah rangkaian seri RL memiliki $R = 30\\ \\Omega$ dan $X_L = 40\\ \\Omega$ pada sumber AC bertegangan efektif $100\\ \\text{V}$ dan frekuensi sudut $\\omega = 250\\ \\text{rad/s}$. Untuk memaksimalkan daya rata-rata sehingga faktor daya menjadi $\\cos\\varphi = 1$, sebuah kapasitor dipasang seri dalam rangkaian. Kapasitansi yang harus ditambahkan adalah...',
      options: ['$40\\ \\mu\\text{F}$', '$250\\ \\mu\\text{F}$', '$100\\ \\mu\\text{F}$', '$10\\ \\mu\\text{F}$'],
      answer: 'C',
      hint: 'Agar $\\cos\\varphi = 1$, rangkaian harus beresonansi sehingga $X_C = X_L$.',
      solution: '**Diketahui:**\n- Rangkaian seri RL: $R = 30\\ \\Omega$, $X_L = 40\\ \\Omega$\n- Frekuensi sudut sumber: $\\omega = 250\\ \\text{rad/s}$\n\n**Ditanya:** Kapasitansi $C$ yang ditambahkan agar faktor daya $\\cos\\varphi = 1$.\n\n**Langkah Penyelesaian:**\n1. Faktor daya sama dengan $1$ terjadi saat rangkaian beresonansi, yaitu reaktansi kapasitif sama dengan reaktansi induktif:\n$$X_C = X_L = 40\\ \\Omega$$\n2. Hubungan reaktansi kapasitif dengan kapasitansi adalah $X_C = \\dfrac{1}{\\omega C}$, sehingga:\n$$C = \\frac{1}{\\omega X_C} = \\frac{1}{250\\ \\text{rad/s} \\times 40\\ \\Omega} = \\frac{1}{10.000}\\ \\text{F} = 10^{-4}\\ \\text{F}$$\n3. Konversi ke mikrofara:\n$$C = 10^{-4}\\ \\text{F} = 100 \\times 10^{-6}\\ \\text{F} = 100\\ \\mu\\text{F}$$\n\n**Kesimpulan:** Kapasitansi yang harus dipasang seri agar faktor daya menjadi $1$ adalah $100\\ \\mu\\text{F}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Suatu rangkaian AC memiliki tegangan sumber $V(t) = 100\\sqrt{2}\\sin(100\\pi t)\\ \\text{V}$ dan arus $I(t) = 5\\sqrt{2}\\sin(100\\pi t - 53^\\circ)\\ \\text{A}$ (diketahui $\\cos 53^\\circ = 0{,}6$ dan $\\sin 53^\\circ = 0{,}8$). Hambatan murni $R$ dan daya aktif $P$ rangkaian tersebut berturut-turut adalah...',
      options: [
        '$R = 12\\ \\Omega$ dan $P = 300\\ \\text{W}$',
        '$R = 16\\ \\Omega$ dan $P = 400\\ \\text{W}$',
        '$R = 20\\ \\Omega$ dan $P = 500\\ \\text{W}$',
        '$R = 12\\ \\Omega$ dan $P = 500\\ \\text{W}$'
      ],
      answer: 'A',
      hint: 'Cari $Z = V_{\\text{ef}} / I_{\\text{ef}}$, lalu gunakan $\\cos\\varphi = R/Z$ dan $P = V_{\\text{ef}} I_{\\text{ef}} \\cos\\varphi$.',
      solution: '**Diketahui:**\n- Tegangan: $V(t) = 100\\sqrt{2}\\sin(100\\pi t)\\ \\text{V}$\n- Arus: $I(t) = 5\\sqrt{2}\\sin(100\\pi t - 53^\\circ)\\ \\text{A}$\n- $\\cos 53^\\circ = 0{,}6$ dan $\\sin 53^\\circ = 0{,}8$\n\n**Ditanya:** Hambatan murni $R$ dan daya aktif $P$.\n\n**Langkah Penyelesaian:**\n1. Dari persamaan diperoleh $V_{\\text{ef}} = 100\\ \\text{V}$, $I_{\\text{ef}} = 5\\ \\text{A}$, dan beda fase $\\varphi = 53^\\circ$.\n2. Impedansi rangkaian:\n$$Z = \\frac{V_{\\text{ef}}}{I_{\\text{ef}}} = \\frac{100\\ \\text{V}}{5\\ \\text{A}} = 20\\ \\Omega$$\n3. Hambatan murni:\n$$R = Z\\cos\\varphi = 20\\ \\Omega \\times 0{,}6 = 12\\ \\Omega$$\n4. Daya aktif rata-rata:\n$$P = V_{\\text{ef}} I_{\\text{ef}} \\cos\\varphi = 100\\ \\text{V} \\times 5\\ \\text{A} \\times 0{,}6 = 300\\ \\text{W}$$\n\n**Kesimpulan:** Hambatan murni dan daya aktif rangkaian berturut-turut adalah $12\\ \\Omega$ dan $300\\ \\text{W}$.\n\nJawaban: **A**.'
    })
  ]
});
