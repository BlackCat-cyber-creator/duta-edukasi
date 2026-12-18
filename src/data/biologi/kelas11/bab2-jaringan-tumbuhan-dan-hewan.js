import { bab, dasar, sedang, tantangan } from '../author.js';

export default bab({
  grade: 11,
  number: 2,
  slug: 'jaringan-tumbuhan-dan-hewan',
  title: 'Struktur dan Fungsi Jaringan Tumbuhan serta Hewan',
  element: 'Pemahaman Biologi: meristem, parenkim, xilem-floem, anatomi daun-batang-akar, serta jaringan epitel, ikat, otot, dan saraf',
  summary: {
    overview: 'Jaringan adalah kumpulan sel sejenis yang bekerja sama menjalankan fungsi tertentu. Bab ini membahas jaringan meristem dan jaringan dewasa tumbuhan (epidermis, parenkim, kolenkim, sklerenkim, xilem, floem), anatomi akar, batang, dan daun, serta empat jenis jaringan hewan: epitel, ikat, otot, dan saraf, lengkap dengan hubungan struktur dan fungsinya dan cara menghitung indeks stomata serta laju transpirasi.',
    coreConcepts: [
      'Jaringan Meristem: Meristem apikal terletak di ujung akar dan batang serta menyebabkan pertumbuhan primer (memanjang). Meristem lateral (kambium vaskular dan kambium gabus) menyebabkan pertumbuhan sekunder (membesar) pada dikotil dan gymnospermae. Meristem interkalar berada di pangkal ruas, khas pada rumput dan monokotil.',
      'Jaringan Dewasa Tumbuhan: Epidermis melindungi dan memiliki kutikula, stomata, serta trikoma. Parenkim berdinding tipis dan berfungsi untuk fotosintesis, penyimpanan, dan sekresi. Kolenkim hidup dengan dinding selulosa menebal tidak merata untuk menyokong organ muda, sedangkan sklerenkim (serat dan sklereid) berdinding tebal berlignin, bersifat mati, dan memberi kekuatan.',
      'Jaringan Pengangkut: Xilem (trakea dan trakeid) tersusun atas sel mati berlignin yang mengangkut air dan mineral dari akar ke daun melalui kohesi, adhesi, dan tarikan transpirasi. Floem (tabung tapis dan sel pengiring) adalah sel hidup yang mengangkut hasil fotosintesis, terutama sukrosa, ke seluruh bagian tumbuhan.',
      'Anatomi Akar, Batang, dan Daun: Akar memiliki epidermis berbulu akar, korteks, endodermis dengan pita Kaspari, dan silinder pusat. Batang dikotil memiliki berkas pengangkut tersusun melingkar dengan kambium, sedangkan monokotil bertebaran tanpa kambium. Daun tersusun atas epidermis, mesofil (palisade dan spons), serta stomata yang dibuka-tutup oleh sel penjaga.',
      'Jaringan Epitel dan Jaringan Ikat: Epitel menyusun permukaan tubuh dan rongga organ berdasarkan bentuk (pipih, kubus, silindris) dan lapisan (selapis, berlapis). Jaringan ikat memiliki matriks yang luas: longgar, padat, adiposa, tulang rawan, tulang, dan darah (jaringan ikat cair).',
      'Jaringan Otot dan Saraf: Otot rangka bersifat lurik, berinti banyak di tepi, dan bekerja sadar. Otot polos berbentuk gelendong, berinti satu, dan bekerja tak sadar. Otot jantung lurik, bercabang, dan memiliki diskus interkalaris dengan kerja tak sadar. Jaringan saraf terdiri atas neuron (badan sel, dendrit, akson) dan sel glia penunjang.'
    ],
    keyFormulas: [
      { label: 'Indeks Stomata', formula: '\\text{IS} = \\dfrac{S}{S + E} \\times 100\\%' },
      { label: 'Laju Transpirasi (Potometer)', formula: '\\text{laju} = \\dfrac{\\Delta V}{t \\times A}' },
      { label: 'Ukuran Sebenarnya Objek Mikroskopis', formula: '\\text{ukuran sebenarnya} = \\dfrac{\\text{ukuran bayangan}}{M_{\\text{okuler}} \\times M_{\\text{objektif}}}' }
    ],
    workedExamples: [
      {
        title: 'Menghitung indeks stomata',
        problem: 'Pada satu bidang pandang epidermis daun ditemukan 24 stomata dan 96 sel epidermis biasa. Berapa indeks stomatanya?',
        solution: 'IS = S / (S + E) × 100% = 24 / (24 + 96) × 100% = 24 / 120 × 100% = 20%.'
      },
      {
        title: 'Menghitung laju transpirasi dengan potometer',
        problem: 'Dalam 30 menit, sebuah ranting berdaun seluas 30 cm² menyerap 0,9 mL air pada potometer. Berapa laju transpirasinya?',
        solution: 'Laju = ΔV / (t × A) = 0,9 / (30 × 30) = 0,9 / 900 = 0,001 mL per menit per cm².'
      },
      {
        title: 'Mengidentifikasi tumbuhan dari penampang melintang batang',
        problem: 'Penampang batang tumbuhan P menunjukkan berkas pengangkut tersusun melingkar dengan kambium, sedangkan tumbuhan Q menunjukkan berkas tersebar tanpa kambium. Tentukan golongannya.',
        solution: 'Berkas pengangkut melingkar dan berkambium adalah ciri batang dikotil (misalnya kacang) sehingga P adalah dikotil. Berkas tersebar tanpa kambium adalah ciri monokotil (misalnya jagung) sehingga Q adalah monokotil.'
      }
    ],
    misconceptions: [
      'Mengira xilem mengangkut hasil fotosintesis. Xilem mengangkut air dan mineral dari akar ke daun, sedangkan floem mengangkut sukrosa dari daun ke seluruh tubuh.',
      'Menyamakan kolenkim dan sklerenkim. Kolenkim adalah sel hidup berdinding selulosa untuk menyokong organ muda, sedangkan sklerenkim sel mati berdinding lignin yang memberi kekuatan permanen.',
      'Menganggap otot jantung bekerja secara sadar karena berbentuk lurik. Otot jantung lurik tetapi bekerja tak sadar di bawah kendali sistem saraf otonom.',
      'Menganggap darah bukan jaringan. Darah adalah jaringan ikat cair dengan sel darah sebagai sel dan plasma sebagai matriks.'
    ],
    tutorTip: 'Untuk membedakan jaringan, hafalkan tiga kata kunci: hidup atau mati, jenis dinding sel (selulosa atau lignin), dan fungsi. Untuk jaringan otot, hafalkan tabel tiga kolom: lurik atau polos, sadar atau tak sadar, serta letak inti.'
  },
  questions: [
    dasar(
      'Jaringan yang menyebabkan pertumbuhan memanjang pada ujung akar dan batang adalah...',
      ['epidermis', 'kambium', 'meristem apikal', 'parenkim'],
      'C',
      'Apikal berarti ujung.',
      '**Konsep:** Meristem adalah jaringan muda yang sel-selnya aktif membelah. Meristem apikal terletak di ujung akar dan ujung batang, sedangkan meristem lateral (kambium) terletak di samping dan menyebabkan pertumbuhan sekunder.\n\n**Analisis:** Meristem apikal bertanggung jawab atas pertumbuhan primer, yaitu pertumbuhan memanjang pada ujung akar dan batang. Epidermis adalah jaringan pelindung, kambium adalah meristem lateral yang menyebabkan batang membesar, dan parenkim adalah jaringan dasar untuk fotosintesis serta penyimpanan cadangan makanan. Ketiganya tidak menyebabkan pertumbuhan memanjang di ujung organ.\n\n**Kesimpulan:** Jaringan yang menyebabkan pertumbuhan memanjang pada ujung akar dan batang adalah meristem apikal.'
    ),
    dasar(
      'Jaringan yang mengangkut air dan mineral dari akar menuju daun adalah...',
      ['floem', 'xilem', 'kolenkim', 'epidermis'],
      'B',
      'Pembuluh ini tersusun atas sel mati berlignin.',
      '**Konsep:** Xilem adalah jaringan pengangkut air dan mineral dari akar menuju daun, sedangkan floem adalah jaringan pengangkut hasil fotosintesis dari daun ke seluruh tubuh tumbuhan.\n\n**Analisis:** Xilem tersusun atas unsur trakea dan trakeid, yaitu sel-sel mati yang dindingnya berlignin sehingga kuat menahan tekanan negatif saat air ditarik naik. Air dan mineral larut diangkut melalui xilem dari akar ke daun. Floem mengangkut sukrosa dan zat organik lain, sedangkan kolenkim adalah jaringan penguat dan epidermis adalah jaringan pelindung.\n\n**Kesimpulan:** Jaringan yang mengangkut air dan mineral dari akar menuju daun adalah xilem.'
    ),
    dasar(
      'Sel yang mengatur membuka dan menutupnya stomata adalah...',
      ['sel parenkim palisade', 'sel pengiring', 'sel epidermis berbulu akar', 'sel penjaga'],
      'D',
      'Sel ini berbentuk seperti ginjal dan mengandung kloroplas.',
      '**Konsep:** Stomata adalah pori-pori pada epidermis daun yang berperan dalam pertukaran gas dan transpirasi. Setiap stoma dikelilingi oleh sepasang sel penjaga (guard cells).\n\n**Analisis:** Sel penjaga berbentuk seperti ginjal dan mengandung kloroplas. Ketika sel penjaga menyerap air (turgor naik), dinding dalamnya yang lebih tipis melengkung sehingga celah stomata membuka. Ketika sel penjaga kehilangan air (turgor turun), sel menjadi flaccid dan stomata menutup. Sel parenkim palisade berperan dalam fotosintesis, sel pengiring membantu pengangkutan pada floem, dan sel epidermis berbulu akar berperan dalam penyerapan air.\n\n**Kesimpulan:** Sel yang mengatur membuka dan menutupnya stomata adalah sel penjaga.'
    ),
    dasar(
      'Jaringan epitel yang menyusun dinding kantung udara paru-paru (alveolus) dan sangat tipis untuk memudahkan difusi adalah...',
      ['epitel pipih selapis', 'epitel silindris berlapis', 'epitel kubus berlapis', 'jaringan ikat padat'],
      'A',
      'Difusi gas berlangsung cepat melalui lapisan yang sangat tipis.',
      '**Konsep:** Jaringan epitel dikelompokkan berdasarkan bentuk sel (pipih, kubus, silindris) dan jumlah lapisan (selapis atau berlapis). Epitel tipis selapis memudahkan difusi, sedangkan epitel berlapis melindungi dari friksi.\n\n**Analisis:** Alveolus paru-paru tersusun atas epitel pipih selapis yang sangat tipis dan berdekatan dengan kapiler. Ketebalan yang minimal memperpendek jarak difusi sehingga O₂ dan CO₂ dapat bertukar cepat antara udara dan darah. Epitel silindris berlapis dan epitel kubus berlapis lebih tebal dan cocok untuk perlindungan, sedangkan jaringan ikat padat terdapat pada tendon dan ligamen, bukan pelapis alveolus.\n\n**Kesimpulan:** Epitel yang menyusun dinding alveolus adalah epitel pipih selapis.'
    ),
    dasar(
      'Ciri otot rangka yang benar adalah...',
      ['berinti satu di tengah dan tidak bergaris', 'bergaris melintang (lurik), berinti banyak di tepi, dan bekerja secara sadar', 'bercabang dan memiliki diskus interkalaris', 'berbentuk gelendong dan bekerja tak sadar'],
      'B',
      'Otot rangka melekat pada tulang dan dapat digerakkan sesuai kehendak.',
      '**Konsep:** Otot rangka (lurik) bekerja secara sadar, melekat pada tulang, dan memiliki serabut bergaris melintang dengan banyak inti di tepi sel. Otot polos tidak bergaris dan bekerja tak sadar, sedangkan otot jantung bercabang dan memiliki diskus interkalaris.\n\n**Analisis:** Ciri khas otot rangka adalah adanya garis-garis melintang (lurik) akibat susunan sarkomer yang teratur, inti sel berjumlah banyak dan terletak di tepi serabut, serta kontraksi yang dikendalikan secara sadar untuk menggerakkan tulang. Pilihan yang menyebut berinti satu di tengah dan tidak bergaris atau berbentuk gelendong adalah ciri otot polos, sedangkan bercabang dengan diskus interkalaris adalah ciri otot jantung.\n\n**Kesimpulan:** Ciri otot rangka yang benar adalah bergaris melintang, berinti banyak di tepi, dan bekerja secara sadar.'
    ),
    sedang(
      'Perbedaan batang dikotil dengan monokotil yang benar adalah...',
      ['dikotil berkas pengangkut tersusun melingkar dengan kambium, monokotil tersebar tanpa kambium', 'dikotil berkas pengangkut tersebar, monokotil tersusun melingkar', 'keduanya memiliki susunan berkas pengangkut yang sama', 'monokotil memiliki kambium sehingga batangnya membesar'],
      'A',
      'Kambium memungkinkan pertumbuhan membesar.',
      '**Konsep:** Batang tumbuhan dikotil dan monokotil dapat dibedakan dari susunan berkas pengangkut dan ada tidaknya kambium. Kambium memungkinkan pertumbuhan sekunder sehingga batang membesar.\n\n**Analisis:** Pada batang dikotil, berkas pengangkut (xilem dan floem) tersusun melingkar membentuk cincin, dan di antara xilem serta floem terdapat kambium vaskular yang aktif membelah sehingga batang dapat bertambah diameter. Pada batang monokotil, berkas pengangkut tersebar di seluruh bagian batang dan tidak memiliki kambium, sehingga umumnya tidak mengalami pertumbuhan sekunder. Pernyataan lain keliru karena menukar ciri dikotil dan monokotil atau menyangkal adanya perbedaan.\n\n**Kesimpulan:** Batang dikotil memiliki berkas pengangkut melingkar dengan kambium, sedangkan monokotil tersebar tanpa kambium.'
    ),
    sedang(
      'Pernyataan yang benar mengenai kolenkim dan sklerenkim adalah...',
      ['kolenkim terdiri atas sel mati berdinding lignin', 'sklerenkim terdiri atas sel hidup berdinding selulosa', 'keduanya adalah jaringan meristem yang aktif membelah', 'sklerenkim berdinding tebal berlignin dan memberi kekuatan, sedangkan kolenkim berdinding selulosa tidak merata dan menyokong organ muda'],
      'D',
      'Bandingkan status hidup dan zat penyusun dinding selnya.',
      '**Konsep:** Kolenkim dan sklerenkim keduanya adalah jaringan penguat (penyokong), tetapi berbeda dalam status sel, zat penyusun dinding, dan peran utamanya.\n\n**Analisis:** Kolenkim terdiri atas sel-sel hidup dengan penebalan dinding selulosa yang tidak merata (terutama di sudut sel) dan menyokong organ tumbuhan muda yang masih tumbuh. Sklerenkim terdiri atas sel-sel mati dengan dinding yang sangat tebal dan berlignin sehingga kuat memberi kekuatan mekanis pada organ dewasa; contohnya serabut dan sklereid. Keduanya bukan meristem karena tidak aktif membelah.\n\n**Kesimpulan:** Sklerenkim berdinding tebal berlignin dan memberi kekuatan, sedangkan kolenkim berdinding selulosa tidak merata dan menyokong organ muda.'
    ),
    sedang(
      'Hasil fotosintesis berupa sukrosa diangkut ke seluruh bagian tumbuhan melalui...',
      ['trakea', 'trakeid', 'pembuluh tapis yang dibantu sel pengiring', 'serabut sklerenkim'],
      'C',
      'Pengangkutan hasil fotosintesis disebut translokasi.',
      '**Konsep:** Translokasi adalah pengangkutan hasil fotosintesis berupa sukrosa dari daun (sumber) ke seluruh bagian tumbuhan (sink) melalui floem.\n\n**Analisis:** Floem tersusun atas pembuluh tapis (sieving element) dan sel pengiring. Pembuluh tapis merupakan sel hidup tanpa inti yang membentuk saluran pengangkut, sedangkan sel pengiring memiliki inti dan mitokondria untuk menyediakan ATP serta protein yang membantu pemuatan sukrosa ke pembuluh tapis. Trakea dan trakeid adalah bagian xilem yang mengangkut air dan mineral, sementara serabut sklerenkim berperan sebagai penguat.\n\n**Kesimpulan:** Sukrosa diangkut ke seluruh bagian tumbuhan melalui pembuluh tapis yang dibantu sel pengiring.'
    ),
    sedang(
      'Jaringan ikat cair pada tubuh manusia adalah...',
      ['tulang', 'tulang rawan', 'jaringan adiposa', 'darah'],
      'D',
      'Jaringan ikat dikelompokkan berdasarkan kondisi matriksnya.',
      '**Konsep:** Jaringan ikat dikelompokkan berdasarkan jenis matriksnya menjadi jaringan ikat longgar, padat, tulang, tulang rawan, dan jaringan ikat cair.\n\n**Analisis:** Darah merupakan jaringan ikat cair karena memiliki matriks berupa plasma darah yang berbentuk cair dan mengandung sel-sel darah (eritrosit, leukosit, trombosit) serta serat protein. Tulang memiliki matriks padat dengan kalsium, tulang rawan memiliki matriks karet yang padat, dan jaringan adiposa mengandung sel-sel lemak dengan sedikit matriks.\n\n**Kesimpulan:** Jaringan ikat cair pada tubuh manusia adalah darah.'
    ),
    sedang(
      'Bagian neuron yang menghantarkan impuls menjauhi badan sel menuju sel berikutnya adalah...',
      ['akson', 'dendrit', 'badan sel', 'nukleus'],
      'A',
      'Dendrit menerima impuls, sedangkan bagian ini mengirimkannya.',
      '**Konsep:** Neuron terdiri atas badan sel yang berisi nukleus, dendrit yang menerima impuls, dan akson yang menghantarkan impuls keluar dari badan sel.\n\n**Analisis:** Dendrit adalah percabangan pendek yang menerima rangsangan dari sel lain dan meneruskannya ke badan sel. Akson adalah serabut panjang yang membawa impuls menjauhi badan sel menuju neuron lain, otot, atau kelenjar; ujung akson membentuk sinapsis dengan sel sasaran. Badan sel mengolah impuls, sedangkan nukleus mengatur aktivitas sel.\n\n**Kesimpulan:** Bagian neuron yang menghantarkan impuls menjauhi badan sel adalah akson.'
    ),
    tantangan(
      'Pada satu bidang pandang ditemukan 24 stomata dan 96 sel epidermis lain. Indeks stomata daun tersebut adalah...',
      ['12,5%', '25%', '20%', '80%'],
      'C',
      'Indeks stomata = stomata dibagi total (stomata ditambah sel epidermis).',
      '**Diketahui:** Jumlah stomata = 24 dan jumlah sel epidermis lain = 96 pada satu bidang pandang.\n\n**Ditanya:** Indeks stomata (IS) daun.\n\n**Langkah Penyelesaian:**\n1. Tuliskan rumus indeks stomata:\n$$\\text{IS} = \\frac{\\text{jumlah stomata}}{\\text{jumlah stomata} + \\text{jumlah sel epidermis}} \\times 100\\%$$\n2. Hitung total sel epidermis:\n$$24 + 96 = 120$$\n3. Substitusi ke rumus:\n$$\\text{IS} = \\frac{24}{120} \\times 100\\% = 0{,}2 \\times 100\\% = 20\\%$$\n\n**Kesimpulan:** Indeks stomata daun tersebut adalah 20%.'
    ),
    tantangan(
      'Penampang batang pohon jati menunjukkan lingkaran tahun. Pernyataan yang tepat tentang terbentuknya lingkaran tahun adalah...',
      ['dibentuk oleh meristem apikal yang aktif membelah di ujung batang', 'dibentuk oleh kambium vaskular yang menghasilkan xilem sekunder dengan ukuran sel berbeda pada musim berbeda', 'dibentuk oleh floem sekunder yang menumpuk setiap tahun', 'dibentuk oleh kolenkim yang menebal secara bertahap'],
      'B',
      'Pertumbuhan sekunder menambah diameter batang dikotil.',
      '**Konsep:** Lingkaran tahun pada batang pohon dikotil terbentuk akibat aktivitas kambium vaskular yang menghasilkan xilem sekunder secara periodik sepanjang tahun.\n\n**Analisis:** Kambium vaskular membentuk xilem sekunder ke arah dalam dan floem sekunder ke arah luar. Pada musim hujan dengan air dan cahaya melimpah, xilem sekunder yang terbentuk berukuran besar, berdinding tipis, dan berwarna lebih terang. Pada musim kemarau, xilem yang terbentuk berukuran kecil, berdinding tebal, dan berwarna lebih gelap. Perbedaan ukuran dan warna sel pada batas pertumbuhan antarmusim inilah yang tampak sebagai lingkaran tahun. Meristem apikal hanya menyebabkan pertumbuhan memanjang, sedangkan floem sekunder dan kolenkim tidak membentuk lingkaran tahun.\n\n**Kesimpulan:** Lingkaran tahun dibentuk oleh kambium vaskular yang menghasilkan xilem sekunder dengan ukuran sel berbeda pada musim berbeda.'
    ),
    tantangan(
      'Dalam 30 menit, ranting berdaun seluas 30 cm² menyerap 0,9 mL air pada potometer. Laju transpirasinya adalah...',
      ['0,001 mL/(menit.cm²)', '0,03 mL/(menit.cm²)', '0,0001 mL/(menit.cm²)', '0,01 mL/(menit.cm²)'],
      'A',
      'Laju per satuan waktu dan per satuan luas daun.',
      '**Diketahui:** Waktu = 30 menit, luas daun = 30 cm², volume air yang diserap = 0,9 mL.\n\n**Ditanya:** Laju transpirasi per satuan waktu dan per satuan luas daun.\n\n**Langkah Penyelesaian:**\n1. Tuliskan rumus laju transpirasi:\n$$\\text{Laju} = \\frac{\\text{volume air}}{\\text{waktu} \\times \\text{luas daun}}$$\n2. Substitusi nilai yang diketahui:\n$$\\text{Laju} = \\frac{0{,}9\\ \\text{mL}}{30\\ \\text{menit} \\times 30\\ \\text{cm}^2}$$\n3. Hitung penyebut dan hasil bagi:\n$$\\text{Laju} = \\frac{0{,}9}{900} = 0{,}001\\ \\text{mL}/(\\text{menit}\\cdot\\text{cm}^2)$$\n\n**Kesimpulan:** Laju transpirasi ranting tersebut adalah 0,001 mL per menit per cm².'
    ),
    tantangan(
      'Fungsi pita Kaspari pada endodermis akar adalah...',
      ['menyimpan cadangan pati bagi akar', 'memperbesar luas permukaan penyerapan', 'mengangkut sukrosa ke seluruh akar', 'menghalangi air dan mineral lewat dinding sel sehingga harus melewati membran sel endodermis yang selektif'],
      'D',
      'Pita ini mengandung suberin yang kedap air.',
      '**Konsep:** Air dan mineral masuk ke akar melalui dua jalur, yaitu apoplas (lewat dinding sel dan ruang antarsel) dan simplas (lewat sitoplasma melalui plasmodesmata). Endodermis memiliki pita Kaspari yang mengandung suberin dan bersifat kedap air.\n\n**Analisis:** Pita Kaspari membentuk penghalang di sekitar sel endodermis sehingga aliran air dan mineral melalui jalur apoplas terhenti. Akibatnya, air dan mineral harus melewati membran plasma sel endodermis yang bersifat selektif permeabel. Di sinilah tumbuhan menyeleksi mineral yang dibutuhkan dan mencegah zat berbahaya masuk ke silinder pusat (stele). Pita Kaspari tidak berfungsi menyimpan pati, memperluas permukaan, maupun mengangkut sukrosa.\n\n**Kesimpulan:** Pita Kaspari menghalangi air dan mineral lewat dinding sel sehingga harus melewati membran sel endodermis yang selektif.'
    ),
    tantangan(
      'Kulit batang sebuah pohon dikelupas melingkar sehingga floem terputus, namun xilem masih utuh. Akibatnya dalam jangka panjang adalah...',
      ['air tidak dapat naik sehingga daun langsung layu', 'sukrosa dari daun tidak sampai ke akar sehingga akar kekurangan makanan dan akhirnya mati, sementara daun masih sementara hidup', 'fotosintesis berhenti seketika karena stomata menutup', 'akar menjadi lebih besar karena menumpuknya sukrosa'],
      'B',
      'Bedakan jalur pengangkutan air (xilem) dan hasil fotosintesis (floem).',
      '**Konsep:** Xilem mengangkut air dan mineral dari akar ke daun, sedangkan floem mengangkut sukrosa dari daun ke seluruh bagian tumbuhan, termasuk akar. Kulit batang yang dikelupas melingkar (girdling) memutus floem tetapi biasanya tidak memutus xilem yang letaknya lebih dalam.\n\n**Analisis:** Karena xilem masih utuh, air dan mineral tetap dapat naik ke daun sehingga fotosintesis dan transpirasi masih berlangsung untuk sementara. Namun floem yang terputus menghalangi pengiriman sukrosa dari daun menuju akar. Akar kekurangan makanan untuk respirasi, sehingga lambat laun akar mati dan berujung pada kematian pohon. Pilihan lain keliru karena air tetap dapat naik dan sukrosa tidak menumpuk di akar.\n\n**Kesimpulan:** Sukrosa dari daun tidak sampai ke akar sehingga akar kekurangan makanan dan akhirnya mati, sementara daun masih hidup untuk sementara.'
    )
  ]
});
