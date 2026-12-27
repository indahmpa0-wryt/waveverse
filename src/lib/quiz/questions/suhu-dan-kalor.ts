import type { QuizQuestion } from "../types";

export const suhuDanKalorQuestions: QuizQuestion[] = [
  // ==================== MUDAH ====================
  {
    id: "sk-m-01",
    type: "pg",
    difficulty: "mudah",
    question: "Alat yang digunakan untuk mengukur suhu disebut ...",
    options: [
      "barometer",
      "termometer",
      "anemometer",
      "higrometer",
      "dinamometer",
    ],
    answer: "termometer",
    explanation:
      "Termometer mengukur suhu, misalnya dengan memanfaatkan pemuaian zat cair.",
  },
  {
    id: "sk-m-02",
    type: "pg",
    difficulty: "mudah",
    question: "Satuan suhu dalam Sistem Internasional (SI) adalah ...",
    options: ["Celsius", "Fahrenheit", "Reamur", "Kelvin", "kalori"],
    answer: "Kelvin",
    explanation:
      "Satuan suhu dalam SI adalah kelvin (K). Skala Celsius juga umum digunakan, tetapi bukan satuan SI.",
  },
  {
    id: "sk-m-03",
    type: "pg",
    difficulty: "mudah",
    question: "Suhu 25 °C sama dengan ... °F",
    options: ["45 °F", "57 °F", "77 °F", "85 °F", "298 °F"],
    answer: "77 °F",
    explanation:
      "°F = (9/5 × °C) + 32 = (9/5 × 25) + 32 = 45 + 32 = 77 °F.",
  },
  {
    id: "sk-m-04",
    type: "pg",
    difficulty: "mudah",
    question: "Suhu 27 °C sama dengan ... K",
    options: ["27 K", "246 K", "300 K", "546 K", "999 K"],
    answer: "300 K",
    explanation: "K = °C + 273 = 27 + 273 = 300 K.",
  },
  {
    id: "sk-m-05",
    type: "pg",
    difficulty: "mudah",
    question: "Kalor berpindah dari benda ...",
    options: [
      "bersuhu rendah ke benda bersuhu tinggi",
      "bersuhu tinggi ke benda bersuhu rendah",
      "bermassa besar ke benda bermassa kecil",
      "bervolume besar ke benda bervolume kecil",
      "yang gelap ke benda yang terang",
    ],
    answer: "bersuhu tinggi ke benda bersuhu rendah",
    explanation:
      "Kalor berpindah secara alami dari benda bersuhu tinggi ke benda bersuhu rendah sampai suhunya sama.",
  },
  {
    id: "sk-m-06",
    type: "pg",
    difficulty: "mudah",
    question:
      "Perpindahan kalor melalui zat tanpa disertai perpindahan partikel-partikel zat tersebut disebut ...",
    options: ["konveksi", "radiasi", "konduksi", "evaporasi", "sublimasi"],
    answer: "konduksi",
    explanation:
      "Konduksi adalah perpindahan kalor melalui zat tanpa perpindahan partikel zat, misalnya panas merambat di sepanjang sendok logam.",
  },
  {
    id: "sk-m-07",
    type: "pg",
    difficulty: "mudah",
    question:
      "Perpindahan kalor yang disertai perpindahan partikel zat, seperti gerakan naik-turun air ketika dipanaskan, disebut ...",
    options: ["konduksi", "konveksi", "radiasi", "isolasi", "kondensasi"],
    answer: "konveksi",
    explanation:
      "Konveksi terjadi pada zat cair dan gas karena bagian yang dipanaskan menjadi lebih ringan, naik, dan digantikan bagian yang lebih dingin.",
  },
  {
    id: "sk-m-08",
    type: "pg",
    difficulty: "mudah",
    question:
      "Panas matahari sampai ke Bumi melalui perpindahan kalor secara ...",
    options: ["konduksi", "konveksi", "radiasi", "evaporasi", "sublimasi"],
    answer: "radiasi",
    explanation:
      "Radiasi adalah perpindahan kalor dalam bentuk gelombang elektromagnetik dan tidak memerlukan medium.",
  },
  {
    id: "sk-m-09",
    type: "bs",
    difficulty: "mudah",
    question: "Suhu adalah ukuran derajat panas atau dinginnya suatu benda.",
    answer: "Benar",
    explanation:
      "Suhu menyatakan derajat panas atau dinginnya suatu benda dan diukur dengan termometer.",
  },
  {
    id: "sk-m-10",
    type: "bs",
    difficulty: "mudah",
    question: "Termometer klinis biasanya menggunakan skala Fahrenheit.",
    answer: "Salah",
    explanation:
      "Termometer klinis umumnya menggunakan skala Celsius dengan rentang sekitar 35 °C sampai 42 °C.",
  },
  {
    id: "sk-m-11",
    type: "bs",
    difficulty: "mudah",
    question:
      "Bagian dalam termometer dibuat sempit agar perubahan volume zat cair cepat terlihat.",
    answer: "Benar",
    explanation:
      "Pada pipa kapiler yang sempit, perubahan volume zat cair yang kecil menghasilkan perubahan tinggi kolom yang mudah diamati.",
  },
  {
    id: "sk-m-12",
    type: "bs",
    difficulty: "mudah",
    question: "Kalor diukur dalam satuan joule atau kalori.",
    answer: "Benar",
    explanation:
      "Satuan kalor adalah joule (J) dalam SI. Satu kalori setara dengan 4,2 joule.",
  },

  // ==================== SEDANG ====================
  {
    id: "sk-s-01",
    type: "pg",
    difficulty: "sedang",
    question: "Suhu 40 °C sama dengan ... °R",
    options: ["20 °R", "32 °R", "50 °R", "72 °R", "104 °R"],
    answer: "32 °R",
    explanation: "°R = (4/5) × °C = (4/5) × 40 = 32 °R.",
  },
  {
    id: "sk-s-02",
    type: "pg",
    difficulty: "sedang",
    question: "Suhu suatu benda 68 °F sama dengan ... °C",
    options: ["20 °C", "32 °C", "36 °C", "68 °C", "104 °C"],
    answer: "20 °C",
    explanation:
      "°C = (5/9) × (°F − 32) = (5/9) × (68 − 32) = (5/9) × 36 = 20 °C.",
  },
  {
    id: "sk-s-03",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah besi bermassa 2 kg dipanaskan dari 20 °C menjadi 70 °C. Jika kalor jenis besi 450 J/kg°C, kalor yang diperlukan adalah ...",
    options: ["9.000 J", "18.000 J", "45.000 J", "63.000 J", "90.000 J"],
    answer: "45.000 J",
    explanation:
      "Q = m × c × ΔT = 2 × 450 × (70 − 20) = 2 × 450 × 50 = 45.000 J.",
  },
  {
    id: "sk-s-04",
    type: "pg",
    difficulty: "sedang",
    question:
      "Zat cair bermassa 500 g dipanaskan sehingga suhunya naik 10 °C. Jika kalor jenis zat 4.200 J/kg°C, kalor yang diserap adalah ...",
    options: ["2.100 J", "4.200 J", "21.000 J", "42.000 J", "210.000 J"],
    answer: "21.000 J",
    explanation: "500 g = 0,5 kg. Q = m c ΔT = 0,5 × 4.200 × 10 = 21.000 J.",
  },
  {
    id: "sk-s-05",
    type: "pg",
    difficulty: "sedang",
    question:
      "Kalor yang diperlukan untuk meleburkan 1 kg es pada titik leburnya (kalor lebur es 336.000 J/kg) adalah ...",
    options: ["336 J", "3.360 J", "33.600 J", "336.000 J", "672.000 J"],
    answer: "336.000 J",
    explanation:
      "Pada titik lebur, suhu tidak berubah. Q = m × L = 1 × 336.000 = 336.000 J.",
  },
  {
    id: "sk-s-06",
    type: "pg",
    difficulty: "sedang",
    question:
      "Titik tetap atas termometer Kelvin adalah suhu air mendidih pada tekanan 1 atm, yaitu ...",
    options: ["100 K", "273 K", "373 K", "212 K", "473 K"],
    answer: "373 K",
    explanation: "Air mendidih pada 100 °C. Dalam kelvin: 100 + 273 = 373 K.",
  },
  {
    id: "sk-s-07",
    type: "pg",
    difficulty: "sedang",
    question:
      "Air bermassa 200 g bersuhu 30 °C dicampur dengan 400 g air bersuhu 90 °C. Suhu akhir campuran adalah ...",
    options: ["50 °C", "55 °C", "60 °C", "70 °C", "80 °C"],
    answer: "70 °C",
    explanation:
      "Karena jenis zat sama: T = (m₁T₁ + m₂T₂)/(m₁ + m₂) = (200×30 + 400×90)/600 = 42.000/600 = 70 °C.",
  },
  {
    id: "sk-s-08",
    type: "pg",
    difficulty: "sedang",
    question: "Asas Black menyatakan bahwa ...",
    options: [
      "kalor yang dilepas benda bersuhu tinggi sama dengan kalor yang diterima benda bersuhu rendah pada sistem terisolasi",
      "suhu benda selalu tetap selama dipanaskan",
      "kalor tidak dapat berpindah dari benda bersuhu tinggi ke rendah",
      "semua benda memuai dengan jumlah yang sama saat dipanaskan",
      "kalor jenis setiap zat selalu sama",
    ],
    answer:
      "kalor yang dilepas benda bersuhu tinggi sama dengan kalor yang diterima benda bersuhu rendah pada sistem terisolasi",
    explanation:
      "Asas Black: Q_lepas = Q_terima. Kalor yang dilepaskan benda panas sama dengan kalor yang diterima benda dingin.",
  },
  {
    id: "sk-s-09",
    type: "bs",
    difficulty: "sedang",
    question:
      "Pada proses melebur, suhu zat tidak berubah meskipun zat terus menerima kalor.",
    answer: "Benar",
    explanation:
      "Selama melebur, kalor digunakan untuk mengubah wujud dari padat menjadi cair, bukan untuk menaikkan suhu.",
  },
  {
    id: "sk-s-10",
    type: "bs",
    difficulty: "sedang",
    question: "Kalor jenis air lebih kecil daripada kalor jenis logam.",
    answer: "Salah",
    explanation:
      "Kalor jenis air 4.200 J/kg°C, jauh lebih besar daripada kalor jenis logam yang umumnya di bawah 1.000 J/kg°C.",
  },
  {
    id: "sk-s-11",
    type: "bs",
    difficulty: "sedang",
    question:
      "Pada suhu yang sama, sendok logam terasa lebih dingin daripada sendok kayu karena logam menghantarkan kalor lebih baik.",
    answer: "Benar",
    explanation:
      "Logam memiliki konduktivitas termal tinggi sehingga menyerap kalor dari tangan lebih cepat dan terasa lebih dingin.",
  },
  {
    id: "sk-s-12",
    type: "bs",
    difficulty: "sedang",
    question: "Perpindahan kalor secara radiasi memerlukan medium perantara.",
    answer: "Salah",
    explanation:
      "Radiasi tidak memerlukan medium. Itulah sebabnya panas matahari dapat sampai ke Bumi melalui ruang hampa.",
  },

  // ==================== SULIT ====================
  {
    id: "sk-t-01",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah termometer X menunjukkan angka 50 °X saat air membeku dan 200 °X saat air mendidih. Jika suhu suatu benda 80 °C, termometer X akan menunjukkan ...",
    options: ["90 °X", "120 °X", "150 °X", "170 °X", "180 °X"],
    answer: "170 °X",
    explanation:
      "(X − 50)/(200 − 50) = 80/100 → (X − 50)/150 = 0,8 → X − 50 = 120 → X = 170 °X.",
  },
  {
    id: "sk-t-02",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah batang logam panjangnya 2 m pada suhu 20 °C dipanaskan hingga 120 °C. Jika koefisien muai panjang logam 1,2 × 10⁻⁵/°C, pertambahan panjangnya adalah ...",
    options: ["0,24 mm", "1,2 mm", "2,4 mm", "4,8 mm", "24 mm"],
    answer: "2,4 mm",
    explanation:
      "ΔL = L₀ α ΔT = 2 × 1,2 × 10⁻⁵ × (120 − 20) = 2,4 × 10⁻³ m = 2,4 mm.",
  },
  {
    id: "sk-t-03",
    type: "pg",
    difficulty: "sulit",
    question:
      "Es bermassa 1 kg bersuhu −10 °C dipanaskan hingga seluruhnya menjadi air bersuhu 0 °C. Jika c_es = 2.100 J/kg°C dan L_es = 336.000 J/kg, kalor total yang diperlukan adalah ...",
    options: ["336.000 J", "357.000 J", "378.000 J", "420.000 J", "462.000 J"],
    answer: "357.000 J",
    explanation:
      "Q₁ = m c_es ΔT = 1 × 2.100 × 10 = 21.000 J; Q₂ = m L = 1 × 336.000 = 336.000 J. Total Q = 21.000 + 336.000 = 357.000 J.",
  },
  {
    id: "sk-t-04",
    type: "pg",
    difficulty: "sulit",
    question:
      "Logam bermassa 0,5 kg bersuhu 100 °C dimasukkan ke dalam 1 kg air bersuhu 20 °C. Jika c_air = 4.200 J/kg°C dan c_logam = 400 J/kg°C, suhu campuran akhirnya adalah ...",
    options: ["20,0 °C", "23,6 °C", "25,0 °C", "30,0 °C", "60,0 °C"],
    answer: "23,6 °C",
    explanation:
      "Q_lepas = Q_terima → 0,5 × 400 × (100 − T) = 1 × 4.200 × (T − 20) → 20.000 − 200T = 4.200T − 84.000 → 104.000 = 4.400T → T ≈ 23,6 °C.",
  },
  {
    id: "sk-t-05",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah pemanas listrik 500 W digunakan untuk memanaskan 1 kg air (c = 4.200 J/kg°C). Jika hanya 80% energi listrik diserap air, waktu yang diperlukan untuk menaikkan suhu air 10 °C adalah ...",
    options: ["67,2 s", "84 s", "105 s", "131,25 s", "672 s"],
    answer: "105 s",
    explanation:
      "Q_air = m c ΔT = 1 × 4.200 × 10 = 42.000 J. Energi listrik yang dibutuhkan = 42.000 / 0,8 = 52.500 J. Waktu t = E/P = 52.500 / 500 = 105 s.",
  },
  {
    id: "sk-t-06",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah jendela kaca dengan luas 2 m² dan tebal 4 mm memiliki konduktivitas termal 0,8 W/m°C. Jika suhu permukaan luar 32 °C dan permukaan dalam 20 °C, laju perpindahan kalor secara konduksi adalah ...",
    options: ["48 W", "480 W", "4.800 W", "9.600 W", "19,2 W"],
    answer: "4.800 W",
    explanation:
      "H = k A ΔT / L = 0,8 × 2 × (32 − 20) / 0,004 = 19,2 / 0,004 = 4.800 W.",
  },
  {
    id: "sk-t-07",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah benda hitam dengan luas permukaan 0,5 m² bersuhu 727 °C memancarkan energi secara radiasi. Jika konstanta Stefan-Boltzmann σ = 5,67 × 10⁻⁸ W/m²K⁴, laju energi yang dipancarkan adalah ...",
    options: ["2.835 W", "5.670 W", "14.175 W", "28.350 W", "56.700 W"],
    answer: "28.350 W",
    explanation:
      "T = 727 + 273 = 1.000 K. P = σ A T⁴ = 5,67 × 10⁻⁸ × 0,5 × (1.000)⁴ = 28.350 W.",
  },
  {
    id: "sk-t-08",
    type: "pg",
    difficulty: "sulit",
    question:
      "Es 200 g bersuhu 0 °C dimasukkan ke dalam 300 g air bersuhu 60 °C. Jika kalor lebur es 336 J/g dan c_air = 4,2 J/g°C, serta hanya terjadi pertukaran kalor antara es dan air, suhu akhir campuran adalah ...",
    options: [
      "0 °C dengan sebagian es belum melebur",
      "4 °C",
      "10 °C",
      "20 °C",
      "30 °C",
    ],
    answer: "4 °C",
    explanation:
      "Kalor yang dilepas air: 300 × 4,2 × 60 = 75.600 J. Kalor untuk melebur seluruh es: 200 × 336 = 67.200 J. Sisa kalor 8.400 J menaikkan suhu 500 g air: ΔT = 8.400 / (500 × 4,2) = 4 °C. Jadi suhu akhirnya 4 °C.",
  },
  {
    id: "sk-t-09",
    type: "bs",
    difficulty: "sulit",
    question:
      "Kalor jenis suatu zat adalah banyaknya kalor yang diperlukan untuk menaikkan suhu 1 kg zat sebesar 1 °C.",
    answer: "Benar",
    explanation:
      "Kalor jenis (c) menyatakan kalor per kilogram per derajat Celsius, dengan satuan J/kg°C.",
  },
  {
    id: "sk-t-10",
    type: "bs",
    difficulty: "sulit",
    question:
      "Pada suhu yang sama, sendok logam terasa lebih dingin daripada sendok plastik karena suhu logam lebih rendah.",
    answer: "Salah",
    explanation:
      "Suhu keduanya sama. Logam terasa lebih dingin karena menghantarkan kalor dari tangan lebih cepat (konduktivitas termal lebih tinggi).",
  },
  {
    id: "sk-t-11",
    type: "bs",
    difficulty: "sulit",
    question: "Pada tekanan 1 atm, suhu es yang sedang melebur adalah 0 °C.",
    answer: "Benar",
    explanation:
      "Pada tekanan 1 atm, es melebur pada 0 °C dan air mendidih pada 100 °C.",
  },
  {
    id: "sk-t-12",
    type: "bs",
    difficulty: "sulit",
    question:
      "Laju perpindahan kalor secara konduksi sebanding dengan luas penampang dan selisih suhu, serta berbanding terbalik dengan ketebalan bahan.",
    answer: "Benar",
    explanation: "Sesuai rumus H = k A ΔT / L.",
  },
];
