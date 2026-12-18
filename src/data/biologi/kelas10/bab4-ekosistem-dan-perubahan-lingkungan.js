import { bab, dasar, sedang, tantangan } from '../author.js';

export default bab({
  grade: 10,
  number: 4,
  slug: 'ekosistem-dan-perubahan-lingkungan',
  title: 'Ekosistem, Daur Biogeokimia, dan Perubahan Lingkungan',
  element: 'Pemahaman Biologi: aliran energi, piramida ekologi, siklus karbon-nitrogen, pencemaran lingkungan, dan pemanasan global',
  summary: {
    overview: 'Ekosistem adalah satuan interaksi makhluk hidup dengan lingkungan abiotiknya melalui aliran energi satu arah dan daur materi yang berulang. Bab ini membahas komponen dan interaksi ekosistem, rantai makanan, piramida ekologi dan aturan 10 persen, daur karbon, nitrogen, serta fosfor, dinamika populasi, suksesi, pencemaran, eutrofikasi, biomagnifikasi, hingga pemanasan global dan upaya mitigasinya.',
    coreConcepts: [
      'Komponen dan Interaksi Ekosistem: Komponen biotik terdiri atas produsen, konsumen, dan pengurai, sedangkan komponen abiotik meliputi cahaya, suhu, air, tanah, dan udara. Tingkat organisasi: individu, populasi, komunitas, ekosistem, bioma, biosfer. Interaksi meliputi kompetisi, predasi, mutualisme, komensalisme, dan parasitisme.',
      'Aliran Energi dan Piramida Ekologi: Energi mengalir satu arah dari matahari ke produsen lalu ke konsumen tingkat berikutnya. Hanya sekitar 10 persen energi yang diteruskan ke tingkat trofik berikutnya (aturan Lindeman); sisanya hilang sebagai panas respirasi dan sisa. Piramida energi selalu tegak, sedangkan piramida jumlah dan biomassa dapat terbalik.',
      'Daur Biogeokimia: Karbon berpindah lewat fotosintesis, respirasi, pembakaran, dan dekomposisi. Nitrogen bergerak melalui fiksasi, nitrifikasi, asimilasi, amonifikasi, dan denitrifikasi. Fosfor tidak memiliki fase gas sehingga berpindah dari batuan ke tanah, air, dan organisme, lalu mengendap kembali.',
      'Dinamika Populasi: Kepadatan populasi adalah jumlah individu per satuan luas. Ukuran populasi berubah oleh natalitas, mortalitas, imigrasi, dan emigrasi. Pertumbuhan tanpa batas berbentuk eksponensial (kurva J), sedangkan pertumbuhan yang dibatasi daya dukung (K) berbentuk logistik (kurva S).',
      'Suksesi: Suksesi primer dimulai di habitat tanpa tanah (lava, batuan gundul) dengan lumut kerak sebagai pionir, sedangkan suksesi sekunder terjadi pada lahan yang tanahnya masih ada (bekas kebakaran atau ladang). Suksesi berakhir pada komunitas klimaks yang relatif stabil.',
      'Pencemaran dan Pemanasan Global: Eutrofikasi adalah pengayaan nitrat dan fosfat yang memicu ledakan alga dan menurunkan oksigen terlarut. Biomagnifikasi adalah peningkatan konsentrasi zat tak terurai (DDT, merkuri) di sepanjang rantai makanan. Pemanasan global dipicu peningkatan gas rumah kaca (CO₂, CH₄, N₂O), berbeda dari penipisan ozon oleh CFC.'
    ],
    keyFormulas: [
      { label: 'Transfer Energi Antartingkat Trofik', formula: 'E_{n+1} = 0{,}1 \\times E_n \\qquad E_n = E_0 \\times (0{,}1)^{n}' },
      { label: 'Produktivitas Primer Bersih', formula: '\\text{PPN} = \\text{PPK} - R' },
      { label: 'Kepadatan dan Perubahan Ukuran Populasi', formula: 'D = \\dfrac{N}{A} \\qquad N_t = N_0 + (B + I) - (D_m + E)' },
      { label: 'Pertumbuhan Logistik', formula: '\\dfrac{dN}{dt} = rN\\left(1 - \\dfrac{N}{K}\\right)' }
    ],
    workedExamples: [
      {
        title: 'Menghitung energi yang sampai ke konsumen puncak',
        problem: 'Produsen menyimpan 20.000 kJ energi. Pada rantai produsen, herbivora, karnivora I, karnivora II, berapa energi yang tersedia bagi karnivora II?',
        solution: 'Karnivora II berada tiga tingkat di atas produsen sehingga energi = 20.000 × (0,1)³ = 20.000 × 0,001 = 20 kJ.'
      },
      {
        title: 'Menghitung ukuran dan kepadatan populasi',
        problem: 'Populasi rusa awal 400 ekor pada kawasan 50 km². Dalam setahun lahir 30, mati 10, imigrasi 5, dan emigrasi 15. Berapa ukuran dan kepadatan populasi akhir?',
        solution: 'N akhir = 400 + 30 - 10 + 5 - 15 = 410 ekor. Kepadatan = 410 / 50 = 8,2 ekor/km².'
      },
      {
        title: 'Menghitung produktivitas primer bersih',
        problem: 'Produktivitas primer kotor suatu padang rumput 1.200 g C/m²/tahun dan respirasi tumbuhannya 700 g C/m²/tahun. Berapa produktivitas primer bersih?',
        solution: 'PPN = PPK - R = 1.200 - 700 = 500 g C/m²/tahun. Nilai ini adalah energi yang tersedia bagi konsumen.'
      }
    ],
    misconceptions: [
      'Menganggap energi didaur ulang seperti materi. Energi mengalir satu arah dan akhirnya lepas sebagai panas, sedangkan materi (C, N, P) didaur ulang.',
      'Mengira piramida jumlah selalu tegak. Pada rantai pohon besar, ulat, dan burung, jumlah produsen lebih sedikit daripada konsumen primer sehingga piramida jumlah tidak tegak.',
      'Menyamakan pemanasan global dengan penipisan lapisan ozon. Pemanasan global akibat gas rumah kaca yang menahan radiasi inframerah, sedangkan penipisan ozon akibat CFC yang meningkatkan UV-B.',
      'Menganggap pengurai hanya mengurus bangkai. Pengurai mengembalikan unsur hara dari semua bahan organik mati sehingga menjadi penggerak utama daur biogeokimia.'
    ],
    tutorTip: 'Untuk soal energi antartingkat trofik, hitung jumlah panah dari produsen lalu kalikan 0,1 sebanyak jumlah panah tersebut. Pada pertumbuhan populasi, ingat rumus: N akhir = N awal + (lahir + imigrasi) - (mati + emigrasi), dan pertumbuhan logistik tercepat terjadi saat N = K/2.'
  },
  questions: [
    dasar(
      'Kumpulan beberapa populasi spesies berbeda yang hidup bersama pada waktu dan tempat yang sama disebut...',
      ['individu', 'populasi', 'ekosistem', 'komunitas'],
      'D',
      'Populasi hanya terdiri atas satu spesies.',
      '**Konsep:** Dalam ekologi, individu adalah satu organisme, populasi adalah kumpulan individu sejenis di suatu tempat, komunitas adalah kumpulan berbagai populasi spesies berbeda pada waktu dan tempat yang sama, sedangkan ekosistem mencakup komunitas beserta lingkungan abiotiknya.\n\n**Analisis:** Kumpulan beberapa populasi spesies berbeda yang hidup bersama pada waktu dan tempat yang sama adalah komunitas. Populasi hanya terdiri atas satu spesies, sehingga tidak sesuai. Ekosistem memiliki cakupan lebih luas karena menyertakan komponen abiotik seperti cahaya, tanah, air, dan suhu. Individu adalah satu makhluk hidup tunggal.\n\n**Kesimpulan:** Kumpulan beberapa populasi spesies berbeda pada waktu dan tempat yang sama disebut komunitas.'
    ),
    dasar(
      'Dalam ekosistem, bakteri dan jamur pengurai berperan sebagai...',
      ['produsen yang mengubah energi cahaya menjadi energi kimia', 'dekomposer yang menguraikan bahan organik mati menjadi zat anorganik', 'konsumen tingkat pertama pemakan tumbuhan', 'konsumen puncak pemakan hewan'],
      'B',
      'Pengurai mengembalikan unsur hara ke tanah.',
      '**Konsep:** Dalam ekosistem, komponen biotik dibedakan menjadi produsen, konsumen, dan dekomposer (pengurai). Bakteri dan jamur banyak berperan sebagai dekomposer.\n\n**Analisis:** Dekomposer menguraikan sisa organisme, bangkai, dan bahan organik mati menjadi senyawa anorganik seperti karbon dioksida, air, amonia, dan garam mineral. Senyawa anorganik tersebut dikembalikan ke tanah atau air dan dapat dimanfaatkan kembali oleh produsen, sehingga daur materi tetap berlanjut. Produsen mengubah energi cahaya menjadi energi kimia melalui fotosintesis, konsumen tingkat pertama memakan tumbuhan, dan konsumen puncak memakan hewan lain.\n\n**Kesimpulan:** Bakteri dan jamur pengurai berperan sebagai dekomposer yang menguraikan bahan organik mati menjadi zat anorganik.'
    ),
    dasar(
      'Anggrek yang menempel pada batang pohon untuk memperoleh cahaya tanpa merugikan pohon inangnya menunjukkan hubungan...',
      ['mutualisme', 'parasitisme', 'komensalisme', 'kompetisi'],
      'C',
      'Satu pihak diuntungkan, pihak lain tidak dirugikan maupun diuntungkan.',
      '**Konsep:** Interaksi antarpopulasi dibedakan menjadi mutualisme (kedua pihak untung), komensalisme (satu pihak untung, pihak lain tidak dirugikan), parasitisme (satu pihak untung, pihak lain dirugikan), dan kompetisi (kedua pihak dirugikan).\n\n**Analisis:** Anggrek menempel pada batang pohon untuk mendapatkan posisi yang lebih tinggi dan cahaya matahari. Anggrek memperoleh keuntungan berupa cahaya, sedangkan pohon inang tidak dirugikan karena anggrek tidak mengambil makanan dari jaringan pohon. Hubungan ini adalah komensalisme. Mutualisme mensyaratkan pohon juga memperoleh keuntungan, parasitisme mensyaratkan pohon dirugikan, dan kompetisi terjadi bila keduanya memperebutkan sumber daya yang sama.\n\n**Kesimpulan:** Hubungan antara anggrek dan pohon inang tersebut adalah komensalisme.'
    ),
    dasar(
      'Piramida ekologi yang selalu berbentuk tegak (tidak pernah terbalik) adalah piramida...',
      ['energi', 'jumlah', 'biomassa', 'jumlah dan biomassa'],
      'A',
      'Energi selalu berkurang di setiap tingkat trofik.',
      '**Konsep:** Piramida ekologi menggambarkan struktur trofik ekosistem. Piramida energi menunjukkan energi yang tersedia pada setiap tingkat trofik; karena sekitar 10% energi diteruskan ke tingkat berikutnya dan sebagian hilang sebagai panas serta respirasi, piramida energi selalu tegak.\n\n**Analisis:** Piramida jumlah dapat terbalik, misalnya satu pohon besar menampung banyak ulat. Piramida biomassa juga dapat terbalik, misalnya fitoplankton yang biomassanya lebih kecil daripada zooplankton tetapi produktivitasnya tinggi. Hanya piramida energi yang tidak pernah terbalik karena jumlah energi pada tingkat trofik yang lebih tinggi selalu lebih kecil daripada tingkat trofik di bawahnya.\n\n**Kesimpulan:** Piramida ekologi yang selalu berbentuk tegak adalah piramida energi.'
    ),
    dasar(
      'Gas rumah kaca utama yang dihasilkan pembakaran bahan bakar fosil dan memicu pemanasan global adalah...',
      ['oksigen (O₂)', 'karbon dioksida (CO₂)', 'nitrogen (N₂)', 'helium (He)'],
      'B',
      'Gas ini juga dipakai tumbuhan dalam fotosintesis.',
      '**Konsep:** Gas rumah kaca adalah gas atmosfer yang mampu menyerap dan memancarkan kembali radiasi inframerah, sehingga menahan panas di permukaan bumi. Gas rumah kaca utama hasil pembakaran bahan bakar fosil adalah karbon dioksida ($\\text{CO}_2$).\n\n**Analisis:** Pembakaran batu bara, minyak bumi, dan gas alam mengoksidasi karbon menjadi $\\text{CO}_2$. Gas ini menahan radiasi inframerah yang dipancarkan bumi sehingga meningkatkan suhu rata-rata bumi dan memicu pemanasan global. Oksigen ($\\text{O}_2$), nitrogen ($\\text{N}_2$), dan helium ($\\text{He}$) tidak menyerap radiasi inframerah secara signifikan dan bukan gas rumah kaca utama.\n\n**Kesimpulan:** Gas rumah kaca utama dari pembakaran bahan bakar fosil yang memicu pemanasan global adalah karbon dioksida ($\\text{CO}_2$).'
    ),
    sedang(
      'Pada rantai makanan rumput, belalang, katak, ular, elang, energi pada rumput 100.000 kJ. Dengan efisiensi 10 persen, energi yang tersedia bagi ular adalah...',
      ['100 kJ', '1.000 kJ', '10 kJ', '10.000 kJ'],
      'A',
      'Ular berada tiga tingkat di atas rumput.',
      '**Diketahui:** Rantai makanan: rumput $\\rightarrow$ belalang $\\rightarrow$ katak $\\rightarrow$ ular $\\rightarrow$ elang. Energi pada rumput $= 100.000\\text{ kJ}$. Efisiensi perpindahan antartingkat trofik $= 10\\% = 0{,}1$. Ular berada tiga tingkat trofik di atas rumput.\n\n**Ditanya:** Energi yang tersedia bagi ular.\n\n**Langkah Penyelesaian:**\n1. Rumput ke belalang (tingkat 1):\n$$100.000 \\times 0{,}1 = 10.000\\text{ kJ}$$\n2. Belalang ke katak (tingkat 2):\n$$10.000 \\times 0{,}1 = 1.000\\text{ kJ}$$\n3. Katak ke ular (tingkat 3):\n$$1.000 \\times 0{,}1 = 100\\text{ kJ}$$\nSecara ringkas: $100.000 \\times (0{,}1)^3 = 100.000 \\times 0{,}001 = 100\\text{ kJ}$.\n\n**Kesimpulan:** Energi yang tersedia bagi ular adalah 100 kJ.'
    ),
    sedang(
      'Proses kembalinya nitrogen ke atmosfer dalam bentuk gas N₂ dari nitrat oleh bakteri dalam tanah disebut...',
      ['nitrifikasi', 'fiksasi nitrogen', 'amonifikasi', 'denitrifikasi'],
      'D',
      'Proses ini mengubah nitrat menjadi nitrogen bebas.',
      '**Konsep:** Daur nitrogen meliputi fiksasi nitrogen (pengubahan $\\text{N}_2$ menjadi amonia), amonifikasi, nitrifikasi (amonia menjadi nitrit lalu nitrat), dan denitrifikasi (pengubahan nitrat menjadi gas $\\text{N}_2$).\n\n**Analisis:** Denitrifikasi dilakukan bakteri seperti Pseudomonas dan Paracoccus yang mengubah nitrat ($\\text{NO}_3^-$) menjadi gas nitrogen ($\\text{N}_2$) yang kembali ke atmosfer. Nitrifikasi adalah oksidasi amonia menjadi nitrat oleh Nitrosomonas dan Nitrobacter. Fiksasi nitrogen dilakukan Rhizobium dan Azotobacter yang mengubah $\\text{N}_2$ menjadi amonia. Amonifikasi adalah penguraian protein menjadi amonia.\n\n**Kesimpulan:** Proses kembalinya nitrogen ke atmosfer dalam bentuk gas $\\text{N}_2$ dari nitrat disebut denitrifikasi.'
    ),
    sedang(
      'Populasi serangga awal 400 ekor. Dalam sebulan lahir 120, mati 60, imigrasi 20, dan emigrasi 40. Ukuran populasi akhir adalah...',
      ['400 ekor', '420 ekor', '440 ekor', '460 ekor'],
      'C',
      'N akhir = N awal + lahir + imigrasi - mati - emigrasi.',
      '**Diketahui:** Populasi awal $N_0 = 400$ ekor. Dalam sebulan: lahir $B = 120$, mati $M = 60$, imigrasi $I = 20$, emigrasi $E = 40$. Perubahan populasi dihitung dengan rumus $N = N_0 + B + I - M - E$.\n\n**Ditanya:** Ukuran populasi akhir setelah sebulan.\n\n**Langkah Penyelesaian:**\n1. Jumlahkan penambahan populasi (natalitas dan imigrasi):\n$$B + I = 120 + 20 = 140\\text{ ekor}$$\n2. Jumlahkan pengurangan populasi (mortalitas dan emigrasi):\n$$M + E = 60 + 40 = 100\\text{ ekor}$$\n3. Hitung populasi akhir:\n$$N = 400 + 140 - 100 = 440\\text{ ekor}$$\n\n**Kesimpulan:** Ukuran populasi serangga akhir adalah 440 ekor.'
    ),
    sedang(
      'Dampak langsung eutrofikasi di danau akibat limbah detergen dan pupuk yang kaya fosfat dan nitrat adalah...',
      ['ledakan populasi alga yang menurunkan oksigen terlarut sehingga organisme air mati', 'meningkatnya keanekaragaman ikan di danau', 'menurunnya suhu air secara drastis', 'meningkatnya penetrasi cahaya ke dasar danau'],
      'A',
      'Alga yang mati diuraikan oleh bakteri aerob yang menghabiskan oksigen.',
      '**Konsep:** Eutrofikasi adalah pengayaan unsur hara, terutama fosfat dan nitrat, di perairan akibat limbah detergen, pupuk, atau limbah organik. Unsur hara berlebih memicu ledakan pertumbuhan alga (blooming).\n\n**Analisis:** Ketika alga dan tumbuhan air berkembang pesat, permukaan air tertutup sehingga cahaya sulit menembus ke bawah. Setelah alga mati, bakteria aerob menguraikan bahan organik tersebut dan mengonsumsi oksigen terlarut dalam jumlah besar. Akibatnya, kadar oksigen terlarut turun drastis (hipoksia/anoksia) dan ikan serta organisme air lainnya mati. Eutrofikasi menurunkan keanekaragaman, bukan meningkatkannya, dan tidak menurunkan suhu air secara drastis.\n\n**Kesimpulan:** Dampak langsung eutrofikasi adalah ledakan populasi alga yang menurunkan oksigen terlarut sehingga organisme air mati.'
    ),
    sedang(
      'Pestisida DDT yang tidak mudah terurai menumpuk dengan konsentrasi paling tinggi pada...',
      ['produsen', 'konsumen puncak', 'pengurai', 'air tempat DDT dilarutkan'],
      'B',
      'Zat ini terakumulasi sepanjang rantai makanan.',
      '**Konsep:** Biomagnifikasi adalah peningkatan konsentrasi zat pencemar yang tidak mudah terurai dan larut dalam lemak, seperti DDT dan merkuri, sepanjang rantai makanan. Zat tersebut disimpan di jaringan tubuh dan tidak dapat diekskresikan.\n\n**Analisis:** Produsen menyerap DDT dalam jumlah kecil dari lingkungan. Konsumen tingkat pertama memakan banyak produsen sehingga DDT terakumulasi di tubuhnya. Proses ini berulang di setiap tingkat trofik, sehingga konsentrasi DDT makin tinggi pada konsumen tingkat berikutnya. Konsumen puncak, seperti elang atau burung pemangsa, memakan banyak organisme dari tingkat di bawahnya dan tidak memiliki pemangsa lagi, sehingga konsentrasi DDT paling tinggi ada pada konsumen puncak. Pengurai dan air memiliki konsentrasi jauh lebih rendah.\n\n**Kesimpulan:** DDT menumpuk dengan konsentrasi paling tinggi pada konsumen puncak.'
    ),
    tantangan(
      'Pernyataan yang benar mengenai suksesi adalah...',
      ['suksesi sekunder dimulai dari batuan gundul tanpa tanah', 'pionir pada suksesi primer adalah pohon besar berkayu', 'suksesi primer dimulai pada habitat tanpa tanah dengan lumut kerak sebagai pionir, sedangkan suksesi sekunder terjadi di lahan yang tanahnya masih ada', 'suksesi primer dan sekunder selalu berlangsung dalam waktu yang sama'],
      'C',
      'Bandingkan kondisi awal lahan pada kedua jenis suksesi.',
      '**Konsep:** Suksesi adalah perubahan komunitas secara bertahap menuju komunitas klimaks. Suksesi primer dimulai pada substrat tanpa tanah, misalnya lava, batuan gundul, atau pasir pantai baru, dengan lumut kerak sebagai pionir. Suksesi sekunder terjadi pada lahan yang tanahnya masih ada, misalnya bekas kebakaran hutan atau lahan pertanian yang ditinggalkan.\n\n**Analisis:** Pada suksesi primer, pembentukan tanah memakan waktu sangat lama karena lumut kerak dan tumbuhan perintis harus melapukkan batuan terlebih dahulu. Pada suksesi sekunder, tanah, humus, dan bank biji masih tersedia sehingga proses berlangsung lebih cepat. Pionir suksesi primer bukan pohon besar berkayu, dan kedua jenis suksesi tidak berlangsung pada waktu yang sama karena kondisi awalnya berbeda.\n\n**Kesimpulan:** Suksesi primer dimulai pada habitat tanpa tanah dengan lumut kerak sebagai pionir, sedangkan suksesi sekunder terjadi di lahan yang tanahnya masih ada.'
    ),
    tantangan(
      'Suatu padang rumput memiliki produktivitas primer kotor (PPK) 1.200 g C/m²/tahun, dan tumbuhannya melepaskan 700 g C/m²/tahun melalui respirasi. Produktivitas primer bersih (PPN) padang rumput tersebut adalah...',
      ['1.900 g C/m²/tahun', '1.200 g C/m²/tahun', '700 g C/m²/tahun', '500 g C/m²/tahun'],
      'D',
      'PPN = PPK dikurangi respirasi autotrof.',
      '**Diketahui:** Produktivitas primer kotor (PPK) $= 1.200\\text{ g C/m}^2\\text{/tahun}$. Respirasi autotrof ($R$) $= 700\\text{ g C/m}^2\\text{/tahun}$. Produktivitas primer bersih dirumuskan $PPN = PPK - R$.\n\n**Ditanya:** Produktivitas primer bersih (PPN) padang rumput tersebut.\n\n**Langkah Penyelesaian:**\n1. Tuliskan hubungan PPK, PPN, dan respirasi autotrof:\n$$PPN = PPK - R$$\n2. Substitusikan nilai yang diketahui:\n$$PPN = 1.200 - 700 = 500\\text{ g C/m}^2\\text{/tahun}$$\n3. Nilai 500 g C/m²/tahun adalah energi (biomassa) yang tersisa setelah respirasi dan tersedia bagi konsumen.\n\n**Kesimpulan:** Produktivitas primer bersih padang rumput tersebut adalah $500\\text{ g C/m}^2\\text{/tahun}$.'
    ),
    tantangan(
      'Pada sebuah pohon mangga terdapat 5.000 ulat yang dimakan 40 ekor burung. Piramida jumlah rantai pohon mangga, ulat, burung adalah...',
      ['tidak tegak, bagian tengah paling lebar karena produsen lebih sedikit daripada konsumen primer', 'tegak sempurna karena produsen paling banyak', 'berbentuk segitiga terbalik sempurna dengan produsen paling banyak', 'tidak dapat disusun karena burung bukan konsumen'],
      'A',
      'Bandingkan jumlah individu pada tiap tingkat trofik, bukan jumlah energinya.',
      '**Konsep:** Piramida jumlah menggambarkan jumlah individu pada setiap tingkat trofik. Berbeda dengan piramida energi, piramida jumlah dapat berbentuk tidak tegak atau terbalik pada tingkat tertentu jika jumlah individu produsen lebih sedikit daripada konsumen.\n\n**Analisis:** Rantai makanan pohon mangga $\\rightarrow$ ulat $\\rightarrow$ burung tersusun atas 1 pohon mangga (produsen), 5.000 ulat (konsumen primer), dan 40 burung (konsumen sekunder). Jumlah individu paling sedikit ada pada produsen, karena satu pohon dapat menopang ribuan ulat. Tingkat tengah (ulat) justru paling banyak, sedangkan burung lebih sedikit daripada ulat tetapi lebih banyak daripada pohon. Dengan demikian piramida jumlah tidak tegak dan bagian tengahnya paling lebar. Pohon tetap merupakan produsen dan burung merupakan konsumen.\n\n**Kesimpulan:** Piramida jumlah rantai tersebut tidak tegak, dengan bagian tengah paling lebar karena produsen lebih sedikit daripada konsumen primer.'
    ),
    tantangan(
      'Kolam ikan memiliki daya dukung (K) 1.000 ekor dan tumbuh mengikuti kurva logistik. Laju pertambahan populasi paling cepat terjadi saat jumlah ikan sekitar...',
      ['100 ekor', '1.000 ekor', '500 ekor', '0 ekor'],
      'C',
      'Pada kurva logistik, laju paling cepat terjadi di titik belok kurva S.',
      '**Diketahui:** Daya dukung lingkungan $K = 1.000$ ekor. Pertumbuhan populasi mengikuti kurva logistik dengan laju $\\frac{dN}{dt} = rN\\left(1 - \\frac{N}{K}\\right)$.\n\n**Ditanya:** Jumlah ikan saat laju pertambahan populasi paling cepat.\n\n**Langkah Penyelesaian:**\n1. Laju pertumbuhan logistik mencapai maksimum pada titik belok kurva S, yaitu saat populasi setengah dari daya dukung:\n$$N = \\frac{K}{2}$$\n2. Substitusikan nilai $K = 1.000$:\n$$N = \\frac{1.000}{2} = 500\\text{ ekor}$$\n3. Di bawah 500 ekor, faktor $N$ masih kecil sehingga laju belum maksimal. Di sekitar 500 ekor, hasil kali $N$ dan $(1 - N/K)$ mencapai nilai terbesar. Mendekati $K = 1.000$, faktor $(1 - N/K)$ mendekati nol sehingga laju pertumbuhan menurun.\n\n**Kesimpulan:** Laju pertambahan populasi paling cepat terjadi saat jumlah ikan sekitar 500 ekor.'
    ),
    tantangan(
      'Pernyataan yang tepat mengenai pemanasan global dan penipisan ozon adalah...',
      ['keduanya disebabkan terutama oleh peningkatan CO₂ di stratosfer', 'penipisan ozon adalah penyebab utama efek rumah kaca', 'gas rumah kaca menyebabkan UV-B lebih banyak mencapai permukaan bumi', 'CFC menipiskan ozon sehingga UV-B meningkat, sedangkan pemanasan global terutama akibat peningkatan CO₂ dan CH₄ yang menahan radiasi inframerah'],
      'D',
      'Identifikasi gas penyebab dan lapisan atmosfer yang terdampak pada masing-masing masalah.',
      '**Konsep:** Pemanasan global dan penipisan ozon adalah dua masalah lingkungan berbeda. Pemanasan global terutama disebabkan peningkatan gas rumah kaca seperti $\\text{CO}_2$ dan $\\text{CH}_4$ di troposfer yang menahan radiasi inframerah. Penipisan ozon disebabkan gas perusak ozon seperti CFC yang menguraikan ozon di stratosfer.\n\n**Analisis:** Lapisan ozon di stratosfer menyerap sebagian besar radiasi ultraviolet, terutama UV-B. Ketika ozon menipis akibat CFC, lebih banyak UV-B mencapai permukaan bumi dan dapat menyebabkan kerusakan kulit, katarak, dan gangguan makhluk hidup. Sebaliknya, gas rumah kaca di troposfer menahan radiasi inframerah sehingga meningkatkan suhu bumi. Jadi keduanya tidak disebabkan oleh hal yang sama: CO₂ bukan penyebab utama penipisan ozon, dan penipisan ozon bukan penyebab utama efek rumah kaca.\n\n**Kesimpulan:** CFC menipiskan ozon sehingga UV-B meningkat, sedangkan pemanasan global terutama akibat peningkatan CO₂ dan CH₄ yang menahan radiasi inframerah.'
    )
  ]
});
