import { bab, soal } from '../author.js';

export default bab({
  grade: 11,
  number: 1,
  slug: 'dinamika-gerak-dan-hukum-newton',
  title: 'Dinamika Partikel dan Hukum Newton',
  element: 'Pemahaman Fisika: mekanika, hubungan gerak dan gaya (dinamika partikel)',
  summary: {
    overview: 'Mengapa mobil bisa tergelincir saat menikung terlalu cepat di jalan basah, dan bagaimana sistem katrol atau bidang miring mengatur percepatan beban? Bab ini mengulas penerapan tiga Hukum Newton melalui diagram benda bebas, analisis gaya normal, tegangan tali, gaya gesek statis dan kinetis, sistem banyak benda pada bidang datar maupun miring, hingga gaya sentripetal pada tikungan dan lintasan melingkar vertikal.',
    coreConcepts: [
      'Hukum Newton dan Diagram Benda Bebas: Diagram benda bebas (free-body diagram) menggambarkan seluruh gaya yang bekerja pada satu benda terisolasi beserta arahnya. Pada sumbu yang mengalami percepatan berlaku Hukum II Newton $\\Sigma \\vec{F} = m\\vec{a}$, sedangkan pada sumbu tegak lurus arah gerak yang tidak dipercepat berlaku $\\Sigma F = 0$.',
      'Gaya Normal dan Gaya Tegangan Tali: Gaya normal ($N$) selalu tegak lurus bidang sentuh; besarnya tidak selalu sama dengan berat $mg$, misalnya pada bidang miring ($N = mg\\cos\\theta$) atau lift yang dipercepat ($N = m(g \\pm a)$). Gaya tegangan tali ($T$) bekerja menarik benda sepanjang tali yang tegang; pada tali ringan dan katrol licin tak bermassa, besar $T$ sama di sepanjang tali.',
      'Gaya Gesek Statis dan Kinetis: Gaya gesek selalu melawan kecenderungan arah gerak relatif antardua permukaan. Saat benda diam, gaya gesek statis menyesuaikan gaya pendorong ($0 \\le f_s \\le f_{s,\\text{maks}}$) dengan batas maksimum $f_{s,\\text{maks}} = \\mu_s N$. Saat benda sudah bergerak, berlaku gaya gesek kinetis konstan $f_k = \\mu_k N$, dengan $\\mu_k < \\mu_s$.',
      'Dinamika pada Bidang Datar dan Bidang Miring: Pada bidang datar dengan gaya tarik bersudut $\\theta$, komponen vertikal gaya mengubah gaya normal ($N = mg \\mp F\\sin\\theta$). Pada bidang miring bersudut $\\theta$, berat $mg$ diurai menjadi komponen sejajar bidang $mg\\sin\\theta$ dan komponen tegak lurus bidang $mg\\cos\\theta$ sehingga $N = mg\\cos\\theta$.',
      'Sistem Katrol Dua Benda: Untuk dua benda yang terhubung tali melalui katrol licin, kedua benda memiliki besar percepatan sama ($a$). Metode sistem menyeluruh menghitung $a = \\dfrac{\\Sigma F_{\\text{penggerak}} - \\Sigma F_{\\text{penghambat}}}{m_1 + m_2}$, lalu meninjau salah satu benda pada diagram benda bebasnya untuk menentukan tegangan tali $T$.',
      'Dinamika Gerak Melingkar dan Gaya Sentripetal: Benda yang bergerak melingkar mengalami percepatan sentripetal ke arah pusat lintasan sebesar $a_s = \\dfrac{v^2}{R}$, sehingga resultan gaya radialnya memenuhi $\\Sigma F_s = m\\dfrac{v^2}{R}$. Pada tikungan datar, gaya sentripetal disediakan gesekan statis ($v_{\\text{maks}} = \\sqrt{\\mu_s g R}$); pada tikungan miring licin berlaku $v = \\sqrt{gR\\tan\\theta}$; pada lingkaran vertikal di titik terendah $T - mg = m\\dfrac{v^2}{R}$ dan di titik tertinggi $T + mg = m\\dfrac{v^2}{R}$.'
    ],
    keyFormulas: [
      { label: 'Hukum II Newton', formula: '\\Sigma \\vec{F} = m\\vec{a}' },
      { label: 'Gaya gesek statis maks & kinetis', formula: 'f_{s,\\text{maks}} = \\mu_s N \\qquad f_k = \\mu_k N' },
      { label: 'Bidang miring kasar', formula: 'N = mg\\cos\\theta \\qquad a = g(\\sin\\theta - \\mu_k\\cos\\theta)' },
      { label: 'Sistem katrol Atwood', formula: 'a = \\dfrac{(m_2 - m_1)g}{m_1 + m_2} \\qquad T = \\dfrac{2 m_1 m_2 g}{m_1 + m_2}' },
      { label: 'Gaya sentripetal & tikungan', formula: '\\Sigma F_s = m\\dfrac{v^2}{R} \\qquad v_{\\text{maks, datar}} = \\sqrt{\\mu_s g R} \\qquad v_{\\text{miring}} = \\sqrt{gR\\tan\\theta}' }
    ],
    workedExamples: [
      {
        title: 'Gaya tarik bersudut pada bidang datar kasar',
        problem: 'Sebuah balok bermassa $5\\text{ kg}$ ditarik di atas lantai datar kasar ($\\mu_k = 0{,}2$, $g = 10\\text{ m/s}^2$) dengan gaya $F = 50\\text{ N}$ membentuk sudut $37^\\circ$ ke atas terhadap horizontal ($\\sin 37^\\circ = 0{,}6$, $\\cos 37^\\circ = 0{,}8$). Tentukan gaya normal, gaya gesek kinetis, dan percepatan balok.',
        solution: 'Uraikan gaya tarik: $F_x = 50\\cos 37^\\circ = 40\\text{ N}$ dan $F_y = 50\\sin 37^\\circ = 30\\text{ N}$.\nKarena setimbang vertikal: $N + F_y = mg \\Rightarrow N = 50 - 30 = 20\\text{ N}$.\nGaya gesek kinetis: $f_k = \\mu_k N = 0{,}2 \\times 20 = 4\\text{ N}$.\nPercepatan horizontal: $a = \\dfrac{F_x - f_k}{m} = \\dfrac{40 - 4}{5} = 7{,}2\\text{ m/s}^2$.'
      },
      {
        title: 'Sistem katrol pada meja datar kasar',
        problem: 'Balok A ($m_A = 4\\text{ kg}$) terletak di meja datar kasar ($\\mu_k = 0{,}25$) dan terhubung tali melalui katrol licin ke beban B ($m_B = 6\\text{ kg}$) yang tergantung bebas ($g = 10\\text{ m/s}^2$). Hitung percepatan sistem dan tegangan talinya.',
        solution: 'Gaya berat B menggerakkan sistem: $w_B = 6 \\times 10 = 60\\text{ N}$.\nGaya gesek pada A menghambat gerak: $f_k = \\mu_k m_A g = 0{,}25 \\times 40 = 10\\text{ N}$.\nPercepatan sistem: $a = \\dfrac{60 - 10}{4 + 6} = 5\\text{ m/s}^2$.\nTinjau benda B: $w_B - T = m_B a \\Rightarrow T = 60 - 6(5) = 30\\text{ N}$.'
      },
      {
        title: 'Kelajuan aman di tikungan datar',
        problem: 'Sebuah mobil melewati tikungan jalan datar berjari-jari $R = 45\\text{ m}$ dengan koefisien gesek statis ban $\\mu_s = 0{,}5$ ($g = 10\\text{ m/s}^2$). Berapa kelajuan maksimum agar mobil tidak tergelincir?',
        solution: 'Gaya gesek statis maksimum bertindak sebagai gaya sentripetal: $\\mu_s mg = m\\dfrac{v_{\\text{maks}}^2}{R}$.\n$v_{\\text{maks}} = \\sqrt{\\mu_s g R} = \\sqrt{0{,}5 \\times 10 \\times 45} = \\sqrt{225} = 15\\text{ m/s}$.'
      }
    ],
    misconceptions: [
      'Menganggap gaya normal selalu sama dengan $mg$. Padahal gaya normal bergantung pada gaya vertikal lain dan kemiringan bidang, misalnya $N = mg\\cos\\theta$ pada bidang miring.',
      'Menganggap gaya gesek statis selalu bernilai $\\mu_s N$. Selama benda belum bergerak dan gaya dorong lebih kecil daripada $f_{s,\\text{maks}}$, besar gaya gesek statis tepat sama dengan gaya dorong tersebut.',
      'Mengira gaya sentripetal adalah gaya tambahan baru pada diagram benda bebas. Gaya sentripetal adalah resultan dari gaya-gaya nyata (gesekan, normal, gravitasi, atau tegangan tali) yang arahnya menuju pusat lintasan.'
    ],
    tutorTip: 'Selalu mulai dengan menggambar diagram benda bebas: proyeksikan gaya ke sumbu sejajar gerak dan sumbu tegak lurus gerak. Cari gaya normal dari sumbu tegak lurus terlebih dahulu sebelum menghitung gaya gesek!'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Sebuah balok bermassa $4\\text{ kg}$ diam di atas meja datar ($g = 10\\text{ m/s}^2$). Seseorang menekan bagian atas balok secara vertikal ke bawah dengan gaya $15\\text{ N}$. Besar gaya normal meja terhadap balok adalah...',
      options: ['25 N', '55 N', '40 N', '15 N'],
      answer: 'B',
      hint: 'Karena balok diam vertikal, gaya ke atas ($N$) mengimbangi berat balok ditambah gaya tekan ke bawah.',
      solution: '**Diketahui:**\n- Massa balok $m = 4\\text{ kg}$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n- Gaya tekan ke bawah $F_{\\text{tekan}} = 15\\text{ N}$\n- Balok diam di atas meja datar\n\n**Ditanya:** Besar gaya normal meja terhadap balok ($N$).\n\n**Langkah Penyelesaian:**\n1. Hitung gaya berat balok:\n$$w = m g = 4\\text{ kg} \\times 10\\text{ m/s}^2 = 40\\text{ N}$$\n2. Karena balok diam dalam arah vertikal, resultan gaya vertikal sama dengan nol. Gaya ke atas adalah gaya normal $N$, sedangkan gaya ke bawah adalah berat $w$ ditambah gaya tekan $F_{\\text{tekan}}$:\n$$\\Sigma F_y = 0 \\Rightarrow N - w - F_{\\text{tekan}} = 0$$\n3. Substitusi nilai:\n$$N = w + F_{\\text{tekan}} = 40\\text{ N} + 15\\text{ N} = 55\\text{ N}$$\n\n**Kesimpulan:** Gaya normal meja harus mengimbangi berat balok dan gaya tekan, sehingga besarnya $55\\text{ N}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebuah peti bermassa $10\\text{ kg}$ berada di lantai datar dengan koefisien gesek statis $\\mu_s = 0{,}4$ dan kinetis $\\mu_k = 0{,}3$ ($g = 10\\text{ m/s}^2$). Peti didorong mendatar dengan gaya $25\\text{ N}$. Besar gaya gesek yang bekerja pada peti adalah...',
      options: ['40 N', '30 N', '15 N', '25 N'],
      answer: 'D',
      hint: 'Bandingkan gaya dorong dengan gaya gesek statis maksimum $f_{s,\\text{maks}} = \\mu_s N$ untuk mengecek apakah peti bergerak.',
      solution: '**Diketahui:**\n- Massa peti $m = 10\\text{ kg}$\n- Koefisien gesek statis $\\mu_s = 0{,}4$\n- Koefisien gesek kinetis $\\mu_k = 0{,}3$\n- Gaya dorong mendatar $F = 25\\text{ N}$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Besar gaya gesek yang bekerja pada peti.\n\n**Langkah Penyelesaian:**\n1. Hitung gaya normal dan gaya berat pada lantai datar:\n$$N = m g = 10\\text{ kg} \\times 10\\text{ m/s}^2 = 100\\text{ N}$$\n2. Hitung gaya gesek statis maksimum:\n$$f_{s,\\text{maks}} = \\mu_s N = 0{,}4 \\times 100\\text{ N} = 40\\text{ N}$$\n3. Bandingkan gaya dorong dengan gaya gesek statis maksimum. Karena $F = 25\\text{ N} < 40\\text{ N}$, peti belum bergerak. Pada benda diam, gaya gesek statis menyesuaikan diri untuk mengimbangi gaya dorong:\n$$f_s = F = 25\\text{ N}$$\n\n**Kesimpulan:** Peti tetap diam sehingga gaya gesek yang bekerja adalah gaya gesek statis sebesar $25\\text{ N}$, bukan gaya gesek kinetis.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Seseorang bermassa $60\\text{ kg}$ berdiri di atas timbangan di dalam lift yang bergerak ke atas dengan percepatan $2\\text{ m/s}^2$ ($g = 10\\text{ m/s}^2$). Gaya normal yang terbaca pada timbangan adalah...',
      options: ['720 N', '480 N', '600 N', '120 N'],
      answer: 'A',
      hint: 'Terapkan $\\Sigma F_y = m a$ dengan gaya normal $N$ ke atas dan berat $mg$ ke bawah.',
      solution: '**Diketahui:**\n- Massa orang $m = 60\\text{ kg}$\n- Percepatan lift ke atas $a = 2\\text{ m/s}^2$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Gaya normal yang terbaca pada timbangan ($N$).\n\n**Langkah Penyelesaian:**\n1. Tinjau gaya vertikal pada orang: gaya normal $N$ ke atas dan gaya berat $w = mg$ ke bawah. Karena lift bergerak ke atas dengan percepatan $a$, berlaku Hukum II Newton:\n$$\\Sigma F_y = m a \\Rightarrow N - m g = m a$$\n2. Susun ulang untuk mencari gaya normal:\n$$N = m(g + a)$$\n3. Substitusi nilai:\n$$N = 60\\text{ kg} \\times (10\\text{ m/s}^2 + 2\\text{ m/s}^2) = 60\\text{ kg} \\times 12\\text{ m/s}^2 = 720\\text{ N}$$\n\n**Kesimpulan:** Karena lift dipercepat ke atas, orang merasa lebih berat dan timbangan menunjukkan gaya normal $720\\text{ N}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Sebuah mobil melaju dengan kelajuan tetap pada tikungan jalan mendatar berbentuk busur lingkaran. Pernyataan yang tepat mengenai gaya sentripetal pada mobil tersebut adalah...',
      options: [
        'bekerja menjauhi pusat kelengkungan tikungan agar mobil tidak tergelincir ke dalam',
        'merupakan gaya baru yang muncul terpisah dari gaya gesek antara ban dan aspal',
        'disediakan oleh gaya gesek statis ban yang mengarah ke pusat kelengkungan tikungan',
        'bernilai nol karena kelajuan mobil konstan'
      ],
      answer: 'C',
      hint: 'Meskipun kelajuannya tetap, arah kecepatan selalu berubah sehingga ada percepatan menuju pusat lingkaran.',
      solution: '**Konsep:** Pada tikungan mendatar, mobil bergerak dengan kelajuan tetap tetapi arah kecepatannya terus berubah mengikuti lintasan melingkar. Perubahan arah kecepatan ini berarti mobil memiliki percepatan sentripetal yang selalu menuju pusat kelengkungan tikungan.\n\n**Analisis:** Gaya sentripetal bukanlah jenis gaya baru, melainkan resultan gaya yang berperan sebagai gaya sentripetal. Pada ban dan aspal yang kering, gaya yang mengarah ke pusat tikungan tersebut disediakan oleh gaya gesek statis antara ban dan permukaan jalan. Selama mobil tidak tergelincir, gaya gesek statis ini bekerja menuju pusat lingkaran, bukan menjauhi pusat. Kelajuan yang konstan tidak membuat gaya sentripetal menjadi nol, karena yang berubah adalah arah kecepatan, bukan besarnya.\n\n**Kesimpulan:** Gaya sentripetal pada mobil di tikungan mendatar disediakan oleh gaya gesek statis ban terhadap aspal yang mengarah ke pusat kelengkungan.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Perhatikan diagram benda bebas sebuah balok bermassa $5\\text{ kg}$ yang ditarik mendatar ke kanan dengan gaya $F = 25\\text{ N}$ di atas lantai datar kasar ($\\mu_k = 0{,}2$, $g = 10\\text{ m/s}^2$). Jika $N$ gaya normal, $w$ gaya berat, dan $f_k$ gaya gesek kinetis, besar percepatan balok adalah...',
      options: ['5 m/s²', '3 m/s²', '2 m/s²', '7 m/s²'],
      answer: 'B',
      hint: 'Hitung gaya normal $N = mg$, lalu hitung $f_k = \\mu_k N$, dan terapkan $a = (F - f_k) / m$.',
      solution: '**Diketahui:**\n- Massa balok $m = 5\\text{ kg}$\n- Gaya tarik mendatar $F = 25\\text{ N}$\n- Koefisien gesek kinetis $\\mu_k = 0{,}2$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n- Balok bergerak di lantai datar\n\n**Ditanya:** Besar percepatan balok ($a$).\n\n**Langkah Penyelesaian:**\n1. Hitung gaya normal pada lantai datar:\n$$N = m g = 5\\text{ kg} \\times 10\\text{ m/s}^2 = 50\\text{ N}$$\n2. Hitung gaya gesek kinetis yang melawan gerak:\n$$f_k = \\mu_k N = 0{,}2 \\times 50\\text{ N} = 10\\text{ N}$$\n3. Terapkan Hukum II Newton pada arah mendatar:\n$$\\Sigma F_x = m a \\Rightarrow F - f_k = m a$$\n$$a = \\frac{F - f_k}{m} = \\frac{25\\text{ N} - 10\\text{ N}}{5\\text{ kg}} = \\frac{15\\text{ N}}{5\\text{ kg}} = 3\\text{ m/s}^2$$\n\n**Kesimpulan:** Resultan gaya mendatar pada balok adalah $15\\text{ N}$, sehingga percepatannya $3\\text{ m/s}^2$.\n\nJawaban: **B**.',
      visual: {
        type: 'force',
        props: {
          title: 'Diagram Benda Bebas Balok',
          bodyLabel: '5 kg',
          forces: [
            { dir: 'right', label: 'F = 25 N' },
            { dir: 'left', label: 'fₖ' },
            { dir: 'up', label: 'N' },
            { dir: 'down', label: 'w' }
          ]
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah koper bermassa $8\\text{ kg}$ ditarik di lantai datar kasar ($\\mu_k = 0{,}4$, $g = 10\\text{ m/s}^2$) dengan gaya $F = 50\\text{ N}$ membentuk sudut $37^\\circ$ ke atas terhadap arah mendatar ($\\sin 37^\\circ = 0{,}6$, $\\cos 37^\\circ = 0{,}8$). Percepatan koper adalah...',
      options: ['5 m/s²', '4 m/s²', '1 m/s²', '2,5 m/s²'],
      answer: 'D',
      hint: 'Gaya normal berkurang oleh komponen vertikal gaya tarik: $N = mg - F\\sin 37^\\circ$.',
      solution: '**Diketahui:**\n- Massa koper $m = 8\\text{ kg}$\n- Gaya tarik $F = 50\\text{ N}$ dengan sudut $\\theta = 37^\\circ$ ke atas\n- $\\sin 37^\\circ = 0{,}6$ dan $\\cos 37^\\circ = 0{,}8$\n- Koefisien gesek kinetis $\\mu_k = 0{,}4$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Besar percepatan koper ($a$).\n\n**Langkah Penyelesaian:**\n1. Uraikan gaya tarik menjadi komponen mendatar dan vertikal:\n$$F_x = F\\cos 37^\\circ = 50\\text{ N} \\times 0{,}8 = 40\\text{ N}$$\n$$F_y = F\\sin 37^\\circ = 50\\text{ N} \\times 0{,}6 = 30\\text{ N}$$\n2. Pada arah vertikal koper tidak bergerak naik-turun, sehingga:\n$$N + F_y = m g \\Rightarrow N = m g - F_y = 8\\text{ kg} \\times 10\\text{ m/s}^2 - 30\\text{ N} = 50\\text{ N}$$\n3. Hitung gaya gesek kinetis:\n$$f_k = \\mu_k N = 0{,}4 \\times 50\\text{ N} = 20\\text{ N}$$\n4. Terapkan Hukum II Newton pada arah mendatar:\n$$a = \\frac{F_x - f_k}{m} = \\frac{40\\text{ N} - 20\\text{ N}}{8\\text{ kg}} = \\frac{20\\text{ N}}{8\\text{ kg}} = 2{,}5\\text{ m/s}^2$$\n\n**Kesimpulan:** Komponen vertikal gaya tarik mengurangi gaya normal, sehingga gaya gesek kinetis menjadi $20\\text{ N}$ dan percepatan koper $2{,}5\\text{ m/s}^2$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Dua balok bermassa $m_1 = 2\\text{ kg}$ dan $m_2 = 3\\text{ kg}$ dihubungkan tali ringan pada lantai datar kasar dengan koefisien gesek kinetis $\\mu_k = 0{,}2$ ($g = 10\\text{ m/s}^2$). Balok $m_2$ ditarik mendatar ke kanan dengan gaya $F = 30\\text{ N}$. Besar tegangan tali penghubung kedua balok adalah...',
      options: ['12 N', '18 N', '8 N', '20 N'],
      answer: 'A',
      hint: 'Cari percepatan sistem terlebih dahulu, lalu tinjau diagram benda bebas balok $m_1$.',
      solution: '**Diketahui:**\n- Massa balok $m_1 = 2\\text{ kg}$ dan $m_2 = 3\\text{ kg}$\n- Kedua balok dihubungkan tali ringan di lantai datar kasar\n- Koefisien gesek kinetis $\\mu_k = 0{,}2$\n- Gaya tarik pada $m_2$ searah gerak $F = 30\\text{ N}$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Besar tegangan tali penghubung ($T$).\n\n**Langkah Penyelesaian:**\n1. Tinjau sistem dua balok sebagai satu kesatuan. Gaya gesek total yang melawan gerak adalah:\n$$f_{\\text{tot}} = \\mu_k (m_1 + m_2) g = 0{,}2 \\times (2\\text{ kg} + 3\\text{ kg}) \\times 10\\text{ m/s}^2 = 10\\text{ N}$$\n2. Hitung percepatan sistem:\n$$a = \\frac{F - f_{\\text{tot}}}{m_1 + m_2} = \\frac{30\\text{ N} - 10\\text{ N}}{5\\text{ kg}} = \\frac{20\\text{ N}}{5\\text{ kg}} = 4\\text{ m/s}^2$$\n3. Tinjau balok $m_1$. Gaya gesek pada $m_1$ adalah $f_1 = \\mu_k m_1 g = 0{,}2 \\times 2\\text{ kg} \\times 10\\text{ m/s}^2 = 4\\text{ N}$. Tegangan tali menarik $m_1$ ke kanan:\n$$T - f_1 = m_1 a \\Rightarrow T = f_1 + m_1 a = 4\\text{ N} + 2\\text{ kg} \\times 4\\text{ m/s}^2 = 12\\text{ N}$$\n\n**Kesimpulan:** Dengan percepatan sistem $4\\text{ m/s}^2$, tegangan tali yang menarik balok $m_1$ adalah $12\\text{ N}$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah balok bermassa $5\\text{ kg}$ ditarik ke atas sepanjang bidang miring kasar ($\\mu_k = 0{,}25$) dengan gaya sejajar bidang $F = 60\\text{ N}$ seperti pada gambar. Jika sudut kemiringan bidang $37^\\circ$ ($\\sin 37^\\circ = 0{,}6$, $\\cos 37^\\circ = 0{,}8$, $g = 10\\text{ m/s}^2$), percepatan balok ke atas bidang miring adalah...',
      options: ['6 m/s²', '2 m/s²', '4 m/s²', '8 m/s²'],
      answer: 'C',
      hint: 'Kedua gaya penghambat menuju ke bawah bidang: komponen berat $mg\\sin 37^\\circ$ dan gaya gesek $f_k = \\mu_k mg\\cos 37^\\circ$.',
      solution: '**Diketahui:**\n- Massa balok $m = 5\\text{ kg}$\n- Sudut kemiringan $\\theta = 37^\\circ$ dengan $\\sin 37^\\circ = 0{,}6$ dan $\\cos 37^\\circ = 0{,}8$\n- Gaya tarik sejajar bidang miring ke atas $F = 60\\text{ N}$\n- Koefisien gesek kinetis $\\mu_k = 0{,}25$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Besar percepatan balok ke atas bidang miring ($a$).\n\n**Langkah Penyelesaian:**\n1. Hitung gaya normal balok pada bidang miring:\n$$N = m g \\cos 37^\\circ = 5\\text{ kg} \\times 10\\text{ m/s}^2 \\times 0{,}8 = 40\\text{ N}$$\n2. Hitung gaya gesek kinetis yang menghambat gerak ke atas:\n$$f_k = \\mu_k N = 0{,}25 \\times 40\\text{ N} = 10\\text{ N}$$\n3. Hitung komponen berat sejajar bidang miring yang juga menghambat gerak ke atas:\n$$w_{\\parallel} = m g \\sin 37^\\circ = 5\\text{ kg} \\times 10\\text{ m/s}^2 \\times 0{,}6 = 30\\text{ N}$$\n4. Terapkan Hukum II Newton sepanjang bidang miring:\n$$a = \\frac{F - w_{\\parallel} - f_k}{m} = \\frac{60\\text{ N} - 30\\text{ N} - 10\\text{ N}}{5\\text{ kg}} = \\frac{20\\text{ N}}{5\\text{ kg}} = 4\\text{ m/s}^2$$\n\n**Kesimpulan:** Kedua gaya penghambat (komponen berat sejajar bidang dan gesekan) berjumlah $40\\text{ N}$, sehingga balok mengalami percepatan $4\\text{ m/s}^2$ ke atas bidang miring.\n\nJawaban: **C**.',
      visual: {
        type: 'inclined-plane',
        props: {
          title: 'Balok pada Bidang Miring',
          angleLabel: '37°',
          massLabel: '5 kg',
          forceLabel: 'F = 60 N',
          frictionLabel: 'fₖ'
        }
      }
    }),
    soal({
      level: 'Sedang',
      q: 'Dua beban bermassa $m_1 = 4\\text{ kg}$ dan $m_2 = 6\\text{ kg}$ digantung pada ujung-ujung tali yang melewati katrol tetap licin tak bermassa ($g = 10\\text{ m/s}^2$). Saat sistem dilepaskan, besar tegangan tali adalah...',
      options: ['40 N', '48 N', '60 N', '50 N'],
      answer: 'B',
      hint: 'Hitung percepatan sistem Atwood $a = \\dfrac{(m_2 - m_1)g}{m_1 + m_2}$, lalu substitusi ke salah satu benda.',
      solution: '**Diketahui:**\n- Massa beban $m_1 = 4\\text{ kg}$ dan $m_2 = 6\\text{ kg}$\n- Katrol tetap licin tak bermassa\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n- Sistem dilepaskan dari keadaan diam\n\n**Ditanya:** Besar tegangan tali ($T$).\n\n**Langkah Penyelesaian:**\n1. Karena $m_2 > m_1$, beban $m_2$ bergerak turun dan $m_1$ bergerak naik. Percepatan sistem Atwood adalah:\n$$a = \\frac{(m_2 - m_1)g}{m_1 + m_2} = \\frac{(6\\text{ kg} - 4\\text{ kg}) \\times 10\\text{ m/s}^2}{4\\text{ kg} + 6\\text{ kg}} = \\frac{20\\text{ N}}{10\\text{ kg}} = 2\\text{ m/s}^2$$\n2. Tinjau beban $m_1$ yang bergerak naik. Tegangan tali ke atas dan berat ke bawah:\n$$T - m_1 g = m_1 a \\Rightarrow T = m_1(g + a)$$\n3. Substitusi nilai:\n$$T = 4\\text{ kg} \\times (10\\text{ m/s}^2 + 2\\text{ m/s}^2) = 4\\text{ kg} \\times 12\\text{ m/s}^2 = 48\\text{ N}$$\nSebagai pemeriksaan, untuk $m_2$: $m_2 g - T = 60\\text{ N} - 48\\text{ N} = 12\\text{ N} = m_2 a$.\n\n**Kesimpulan:** Percepatan sistem $2\\text{ m/s}^2$ dan tegangan tali yang sama pada kedua beban adalah $48\\text{ N}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Sebuah mobil melaju pada tikungan datar berbentuk busur lingkaran berjari-jari $R = 80\\text{ m}$. Jika koefisien gesek statis antara ban dan jalan aspal $\\mu_s = 0{,}5$ dan $g = 10\\text{ m/s}^2$, kelajuan maksimum mobil agar tidak tergelincir keluar tikungan adalah...',
      options: ['10 m/s', '25 m/s', '40 m/s', '20 m/s'],
      answer: 'D',
      hint: 'Samakan gaya gesek statis maksimum dengan gaya sentripetal: $\\mu_s mg = m v^2 / R$.',
      solution: '**Diketahui:**\n- Jari-jari tikungan datar $R = 80\\text{ m}$\n- Koefisien gesek statis ban dengan aspal $\\mu_s = 0{,}5$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Kelajuan maksimum mobil agar tidak tergelincir keluar tikungan ($v_{\\text{maks}}$).\n\n**Langkah Penyelesaian:**\n1. Pada tikungan datar, gaya sentripetal disediakan oleh gaya gesek statis ban terhadap jalan. Pada batas maksimum sebelum tergelincir:\n$$f_{s,\\text{maks}} = m \\frac{v_{\\text{maks}}^2}{R}$$\n2. Karena $f_{s,\\text{maks}} = \\mu_s N = \\mu_s m g$, massa $m$ dapat dicoret:\n$$\\mu_s m g = m \\frac{v_{\\text{maks}}^2}{R} \\Rightarrow v_{\\text{maks}}^2 = \\mu_s g R$$\n3. Substitusi angka:\n$$v_{\\text{maks}} = \\sqrt{\\mu_s g R} = \\sqrt{0{,}5 \\times 10\\text{ m/s}^2 \\times 80\\text{ m}} = \\sqrt{400\\text{ m}^2/\\text{s}^2} = 20\\text{ m/s}$$\n\n**Kesimpulan:** Kelajuan maksimum mobil tanpa tergelincir keluar tikungan adalah $20\\text{ m/s}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah kotak bermassa $10\\text{ kg}$ diletakkan di atas bidang miring kasar dengan sudut kemiringan $37^\\circ$ ($\\sin 37^\\circ = 0{,}6$, $\\cos 37^\\circ = 0{,}8$, $g = 10\\text{ m/s}^2$). Koefisien gesek statis dan kinetis antara kotak dan bidang berturut-turut $\\mu_s = 0{,}8$ dan $\\mu_k = 0{,}5$. Besar gaya gesek yang bekerja pada kotak adalah...',
      options: ['60 N', '64 N', '40 N', '80 N'],
      answer: 'A',
      hint: 'Periksa terlebih dahulu apakah komponen berat sejajar bidang ($mg\\sin\\theta$) mampu melampaui $f_{s,\\text{maks}} = \\mu_s mg\\cos\\theta$.',
      solution: '**Diketahui:**\n- Massa kotak $m = 10\\text{ kg}$\n- Sudut bidang miring $\\theta = 37^\\circ$ dengan $\\sin 37^\\circ = 0{,}6$ dan $\\cos 37^\\circ = 0{,}8$\n- Koefisien gesek statis $\\mu_s = 0{,}8$ dan kinetis $\\mu_k = 0{,}5$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n- Kotak diletakkan di atas bidang miring\n\n**Ditanya:** Besar gaya gesek yang bekerja pada kotak ($f$).\n\n**Langkah Penyelesaian:**\n1. Hitung komponen berat sejajar bidang miring yang cenderung menggerakkan kotak ke bawah:\n$$w_{\\parallel} = m g \\sin 37^\\circ = 10\\text{ kg} \\times 10\\text{ m/s}^2 \\times 0{,}6 = 60\\text{ N}$$\n2. Hitung gaya normal kotak terhadap bidang miring:\n$$N = m g \\cos 37^\\circ = 10\\text{ kg} \\times 10\\text{ m/s}^2 \\times 0{,}8 = 80\\text{ N}$$\n3. Hitung gaya gesek statis maksimum:\n$$f_{s,\\text{maks}} = \\mu_s N = 0{,}8 \\times 80\\text{ N} = 64\\text{ N}$$\n4. Bandingkan gaya penggerak dengan gesek statis maksimum. Karena $w_{\\parallel} = 60\\text{ N} < 64\\text{ N}$, kotak tidak bergerak. Pada keadaan diam, gaya gesek statis tepat mengimbangi komponen berat sejajar bidang:\n$$f_s = w_{\\parallel} = 60\\text{ N}$$\n\n**Kesimpulan:** Kotak tetap diam sehingga gaya gesek yang bekerja adalah gaya gesek statis sebesar $60\\text{ N}$, bukan nilai maksimum $64\\text{ N}$ dan bukan gaya gesek kinetis.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Balok A bermassa $4\\text{ kg}$ berada pada bidang miring licin bersudut $30^\\circ$ dan dihubungkan dengan tali melalui katrol licin tak bermassa ke balok B bermassa $6\\text{ kg}$ yang tergantung vertikal ($g = 10\\text{ m/s}^2$). Besar tegangan tali penghubung kedua balok saat sistem bergerak adalah...',
      options: ['20 N', '40 N', '36 N', '24 N'],
      answer: 'C',
      hint: 'Bandingkan berat balok B ($m_B g$) dengan komponen berat balok A sepanjang bidang ($m_A g\\sin 30^\\circ$) untuk menentukan arah gerak.',
      solution: '**Diketahui:**\n- Massa balok A di bidang miring licin $m_A = 4\\text{ kg}$, sudut $30^\\circ$\n- Massa balok B tergantung vertikal $m_B = 6\\text{ kg}$\n- Katrol licin tak bermassa\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Besar tegangan tali ($T$).\n\n**Langkah Penyelesaian:**\n1. Bandingkan gaya penggerak pada masing-masing balok. Berat balok B:\n$$w_B = m_B g = 6\\text{ kg} \\times 10\\text{ m/s}^2 = 60\\text{ N}$$\nKomponen berat balok A sepanjang bidang miring:\n$$w_{A,\\parallel} = m_A g \\sin 30^\\circ = 4\\text{ kg} \\times 10\\text{ m/s}^2 \\times 0{,}5 = 20\\text{ N}$$\nKarena $w_B > w_{A,\\parallel}$, balok B bergerak turun dan balok A bergerak naik sepanjang bidang miring.\n2. Hitung percepatan sistem:\n$$a = \\frac{w_B - w_{A,\\parallel}}{m_A + m_B} = \\frac{60\\text{ N} - 20\\text{ N}}{4\\text{ kg} + 6\\text{ kg}} = \\frac{40\\text{ N}}{10\\text{ kg}} = 4\\text{ m/s}^2$$\n3. Tinjau balok B yang bergerak turun:\n$$w_B - T = m_B a \\Rightarrow T = w_B - m_B a = 60\\text{ N} - 6\\text{ kg} \\times 4\\text{ m/s}^2 = 60\\text{ N} - 24\\text{ N} = 36\\text{ N}$$\nPemeriksaan pada balok A: $T - w_{A,\\parallel} = 36\\text{ N} - 20\\text{ N} = 16\\text{ N} = m_A a$.\n\n**Kesimpulan:** Sistem bergerak dengan percepatan $4\\text{ m/s}^2$ dan tegangan tali penghubung sebesar $36\\text{ N}$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah balok A bermassa $6\\text{ kg}$ berada di atas meja datar kasar ($\\mu_k = 0{,}25$) dan dihubungkan seutas tali melalui katrol licin di tepi meja ke beban B bermassa $4\\text{ kg}$ yang tergantung bebas ($g = 10\\text{ m/s}^2$). Percepatan sistem dan besar tegangan tali berturut-turut adalah...',
      options: [
        '2,5 m/s² dan 15 N',
        '2,5 m/s² dan 30 N',
        '4,0 m/s² dan 24 N',
        '1,5 m/s² dan 34 N'
      ],
      answer: 'B',
      hint: 'Gaya penggerak sistem adalah $w_B$, sedangkan gaya penghambatnya hanya gaya gesek pada balok A.',
      solution: '**Diketahui:**\n- Massa balok A di meja kasar $m_A = 6\\text{ kg}$\n- Koefisien gesek kinetis $\\mu_k = 0{,}25$\n- Massa beban B tergantung $m_B = 4\\text{ kg}$\n- Katrol licin, percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Percepatan sistem ($a$) dan tegangan tali ($T$).\n\n**Langkah Penyelesaian:**\n1. Hitung gaya penggerak sistem, yaitu berat beban B:\n$$w_B = m_B g = 4\\text{ kg} \\times 10\\text{ m/s}^2 = 40\\text{ N}$$\n2. Hitung gaya gesek kinetis yang menghambat balok A di meja:\n$$f_k = \\mu_k m_A g = 0{,}25 \\times 6\\text{ kg} \\times 10\\text{ m/s}^2 = 15\\text{ N}$$\n3. Hitung percepatan sistem dengan meninjau kedua benda bersama-sama:\n$$a = \\frac{w_B - f_k}{m_A + m_B} = \\frac{40\\text{ N} - 15\\text{ N}}{6\\text{ kg} + 4\\text{ kg}} = \\frac{25\\text{ N}}{10\\text{ kg}} = 2{,}5\\text{ m/s}^2$$\n4. Tinjau beban B yang bergerak turun:\n$$w_B - T = m_B a \\Rightarrow T = w_B - m_B a = 40\\text{ N} - 4\\text{ kg} \\times 2{,}5\\text{ m/s}^2 = 40\\text{ N} - 10\\text{ N} = 30\\text{ N}$$\n\n**Kesimpulan:** Percepatan sistem adalah $2{,}5\\text{ m/s}^2$ dan tegangan tali $30\\text{ N}$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah bola bermassa $0{,}5\\text{ kg}$ diikat pada ujung tali sepanjang $1\\text{ m}$ dan diputar dalam lintasan lingkaran vertikal ($g = 10\\text{ m/s}^2$). Saat melewati titik terendah, kelajuan bola adalah $6\\text{ m/s}$. Besar gaya tegangan tali pada saat itu adalah...',
      options: ['13 N', '18 N', '15 N', '23 N'],
      answer: 'D',
      hint: 'Di titik terendah, tegangan tali mengarah ke pusat (atas) dan berat ke bawah, sehingga $T - mg = mv^2/R$.',
      solution: '**Diketahui:**\n- Massa bola $m = 0{,}5\\text{ kg}$\n- Panjang tali $R = 1\\text{ m}$\n- Kelajuan bola di titik terendah $v = 6\\text{ m/s}$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n\n**Ditanya:** Besar gaya tegangan tali di titik terendah ($T$).\n\n**Langkah Penyelesaian:**\n1. Di titik terendah lintasan vertikal, tegangan tali $T$ mengarah ke atas menuju pusat lingkaran, sedangkan berat $mg$ mengarah ke bawah. Percepatan sentripetal mengarah ke atas:\n$$\\Sigma F_{\\text{radial}} = m \\frac{v^2}{R} \\Rightarrow T - m g = m \\frac{v^2}{R}$$\n2. Susun ulang untuk mencari tegangan tali:\n$$T = m g + m \\frac{v^2}{R}$$\n3. Substitusi nilai:\n$$T = 0{,}5\\text{ kg} \\times 10\\text{ m/s}^2 + \\frac{0{,}5\\text{ kg} \\times (6\\text{ m/s})^2}{1\\text{ m}} = 5\\text{ N} + 18\\text{ N} = 23\\text{ N}$$\n\n**Kesimpulan:** Pada titik terendah, tegangan tali harus menopang berat bola sekaligus menyediakan gaya sentripetal, sehingga besarnya $23\\text{ N}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Sebuah tikungan jalan tol dirancang miring dengan sudut kemiringan $37^\\circ$ ($\\tan 37^\\circ = 0{,}75$) dan jari-jari kelengkungan $R = 120\\text{ m}$ ($g = 10\\text{ m/s}^2$). Kelajuan aman kendaraan agar dapat berbelok lancar meskipun jalan sangat licin (tanpa mengandalkan gesekan) adalah...',
      options: ['30 m/s', '20 m/s', '25 m/s', '40 m/s'],
      answer: 'A',
      hint: 'Pada tikungan miring licin, komponen gaya normal $N\\sin\\theta$ menjadi gaya sentripetal dan $N\\cos\\theta = mg$.',
      solution: '**Diketahui:**\n- Sudut kemiringan tikungan $\\theta = 37^\\circ$ dengan $\\tan 37^\\circ = 0{,}75$\n- Jari-jari kelengkungan $R = 120\\text{ m}$\n- Percepatan gravitasi $g = 10\\text{ m/s}^2$\n- Tikungan dianggap licin sehingga hanya gaya normal yang berperan\n\n**Ditanya:** Kelajuan aman kendaraan ($v$).\n\n**Langkah Penyelesaian:**\n1. Pada tikungan miring licin, gaya normal $N$ memiliki komponen horizontal yang menjadi gaya sentripetal dan komponen vertikal yang mengimbangi berat:\n$$N \\sin\\theta = m \\frac{v^2}{R}$$\n$$N \\cos\\theta = m g$$\n2. Bagi kedua persamaan untuk menghilangkan $N$ dan $m$:\n$$\\tan\\theta = \\frac{v^2}{g R} \\Rightarrow v = \\sqrt{g R \\tan\\theta}$$\n3. Substitusi angka:\n$$v = \\sqrt{10\\text{ m/s}^2 \\times 120\\text{ m} \\times 0{,}75} = \\sqrt{900\\text{ m}^2/\\text{s}^2} = 30\\text{ m/s}$$\n\n**Kesimpulan:** Kelajuan aman kendaraan pada tikungan miring licin tersebut adalah $30\\text{ m/s}$.\n\nJawaban: **A**.'
    })
  ]
});
