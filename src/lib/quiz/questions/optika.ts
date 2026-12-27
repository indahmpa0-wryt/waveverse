import type { QuizQuestion } from "../types";

export const optikaQuestions: QuizQuestion[] = [
  // ==================== MUDAH ====================
  {
    id: "op-m-01",
    type: "pg",
    difficulty: "mudah",
    question:
      "Peristiwa pembelokan arah cahaya saat melewati dua medium yang berbeda kerapatannya disebut ...",
    options: [
      "pemantulan",
      "pembiasan",
      "penguraian",
      "difraksi",
      "interferensi",
    ],
    answer: "pembiasan",
    explanation:
      "Pembiasan (refraksi) adalah pembelokan arah cahaya saat berpindah dari satu medium ke medium lain karena perbedaan kerapatan optik.",
  },
  {
    id: "op-m-02",
    type: "pg",
    difficulty: "mudah",
    question: "Hukum pemantulan cahaya menyatakan bahwa sudut datang ...",
    options: [
      "lebih besar daripada sudut pantul",
      "sama dengan sudut pantul",
      "lebih kecil daripada sudut pantul",
      "selalu 90°",
      "selalu 0°",
    ],
    answer: "sama dengan sudut pantul",
    explanation:
      "Pada pemantulan, sudut datang sama dengan sudut pantul, dan keduanya diukur terhadap garis normal.",
  },
  {
    id: "op-m-03",
    type: "pg",
    difficulty: "mudah",
    question: "Benda berwarna merah tampak merah karena ...",
    options: [
      "menyerap cahaya merah dan memantulkan warna lain",
      "memantulkan cahaya merah dan menyerap sebagian besar warna lain",
      "memancarkan cahaya merah sendiri",
      "mengubah semua cahaya menjadi merah",
      "memantulkan semua warna cahaya",
    ],
    answer:
      "memantulkan cahaya merah dan menyerap sebagian besar warna lain",
    explanation:
      "Benda tampak berwarna merah karena memantulkan cahaya merah ke mata dan menyerap warna lain.",
  },
  {
    id: "op-m-04",
    type: "pg",
    difficulty: "mudah",
    question: "Sifat bayangan yang dibentuk oleh cermin datar adalah ...",
    options: [
      "nyata, terbalik, diperkecil",
      "maya, tegak, sama besar",
      "nyata, tegak, diperbesar",
      "maya, terbalik, diperkecil",
      "nyata, terbalik, sama besar",
    ],
    answer: "maya, tegak, sama besar",
    explanation:
      "Cermin datar menghasilkan bayangan maya (di belakang cermin), tegak, dan sama besar dengan bendanya.",
  },
  {
    id: "op-m-05",
    type: "pg",
    difficulty: "mudah",
    question: "Lensa cembung memiliki sifat ...",
    options: [
      "menyebarkan cahaya (divergen)",
      "mengumpulkan cahaya (konvergen)",
      "selalu membentuk bayangan maya",
      "tidak dapat membiaskan cahaya",
      "selalu memperkecil bayangan",
    ],
    answer: "mengumpulkan cahaya (konvergen)",
    explanation:
      "Lensa cembung bersifat konvergen karena mengumpulkan berkas cahaya sejajar ke satu titik fokus.",
  },
  {
    id: "op-m-06",
    type: "pg",
    difficulty: "mudah",
    question:
      "Alat optik yang digunakan untuk melihat benda yang sangat kecil adalah ...",
    options: ["teleskop", "mikroskop", "periskop", "kamera", "lup"],
    answer: "mikroskop",
    explanation:
      "Mikroskop menggunakan dua lensa cembung untuk memperbesar bayangan benda-benda kecil.",
  },
  {
    id: "op-m-07",
    type: "pg",
    difficulty: "mudah",
    question: "Cermin yang digunakan pada spion kendaraan adalah cermin ...",
    options: ["datar", "cekung", "cembung", "silindris", "parabola"],
    answer: "cembung",
    explanation:
      "Cermin cembung menghasilkan bayangan maya, tegak, dan diperkecil sehingga bidang pandang menjadi lebih luas.",
  },
  {
    id: "op-m-08",
    type: "pg",
    difficulty: "mudah",
    question: "Berkas cahaya yang merambat dari udara ke air akan ...",
    options: [
      "dipantulkan seluruhnya",
      "dibiaskan mendekati garis normal",
      "dibiaskan menjauhi garis normal",
      "tidak mengalami pembiasan",
      "berubah menjadi gelombang bunyi",
    ],
    answer: "dibiaskan mendekati garis normal",
    explanation:
      "Udara kurang rapat daripada air. Saat masuk ke medium yang lebih rapat, cahaya dibiaskan mendekati garis normal.",
  },
  {
    id: "op-m-09",
    type: "bs",
    difficulty: "mudah",
    question:
      "Cahaya putih dapat diuraikan menjadi berbagai warna oleh prisma. Peristiwa ini disebut dispersi.",
    answer: "Benar",
    explanation:
      "Dispersi adalah penguraian cahaya putih menjadi spektrum warna karena perbedaan indeks bias tiap warna.",
  },
  {
    id: "op-m-10",
    type: "bs",
    difficulty: "mudah",
    question: "Bayangan yang terbentuk pada cermin datar bersifat nyata.",
    answer: "Salah",
    explanation:
      "Bayangan pada cermin datar bersifat maya karena berada di belakang cermin dan tidak dapat ditangkap layar.",
  },
  {
    id: "op-m-11",
    type: "bs",
    difficulty: "mudah",
    question: "Lensa cekung bersifat divergen (menyebarkan cahaya).",
    answer: "Benar",
    explanation:
      "Lensa cekung menyebarkan berkas cahaya sejajar, sehingga disebut lensa divergen.",
  },
  {
    id: "op-m-12",
    type: "bs",
    difficulty: "mudah",
    question:
      "Kita dapat melihat benda karena cahaya dari benda tersebut masuk ke mata.",
    answer: "Benar",
    explanation:
      "Benda terlihat ketika cahaya yang dipantulkan atau dipancarkannya masuk ke mata dan membentuk bayangan di retina.",
  },

  // ==================== SEDANG ====================
  {
    id: "op-s-01",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah benda berada 20 cm di depan cermin datar. Jarak antara benda dan bayangannya adalah ...",
    options: ["10 cm", "20 cm", "40 cm", "60 cm", "80 cm"],
    answer: "40 cm",
    explanation:
      "Bayangan cermin datar berada 20 cm di belakang cermin, sama jauhnya dengan benda di depan cermin. Jarak benda-bayangan = 20 + 20 = 40 cm.",
  },
  {
    id: "op-s-02",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah benda diletakkan 30 cm di depan cermin cekung yang jarak fokusnya 10 cm. Jarak bayangan benda tersebut adalah ...",
    options: ["10 cm", "15 cm", "20 cm", "30 cm", "60 cm"],
    answer: "15 cm",
    explanation:
      "1/f = 1/s + 1/s' → 1/10 = 1/30 + 1/s' → 1/s' = 3/30 − 1/30 = 2/30 → s' = 15 cm.",
  },
  {
    id: "op-s-03",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah benda diletakkan di antara titik fokus dan cermin cekung (s < f). Sifat bayangan yang terbentuk adalah ...",
    options: [
      "nyata, terbalik, diperkecil",
      "nyata, terbalik, diperbesar",
      "maya, tegak, diperbesar",
      "maya, tegak, diperkecil",
      "nyata, tegak, sama besar",
    ],
    answer: "maya, tegak, diperbesar",
    explanation:
      "Jika benda berada di ruang I (antara fokus dan cermin cekung), bayangannya maya, tegak, diperbesar, dan berada di belakang cermin.",
  },
  {
    id: "op-s-04",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah lensa cembung memiliki jarak fokus 15 cm. Benda diletakkan 30 cm di depan lensa. Jarak bayangan yang terbentuk adalah ...",
    options: ["10 cm", "15 cm", "30 cm", "45 cm", "60 cm"],
    answer: "30 cm",
    explanation:
      "1/f = 1/s + 1/s' → 1/15 = 1/30 + 1/s' → 1/s' = 2/30 − 1/30 = 1/30 → s' = 30 cm.",
  },
  {
    id: "op-s-05",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah benda berada 12 cm di depan lensa cekung yang jarak fokusnya 6 cm (f = −6 cm). Bayangan benda terbentuk ...",
    options: [
      "4 cm di depan lensa",
      "4 cm di belakang lensa",
      "6 cm di depan lensa",
      "6 cm di belakang lensa",
      "12 cm di belakang lensa",
    ],
    answer: "4 cm di depan lensa",
    explanation:
      "1/f = 1/s + 1/s' → −1/6 = 1/12 + 1/s' → 1/s' = −2/12 − 1/12 = −3/12 → s' = −4 cm. Tanda negatif berarti bayangan maya, 4 cm di depan lensa.",
  },
  {
    id: "op-s-06",
    type: "pg",
    difficulty: "sedang",
    question: "Kekuatan lensa (daya lensa) dirumuskan sebagai ...",
    options: ["P = f", "P = 1 / f", "P = f × 100", "P = m × a", "P = W / t"],
    answer: "P = 1 / f",
    explanation:
      "Kekuatan lensa P = 1/f dengan f dalam meter dan P dalam dioptri (D).",
  },
  {
    id: "op-s-07",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah lensa cembung memiliki jarak fokus 20 cm. Kekuatan lensa tersebut adalah ...",
    options: [
      "0,05 dioptri",
      "0,2 dioptri",
      "5 dioptri",
      "20 dioptri",
      "200 dioptri",
    ],
    answer: "5 dioptri",
    explanation: "f = 20 cm = 0,2 m, sehingga P = 1 / 0,2 = 5 dioptri.",
  },
  {
    id: "op-s-08",
    type: "pg",
    difficulty: "sedang",
    question:
      "Cacat mata rabun dekat (hipermetropi) dapat ditolong dengan kacamata berlensa ...",
    options: ["cekung", "cembung", "datar", "silindris", "gelap"],
    answer: "cembung",
    explanation:
      "Rabun dekat (hipermetropi) ditolong dengan lensa cembung (positif) agar bayangan jatuh tepat di retina. Rabun jauh (miopi) ditolong lensa cekung.",
  },
  {
    id: "op-s-09",
    type: "bs",
    difficulty: "sedang",
    question:
      "Indeks bias cahaya di udara lebih kecil daripada indeks bias cahaya di air.",
    answer: "Benar",
    explanation:
      "Indeks bias udara ≈ 1,00, sedangkan indeks bias air ≈ 1,33.",
  },
  {
    id: "op-s-10",
    type: "bs",
    difficulty: "sedang",
    question:
      "Saat cahaya merambat dari air ke udara, sudut biasnya lebih kecil daripada sudut datangnya.",
    answer: "Salah",
    explanation:
      "Dari medium lebih rapat ke kurang rapat, cahaya dibiaskan menjauhi garis normal sehingga sudut bias lebih besar daripada sudut datang (jika belum terjadi pemantulan total).",
  },
  {
    id: "op-s-11",
    type: "bs",
    difficulty: "sedang",
    question:
      "Bayangan yang dibentuk oleh lensa cembung selalu bersifat nyata.",
    answer: "Salah",
    explanation:
      "Bayangan lensa cembung bersifat nyata jika benda berada lebih jauh dari titik fokus. Jika benda di dalam jarak fokus, bayangannya maya, tegak, dan diperbesar (seperti pada lup).",
  },
  {
    id: "op-s-12",
    type: "bs",
    difficulty: "sedang",
    question: "Jarak titik dekat mata normal sekitar 25 cm.",
    answer: "Benar",
    explanation:
      "Mata normal memiliki titik dekat (punctum proximum) sekitar 25 cm dan titik jauh tak terhingga.",
  },

  // ==================== SULIT ====================
  {
    id: "op-t-01",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah cermin cembung memiliki jari-jari kelengkungan 30 cm. Jarak fokus cermin tersebut adalah ...",
    options: ["7,5 cm", "15 cm", "30 cm", "45 cm", "60 cm"],
    answer: "15 cm",
    explanation:
      "Jarak fokus cermin adalah setengah jari-jari kelengkungan: f = R/2 = 30/2 = 15 cm. Dalam perhitungan cermin cembung, f diberi tanda negatif.",
  },
  {
    id: "op-t-02",
    type: "pg",
    difficulty: "sulit",
    question:
      "Benda setinggi 6 cm diletakkan 15 cm di depan cermin cekung berjarak fokus 10 cm. Perbesaran bayangannya adalah ...",
    options: ["0,5 kali", "1 kali", "1,5 kali", "2 kali", "3 kali"],
    answer: "2 kali",
    explanation:
      "1/f = 1/s + 1/s' → 1/10 = 1/15 + 1/s' → 1/s' = 1/30 → s' = 30 cm. Perbesaran M = s'/s = 30/15 = 2 kali.",
  },
  {
    id: "op-t-03",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah lensa cembung membentuk bayangan nyata yang diperbesar 2 kali dari benda yang diletakkan 15 cm di depan lensa. Jarak fokus lensa tersebut adalah ...",
    options: ["5 cm", "7,5 cm", "10 cm", "15 cm", "30 cm"],
    answer: "10 cm",
    explanation:
      "Bayangan nyata dan diperbesar 2 kali: s' = M × s = 2 × 15 = 30 cm. Maka 1/f = 1/15 + 1/30 = 3/30 → f = 10 cm.",
  },
  {
    id: "op-t-04",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah benda berada 40 cm di depan lensa cembung yang jarak fokusnya 20 cm. Sifat bayangan yang dihasilkan adalah ...",
    options: [
      "nyata, terbalik, sama besar",
      "nyata, terbalik, diperbesar",
      "maya, tegak, sama besar",
      "maya, tegak, diperbesar",
      "nyata, tegak, diperkecil",
    ],
    answer: "nyata, terbalik, sama besar",
    explanation:
      "Karena s = 2f = 40 cm, bayangan terbentuk pada s' = 40 cm dengan perbesaran 1 kali. Bayangannya nyata, terbalik, dan sama besar.",
  },
  {
    id: "op-t-05",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah lup memiliki jarak fokus 10 cm. Perbesaran sudut maksimum lup tersebut untuk mata berakomodasi maksimum (titik dekat mata 25 cm) adalah ...",
    options: ["1,5 kali", "2,5 kali", "3,5 kali", "4 kali", "25 kali"],
    answer: "3,5 kali",
    explanation: "M = (sn / f) + 1 = (25 / 10) + 1 = 3,5 kali.",
  },
  {
    id: "op-t-06",
    type: "pg",
    difficulty: "sulit",
    question:
      "Seorang penderita miopi memiliki titik jauh 50 cm. Kekuatan lensa kacamata yang diperlukan agar dapat melihat benda jauh tak terhingga adalah ...",
    options: [
      "−4 dioptri",
      "−2 dioptri",
      "−0,5 dioptri",
      "+0,5 dioptri",
      "+2 dioptri",
    ],
    answer: "−2 dioptri",
    explanation:
      "Bayangan benda di tak terhingga harus jatuh di titik jauh penderita: s' = −50 cm = −0,5 m. P = 1/s' = 1/(−0,5) = −2 dioptri.",
  },
  {
    id: "op-t-07",
    type: "pg",
    difficulty: "sulit",
    question:
      "Cahaya merambat dari kaca (n = 1,5) ke udara. Sudut kritisnya adalah ...",
    options: [
      "≈ 30°",
      "≈ 41,8°",
      "≈ 48,6°",
      "≈ 60°",
      "tidak ada sudut kritis",
    ],
    answer: "≈ 41,8°",
    explanation:
      "sin θc = n_udara / n_kaca = 1 / 1,5 = 0,667, sehingga θc ≈ 41,8°.",
  },
  {
    id: "op-t-08",
    type: "pg",
    difficulty: "sulit",
    question:
      "Lensa cembung berkekuatan +4 dioptri dirapatkan dengan lensa cekung berkekuatan −2 dioptri. Kekuatan lensa gabungannya adalah ...",
    options: [
      "−6 dioptri",
      "−2 dioptri",
      "+2 dioptri",
      "+6 dioptri",
      "+8 dioptri",
    ],
    answer: "+2 dioptri",
    explanation:
      "Kekuatan lensa gabungan yang dirapatkan adalah jumlah kekuatan masing-masing lensa: P = +4 + (−2) = +2 dioptri.",
  },
  {
    id: "op-t-09",
    type: "bs",
    difficulty: "sulit",
    question:
      "Pada peristiwa pemantulan total, cahaya merambat dari medium yang lebih rapat ke medium yang kurang rapat dengan sudut datang lebih besar daripada sudut kritis.",
    answer: "Benar",
    explanation:
      "Syarat pemantulan total: cahaya datang dari medium lebih rapat ke kurang rapat dan sudut datang melebihi sudut kritis.",
  },
  {
    id: "op-t-10",
    type: "bs",
    difficulty: "sulit",
    question:
      "Lensa cekung selalu menghasilkan bayangan maya, tegak, dan diperkecil untuk benda nyata di depan lensa.",
    answer: "Benar",
    explanation:
      "Untuk benda nyata di depan lensa cekung, bayangan selalu berada di depan lensa (maya), tegak, dan diperkecil.",
  },
  {
    id: "op-t-11",
    type: "bs",
    difficulty: "sulit",
    question:
      "Perbesaran bayangan bernilai negatif menandakan bahwa bayangan bersifat terbalik terhadap benda.",
    answer: "Benar",
    explanation:
      "Tanda negatif pada perbesaran menunjukkan bayangan terbalik; tanda positif menunjukkan bayangan tegak.",
  },
  {
    id: "op-t-12",
    type: "bs",
    difficulty: "sulit",
    question:
      "Kekuatan lensa cembung bernilai negatif karena lensa cembung bersifat mengumpulkan cahaya.",
    answer: "Salah",
    explanation:
      "Lensa cembung bersifat konvergen sehingga kekuatannya positif. Lensa cekung yang divergen memiliki kekuatan negatif.",
  },
];
