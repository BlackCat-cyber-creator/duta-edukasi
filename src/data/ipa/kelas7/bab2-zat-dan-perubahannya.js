import { bab, soal } from '../author.js';

export default bab({
  grade: 7,
  number: 2,
  slug: 'zat-dan-perubahannya',
  title: 'Zat dan Perubahannya',
  element: 'Zat dan sifatnya: klasifikasi, sifat, dan perubahan materi',
  summary: {
    overview: 'Semua benda di sekitar kita tersusun dari zat yang menempati ruang dan memiliki massa. Bab ini membahas tiga wujud zat dan susunan partikelnya, perubahan wujud, massa jenis sebagai ciri khas zat, serta perbedaan perubahan fisika dan perubahan kimia.',
    coreConcepts: [
      'Wujud Zat dan Susunan Partikel: Zat padat partikelnya sangat rapat dan teratur sehingga bentuk dan volumenya tetap. Zat cair partikelnya agak renggang dan dapat bergeser sehingga volumenya tetap tetapi bentuknya mengikuti wadah. Gas partikelnya sangat renggang dan bergerak bebas sehingga bentuk dan volumenya mengikuti wadah.',
      'Perubahan Wujud Zat: Mencair (padat → cair) dan menguap (cair → gas) memerlukan kalor. Membeku (cair → padat) dan mengembun (gas → cair) melepaskan kalor. Menyublim adalah padat → gas (contoh kapur barus/naftalena), sedangkan mengkristal atau deposisi adalah gas → padat (contoh terbentuknya salju/bunga es).',
      'Massa Jenis: Massa jenis ($\\rho$) adalah massa zat tiap satu satuan volume: $\\rho = \\dfrac{m}{V}$. Satuannya kg/m³ atau g/cm³ (1 g/cm³ = 1.000 kg/m³). Massa jenis air 1 g/cm³. Benda yang massa jenisnya lebih kecil dari zat cair akan terapung, sama akan melayang, lebih besar akan tenggelam.',
      'Mengukur Volume Benda Tak Beraturan: Volume batu dapat diukur dengan gelas ukur: volume batu = volume air setelah batu dimasukkan − volume air awal. Cara ini memakai prinsip bahwa benda yang tercelup mendesak air sebanyak volumenya.',
      'Perubahan Fisika: Perubahan yang tidak menghasilkan zat baru, misalnya es mencair, gula larut dalam air, kertas digunting, dan kaca pecah. Zatnya tetap sama, hanya wujud, ukuran, atau bentuknya yang berubah.',
      'Perubahan Kimia: Perubahan yang menghasilkan zat baru dengan sifat berbeda, misalnya kertas dibakar, besi berkarat, makanan basi, dan fotosintesis. Ciri-cirinya: terbentuk gas, terjadi perubahan warna, terbentuk endapan, atau terjadi perubahan suhu (terasa panas/dingin).'
    ],
    keyFormulas: [
      { label: 'Massa jenis', formula: '\\rho = \\dfrac{m}{V}' },
      { label: 'Massa dan volume', formula: 'm = \\rho \\times V \\qquad V = \\dfrac{m}{\\rho}' },
      { label: 'Konversi satuan', formula: '1\\ \\text{g/cm}^3 = 1000\\ \\text{kg/m}^3' },
      { label: 'Volume benda tak beraturan', formula: 'V_{\\text{benda}} = V_{\\text{akhir}} - V_{\\text{awal}}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung massa jenis',
        problem: 'Sebuah balok kayu bermassa 120 g dan bervolume 200 cm³. Berapa massa jenisnya? Apakah balok itu terapung di air?',
        solution: '$\\rho = m : V = 120\\ \\text{g} : 200\\ \\text{cm}^3 = 0{,}6\\ \\text{g/cm}^3$.\nKarena 0,6 g/cm³ lebih kecil dari massa jenis air (1 g/cm³), balok kayu **terapung**.'
      },
      {
        title: 'Volume batu dengan gelas ukur',
        problem: 'Gelas ukur berisi 50 mL air. Setelah sebuah batu dimasukkan, permukaan air naik menjadi 75 mL. Massa batu 65 g. Tentukan massa jenis batu.',
        solution: 'Volume batu = 75 mL − 50 mL = 25 mL = 25 cm³.\n$\\rho = 65\\ \\text{g} : 25\\ \\text{cm}^3 = 2{,}6\\ \\text{g/cm}^3$.'
      },
      {
        title: 'Membedakan perubahan fisika dan kimia',
        problem: 'Kelompokkan: (1) lilin meleleh, (2) kayu terbakar, (3) susu menjadi asam, (4) air mendidih.',
        solution: 'Perubahan fisika: (1) lilin meleleh dan (4) air mendidih — tidak ada zat baru.\nPerubahan kimia: (2) kayu terbakar (menjadi abu, asap, gas) dan (3) susu menjadi asam (rasa dan bau berubah karena zat baru).'
      }
    ],
    misconceptions: [
      'Menganggap benda berat pasti tenggelam. Yang menentukan adalah massa jenis, bukan massa. Kapal baja yang sangat berat bisa terapung karena rongganya membuat massa jenis rata-rata kapal lebih kecil dari air.',
      'Menganggap gula yang larut dalam air adalah perubahan kimia karena gulanya "hilang". Gula masih ada (air terasa manis) dan dapat diperoleh kembali dengan menguapkan air, jadi itu perubahan fisika.',
      'Menyebut uap putih di atas air mendidih sebagai gas. Uap air adalah gas yang tidak terlihat; asap putih yang terlihat adalah titik-titik air hasil pengembunan.'
    ],
    tutorTip: 'Untuk perubahan wujud, ingat: menuju wujud yang partikelnya lebih renggang (padat → cair → gas) selalu MENYERAP kalor; sebaliknya MELEPAS kalor.'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Zat yang memiliki bentuk berubah sesuai wadahnya tetapi volumenya tetap adalah...',
      options: ['zat padat', 'zat cair', 'gas', 'zat padat dan gas'],
      answer: 'B',
      hint: 'Tuang air dari gelas ke mangkuk: bentuknya berubah, banyaknya tetap.',
      solution: '**Konsep:** Zat dikelompokkan berdasarkan bentuk dan volumenya. Zat padat memiliki bentuk dan volume tetap; zat cair memiliki bentuk mengikuti wadah tetapi volume tetap; gas memiliki bentuk dan volume mengikuti wadah.\n\n**Analisis:** Zat cair memiliki partikel yang berdekatan sehingga volumenya tetap, tetapi partikelnya dapat bergeser sehingga bentuknya berubah sesuai wadah. Zat padat bentuk dan volumenya tetap, sedangkan gas bentuk dan volumenya berubah mengikuti wadah karena partikelnya bergerak bebas dengan jarak yang renggang.\n\n**Kesimpulan:** Zat yang bentuknya berubah sesuai wadah tetapi volumenya tetap adalah zat cair.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Kapur barus (naftalena) di lemari lama-kelamaan habis tanpa meninggalkan cairan. Peristiwa ini disebut...',
      options: ['mencair', 'menguap', 'mengembun', 'menyublim'],
      answer: 'D',
      hint: 'Padat langsung berubah menjadi gas.',
      solution: '**Konsep:** Perubahan wujud zat meliputi mencair (padat menjadi cair), membeku (cair menjadi padat), menguap (cair menjadi gas), mengembun (gas menjadi cair), menyublim (padat menjadi gas), dan mengkristal atau deposisi (gas menjadi padat).\n\n**Analisis:** Kapur barus di lemari lama-kelamaan habis tanpa meninggalkan cairan. Ini menunjukkan kapur barus berubah dari wujud padat langsung menjadi gas. Perubahan padat menjadi gas tanpa melalui wujud cair disebut menyublim. Peristiwa ini bukan mencair karena tidak ada cairan, bukan menguap karena zat awalnya padat, dan bukan mengembun karena tidak berubah menjadi cair.\n\n**Kesimpulan:** Peristiwa habisnya kapur barus tanpa meninggalkan cairan disebut menyublim.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Perubahan wujud yang melepaskan kalor adalah...',
      options: ['mencair dan menguap', 'menguap dan menyublim', 'membeku dan mengembun', 'mencair dan membeku'],
      answer: 'C',
      hint: 'Zat yang partikelnya menjadi lebih rapat akan melepaskan kalor.',
      solution: '**Konsep:** Perubahan wujud zat dapat disertai penyerapan kalor atau pelepasan kalor. Zat menyerap kalor ketika berubah ke wujud yang partikelnya lebih renggang, dan melepaskan kalor ketika berubah ke wujud yang partikelnya lebih rapat.\n\n**Analisis:** Membeku adalah perubahan cair menjadi padat, sedangkan mengembun adalah perubahan gas menjadi cair. Keduanya membuat partikel zat menjadi lebih rapat sehingga melepaskan kalor ke lingkungan. Sebaliknya, mencair, menguap, dan menyublim membuat partikel lebih renggang sehingga memerlukan atau menyerap kalor.\n\n**Kesimpulan:** Perubahan wujud yang melepaskan kalor adalah membeku dan mengembun.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Peristiwa berikut yang merupakan perubahan kimia adalah...',
      options: ['es batu mencair', 'kertas digunting', 'besi berkarat', 'garam larut dalam air'],
      answer: 'C',
      hint: 'Cari peristiwa yang menghasilkan zat baru.',
      solution: '**Konsep:** Perubahan fisika tidak menghasilkan zat baru dan umumnya hanya mengubah wujud, bentuk, atau ukuran. Perubahan kimia menghasilkan zat baru yang sifatnya berbeda dari zat semula, seperti perubahan warna, pembentukan gas, atau pembentukan endapan.\n\n**Analisis:** Es batu mencair hanya mengubah wujud air dari padat menjadi cair tanpa membentuk zat baru. Kertas digunting hanya mengubah bentuk dan ukuran kertas. Garam larut dalam air merupakan perubahan fisika karena garam dapat dipisahkan kembali dengan penguapan. Sebaliknya, besi berkarat membentuk zat baru berupa karat atau oksida besi yang sifatnya berbeda dari besi semula.\n\n**Kesimpulan:** Peristiwa yang merupakan perubahan kimia adalah besi berkarat.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Rumus massa jenis yang benar adalah...',
      options: ['$\\rho = m \\times V$', '$\\rho = \\dfrac{V}{m}$', '$\\rho = m + V$', '$\\rho = \\dfrac{m}{V}$'],
      answer: 'D',
      hint: 'Massa jenis adalah massa setiap satu satuan volume.',
      solution: '**Konsep:** Massa jenis menyatakan massa zat setiap satu satuan volume. Nilainya diperoleh dengan membagi massa benda dengan volume benda tersebut.\n\n**Analisis:** Jika massa disimbolkan $m$ dan volume disimbolkan $V$, maka rumus massa jenis adalah hasil bagi massa terhadap volume, yaitu $\\rho = \\dfrac{m}{V}$. Rumus $\\rho = m \\times V$ salah karena massa dan volume seharusnya dibagi, bukan dikalikan. Rumus $\\rho = m + V$ tidak berdimensi massa jenis, dan $\\rho = \\dfrac{V}{m}$ adalah kebalikannya.\n\n**Kesimpulan:** Rumus massa jenis yang benar adalah $\\rho = \\dfrac{m}{V}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah benda bermassa 300 g memiliki volume 150 cm³. Massa jenis benda tersebut adalah...',
      options: ['0,5 g/cm³', '2 g/cm³', '450 g/cm³', '150 g/cm³'],
      answer: 'B',
      hint: '$\\rho = m : V$.',
      solution: '**Diketahui:**\n- Massa benda $m = 300\\ \\text{g}$\n- Volume benda $V = 150\\ \\text{cm}^3$\n\n**Ditanya:** Massa jenis benda ($\\rho$).\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus massa jenis, yaitu massa dibagi volume:\n$$\\rho = \\frac{m}{V}$$\n2. Substitusikan nilai massa dan volume beserta satuannya:\n$$\\rho = \\frac{300\\ \\text{g}}{150\\ \\text{cm}^3}$$\n3. Lakukan pembagian:\n$$\\rho = 2\\ \\text{g/cm}^3$$\n\n**Kesimpulan:** Massa jenis benda tersebut adalah $2\\ \\text{g/cm}^3$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Gelas ukur berisi 40 mL air. Ketika sebuah batu dicelupkan seluruhnya, permukaan air naik menjadi 58 mL. Volume batu tersebut adalah...',
      options: ['18 cm³', '40 cm³', '58 cm³', '98 cm³'],
      answer: 'A',
      hint: 'Volume batu = volume akhir − volume awal.',
      solution: '**Diketahui:**\n- Volume air awal dalam gelas ukur $V_1 = 40\\ \\text{mL}$\n- Volume air setelah batu dicelupkan $V_2 = 58\\ \\text{mL}$\n- Konversi $1\\ \\text{mL} = 1\\ \\text{cm}^3$\n\n**Ditanya:** Volume batu.\n\n**Langkah Penyelesaian:**\n1. Volume batu sama dengan selisih volume akhir dan volume awal karena batu tercelup seluruhnya:\n$$V_{\\text{batu}} = V_2 - V_1$$\n2. Substitusikan nilai volume:\n$$V_{\\text{batu}} = 58\\ \\text{mL} - 40\\ \\text{mL} = 18\\ \\text{mL}$$\n3. Ubah satuan mililiter ke sentimeter kubik:\n$$18\\ \\text{mL} = 18\\ \\text{cm}^3$$\n\n**Kesimpulan:** Volume batu tersebut adalah $18\\ \\text{cm}^3$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Massa jenis air adalah 1 g/cm³. Benda berikut yang akan tenggelam di dalam air adalah benda dengan massa jenis...',
      options: ['0,4 g/cm³', '0,9 g/cm³', '1,0 g/cm³', '2,7 g/cm³'],
      answer: 'D',
      hint: 'Benda tenggelam jika massa jenisnya lebih besar dari massa jenis zat cair.',
      solution: '**Konsep:** Benda yang dicelupkan ke dalam zat cair akan terapung jika massa jenis benda lebih kecil dari massa jenis zat cair, melayang jika massa jenisnya sama, dan tenggelam jika massa jenis benda lebih besar dari massa jenis zat cair.\n\n**Analisis:** Massa jenis air adalah $1\\ \\text{g/cm}^3$. Benda dengan massa jenis $0{,}4\\ \\text{g/cm}^3$ dan $0{,}9\\ \\text{g/cm}^3$ lebih kecil dari massa jenis air sehingga terapung. Benda dengan massa jenis $1{,}0\\ \\text{g/cm}^3$ sama dengan massa jenis air sehingga melayang. Hanya benda dengan massa jenis $2{,}7\\ \\text{g/cm}^3$ yang lebih besar dari massa jenis air, sehingga gaya apung tidak mampu menahan beratnya dan benda tenggelam.\n\n**Kesimpulan:** Benda yang tenggelam di dalam air adalah benda dengan massa jenis $2{,}7\\ \\text{g/cm}^3$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Saat tablet vitamin C dimasukkan ke dalam air, muncul gelembung-gelembung gas dan warna air berubah. Kesimpulan yang tepat adalah...',
      options: [
        'terjadi perubahan fisika karena tablet larut',
        'terjadi perubahan kimia karena terbentuk gas dan warna berubah',
        'terjadi penguapan air',
        'tidak terjadi perubahan apa pun'
      ],
      answer: 'B',
      hint: 'Ingat ciri-ciri perubahan kimia.',
      solution: '**Konsep:** Ciri-ciri perubahan kimia antara lain terbentuknya zat baru, terbentuknya gas, perubahan warna, perubahan suhu, terbentuknya endapan, dan perubahan bau. Perubahan fisika tidak menghasilkan zat baru.\n\n**Analisis:** Saat tablet vitamin C dimasukkan ke dalam air, muncul gelembung gas dan warna air berubah. Gelembung gas menunjukkan terbentuknya gas baru hasil reaksi, sedangkan perubahan warna menunjukkan terbentuknya zat baru yang berbeda sifatnya dari zat semula. Kedua gejala ini merupakan ciri perubahan kimia, bukan sekadar tablet yang larut secara fisika.\n\n**Kesimpulan:** Kesimpulan yang tepat adalah terjadi perubahan kimia karena terbentuk gas dan warna berubah.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Pada pagi hari tampak titik-titik air pada permukaan luar gelas berisi es. Titik-titik air itu berasal dari...',
      options: ['uap air di udara yang mengembun', 'es yang merembes keluar dari gelas', 'air dari dalam gelas yang menguap', 'gelas kaca yang mencair'],
      answer: 'A',
      hint: 'Gelas yang dingin mendinginkan udara di sekitarnya.',
      solution: '**Konsep:** Mengembun adalah perubahan wujud gas menjadi cair. Perubahan ini terjadi ketika uap air bersentuhan dengan permukaan yang lebih dingin sehingga uap melepaskan kalor dan berubah menjadi titik-titik air.\n\n**Analisis:** Gelas berisi es memiliki permukaan luar yang dingin. Uap air yang terdapat di udara di sekitar gelas menyentuh permukaan kaca yang dingin, melepaskan kalor, lalu mengembun menjadi titik-titik air di permukaan luar gelas. Air dari dalam gelas tidak dapat merembes menembus kaca, es tidak mencair keluar gelas, dan kaca tidak mencair pada suhu tersebut.\n\n**Kesimpulan:** Titik-titik air pada permukaan luar gelas berasal dari uap air di udara yang mengembun.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah balok aluminium memiliki massa jenis 2,7 g/cm³ dan volume 20 cm³. Massa balok tersebut adalah...',
      options: ['7,4 g', '22,7 g', '54 g', '540 g'],
      answer: 'C',
      hint: '$m = \\rho \\times V$.',
      solution: '**Diketahui:**\n- Massa jenis aluminium $\\rho = 2{,}7\\ \\text{g/cm}^3$\n- Volume balok $V = 20\\ \\text{cm}^3$\n\n**Ditanya:** Massa balok ($m$).\n\n**Langkah Penyelesaian:**\n1. Gunakan rumus massa jenis $\\rho = \\dfrac{m}{V}$, kemudian susun ulang untuk mencari massa:\n$$m = \\rho \\times V$$\n2. Substitusikan nilai massa jenis dan volume:\n$$m = 2{,}7\\ \\text{g/cm}^3 \\times 20\\ \\text{cm}^3$$\n3. Lakukan perkalian dan perhatikan bahwa satuan cm³ habis:\n$$m = 54\\ \\text{g}$$\n\n**Kesimpulan:** Massa balok aluminium tersebut adalah 54 g.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Massa jenis minyak goreng 0,8 g/cm³. Volume 400 g minyak goreng adalah...',
      options: ['320 cm³', '500 cm³', '480 cm³', '800 cm³'],
      answer: 'B',
      hint: '$V = m : \\rho$.',
      solution: '**Diketahui:**\n- Massa jenis minyak goreng $\\rho = 0{,}8\\ \\text{g/cm}^3$\n- Massa minyak goreng $m = 400\\ \\text{g}$\n\n**Ditanya:** Volume minyak goreng ($V$).\n\n**Langkah Penyelesaian:**\n1. Dari rumus $\\rho = \\dfrac{m}{V}$, susun ulang untuk mencari volume:\n$$V = \\frac{m}{\\rho}$$\n2. Substitusikan nilai massa dan massa jenis:\n$$V = \\frac{400\\ \\text{g}}{0{,}8\\ \\text{g/cm}^3}$$\n3. Lakukan pembagian:\n$$V = 500\\ \\text{cm}^3$$\n\n**Kesimpulan:** Volume 400 g minyak goreng tersebut adalah $500\\ \\text{cm}^3$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Massa jenis sebuah logam adalah 7,8 g/cm³. Jika dinyatakan dalam satuan SI, massa jenis logam tersebut adalah...',
      options: ['0,78 kg/m³', '78 kg/m³', '780 kg/m³', '7.800 kg/m³'],
      answer: 'D',
      hint: '1 g/cm³ = 1.000 kg/m³.',
      solution: '**Diketahui:**\n- Massa jenis logam $\\rho = 7{,}8\\ \\text{g/cm}^3$\n- Faktor konversi $1\\ \\text{g/cm}^3 = 1.000\\ \\text{kg/m}^3$\n\n**Ditanya:** Massa jenis logam dalam satuan SI (kg/m³).\n\n**Langkah Penyelesaian:**\n1. Tuliskan hubungan satuan gram per sentimeter kubik dengan kilogram per meter kubik:\n$$1\\ \\text{g/cm}^3 = \\frac{10^{-3}\\ \\text{kg}}{10^{-6}\\ \\text{m}^3} = 1.000\\ \\text{kg/m}^3$$\n2. Kalikan nilai massa jenis dengan faktor konversi:\n$$\\rho = 7{,}8 \\times 1.000\\ \\text{kg/m}^3$$\n3. Hitung hasil perkaliannya:\n$$\\rho = 7.800\\ \\text{kg/m}^3$$\n\n**Kesimpulan:** Massa jenis logam tersebut dalam satuan SI adalah $7.800\\ \\text{kg/m}^3$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah kapal laut terbuat dari baja yang massa jenisnya jauh lebih besar dari air, tetapi kapal dapat terapung. Penjelasan yang paling tepat adalah...',
      options: [
        'baja kehilangan massanya ketika berada di laut',
        'air laut lebih padat daripada baja',
        'rongga udara di dalam kapal membuat massa jenis rata-rata kapal lebih kecil daripada air laut',
        'kapal terapung karena didorong oleh mesin'
      ],
      answer: 'C',
      hint: 'Hitung massa jenis kapal secara keseluruhan, bukan hanya bajanya.',
      solution: '**Konsep:** Benda terapung di dalam zat cair jika massa jenis rata-rata benda lebih kecil daripada massa jenis zat cair. Massa jenis rata-rata dihitung dari massa total dibagi volume total benda, termasuk rongga di dalamnya.\n\n**Analisis:** Baja memiliki massa jenis jauh lebih besar daripada air laut, tetapi kapal tidak berbentuk balok pejal. Kapal memiliki rongga udara berukuran besar sehingga volume total kapal menjadi sangat besar, sedangkan massa totalnya tidak sebanding. Akibatnya massa jenis rata-rata kapal lebih kecil daripada massa jenis air laut, sehingga gaya apung air mampu menahan kapal dan kapal terapung. Baja tidak kehilangan massa, air laut tidak lebih padat daripada baja, dan mesin kapal tidak menjadi sumber gaya apung.\n\n**Kesimpulan:** Kapal terapung karena rongga udara di dalamnya membuat massa jenis rata-rata kapal lebih kecil daripada massa jenis air laut.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Perhatikan peristiwa berikut: (1) nasi menjadi basi, (2) lilin meleleh, (3) kayu dibakar, (4) air laut diuapkan menjadi garam. Pasangan yang merupakan perubahan kimia adalah...',
      options: ['(1) dan (3)', '(1) dan (2)', '(2) dan (4)', '(3) dan (4)'],
      answer: 'A',
      hint: 'Pilih peristiwa yang menghasilkan zat baru dan tidak bisa dikembalikan dengan mudah.',
      solution: '**Konsep:** Perubahan kimia menghasilkan zat baru yang sifatnya berbeda dan umumnya tidak dapat dikembalikan dengan mudah. Perubahan fisika hanya mengubah wujud, bentuk, atau ukuran tanpa membentuk zat baru.\n\n**Analisis:** Peristiwa (1) nasi menjadi basi menghasilkan zat baru dengan bau dan rasa yang berubah sehingga termasuk perubahan kimia. Peristiwa (3) kayu dibakar menghasilkan abu, asap, dan gas baru sehingga juga termasuk perubahan kimia. Peristiwa (2) lilin meleleh hanya mengubah wujud padat menjadi cair, dan peristiwa (4) air laut diuapkan hanya memisahkan garam dari air; keduanya termasuk perubahan fisika.\n\n**Kesimpulan:** Pasangan yang merupakan perubahan kimia adalah (1) dan (3).\n\nJawaban: **A**.'
    })
  ]
});
