import type { DictionaryTermInput } from "../types";

export const optikaTerms: DictionaryTermInput[] = [
  {
    term: "Cacat mata",
    slug: "cacat-mata",
    definition:
      "Gangguan penglihatan yang menyebabkan bayangan tidak jatuh tepat di retina.",
    explanation:
      "Rabun jauh (miopi) membuat bayangan jatuh di depan retina dan dikoreksi dengan lensa cekung. Rabun dekat (hipermetropi) membuat bayangan jatuh di belakang retina dan dikoreksi dengan lensa cembung. Rabun tua (presbiopi) dan astigmatisme juga termasuk cacat mata.",
    examples: [
      "Orang rabun jauh memakai kacamata berlensa cekung agar dapat melihat tulisan di papan tulis dengan jelas.",
      "Kacamata baca berlensa cembung membantu orang lanjut usia membaca buku.",
    ],
    keywords: ["miopi", "hipermetropi", "kacamata", "retina"],
    art: "eye-lens",
  },
  {
    term: "Cermin cekung",
    slug: "cermin-cekung",
    definition:
      "Cermin yang permukaan pemantulnya melengkung ke dalam, seperti bagian dalam mangkuk.",
    explanation:
      "Tergantung posisi benda, cermin cekung dapat membentuk bayangan nyata atau maya, diperbesar atau diperkecil. Cermin cekung bersifat konvergen karena mengumpulkan cahaya.",
    examples: [
      "Lampu senter memakai cermin cekung untuk memancarkan cahaya yang lebih terarah.",
      "Cermin rias berukuran besar di salon memakai cermin cekung untuk memperbesar bayangan wajah.",
    ],
    keywords: ["konvergen", "bayangan", "lampu sorot", "mangkuk"],
    art: "concave-mirror",
  },
  {
    term: "Cermin cembung",
    slug: "cermin-cembung",
    definition:
      "Cermin yang permukaan pemantulnya melengkung ke luar, seperti bagian belakang sendok.",
    explanation:
      "Cermin cembung bersifat divergen atau menyebarkan cahaya. Bayangan yang dibentuk selalu maya, tegak, dan diperkecil, sehingga cermin ini memiliki medan pandang yang luas.",
    examples: [
      "Kaca spion kendaraan menggunakan cermin cembung agar pengemudi dapat melihat area lebih luas di belakang.",
      "Cermin cembung di tikungan jalan membantu pengendara melihat kendaraan dari arah berlawanan.",
    ],
    keywords: ["divergen", "spion", "bayangan diperkecil", "medan pandang"],
    art: "convex-mirror",
  },
  {
    term: "Cermin datar",
    slug: "cermin-datar",
    definition: "Cermin yang permukaan pemantulnya rata dan datar.",
    explanation:
      "Cermin datar membentuk bayangan maya, tegak, dan sama besar dengan benda. Jarak bayangan ke cermin sama dengan jarak benda ke cermin, dan sisi kiri-kanan bayangan tampak tertukar.",
    examples: [
      "Kaca rias di kamar mandi adalah cermin datar.",
      "Cermin datar dipakai pada periskop sederhana untuk melihat ke arah lain.",
    ],
    keywords: ["bayangan maya", "tegak", "sama besar", "kaca rias"],
    art: "flat-mirror",
  },
  {
    term: "Dispersi cahaya",
    slug: "dispersi-cahaya",
    definition:
      "Peristiwa penguraian cahaya putih menjadi warna-warna penyusunnya.",
    explanation:
      "Cahaya putih tersusun atas berbagai warna dengan panjang gelombang berbeda. Ketika melewati prisma atau tetesan air, setiap warna dibelokkan dengan sudut berbeda sehingga terbentuk spektrum.",
    examples: [
      "Pelangi terbentuk ketika cahaya Matahari diuraikan oleh tetesan air hujan.",
      "Cahaya Matahari yang melewati kaca prisma menghasilkan pita warna merah hingga ungu.",
    ],
    keywords: ["spektrum", "prisma", "pelangi", "penguraian"],
    art: "prism",
  },
  {
    term: "Fokus",
    slug: "fokus",
    definition:
      "Titik tempat sinar-sinar sejajar yang masuk ke lensa cembung atau cermin cekung dikumpulkan setelah dibiaskan atau dipantulkan.",
    explanation:
      "Jarak dari lensa atau cermin ke titik fokus disebut jarak fokus. Lensa cembung dan cermin cekung memiliki titik fokus nyata, sedangkan lensa cekung dan cermin cembung memiliki titik fokus maya.",
    examples: [
      "Lensa kamera memfokuskan cahaya dari objek tepat ke sensor agar foto terlihat tajam.",
      "Kaca pembesar dapat memusatkan sinar Matahari pada satu titik fokus hingga kertas menguning dan terbakar.",
    ],
    keywords: ["titik fokus", "jarak fokus", "lensa", "cermin"],
    art: "focus",
  },
  {
    term: "Indeks bias",
    slug: "indeks-bias",
    definition:
      "Perbandingan cepat rambat cahaya di ruang hampa dengan cepat rambat cahaya di dalam suatu medium.",
    explanation:
      "Indeks bias menunjukkan seberapa kuat suatu medium membelokkan cahaya. Makin besar indeks bias, makin lambat cahaya merambat di dalamnya dan makin besar pembiasan yang terjadi.",
    examples: [
      "Sedotan yang dimasukkan ke gelas berisi air tampak bengkok karena perbedaan indeks bias udara dan air.",
      "Berlian memiliki indeks bias besar sehingga cahaya yang masuk dipantulkan berkali-kali dan tampak berkilau.",
    ],
    keywords: ["pembiasan", "medium", "kecepatan cahaya", "optik"],
    art: "refraction",
  },
  {
    term: "Lensa cekung",
    slug: "lensa-cekung",
    definition:
      "Lensa yang bagian tengahnya lebih tipis daripada bagian tepinya.",
    explanation:
      "Lensa cekung bersifat divergen (menyebarkan cahaya) dan membentuk bayangan maya, tegak, serta diperkecil. Lensa ini dipakai untuk mengoreksi rabun jauh.",
    examples: [
      "Kacamata untuk rabun jauh menggunakan lensa cekung.",
      "Lensa cekung dipakai pada pintu pengintai (peephole) agar dapat melihat area luas di luar pintu.",
    ],
    keywords: ["divergen", "tipis di tengah", "rabun jauh", "negatif"],
    art: "concave-lens",
  },
  {
    term: "Lensa cembung",
    slug: "lensa-cembung",
    definition:
      "Lensa yang bagian tengahnya lebih tebal daripada bagian tepinya.",
    explanation:
      "Lensa cembung bersifat konvergen (mengumpulkan cahaya). Tergantung jarak benda, lensa cembung dapat membentuk bayangan nyata atau maya, diperbesar atau diperkecil.",
    examples: [
      "Lensa pembesar (lup), kacamata baca, dan lensa kamera merupakan lensa cembung.",
      "Sinar Matahari yang dikumpulkan lensa cembung dapat memusatkan panas pada satu titik.",
    ],
    keywords: ["konvergen", "tebal di tengah", "lup", "kamera"],
    art: "convex-lens",
  },
  {
    term: "Lup",
    slug: "lup",
    definition:
      "Lensa cembung yang digunakan untuk melihat benda kecil agar tampak lebih besar.",
    explanation:
      "Lup bekerja dengan menempatkan benda di dalam titik fokus lensa. Dengan begitu terbentuk bayangan maya, tegak, dan diperbesar yang dapat dilihat mata.",
    examples: [
      "Tukang arloji menggunakan lup untuk melihat komponen jam yang sangat kecil.",
      "Kaca pembesar digunakan untuk membaca tulisan berukuran kecil atau mengamati serangga.",
    ],
    keywords: ["lensa cembung", "pembesar", "titik fokus", "maya"],
    art: "magnifier",
  },
  {
    term: "Mata",
    slug: "mata",
    definition:
      "Alat optik alami yang mengubah cahaya menjadi sinyal saraf sehingga kita dapat melihat.",
    explanation:
      "Cahaya masuk melalui kornea dan lensa mata, lalu difokuskan ke retina untuk membentuk bayangan nyata, terbalik, dan diperkecil. Otot siliaris mengatur ketebalan lensa agar benda dekat maupun jauh terlihat jelas; kemampuan ini disebut akomodasi.",
    examples: [
      "Saat membaca buku dari jarak dekat, lensa mata menebal agar bayangan jatuh tepat di retina.",
      "Pupil mata melebar di ruangan gelap agar lebih banyak cahaya masuk.",
    ],
    keywords: ["retina", "lensa mata", "akomodasi", "penglihatan"],
    art: "eye",
  },
  {
    term: "Pembiasan cahaya",
    slug: "pembiasan-cahaya",
    definition:
      "Pembelokan arah rambat cahaya ketika berpindah dari satu medium ke medium lain.",
    explanation:
      "Pembiasan terjadi karena cepat rambat cahaya berubah saat memasuki medium dengan indeks bias berbeda. Hukum Snellius menghubungkan sudut datang dan sudut bias: n₁ sin θ₁ = n₂ sin θ₂.",
    examples: [
      "Dasar kolam tampak lebih dangkal daripada kedalaman sebenarnya karena pembiasan cahaya dari air ke udara.",
      "Pensil yang dicelupkan ke gelas berisi air tampak bengkok di permukaan air.",
    ],
    keywords: ["pembelokan", "medium", "hukum Snellius", "air"],
    formula: "n₁ sin θ₁ = n₂ sin θ₂",
    formulaNote:
      "n = indeks bias medium, θ₁ = sudut datang, θ₂ = sudut bias",
    art: "refraction",
  },
  {
    term: "Pemantulan cahaya",
    slug: "pemantulan-cahaya",
    definition:
      "Peristiwa kembalinya cahaya ketika mengenai suatu permukaan.",
    explanation:
      "Pada pemantulan teratur, cahaya mengenai permukaan rata sehingga arah pantulnya teratur, misalnya pada cermin. Pada pemantulan baur, cahaya dipantulkan ke berbagai arah oleh permukaan kasar sehingga benda terlihat dari berbagai sudut.",
    examples: [
      "Kita dapat melihat wajah di cermin karena cahaya dipantulkan secara teratur.",
      "Buku di meja terlihat dari berbagai sudut karena cahayanya dipantulkan secara baur oleh kertas.",
    ],
    keywords: ["cermin", "pemantulan baur", "sudut datang", "sudut pantul"],
    art: "light-reflection",
  },
  {
    term: "Spektrum cahaya",
    slug: "spektrum-cahaya",
    definition: "Susunan warna cahaya berdasarkan panjang gelombangnya.",
    explanation:
      "Spektrum cahaya tampak terentang dari merah yang memiliki panjang gelombang paling panjang hingga ungu yang paling pendek. Di luar spektrum tampak terdapat sinar ultraviolet dan inframerah.",
    examples: [
      "Pelangi menampilkan spektrum cahaya tampak dari merah hingga ungu.",
      "Lampu hias LED warna memanfaatkan campuran warna cahaya untuk menghasilkan berbagai warna.",
    ],
    keywords: ["warna", "panjang gelombang", "merah", "ungu"],
    art: "spectrum",
  },
  {
    term: "Xenon",
    slug: "xenon",
    definition:
      "Gas mulia yang dipakai dalam lampu kilat dan lampu sorot karena memancarkan cahaya sangat terang saat dialiri listrik.",
    explanation:
      "Lampu xenon mengalirkan arus listrik melalui gas xenon bertekanan tinggi sehingga gas itu memancarkan cahaya yang sangat terang dan mendekati warna cahaya Matahari. Lampu xenon dipakai pada proyektor, lampu kilat kamera, dan lampu depan mobil.",
    examples: [
      "Lampu kilat kamera dan proyektor memakai tabung xenon untuk menghasilkan cahaya terang.",
      "Lampu depan xenon pada mobil memberikan pencahayaan lebih terang daripada lampu halogen.",
    ],
    keywords: ["gas mulia", "lampu kilat", "lampu HID", "cahaya terang"],
    art: "xenon",
  },
];
