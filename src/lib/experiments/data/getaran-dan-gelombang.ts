import type { Experiment } from "../types";

export const getaranDanGelombangExperiments: Experiment[] = [
  {
    id: "exp-bandul-sederhana",
    slug: "bandul-sederhana",
    title: "Membuat dan Mengamati Bandul Sederhana",
    category: "getaran-dan-gelombang",
    difficulty: "mudah",
    durationMinutes: 30,
    summary:
      "Ayunkan bandul dari benang dan koin untuk menyelidiki bagaimana panjang tali memengaruhi periode ayunan.",
    keywords: [
      "bandul",
      "periode",
      "frekuensi",
      "getaran harmonik",
      "panjang tali",
    ],
    purpose: [
      "Menentukan periode dan frekuensi ayunan bandul sederhana.",
      "Menyelidiki pengaruh panjang tali terhadap periode ayunan.",
      "Membuktikan bahwa periode bandul tidak bergantung pada massa beban untuk simpangan kecil.",
    ],
    theory: {
      intro:
        "Bandul sederhana adalah benda bermassa kecil yang digantungkan pada seutas tali ringan. Saat disimpangkan sedikit lalu dilepaskan, bandul berayun bolak-balik secara teratur. Gerak seperti ini disebut getaran harmonik sederhana.",
      points: [
        {
          title: "Periode dan frekuensi",
          text: "Periode (T) adalah waktu untuk satu ayunan penuh, sedangkan frekuensi (f) adalah banyaknya ayunan dalam satu sekon. Hubungannya f = 1/T.",
        },
        {
          title: "Hanya panjang tali yang menentukan",
          text: "Untuk simpangan kecil (kurang dari sekitar 15°), periode bandul hanya dipengaruhi panjang tali dan percepatan gravitasi. Massa beban serta besar simpangan tidak mengubah periode secara berarti.",
        },
        {
          title: "Mengukur percepatan gravitasi",
          text: "Dengan mengukur periode pada beberapa panjang tali, kita dapat memperkirakan percepatan gravitasi bumi dari kemiringan grafik T² terhadap L.",
        },
      ],
      formulas: [
        { expression: "T = 2π √(L / g)", caption: "Periode bandul sederhana" },
        { expression: "f = 1 / T", caption: "Frekuensi ayunan bandul" },
      ],
    },
    tools: [
      "Benang atau tali tipis sepanjang ± 1 meter",
      "1 koin logam atau kelereng sebagai beban",
      "Selotip dan gunting",
      "Penggaris atau meteran",
      "Stopwatch di ponsel",
      "Meja dan buku tebal sebagai penjepit titik gantung",
    ],
    safety: [
      "Ikat beban dengan simpul yang kuat agar tidak terlepas saat berayun.",
      "Ayunkan bandul di area yang lapang dan jauh dari wajah, kaca, atau benda mudah pecah.",
      "Jangan memberi simpangan lebih dari 15° supaya rumus bandul sederhana tetap berlaku.",
    ],
    steps: [
      {
        title: "Membuat bandul",
        detail:
          "Ikat koin dengan benang, lalu buat simpul mati. Ukur panjang tali 20 cm dari titik gantung sampai ke pusat koin.",
        tip: "Gunakan selotip kecil pada simpul agar tidak mudah longgar.",
      },
      {
        title: "Memasang titik gantung",
        detail:
          "Letakkan penggaris di tepi meja, jepit dengan buku tebal, lalu ikatkan tali pada penggaris. Pastikan titik gantung tidak bergeser saat bandul berayun.",
        tip: "Beri jarak 10 cm dari tepi meja agar beban tidak menyentuh meja.",
      },
      {
        title: "Melepaskan bandul",
        detail:
          "Tarik koin ke samping sekitar 10–15° dari posisi seimbang, lalu lepaskan tanpa mendorong.",
        tip: "Lepaskan dengan hati-hati; dorongan tambahan membuat ayunan tidak beraturan.",
      },
      {
        title: "Mengukur waktu ayunan",
        detail:
          "Nyalakan stopwatch tepat saat bandul melewati titik seimbang dan mulai ayunan pertama. Catat waktu untuk 10 ayunan penuh, lalu hitung T = t/10. Ulangi 3 kali dan ambil rata-ratanya.",
        tip: "Menghitung 10 ayunan sekaligus membuat kesalahan reaksi lebih kecil.",
      },
      {
        title: "Memvariasikan panjang tali",
        detail:
          "Ulangi langkah 1–4 dengan panjang tali 40 cm, 60 cm, dan 80 cm. Catat semua data pada tabel pengamatan.",
        tip: "Ukur panjang tali selalu dari titik gantung sampai pusat beban yang sama.",
      },
    ],
    observation: {
      intro:
        "Catat hasil pengukuranmu pada tabel berikut. Nilai di bawah adalah contoh hasil pengamatan dengan g ≈ 9,8 m/s²; hasilmu bisa sedikit berbeda.",
      columns: [
        "Panjang tali L (cm)",
        "Waktu 10 ayunan t (s)",
        "Periode T = t/10 (s)",
        "T² (s²)",
      ],
      rows: [
        ["20", "9,0", "0,90", "0,81"],
        ["40", "12,7", "1,27", "1,61"],
        ["60", "15,6", "1,56", "2,43"],
        ["80", "18,0", "1,80", "3,24"],
      ],
      note: "Hitung T² dengan mengkuadratkan nilai periode pada baris yang sama.",
    },
    expectedResults: [
      "Semakin panjang tali, semakin besar waktu yang dibutuhkan untuk satu ayunan penuh.",
      "Periode ayunan membesar ketika panjang tali bertambah, meskipun massa beban tetap.",
      "Nilai T² bertambah sebanding dengan panjang tali, sehingga grafik T² terhadap L berbentuk garis lurus melalui titik asal.",
      "Massa koin yang berbeda tidak mengubah periode secara berarti selama panjang tali sama.",
    ],
    analysis: [
      "Dari data contoh, ketika panjang tali naik dari 20 cm ke 80 cm (4 kali lipat), periode naik dari 0,90 s menjadi 1,80 s (2 kali lipat). Ini sesuai dengan rumus T = 2π√(L/g) yang menunjukkan T sebanding dengan akar panjang tali.",
      "Jika dibuat grafik T² terhadap L, kemiringan garisnya adalah ΔT²/ΔL = (3,24 − 0,81)/(0,8 − 0,2) = 4,05 s²/m. Karena T² = (4π²/g)L, maka g = 4π² / kemiringan ≈ 9,75 m/s². Nilai ini sangat dekat dengan percepatan gravitasi bumi sekitar 9,8 m/s².",
      "Perbedaan kecil antara hasil pengukuran dan nilai teori dapat disebabkan oleh reaksi tangan saat menekan stopwatch, simpangan yang terlalu besar, tali yang sedikit melar, serta gesekan udara yang memperlambat ayunan.",
      "Massa beban tidak muncul dalam rumus periode karena gaya pemulih dan kelembaman sama-sama sebanding dengan massa. Keduanya saling menghilangkan sehingga periode tetap ditentukan oleh panjang tali.",
    ],
    conclusion: [
      "Periode bandul sederhana hanya dipengaruhi oleh panjang tali dan percepatan gravitasi, bukan oleh massa beban, selama simpangan kecil.",
      "Semakin panjang tali, semakin besar periode dan semakin kecil frekuensi ayunan bandul.",
      "Rumus T = 2π√(L/g) dapat digunakan untuk memperkirakan percepatan gravitasi melalui grafik T² terhadap L.",
    ],
    questions: [
      {
        id: "bandul-q1",
        question:
          "Faktor utama yang menentukan besar periode ayunan bandul sederhana (dengan simpangan kecil) adalah …",
        options: ["Massa beban", "Panjang tali", "Warna benang", "Jenis koin"],
        answer: "Panjang tali",
        explanation:
          "Pada simpangan kecil, periode bandul T = 2π√(L/g) hanya bergantung pada panjang tali L dan percepatan gravitasi g, bukan massa beban.",
      },
      {
        id: "bandul-q2",
        question:
          "Sebuah bandul memiliki panjang tali 1 meter dan g = 9,8 m/s². Periode ayunannya kira-kira …",
        options: ["1,0 s", "2,0 s", "3,1 s", "4,0 s"],
        answer: "2,0 s",
        explanation:
          "T = 2π√(L/g) = 2π√(1/9,8) ≈ 2 × 3,14 × 0,32 ≈ 2,0 s.",
      },
      {
        id: "bandul-q3",
        question:
          "Jika panjang tali dijadikan 4 kali semula, periode bandul akan menjadi …",
        options: ["Tetap", "2 kali semula", "4 kali semula", "16 kali semula"],
        answer: "2 kali semula",
        explanation:
          "Karena T sebanding dengan akar panjang tali, T₂/T₁ = √(4L/L) = √4 = 2. Periode menjadi 2 kali semula.",
      },
    ],
  },
  {
    id: "exp-gelombang-tali",
    slug: "gelombang-tali",
    title: "Mengamati Gelombang Menggunakan Tali",
    category: "getaran-dan-gelombang",
    difficulty: "sedang",
    durationMinutes: 40,
    summary:
      "Getarkan tali yang salah satu ujungnya terikat untuk mengamati pola gelombang transversal, panjang gelombang, frekuensi, dan cepat rambatnya.",
    keywords: [
      "gelombang transversal",
      "panjang gelombang",
      "frekuensi",
      "cepat rambat",
      "tali",
    ],
    purpose: [
      "Mengamati bentuk gelombang transversal yang merambat pada tali.",
      "Mengukur panjang gelombang dan frekuensi getaran tali.",
      "Menghitung cepat rambat gelombang dengan rumus v = λf serta membandingkan pengaruh tegangan tali.",
    ],
    theory: {
      intro:
        "Gelombang adalah getaran yang merambat dan memindahkan energi tanpa memindahkan medium secara permanen. Pada tali, gelombang yang terbentuk adalah gelombang transversal karena arah getar tali tegak lurus terhadap arah rambat gelombang.",
      points: [
        {
          title: "Satu gelombang penuh",
          text: "Satu gelombang penuh terdiri atas satu bukit dan satu lembah. Jarak antara dua puncak berdekatan (atau dua lembah berdekatan) disebut panjang gelombang (λ).",
        },
        {
          title: "Hubungan λ, f, dan v",
          text: "Cepat rambat gelombang adalah hasil kali panjang gelombang dengan frekuensi. Frekuensi adalah banyaknya getaran penuh setiap sekon.",
        },
        {
          title: "Pengaruh tegangan tali",
          text: "Semakin kencang tali direntangkan, semakin cepat gelombang merambat. Secara teori v = √(F/μ), dengan F tegangan tali dan μ massa per satuan panjang tali.",
        },
      ],
      formulas: [
        { expression: "v = λ × f", caption: "Cepat rambat gelombang" },
        { expression: "f = n / t", caption: "Frekuensi getaran (n getaran dalam t sekon)" },
      ],
    },
    tools: [
      "Tali katun atau benang tebal sepanjang 2,5–3 meter",
      "Pegangan pintu atau tiang yang kokoh sebagai pengikat",
      "Pita warna atau spidol untuk menandai titik pada tali",
      "Penggaris atau meteran",
      "Stopwatch di ponsel",
      "Kertas dan pulpen untuk mencatat data",
    ],
    safety: [
      "Ikat tali pada pegangan yang kokoh, jangan pada benda yang mudah runtuh atau bergeser.",
      "Getarkan tali dengan lembut dan jangan mengarahkan ayunan ke wajah orang lain.",
      "Pastikan area di sekitar lintasan tali bebas dari gelas, lampu, atau benda mudah pecah.",
    ],
    steps: [
      {
        title: "Merentangkan tali",
        detail:
          "Ikat satu ujung tali pada pegangan pintu, lalu rentangkan tali sepanjang 2 meter dan ukur panjangnya dengan meteran.",
        tip: "Beri simpul yang mudah dibuka agar tali tidak rusak.",
      },
      {
        title: "Menandai tali",
        detail:
          "Tempelkan pita warna pada ujung bebas dan di beberapa titik tali sebagai penanda ketika tali bergetar.",
        tip: "Pita terang akan memudahkanmu melihat puncak dan lembah getaran.",
      },
      {
        title: "Membentuk pola gelombang",
        detail:
          "Getarkan ujung bebas tali naik-turun secara teratur. Atur kecepatan getaran sampai terlihat pola gelombang yang jelas dengan beberapa loop (setengah gelombang).",
        tip: "Gerakan tangan yang stabil lebih penting daripada gerakan yang cepat.",
      },
      {
        title: "Mengukur panjang gelombang",
        detail:
          "Hitung jumlah loop (setengah gelombang) pada panjang tali yang direntangkan. Panjang satu gelombang λ = 2L/n, dengan L panjang tali dan n jumlah loop.",
        tip: "Satu loop adalah jarak dari simpul ke simpul berikutnya.",
      },
      {
        title: "Mengukur frekuensi",
        detail:
          "Dengan stopwatch, catat waktu untuk 10 getaran tangan. Hitung f = 10/t, lalu hitung cepat rambat v = λ × f.",
        tip: "Minta bantuan teman untuk memegang stopwatch agar getaran tetap stabil.",
      },
      {
        title: "Membandingkan tegangan tali",
        detail:
          "Tarik ujung tali sedikit lebih kencang sehingga tegangan bertambah, lalu ulangi langkah 3–5. Catat perubahan pola, frekuensi, dan cepat rambatnya.",
        tip: "Jaga panjang tali tetap 2 meter agar perbandingan adil.",
      },
    ],
    observation: {
      intro:
        "Isi tabel berikut berdasarkan hasil pengamatanmu. Data di bawah hanyalah contoh; nilai aktual bergantung pada cara kamu menggetarkan tali.",
      columns: [
        "Tegangan tali",
        "Jumlah loop n",
        "λ = 2L/n (m)",
        "Waktu 10 getaran (s)",
        "f = 10/t (Hz)",
        "v = λf (m/s)",
      ],
      rows: [
        ["Longgar", "2", "2,00", "6,7", "1,5", "3,0"],
        ["Lebih kencang", "2", "2,00", "4,0", "2,5", "5,0"],
      ],
      note: "Panjang tali L = 2,00 m. Jika jumlah loop berbeda, sesuaikan perhitungan λ dengan rumus λ = 2L/n.",
    },
    expectedResults: [
      "Tali membentuk pola gelombang transversal berupa rangkaian bukit dan lembah yang merambat dari ujung yang digetarkan menuju ujung yang terikat.",
      "Jumlah loop dan panjang gelombang bergantung pada frekuensi getaran serta tegangan tali.",
      "Ketika tali direntangkan lebih kencang, gelombang merambat lebih cepat sehingga cepat rambat v bertambah.",
      "Hasil kali λ × f memberikan nilai cepat rambat yang relatif tetap untuk tegangan tali yang sama.",
    ],
    analysis: [
      "Pada data contoh, saat tali longgar diperoleh λ = 2,00 m dan f = 1,5 Hz sehingga v = 2,00 × 1,5 = 3,0 m/s. Ketika tali lebih kencang dengan pola yang sama, frekuensi naik menjadi 2,5 Hz dan cepat rambat naik menjadi 5,0 m/s.",
      "Gelombang tali memindahkan energi dari tangan ke ujung tali yang terikat, tetapi partikel tali hanya bergetar naik-turun di sekitar posisi seimbangnya. Ini membuktikan bahwa gelombang memindahkan energi, bukan medium.",
      "Peningkatan cepat rambat ketika tali dikencangkan sesuai dengan hubungan v = √(F/μ). Tegangan tali F yang lebih besar memberi gaya pemulih lebih kuat sehingga gangguan merambat lebih cepat.",
      "Kesalahan pengukuran dapat berasal dari pola gelombang yang tidak stabil, jumlah loop yang sulit dihitung, serta waktu reaksi stopwatch. Mengulang pengukuran beberapa kali akan meningkatkan ketelitian.",
    ],
    conclusion: [
      "Getaran pada tali menghasilkan gelombang transversal yang berbentuk bukit dan lembah.",
      "Cepat rambat gelombang dapat dihitung dengan v = λf, dan nilainya bertambah ketika tegangan tali diperbesar.",
      "Gelombang memindahkan energi sepanjang tali tanpa memindahkan materi tali secara permanen.",
    ],
    questions: [
      {
        id: "tali-q1",
        question: "Ciri gelombang transversal pada tali adalah …",
        options: [
          "Arah getar sejajar dengan arah rambat",
          "Arah getar tegak lurus terhadap arah rambat",
          "Tidak memerlukan medium",
          "Hanya merambat di ruang hampa",
        ],
        answer: "Arah getar tegak lurus terhadap arah rambat",
        explanation:
          "Pada gelombang transversal, partikel medium bergetar tegak lurus terhadap arah perambatan gelombang, seperti naik-turunnya tali saat gelombang merambat mendatar.",
      },
      {
        id: "tali-q2",
        question:
          "Sebuah gelombang pada tali memiliki panjang gelombang 1,5 m dan frekuensi 4 Hz. Cepat rambat gelombang tersebut adalah …",
        options: ["1,5 m/s", "2,7 m/s", "6 m/s", "9,5 m/s"],
        answer: "6 m/s",
        explanation: "v = λ × f = 1,5 m × 4 Hz = 6 m/s.",
      },
      {
        id: "tali-q3",
        question: "Jika tali direntangkan lebih kencang, cepat rambat gelombang pada tali akan …",
        options: [
          "Bertambah besar",
          "Berkurang",
          "Tetap sama",
          "Menjadi nol",
        ],
        answer: "Bertambah besar",
        explanation:
          "Sesuai hubungan v = √(F/μ), semakin besar tegangan tali F, semakin besar cepat rambat gelombang v.",
      },
    ],
  },
  {
    id: "exp-resonansi-bandul",
    slug: "resonansi-bandul",
    title: "Resonansi Bandul Tergandeng",
    category: "getaran-dan-gelombang",
    difficulty: "sulit",
    durationMinutes: 50,
    summary:
      "Gantung beberapa bandul dengan panjang berbeda pada satu tali, lalu ayunkan satu bandul untuk menemukan bandul mana yang ikut berayun paling besar.",
    keywords: [
      "resonansi",
      "bandul tergandeng",
      "frekuensi alami",
      "energi getaran",
      "simpangan",
    ],
    purpose: [
      "Mengamati peristiwa resonansi pada sistem bandul tergandeng.",
      "Membuktikan bahwa resonansi terjadi ketika frekuensi penggerak sama dengan frekuensi alami bandul.",
      "Menganalisis perpindahan energi getaran dari bandul penggerak ke bandul lain.",
    ],
    theory: {
      intro:
        "Resonansi adalah peristiwa ikut bergetarnya suatu benda karena benda lain bergetar dengan frekuensi yang sama dengan frekuensi alaminya. Pada percobaan ini, beberapa bandul digantung pada tali horizontal yang sama sehingga getaran dapat dirambatkan dari satu bandul ke bandul lain.",
      points: [
        {
          title: "Frekuensi alami bandul",
          text: "Setiap bandul memiliki frekuensi alami yang ditentukan oleh panjang talinya. Bandul yang lebih panjang bergetar lebih lambat (frekuensi lebih kecil).",
        },
        {
          title: "Syarat resonansi",
          text: "Bandul lain akan ikut berayun paling besar jika panjang talinya sama dengan bandul penggerak, karena frekuensi alaminya sama. Bandul dengan panjang berbeda hanya berayun kecil dan tidak teratur.",
        },
        {
          title: "Perpindahan energi",
          text: "Energi getaran berpindah melalui tali horizontal. Resonansi membuat perpindahan energi paling efisien, sehingga ayunan bandul penggerak dapat mengecil sementara bandul pasangannya membesar.",
        },
      ],
      formulas: [
        {
          expression: "f = (1 / 2π) √(g / L)",
          caption: "Frekuensi alami bandul sederhana",
        },
        {
          expression: "T = 2π √(L / g)",
          caption: "Periode alami bandul sederhana",
        },
      ],
    },
    tools: [
      "Tali kuat sepanjang ± 1,5 meter untuk tali horizontal",
      "6 bandul dari benang dan mur logam atau koin",
      "Dua titik pengikat kokoh (pegangan pintu, tiang, atau kursi)",
      "Penggaris atau meteran",
      "Selotip untuk menandai panjang benang",
      "Stopwatch di ponsel",
      "Kertas dan pulpen untuk mencatat pengamatan",
    ],
    safety: [
      "Pastikan tali horizontal terikat kuat dan tidak putus saat bandul berayun.",
      "Gunakan beban ringan (mur atau koin) agar tali penghubung tidak melar.",
      "Jaga jarak bandul dari wajah dan benda mudah pecah; ayunkan dengan simpangan kecil.",
    ],
    steps: [
      {
        title: "Memasang tali horizontal",
        detail:
          "Ikat tali horizontal kencang antara dua titik kokoh dengan ketinggian sekitar 1,5 meter dari lantai. Pastikan talinya lurus dan tidak kendur.",
        tip: "Tali yang kencang lebih baik dalam meneruskan getaran.",
      },
      {
        title: "Menggantung enam bandul",
        detail:
          "Gantung enam bandul pada tali horizontal dengan panjang benang (dari tali ke pusat beban): A = 40 cm, B = 20 cm, C = 40 cm, D = 60 cm, E = 30 cm, dan F = 60 cm. Beri label pada setiap bandul.",
        tip: "Ukur panjang sampai pusat beban dan pastikan tidak ada bandul yang saling bersentuhan.",
      },
      {
        title: "Menyiapkan pengamatan",
        detail:
          "Diamkan seluruh bandul hingga tidak berayun. Siapkan stopwatch dan tabel pengamatan.",
        tip: "Tunggu sekitar 10 detik agar getaran sisa benar-benar hilang.",
      },
      {
        title: "Mengayunkan bandul A",
        detail:
          "Ayunkan bandul A (40 cm) dengan simpangan kecil secara teratur. Amati selama 20–30 detik bandul mana yang ikut berayun paling besar.",
        tip: "Jaga ayunan A tetap teratur; jangan memberi hentakan acak.",
      },
      {
        title: "Mengulang dengan bandul D",
        detail:
          "Hentikan semua bandul, lalu ulangi percobaan dengan bandul D (60 cm) sebagai penggerak. Amati kembali bandul mana yang berayun paling besar.",
        tip: "Catat juga bandul yang berayun kecil agar perbandingannya jelas.",
      },
      {
        title: "Membandingkan hasil",
        detail:
          "Bandingkan hasil kedua percobaan. Tuliskan hubungan antara panjang tali, frekuensi alami, dan besarnya ayunan bandul yang ikut bergerak.",
        tip: "Hitung frekuensi alami setiap bandul untuk memperkuat analisismu.",
      },
    ],
    observation: {
      intro:
        "Catat pengamatanmu pada tabel berikut. Tanda ✓ berarti bandul berayun paling besar setelah penggerak diayunkan.",
      columns: [
        "Bandul penggerak",
        "Bandul yang berayun paling besar",
        "Panjang tali (cm)",
        "Alasan",
      ],
      rows: [
        ["A (40 cm)", "C", "40", "Panjang tali sama sehingga frekuensi alaminya sama"],
        [
          "D (60 cm)",
          "F",
          "60",
          "Panjang tali sama sehingga frekuensi alaminya sama",
        ],
      ],
      note: "Bandul dengan panjang tali berbeda (B 20 cm, E 30 cm) hanya berayun kecil dan tidak teratur.",
    },
    expectedResults: [
      "Ketika bandul A (40 cm) diayunkan, bandul C (40 cm) ikut berayun paling besar, sedangkan bandul lain hanya berayun kecil.",
      "Ketika bandul D (60 cm) diayunkan, bandul F (60 cm) yang paling besar ikut berayun.",
      "Bandul dengan panjang tali berbeda tidak mengalami resonansi karena frekuensi alaminya berbeda dengan penggerak.",
      "Lama-kelamaan ayunan bandul penggerak mengecil karena energinya berpindah ke bandul pasangannya.",
    ],
    analysis: [
      "Frekuensi alami bandul A dan C (L = 0,40 m) adalah f = (1/2π)√(9,8/0,40) ≈ 0,79 Hz dengan periode sekitar 1,27 s. Bandul F dan D (L = 0,60 m) memiliki f ≈ 0,64 Hz dengan periode sekitar 1,56 s. Bandul B (0,20 m) memiliki f ≈ 1,11 Hz dan E (0,30 m) memiliki f ≈ 0,91 Hz.",
      "Bandul C berayun paling besar ketika A digerakkan karena keduanya memiliki frekuensi alami yang sama. Getaran tali horizontal mendorong C secara periodik tepat pada saat yang sesuai, sehingga energi ayunan menumpuk di C.",
      "Bandul dengan frekuensi alami berbeda tetap menerima sedikit energi, tetapi dorongan dari tali tidak selalu sefase dengan ayunannya. Akibatnya ayunan yang terbentuk kecil dan tidak teratur.",
      "Resonansi tidak terjadi tanpa batas karena selalu ada gesekan udara dan redaman pada tali. Selain itu, secara bertahap energi berpindah bolak-balik antara bandul penggerak dan pasangannya.",
    ],
    conclusion: [
      "Resonansi terjadi ketika sebuah bandul bergetar pada frekuensi yang sama dengan frekuensi alami bandul lain, sehingga bandul lain itu ikut berayun besar.",
      "Panjang tali menentukan frekuensi alami bandul; bandul dengan panjang tali sama akan beresonansi satu sama lain.",
      "Perpindahan energi getaran paling efisien terjadi saat frekuensi penggerak sama dengan frekuensi alami benda yang digetarkan.",
    ],
    questions: [
      {
        id: "resonansi-q1",
        question: "Resonansi pada percobaan bandul tergandeng terjadi ketika …",
        options: [
          "Bandul penggerak memiliki massa paling besar",
          "Frekuensi alami bandul sama dengan frekuensi bandul penggerak",
          "Panjang tali semua bandul berbeda jauh",
          "Bandul penggerak diayunkan dengan simpangan sangat besar",
        ],
        answer: "Frekuensi alami bandul sama dengan frekuensi bandul penggerak",
        explanation:
          "Resonansi terjadi saat frekuensi penggerak sama dengan frekuensi alami benda. Pada bandul sederhana, frekuensi alami ditentukan oleh panjang tali.",
      },
      {
        id: "resonansi-q2",
        question:
          "Bandul dengan panjang tali 40 cm (g = 9,8 m/s² dan π² ≈ 9,8) memiliki periode sekitar …",
        options: ["0,63 s", "0,90 s", "1,27 s", "2,54 s"],
        answer: "1,27 s",
        explanation:
          "T = 2π√(L/g) = 2π√(0,4/9,8) = 2π√(0,0408) ≈ 2 × 3,14 × 0,202 ≈ 1,27 s.",
      },
      {
        id: "resonansi-q3",
        question:
          "Ketika bandul A yang panjangnya 40 cm diayunkan, bandul yang paling besar ikut berayun adalah …",
        options: ["B (20 cm)", "C (40 cm)", "D (60 cm)", "E (30 cm)"],
        answer: "C (40 cm)",
        explanation:
          "Bandul C memiliki panjang tali yang sama dengan A sehingga frekuensi alaminya sama. Kesamaan frekuensi inilah yang memicu resonansi.",
      },
    ],
  },
];
