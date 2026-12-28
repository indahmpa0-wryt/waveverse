import type { Experiment } from "../types";

export const listrikDanMagnetExperiments: Experiment[] = [
  {
    id: "exp-rangkaian-seri-paralel",
    slug: "rangkaian-seri-paralel",
    title: "Membandingkan Rangkaian Seri dan Paralel",
    category: "listrik-dan-magnet",
    difficulty: "mudah",
    durationMinutes: 30,
    summary:
      "Rakit rangkaian seri dan paralel dengan dua lampu kecil dan baterai, lalu bandingkan nyala lampu ketika salah satu lampu dilepas.",
    keywords: [
      "rangkaian seri",
      "rangkaian paralel",
      "arus listrik",
      "Hukum Ohm",
      "lampu",
    ],
    purpose: [
      "Membedakan susunan rangkaian seri dan rangkaian paralel.",
      "Mengamati perbedaan nyala lampu pada rangkaian seri dan paralel.",
      "Menjelaskan keuntungan rangkaian paralel yang digunakan pada instalasi listrik rumah.",
    ],
    theory: {
      intro:
        "Arus listrik hanya dapat mengalir pada rangkaian tertutup. Ada dua cara menyusun komponen listrik, yaitu seri dan paralel. Kedua susunan ini menghasilkan pembagian tegangan dan arus yang berbeda sehingga nyala lampu juga berbeda.",
      points: [
        {
          title: "Rangkaian seri",
          text: "Pada rangkaian seri, komponen disusun berurutan dalam satu jalur. Kuat arus yang melewati setiap komponen sama, sedangkan tegangan sumber terbagi ke semua komponen. Jika satu lampu putus, seluruh rangkaian menjadi terbuka dan semua lampu mati.",
        },
        {
          title: "Rangkaian paralel",
          text: "Pada rangkaian paralel, komponen disusun bercabang. Setiap cabang mendapatkan tegangan yang sama besar, sedangkan arus total terbagi ke masing-masing cabang. Jika satu lampu dilepas, cabang lain tetap tertutup sehingga lampunya tetap menyala.",
        },
        {
          title: "Hukum Ohm",
          text: "Hubungan tegangan (V), kuat arus (I), dan hambatan (R) dinyatakan dengan V = I × R. Pada rangkaian seri, hambatan totalnya R_total = R₁ + R₂. Pada rangkaian paralel, 1/R_total = 1/R₁ + 1/R₂.",
        },
      ],
      formulas: [
        { expression: "V = I × R", caption: "Hukum Ohm" },
        { expression: "R_seri = R₁ + R₂", caption: "Hambatan total rangkaian seri" },
        { expression: "1/R_paralel = 1/R₁ + 1/R₂", caption: "Hambatan total rangkaian paralel" },
      ],
    },
    tools: [
      "2 lampu bohlam senter kecil (sekitar 2,5 V) dalam dudukannya, atau 2 lampu LED dengan resistor",
      "2 baterai AA 1,5 V dalam tempat baterai (total 3 V)",
      "Kabel penghubung dengan klip buaya atau kabel kecil",
      "Selotip untuk merekatkan sambungan",
      "Gunting",
      "Multimeter digital (opsional) untuk mengukur tegangan dan arus",
    ],
    safety: [
      "Gunakan baterai bertegangan rendah (1,5–3 V). Jangan menggunakan listrik PLN 220 V.",
      "Jangan menghubungkan kedua kutub baterai secara langsung tanpa lampu karena dapat terjadi korsleting dan baterai menjadi panas.",
      "Lepaskan sambungan baterai setelah selesai dan jangan membiarkan rangkaian menyala terlalu lama.",
    ],
    steps: [
      {
        title: "Menguji satu lampu",
        detail:
          "Hubungkan satu lampu ke kedua kutub baterai melalui kabel. Amati kecerahan lampu sebagai pembanding. Catat hasilnya.",
        tip: "Pastikan lampu menyala terang dengan 3 V; jika redup, periksa sambungan kabel.",
      },
      {
        title: "Merakit rangkaian seri",
        detail:
          "Hubungkan kutub positif baterai ke lampu 1, dari lampu 1 ke lampu 2, lalu dari lampu 2 kembali ke kutub negatif baterai sehingga membentuk satu jalur.",
        tip: "Rangkaian seri adalah rangkaian berurutan tanpa percabangan.",
      },
      {
        title: "Mengamati rangkaian seri",
        detail:
          "Amati nyala kedua lampu. Kemudian lepaskan salah satu lampu dari dudukannya dan amati apa yang terjadi pada lampu lainnya.",
        tip: "Hati-hati jangan menyentuh bohlam yang panas setelah menyala lama.",
      },
      {
        title: "Merakit rangkaian paralel",
        detail:
          "Hubungkan kedua lampu secara bercabang: kutub positif baterai dihubungkan ke kedua lampu, dan kedua lampu dihubungkan kembali ke kutub negatif baterai.",
        tip: "Kedua lampu memiliki jalur sendiri-sendiri yang bertemu di kedua kutub baterai.",
      },
      {
        title: "Mengamati rangkaian paralel",
        detail:
          "Amati nyala kedua lampu, lalu lepaskan salah satu lampu. Bandingkan nyala lampu yang tersisa dengan hasil pada rangkaian seri.",
        tip: "Pada rangkaian paralel, lampu yang masih terpasang tetap menyala walau lampu lain dilepas.",
      },
      {
        title: "Mengukur tegangan (opsional)",
        detail:
          "Jika ada multimeter, ukur tegangan pada setiap lampu di kedua rangkaian. Bandingkan hasilnya dengan perhitungan teori.",
        tip: "Atur multimeter pada mode tegangan DC (V⎓) dengan batas ukur yang sesuai.",
      },
    ],
    observation: {
      intro:
        "Catat hasil pengamatanmu pada tabel berikut. Kecerahan lampu dapat berbeda tergantung jenis lampu dan kondisi baterai.",
      columns: [
        "Jenis rangkaian",
        "Nyala kedua lampu",
        "Nyala saat satu lampu dilepas",
        "Kesimpulan",
      ],
      rows: [
        [
          "Seri",
          "Kedua lampu redup",
          "Semua lampu mati",
          "Satu jalur; jika satu putus, rangkaian terbuka",
        ],
        [
          "Paralel",
          "Kedua lampu terang",
          "Lampu yang tersisa tetap terang",
          "Bercabang; setiap lampu mendapat tegangan penuh",
        ],
      ],
      note: "Jika memakai multimeter, catat tegangan setiap lampu. Pada rangkaian seri dengan baterai 3 V, tiap lampu mendapat sekitar 1,5 V. Pada rangkaian paralel, tiap lampu mendapat sekitar 3 V.",
    },
    expectedResults: [
      "Pada rangkaian seri, kedua lampu menyala lebih redup dibandingkan satu lampu yang dihubungkan langsung ke baterai.",
      "Jika satu lampu pada rangkaian seri dilepas, lampu lainnya ikut mati.",
      "Pada rangkaian paralel, kedua lampu menyala terang seperti saat dihubungkan langsung ke baterai.",
      "Jika satu lampu pada rangkaian paralel dilepas, lampu lainnya tetap menyala terang.",
    ],
    analysis: [
      "Pada rangkaian seri, arus yang mengalir melalui kedua lampu sama besar. Namun, tegangan baterai 3 V terbagi ke kedua lampu sehingga setiap lampu hanya mendapat sekitar 1,5 V. Akibatnya nyala lampu menjadi redup.",
      "Rangkaian seri hanya memiliki satu jalur. Ketika salah satu lampu dilepas, jalur arus terputus sehingga rangkaian menjadi terbuka dan tidak ada arus yang mengalir. Semua lampu padam.",
      "Pada rangkaian paralel, setiap lampu terhubung langsung ke kedua kutub baterai sehingga masing-masing mendapat tegangan penuh 3 V. Itulah sebabnya kedua lampu menyala terang. Arus total dari baterai terbagi ke kedua cabang.",
      "Ketika satu lampu paralel dilepas, cabang lampu yang lain tetap membentuk rangkaian tertutup dengan baterai sehingga lampu tersebut tetap menyala. Sifat ini dimanfaatkan pada instalasi listrik rumah, sehingga satu lampu yang mati tidak membuat seluruh rumah menjadi gelap.",
      "Jika dua lampu identik masing-masing berhambatan 10 Ω dirangkai seri dengan baterai 3 V, hambatan totalnya 20 Ω dan arusnya I = V/R = 3/20 = 0,15 A. Jika dirangkai paralel, hambatan totalnya 5 Ω dan arus totalnya 0,6 A, sedangkan arus tiap lampu 0,3 A. Ini menjelaskan mengapa lampu paralel lebih terang tetapi baterai lebih cepat habis.",
    ],
    conclusion: [
      "Rangkaian seri disusun berurutan dalam satu jalur sehingga arus sama, tegangan terbagi, dan lampu menyala lebih redup. Jika satu lampu putus, semua lampu mati.",
      "Rangkaian paralel disusun bercabang sehingga setiap lampu mendapat tegangan penuh dan tetap menyala meskipun lampu lain dilepas.",
      "Instalasi listrik rumah menggunakan rangkaian paralel agar setiap alat listrik bekerja secara mandiri dengan tegangan yang sama.",
    ],
    questions: [
      {
        id: "seri-q1",
        question:
          "Keuntungan utama rangkaian paralel dibandingkan rangkaian seri pada instalasi listrik rumah adalah …",
        options: [
          "Menggunakan kabel lebih sedikit",
          "Jika satu lampu putus, lampu lain tetap menyala",
          "Arus yang mengalir paling kecil",
          "Semua lampu menjadi lebih redup",
        ],
        answer: "Jika satu lampu putus, lampu lain tetap menyala",
        explanation:
          "Pada rangkaian paralel, setiap lampu memiliki cabang sendiri. Putusnya satu cabang tidak memutus cabang lainnya sehingga lampu lain tetap menyala.",
      },
      {
        id: "seri-q2",
        question:
          "Dua lampu identik masing-masing berhambatan 10 Ω disusun seri dan dihubungkan ke baterai 3 V. Kuat arus yang mengalir pada rangkaian adalah …",
        options: ["0,10 A", "0,15 A", "0,30 A", "0,60 A"],
        answer: "0,15 A",
        explanation:
          "Pada rangkaian seri, R_total = 10 + 10 = 20 Ω. Menurut Hukum Ohm, I = V/R_total = 3/20 = 0,15 A.",
      },
      {
        id: "seri-q3",
        question:
          "Mengapa nyala lampu pada rangkaian paralel lebih terang daripada rangkaian seri dengan baterai yang sama?",
        options: [
          "Karena setiap lampu pada rangkaian paralel mendapat tegangan penuh dari baterai",
          "Karena hambatan total rangkaian paralel lebih besar",
          "Karena arus tidak mengalir di rangkaian paralel",
          "Karena lampu pada rangkaian paralel lebih besar",
        ],
        answer:
          "Karena setiap lampu pada rangkaian paralel mendapat tegangan penuh dari baterai",
        explanation:
          "Pada rangkaian paralel, tegangan setiap cabang sama dengan tegangan sumber. Pada rangkaian seri, tegangan sumber terbagi ke semua lampu sehingga tiap lampu hanya mendapat sebagian tegangan.",
      },
    ],
  },
  {
    id: "exp-elektromagnet-paku",
    slug: "elektromagnet-paku",
    title: "Membuat Elektromagnet dari Paku dan Kawat",
    category: "listrik-dan-magnet",
    difficulty: "sedang",
    durationMinutes: 40,
    summary:
      "Lilitkan kabel berisolasi pada paku, hubungkan ke baterai, lalu uji kekuatan elektromagnet terhadap jumlah lilitan dan besar arus.",
    keywords: [
      "elektromagnet",
      "medan magnet",
      "solenoida",
      "lilitan",
      "arus listrik",
    ],
    purpose: [
      "Membuat elektromagnet sederhana dari paku, kawat, dan baterai.",
      "Menyelidiki pengaruh jumlah lilitan dan besar arus terhadap kekuatan elektromagnet.",
      "Menjelaskan bahwa arus listrik menghasilkan medan magnet dan elektromagnet bersifat sementara.",
    ],
    theory: {
      intro:
        "Pada tahun 1820, Hans Christian Oersted menemukan bahwa jarum kompas menyimpang di dekat kawat berarus listrik. Penemuan ini membuktikan bahwa arus listrik menghasilkan medan magnet di sekitarnya. Prinsip inilah yang digunakan untuk membuat elektromagnet.",
      points: [
        {
          title: "Medan magnet dari kumparan berarus",
          text: "Kawat yang dililitkan menjadi kumparan (solenoida) dan dialiri arus listrik menghasilkan medan magnet. Semakin banyak lilitan dan semakin besar arus, semakin kuat medan magnet yang dihasilkan.",
        },
        {
          title: "Fungsi inti besi",
          text: "Paku besi di dalam kumparan berfungsi sebagai inti yang memperkuat medan magnet. Besi mudah dimagnetkan sementara karena medan magnet dari kumparan menyearahkan magnet-magnet kecil di dalam besi.",
        },
        {
          title: "Magnet sementara",
          text: "Elektromagnet bersifat sementara. Selama arus listrik mengalir, paku menjadi magnet dan dapat menarik benda kecil. Ketika arus diputus, sifat kemagnetannya hilang.",
        },
      ],
      formulas: [
        { expression: "B = μ₀ × n × I", caption: "Medan magnet pada solenoida ideal (n = jumlah lilitan per meter)" },
        { expression: "n = N / L", caption: "Jumlah lilitan per satuan panjang kumparan" },
      ],
    },
    tools: [
      "1 paku besi besar berukuran 8–10 cm",
      "Kabel tembaga berisolasi atau kawat email sepanjang 1,5–2,5 meter",
      "1–2 baterai AA 1,5 V atau satu baterai D 1,5 V",
      "Selotip atau lakban kertas",
      "Klip kertas, peniti, atau jarum kecil sebagai benda uji",
      "Kompas kecil",
      "Amplas halus atau gunting untuk mengupas ujung kabel",
    ],
    safety: [
      "Gunakan baterai bertegangan rendah saja. Jangan menggunakan listrik PLN 220 V.",
      "Jangan menghubungkan kedua ujung kabel langsung ke baterai tanpa lilitan paku karena dapat terjadi korsleting.",
      "Lepaskan sambungan baterai jika kabel atau baterai terasa panas, dan cuci tangan setelah memegang klip serta paku.",
    ],
    steps: [
      {
        title: "Melilitkan kabel pada paku",
        detail:
          "Lilitkan kabel pada paku mulai dari dekat kepala paku. Buat 20 lilitan rapat dan searah, lalu rekatkan dengan selotip agar tidak lepas. Sisakan sekitar 10 cm kabel di kedua ujung.",
        tip: "Lilitan yang rapat dan searah menghasilkan medan magnet yang lebih kuat.",
      },
      {
        title: "Menghubungkan ke baterai",
        detail:
          "Kupas ujung kabel, lalu tempelkan satu ujung ke kutub positif dan ujung lainnya ke kutub negatif baterai. Rekatkan dengan selotip.",
        tip: "Jangan biarkan kabel saling bersentuhan langsung tanpa melalui lilitan.",
      },
      {
        title: "Menguji kekuatan magnet",
        detail:
          "Dekatkan kepala paku ke tumpukan klip kertas. Hitung berapa banyak klip yang dapat terangkat dan menempel. Catat hasilnya untuk 20 lilitan.",
        tip: "Angkat paku perlahan dan hitung klip yang masih menempel setelah 3 detik.",
      },
      {
        title: "Menguji sifat sementara",
        detail:
          "Lepaskan salah satu ujung kabel dari baterai dan amati apa yang terjadi pada klip yang menempel. Letakkan kompas di dekat paku saat arus mengalir dan saat arus diputus.",
        tip: "Kompas akan menyimpang saat arus mengalir dan kembali ke arah utara-selatan saat arus diputus.",
      },
      {
        title: "Memvariasikan jumlah lilitan",
        detail:
          "Ulangi percobaan dengan 40 lilitan dan 60 lilitan pada paku yang sama. Gunakan jumlah baterai yang sama, lalu catat jumlah klip maksimum yang terangkat.",
        tip: "Kabel yang terlalu panjang dapat menambah hambatan; jaga panjang kabel tetap memadai.",
      },
      {
        title: "Memvariasikan besar arus",
        detail:
          "Dengan 60 lilitan, gunakan dua baterai yang disusun seri untuk menaikkan tegangan dan arus. Hitung kembali jumlah klip yang terangkat, lalu bandingkan semua data.",
        tip: "Lakukan pengujian arus besar sebentar saja agar baterai tidak cepat habis atau panas.",
      },
    ],
    observation: {
      intro:
        "Catat hasil pengukuranmu pada tabel berikut. Jumlah klip yang terangkat dapat berbeda tergantung jenis paku dan kekuatan baterai.",
      columns: [
        "Jumlah lilitan (N)",
        "Jumlah baterai",
        "Jumlah klip maksimum yang terangkat",
        "Kekuatan elektromagnet",
      ],
      rows: [
        ["20", "1", "3", "Lemah"],
        ["40", "1", "7", "Sedang"],
        ["60", "1", "11", "Kuat"],
        ["60", "2 (seri)", "16", "Sangat kuat"],
      ],
      note: "Semakin banyak klip yang terangkat, semakin kuat medan magnet yang dihasilkan elektromagnet.",
    },
    expectedResults: [
      "Kepala paku dapat menarik klip kertas ketika arus listrik mengalir melalui lilitan.",
      "Semakin banyak jumlah lilitan, semakin banyak klip yang dapat terangkat sehingga elektromagnet semakin kuat.",
      "Dengan jumlah lilitan yang sama, penambahan baterai (arus lebih besar) membuat elektromagnet semakin kuat.",
      "Ketika arus diputus, klip langsung jatuh sehingga terbukti elektromagnet bersifat sementara.",
      "Jarum kompas menyimpang ketika arus mengalir dan kembali normal ketika arus diputus.",
    ],
    analysis: [
      "Kawat yang dililitkan pada paku dan dialiri arus listrik menghasilkan medan magnet. Paku besi di bagian dalam kumparan berfungsi sebagai inti yang memperkuat medan magnet tersebut. Medan magnet inilah yang menarik klip-klip kertas dari baja.",
      "Pada data contoh, kenaikan jumlah lilitan dari 20 menjadi 40 dan 60 membuat jumlah klip yang terangkat bertambah dari 3 menjadi 7 dan 11. Hal ini sesuai dengan rumus B = μ₀ n I, yang menunjukkan medan magnet sebanding dengan jumlah lilitan per satuan panjang.",
      "Penambahan baterai seri meningkatkan tegangan sehingga arus yang mengalir bertambah besar. Karena medan magnet sebanding dengan kuat arus, elektromagnet menjadi lebih kuat dan mampu mengangkat lebih banyak klip (16 klip).",
      "Ketika arus diputus, medan magnet dari kumparan hilang. Besi di dalam paku tidak lagi memiliki medan magnet yang kuat sehingga klip-klip jatuh. Ini membuktikan bahwa elektromagnet adalah magnet sementara yang sifat kemagnetannya berasal dari arus listrik.",
      "Baterai dapat menjadi lemah atau panas jika arus mengalir terlalu lama. Selain itu, kabel yang terlalu panjang memiliki hambatan lebih besar sehingga arus mengecil dan medan magnet melemah.",
    ],
    conclusion: [
      "Arus listrik yang mengalir melalui kumparan menghasilkan medan magnet, dan paku besi sebagai inti memperkuat medan tersebut.",
      "Kekuatan elektromagnet bertambah seiring bertambahnya jumlah lilitan dan bertambahnya kuat arus listrik.",
      "Elektromagnet bersifat sementara: sifat kemagnetannya muncul saat ada arus listrik dan hilang saat arus diputus.",
    ],
    questions: [
      {
        id: "elektro-q1",
        question: "Elektromagnet akan menghasilkan medan magnet paling kuat jika …",
        options: [
          "Jumlah lilitan sedikit dan arus kecil",
          "Jumlah lilitan banyak dan arus besar",
          "Jumlah lilitan banyak tetapi arus nol",
          "Tidak menggunakan inti besi dan arus kecil",
        ],
        answer: "Jumlah lilitan banyak dan arus besar",
        explanation:
          "Kekuatan medan magnet solenoida sebanding dengan jumlah lilitan per satuan panjang dan kuat arus, sesuai persamaan B = μ₀ n I.",
      },
      {
        id: "elektro-q2",
        question: "Sifat elektromagnet yang membedakannya dari magnet permanen adalah …",
        options: [
          "Elektromagnet selalu memiliki dua kutub",
          "Elektromagnet bersifat sementara dan hilang kemagnetannya saat arus diputus",
          "Elektromagnet tidak dapat menarik benda logam",
          "Elektromagnet tidak dapat dibuat dari besi",
        ],
        answer:
          "Elektromagnet bersifat sementara dan hilang kemagnetannya saat arus diputus",
        explanation:
          "Sifat kemagnetan elektromagnet berasal dari arus listrik yang mengalir. Saat arus diputus, medan magnet hilang sehingga sifat kemagnetannya juga hilang.",
      },
      {
        id: "elektro-q3",
        question:
          "Jarum kompas menyimpang ketika diletakkan di dekat kumparan berarus listrik. Peristiwa ini membuktikan bahwa …",
        options: [
          "Arus listrik menghasilkan medan magnet",
          "Magnet menghasilkan arus listrik",
          "Listrik dan magnet tidak berhubungan",
          "Kompas dapat menghasilkan listrik",
        ],
        answer: "Arus listrik menghasilkan medan magnet",
        explanation:
          "Penyimpangan jarum kompas menunjukkan adanya medan magnet di sekitar kumparan. Medan magnet tersebut timbul karena adanya arus listrik, sesuai penemuan Oersted.",
      },
    ],
  },
  {
    id: "exp-induksi-elektromagnetik",
    slug: "induksi-elektromagnetik",
    title: "Mengamati Induksi Elektromagnetik dengan Kumparan dan Magnet",
    category: "listrik-dan-magnet",
    difficulty: "sulit",
    durationMinutes: 50,
    summary:
      "Gerakkan magnet batang masuk dan keluar kumparan kawat, lalu amati simpangan galvanometer untuk membuktikan adanya GGL induksi.",
    keywords: [
      "induksi elektromagnetik",
      "GGL induksi",
      "fluks magnet",
      "Hukum Faraday",
      "Hukum Lenz",
    ],
    purpose: [
      "Membuktikan bahwa perubahan medan magnet dalam kumparan dapat menimbulkan gaya gerak listrik (GGL) induksi.",
      "Menyelidiki pengaruh kecepatan gerak magnet dan jumlah lilitan terhadap besar GGL induksi.",
      "Menjelaskan prinsip kerja generator, dinamo sepeda, dan transformator berdasarkan induksi elektromagnetik.",
    ],
    theory: {
      intro:
        "Induksi elektromagnetik adalah peristiwa timbulnya gaya gerak listrik (GGL) pada suatu kumparan karena adanya perubahan fluks magnetik yang menembus kumparan tersebut. Peristiwa ini pertama kali diamati oleh Michael Faraday.",
      points: [
        {
          title: "Fluks magnetik harus berubah",
          text: "GGL induksi hanya muncul ketika fluks magnetik yang menembus kumparan berubah. Magnet yang diam di dalam kumparan tidak menghasilkan GGL induksi karena fluks magnetiknya tidak berubah.",
        },
        {
          title: "Hukum Faraday",
          text: "Besar GGL induksi sebanding dengan laju perubahan fluks magnetik dan jumlah lilitan kumparan. Semakin cepat magnet digerakkan dan semakin banyak lilitan, semakin besar GGL induksi yang dihasilkan.",
        },
        {
          title: "Hukum Lenz",
          text: "Arah arus induksi selalu menentang perubahan fluks magnetik yang menyebabkannya. Akibatnya, ketika magnet dimasukkan dan dikeluarkan dengan kecepatan sama, arus induksi yang timbul memiliki arah yang berlawanan.",
        },
      ],
      formulas: [
        { expression: "ε = −N × ΔΦ / Δt", caption: "Hukum Faraday tentang GGL induksi" },
        { expression: "Φ = B × A × cos θ", caption: "Fluks magnetik yang menembus kumparan" },
      ],
    },
    tools: [
      "Kawat tembaga berisolasi atau kawat email sepanjang 5–10 meter",
      "Gulungan kertas tisu atau pipa plastik kecil sebagai kerangka kumparan",
      "1–2 magnet batang yang kuat",
      "Multimeter digital (mode tegangan DC/mV) atau galvanometer",
      "Kabel penghubung dan selotip",
      "Gunting atau amplas halus untuk mengupas ujung kawat",
      "Kertas dan pulpen untuk mencatat data",
    ],
    safety: [
      "Magnet batang yang kuat dapat menjepit kulit jika saling beradu; pegang dengan hati-hati dan jangan mendekatkan ke wajah.",
      "Jauhkan magnet dari kartu ATM, kartu pelajar, ponsel, dan perangkat elektronik.",
      "Jangan menghubungkan kumparan ke sumber listrik; percobaan ini hanya menggunakan magnet dan kumparan.",
    ],
    steps: [
      {
        title: "Membuat kumparan",
        detail:
          "Lilitkan kawat tembaga pada gulungan tisu atau pipa plastik sebanyak 300 lilitan. Sisakan ujung kawat di kedua sisi, lalu rekatkan lilitan dengan selotip agar tidak terurai.",
        tip: "Buat lilitan serapat mungkin; jumlah lilitan yang lebih banyak menghasilkan GGL induksi lebih besar.",
      },
      {
        title: "Menghubungkan ke multimeter",
        detail:
          "Kupas ujung kawat, lalu hubungkan ke multimeter dalam mode tegangan DC (mV) atau ke galvanometer. Atur batas ukur terkecil agar simpangan mudah terlihat.",
        tip: "Jika jarum bergerak ke arah yang salah, perhatikan bahwa itu hanya menunjukkan arah arus yang berbeda.",
      },
      {
        title: "Menggerakkan magnet perlahan",
        detail:
          "Masukkan magnet batang ke dalam kumparan perlahan-lahan, lalu tarik keluar. Amati simpangan jarum atau angka pada layar multimeter.",
        tip: "Jangan menyentuh kumparan secara langsung agar tidak ada getaran yang mengganggu.",
      },
      {
        title: "Menguji magnet diam",
        detail:
          "Biarkan magnet diam di dalam kumparan beberapa detik. Amati apakah jarum tetap menyimpang atau kembali ke posisi nol.",
        tip: "GGL induksi hanya muncul saat ada perubahan fluks, bukan saat magnet diam.",
      },
      {
        title: "Mengubah kecepatan gerak",
        detail:
          "Ulangi langkah 3 dengan gerakan magnet yang lebih cepat. Catat simpangan atau tegangan maksimum yang teramati, lalu bandingkan dengan gerakan lambat.",
        tip: "Perhatikan juga arah simpangan saat magnet masuk dan saat magnet keluar.",
      },
      {
        title: "Menggunakan dua magnet",
        detail:
          "Tempelkan dua magnet batang dengan kutub yang sama menghadap ke kumparan agar medan magnetnya lebih kuat. Gerakkan masuk-keluar dengan cepat dan catat tegangan maksimumnya. Bandingkan semua data.",
        tip: "Jangan menempelkan kutub yang berlawanan karena medan magnetnya dapat saling melemahkan.",
      },
    ],
    observation: {
      intro:
        "Catat hasil pengamatanmu pada tabel berikut. Angka tegangan di bawah hanyalah contoh; nilainya bergantung pada jumlah lilitan, kekuatan magnet, dan kecepatan gerak.",
      columns: [
        "Percobaan",
        "Gerakan magnet",
        "Jumlah lilitan",
        "Tegangan / simpangan",
        "Keterangan",
      ],
      rows: [
        ["1", "Magnet diam di luar kumparan", "300", "0 mV", "Tidak ada perubahan fluks"],
        ["2", "Magnet diam di dalam kumparan", "300", "0 mV", "Fluks magnet tidak berubah"],
        ["3", "Masuk perlahan", "300", "+6 mV", "Menyimpang kecil"],
        ["4", "Masuk cepat", "300", "+22 mV", "Menyimpang besar"],
        ["5", "Keluar cepat", "300", "−22 mV", "Arah simpangan berlawanan"],
        ["6", "Dua magnet masuk cepat", "300", "+40 mV", "Medan magnet lebih kuat"],
      ],
      note: "Tanda positif dan negatif menunjukkan arah arus induksi yang berlawanan. Nilai mutlak menunjukkan besar GGL induksi.",
    },
    expectedResults: [
      "Jarum multimeter atau galvanometer menyimpang ketika magnet digerakkan masuk atau keluar kumparan.",
      "Jarum kembali menunjukkan angka nol ketika magnet diam, baik di luar maupun di dalam kumparan.",
      "Gerakan magnet yang lebih cepat menghasilkan simpangan atau tegangan yang lebih besar.",
      "Arah simpangan saat magnet masuk berlawanan dengan arah simpangan saat magnet keluar.",
      "Dua magnet yang digerakkan cepat menghasilkan GGL induksi lebih besar daripada satu magnet.",
    ],
    analysis: [
      "Saat magnet digerakkan masuk ke dalam kumparan, jumlah garis medan magnet yang menembus kumparan (fluks magnetik) berubah. Perubahan fluks ini menimbulkan GGL induksi pada ujung-ujung kumparan sehingga arus mengalir dan jarum menyimpang.",
      "Ketika magnet diam di dalam kumparan, fluks magnetik tidak berubah meskipun medan magnetnya kuat. Karena tidak ada perubahan fluks (ΔΦ/Δt = 0), GGL induksi yang dihasilkan juga nol. Ini membuktikan bahwa yang menyebabkan induksi adalah perubahan fluks, bukan keberadaan medan magnet saja.",
      "Saat magnet digerakkan lebih cepat, waktu perubahan fluks Δt menjadi lebih kecil. Menurut Hukum Faraday ε = −N ΔΦ/Δt, GGL induksi menjadi lebih besar. Data contoh menunjukkan kenaikan dari 6 mV menjadi 22 mV ketika gerakan dipercepat.",
      "Arah simpangan berlawanan ketika magnet keluar karena arah perubahan fluks juga berlawanan. Sesuai Hukum Lenz, arus induksi selalu menentang perubahan fluks yang menyebabkannya sehingga tanda GGL induksi berbalik.",
      "Dua magnet yang ditempel dengan kutub searah menghasilkan medan magnet yang lebih kuat. Perubahan fluksnya juga lebih besar sehingga GGL induksi yang timbul mencapai sekitar 40 mV. Prinsip ini digunakan pada generator dan dinamo sepeda untuk mengubah energi gerak menjadi energi listrik.",
    ],
    conclusion: [
      "GGL induksi timbul pada kumparan hanya jika terjadi perubahan fluks magnetik yang menembus kumparan.",
      "Besar GGL induksi sebanding dengan laju perubahan fluks magnetik dan jumlah lilitan kumparan, sesuai Hukum Faraday.",
      "Arah arus induksi selalu menentang perubahan fluks yang menyebabkannya, sesuai Hukum Lenz.",
      "Prinsip induksi elektromagnetik menjadi dasar kerja generator, dinamo sepeda, dan transformator.",
    ],
    questions: [
      {
        id: "induksi-q1",
        question: "Gaya gerak listrik (GGL) induksi timbul pada kumparan ketika …",
        options: [
          "Magnet ditempelkan pada kumparan",
          "Terjadi perubahan fluks magnetik yang menembus kumparan",
          "Kumparan terbuat dari tembaga",
          "Magnet diam di dalam kumparan",
        ],
        answer: "Terjadi perubahan fluks magnetik yang menembus kumparan",
        explanation:
          "Sesuai Hukum Faraday, GGL induksi sebanding dengan laju perubahan fluks magnetik. Tanpa perubahan fluks, tidak ada GGL induksi.",
      },
      {
        id: "induksi-q2",
        question:
          "Magnet batang dibiarkan diam di dalam kumparan. Jarum galvanometer yang terhubung ke kumparan akan …",
        options: [
          "Menyimpang terus-menerus",
          "Menyimpang lalu berbalik arah terus-menerus",
          "Menunjukkan angka nol karena fluks magnetik tidak berubah",
          "Meleleh karena panas",
        ],
        answer: "Menunjukkan angka nol karena fluks magnetik tidak berubah",
        explanation:
          "Meskipun magnet berada di dalam kumparan, fluks magnetiknya tidak berubah terhadap waktu. Karena ΔΦ/Δt = 0, GGL induksi yang dihasilkan juga nol.",
      },
      {
        id: "induksi-q3",
        question:
          "Magnet digerakkan masuk-keluar kumparan dengan gerakan yang lebih cepat. Besar GGL induksi akan …",
        options: [
          "Makin kecil karena waktu perubahan fluks lebih lama",
          "Makin besar karena laju perubahan fluks makin besar",
          "Tetap sama karena jumlah lilitan tidak berubah",
          "Menjadi nol",
        ],
        answer: "Makin besar karena laju perubahan fluks makin besar",
        explanation:
          "Hukum Faraday menyatakan ε = −N ΔΦ/Δt. Jika gerakan lebih cepat, waktu Δt lebih kecil sehingga laju perubahan fluks ΔΦ/Δt makin besar dan GGL induksi makin besar.",
      },
    ],
  },
];
