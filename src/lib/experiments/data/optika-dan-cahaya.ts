import type { Experiment } from "../types";

export const optikaDanCahayaExperiments: Experiment[] = [
  {
    id: "exp-pembiasan-air",
    slug: "pembiasan-air",
    title: "Mengamati Pembiasan Cahaya dalam Air",
    category: "optika-dan-cahaya",
    difficulty: "mudah",
    durationMinutes: 25,
    summary:
      "Masukkan pensil ke dalam gelas berisi air dan amati bagaimana cahaya dibelokkan sehingga pensil tampak bengkok.",
    keywords: [
      "pembiasan cahaya",
      "refraksi",
      "indeks bias",
      "air",
      "garis normal",
    ],
    purpose: [
      "Mengamati peristiwa pembiasan cahaya saat berpindah dari udara ke air dan sebaliknya.",
      "Menjelaskan mengapa pensil di dalam air tampak bengkok dan koin di dasar air tampak lebih dangkal.",
      "Menerapkan konsep pembiasan cahaya pada peristiwa sehari-hari.",
    ],
    theory: {
      intro:
        "Cahaya merambat lurus di dalam medium yang seragam. Namun, ketika cahaya melewati batas antara dua medium yang kerapatan optiknya berbeda, seperti udara dan air, arah rambatnya dibelokkan. Peristiwa ini disebut pembiasan cahaya.",
      points: [
        {
          title: "Arah pembelokan cahaya",
          text: "Cahaya yang masuk dari udara (kurang rapat) ke air (lebih rapat) dibelokkan mendekati garis normal. Sebaliknya, cahaya yang keluar dari air ke udara dibelokkan menjauhi garis normal.",
        },
        {
          title: "Indeks bias",
          text: "Indeks bias menyatakan perbandingan cepat rambat cahaya di ruang hampa terhadap cepat rambat cahaya di dalam medium. Indeks bias air sekitar 1,33 sehingga cahaya merambat lebih lambat di air daripada di udara.",
        },
        {
          title: "Mengapa pensil tampak bengkok",
          text: "Cahaya pantul dari bagian pensil yang berada di air dibelokkan saat keluar dari air ke udara. Mata kita mengikuti arah sinar yang masuk ke mata dan mengira cahaya merambat lurus, sehingga posisi bagian pensil di air tampak bergeser dan pensil terlihat bengkok.",
        },
      ],
      formulas: [
        { expression: "n₁ sin θ₁ = n₂ sin θ₂", caption: "Hukum Snell tentang pembiasan cahaya" },
        { expression: "n = c / v", caption: "Indeks bias medium (c = cepat rambat cahaya di ruang hampa)" },
      ],
    },
    tools: [
      "1 gelas bening tinggi",
      "Air bersih secukupnya",
      "1 pensil atau sedotan",
      "1 koin logam",
      "1 wadah bening atau mangkuk putih",
      "Kertas putih dan pulpen untuk mencatat",
    ],
    safety: [
      "Gunakan gelas yang tidak mudah pecah dan letakkan di tengah meja.",
      "Masukkan pensil perlahan agar air tidak tumpah dan gelas tidak terguling.",
      "Segera keringkan air yang tumpah agar meja dan lantai tidak licin.",
    ],
    steps: [
      {
        title: "Menyiapkan gelas berisi air",
        detail:
          "Isi gelas bening dengan air hingga sekitar tiga perempat tinggi gelas. Letakkan gelas di atas meja yang rata.",
        tip: "Gunakan air yang tenang agar permukaan air tidak bergelombang saat diamati.",
      },
      {
        title: "Memasukkan pensil",
        detail:
          "Masukkan pensil ke dalam air dengan posisi miring. Amati pensil dari samping pada ketinggian permukaan air.",
        tip: "Jangan menggerakkan pensil saat mengamati agar bayangan tidak berubah.",
      },
      {
        title: "Mengamati bagian yang tampak bengkok",
        detail:
          "Perhatikan bagian pensil yang berada di dalam air. Bandingkan posisinya dengan bagian pensil di luar air. Catat apa yang kamu lihat.",
        tip: "Lihat dari beberapa sudut pandang yang berbeda untuk melihat pergeseran yang paling jelas.",
      },
      {
        title: "Mengeluarkan pensil",
        detail:
          "Keluarkan pensil dari air, lalu amati kembali dari samping. Apakah pensil masih tampak bengkok?",
        tip: "Pensil akan terlihat lurus kembali karena cahaya tidak lagi melewati dua medium berbeda.",
      },
      {
        title: "Mengamati koin di dasar air",
        detail:
          "Letakkan koin di dasar mangkuk kosong dan amati kedalamannya. Tuang air perlahan-lahan, lalu amati lagi posisi koin. Bandingkan kedalaman koin sebelum dan sesudah diberi air.",
        tip: "Koin akan tampak lebih dangkal atau seolah naik ketika air dituangkan.",
      },
    ],
    observation: {
      intro:
        "Catat hasil pengamatanmu pada tabel berikut.",
      columns: [
        "Objek yang diamati",
        "Sebelum ada air",
        "Setelah ada air",
        "Penjelasan",
      ],
      rows: [
        [
          "Pensil miring",
          "Tampak lurus",
          "Tampak bengkok di batas air",
          "Cahaya dari bagian pensil di air dibelokkan saat keluar ke udara",
        ],
        [
          "Koin di dasar wadah",
          "Tampak di dasar sebenarnya",
          "Tampak lebih dangkal / seolah naik",
          "Sinar dari koin dibelokkan menjauhi garis normal saat keluar dari air",
        ],
        [
          "Bagian pensil di dalam air",
          "–",
          "Tampak lebih besar / bergeser",
          "Posisi bayangan berbeda dari posisi benda sebenarnya",
        ],
      ],
      note: "Hasil pengamatan dapat sedikit berbeda tergantung sudut pandang dan tinggi air di dalam gelas.",
    },
    expectedResults: [
      "Pensil yang dimasukkan miring ke dalam air tampak bengkok tepat pada batas permukaan air.",
      "Setelah pensil dikeluarkan dari air, pensil terlihat lurus kembali.",
      "Koin di dasar wadah tampak lebih dangkal atau seolah-olah naik setelah air dituangkan.",
      "Bagian pensil di dalam air tampak bergeser dari posisi sebenarnya ketika dilihat dari samping.",
    ],
    analysis: [
      "Pensil tampak bengkok karena cahaya yang dipantulkan oleh bagian pensil di dalam air mengalami pembiasan saat keluar dari air ke udara. Cahaya dibelokkan menjauhi garis normal karena udara memiliki kerapatan optik lebih kecil daripada air.",
      "Mata mengikuti arah sinar yang masuk ke mata dan menganggap cahaya merambat lurus. Akibatnya, mata melihat bayangan pensil di posisi yang berbeda dari posisi sebenarnya. Bagian di luar air tidak mengalami pembiasan sehingga terlihat lurus, sedangkan bagian di dalam air tampak bergeser.",
      "Koin di dasar wadah tampak lebih dangkal karena sinar pantul dari koin juga dibelokkan menjauhi garis normal saat meninggalkan air. Perpanjangan sinar yang sampai ke mata membentuk bayangan koin yang lebih dekat ke permukaan air.",
      "Peristiwa pembiasan ini juga menjelaskan mengapa dasar kolam terlihat lebih dangkal daripada kedalaman sebenarnya, dan mengapa ikan di akuarium tampak berada di posisi yang sedikit berbeda dari posisi aslinya.",
    ],
    conclusion: [
      "Cahaya dibelokkan ketika melewati batas antara dua medium yang kerapatan optiknya berbeda. Peristiwa ini disebut pembiasan.",
      "Cahaya yang keluar dari air ke udara dibelokkan menjauhi garis normal sehingga benda di dalam air tampak lebih dangkal atau bergeser.",
      "Pensil tampak bengkok di dalam air karena posisi bayangan yang dilihat mata berbeda dari posisi benda sebenarnya.",
    ],
    questions: [
      {
        id: "bias-q1",
        question: "Pembiasan cahaya terjadi karena …",
        options: [
          "Cahaya dipantulkan sempurna oleh air",
          "Cahaya berpindah medium dengan kerapatan optik berbeda sehingga arahnya dibelokkan",
          "Cahaya berubah menjadi panas",
          "Air menyerap seluruh cahaya",
        ],
        answer:
          "Cahaya berpindah medium dengan kerapatan optik berbeda sehingga arahnya dibelokkan",
        explanation:
          "Ketika cahaya melewati batas dua medium dengan kerapatan optik berbeda, cepat rambatnya berubah sehingga arah rambatnya dibelokkan. Peristiwa ini disebut pembiasan.",
      },
      {
        id: "bias-q2",
        question: "Cahaya yang merambat dari air ke udara akan dibelokkan …",
        options: [
          "Mendekati garis normal",
          "Menjauhi garis normal",
          "Tetap lurus tanpa pembelokan",
          "Membalik arah seratus delapan puluh derajat",
        ],
        answer: "Menjauhi garis normal",
        explanation:
          "Air memiliki kerapatan optik lebih besar daripada udara. Saat keluar dari air ke udara, cahaya dibelokkan menjauhi garis normal.",
      },
      {
        id: "bias-q3",
        question:
          "Indeks bias air adalah 1,33. Pernyataan yang benar tentang hal ini adalah …",
        options: [
          "Cahaya merambat lebih cepat di air daripada di ruang hampa",
          "Cahaya merambat lebih lambat di air daripada di ruang hampa",
          "Cahaya tidak dapat merambat di air",
          "Cepat rambat cahaya di air sama dengan di ruang hampa",
        ],
        answer: "Cahaya merambat lebih lambat di air daripada di ruang hampa",
        explanation:
          "Karena n = c/v, maka v = c/n. Dengan n = 1,33, cepat rambat cahaya di air sekitar 0,75 kali cepat rambat cahaya di ruang hampa.",
      },
    ],
  },
  {
    id: "exp-kamera-lubang-jarum",
    slug: "kamera-lubang-jarum",
    title: "Membuat Kamera Lubang Jarum",
    category: "optika-dan-cahaya",
    difficulty: "sedang",
    durationMinutes: 40,
    summary:
      "Buat kamera sederhana dari kaleng atau kotak bekas tanpa lensa, lalu amati bayangan nyata dan terbalik yang terbentuk di layar.",
    keywords: [
      "kamera lubang jarum",
      "pinhole",
      "pembentukan bayangan",
      "cahaya merambat lurus",
      "perbesaran",
    ],
    purpose: [
      "Membuat kamera lubang jarum sederhana dari bahan bekas.",
      "Mengamati sifat bayangan yang terbentuk pada kamera lubang jarum: nyata, terbalik, dan diperkecil.",
      "Menyelidiki pengaruh jarak benda dan jarak layar terhadap ukuran bayangan.",
    ],
    theory: {
      intro:
        "Kamera lubang jarum adalah kamera paling sederhana yang tidak menggunakan lensa. Cahaya dari benda masuk melalui lubang sangat kecil dan membentuk bayangan di layar di dalam kotak. Kamera ini membuktikan bahwa cahaya merambat lurus.",
      points: [
        {
          title: "Terbentuknya bayangan terbalik",
          text: "Setiap titik pada benda memancarkan cahaya ke segala arah, tetapi hanya sinar yang melewati lubang kecil yang masuk ke kamera. Sinar dari bagian atas benda jatuh di bagian bawah layar, dan sinar dari bagian bawah benda jatuh di bagian atas layar sehingga bayangan menjadi terbalik.",
        },
        {
          title: "Sifat bayangan",
          text: "Bayangan yang terbentuk pada kamera lubang jarum bersifat nyata (dapat ditangkap layar), terbalik, dan umumnya diperkecil karena jarak layar lebih dekat daripada jarak benda.",
        },
        {
          title: "Ukuran lubang",
          text: "Lubang yang terlalu besar membuat bayangan terang tetapi kabur. Lubang yang sangat kecil membuat bayangan tajam tetapi redup. Ukuran lubang yang baik biasanya sekitar 1–2 mm untuk kotak sepanjang 15 cm.",
        },
      ],
      formulas: [
        { expression: "h' / h = s' / s", caption: "Perbesaran bayangan pada kamera lubang jarum" },
        { expression: "m = h' / h = s' / s", caption: "Perbesaran (m < 1 berarti bayangan diperkecil)" },
      ],
    },
    tools: [
      "Kaleng bekas, kotak sepatu, atau kardus tebal yang tidak tembus cahaya",
      "Aluminium foil atau kertas timah",
      "Jarum, peniti, atau paku kecil untuk membuat lubang",
      "Kertas roti, kertas tipis, atau isolasi kertas sebagai layar",
      "Selotip hitam atau lakban",
      "Gunting atau cutter (dengan bantuan orang dewasa)",
      "Penggaris, lilin atau lampu meja, dan benda terang",
    ],
    safety: [
      "Minta bantuan orang dewasa saat memotong kaleng atau kardus tebal dengan cutter.",
      "Jangan mengarahkan kamera lubang jarum ke matahari secara langsung.",
      "Jauhkan lilin atau lampu dari kertas dan kain agar tidak terjadi kebakaran; letakkan lilin di wadah tahan panas.",
    ],
    steps: [
      {
        title: "Membuat kotak kamera",
        detail:
          "Bersihkan kaleng bekas atau siapkan kotak kardus. Buat lubang kecil di tengah salah satu sisi. Tutup bagian tersebut dengan aluminium foil, lalu buat lubang jarum kecil (sekitar 1–2 mm) tepat di tengah foil.",
        tip: "Lubang yang terlalu besar membuat bayangan kabur; gunakan jarum dengan ukuran sedang.",
      },
      {
        title: "Memasang layar",
        detail:
          "Buat layar dari kertas roti atau kertas tipis di sisi berlawanan dengan lubang. Rekatkan dengan selotip hitam agar tidak ada cahaya lain yang masuk.",
        tip: "Pastikan sambungan kotak benar-benar rapat dan tidak bocor cahaya.",
      },
      {
        title: "Mengatur posisi benda",
        detail:
          "Nyalakan lilin atau lampu meja sebagai benda terang di ruangan yang agak gelap. Letakkan kamera dengan lubang menghadap benda pada jarak s = 50 cm. Lihat bayangan di layar dari sisi belakang.",
        tip: "Lilin yang menyala di ruangan gelap menghasilkan bayangan paling jelas.",
      },
      {
        title: "Mengamati dan mengukur bayangan",
        detail:
          "Amati bentuk dan arah bayangan di layar. Ukur tinggi benda h (misalnya tinggi nyala api) dan tinggi bayangan h' di layar. Catat jarak benda s dan jarak layar dari lubang s'.",
        tip: "Gunakan penggaris kecil; ukurlah dari sisi luar layar tanpa menghalangi cahaya.",
      },
      {
        title: "Mengubah jarak benda",
        detail:
          "Ulangi pengukuran dengan memindahkan benda ke jarak 30 cm dan 20 cm dari lubang. Catat perubahan ukuran bayangan dan perbesarannya.",
        tip: "Jaga jarak layar s' tetap sama selama percobaan ini.",
      },
      {
        title: "Menguji pengaruh ukuran lubang",
        detail:
          "Bandingkan bayangan yang dihasilkan lubang kecil dan lubang yang sedikit lebih besar (dibuat pada foil kedua). Catat ketajaman dan kecerahan bayangan, lalu simpulkan.",
        tip: "Jangan membuat lubang terlalu besar karena bayangan akan berubah menjadi bercak cahaya yang tidak berbentuk.",
      },
    ],
    observation: {
      intro:
        "Berikut contoh data dengan tinggi benda h = 10 cm dan jarak layar dari lubang s' = 15 cm. Sesuaikan nilainya dengan pengukuranmu.",
      columns: [
        "Jarak benda s (cm)",
        "Jarak layar s' (cm)",
        "Tinggi benda h (cm)",
        "Tinggi bayangan h' (cm)",
        "Perbesaran m = h'/h",
        "Sifat bayangan",
      ],
      rows: [
        ["50", "15", "10", "3,0", "0,30", "Nyata, terbalik, diperkecil"],
        ["30", "15", "10", "5,0", "0,50", "Nyata, terbalik, diperkecil"],
        ["20", "15", "10", "7,5", "0,75", "Nyata, terbalik, diperkecil"],
      ],
      note: "Tinggi bayangan hasil pengukuran dapat dihitung dengan h' = h × s'/s. Semakin dekat benda ke lubang, semakin besar bayangan yang terbentuk.",
    },
    expectedResults: [
      "Bayangan benda tampak di layar dalam keadaan terbalik (atas menjadi bawah dan kiri menjadi kanan).",
      "Bayangan bersifat nyata karena dapat ditangkap oleh layar, dan diperkecil karena jarak layar lebih dekat daripada jarak benda.",
      "Semakin dekat benda ke lubang (dengan jarak layar tetap), semakin besar ukuran bayangannya.",
      "Lubang yang lebih besar menghasilkan bayangan lebih terang tetapi kurang tajam, sedangkan lubang kecil menghasilkan bayangan lebih tajam tetapi redup.",
    ],
    analysis: [
      "Bayangan terbalik terjadi karena cahaya merambat lurus. Sinar dari bagian atas lilin melewati lubang dan jatuh di bagian bawah layar, sedangkan sinar dari bagian bawah lilin jatuh di bagian atas layar. Garis sinar tersebut saling menyilang di lubang.",
      "Dengan h = 10 cm, s = 50 cm, dan s' = 15 cm, tinggi bayangan dapat diperkirakan h' = h × s'/s = 10 × 15/50 = 3,0 cm. Nilai perbesaran m = h'/h = 0,30, artinya bayangan lebih kecil daripada benda dan terbalik.",
      "Ketika benda didekatkan menjadi 30 cm dan 20 cm, perbesaran bertambah menjadi 0,50 dan 0,75. Hubungan m = s'/s menunjukkan bahwa perbesaran sebanding dengan jarak layar dan berbanding terbalik dengan jarak benda.",
      "Ukuran lubang memengaruhi ketajaman dan kecerahan bayangan. Lubang besar memasukkan lebih banyak cahaya sehingga bayangan terang, tetapi setiap titik benda menghasilkan bercak cahaya yang lebar sehingga bayangan tampak kabur. Lubang kecil membatasi sinar sehingga bayangan tajam meskipun lebih redup.",
    ],
    conclusion: [
      "Kamera lubang jarum membuktikan bahwa cahaya merambat lurus dan dapat membentuk bayangan tanpa lensa.",
      "Bayangan yang terbentuk bersifat nyata, terbalik, dan diperkecil, dengan perbesaran m = s'/s.",
      "Semakin dekat benda ke lubang, semakin besar bayangan; semakin kecil lubang, semakin tajam bayangan tetapi semakin redup.",
    ],
    questions: [
      {
        id: "pinhole-q1",
        question: "Sifat bayangan yang terbentuk pada kamera lubang jarum adalah …",
        options: [
          "Maya, tegak, diperbesar",
          "Nyata, terbalik, diperkecil",
          "Maya, terbalik, sama besar",
          "Nyata, tegak, diperbesar",
        ],
        answer: "Nyata, terbalik, diperkecil",
        explanation:
          "Bayangan dapat ditangkap layar sehingga bersifat nyata, arahnya terbalik karena sinar menyilang di lubang, dan ukurannya lebih kecil karena jarak layar lebih dekat daripada jarak benda.",
      },
      {
        id: "pinhole-q2",
        question:
          "Sebuah benda setinggi 12 cm berada 40 cm di depan lubang. Jika layar berada 10 cm di belakang lubang, tinggi bayangan yang terbentuk adalah …",
        options: ["1,2 cm", "3 cm", "4 cm", "12 cm"],
        answer: "3 cm",
        explanation: "h' = h × s'/s = 12 × 10/40 = 3 cm.",
      },
      {
        id: "pinhole-q3",
        question:
          "Jika ukuran lubang kamera diperbesar, maka bayangan yang dihasilkan akan …",
        options: [
          "Lebih terang tetapi kurang tajam",
          "Lebih gelap tetapi lebih tajam",
          "Berubah menjadi tegak",
          "Tidak terbentuk sama sekali",
        ],
        answer: "Lebih terang tetapi kurang tajam",
        explanation:
          "Lubang lebih besar memasukkan lebih banyak cahaya sehingga bayangan lebih terang, tetapi setiap titik benda membentuk bercak cahaya yang lebih lebar sehingga bayangan menjadi kabur.",
      },
    ],
  },
  {
    id: "exp-spektrum-pelangi",
    slug: "spektrum-pelangi",
    title: "Menguraikan Cahaya Putih Menjadi Spektrum Pelangi",
    category: "optika-dan-cahaya",
    difficulty: "sulit",
    durationMinutes: 50,
    summary:
      "Gunakan baskom berisi air, cermin, dan kertas putih untuk menguraikan cahaya putih menjadi pita warna spektrum seperti pelangi.",
    keywords: [
      "dispersi cahaya",
      "spektrum tampak",
      "pelangi",
      "pembiasan",
      "panjang gelombang",
    ],
    purpose: [
      "Menguraikan cahaya putih menjadi warna-warna spektrum tampak.",
      "Mengamati urutan warna spektrum dan menjelaskan peristiwa dispersi cahaya.",
      "Menghubungkan hasil percobaan dengan terbentuknya pelangi di alam.",
    ],
    theory: {
      intro:
        "Cahaya putih seperti cahaya matahari sebenarnya merupakan campuran dari berbagai warna cahaya tampak. Setiap warna memiliki panjang gelombang yang berbeda, mulai dari merah (sekitar 700 nm) hingga ungu (sekitar 400 nm). Peristiwa terurainya cahaya putih menjadi warna-warna penyusunnya disebut dispersi cahaya.",
      points: [
        {
          title: "Indeks bias bergantung panjang gelombang",
          text: "Di dalam medium seperti air atau kaca, indeks bias untuk setiap warna sedikit berbeda. Cahaya dengan panjang gelombang lebih pendek (ungu) memiliki indeks bias lebih besar daripada cahaya dengan panjang gelombang lebih panjang (merah).",
        },
        {
          title: "Urutan spektrum warna",
          text: "Karena indeks bias ungu paling besar, ungu mengalami pembelokan paling kuat. Merah memiliki indeks bias paling kecil sehingga paling sedikit dibelokkan. Urutan warna dari pembelokan terkecil ke terbesar adalah merah, jingga, kuning, hijau, biru, dan ungu.",
        },
        {
          title: "Terbentuknya pelangi",
          text: "Pelangi terjadi ketika cahaya matahari masuk ke tetesan air hujan, mengalami pembiasan, dipantulkan di bagian dalam tetesan, lalu dibiaskan lagi saat keluar. Perbedaan pembelokan setiap warna membuat cahaya terurai menjadi busur warna di langit.",
        },
      ],
      formulas: [
        { expression: "n = c / v", caption: "Indeks bias medium bergantung pada medium dan panjang gelombang" },
        { expression: "n₁ sin θ₁ = n₂ sin θ₂", caption: "Hukum Snell yang berlaku untuk setiap warna dengan n berbeda" },
      ],
    },
    tools: [
      "Baskom atau wadah bening lebar dan dangkal",
      "Air bersih secukupnya",
      "Cermin datar kecil yang muat di dalam baskom",
      "Kertas putih tebal atau karton putih",
      "Senter terang atau sinar matahari pagi melalui celah jendela",
      "Kain atau handuk untuk alas",
      "Penggaris, pulpen, dan kacamata pelindung (opsional)",
    ],
    safety: [
      "Jangan mengarahkan sinar matahari pantul ke mata sendiri atau orang lain.",
      "Gunakan sinar matahari tidak langsung dari celah jendela, jangan menatap matahari secara langsung.",
      "Letakkan handuk di bawah baskom agar lantai tidak licin dan pegang cermin kaca dengan hati-hati.",
    ],
    steps: [
      {
        title: "Menyiapkan wadah berisi air",
        detail:
          "Isi baskom dengan air bersih hingga sekitar dua pertiga tingginya. Letakkan baskom di dekat jendela yang terkena sinar matahari pagi, atau siapkan ruangan yang agak gelap jika menggunakan senter.",
        tip: "Air yang tenang dan wadah yang lebar menghasilkan spektrum yang lebih jelas.",
      },
      {
        title: "Meletakkan cermin di dalam air",
        detail:
          "Masukkan cermin ke dalam air dengan posisi miring bersandar di dinding baskom. Atur agar permukaan cermin menghadap ke arah datangnya cahaya dan bagian atas baskom.",
        tip: "Pastikan sebagian besar cermin terendam air agar cahaya melewati air sebelum dan sesudah dipantulkan.",
      },
      {
        title: "Mengarahkan cahaya ke cermin",
        detail:
          "Arahkan sinar matahari atau senter mengenai cermin yang tercelup air. Atur sudut datang dengan memiringkan cermin atau memindahkan sumber cahaya sampai terbentuk berkas pantul yang jelas.",
        tip: "Gunakan senter dengan ujung sempit dan dekatkan ke baskom agar berkas cahaya lebih terang.",
      },
      {
        title: "Menangkap spektrum di kertas putih",
        detail:
          "Letakkan kertas putih di atas atau di samping baskom untuk menangkap cahaya pantul. Geser kertas perlahan-lahan hingga muncul pita warna yang paling jelas.",
        tip: "Jangan menangkap cahaya terlalu dekat dengan baskom; coba beberapa jarak hingga warna terpisah paling lebar.",
      },
      {
        title: "Mengamati urutan warna",
        detail:
          "Perhatikan warna yang muncul dan tuliskan urutannya. Tentukan warna yang posisinya paling jauh dari arah cahaya asli (paling besar dibelokkan) dan warna yang paling dekat.",
        tip: "Warna ungu biasanya paling sulit terlihat; perhatikan tepi berkas cahaya dengan teliti.",
      },
      {
        title: "Menggambar sketsa jalannya sinar",
        detail:
          "Gambar susunan baskom, cermin, arah sinar datang, arah sinar pantul, dan posisi spektrum. Beri keterangan proses pembiasan dan pemantulan yang terjadi.",
        tip: "Beri tanda panah arah rambat cahaya dan tunjukkan di mana saja cahaya melewati batas air dan udara.",
      },
    ],
    observation: {
      intro:
        "Catat warna yang kamu amati pada tabel berikut. Perkiraan panjang gelombang mengikuti rentang spektrum tampak.",
      columns: [
        "Warna",
        "Posisi dalam spektrum",
        "Perkiraan panjang gelombang (nm)",
        "Urutan pembelokan",
      ],
      rows: [
        ["Merah", "Paling dekat ke arah sinar asli", "620–750", "1 (paling kecil)"],
        ["Jingga", "Di antara merah dan kuning", "590–620", "2"],
        ["Kuning", "Tengah spektrum", "570–590", "3"],
        ["Hijau", "Di antara kuning dan biru", "495–570", "4"],
        ["Biru", "Mendekati ungu", "450–495", "5"],
        ["Ungu", "Paling jauh dari arah sinar asli", "380–450", "6 (paling besar)"],
      ],
      note: "Urutan posisi dapat terbalik tergantung susunan cermin, tetapi urutan pembelokan dari merah ke ungu selalu sama.",
    },
    expectedResults: [
      "Cahaya putih terurai menjadi pita warna: merah, jingga, kuning, hijau, biru, dan ungu.",
      "Warna merah berada paling dekat dengan arah sinar asli, sedangkan ungu paling jauh (paling dibelokkan).",
      "Spektrum tampak paling jelas pada kertas putih di ruangan yang cukup gelap.",
      "Berkas cahaya yang semula putih dan menyatu berubah menjadi berkas berwarna yang terpisah setelah melewati air dan dipantulkan cermin.",
    ],
    analysis: [
      "Cahaya putih terurai karena setiap warna memiliki panjang gelombang yang berbeda sehingga indeks bias air untuk setiap warna juga berbeda. Di air, indeks bias merah sekitar 1,331 dan ungu sekitar 1,344. Perbedaan ini disebut dispersi cahaya.",
      "Menurut hukum Snell, n₁ sin θ₁ = n₂ sin θ₂. Untuk sudut datang yang sama, semakin besar indeks bias suatu warna (n₂), semakin kecil sudut biasnya sehingga warna tersebut semakin dibelokkan dari arah semula. Karena ungu memiliki indeks bias paling besar, ungu paling kuat dibelokkan.",
      "Pada percobaan ini, cahaya melewati tiga proses: dibiaskan saat masuk ke air, dipantulkan oleh cermin, lalu dibiaskan lagi saat keluar dari air ke udara. Pembiasan kedua memperbesar pemisahan warna-warna tersebut sehingga spektrum lebih mudah diamati di kertas putih.",
      "Hasil ini menjelaskan proses terbentuknya pelangi. Tetesan air hujan berbentuk bola membiaskan cahaya matahari yang masuk, memantulkannya di bagian dalam tetesan, lalu membiaskannya lagi saat keluar. Pengamat di bumi melihat warna merah di bagian luar busur dan ungu di bagian dalam.",
      "Spektrum yang kurang jelas dapat disebabkan oleh berkas cahaya yang terlalu lebar, sudut cermin yang kurang tepat, atau terlalu banyak cahaya ruangan yang mengganggu pengamatan.",
    ],
    conclusion: [
      "Cahaya putih terdiri atas campuran warna dengan panjang gelombang berbeda dari merah hingga ungu.",
      "Perbedaan indeks bias untuk setiap warna menyebabkan cahaya putih terurai saat melewati air dan cermin, dengan ungu paling dibelokkan dan merah paling sedikit.",
      "Pelangi terbentuk melalui proses pembiasan, pemantulan, dan penguraian cahaya matahari oleh tetesan air hujan.",
    ],
    questions: [
      {
        id: "pelangi-q1",
        question:
          "Urutan warna spektrum dari yang paling sedikit dibelokkan ke yang paling banyak dibelokkan adalah …",
        options: [
          "Ungu, biru, hijau, kuning, jingga, merah",
          "Merah, jingga, kuning, hijau, biru, ungu",
          "Merah, kuning, hijau, ungu, biru, jingga",
          "Hijau, merah, biru, kuning, ungu, jingga",
        ],
        answer: "Merah, jingga, kuning, hijau, biru, ungu",
        explanation:
          "Merah memiliki panjang gelombang paling panjang dan indeks bias paling kecil sehingga paling sedikit dibelokkan. Ungu memiliki panjang gelombang paling pendek dan indeks bias paling besar sehingga paling banyak dibelokkan.",
      },
      {
        id: "pelangi-q2",
        question:
          "Warna yang paling banyak dibelokkan ketika cahaya putih melewati air adalah …",
        options: ["Merah", "Kuning", "Hijau", "Ungu"],
        answer: "Ungu",
        explanation:
          "Cahaya ungu memiliki panjang gelombang paling pendek sehingga indeks bias air untuk ungu paling besar. Akibatnya ungu mengalami pembelokan paling kuat.",
      },
      {
        id: "pelangi-q3",
        question: "Pelangi terjadi karena cahaya matahari mengalami …",
        options: [
          "Pemantulan sempurna oleh awan",
          "Pembiasan, pemantulan, dan penguraian oleh tetesan air hujan",
          "Penyerapan oleh udara",
          "Perubahan warna karena suhu udara",
        ],
        answer: "Pembiasan, pemantulan, dan penguraian oleh tetesan air hujan",
        explanation:
          "Cahaya matahari dibiaskan saat masuk ke tetesan air, dipantulkan di bagian dalam tetesan, lalu dibiaskan lagi saat keluar. Karena indeks bias tiap warna berbeda, cahaya putih terurai menjadi warna pelangi.",
      },
    ],
  },
];
