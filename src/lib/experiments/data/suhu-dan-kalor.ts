import type { Experiment } from "../types";

export const suhuDanKalorExperiments: Experiment[] = [
  {
    id: "exp-perpindahan-kalor-sendok",
    slug: "perpindahan-kalor-sendok",
    title: "Menyelidiki Perpindahan Kalor dengan Sendok",
    category: "suhu-dan-kalor",
    difficulty: "mudah",
    durationMinutes: 25,
    summary:
      "Rendam sendok logam, plastik, dan kayu dalam air hangat, lalu bandingkan kecepatan kalor merambat melalui setiap bahan.",
    keywords: [
      "kalor",
      "konduksi",
      "konduktor",
      "isolator",
      "suhu",
    ],
    purpose: [
      "Membuktikan bahwa kalor berpindah dari benda bersuhu tinggi ke benda bersuhu lebih rendah.",
      "Membandingkan kecepatan perpindahan kalor melalui bahan logam, plastik, dan kayu.",
      "Membedakan bahan konduktor dan isolator panas dalam kehidupan sehari-hari.",
    ],
    theory: {
      intro:
        "Kalor adalah energi yang berpindah dari benda bersuhu tinggi ke benda bersuhu lebih rendah. Perpindahan kalor dapat terjadi melalui tiga cara, yaitu konduksi, konveksi, dan radiasi. Pada percobaan ini kita mengamati perpindahan kalor secara konduksi.",
      points: [
        {
          title: "Konduksi",
          text: "Konduksi adalah perpindahan kalor melalui zat padat tanpa disertai perpindahan partikel-partikel zat tersebut. Energi kalor diteruskan dari partikel ke partikel di sebelahnya.",
        },
        {
          title: "Konduktor dan isolator",
          text: "Bahan yang mudah menghantarkan kalor disebut konduktor, misalnya logam. Bahan yang sulit menghantarkan kalor disebut isolator, misalnya kayu, plastik, dan kain.",
        },
        {
          title: "Mengapa logam cepat panas",
          text: "Di dalam logam terdapat banyak elektron bebas yang dapat bergerak cepat dan membawa energi kalor. Karena itu, sendok logam menjadi hangat lebih cepat daripada sendok plastik atau kayu.",
        },
      ],
      formulas: [
        { expression: "Q = m × c × ΔT", caption: "Kalor yang diterima atau dilepas benda" },
        { expression: "H = k A ΔT / L", caption: "Laju konduksi panas pada zat padat (k = konduktivitas termal)" },
      ],
    },
    tools: [
      "3 sendok dengan bahan berbeda: logam, plastik, dan kayu",
      "3 gelas atau mug",
      "Air hangat (sekitar 50–60 °C), bukan air mendidih",
      "Termometer (opsional)",
      "Stopwatch di ponsel",
      "Kain atau serbet untuk memegang gelas",
    ],
    safety: [
      "Gunakan air hangat dari keran, jangan air mendidih, agar tidak membakar kulit.",
      "Jangan memindahkan gelas panas secara tiba-tiba dan pegang gelas dengan kain.",
      "Jangan menuangkan air panas ke gelas kaca dingin karena gelas dapat pecah.",
    ],
    steps: [
      {
        title: "Menyiapkan tiga gelas",
        detail:
          "Isi tiga gelas dengan air hangat dalam jumlah dan suhu yang sama, sekitar 50–60 °C. Pastikan ketiganya diisi bersamaan agar suhu awalnya sama.",
        tip: "Gunakan termometer atau rasakan dengan hati-hati untuk memastikan suhunya sama.",
      },
      {
        title: "Memasukkan sendok",
        detail:
          "Masukkan sendok logam, plastik, dan kayu ke dalam masing-masing gelas pada waktu yang bersamaan. Letakkan bagian gagang di sisi atas gelas.",
        tip: "Pegang sendok hanya pada bagian gagang yang masih di atas, jangan sampai tercelup.",
      },
      {
        title: "Mengamati setelah satu menit",
        detail:
          "Setelah 1 menit, sentuh perlahan bagian gagang setiap sendok yang berada di atas gelas. Catat mana yang terasa paling hangat.",
        tip: "Sentuh dengan punggung jari agar lebih peka terhadap perbedaan suhu.",
      },
      {
        title: "Mengamati setelah tiga menit",
        detail:
          "Ulangi pengamatan setelah 3 menit. Bandingkan perubahan suhu gagang setiap sendok dari waktu ke waktu.",
        tip: "Jangan membandingkan bagian sendok yang tercelup air, tetapi bagian gagang yang kering.",
      },
      {
        title: "Menyimpulkan",
        detail:
          "Urutkan sendok dari yang paling cepat menghantarkan kalor ke yang paling lambat. Kelompokkan bahan mana yang termasuk konduktor dan isolator.",
        tip: "Logam akan menjadi yang paling cepat hangat, diikuti plastik, lalu kayu.",
      },
    ],
    observation: {
      intro:
        "Catat hasil pengamatanmu pada tabel berikut. Gangguan rasa hangat dapat berbeda pada setiap orang, jadi bandingkan secara relatif.",
      columns: [
        "Bahan sendok",
        "Gagang setelah 1 menit",
        "Gagang setelah 3 menit",
        "Kesimpulan",
      ],
      rows: [
        ["Logam", "Terasa hangat", "Semakin hangat", "Konduktor baik, kalor merambat cepat"],
        ["Plastik", "Masih dingin", "Sedikit hangat", "Isolator, kalor merambat lambat"],
        ["Kayu", "Masih dingin", "Tetap dingin / sedikit hangat", "Isolator, kalor merambat paling lambat"],
      ],
      note: "Jika tersedia termometer, ukur suhu gagang atau suhu air pada setiap gelas untuk memperoleh data yang lebih teliti.",
    },
    expectedResults: [
      "Gagang sendok logam terasa paling cepat hangat dibandingkan sendok plastik dan kayu.",
      "Gagang sendok plastik menjadi hangat lebih lambat daripada logam.",
      "Gagang sendok kayu terasa paling lambat panas, bahkan setelah beberapa menit.",
      "Kalor berpindah dari air hangat yang bersuhu lebih tinggi ke sendok yang bersuhu lebih rendah sampai suhunya mendekati sama.",
    ],
    analysis: [
      "Air hangat memiliki suhu lebih tinggi daripada sendok. Sesuai prinsip perpindahan kalor, kalor berpindah dari air ke sendok melalui konduksi. Bagian sendok yang tercelup menerima kalor, lalu meneruskannya ke bagian gagang.",
      "Sendok logam terasa paling cepat hangat karena logam memiliki konduktivitas termal yang tinggi, yaitu sekitar 50 W/m·K untuk baja dan lebih besar lagi untuk aluminium. Logam juga memiliki banyak elektron bebas yang cepat membawa energi kalor.",
      "Plastik dan kayu memiliki konduktivitas termal yang jauh lebih kecil, sekitar 0,1–0,3 W/m·K. Bahan ini menghantarkan kalor dengan lambat sehingga gagangnya tetap terasa dingin lebih lama. Karena itu, kayu dan plastik digunakan sebagai pegangan alat masak.",
      "Suhu air di dalam gelas juga perlahan-lahan turun karena melepas kalor ke sendok, ke gelas, dan ke udara sekitar. Perpindahan kalor berhenti ketika suhu sendok dan air mencapai keseimbangan termal.",
    ],
    conclusion: [
      "Kalor berpindah dari benda bersuhu tinggi ke benda bersuhu lebih rendah.",
      "Logam adalah konduktor panas yang baik sehingga menghantarkan kalor lebih cepat daripada plastik dan kayu.",
      "Plastik dan kayu adalah isolator panas sehingga sering digunakan sebagai pegangan alat yang panas.",
    ],
    questions: [
      {
        id: "kalor-q1",
        question:
          "Perpindahan kalor melalui zat padat tanpa disertai perpindahan partikel-partikel zat tersebut disebut …",
        options: ["Konveksi", "Radiasi", "Konduksi", "Pemuaian"],
        answer: "Konduksi",
        explanation:
          "Konduksi adalah perpindahan kalor melalui zat padat. Energi kalor diteruskan dari partikel ke partikel tanpa memindahkan partikel zatnya.",
      },
      {
        id: "kalor-q2",
        question:
          "Gagang sendok logam terasa lebih cepat panas daripada sendok kayu karena …",
        options: [
          "Logam merupakan konduktor panas yang baik",
          "Kayu memiliki massa lebih besar",
          "Logam menyerap air lebih banyak",
          "Kayu tidak dapat menerima kalor",
        ],
        answer: "Logam merupakan konduktor panas yang baik",
        explanation:
          "Logam memiliki konduktivitas termal tinggi dan elektron bebas yang mudah membawa energi kalor, sehingga kalor merambat lebih cepat melalui logam.",
      },
      {
        id: "kalor-q3",
        question: "Kalor akan berpindah dari benda yang …",
        options: [
          "Bersuhu rendah ke benda bersuhu tinggi",
          "Bersuhu tinggi ke benda bersuhu rendah",
          "Bermassa besar ke benda bermassa kecil",
          "Berwarna gelap ke benda berwarna terang",
        ],
        answer: "Bersuhu tinggi ke benda bersuhu rendah",
        explanation:
          "Perpindahan kalor berlangsung secara alami dari benda bersuhu lebih tinggi ke benda bersuhu lebih rendah hingga tercapai keseimbangan termal.",
      },
    ],
  },
  {
    id: "exp-termometer-sederhana",
    slug: "termometer-sederhana",
    title: "Membuat dan Mengkalibrasi Termometer Sederhana",
    category: "suhu-dan-kalor",
    difficulty: "sedang",
    durationMinutes: 40,
    summary:
      "Rakit termometer dari botol kaca, air berwarna, dan sedotan, lalu buat skalanya menggunakan titik es melebur dan air mendidih.",
    keywords: [
      "termometer",
      "pemuaian",
      "kalibrasi",
      "suhu",
      "zat cair",
    ],
    purpose: [
      "Membuat termometer zat cair sederhana dari bahan-bahan yang mudah ditemukan.",
      "Menjelaskan prinsip pemuaian zat cair sebagai dasar kerja termometer.",
      "Mengkalibrasi skala termometer sederhana dan membandingkan hasil ukurnya dengan termometer pembanding.",
    ],
    theory: {
      intro:
        "Termometer adalah alat untuk mengukur suhu. Termometer zat cair bekerja berdasarkan pemuaian zat cair ketika dipanaskan. Ketika suhu naik, zat cair memuai sehingga permukaannya naik di dalam pipa yang sempit.",
      points: [
        {
          title: "Pemuaian zat cair",
          text: "Hampir semua zat cair memuai ketika dipanaskan dan menyusut ketika didinginkan. Pada termometer sederhana, air berwarna di dalam botol memuai lebih besar daripada botolnya sehingga naik melalui sedotan.",
        },
        {
          title: "Titik tetap bawah dan atas",
          text: "Skala termometer dibuat dengan dua titik acuan, yaitu titik tetap bawah (suhu es melebur, 0 °C) dan titik tetap atas (suhu air mendidih pada tekanan 1 atm, 100 °C). Jarak antara kedua titik dibagi menjadi 100 bagian yang sama.",
        },
        {
          title: "Keterbatasan termometer air",
          text: "Air tidak ideal untuk termometer karena mengalami anomali, yaitu menyusut saat dipanaskan dari 0 °C sampai 4 °C. Selain itu, air membeku pada 0 °C dan menguap pada 100 °C sehingga rentang ukurnya terbatas. Termometer rumah tangga biasanya memakai alkohol atau raksa.",
        },
      ],
      formulas: [
        { expression: "ΔV = V₀ × γ × ΔT", caption: "Pemuaian volume zat cair" },
        { expression: "T = (L − L₀) / (L₁₀₀ − L₀) × 100 °C", caption: "Menghitung suhu dari tinggi kolom pada termometer yang dikalibrasi" },
      ],
    },
    tools: [
      "1 botol kaca kecil bermulut sempit (misalnya botol selai atau botol sirup kecil)",
      "Air bersih dan pewarna makanan",
      "1 sedotan bening atau pipa plastik kecil",
      "Plastisin atau lilin mainan untuk menyegel mulut botol",
      "Es batu dan air untuk titik 0 °C",
      "Air mendidih dalam wadah (disiapkan orang dewasa)",
      "Termometer pembanding (termometer ruangan atau digital)",
      "Penggaris, spidol permanen, dan gelas",
    ],
    safety: [
      "Gunakan air panas dari keran atau air mendidih yang sudah dituang ke wadah; jangan memanaskan botol kaca langsung di atas api.",
      "Celupkan botol kaca ke air panas secara perlahan agar botol tidak pecah karena perubahan suhu mendadak.",
      "Jangan menutup sedotan; biarkan terbuka agar tekanan udara tidak menumpuk di dalam botol.",
    ],
    steps: [
      {
        title: "Merakit termometer",
        detail:
          "Isi botol kaca dengan air berwarna hingga hampir penuh. Masukkan sedotan sehingga ujung bawahnya tercelup air dan ujung atasnya menonjol sekitar 10 cm. Segel mulut botol dengan plastisin di sekitar sedotan.",
        tip: "Pastikan tidak ada celah udara di sekitar sedotan agar air hanya naik melalui sedotan.",
      },
      {
        title: "Menentukan titik tetap bawah",
        detail:
          "Letakkan botol di dalam gelas berisi es batu dan sedikit air selama ± 5 menit. Setelah tinggi air di sedotan stabil, tandai permukaan air dengan spidol sebagai titik 0 °C.",
        tip: "Jangan menggetarkan botol saat menandai agar ketinggian air tidak berubah.",
      },
      {
        title: "Menentukan titik tetap atas",
        detail:
          "Dengan bantuan orang dewasa, celupkan botol perlahan-lahan ke dalam wadah berisi air mendidih. Tunggu ± 5 menit sampai tinggi air di sedotan stabil, lalu tandai sebagai titik 100 °C.",
        tip: "Pegang botol dengan kain atau sarung tangan tahan panas.",
      },
      {
        title: "Membuat skala",
        detail:
          "Ukur jarak antara tanda 0 °C dan 100 °C dengan penggaris. Bagi jarak tersebut menjadi 10 bagian yang sama, lalu setiap bagian bernilai 10 °C. Tuliskan angka pada skala.",
        tip: "Jika jarak 0–100 °C adalah 8 cm, maka setiap 0,8 cm mewakili 10 °C.",
      },
      {
        title: "Menguji termometer",
        detail:
          "Gunakan termometer sederhanamu untuk mengukur suhu air keran ruangan dan air hangat. Pada saat yang sama, ukur suhu air yang sama dengan termometer pembanding. Catat kedua hasilnya.",
        tip: "Tunggu 2–3 menit setiap pengukuran agar tinggi kolom air stabil.",
      },
      {
        title: "Menghitung dan membandingkan",
        detail:
          "Hitung suhu hasil pengukuran dengan rumus T = (L − L₀)/(L₁₀₀ − L₀) × 100 °C. Bandingkan dengan termometer pembanding dan hitung selisihnya.",
        tip: "Gunakan satuan cm untuk semua panjang agar perhitungan konsisten.",
      },
    ],
    observation: {
      intro:
        "Berikut contoh data dengan tinggi kolom air pada 0 °C sebesar L₀ = 2,0 cm dan pada 100 °C sebesar L₁₀₀ = 10,0 cm.",
      columns: [
        "Kondisi air uji",
        "Tinggi kolom L (cm)",
        "Suhu termometer sederhana (°C)",
        "Suhu pembanding (°C)",
        "Selisih (°C)",
      ],
      rows: [
        ["Es melebur", "2,0", "0", "0", "0"],
        ["Air keran ruangan", "4,4", "30", "30", "0"],
        ["Air hangat", "6,0", "50", "49", "1"],
      ],
      note: "Contoh perhitungan untuk air hangat: T = (6,0 − 2,0)/(10,0 − 2,0) × 100 = 50 °C.",
    },
    expectedResults: [
      "Permukaan air berwarna di dalam sedotan naik ketika botol dicelupkan ke air panas dan turun ketika didinginkan.",
      "Tinggi kolom air pada suhu 0 °C dan 100 °C dapat ditandai sebagai titik tetap bawah dan titik tetap atas.",
      "Skala termometer sederhana dapat dibuat dengan membagi jarak kedua titik tetap menjadi 100 bagian yang sama.",
      "Hasil pengukuran termometer sederhana mendekati termometer pembanding, dengan selisih sekitar 1–3 °C.",
    ],
    analysis: [
      "Ketika botol dicelupkan ke air panas, air di dalam botol menerima kalor sehingga suhunya naik dan volumenya memuai. Karena air memuai lebih besar daripada botol kaca, permukaan air naik melalui sedotan yang sempit. Kenaikan yang kecil dapat terlihat jelas karena penampang sedotan sangat kecil.",
      "Sebaliknya, saat botol dicelupkan ke es, air melepas kalor sehingga menyusut dan permukaan air di sedotan turun. Perubahan tinggi kolom inilah yang dijadikan dasar pengukuran suhu.",
      "Dengan L₀ = 2,0 cm dan L₁₀₀ = 10,0 cm, setiap kenaikan 10 °C setara dengan kenaikan kolom 0,8 cm. Untuk air hangat dengan L = 6,0 cm, suhunya adalah (6,0 − 2,0)/8,0 × 100 = 50 °C. Hasil ini sangat dekat dengan termometer pembanding.",
      "Selisih hasil pengukuran dapat disebabkan oleh suhu botol yang belum stabil, skala yang dibuat kurang tepat, posisi mata saat membaca skala, serta pengaruh suhu ruangan. Selain itu, air mengalami anomali pada suhu 0–4 °C sehingga termometer air tidak akurat pada rentang tersebut.",
      "Waktu tanggapan termometer sederhana lebih lama karena massa air di dalam botol cukup besar dan dinding kaca menghambat perpindahan kalor. Termometer laboratorium memiliki pipa yang sangat sempit dan zat cair khusus sehingga lebih peka dan cepat.",
    ],
    conclusion: [
      "Termometer zat cair bekerja berdasarkan prinsip pemuaian zat cair ketika dipanaskan.",
      "Skala termometer dapat dikalibrasi menggunakan titik tetap bawah (es melebur 0 °C) dan titik tetap atas (air mendidih 100 °C).",
      "Termometer sederhana dari botol dan sedotan dapat mengukur suhu dengan selisih kecil terhadap termometer pembanding, tetapi memiliki keterbatasan pada suhu rendah dan rentang ukur yang terbatas.",
    ],
    questions: [
      {
        id: "termo-q1",
        question: "Prinsip kerja termometer zat cair adalah …",
        options: [
          "Perubahan warna zat cair ketika dipanaskan",
          "Pemuaian zat cair ketika dipanaskan",
          "Perubahan massa zat cair ketika dipanaskan",
          "Perpindahan kalor secara radiasi",
        ],
        answer: "Pemuaian zat cair ketika dipanaskan",
        explanation:
          "Zat cair memuai saat menerima kalor sehingga permukaannya naik di dalam pipa sempit. Kenaikan ini sebanding dengan kenaikan suhu.",
      },
      {
        id: "termo-q2",
        question:
          "Air kurang cocok digunakan sebagai zat pengisi termometer karena …",
        options: [
          "Air tidak dapat memuai",
          "Air mengalami anomali pada suhu 0–4 °C dan rentang bekunya sempit",
          "Air selalu berwarna",
          "Air tidak dapat menerima kalor",
        ],
        answer: "Air mengalami anomali pada suhu 0–4 °C dan rentang bekunya sempit",
        explanation:
          "Air menyusut saat dipanaskan dari 0 °C ke 4 °C sehingga pemuaiannya tidak teratur pada rentang itu. Air juga membeku pada 0 °C dan mendidih pada 100 °C sehingga rentang ukurnya terbatas.",
      },
      {
        id: "termo-q3",
        question:
          "Pada termometer sederhana, tinggi kolom air pada 0 °C adalah 2 cm dan pada 100 °C adalah 12 cm. Jika tinggi kolom air menunjukkan 7 cm, suhu yang ditunjukkan adalah …",
        options: ["35 °C", "50 °C", "70 °C", "75 °C"],
        answer: "50 °C",
        explanation:
          "T = (L − L₀)/(L₁₀₀ − L₀) × 100 °C = (7 − 2)/(12 − 2) × 100 = 5/10 × 100 = 50 °C.",
      },
    ],
  },
  {
    id: "exp-kalor-lebur-es",
    slug: "kalor-lebur-es",
    title: "Mengukur Kalor Lebur Es",
    category: "suhu-dan-kalor",
    difficulty: "sulit",
    durationMinutes: 50,
    summary:
      "Campurkan es yang ditimbang ke dalam air hangat, ukur suhu campurannya, lalu tentukan kalor lebur es dengan Asas Black.",
    keywords: [
      "kalor lebur",
      "kalor laten",
      "Asas Black",
      "kalorimeter sederhana",
      "es",
    ],
    purpose: [
      "Menentukan kalor lebur es melalui percobaan pencampuran sederhana.",
      "Menerapkan Asas Black untuk menganalisis perpindahan kalor pada campuran es dan air.",
      "Membandingkan hasil percobaan dengan nilai acuan kalor lebur es, yaitu sekitar 334.000 J/kg.",
    ],
    theory: {
      intro:
        "Kalor tidak hanya dapat mengubah suhu benda, tetapi juga dapat mengubah wujud benda. Kalor yang dibutuhkan untuk mengubah wujud tanpa mengubah suhu disebut kalor laten. Kalor lebur adalah kalor yang dibutuhkan untuk meleburkan 1 kg zat padat menjadi zat cair pada titik leburnya.",
      points: [
        {
          title: "Kalor lebur es",
          text: "Es melebur pada suhu 0 °C. Selama es dan air bercampur pada 0 °C, suhu campuran tidak naik meskipun terus dipanaskan karena kalor digunakan untuk memutus ikatan antarpartikel es. Kalor lebur es sekitar 334.000 J/kg.",
        },
        {
          title: "Asas Black",
          text: "Dalam sistem tertutup, kalor yang dilepas oleh benda bersuhu lebih tinggi sama dengan kalor yang diterima oleh benda bersuhu lebih rendah. Asas ini menjadi dasar perhitungan pada percobaan pencampuran.",
        },
        {
          title: "Alur perhitungan",
          text: "Air hangat melepas kalor saat mendingin dari T_a ke T_c. Kalor tersebut dipakai untuk meleburkan es pada 0 °C dan memanaskan air hasil lelehan dari 0 °C ke T_c. Selisih kalor yang dilepas dengan kalor pemanasan air lelehan adalah kalor untuk meleburkan es.",
        },
      ],
      formulas: [
        { expression: "Q = m × c × ΔT", caption: "Kalor untuk mengubah suhu benda" },
        { expression: "Q = m × L", caption: "Kalor untuk mengubah wujud (melebur) pada suhu tetap" },
        {
          expression: "L = [m_a c (T_a − T_c) − m_es c T_c] / m_es",
          caption: "Kalor lebur es dari data pencampuran",
        },
      ],
    },
    tools: [
      "1 gelas styrofoam atau termos kecil sebagai kalorimeter sederhana",
      "Air hangat (sekitar 40 °C) sebanyak 200 g",
      "Es batu secukupnya (sekitar 40–60 g)",
      "Tisu atau kain untuk mengeringkan es",
      "Timbangan dapur digital",
      "Termometer (digital atau termometer alkohol)",
      "Gelas ukur, sendok pengaduk, dan stopwatch",
      "Sarung tangan kain atau kain serbet",
    ],
    safety: [
      "Gunakan air hangat sekitar 40 °C, jangan air mendidih",
      "Keringkan es yang mencair sebelum ditimbang agar air tidak tercecer dan lantai tidak licin.",
      "Jangan menelan air campuran percobaan dan cuci tangan setelah selesai.",
    ],
    steps: [
      {
        title: "Menyiapkan air hangat",
        detail:
          "Timbang gelas styrofoam kosong, lalu isi dengan air hangat sekitar 200 g. Ukur suhu air T_a dan catat massa air m_a.",
        tip: "Gunakan air hangat sekitar 40 °C agar seluruh es dapat melebur.",
      },
      {
        title: "Menimbang es",
        detail:
          "Ambil 2–3 potong es batu, keringkan permukaannya dengan tisu, lalu segera timbang massanya m_es (sekitar 50 g).",
        tip: "Es yang basah oleh air akan membuat massa es terbaca lebih besar.",
      },
      {
        title: "Mencampurkan es dan air",
        detail:
          "Masukkan es ke dalam gelas berisi air hangat. Aduk perlahan-lahan dengan sendok sampai seluruh es melebur sempurna.",
        tip: "Aduk dengan lembut agar air tidak tumpah dan kalor tidak banyak keluar.",
      },
      {
        title: "Mengukur suhu campuran",
        detail:
          "Segera setelah es terakhir melebur, ukur suhu campuran T_c. Catat suhu terendah yang tercapai.",
        tip: "Kalau masih ada es yang mengapung, jangan mengukur suhu akhir dulu.",
      },
      {
        title: "Menghitung kalor lebur",
        detail:
          "Gunakan c_air = 4.200 J/kg·°C. Hitung kalor yang dilepas air hangat Q₁ = m_a c (T_a − T_c), kalor pemanasan air lelehan Q₂ = m_es c T_c, lalu L = (Q₁ − Q₂)/m_es.",
        tip: "Ubah semua massa ke kilogram sebelum menghitung, misalnya 200 g = 0,2 kg.",
      },
      {
        title: "Mengulang dan membandingkan",
        detail:
          "Ulangi percobaan dengan massa es 40 g dan 60 g. Bandingkan nilai L rata-rata dengan nilai acuan 334.000 J/kg dan hitung selisih relatifnya dalam persen.",
        tip: "Selisih relatif = |L hasil − 334.000| / 334.000 × 100%.",
      },
    ],
    observation: {
      intro:
        "Berikut contoh data dengan massa air 200 g pada suhu 40 °C. Nilai suhu akhir dan hasil perhitunganmu dapat sedikit berbeda.",
      columns: [
        "Percobaan",
        "m_a (g)",
        "T_a (°C)",
        "m_es (g)",
        "T_c (°C)",
        "L hasil (J/kg)",
        "Selisih terhadap 334.000",
      ],
      rows: [
        ["1", "200", "40", "50", "16", "336.000", "0,6%"],
        ["2", "200", "40", "40", "20", "336.000", "0,6%"],
        ["3", "200", "40", "60", "12", "341.600", "2,3%"],
      ],
      note: "Contoh perhitungan percobaan 1: Q₁ = 0,2 × 4.200 × (40 − 16) = 20.160 J; Q₂ = 0,05 × 4.200 × 16 = 3.360 J; L = (20.160 − 3.360)/0,05 = 336.000 J/kg.",
    },
    expectedResults: [
      "Seluruh es melebur dan suhu campuran turun dari 40 °C menjadi sekitar 12–20 °C.",
      "Suhu campuran tidak langsung turun di bawah 0 °C selama masih ada es yang belum melebur.",
      "Kalor lebur es hasil percobaan berkisar antara 320.000 dan 350.000 J/kg, mendekati nilai acuan 334.000 J/kg.",
      "Selisih hasil percobaan terhadap nilai acuan umumnya kurang dari 5–10%.",
    ],
    analysis: [
      "Pada percobaan 1, air hangat melepas kalor sebesar Q₁ = 20.160 J saat mendingin dari 40 °C ke 16 °C. Sebagian kalor tersebut, yaitu Q₂ = 3.360 J, digunakan untuk memanaskan air hasil lelehan es dari 0 °C ke 16 °C. Sisanya sebesar 16.800 J digunakan untuk meleburkan 0,05 kg es pada suhu 0 °C.",
      "Dengan demikian, kalor lebur es adalah L = 16.800 J / 0,05 kg = 336.000 J/kg. Nilai ini hanya berbeda sekitar 0,6% dari nilai acuan 334.000 J/kg, menunjukkan bahwa percobaan cukup akurat.",
      "Prinsip yang digunakan adalah Asas Black: kalor yang dilepas air hangat sama dengan kalor yang diterima es untuk melebur ditambah kalor untuk memanaskan air lelehan. Selama es masih melebur, suhu campuran tetap 0 °C karena kalor laten tidak dipakai untuk menaikkan suhu.",
      "Selisih pada percobaan 3 dapat disebabkan oleh beberapa faktor, antara lain kalor dari udara sekitar yang masuk ke gelas, gelas styrofoam yang juga menyerap sebagian kalor, es yang permukaannya masih basah, sebagian es yang belum melebur sempurna saat suhu diukur, serta perpindahan kalor dari tangan atau sendok pengaduk.",
      "Kalor lebur es yang besar (334.000 J/kg) menjelaskan mengapa es sangat efektif digunakan untuk mendinginkan minuman. Untuk meleburkan 1 kg es saja dibutuhkan kalor yang cukup untuk menaikkan suhu 1 kg air sekitar 80 °C.",
    ],
    conclusion: [
      "Kalor lebur es dapat ditentukan melalui percobaan pencampuran es dan air hangat dengan menerapkan Asas Black.",
      "Hasil percobaan memperoleh kalor lebur es sekitar 336.000 J/kg, mendekati nilai acuan 334.000 J/kg.",
      "Kalor laten digunakan untuk mengubah wujud zat tanpa mengubah suhunya; selama es masih melebur, suhu campuran es dan air tetap 0 °C.",
    ],
    questions: [
      {
        id: "lebur-q1",
        question:
          "Kalor yang dibutuhkan untuk meleburkan 0,5 kg es pada 0 °C (L = 336.000 J/kg) adalah …",
        options: ["84.000 J", "168.000 J", "336.000 J", "672.000 J"],
        answer: "168.000 J",
        explanation: "Q = m × L = 0,5 kg × 336.000 J/kg = 168.000 J.",
      },
      {
        id: "lebur-q2",
        question:
          "Selama es dan air bercampur dan es belum seluruhnya melebur, suhu campuran …",
        options: [
          "Turun terus-menerus",
          "Naik terus-menerus",
          "Tetap 0 °C sampai seluruh es melebur",
          "Berubah menjadi 40 °C",
        ],
        answer: "Tetap 0 °C sampai seluruh es melebur",
        explanation:
          "Kalor yang diterima es selama melebur dipakai untuk mengubah wujud, bukan menaikkan suhu. Selama es dan air masih bersama-sama pada 0 °C, suhunya tetap 0 °C.",
      },
      {
        id: "lebur-q3",
        question: "Asas Black menyatakan bahwa …",
        options: [
          "Kalor yang dilepas benda bersuhu tinggi sama dengan kalor yang diterima benda bersuhu rendah",
          "Kalor selalu berpindah dari benda bersuhu rendah ke benda bersuhu tinggi",
          "Suhu benda selalu tetap saat menerima kalor",
          "Massa benda berubah ketika suhunya naik",
        ],
        answer:
          "Kalor yang dilepas benda bersuhu tinggi sama dengan kalor yang diterima benda bersuhu rendah",
        explanation:
          "Pada sistem tertutup tanpa kehilangan kalor ke lingkungan, jumlah kalor yang dilepas sama dengan jumlah kalor yang diterima. Prinsip ini dikenal sebagai Asas Black.",
      },
    ],
  },
];
