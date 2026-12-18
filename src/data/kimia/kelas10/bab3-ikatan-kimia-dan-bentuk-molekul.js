import { bab, soal } from '../author.js';

export default bab({
  grade: 10,
  number: 3,
  slug: 'ikatan-kimia-dan-bentuk-molekul',
  title: 'Ikatan Kimia, Bentuk Molekul, dan Gaya Antarmolekul',
  element: 'Pemahaman Kimia: ikatan ion, kovalen, koordinasi, logam, teori VSEPR, kepolaran, dan gaya antarmolekul',
  summary: {
    overview: 'Atom-atom di alam berikatan untuk mencapai konfigurasi elektron stabil seperti gas mulia melalui serah terima ataupun pemakaian bersama pasangan elektron. Bab ini mengkaji pembentukan dan sifat fisis ikatan ion, kovalen (tunggal, rangkap, dan koordinasi), serta ikatan logam; penentuan geometri molekul dengan teori tolakan pasangan elektron kulit valensi (VSEPR) dan hibridisasi dasar; kepolaran ikatan dan molekul; serta pengaruh gaya antarmolekul terhadap titik didih dan kelarutan zat.',
    coreConcepts: [
      'Kestabilan Atom dan Ikatan Ion: Atom mencapai kestabilan dengan memenuhi kaidah duplet ($2$ elektron valensi seperti $\\text{He}$) atau oktet ($8$ elektron valensi), meski ada pengecualian seperti oktet tak lengkap ($\\text{BF}_3$, $\\text{BeCl}_2$) dan oktet berkembang ($\\text{PCl}_5$, $\\text{SF}_6$). Ikatan ion terjadi melalui transfer elektron dari logam pembentuk kation ke nonlogam pembentuk anion; kristal ionik bertitik leleh tinggi, rapuh, dan menghantarkan listrik hanya saat lelehan atau larutan.',
      'Ikatan Kovalen, Koordinasi, dan Ikatan Logam: Ikatan kovalen terbentuk dari pemakaian bersama satu atau lebih pasangan elektron antarnonlogam (tunggal, rangkap dua, atau rangkap tiga). Pada ikatan kovalen koordinasi, pasangan elektron ikatan berasal dari salah satu atom saja (seperti $\\text{NH}_3$ menyumbangkan PEB ke $\\text{H}^+$ pada $\\text{NH}_4^+$). Ikatan logam terjadi akibat gaya tarik antara kisi kation logam dan lautan elektron valensi yang terdelokalisasi bebas.',
      'Teori VSEPR dan Hibridisasi Dasar: Bentuk molekul ditentukan oleh jumlah pasangan elektron ikatan ($X$) dan pasangan elektron bebas ($E$) pada atom pusat melalui notasi $AX_nE_m$, dengan kekuatan tolakan $\\text{PEB--PEB} > \\text{PEB--PEI} > \\text{PEI--PEI}$. Dua domain menghasilkan bentuk linear ($sp$, $180^\\circ$); tiga domain menghasilkan trigonal planar ($sp^2$, $120^\\circ$) atau huruf V ($AX_2E$); empat domain ($sp^3$) menghasilkan tetrahedral ($AX_4$, $109{,}5^\\circ$), piramida trigonal ($AX_3E$, $\\approx 107^\\circ$), atau bengkok ($AX_2E_2$, $\\approx 104{,}5^\\circ$); lima dan enam domain menghasilkan bipiramida trigonal dan oktahedral.',
      'Kepolaran Ikatan dan Molekul: Ikatan kovalen bersifat polar bila terdapat perbedaan keelektronegatifan antara dua atom yang berikatan. Namun kepolaran molekul keseluruhan ditentukan oleh resultan vektor momen dipol: molekul simetris tanpa PEB seperti $\\text{CO}_2$, $\\text{BF}_3$, dan $\\text{CCl}_4$ bersifat nonpolar karena momen dipolnya saling meniadakan, sedangkan molekul asimetris seperti $\\text{NH}_3$, $\\text{H}_2\\text{O}$, dan $\\text{SO}_2$ bersifat polar.',
      'Gaya Antarmolekul dan Sifat Fisik Zat: Gaya antarmolekul meliputi gaya London (dispersi) yang dimiliki semua molekul dan menguat seiring bertambahnya $M_r$ serta luas permukaan kontak, gaya dipol–dipol antarmolekul polar, dan ikatan hidrogen antara atom $\\text{H}$ yang terikat pada atom sangat elektronegatif ($\\text{F}$, $\\text{O}$, atau $\\text{N}$) dengan pasangan elektron bebas atom $\\text{F}$, $\\text{O}$, atau $\\text{N}$ molekul lain. Semakin kuat gaya antarmolekul, semakin tinggi titik didih zat.'
    ],
    keyFormulas: [
      { label: 'Pasangan elektron bebas atom pusat', formula: '\\text{PEB} = \\dfrac{EV_{\\text{pusat}} - \\text{elektron ikatan} - \\text{muatan}}{2}' },
      { label: 'Total domain elektron & hibridisasi', formula: 'D = n_{\\text{PEI}} + m_{\\text{PEB}} \\quad (D=2\\!:\\,sp,\\; D=3\\!:\\,sp^2,\\; D=4\\!:\\,sp^3)' },
      { label: 'Urutan kekuatan tolakan VSEPR', formula: '\\text{PEB--PEB} > \\text{PEB--PEI} > \\text{PEI--PEI}' },
      { label: 'Urutan kekuatan gaya antarmolekul', formula: '\\text{Ikatan Hidrogen} > \\text{Dipol--Dipol} > \\text{Gaya London}' }
    ],
    workedExamples: [
      {
        title: 'Menentukan bentuk molekul dan kepolaran SO2',
        problem: 'Tentukan notasi VSEPR, bentuk molekul, dan kepolaran molekul $\\text{SO}_2$ ($_{16}\\text{S}$, $_{8}\\text{O}$).',
        solution: 'Atom pusat $\\text{S}$ memiliki $6$ elektron valensi. Dua atom $\\text{O}$ masing-masing memerlukan $2$ elektron untuk membentuk ikatan rangkap dua, sehingga terpakai $4$ elektron dari $\\text{S}$ ($2$ domain PEI) dan tersisa $6 - 4 = 2$ elektron atau $1$ PEB. Notasinya adalah $AX_2E$ ($3$ domain, hibridisasi $sp^2$) dengan bentuk **bengkok (huruf V)**. Karena asimetris akibat keberadaan PEB, momen dipol ikatan $\\text{S}=\\text{O}$ tidak saling meniadakan sehingga $\\text{SO}_2$ bersifat **polar**.'
      },
      {
        title: 'Membandingkan sudut ikatan CH4, NH3, dan H2O',
        problem: 'Ketiga molekul $\\text{CH}_4$, $\\text{NH}_3$, dan $\\text{H}_2\\text{O}$ memiliki $4$ domain elektron pada atom pusatnya. Mengapa sudut ikatan $\\text{H}_2\\text{O}$ paling kecil?',
        solution: '$\\text{CH}_4$ ($AX_4$) tidak memiliki PEB sehingga sudut tetrahedralnya simetris sebesar $109{,}5^\\circ$. $\\text{NH}_3$ ($AX_3E$) memiliki $1$ PEB yang menekan ketiga PEI menjadi sekitar $107^\\circ$. $\\text{H}_2\\text{O}$ ($AX_2E_2$) memiliki $2$ PEB dengan tolakan $\\text{PEB--PEB}$ paling kuat sehingga menekan kedua ikatan $\\text{O--H}$ hingga sudutnya mengecil menjadi sekitar $104{,}5^\\circ$.'
      },
      {
        title: 'Menjelaskan perbedaan titik didih H2O dan H2S',
        problem: 'Meskipun $M_r\\,\\text{H}_2\\text{S} = 34$ lebih besar daripada $M_r\\,\\text{H}_2\\text{O} = 18$, mengapa air mendidih pada $100^\\circ\\text{C}$ sedangkan $\\text{H}_2\\text{S}$ berwujud gas pada suhu ruang (titik didih $-60^\\circ\\text{C}$)?',
        solution: 'Pada $\\text{H}_2\\text{O}$, atom $\\text{H}$ berikatan langsung dengan atom $\\text{O}$ yang sangat elektronegatif dan berukuran kecil sehingga terbentuk **ikatan hidrogen** antarmolekul yang sangat kuat. Sebaliknya, antarmolekul $\\text{H}_2\\text{S}$ hanya terdapat gaya dipol–dipol dan gaya London yang jauh lebih lemah, sehingga energi untuk memisahkan molekul $\\text{H}_2\\text{O}$ jauh lebih besar.'
      }
    ],
    misconceptions: [
      'Mengira semua molekul yang memiliki ikatan kovalen polar pasti merupakan molekul polar; kenyataannya molekul simetris seperti $\\text{CO}_2$, $\\text{BF}_3$, dan $\\text{CCl}_4$ bersifat nonpolar karena vektor momen dipolnya saling meniadakan.',
      'Menyamakan ikatan hidrogen dengan ikatan kovalen $\\text{O--H}$ di dalam satu molekul air; ikatan hidrogen adalah gaya tarik antarmolekul (antar $\\text{H}$ dari satu molekul dengan PEB $\\text{F}/\\text{O}/\\text{N}$ molekul lain), bukan ikatan intramolekul.',
      'Mengira air mendidih karena ikatan kovalen $\\text{O--H}$ putus menjadi atom $\\text{H}$ dan $\\text{O}$; penguapan hanya memutus gaya antarmolekul (ikatan hidrogen), sedangkan molekul $\\text{H}_2\\text{O}$ tetap utuh.',
      'Menghitung ikatan rangkap dua sebagai $2$ domain elektron dalam teori VSEPR; ikatan tunggal, rangkap dua, maupun rangkap tiga antardua atom sama-sama dihitung sebagai **satu** domain PEI.'
    ],
    tutorTip: 'Selalu hitung PEB atom pusat sebelum menebak bentuk dan kepolaran molekul: hampir semua molekul biner $AX_n$ dengan $0$ PEB (seperti linear $AX_2$, segitiga datar $AX_3$, tetrahedral $AX_4$, bipiramida trigonal $AX_5$, oktahedral $AX_6$) bersifat simetris dan nonpolar!'
  },
  questions: [
    soal({
      level: 'Dasar',
      q: 'Unsur magnesium ($_{12}\\text{Mg}$) bereaksi dengan unsur klorin ($_{17}\\text{Cl}$) membentuk senyawa stabil. Jenis ikatan yang terbentuk beserta rumus kimia senyawanya adalah...',
      options: [
        'ikatan ion dengan rumus $\\text{MgCl}_2$',
        'ikatan kovalen polar dengan rumus $\\text{MgCl}$',
        'ikatan ion dengan rumus $\\text{Mg}_2\\text{Cl}$',
        'ikatan kovalen koordinasi dengan rumus $\\text{MgCl}_2$'
      ],
      answer: 'A',
      hint: 'Tentukan muatan ion stabil masing-masing dari konfigurasi elektronnya ($_{12}\\text{Mg}$ golongan IIA, $_{17}\\text{Cl}$ golongan VIIA).',
      solution: '**Diketahui:** Unsur $_{12}\\text{Mg}$ dan $_{17}\\text{Cl}$.\n\n**Langkah Penyelesaian:**\n1. Konfigurasi $_{12}\\text{Mg}$: $2, 8, 2$, cenderung melepas $2$ elektron membentuk kation $\\text{Mg}^{2+}$.\n2. Konfigurasi $_{17}\\text{Cl}$: $2, 8, 7$, cenderung menangkap $1$ elektron membentuk anion $\\text{Cl}^-$.\n3. Ikatan yang terbentuk adalah ikatan ion melalui serah terima elektron. Agar muatan netral, satu ion $\\text{Mg}^{2+}$ membutuhkan dua ion $\\text{Cl}^-$, sehingga rumus senyawanya $\\text{MgCl}_2$.\n\n**Kesimpulan:** Ikatan yang terbentuk adalah ikatan ion dengan rumus $\\text{MgCl}_2$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Kristal garam dapur ($\\text{NaCl}$) pada suhu ruang berwujud padat dan tidak menghantarkan arus listrik, tetapi saat dilelehkan atau dilarutkan dalam air dapat menghantarkan listrik dengan baik. Hal ini terjadi karena...',
      options: [
        'pada fase padat $\\text{NaCl}$ bersifat kovalen nonpolar sehingga tidak bermuatan',
        'pelarut air memecah ikatan kovalen $\\text{NaCl}$ menjadi elektron bebas',
        'lelehan dan larutan $\\text{NaCl}$ melepaskan lautan elektron seperti logam',
        'pada fase padat ion $\\text{Na}^+$ dan $\\text{Cl}^-$ terikat kaku di kisi kristal, sedangkan dalam lelehan atau larutan ion-ionnya bergerak bebas'
      ],
      answer: 'D',
      hint: 'Arus listrik dalam senyawa ionik dibawa oleh ion positif dan negatif yang dapat berpindah posisi.',
      solution: '**Konsep:** Zat dapat menghantarkan listrik jika terdapat partikel bermuatan (ion atau elektron) yang bergerak bebas.\n\n**Analisis:** Dalam kristal padat $\\text{NaCl}$, ion $\\text{Na}^+$ dan $\\text{Cl}^-$ terikat kaku pada kisi kristal sehingga tidak dapat berpindah dan tidak menghantarkan listrik. Saat dilelehkan atau dilarutkan dalam air, energi panas atau interaksi dengan air memutus sebagian ikatan ionik dalam kisi, sehingga ion-ion tersebut dapat bergerak bebas dan membawa muatan listrik. $\\text{NaCl}$ bukan senyawa kovalen, dan penghantaran listriknya tidak melalui lautan elektron seperti logam.\n\n**Kesimpulan:** Perbedaan daya hantar listrik $\\text{NaCl}$ padat, lelehan, dan larutan disebabkan ion-ion hanya bebas bergerak pada fase lelehan atau larutan.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Logam tembaga mudah dibentuk menjadi kawat dan dapat menghantarkan panas serta listrik dengan sangat baik, berbeda dengan kristal ionik yang rapuh saat dipukul. Sifat khas logam tersebut dijelaskan oleh model ikatan logam sebagai...',
      options: [
        'ikatan kovalen terarah yang sangat kaku di antara atom-atom tembaga',
        'gaya tarik elektrostatik antara kisi kation logam dan lautan elektron valensi yang terdelokalisasi bebas',
        'gaya dipol–dipol sementara di antara molekul-molekul diatomik tembaga',
        'serah terima elektron antarsesama atom tembaga membentuk anion dan kation tetap'
      ],
      answer: 'B',
      hint: 'Ketika lapisan kation logam bergeser akibat pukulan, elektron valensi yang bergerak bebas tetap menjaga gaya tarik antaratom.',
      solution: '**Konsep:** Ikatan logam terbentuk dari gaya tarik elektrostatik antara kation-kation logam yang tersusun dalam kisi dengan lautan elektron valensi yang terdelokalisasi.\n\n**Analisis:** Elektron valensi logam tidak terikat pada satu atom tertentu, melainkan bergerak bebas di seluruh kristal sebagai lautan elektron. Lautan elektron ini menghantarkan listrik dan panas dengan baik. Ketika logam ditempa, lapisan kation dapat bergeser tanpa saling menolak karena tetap diselimuti elektron bebas, sehingga logam mudah dibentuk dan tidak rapuh seperti kristal ionik. Model ini bukan ikatan kovalen terarah maupun gaya dipol–dipol.\n\n**Kesimpulan:** Sifat khas logam dijelaskan oleh gaya tarik elektrostatik antara kisi kation logam dan lautan elektron valensi yang terdelokalisasi.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Pada pembentukan molekul gas nitrogen ($\\text{N}_2$, nomor atom $\\text{N} = 7$), dua atom nitrogen saling berbagi pasangan elektron agar masing-masing memenuhi kaidah oktet. Jenis ikatan kovalen di dalam molekul $\\text{N}_2$ adalah...',
      options: [
        'ikatan kovalen tunggal',
        'ikatan kovalen rangkap dua',
        'ikatan kovalen rangkap tiga',
        'ikatan kovalen koordinasi'
      ],
      answer: 'C',
      hint: 'Atom nitrogen memiliki $5$ elektron valensi sehingga masing-masing membutuhkan $3$ elektron tambahan untuk mencapai $8$.',
      solution: '**Diketahui:** Atom $\\text{N}$ memiliki nomor atom $7$ sehingga elektron valensinya $5$; molekul $\\text{N}_2$ harus memenuhi kaidah oktet.\n\n**Langkah Penyelesaian:**\n1. Setiap atom $\\text{N}$ membutuhkan $3$ elektron lagi untuk mencapai oktet ($8$ elektron).\n2. Dua atom $\\text{N}$ saling berbagi $3$ pasangan elektron, sehingga masing-masing atom memiliki $5 + 3 = 8$ elektron.\n3. Pemakaian bersama $3$ pasangan elektron membentuk ikatan kovalen rangkap tiga, ditulis $\\text{N} \\equiv \\text{N}$.\n\n**Kesimpulan:** Ikatan kovalen dalam molekul $\\text{N}_2$ adalah ikatan kovalen rangkap tiga.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Dasar',
      q: 'Di antara senyawa hidrida golongan VIIA ($\\text{HF}$, $\\text{HCl}$, $\\text{HBr}$, dan $\\text{HI}$), $\\text{HF}$ memiliki titik didih paling tinggi ($19{,}5^\\circ\\text{C}$) meskipun massa molekul relatifnya paling kecil. Penyebab utama tingginya titik didih $\\text{HF}$ adalah...',
      options: [
        'adanya ikatan hidrogen antarmolekul $\\text{HF}$ yang sangat kuat',
        'ikatan kovalen intramolekul $\\text{H--F}$ lebih mudah putus saat dipanaskan',
        'molekul $\\text{HF}$ memiliki gaya London paling kuat karena jari-jari $\\text{F}$ terkecil',
        'senyawa $\\text{HF}$ berwujud kristal ionik pada suhu kamar'
      ],
      answer: 'A',
      hint: 'Ikatan hidrogen terjadi pada molekul yang memiliki atom $\\text{H}$ terikat langsung pada $\\text{F}$, $\\text{O}$, atau $\\text{N}$.',
      solution: '**Konsep:** Ikatan hidrogen adalah gaya antarmolekul yang kuat antara atom $\\text{H}$ yang terikat pada atom sangat elektronegatif dan kecil ($\\text{F}$, $\\text{O}$, atau $\\text{N}$) dengan pasangan elektron bebas atom elektronegatif pada molekul lain.\n\n**Analisis:** Dalam $\\text{HF}$, atom $\\text{F}$ sangat elektronegatif dan berukuran kecil, sehingga molekul $\\text{HF}$ sangat polar dan atom $\\text{H}$ yang terikat pada $\\text{F}$ dapat membentuk ikatan hidrogen antarmolekul yang kuat. Ikatan hidrogen ini jauh lebih kuat daripada gaya dipol–dipol dan gaya London pada $\\text{HCl}$, $\\text{HBr}$, dan $\\text{HI}$. Meskipun $M_r$ $\\text{HF}$ paling kecil, ikatan hidrogen yang kuat menyebabkan titik didihnya paling tinggi. $\\text{HF}$ juga berwujud molekul kovalen, bukan kristal ionik.\n\n**Kesimpulan:** Titik didih $\\text{HF}$ paling tinggi karena adanya ikatan hidrogen antarmolekul yang sangat kuat.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Ion amonium ($\\text{NH}_4^+$) terbentuk ketika molekul amonia ($\\text{NH}_3$) bereaksi dengan ion $\\text{H}^+$ ($\\text{NH}_3 + \\text{H}^+ \\longrightarrow \\text{NH}_4^+$). Jumlah ikatan kovalen biasa dan ikatan kovalen koordinasi dalam satu ion $\\text{NH}_4^+$ berturut-turut adalah...',
      options: [
        '4 ikatan kovalen biasa dan 0 ikatan kovalen koordinasi',
        '2 ikatan kovalen biasa dan 2 ikatan kovalen koordinasi',
        '3 ikatan kovalen biasa dan 1 ikatan kovalen koordinasi',
        '1 ikatan kovalen biasa dan 3 ikatan kovalen koordinasi'
      ],
      answer: 'C',
      hint: 'Periksa sumber elektron pembentuk ikatan antara $\\text{N}$ pada $\\text{NH}_3$ dan keempat atom $\\text{H}$ di sekitarnya.',
      solution: '**Diketahui:** Pembentukan ion amonium menurut reaksi $\\text{NH}_3 + \\text{H}^+ \\longrightarrow \\text{NH}_4^+$.\n\n**Langkah Penyelesaian:**\n1. Atom $\\text{N}$ memiliki $5$ elektron valensi dan membentuk $3$ ikatan kovalen tunggal dengan $3$ atom $\\text{H}$ (masing-masing menyumbang $1$ elektron), sehingga tersisa $1$ pasangan elektron bebas.\n2. Ion $\\text{H}^+$ tidak memiliki elektron. Pasangan elektron bebas dari $\\text{N}$ disumbangkan seluruhnya untuk berikatan dengan orbital kosong $\\text{H}^+$.\n3. Ikatan yang terbentuk dari sumbangan pasangan elektron oleh satu atom saja disebut ikatan kovalen koordinasi. Jadi dalam $\\text{NH}_4^+$ terdapat $3$ ikatan kovalen biasa dan $1$ ikatan kovalen koordinasi.\n\n**Kesimpulan:** Jumlah ikatan kovalen biasa dan ikatan kovalen koordinasi berturut-turut adalah $3$ dan $1$.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Atom pusat belerang ($_{16}\\text{S}$) berikatan kovalen dengan empat atom fluorin ($_{9}\\text{F}$) membentuk molekul $\\text{SF}_4$. Berdasarkan teori VSEPR, tipe domain elektron dan bentuk molekul $\\text{SF}_4$ berturut-turut adalah...',
      options: [
        '$AX_4$, tetrahedral',
        '$AX_4E_2$, segiempat planar',
        '$AX_4E$, piramida trigonal',
        '$AX_4E$, jungkat-jungkit (seesaw)'
      ],
      answer: 'D',
      hint: 'Hitung sisa pasangan elektron bebas atom $\\text{S}$ setelah $4$ dari $6$ elektron valensinya dipakai mengikat $4$ atom $\\text{F}$.',
      solution: '**Diketahui:** Atom pusat $_{16}\\text{S}$ memiliki $6$ elektron valensi dan berikatan dengan $4$ atom $\\text{F}$.\n\n**Langkah Penyelesaian:**\n1. Empat elektron valensi $\\text{S}$ dipakai membentuk $4$ ikatan tunggal dengan $4$ atom $\\text{F}$, sehingga terbentuk $4$ PEI.\n2. Sisa elektron valensi $= 6 - 4 = 2$ elektron, yang menjadi $1$ pasangan elektron bebas (PEB).\n3. Jumlah domain elektron $= 4 + 1 = 5$, dengan notasi VSEPR $AX_4E$. Susunan lima domain adalah bipiramida trigonal; satu PEB menempati posisi ekuatorial sehingga bentuk molekulnya jungkat-jungkit (seesaw).\n\n**Kesimpulan:** Tipe domain elektron $\\text{SF}_4$ adalah $AX_4E$ dan bentuk molekulnya jungkat-jungkit (seesaw).\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Di antara pasangan molekul berikut, manakah yang ikatan antaratomnya bersifat kovalen polar tetapi secara keseluruhan molekulnya bersifat **nonpolar**?',
      options: [
        '$\\text{CO}_2$ dan $\\text{CCl}_4$',
        '$\\text{NH}_3$ dan $\\text{H}_2\\text{O}$',
        '$\\text{CO}_2$ dan $\\text{NH}_3$',
        '$\\text{CCl}_4$ dan $\\text{HCl}$'
      ],
      answer: 'A',
      hint: 'Pilih pasangan molekul dengan bentuk geometri simetris dan tidak memiliki PEB pada atom pusat.',
      solution: '**Konsep:** Molekul dengan ikatan polar dapat bersifat nonpolar jika bentuk geometrinya simetris sehingga resultan momen dipolnya nol.\n\n**Analisis:** $\\text{CO}_2$ memiliki dua ikatan polar $\\text{C=O}$ yang tersusun linear $180^\\circ$ ($AX_2$), sehingga kedua dipol saling meniadakan. $\\text{CCl}_4$ memiliki empat ikatan polar $\\text{C--Cl}$ yang tersusun tetrahedral simetris ($AX_4$), sehingga resultan dipolnya juga nol. Keduanya nonpolar secara keseluruhan. Sebaliknya $\\text{NH}_3$ (piramida trigonal), $\\text{H}_2\\text{O}$ (bengkok), dan $\\text{HCl}$ (linear dua atom) tidak simetris atau memiliki dipol yang tidak saling meniadakan sehingga bersifat polar.\n\n**Kesimpulan:** Pasangan molekul yang berikatan polar tetapi molekulnya nonpolar adalah $\\text{CO}_2$ dan $\\text{CCl}_4$.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Meskipun kaidah oktet menjadi acuan kestabilan molekul, beberapa senyawa mengalami penyimpangan. Molekul berikut yang atom pusatnya mengalami **oktet tak lengkap** (kurang dari $8$ elektron di sekitar atom pusat) adalah...',
      options: [
        '$\\text{PCl}_5$',
        '$\\text{BF}_3$',
        '$\\text{SF}_6$',
        '$\\text{CH}_4$'
      ],
      answer: 'B',
      hint: 'Hitung jumlah elektron di sekitar atom pusat tiap molekul pada struktur Lewisnya.',
      solution: '**Konsep:** Oktet tak lengkap terjadi jika atom pusat hanya dikelilingi kurang dari $8$ elektron pada struktur Lewis.\n\n**Analisis:** Atom boron ($_{5}\\text{B}$) memiliki $3$ elektron valensi, sehingga dalam $\\text{BF}_3$ hanya terbentuk $3$ ikatan tunggal. Jumlah elektron di sekitar atom pusat $\\text{B}$ adalah $3 \\times 2 = 6$ elektron, kurang dari oktet. Sebaliknya $\\text{PCl}_5$ memiliki $10$ elektron di sekitar $\\text{P}$ dan $\\text{SF}_6$ memiliki $12$ elektron di sekitar $\\text{S}$ (oktet berkembang), sedangkan $\\text{CH}_4$ memiliki $8$ elektron di sekitar $\\text{C}$ (oktet lengkap).\n\n**Kesimpulan:** Molekul yang atom pusatnya mengalami oktet tak lengkap adalah $\\text{BF}_3$.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Sedang',
      q: 'Molekul $\\text{CH}_4$, $\\text{NH}_3$, dan $\\text{H}_2\\text{O}$ semuanya memiliki $4$ domain elektron pada atom pusatnya, namun sudut ikatan $\\text{H--X--H}$ berturut-turut menyusut dari $109{,}5^\\circ$ menjadi $107^\\circ$ dan $104{,}5^\\circ$. Penurunan sudut ikatan ini disebabkan oleh...',
      options: [
        'penurunan keelektronegatifan dari $\\text{C}$ ke $\\text{N}$ lalu ke $\\text{O}$',
        'bertambahnya jari-jari atom pusat sehingga ikatan makin panjang',
        'perubahan hibridisasi atom pusat dari $sp^3$ ke $sp^2$ lalu $sp$',
        'bertambahnya jumlah PEB atom pusat karena tolakan $\\text{PEB--PEB} > \\text{PEB--PEI} > \\text{PEI--PEI}$'
      ],
      answer: 'D',
      hint: 'Bandingkan jumlah pasangan elektron bebas pada $\\text{CH}_4$ ($0$), $\\text{NH}_3$ ($1$), dan $\\text{H}_2\\text{O}$ ($2$).',
      solution: '**Konsep:** Pasangan elektron bebas (PEB) menempati ruang lebih lebar dan menimbulkan tolakan lebih besar daripada pasangan elektron ikatan (PEI), dengan urutan tolakan $\\text{PEB--PEB} > \\text{PEB--PEI} > \\text{PEI--PEI}$.\n\n**Analisis:** $\\text{CH}_4$ memiliki $4$ PEI dan $0$ PEB sehingga sudut ikatannya $109{,}5^\\circ$ (tetrahedral). $\\text{NH}_3$ memiliki $3$ PEI dan $1$ PEB; tolakan PEB mendesak ketiga ikatan $\\text{N--H}$ sehingga sudutnya menyusut menjadi $107^\\circ$ (piramida trigonal). $\\text{H}_2\\text{O}$ memiliki $2$ PEI dan $2$ PEB; dua PEB menekan kedua ikatan $\\text{O--H}$ lebih kuat sehingga sudutnya menyusut menjadi $104{,}5^\\circ$ (bengkok). Semua atom pusat tetap berhibridisasi $sp^3$; penyebab penyempitan sudut adalah bertambahnya jumlah PEB.\n\n**Kesimpulan:** Penurunan sudut ikatan disebabkan bertambahnya jumlah PEB atom pusat karena tolakan $\\text{PEB--PEB} > \\text{PEB--PEI} > \\text{PEI--PEI}$.\n\nJawaban: **D**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Unsur $\\text{A}$ memiliki konfigurasi elektron $1s^2\\,2s^2\\,2p^1$ dan unsur $\\text{B}$ memiliki konfigurasi $1s^2\\,2s^2\\,2p^5$. Jika kedua unsur membentuk senyawa kovalen $\\text{AB}_3$, hibridisasi atom pusat $\\text{A}$, bentuk molekul, dan kepolaran molekul $\\text{AB}_3$ berturut-turut adalah...',
      options: [
        '$sp^3$, piramida trigonal, dan polar',
        '$sp^2$, bengkok, dan polar',
        '$sp^2$, segitiga datar (trigonal planar), dan nonpolar',
        '$sp^3$, tetrahedral, dan nonpolar'
      ],
      answer: 'C',
      hint: 'Tentukan jumlah elektron valensi $\\text{A}$ ($3$) dan $\\text{B}$ ($7$), lalu tentukan PEI dan PEB pada $\\text{AB}_3$.',
      solution: '**Diketahui:** Unsur $\\text{A}$ memiliki konfigurasi $1s^2\\,2s^2\\,2p^1$ ($_{5}\\text{B}$, $3$ elektron valensi); unsur $\\text{B}$ memiliki konfigurasi $1s^2\\,2s^2\\,2p^5$ ($_{9}\\text{F}$, $7$ elektron valensi).\n\n**Langkah Penyelesaian:**\n1. Atom pusat $\\text{A}$ memiliki $3$ elektron valensi dan membentuk $3$ ikatan kovalen tunggal dengan $3$ atom $\\text{B}$ (masing-masing $\\text{B}$ membutuhkan $1$ elektron), sehingga terdapat $3$ PEI dan $0$ PEB.\n2. Notasi VSEPR $AX_3$ dengan $3$ domain elektron, sehingga atom pusat berhibridisasi $sp^2$.\n3. Bentuk molekulnya segitiga datar (trigonal planar) yang simetris; ikatan $\\text{A--B}$ polar, tetapi ketiga dipolnya saling meniadakan sehingga molekul bersifat nonpolar.\n\n**Kesimpulan:** Hibridisasi $sp^2$, bentuk segitiga datar (trigonal planar), dan molekul bersifat nonpolar.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Diketahui tiga senyawa organik dengan massa molekul relatif berdekatan: neopentana ($M_r = 72$, rantai bercabang bulat), $n$-pentana ($M_r = 72$, rantai lurus), dan $1$-butanol ($M_r = 74$, memiliki gugus $-\\text{OH}$). Urutan titik didih ketiga senyawa dari yang paling rendah ke paling tinggi beserta penjelasannya adalah...',
      options: [
        'neopentana $< n$-pentana $< 1$-butanol, karena luas permukaan kontak gaya London $n$-pentana lebih besar daripada neopentana dan $1$-butanol memiliki ikatan hidrogen',
        '$n$-pentana $<$ neopentana $< 1$-butanol, karena percabangan pada neopentana memperkuat gaya tarik antarinti karbon',
        '$1$-butanol $<$ neopentana $< n$-pentana, karena gugus $-\\text{OH}$ bersifat polar sehingga melemahkan gaya dispersi London',
        'neopentana $< 1$-butanol $< n$-pentana, karena rantai karbon lurus selalu mengalahkan ikatan hidrogen'
      ],
      answer: 'A',
      hint: 'Pada dua senyawa nonpolar berisomer, rantai lurus memiliki luas bidang kontak antarmolekul lebih besar dibandingkan rantai bercabang.',
      solution: '**Konsep:** Titik didih zat molekuler ditentukan oleh kekuatan gaya antarmolekul; gaya London makin kuat jika massa molekul besar dan luas permukaan kontak besar, sedangkan ikatan hidrogen jauh lebih kuat.\n\n**Analisis:** Neopentana dan $n$-pentana sama-sama nonpolar dengan $M_r = 72$, sehingga interaksinya hanya gaya London. Molekul $n$-pentana berantai lurus dan memanjang sehingga luas permukaan kontaknya lebih besar daripada neopentana yang berbentuk bulat bercabang; gaya London $n$-pentana lebih kuat sehingga titik didihnya lebih tinggi. $1$-butanol ($M_r = 74$) memiliki gugus $-\\text{OH}$ yang membentuk ikatan hidrogen antarmolekul, sehingga titik didihnya paling tinggi meskipun massanya hanya sedikit lebih besar.\n\n**Kesimpulan:** Urutan titik didih dari terendah ke tertinggi adalah neopentana < $n$-pentana < $1$-butanol.\n\nJawaban: **A**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Data sifat fisik tiga zat padat $\\text{P}$, $\\text{Q}$, dan $\\text{R}$ diperoleh dari percobaan laboratorium sebagai berikut: Zat $\\text{P}$ bertitik leleh $801^\\circ\\text{C}$, rapuh, padatan tidak menghantarkan listrik tetapi lelehannya menghantarkan listrik; Zat $\\text{Q}$ bertitik leleh $115^\\circ\\text{C}$, tidak menghantarkan listrik baik padat maupun leleh, serta larut dalam $\\text{CCl}_4$; Zat $\\text{R}$ bertitik leleh $1.085^\\circ\\text{C}$, dapat ditempa, dan menghantarkan listrik dalam wujud padat maupun lelehan. Jenis ikatan dalam zat $\\text{P}$, $\\text{Q}$, dan $\\text{R}$ berturut-turut adalah...',
      options: [
        'kovalen nonpolar, ionik, dan logam',
        'ionik, kovalen nonpolar, dan logam',
        'logam, kovalen polar, dan ionik',
        'ionik, logam, dan kovalen raksasa'
      ],
      answer: 'B',
      hint: 'Cocokkan ciri daya hantar listrik padat vs lelehan, kelenturan/kerapuhan, serta kelarutan dalam pelarut nonpolar.',
      solution: '**Konsep:** Jenis ikatan dapat diidentifikasi dari daya hantar listrik padat dan lelehan, sifat mekanis (rapuh atau ditempa), titik leleh, serta kelarutan.\n\n**Analisis:** Zat $\\text{P}$ bertitik leleh tinggi ($801^\\circ\\text{C}$), rapuh, tidak menghantarkan listrik saat padat tetapi lelehannya menghantarkan listrik. Ini ciri senyawa ionik karena ionnya terkunci dalam kisi padat dan bebas bergerak saat meleleh. Zat $\\text{Q}$ bertitik leleh rendah ($115^\\circ\\text{C}$), tidak menghantarkan listrik dalam fase padat maupun leleh, dan larut dalam pelarut nonpolar $\\text{CCl}_4$. Ini ciri kristal molekuler kovalen nonpolar dengan gaya antarmolekul lemah. Zat $\\text{R}$ bertitik leleh sangat tinggi ($1.085^\\circ\\text{C}$), dapat ditempa, dan menghantarkan listrik dalam wujud padat maupun lelehan. Ini ciri ikatan logam dengan lautan elektron bebas.\n\n**Kesimpulan:** Zat $\\text{P}$, $\\text{Q}$, dan $\\text{R}$ berturut-turut berikatan ionik, kovalen nonpolar, dan logam.\n\nJawaban: **B**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Molekul $\\text{CO}_2$ dan $\\text{SO}_2$ sama-sama memiliki rumus tipe $\\text{XO}_2$, namun $\\text{CO}_2$ bersifat nonpolar sedangkan $\\text{SO}_2$ bersifat polar. Penjelasan struktur dan geometri yang paling tepat untuk perbedaan tersebut adalah...',
      options: [
        'ikatan $\\text{C=O}$ bersifat nonpolar karena selisih elektronegatifitasnya nol, sedangkan ikatan $\\text{S=O}$ bersifat polar',
        'atom pusat $\\text{C}$ memiliki $1$ PEB yang menghasilkan bentuk linear simetris, sedangkan $\\text{S}$ memiliki $2$ PEB',
        'pada $\\text{CO}_2$ atom pusat $\\text{C}$ tidak memiliki PEB ($AX_2$, linear $180^\\circ$) sehingga dipolnya saling meniadakan, sedangkan pada $\\text{SO}_2$ atom pusat $\\text{S}$ memiliki $1$ PEB ($AX_2E$, bengkok) sehingga dipolnya tidak saling meniadakan',
        'molekul $\\text{SO}_2$ berbentuk bipiramida trigonal sedangkan $\\text{CO}_2$ berbentuk tetrahedral simetris'
      ],
      answer: 'C',
      hint: 'Bandingkan jumlah elektron valensi atom pusat $\\text{C}$ ($4$) dan $\\text{S}$ ($6$) saat keduanya membentuk dua ikatan rangkap ke atom $\\text{O}$.',
      solution: '**Konsep:** Kepolaran molekul ditentukan oleh kepolaran ikatan dan bentuk geometri, yaitu ada tidaknya PEB pada atom pusat.\n\n**Analisis:** Atom pusat $\\text{C}$ memiliki $4$ elektron valensi dan pada $\\text{CO}_2$ seluruhnya dipakai untuk membentuk dua ikatan rangkap $\\text{C=O}$, sehingga tidak ada PEB. Notasi VSEPR-nya $AX_2$ dengan bentuk linear ($180^\\circ$); dua dipol ikatan sama besar dan berlawanan arah sehingga saling meniadakan dan molekulnya nonpolar. Atom pusat $\\text{S}$ memiliki $6$ elektron valensi; setelah membentuk dua ikatan dengan dua atom $\\text{O}$, tersisa $2$ elektron atau $1$ PEB. Notasi VSEPR-nya $AX_2E$ dengan bentuk bengkok, sehingga kedua dipol tidak saling meniadakan dan molekulnya polar. Pernyataan bahwa $\\text{C=O}$ nonpolar atau $\\text{SO}_2$ berbentuk bipiramida tidak tepat.\n\n**Kesimpulan:** $\\text{CO}_2$ nonpolar karena $AX_2$ linear dengan dipol saling meniadakan, sedangkan $\\text{SO}_2$ polar karena $AX_2E$ bengkok dengan resultan dipol tidak nol.\n\nJawaban: **C**.'
    }),
    soal({
      level: 'Tantangan',
      q: 'Unsur $\\text{X}$ ($Z = 15$) dapat bereaksi dengan unsur $\\text{Y}$ ($Z = 17$) membentuk molekul $\\text{XY}_3$ maupun $\\text{XY}_5$ apabila gas $\\text{Y}_2$ berlebih. Perbandingan tipe VSEPR, bentuk molekul, dan sifat kepolaran antara $\\text{XY}_3$ dan $\\text{XY}_5$ berturut-turut adalah...',
      options: [
        '$\\text{XY}_3$: $AX_3$, trigonal planar, nonpolar; $\\text{XY}_5$: $AX_5$, segiempat piramida, polar',
        '$\\text{XY}_3$: $AX_3E$, piramida trigonal, nonpolar; $\\text{XY}_5$: $AX_5E$, oktahedral, polar',
        '$\\text{XY}_3$: $AX_3$, tetrahedral, polar; $\\text{XY}_5$: $AX_5$, oktahedral, nonpolar',
        '$\\text{XY}_3$: $AX_3E$, piramida trigonal, polar; $\\text{XY}_5$: $AX_5$, bipiramida trigonal, nonpolar'
      ],
      answer: 'D',
      hint: 'Unsur $\\text{X}$ ($_{15}\\text{P}$) memiliki $5$ elektron valensi dan unsur $\\text{Y}$ ($_{17}\\text{Cl}$) memiliki $7$ elektron valensi.',
      solution: '**Diketahui:** Unsur $\\text{X}$ ($Z = 15$, yaitu $\\text{P}$) memiliki $5$ elektron valensi dan unsur $\\text{Y}$ ($Z = 17$, yaitu $\\text{Cl}$) memiliki $7$ elektron valensi; terbentuk senyawa $\\text{XY}_3$ dan $\\text{XY}_5$.\n\n**Langkah Penyelesaian:**\n1. Pada $\\text{XY}_3$ ($\\text{PCl}_3$): atom pusat $\\text{P}$ memakai $3$ elektron valensi untuk membentuk $3$ ikatan tunggal dengan $3$ atom $\\text{Cl}$ (3 PEI) dan menyisakan $2$ elektron atau $1$ PEB. Notasi VSEPR $AX_3E$ dengan bentuk piramida trigonal; dipol tidak saling meniadakan sehingga polar.\n2. Pada $\\text{XY}_5$ ($\\text{PCl}_5$): atom pusat $\\text{P}$ memakai seluruh $5$ elektron valensinya untuk membentuk $5$ ikatan tunggal dengan $5$ atom $\\text{Cl}$ (5 PEI dan $0$ PEB). Notasi VSEPR $AX_5$ dengan bentuk bipiramida trigonal yang simetris sehingga nonpolar.\n\n**Kesimpulan:** $\\text{XY}_3$ bertipe $AX_3E$, piramida trigonal, polar; $\\text{XY}_5$ bertipe $AX_5$, bipiramida trigonal, nonpolar.\n\nJawaban: **D**.'
    })
  ]
});
