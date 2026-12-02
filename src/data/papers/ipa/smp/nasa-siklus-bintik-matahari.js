export default {
  id: 'ipa7-nasa-siklus-bintik-matahari',
  slug: 'nasa-siklus-bintik-matahari',
  subject: 'ipa',
  grade: 7,
  track: 'kurikulum-merdeka',
  accessTier: 'free',
  topic: 'Astronomi dan pengolahan data aktivitas Matahari',
  relatedChapterIds: ['ipa7-bab7-bumi-dan-tata-surya'],
  lang: 'id',
  langDisplay: 'ID',
  competition: 'Latihan Kurikulum',
  title: 'Membaca Siklus Bintik Matahari dari Data NASA',
  totalMarks: 12,
  instructions: 'Siapkan kertas berpetak dan penggaris. Gunakan data tahun 1948–1972 di bawah untuk menjawab empat pertanyaan.',
  source: {
    org: 'NASA Goddard Space Flight Center (data) & Duta e-dukasi (adaptasi soal)',
    file: 'Solar Storms and You! Exploring Sunspots and Solar Activity Cycles, EG-2000-03-002-GSFC, hlm. 13',
    url: 'https://science.nasa.gov/wp-content/uploads/2023/09/Solar_Storms__Solar_Activity.pdf#page=13',
    license: 'Data NASA domain publik (hlm. 3); adaptasi soal CC BY 4.0'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Perubahan aktivitas Matahari',
      marks: 12,
      stem: [
        'Berapa banyak bintik Matahari yang terlihat melalui teleskop di Bumi? Untuk setiap tahun yang tercantum, NASA mencatat jumlah terbanyak yang teramati (N). Bacalah setiap pasangan sebagai (tahun, N).',
        '(1948, 136), (1950, 84), (1952, 31), (1954, 4)',
        '(1956, 142), (1958, 185), (1960, 112), (1962, 38)',
        '(1964, 10), (1966, 47), (1968, 106), (1970, 104), (1972, 69)'
      ].join('\n'),
      parts: [
        {
          label: 'a',
          marks: 4,
          prompt: 'Gambarlah grafik garis di kertas berpetak. Letakkan tahun pada sumbu mendatar dan N pada sumbu tegak. Beri judul yang menyebut rentang tahun, lalu tandai dan hubungkan semua pengamatan.',
          answer: 'Grafik berjudul “Bintik Matahari 1948–1972” memuat 13 titik dari (1948, 136) sampai (1972, 69), dengan ruas garis yang menghubungkan setiap pasangan titik berurutan.',
          principle: 'Pada grafik waktu, jarak mendatar yang sama mewakili selang waktu yang sama.',
          solution: 'Buat satu tanda setiap dua tahun pada sumbu mendatar. Pada sumbu tegak, salah satu skala yang mudah dibaca adalah 0 hingga 200 dengan langkah 20. Tempatkan tiap titik sesuai data, lalu hubungkan menurut urutan tahun. Sebagai pemeriksaan, garis turun hingga (1954, 4) lalu naik tajam sampai (1958, 185).',
          rubric: [
            { code: 'B1', text: 'Memberi judul yang menyebut bintik Matahari dan rentang pengamatan.' },
            { code: 'M1', text: 'Menamai kedua sumbu dan menggunakan skala teratur yang mencakup seluruh data.' },
            { code: 'A1', text: 'Menempatkan ke-13 pasangan tahun dan nilai N dengan tepat.' },
            { code: 'M1', text: 'Menghubungkan titik-titik berurutan dari tahun paling awal ke paling akhir.' }
          ]
        },
        {
          label: 'b',
          marks: 3,
          prompt: 'Carilah nilai N terendah dan tertinggi di antara 13 pengamatan. Tuliskan tahun untuk masing-masing nilai, lalu hitung selisih kedua nilai N tersebut.',
          answer: 'Nilai terendah adalah 4 pada 1954. Nilai tertinggi adalah 185 pada 1958. Selisihnya 181 bintik.',
          principle: 'Nilai ekstrem suatu kumpulan data dapat dicari dengan membandingkan seluruh pengamatan.',
          solution: 'Baca tinggi setiap titik. Titik terendah berkoordinat (1954, 4), sedangkan titik tertinggi berkoordinat (1958, 185). Selisih pada sumbu tegak adalah 185 − 4 = 181.',
          rubric: [
            { code: 'A1', text: 'Menyebut nilai minimum 4 dan tahun 1954.' },
            { code: 'A1', text: 'Menyebut nilai maksimum 185 dan tahun 1958.' },
            { code: 'A1', text: 'Memperoleh selisih 181 bintik.' }
          ]
        },
        {
          label: 'c',
          marks: 3,
          prompt: 'Sebuah titik disebut puncak lokal jika N lebih besar daripada N pada kedua titik yang tepat mendahului dan mengikutinya. Periksa tahun-tahun di antara 1948 dan 1972. Sebutkan semua puncak lokal dan buktikan dengan nilai tetangganya.',
          answer: 'Puncak lokal terdapat pada 1958 (N = 185) dan 1968 (N = 106).',
          principle: 'Titik puncak lokal memerlukan tetangga di kedua sisinya, sehingga kedua ujung deret tidak ikut diuji.',
          solution: 'Pada 1958, nilai 185 lebih tinggi daripada 142 (1956) dan 112 (1960). Pada 1968, nilai 106 lebih tinggi daripada 47 (1966) dan 104 (1970). Setiap titik dalam lainnya memiliki setidaknya satu tetangga dengan nilai lebih tinggi.',
          rubric: [
            { code: 'A1', text: 'Menemukan kedua tahun puncak dan hanya kedua tahun tersebut.' },
            { code: 'M1', text: 'Membandingkan 185 dengan kedua tetangga 142 dan 112.' },
            { code: 'M1', text: 'Membandingkan 106 dengan kedua tetangga 47 dan 104.' }
          ]
        },
        {
          label: 'd',
          marks: 2,
          prompt: 'Berapa tahun jarak antara kedua puncak lokal tadi? Jelaskan mengapa hasil ini belum cukup untuk menyimpulkan bahwa panjang setiap siklus Matahari selalu sama.',
          answer: 'Selang kedua puncak dalam data adalah 10 tahun. Kita baru mengukur satu selang antarpuncak.',
          principle: 'Untuk menilai variasi panjang siklus, kita perlu membandingkan beberapa selang antarpuncak.',
          solution: 'Kurangi tahun puncak pertama dari tahun puncak kedua. Hasilnya 1968 − 1958 = 10 tahun. Cuplikan ini hanya memuat dua puncak yang dapat diuji. Selain itu, pengamatan berselang dua tahun sehingga tinggi dan waktu puncak di antara pengamatan belum diketahui.',
          rubric: [
            { code: 'A1', text: 'Memperoleh selang 10 tahun dari 1968 dan 1958.' },
            { code: 'M1', text: 'Menjelaskan keterbatasan satu selang teramati atau keterbatasan pengambilan data dua tahunan.' }
          ]
        }
      ]
    }
  ]
};
