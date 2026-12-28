import type { Experiment } from "../types";

export const hukumNewtonExperiments: Experiment[] = [
  {
    id: "exp-koin-hukum-newton",
    slug: "koin-hukum-newton",
    title: "Koin dan Kartu: Membuktikan Hukum I Newton",
    category: "hukum-newton-dan-gerak",
    difficulty: "mudah",
    durationMinutes: 25,
    summary:
      "Letakkan koin di atas kartu yang menutup gelas, lalu hentakkan kartu dengan cepat dan amati koin yang jatuh ke dalam gelas.",
    keywords: [
      "Hukum I Newton",
      "kelembaman",
      "inersia",
      "gaya gesek",
      "gerak",
    ],
    purpose: [
      "Membuktikan Hukum I Newton tentang sifat kelembaman benda.",
      "Mengamati pengaruh kecepatan hentakan terhadap gerak koin.",
      "Menjelaskan penerapan Hukum I Newton dalam kehidupan sehari-hari.",
    ],
    theory: {
      intro:
        "Hukum I Newton menyatakan bahwa jika resultan gaya yang bekerja pada suatu benda sama dengan nol, benda yang diam akan tetap diam dan benda yang bergerak lurus beraturan akan tetap bergerak lurus beraturan. Sifat benda untuk mempertahankan keadaan geraknya disebut kelembaman atau inersia.",
      points: [
        {
          title: "Kelembaman dan massa",
          text: "Setiap benda memiliki kelembaman. Semakin besar massa benda, semakin besar kecenderungannya untuk mempertahankan keadaan diam atau geraknya.",
        },
        {
          title: "Hentakan cepat pada kartu",
          text: "Saat kartu disentak mendatar dengan cepat, gaya gesek antara kartu dan koin hanya bekerja dalam waktu sangat singkat. Koin hampir tidak menerima impuls horizontal sehingga tetap berada di tempatnya, lalu jatuh ke gelas karena tarikan gravitasi.",
        },
        {
          title: "Hentakan lambat",
          text: "Jika kartu ditarik perlahan, gaya gesek bekerja lebih lama pada koin sehingga koin ikut bergerak bersama kartu dan tidak jatuh ke gelas.",
        },
      ],
      formulas: [
        { expression: "ΣF = 0", caption: "Syarat Hukum I Newton (benda diam atau bergerak lurus beraturan)" },
        { expression: "a = 0", caption: "Percepatan benda ketika resultan gaya nol" },
      ],
    },
    tools: [
      "1 gelas plastik atau gelas kaca yang tidak mudah pecah",
      "3–5 koin logam",
      "1 kartu nama, kartu bekas, atau potongan kertas karton tipis",
      "Meja yang datar dan licin",
      "Kain atau tisu (opsional) untuk mengeringkan gelas",
    ],
    safety: [
      "Gunakan gelas plastik agar tidak pecah jika kartu terlepas atau koin terjatuh.",
      "Arahkan hentakan kartu mendatar ke samping, bukan ke arah gelas atau orang lain.",
      "Lakukan percobaan di atas meja yang stabil dan jauh dari tepi meja.",
    ],
    steps: [
      {
        title: "Menyiapkan gelas dan kartu",
        detail:
          "Letakkan gelas di atas meja. Tutup mulut gelas dengan kartu nama hingga menutup rapat seluruh mulut gelas.",
        tip: "Pastikan kartu lebih lebar daripada mulut gelas agar bisa disentak dengan mudah.",
      },
      {
        title: "Meletakkan koin",
        detail:
          "Letakkan satu koin tepat di atas kartu, di tengah-tengah mulut gelas.",
        tip: "Letakkan koin dengan hati-hati agar kartu tidak bergeser sebelum dihentakkan.",
      },
      {
        title: "Menghentakkan kartu dengan cepat",
        detail:
          "Dengan satu jari, hentakkan kartu mendatar ke samping secepat mungkin. Amati apa yang terjadi pada koin.",
        tip: "Gunakan gerakan singkat dan tegas, bukan dorongan perlahan.",
      },
      {
        title: "Membandingkan hentakan lambat",
        detail:
          "Ulangi percobaan, tetapi kali ini tarik kartu perlahan-lahan. Bandingkan posisi koin dengan percobaan sebelumnya.",
        tip: "Kembalikan koin dan kartu ke posisi awal sebelum mengulang.",
      },
      {
        title: "Menambah jumlah koin",
        detail:
          "Ulangi percobaan dengan 2–3 koin yang ditumpuk di atas kartu. Catat apakah koin tetap jatuh ke dalam gelas dan bagaimana kemudahannya bergeser.",
        tip: "Semakin banyak koin, semakin besar massa total sehingga kelembamannya makin terasa.",
      },
    ],
    observation: {
      intro:
        "Catat hasil pengamatanmu pada tabel berikut.",
      columns: ["Percobaan", "Cara hentakan", "Posisi koin setelah kartu dihentakkan", "Keterangan"],
      rows: [
        ["1 koin", "Cepat dan mendatar", "Jatuh ke dalam gelas", "Koin mempertahankan keadaan diamnya"],
        ["1 koin", "Lambat", "Ikut bergeser bersama kartu", "Gaya gesek bekerja lebih lama pada koin"],
        ["3 koin ditumpuk", "Cepat dan mendatar", "Jatuh ke dalam gelas", "Massa lebih besar, lebih sukar digeser"],
      ],
      note: "Lakukan setiap percobaan minimal dua kali untuk memastikan hasilnya konsisten.",
    },
    expectedResults: [
      "Ketika kartu disentak cepat, koin tetap berada di tempatnya lalu jatuh ke dalam gelas.",
      "Ketika kartu ditarik lambat, koin ikut bergeser bersama kartu dan tidak jatuh ke gelas.",
      "Tumpukan koin yang lebih banyak lebih sukar bergeser saat kartu disentak cepat.",
      "Kartu bergerak cepat ke samping, sedangkan koin jatuh hampir lurus ke bawah karena gravitasi.",
    ],
    analysis: [
      "Koin jatuh ke dalam gelas saat kartu disentak cepat karena koin memiliki kelembaman. Gaya gesek dari kartu hanya bekerja sangat singkat sehingga tidak cukup mengubah kecepatan koin secara berarti. Koin tetap diam secara mendatar, lalu tertarik ke bawah oleh gaya beratnya.",
      "Sebaliknya, saat kartu ditarik lambat, gaya gesek statis bekerja cukup lama untuk menggerakkan koin bersama kartu. Tidak ada gaya horizontal lain yang menahan koin, sehingga koin mengikuti gerak kartu.",
      "Semakin banyak koin yang ditumpuk, semakin besar massa totalnya. Massa yang lebih besar berarti kelembaman lebih besar, sehingga koin semakin sukar digeser oleh gaya gesek yang singkat.",
      "Peristiwa ini juga menjelaskan mengapa penumpang terdorong ke depan saat bus berhenti mendadak. Tubuh penumpang cenderung mempertahankan keadaan geraknya, yaitu tetap bergerak ke depan.",
    ],
    conclusion: [
      "Benda yang diam cenderung tetap diam jika tidak ada resultan gaya yang cukup untuk mengubah keadaannya. Inilah Hukum I Newton.",
      "Hentakan cepat membuat koin mempertahankan posisinya karena gaya gesek bekerja dalam waktu sangat singkat.",
      "Semakin besar massa benda, semakin besar kelembamannya sehingga semakin sukar diubah keadaan geraknya.",
    ],
    questions: [
      {
        id: "koin-q1",
        question: "Hukum I Newton juga dikenal sebagai hukum …",
        options: ["Kelembaman (inersia)", "Aksi-reaksi", "Kekekalan energi", "Gravitasi"],
        answer: "Kelembaman (inersia)",
        explanation:
          "Hukum I Newton menyatakan benda cenderung mempertahankan keadaan geraknya, sehingga disebut hukum kelembaman atau inersia.",
      },
      {
        id: "koin-q2",
        question:
          "Penumpang bus terdorong ke depan saat bus tiba-tiba berhenti. Peristiwa ini sesuai dengan …",
        options: [
          "Hukum III Newton",
          "Hukum I Newton tentang kelembaman",
          "Hukum Pascal",
          "Hukum Archimedes",
        ],
        answer: "Hukum I Newton tentang kelembaman",
        explanation:
          "Tubuh penumpang cenderung mempertahankan keadaan geraknya ke depan. Saat bus berhenti mendadak, tubuh masih bergerak ke depan sehingga terasa terdorong.",
      },
      {
        id: "koin-q3",
        question:
          "Mengapa koin tetap di tempat saat kartu disentak cepat?",
        options: [
          "Koin tidak memiliki massa",
          "Gravitasi menarik koin ke atas",
          "Gaya gesek dari kartu bekerja sangat singkat sehingga koin mempertahankan keadaan diamnya",
          "Kartu menyerap gaya berat koin",
        ],
        answer:
          "Gaya gesek dari kartu bekerja sangat singkat sehingga koin mempertahankan keadaan diamnya",
        explanation:
          "Waktu kontak yang sangat singkat membuat impuls horizontal pada koin sangat kecil. Koin mempertahankan posisinya karena kelembaman lalu jatuh ke gelas akibat gaya berat.",
      },
    ],
  },
  {
    id: "exp-hukum-ii-newton-mobil",
    slug: "hukum-ii-newton-mobil",
    title: "Hukum II Newton dengan Mobil Mainan",
    category: "hukum-newton-dan-gerak",
    difficulty: "sedang",
    durationMinutes: 40,
    summary:
      "Tarik mobil mainan dengan gaya dari beban gantung melalui katrol, lalu ukur percepatannya untuk membuktikan hubungan F = m a.",
    keywords: [
      "Hukum II Newton",
      "percepatan",
      "gaya",
      "massa",
      "katrol",
    ],
    purpose: [
      "Membuktikan bahwa percepatan benda sebanding dengan gaya yang bekerja padanya.",
      "Membuktikan bahwa percepatan benda berbanding terbalik dengan massa benda.",
      "Menghitung percepatan dari data jarak dan waktu tempuh serta membandingkannya dengan perhitungan teori.",
    ],
    theory: {
      intro:
        "Hukum II Newton menyatakan bahwa percepatan yang dialami suatu benda sebanding dengan resultan gaya yang bekerja pada benda dan berbanding terbalik dengan massanya. Arah percepatan sama dengan arah resultan gaya.",
      points: [
        {
          title: "Hubungan gaya, massa, dan percepatan",
          text: "Jika gaya diperbesar, percepatan bertambah. Jika massa diperbesar dengan gaya tetap, percepatan mengecil. Hubungan ini dituliskan ΣF = m × a.",
        },
        {
          title: "Sistem mobil dan beban gantung",
          text: "Pada percobaan ini, gaya tarik berasal dari berat beban gantung F = m_b × g. Karena mobil dan beban bergerak bersama melalui tali, massa total sistem adalah massa mobil ditambah massa beban.",
        },
        {
          title: "Menentukan percepatan dari jarak dan waktu",
          text: "Mobil mulai dari keadaan diam dan bergerak lurus. Dengan mengukur jarak s dan waktu t, percepatan dapat dihitung menggunakan persamaan gerak lurus berubah beraturan s = ½ a t².",
        },
      ],
      formulas: [
        { expression: "ΣF = m × a", caption: "Hukum II Newton" },
        { expression: "a = 2s / t²", caption: "Percepatan dari jarak dan waktu saat benda mulai dari diam" },
      ],
    },
    tools: [
      "1 mobil mainan ringan beroda",
      "Tali benang sekitar 1,5 meter",
      "Katrol sederhana dari gelendong benang dan sumpit yang dipasang di tepi meja",
      "5–15 koin atau mur logam sebagai beban gantung",
      "Timbangan dapur digital (atau perkirakan massa dengan timbangan sekolah)",
      "Penggaris atau meteran 1 meter",
      "Stopwatch di ponsel dan selotip",
    ],
    safety: [
      "Pasang katrol dengan kuat di tepi meja agar tidak lepas saat ditarik.",
      "Letakkan bantalan lembut di lantai bawah beban gantung agar tidak merusak lantai.",
      "Jangan meletakkan tangan atau kaki di lintasan mobil dan beban yang sedang bergerak.",
    ],
    steps: [
      {
        title: "Menyiapkan lintasan dan katrol",
        detail:
          "Letakkan mobil mainan di atas meja yang licin. Pasang katrol di tepi meja, lalu hubungkan mobil dengan tali yang melewati katrol dan menggantung di tepi meja. Tandai lintasan sejauh 0,80 m dengan selotip.",
        tip: "Pastikan tali sejajar dengan lintasan mobil agar gaya tarik bekerja mendatar.",
      },
      {
        title: "Mengukur massa",
        detail:
          "Timbang massa mobil mainan (m_m) dan massa setiap beban gantung. Catat hasilnya dalam satuan kilogram.",
        tip: "Jika timbangan menunjukkan gram, bagi dengan 1000 untuk mengubahnya menjadi kg.",
      },
      {
        title: "Menarik mobil dengan gaya pertama",
        detail:
          "Gantungkan beban 50 g pada ujung tali, tahan mobil di titik awal, lalu lepaskan. Catat waktu t yang dibutuhkan mobil untuk menempuh 0,80 m. Ulangi 3 kali dan ambil rata-ratanya.",
        tip: "Mulailah stopwatch tepat saat mobil dilepaskan dan hentikan saat melewati tanda.",
      },
      {
        title: "Mengubah besar gaya",
        detail:
          "Ulangi langkah 3 dengan beban gantung 100 g dan 150 g. Setiap kali, catat waktu tempuh rata-ratanya.",
        tip: "Pastikan beban tambahan tetap berada di jalur gantung yang sama.",
      },
      {
        title: "Mengubah massa mobil",
        detail:
          "Dengan beban gantung 100 g, tambahkan beban 100 g di atas mobil (ditempel dengan selotip) agar massa mobil bertambah. Ukur kembali waktu tempuhnya.",
        tip: "Massa tambahan di atas mobil ikut bergerak bersama mobil sehingga menambah massa total sistem.",
      },
      {
        title: "Menghitung dan membandingkan",
        detail:
          "Untuk setiap percobaan, hitung F = m_b × g (g = 9,8 m/s²), massa total M = m_m + m_b, percepatan a = 2s/t², dan nilai F/M. Bandingkan a dengan F/M lalu buat grafik a terhadap F.",
        tip: "Gunakan s = 0,80 m sehingga 2s = 1,60 m.",
      },
    ],
    observation: {
      intro:
        "Berikut contoh data dengan massa mobil 0,20 kg, jarak tempuh s = 0,80 m, dan g = 9,8 m/s². Sesuaikan baris terakhir dengan massa tambahan yang kamu pakai.",
      columns: [
        "Beban gantung m_b (kg)",
        "Gaya F = m_b g (N)",
        "Massa total M (kg)",
        "Waktu tempuh t (s)",
        "Percepatan a = 2s/t² (m/s²)",
        "F / M (m/s²)",
      ],
      rows: [
        ["0,05", "0,49", "0,25", "0,90", "1,98", "1,96"],
        ["0,10", "0,98", "0,30", "0,70", "3,27", "3,27"],
        ["0,15", "1,47", "0,35", "0,62", "4,16", "4,20"],
        ["0,10 (+0,10 kg di mobil)", "0,98", "0,40", "0,81", "2,44", "2,45"],
      ],
      note: "Nilai g = 9,8 m/s². Waktu tempuh adalah rata-rata dari tiga kali pengukuran.",
    },
    expectedResults: [
      "Semakin besar gaya tarik, semakin cepat mobil bergerak menempuh jarak yang sama sehingga percepatannya semakin besar.",
      "Dengan gaya yang sama, penambahan massa pada mobil membuat waktu tempuh lebih lama dan percepatan mengecil.",
      "Nilai percepatan hasil perhitungan a = 2s/t² mendekati nilai F/M untuk setiap percobaan.",
      "Grafik percepatan (a) terhadap gaya (F) untuk massa total yang tetap berbentuk garis lurus melalui titik asal.",
    ],
    analysis: [
      "Pada percobaan pertama, F = 0,05 × 9,8 = 0,49 N dan massa total M = 0,20 + 0,05 = 0,25 kg. Secara teori a = F/M = 0,49/0,25 = 1,96 m/s². Dari waktu rata-rata 0,90 s diperoleh a = 2 × 0,80 / 0,90² ≈ 1,98 m/s², sangat dekat dengan nilai teori.",
      "Ketika beban gantung dinaikkan menjadi 100 g dan 150 g, gaya tarik meningkat dan percepatan juga meningkat. Hal ini menunjukkan bahwa percepatan sebanding dengan gaya ketika massa total relatif tidak berubah banyak.",
      "Pada percobaan keempat, gaya tetap 0,98 N tetapi massa total naik dari 0,30 kg menjadi 0,40 kg. Percepatan turun dari 3,27 m/s² menjadi sekitar 2,45 m/s², sesuai dengan hubungan berbanding terbalik a = F/M.",
      "Perbedaan kecil antara nilai a dan F/M dapat disebabkan oleh gesekan pada poros katrol dan roda mobil, tali yang tidak sejajar, serta kesalahan waktu reaksi saat menekan stopwatch. Semakin licin lintasan dan semakin ringan katrol, semakin kecil penyimpangan tersebut.",
    ],
    conclusion: [
      "Percepatan benda sebanding dengan resultan gaya yang bekerja padanya, sehingga gaya yang lebih besar menghasilkan percepatan yang lebih besar.",
      "Dengan gaya yang sama, percepatan berbanding terbalik dengan massa total sistem: semakin besar massa, semakin kecil percepatan.",
      "Hasil percobaan sesuai dengan Hukum II Newton, yaitu ΣF = m × a atau a = F/m.",
    ],
    questions: [
      {
        id: "mobil-q1",
        question:
          "Sebuah mobil mainan bermassa 0,5 kg ditarik dengan gaya 2 N tanpa gesekan. Percepatan mobil tersebut adalah …",
        options: ["1 m/s²", "2,5 m/s²", "4 m/s²", "10 m/s²"],
        answer: "4 m/s²",
        explanation: "a = F/m = 2 N / 0,5 kg = 4 m/s².",
      },
      {
        id: "mobil-q2",
        question:
          "Jika gaya tetap dan massa benda dijadikan dua kali semula, percepatan benda menjadi …",
        options: ["Dua kali semula", "Tetap sama", "Setengah kali semula", "Empat kali semula"],
        answer: "Setengah kali semula",
        explanation:
          "Karena a = F/m, percepatan berbanding terbalik dengan massa. Jika massa menjadi 2m, percepatan menjadi F/(2m) = ½ a.",
      },
      {
        id: "mobil-q3",
        question:
          "Grafik percepatan (a) terhadap gaya (F) untuk benda dengan massa tetap berbentuk …",
        options: [
          "Garis mendatar",
          "Garis lurus melalui titik asal",
          "Kurva melengkung ke bawah",
          "Garis tegak lurus sumbu F",
        ],
        answer: "Garis lurus melalui titik asal",
        explanation:
          "Karena a = F/m dan m tetap, percepatan sebanding dengan gaya. Grafik a terhadap F berupa garis lurus melalui titik asal dengan kemiringan 1/m.",
      },
    ],
  },
  {
    id: "exp-koefisien-gesek-bidang-miring",
    slug: "koefisien-gesek-bidang-miring",
    title: "Menentukan Koefisien Gesek pada Bidang Miring",
    category: "hukum-newton-dan-gerak",
    difficulty: "sulit",
    durationMinutes: 50,
    summary:
      "Miringkan papan perlahan sampai balok tepat mulai meluncur, lalu tentukan koefisien gesek statis dari sudut kritisnya.",
    keywords: [
      "gaya gesek",
      "koefisien gesek statis",
      "bidang miring",
      "sudut kritis",
      "Newton",
    ],
    purpose: [
      "Menentukan sudut kritis balok pada bidang miring dan menghitung koefisien gesek statisnya.",
      "Membandingkan besar koefisien gesek pada permukaan yang berbeda tingkat kekasarannya.",
      "Menganalisis pengaruh massa balok terhadap sudut kritis saat balok mulai meluncur.",
    ],
    theory: {
      intro:
        "Gaya gesek adalah gaya yang arahnya berlawanan dengan kecenderungan gerak benda dan timbul karena persentuhan dua permukaan. Pada bidang miring, gaya gesek statis menahan balok agar tidak meluncur. Balok mulai bergerak ketika komponen gaya berat sejajar bidang sudah melebihi gaya gesek statis maksimum.",
      points: [
        {
          title: "Gaya-gaya pada bidang miring",
          text: "Gaya berat balok dapat diuraikan menjadi komponen sejajar bidang mg sin θ dan komponen tegak lurus bidang mg cos θ. Gaya normal N sama dengan mg cos θ.",
        },
        {
          title: "Sudut kritis",
          text: "Tepat saat balok mulai meluncur, gaya gesek statis maksimum f_s = μ_s N sama dengan komponen gaya berat sejajar bidang. Dengan demikian mg sin θ = μ_s mg cos θ sehingga μ_s = tan θ.",
        },
        {
          title: "Gesek statis dan kinetis",
          text: "Gaya gesek statis bekerja saat benda belum bergerak, sedangkan gaya gesek kinetis bekerja saat benda sudah meluncur. Koefisien gesek statis umumnya sedikit lebih besar daripada koefisien gesek kinetis.",
        },
      ],
      formulas: [
        { expression: "μ_s = tan θ", caption: "Koefisien gesek statis dari sudut kritis" },
        { expression: "f_s = μ_s × N = μ_s m g cos θ", caption: "Gaya gesek statis maksimum pada bidang miring" },
      ],
    },
    tools: [
      "1 papan atau triplek berukuran sekitar 60 cm × 30 cm",
      "Balok kayu atau kotak kardus kecil yang permukaannya rata",
      "Buku tebal atau balok penyangga untuk mengatur kemiringan",
      "Busur derajat atau aplikasi pengukur sudut (clinometer) di ponsel",
      "Penggaris panjang atau meteran",
      "Permukaan pembanding: kain, kertas, atau plastik",
      "Beban tambahan (koin atau mur) dan timbangan dapur (opsional)",
    ],
    safety: [
      "Letakkan papan di atas lantai atau karpet agar tidak meluncur saat dimiringkan.",
      "Jangan meletakkan tangan atau kaki di bawah papan yang dimiringkan.",
      "Angkat papan secara perlahan dan pastikan balok tidak jatuh mengenai kaki.",
    ],
    steps: [
      {
        title: "Menyusun bidang miring",
        detail:
          "Letakkan papan di lantai dengan satu ujung diangkat dan disangga buku. Letakkan balok di bagian atas papan, lalu turunkan papan hingga benar-benar mendatar sebagai titik awal.",
        tip: "Pastikan permukaan papan bersih dan kering agar hasil pengukuran konsisten.",
      },
      {
        title: "Mencari sudut kritis",
        detail:
          "Angkat ujung papan perlahan-lahan sedikit demi sedikit. Amati balok dan catat sudut θ pada saat balok tepat akan mulai meluncur.",
        tip: "Ukur sudut dengan busur derajat yang diletakkan di samping papan atau gunakan aplikasi clinometer di ponsel.",
      },
      {
        title: "Mengulang pengukuran",
        detail:
          "Ulangi langkah 2 sebanyak 3 kali pada permukaan papan yang sama. Hitung rata-rata sudut kritis dan koefisien gesek μ_s = tan θ untuk setiap percobaan.",
        tip: "Kembalikan balok ke posisi awal dengan arah yang sama setiap kali mengulang.",
      },
      {
        title: "Menambah beban balok",
        detail:
          "Tambahkan beban 50 g di atas balok (tempelkan dengan selotip), lalu ulangi pengukuran sudut kritis. Bandingkan hasilnya dengan pengukuran tanpa beban tambahan.",
        tip: "Pastikan beban tidak mengubah posisi pusat massa secara berlebihan.",
      },
      {
        title: "Mengganti permukaan",
        detail:
          "Lapisi papan dengan kain, kertas, atau plastik, lalu ulangi pengukuran sudut kritis untuk masing-masing permukaan. Catat semua data dalam tabel.",
        tip: "Gunakan balok dan sisi papan yang sama agar perbandingan hanya berbeda pada permukaannya.",
      },
      {
        title: "Menganalisis data",
        detail:
          "Bandingkan nilai μ_s untuk setiap permukaan. Diskusikan mengapa permukaan kasar memiliki koefisien gesek lebih besar dan mengapa penambahan beban tidak mengubah sudut kritis secara berarti.",
        tip: "Sudut kritis 30° memberi μ_s ≈ 0,58; 37° memberi μ_s ≈ 0,75; 45° memberi μ_s = 1.",
      },
    ],
    observation: {
      intro:
        "Berikut contoh data hasil pengukuran sudut kritis pada papan kayu dengan balok kayu. Nilai sudutmu dapat berbeda tergantung kondisi permukaan.",
      columns: [
        "Permukaan",
        "Beban tambahan",
        "Sudut kritis θ (°)",
        "μ_s = tan θ",
      ],
      rows: [
        ["Kayu (percobaan 1)", "–", "31", "0,60"],
        ["Kayu (percobaan 2)", "–", "30", "0,58"],
        ["Kayu (percobaan 3)", "–", "32", "0,62"],
        ["Kayu", "50 g", "31", "0,60"],
        ["Kain", "–", "38", "0,78"],
        ["Plastik", "–", "24", "0,45"],
      ],
      note: "Rata-rata koefisien gesek statis kayu–kayu adalah (0,60 + 0,58 + 0,62) / 3 ≈ 0,60.",
    },
    expectedResults: [
      "Balok mulai meluncur pada sudut tertentu yang disebut sudut kritis, misalnya sekitar 30°–32° untuk kayu pada kayu.",
      "Nilai koefisien gesek statis kayu–kayu sekitar 0,60, permukaan kain lebih besar (sekitar 0,78), dan plastik lebih kecil (sekitar 0,45).",
      "Penambahan beban 50 g pada balok tidak mengubah sudut kritis secara berarti; sudutnya tetap sekitar 31°.",
      "Setelah mulai bergerak, balok dapat meluncur dengan percepatan kecil karena gaya gesek kinetis lebih kecil daripada gaya gesek statis maksimum.",
    ],
    analysis: [
      "Pada saat balok tepat akan meluncur, komponen gaya berat sejajar bidang mg sin θ sama dengan gaya gesek statis maksimum μ_s mg cos θ. Massa m dan percepatan gravitasi g muncul di kedua ruas sehingga dapat dihilangkan, menghasilkan μ_s = tan θ.",
      "Untuk sudut kritis rata-rata 31°, diperoleh μ_s = tan 31° ≈ 0,60. Artinya gaya gesek statis maksimum antara balok dan papan besarnya sekitar 60% dari gaya normal yang menekan kedua permukaan.",
      "Hasil pada permukaan kain (θ = 38°) memberi μ_s ≈ 0,78, lebih besar daripada kayu. Permukaan kain memiliki tekstur kasar sehingga lebih banyak bagian yang saling mengunci saat bersentuhan. Sebaliknya, plastik yang lebih licin memiliki μ_s lebih kecil, sekitar 0,45.",
      "Penambahan beban memperbesar gaya berat, tetapi juga memperbesar gaya normal dan gaya gesek statis maksimum dalam proporsi yang sama. Karena itu, rasio keduanya tetap dan sudut kritis tidak berubah secara berarti. Hasil ini sesuai dengan teori yang menyatakan μ_s tidak bergantung pada massa benda.",
      "Penyimpangan kecil dapat disebabkan oleh permukaan papan yang tidak benar-benar rata, getaran saat balok mulai bergerak, kesalahan pembacaan sudut, serta pengaruh kelembaman dan bentuk balok.",
    ],
    conclusion: [
      "Koefisien gesek statis dapat ditentukan dari sudut kritis bidang miring dengan rumus μ_s = tan θ.",
      "Permukaan yang lebih kasar memiliki koefisien gesek statis yang lebih besar; kayu–kayu sekitar 0,60, kain sekitar 0,78, dan plastik sekitar 0,45.",
      "Massa balok tidak memengaruhi sudut kritis secara berarti karena massa saling menghilangkan pada persamaan gaya sejajar bidang dan gaya normal.",
    ],
    questions: [
      {
        id: "gesek-q1",
        question:
          "Balok tepat akan meluncur pada bidang miring dengan sudut θ. Persamaan yang benar saat itu adalah …",
        options: [
          "mg sin θ = μ_s mg cos θ",
          "mg cos θ = μ_s mg sin θ",
          "mg = μ_s mg sin θ",
          "μ_s = sin θ",
        ],
        answer: "mg sin θ = μ_s mg cos θ",
        explanation:
          "Saat balok tepat akan meluncur, komponen gaya berat sejajar bidang mg sin θ sama dengan gaya gesek statis maksimum μ_s N = μ_s mg cos θ.",
      },
      {
        id: "gesek-q2",
        question:
          "Sebuah balok mulai meluncur pada bidang miring dengan sudut kritis 37° (tan 37° = 0,75). Koefisien gesek statisnya adalah …",
        options: ["0,25", "0,60", "0,75", "1,33"],
        answer: "0,75",
        explanation: "μ_s = tan θ = tan 37° = 0,75.",
      },
      {
        id: "gesek-q3",
        question:
          "Jika massa balok digandakan menjadi dua kali semula, sudut kritis bidang miring akan …",
        options: [
          "Menjadi dua kali semula",
          "Menjadi setengah kali semula",
          "Tetap sama",
          "Menjadi nol",
        ],
        answer: "Tetap sama",
        explanation:
          "Karena μ_s = tan θ tidak mengandung massa, penggandaan massa memperbesar gaya berat dan gaya normal dalam proporsi yang sama sehingga sudut kritis tetap.",
      },
    ],
  },
];
