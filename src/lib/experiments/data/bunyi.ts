import type { Experiment } from "../types";

export const bunyiExperiments: Experiment[] = [
  {
    id: "exp-telepon-gelas",
    slug: "telepon-gelas",
    title: "Telepon Sederhana dari Gelas dan Benang",
    category: "bunyi",
    difficulty: "mudah",
    durationMinutes: 25,
    summary:
      "Rakit telepon dari dua gelas plastik dan benang, lalu buktikan bahwa bunyi dapat merambat melalui zat padat.",
    keywords: [
      "bunyi",
      "gelombang mekanik",
      "zat padat",
      "telepon gelas",
      "perambatan bunyi",
    ],
    purpose: [
      "Membuktikan bahwa bunyi dapat merambat melalui medium padat, yaitu benang.",
      "Mengamati pengaruh tegangan benang terhadap kejelasan suara yang terdengar.",
      "Menjelaskan prinsip kerja telepon sederhana berdasarkan getaran.",
    ],
    theory: {
      intro:
        "Bunyi adalah gelombang mekanik yang dihasilkan oleh benda bergetar dan memerlukan medium untuk merambat. Medium perambatan bunyi dapat berupa zat padat, zat cair, atau gas. Pada telepon gelas, medium perambatannya adalah benang yang tegang.",
      points: [
        {
          title: "Tiga syarat bunyi terdengar",
          text: "Bunyi dapat terdengar jika ada sumber bunyi, medium perambatan, dan pendengar. Tanpa medium, bunyi tidak dapat merambat.",
        },
        {
          title: "Alur getaran pada telepon gelas",
          text: "Suara dari mulut menggetarkan dasar gelas pengirim, getaran diteruskan oleh benang ke gelas penerima, lalu udara di dalam gelas bergetar dan ditangkap telinga.",
        },
        {
          title: "Pengaruh tegangan benang",
          text: "Benang yang kencang dan lurus meneruskan getaran dengan baik. Benang yang kendur tidak dapat meneruskan getaran sehingga suara melemah atau hilang.",
        },
      ],
      formulas: [
        { expression: "v = s / t", caption: "Cepat rambat bunyi (jarak tempuh per waktu)" },
        { expression: "v = λ × f", caption: "Hubungan cepat rambat, panjang gelombang, dan frekuensi" },
      ],
    },
    tools: [
      "2 gelas plastik atau gelas kertas bekas",
      "Benang katun atau benang jahit sepanjang 5–8 meter",
      "Paku atau pulpen untuk melubangi dasar gelas",
      "Selotip dan gunting",
      "Klip kertas atau tusuk gigi sebagai penahan simpul",
      "Penggaris atau meteran",
    ],
    safety: [
      "Minta bantuan orang dewasa saat melubangi dasar gelas dengan paku.",
      "Gunakan gelas plastik atau kertas agar tidak pecah dan tidak melukai tangan.",
      "Jangan menarik benang terlalu kuat dan jangan melilitkannya di leher atau jari.",
    ],
    steps: [
      {
        title: "Melubangi dasar gelas",
        detail:
          "Buat satu lubang kecil tepat di tengah dasar kedua gelas. Minta bantuan orang dewasa jika memakai paku atau gunting.",
        tip: "Lubang cukup sebesar benang agar benang mudah masuk.",
      },
      {
        title: "Mengikat benang",
        detail:
          "Masukkan salah satu ujung benang dari bagian dalam gelas ke luar melalui lubang, lalu ikatkan pada klip kertas atau buat simpul besar di bagian dalam agar benang tidak lepas.",
        tip: "Pastikan simpul menempel di dasar gelas dan tidak bocor terlalu besar.",
      },
      {
        title: "Merentangkan benang",
        detail:
          "Lakukan hal yang sama pada gelas kedua. Rentangkan benang sepanjang 5 meter hingga lurus dan tegang, tetapi jangan sampai putus.",
        tip: "Minta dua teman berjauhan sambil memegang masing-masing gelas.",
      },
      {
        title: "Menguji telepon",
        detail:
          "Satu orang berbicara pelan ke dalam gelas A, satu orang menempelkan gelas B ke telinga. Bandingkan suara saat benang tegang dan saat benang dikendurkan.",
        tip: "Bicara dengan suara normal; berteriak justru membuat suara pecah.",
      },
      {
        title: "Menguji gangguan pada benang",
        detail:
          "Saat teman sedang berbicara, sentuh benang di tengah dengan jari. Amati perubahan suara yang terdengar, lalu catat semua hasil pengamatan.",
        tip: "Sentuhan jari meredam getaran benang, jadi perubahan suaranya akan terasa jelas.",
      },
    ],
    observation: {
      intro:
        "Catat hasil pengujian telepon gelasmu pada tabel berikut.",
      columns: ["Kondisi benang", "Suara terdengar", "Keterangan"],
      rows: [
        ["Tegang dan lurus", "Jelas", "Getaran benang diteruskan dengan baik ke gelas penerima"],
        ["Kendur", "Tidak jelas / hilang", "Benang kendur tidak mampu meneruskan getaran"],
        ["Tegang tetapi disentuh jari", "Melemah / samar", "Getaran benang teredam oleh jari"],
      ],
      note: "Lakukan setiap kondisi dua kali agar hasil pengamatan lebih meyakinkan.",
    },
    expectedResults: [
      "Suara terdengar jelas ketika benang dalam keadaan tegang dan lurus.",
      "Suara melemah atau hilang ketika benang dikendurkan.",
      "Suara juga melemah ketika benang disentuh jari karena getarannya teredam.",
      "Suara tidak terdengar jelas melalui udara di antara kedua gelas yang berjauhan.",
    ],
    analysis: [
      "Suara dapat terdengar pada gelas penerima karena getaran dari suara diubah menjadi getaran dasar gelas, lalu diteruskan oleh benang yang tegang. Benang yang tegang berada pada medium padat sehingga menghantarkan getaran lebih baik daripada udara.",
      "Ketika benang dikendurkan, benang tidak lagi berada dalam keadaan lurus dan tegang. Getaran yang merambat di benang langsung teredam dan tidak sampai ke gelas penerima dengan baik.",
      "Sentuhan jari menambah redaman pada benang. Sebagian energi getaran diserap oleh jari sehingga amplitudo getaran yang mencapai gelas penerima berkurang dan suara terdengar samar.",
      "Gelas berfungsi sebagai corong yang mengumpulkan getaran udara di dalamnya. Dasar gelas yang tipis lebih mudah bergetar sehingga suara terdengar lebih jelas.",
    ],
    conclusion: [
      "Bunyi dapat merambat melalui zat padat, dalam hal ini benang yang tegang.",
      "Benang yang tegang meneruskan getaran bunyi dengan baik, sedangkan benang yang kendur atau teredam melemahkan bunyi.",
      "Telepon gelas membuktikan bahwa bunyi merupakan getaran yang memerlukan medium untuk merambat.",
    ],
    questions: [
      {
        id: "telepon-q1",
        question: "Medium utama perambatan bunyi pada telepon gelas adalah …",
        options: ["Udara di sekitar gelas", "Benang yang tegang", "Cahaya", "Air di dalam gelas"],
        answer: "Benang yang tegang",
        explanation:
          "Pada telepon gelas, getaran suara diteruskan dari dasar gelas pengirim melalui benang yang tegang menuju gelas penerima.",
      },
      {
        id: "telepon-q2",
        question: "Bunyi paling cepat merambat melalui …",
        options: ["Ruang hampa", "Gas", "Zat cair", "Zat padat"],
        answer: "Zat padat",
        explanation:
          "Partikel zat padat sangat rapat dan terikat kuat sehingga getaran diteruskan paling cepat. Bunyi tidak dapat merambat di ruang hampa.",
      },
      {
        id: "telepon-q3",
        question:
          "Mengapa suara tidak terdengar jelas ketika benang dikendurkan?",
        options: [
          "Benang berubah warna",
          "Getaran tidak diteruskan dengan baik ke gelas penerima",
          "Udara di dalam gelas habis",
          "Bunyi berubah menjadi cahaya",
        ],
        answer: "Getaran tidak diteruskan dengan baik ke gelas penerima",
        explanation:
          "Benang yang kendur tidak tegang sehingga getaran teredam dan tidak sampai ke gelas penerima dengan baik.",
      },
    ],
  },
  {
    id: "exp-resonansi-gelas-air",
    slug: "resonansi-gelas-air",
    title: "Resonansi Gelas Berisi Air",
    category: "bunyi",
    difficulty: "sedang",
    durationMinutes: 35,
    summary:
      "Ketuk gelas berisi air dengan volume berbeda dan temukan hubungan antara banyaknya air dengan tinggi rendahnya nada.",
    keywords: [
      "resonansi",
      "tinggi nada",
      "frekuensi",
      "gelas air",
      "kolom udara",
    ],
    purpose: [
      "Mengamati bahwa bunyi dihasilkan oleh benda yang bergetar.",
      "Menyelidiki pengaruh volume air terhadap tinggi rendahnya nada gelas.",
      "Menjelaskan hubungan frekuensi getaran dengan tinggi nada serta peran kolom udara di dalam gelas.",
    ],
    theory: {
      intro:
        "Saat gelas diketuk, gelas dan air di dalamnya bergetar sehingga menghasilkan bunyi. Tinggi rendahnya nada yang terdengar bergantung pada frekuensi getaran: getaran yang lebih cepat menghasilkan nada yang lebih tinggi.",
      points: [
        {
          title: "Nada dan frekuensi",
          text: "Nada tinggi dihasilkan oleh getaran dengan frekuensi besar, sedangkan nada rendah dihasilkan oleh getaran dengan frekuensi kecil. Frekuensi adalah banyaknya getaran per sekon.",
        },
        {
          title: "Pengaruh air terhadap getaran",
          text: "Semakin banyak air di dalam gelas, semakin besar massa yang ikut bergetar. Massa yang lebih besar membuat getaran lebih lambat sehingga frekuensinya mengecil dan nadanya menjadi lebih rendah.",
        },
        {
          title: "Kolom udara dan resonansi",
          text: "Gelas juga memiliki kolom udara di atas permukaan air. Ketika air ditambah, kolom udara menjadi lebih pendek. Kolom udara dapat beresonansi dan memperkuat bunyi, tetapi pada gelas yang diketuk, tinggi nada terutama ditentukan oleh getaran gelas dan air.",
        },
      ],
      formulas: [
        { expression: "f = 1 / T", caption: "Frekuensi (Hz) dari periode getaran (s)" },
        { expression: "v = λ × f", caption: "Hubungan cepat rambat bunyi, panjang gelombang, dan frekuensi" },
      ],
    },
    tools: [
      "4 gelas bening dengan bentuk dan ukuran sama",
      "Air secukupnya",
      "Sendok logam atau kayu",
      "Pewarna makanan atau tisu berwarna (opsional)",
      "Penggaris",
      "Stopwatch di ponsel",
      "Gelas ukur atau botol berlabel untuk menakar air",
    ],
    safety: [
      "Gunakan gelas plastik tebal atau gelas kaca yang tidak mudah pecah.",
      "Ketuk gelas dengan lembut; jangan memukul terlalu keras agar gelas tidak pecah.",
      "Jauhkan gelas dari tepi meja dan segera keringkan air yang tumpah agar lantai tidak licin.",
    ],
    steps: [
      {
        title: "Menyiapkan empat gelas",
        detail:
          "Susun empat gelas identik di atas meja. Isi gelas A dengan 50 ml air, B dengan 100 ml, C dengan 150 ml, dan D dengan 200 ml.",
        tip: "Gunakan takaran yang sama agar perbandingannya adil.",
      },
      {
        title: "Mengetuk gelas",
        detail:
          "Ketuk perlahan bagian atas setiap gelas dengan sendok satu kali. Dengarkan bunyi yang dihasilkan dan catat perkiraan nadanya.",
        tip: "Ketuk pada titik yang sama di setiap gelas agar bunyi mudah dibandingkan.",
      },
      {
        title: "Mengurutkan nada",
        detail:
          "Urutkan gelas dari nada terendah ke nada tertinggi. Tuliskan urutannya di tabel pengamatan.",
        tip: "Bandingkan dua gelas berdekatan terlebih dahulu untuk memastikan urutannya.",
      },
      {
        title: "Mengukur tinggi kolom",
        detail:
          "Ukur tinggi kolom air dan perkirakan tinggi kolom udara di atas air pada setiap gelas dengan penggaris.",
        tip: "Tinggi kolom udara = tinggi gelas − tinggi kolom air.",
      },
      {
        title: "Menguji dengan melodi",
        detail:
          "Coba ketuk gelas secara berurutan untuk memainkan melodi sederhana, misalnya naik-turun. Minta teman menebak gelas mana yang nadanya paling tinggi tanpa melihat isi gelas.",
        tip: "Gelas dengan air paling sedikit akan berbunyi paling tinggi.",
      },
    ],
    observation: {
      intro:
        "Catat hasil pengamatanmu pada tabel berikut. Perkiraan tinggi kolom dapat berbeda tergantung ukuran gelas yang kamu gunakan.",
      columns: [
        "Gelas",
        "Volume air (ml)",
        "Tinggi kolom air (cm)",
        "Perkiraan nada",
        "Urutan frekuensi",
      ],
      rows: [
        ["A", "50", "2", "Tinggi", "4 (tertinggi)"],
        ["B", "100", "4", "Agak tinggi", "3"],
        ["C", "150", "6", "Agak rendah", "2"],
        ["D", "200", "8", "Rendah", "1 (terendah)"],
      ],
      note: "Urutan 1 berarti frekuensi paling kecil (nada terendah), urutan 4 berarti frekuensi paling besar (nada tertinggi).",
    },
    expectedResults: [
      "Gelas dengan air paling sedikit (A) menghasilkan nada paling tinggi.",
      "Gelas dengan air paling banyak (D) menghasilkan nada paling rendah.",
      "Semakin banyak air, semakin rendah nada yang terdengar.",
      "Gelas dengan bentuk dan ukuran berbeda dapat menghasilkan nada yang sedikit berbeda meskipun volume airnya sama.",
    ],
    analysis: [
      "Ketukan sendok memberi energi getaran pada gelas dan air. Gelas dengan sedikit air memiliki massa bergetar yang lebih kecil sehingga dapat bergetar lebih cepat, frekuensinya lebih besar, dan nadanya lebih tinggi.",
      "Ketika air ditambah, massa yang harus ikut bergetar bertambah besar. Untuk gaya pemulih yang relatif sama, benda bermassa lebih besar bergetar lebih lambat sehingga frekuensinya menurun dan nada menjadi lebih rendah.",
      "Kolom udara di atas air juga berperan sebagai resonator. Semakin sedikit air, kolom udaranya semakin panjang. Namun, pada gelas yang diketuk, perubahan tinggi nada jauh lebih dipengaruhi oleh getaran gelas dan air daripada oleh kolom udara.",
      "Perbedaan kecil pada hasil pengamatan dapat disebabkan oleh bentuk gelas yang tidak benar-benar identik, ketukan yang tidak sama kuat, serta kemampuan telinga membedakan nada yang berdekatan.",
    ],
    conclusion: [
      "Bunyi dihasilkan oleh benda yang bergetar, dan tinggi nada bergantung pada frekuensinya.",
      "Semakin banyak air di dalam gelas, semakin rendah nada yang dihasilkan karena massa yang bergetar bertambah.",
      "Semakin sedikit air, semakin tinggi nada gelas karena getarannya lebih cepat (frekuensi lebih besar).",
    ],
    questions: [
      {
        id: "gelas-q1",
        question:
          "Gelas yang berisi air paling banyak akan menghasilkan nada …",
        options: ["Paling tinggi", "Paling rendah", "Sama dengan gelas kosong", "Tidak dapat berbunyi"],
        answer: "Paling rendah",
        explanation:
          "Air yang lebih banyak menambah massa yang bergetar sehingga frekuensi getaran mengecil dan nada menjadi lebih rendah.",
      },
      {
        id: "gelas-q2",
        question: "Nada tinggi dihasilkan oleh getaran dengan …",
        options: [
          "Frekuensi kecil",
          "Frekuensi besar",
          "Periode besar",
          "Amplitudo nol",
        ],
        answer: "Frekuensi besar",
        explanation:
          "Semakin besar frekuensi getaran, semakin tinggi nada yang terdengar. Frekuensi berbanding terbalik dengan periode.",
      },
      {
        id: "gelas-q3",
        question:
          "Alasan utama menambah air membuat nada gelas menjadi lebih rendah adalah …",
        options: [
          "Air menyerap semua bunyi",
          "Massa yang bergetar bertambah sehingga getaran lebih lambat",
          "Udara di dalam gelas menghilang",
          "Sendok menjadi lebih berat",
        ],
        answer: "Massa yang bergetar bertambah sehingga getaran lebih lambat",
        explanation:
          "Massa air yang ikut bergetar menambah kelembaman sistem. Akibatnya frekuensi getaran turun dan nada terdengar lebih rendah.",
      },
    ],
  },
  {
    id: "exp-kecepatan-bunyi-gema",
    slug: "kecepatan-bunyi-gema",
    title: "Mengukur Cepat Rambat Bunyi dengan Gema",
    category: "bunyi",
    difficulty: "sulit",
    durationMinutes: 50,
    summary:
      "Manfaatkan pantulan bunyi (gema) di dinding atau tebing jauh untuk memperkirakan cepat rambat bunyi di udara.",
    keywords: [
      "gema",
      "pemantulan bunyi",
      "cepat rambat bunyi",
      "pengukuran",
      "ketidakpastian",
    ],
    purpose: [
      "Menentukan cepat rambat bunyi di udara menggunakan metode gema.",
      "Menerapkan rumus v = 2s/t pada peristiwa pemantulan bunyi.",
      "Menganalisis faktor-faktor yang memengaruhi ketelitian hasil pengukuran.",
    ],
    theory: {
      intro:
        "Gema adalah bunyi pantul yang terdengar setelah bunyi asli selesai. Gema terjadi ketika bunyi menumbuk permukaan keras dan lebar, lalu dipantulkan kembali ke pendengar. Dengan mengukur jarak ke pemantul dan waktu tempuh bunyi, cepat rambat bunyi dapat diperkirakan.",
      points: [
        {
          title: "Syarat gema terdengar",
          text: "Telinga membutuhkan selang waktu sekitar 0,1 sekon untuk membedakan bunyi pantul dari bunyi asli. Karena cepat rambat bunyi di udara sekitar 340 m/s, jarak pemantul minimal sekitar 17 meter.",
        },
        {
          title: "Jarak tempuh bunyi",
          text: "Bunyi menempuh jarak pergi ke dinding dan kembali ke pendengar, sehingga total jaraknya 2s. Jika waktu tempuh total adalah t, maka cepat rambat bunyi v = 2s/t.",
        },
        {
          title: "Pengaruh suhu udara",
          text: "Cepat rambat bunyi di udara sedikit bergantung pada suhu. Semakin tinggi suhu udara, semakin cepat bunyi merambat, dengan pendekatan v ≈ 331 + 0,6T m/s (T dalam °C).",
        },
      ],
      formulas: [
        { expression: "v = 2s / t", caption: "Cepat rambat bunyi dari pantulan (s = jarak ke pemantul)" },
        { expression: "v ≈ 331 + 0,6 T", caption: "Perkiraan cepat rambat bunyi di udara pada suhu T °C" },
      ],
    },
    tools: [
      "Dinding gedung, tebing, atau pagar beton tinggi sebagai pemantul",
      "Lapangan atau koridor dengan jarak minimal 17 meter",
      "Dua potong papan kayu untuk saling bertepuk",
      "Stopwatch di ponsel atau aplikasi perekam suara",
      "Meteran panjang, tali ukur, atau pengukur jarak laser",
      "Kalkulator dan alat tulis",
    ],
    safety: [
      "Pilih lokasi yang aman dan jauh dari jalan raya, kabel listrik, atau area yang ramai.",
      "Lakukan pengukuran jarak bersama teman dan jangan berdiri di tepi tebing atau ketinggian.",
      "Jangan berteriak terlalu keras atau terlalu lama agar tidak mengganggu orang lain di sekitar lokasi.",
    ],
    steps: [
      {
        title: "Memilih lokasi dan mengukur jarak",
        detail:
          "Pilih dinding atau tebing besar yang keras. Ukur jarak s dari posisi pengamat ke permukaan pemantul menggunakan meteran atau tongkat ukur. Jika tidak ada pemantul alami, gunakan papan kayu besar dan rapatkan di dinding.",
        tip: "Jarak minimal 17 meter agar gema dapat dibedakan dari bunyi asli.",
      },
      {
        title: "Menyiapkan pengamat",
        detail:
          "Berdiri di titik yang sudah diukur. Minta satu teman memegang stopwatch dan siap mencatat waktu saat mendengar bunyi asli dan gema.",
        tip: "Gunakan satu titik acuan yang sama untuk semua percobaan.",
      },
      {
        title: "Membunyikan sumber bunyi",
        detail:
          "Bertepuklah dengan dua papan kayu atau tepuk tangan sekali dengan tajam. Catat waktu dari bunyi asli hingga gema terdengar.",
        tip: "Bunyi yang pendek dan keras lebih mudah dibedakan pantulannya.",
      },
      {
        title: "Mengulang pengukuran",
        detail:
          "Ulangi langkah 3 sebanyak 5–10 kali dan catat setiap waktu t. Jika gema sulit dibedakan, rekam suara dengan ponsel lalu amati dua lonjakan suara pada grafik rekaman.",
        tip: "Pengulangan membantu mengurangi kesalahan reaksi manusia.",
      },
      {
        title: "Menghitung cepat rambat bunyi",
        detail:
          "Hitung waktu rata-rata, lalu gunakan v = 2s/t. Bandingkan hasilmu dengan nilai teori 340 m/s dan hitung selisih relatifnya dalam persen.",
        tip: "Selisih relatif = |v hasil − 340| / 340 × 100%.",
      },
      {
        title: "Memeriksa pengaruh suhu",
        detail:
          "Jika ada termometer, catat suhu udara. Bandingkan hasil pengukuranmu dengan perkiraan v ≈ 331 + 0,6T. Tuliskan kesimpulan tentang ketelitian pengukuran.",
        tip: "Perubahan suhu 10 °C hanya mengubah cepat rambat bunyi sekitar 6 m/s.",
      },
    ],
    observation: {
      intro:
        "Berikut contoh data pengukuran dengan jarak ke dinding s = 34 meter. Waktu reaksi manusia membuat hasil tiap percobaan dapat berbeda.",
      columns: [
        "Percobaan",
        "Jarak s (m)",
        "Waktu gema t (s)",
        "v = 2s/t (m/s)",
        "Selisih terhadap 340 m/s (%)",
      ],
      rows: [
        ["1", "34", "0,20", "340", "0"],
        ["2", "34", "0,19", "358", "5,3"],
        ["3", "34", "0,21", "324", "4,7"],
        ["4", "34", "0,20", "340", "0"],
        ["Rata-rata", "34", "0,20", "340", "0"],
      ],
      note: "Total jarak tempuh bunyi adalah 2s = 68 m. Semakin panjang jarak pengukuran, semakin kecil pengaruh kesalahan reaksi stopwatch.",
    },
    expectedResults: [
      "Gema terdengar sesaat setelah bunyi asli, terutama jika jarak ke pemantul lebih dari 17 meter.",
      "Cepat rambat bunyi hasil perhitungan berkisar sekitar 320–360 m/s, mendekati nilai teori 340 m/s.",
      "Hasil pengukuran dengan stopwatch manual memiliki selisih cukup besar karena waktu tempuh yang sangat singkat.",
      "Cepat rambat bunyi sedikit lebih besar pada suhu udara yang lebih tinggi.",
    ],
    analysis: [
      "Dengan jarak 34 m dan waktu rata-rata 0,20 s, diperoleh v = 2s/t = 2 × 34 / 0,20 = 340 m/s. Hasil ini sesuai dengan cepat rambat bunyi di udara pada suhu sekitar 15–20 °C.",
      "Faktor 2 pada rumus muncul karena bunyi menempuh jarak dua kali jarak pengamat ke pemantul, yaitu pergi dan kembali. Jika jarak tempuh dihitung hanya s, hasil v akan menjadi setengah dari nilai sebenarnya.",
      "Waktu tempuh bunyi hanya sekitar 0,2 sekon, sedangkan waktu reaksi manusia yang menekan stopwatch bisa mencapai 0,1–0,3 sekon. Karena itu, satu percobaan saja kurang akurat. Pengulangan atau penggunaan perekaman suara dapat mengurangi kesalahan.",
      "Tidak semua permukaan memantulkan bunyi dengan baik. Dinding keras dan lebar memantulkan bunyi dengan kuat, sedangkan permukaan lunak seperti tumbuhan atau kain menyerap sebagian bunyi sehingga gema melemah.",
      "Suhu udara memengaruhi kecepatan partikel udara. Pada suhu 20 °C, perkiraan cepat rambat bunyi adalah 331 + 0,6 × 20 = 343 m/s, sedikit lebih tinggi daripada hasil pada suhu dingin.",
    ],
    conclusion: [
      "Gema terjadi karena bunyi dipantulkan oleh permukaan keras, dan baru terdengar jika jarak pemantul cukup jauh (sekitar 17 meter atau lebih).",
      "Cepat rambat bunyi di udara dapat diperkirakan dengan rumus v = 2s/t, dan hasilnya mendekati 340 m/s.",
      "Ketelitian pengukuran sangat dipengaruhi oleh waktu reaksi manusia sehingga perlu pengulangan dan jarak pengukuran yang memadai.",
    ],
    questions: [
      {
        id: "gema-q1",
        question:
          "Rumus yang tepat untuk menghitung cepat rambat bunyi dari peristiwa gema adalah …",
        options: ["v = s / t", "v = 2s / t", "v = s × t", "v = t / 2s"],
        answer: "v = 2s / t",
        explanation:
          "Bunyi menempuh jarak pergi-pulang sebesar 2s dalam waktu t, sehingga v = 2s/t.",
      },
      {
        id: "gema-q2",
        question:
          "Bunyi dipantulkan oleh dinding yang berjarak 68 meter dan gema terdengar setelah 0,40 sekon. Cepat rambat bunyi tersebut adalah …",
        options: ["85 m/s", "170 m/s", "340 m/s", "680 m/s"],
        answer: "340 m/s",
        explanation: "v = 2s/t = 2 × 68 / 0,40 = 136 / 0,40 = 340 m/s.",
      },
      {
        id: "gema-q3",
        question: "Gema tidak terdengar di dalam ruangan kecil karena …",
        options: [
          "Bunyi tidak dapat dipantulkan di dalam ruangan",
          "Selang waktu pantul terlalu pendek sehingga menyatu dengan bunyi asli",
          "Kecepatan bunyi menjadi nol",
          "Udara di ruangan kecil tidak ada",
        ],
        answer:
          "Selang waktu pantul terlalu pendek sehingga menyatu dengan bunyi asli",
        explanation:
          "Telinga membutuhkan selang waktu sekitar 0,1 sekon untuk membedakan bunyi pantul. Di ruangan kecil, pantulan datang terlalu cepat sehingga hanya terdengar sebagai bunyi asli yang sedikit diperkuat.",
      },
    ],
  },
];
