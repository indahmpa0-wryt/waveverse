import type { QuizQuestion } from "../types";

export const usahaDanEnergiQuestions: QuizQuestion[] = [
  // ==================== MUDAH ====================
  {
    id: "ue-m-01",
    type: "pg",
    difficulty: "mudah",
    question:
      "Usaha yang dilakukan oleh gaya F yang searah dengan perpindahan s dirumuskan ...",
    options: ["W = F / s", "W = F × s", "W = s / F", "W = m × a", "W = P / t"],
    answer: "W = F × s",
    explanation:
      "Jika gaya searah perpindahan, usaha W = F × s, dengan F gaya (newton) dan s perpindahan (meter).",
  },
  {
    id: "ue-m-02",
    type: "pg",
    difficulty: "mudah",
    question: "Satuan usaha dalam SI adalah ...",
    options: ["newton", "joule", "watt", "pascal", "sekon"],
    answer: "joule",
    explanation:
      "Usaha diukur dalam joule (J). Satu joule sama dengan satu newton meter (N·m).",
  },
  {
    id: "ue-m-03",
    type: "pg",
    difficulty: "mudah",
    question:
      "Sebuah gaya 20 N bekerja pada benda sehingga benda berpindah 3 m searah gaya. Usaha yang dilakukan gaya tersebut adalah ...",
    options: ["6,7 J", "17 J", "23 J", "60 J", "600 J"],
    answer: "60 J",
    explanation: "W = F × s = 20 N × 3 m = 60 J.",
  },
  {
    id: "ue-m-04",
    type: "pg",
    difficulty: "mudah",
    question:
      "Energi yang dimiliki benda karena kedudukan atau ketinggiannya disebut energi ...",
    options: ["kinetik", "potensial", "kalor", "listrik", "bunyi"],
    answer: "potensial",
    explanation:
      "Energi potensial gravitasi dimiliki benda karena kedudukannya terhadap suatu acuan, misalnya Ep = m g h.",
  },
  {
    id: "ue-m-05",
    type: "pg",
    difficulty: "mudah",
    question: "Energi yang dimiliki benda karena gerakannya disebut energi ...",
    options: ["potensial", "kinetik", "kimia", "listrik", "nuklir"],
    answer: "kinetik",
    explanation:
      "Energi kinetik adalah energi yang dimiliki benda yang bergerak, dirumuskan Ek = ½ m v².",
  },
  {
    id: "ue-m-06",
    type: "pg",
    difficulty: "mudah",
    question: "Rumus energi kinetik adalah ...",
    options: [
      "Ek = m × g × h",
      "Ek = ½ × m × v²",
      "Ek = m × v",
      "Ek = F × s",
      "Ek = P × t",
    ],
    answer: "Ek = ½ × m × v²",
    explanation:
      "Energi kinetik bergantung pada massa dan kuadrat kecepatan: Ek = ½ m v².",
  },
  {
    id: "ue-m-07",
    type: "pg",
    difficulty: "mudah",
    question:
      "Sebuah benda bermassa 2 kg bergerak dengan kecepatan 4 m/s. Energi kinetiknya adalah ...",
    options: ["4 J", "8 J", "16 J", "32 J", "64 J"],
    answer: "16 J",
    explanation: "Ek = ½ × m × v² = ½ × 2 × 4² = 16 J.",
  },
  {
    id: "ue-m-08",
    type: "pg",
    difficulty: "mudah",
    question: "Laju energi atau usaha yang dilakukan setiap sekon disebut ...",
    options: ["usaha", "daya", "energi", "gaya", "tekanan"],
    answer: "daya",
    explanation:
      "Daya (P) adalah usaha per satuan waktu: P = W/t. Satuannya watt (W) = J/s.",
  },
  {
    id: "ue-m-09",
    type: "bs",
    difficulty: "mudah",
    question:
      "Usaha dapat bernilai nol jika gaya yang bekerja tegak lurus terhadap perpindahan benda.",
    answer: "Benar",
    explanation:
      "W = F s cos θ. Jika θ = 90°, cos 90° = 0 sehingga usahanya nol.",
  },
  {
    id: "ue-m-10",
    type: "bs",
    difficulty: "mudah",
    question:
      "Energi tidak dapat diciptakan dan tidak dapat dimusnahkan, hanya dapat berubah bentuk.",
    answer: "Benar",
    explanation:
      "Ini adalah hukum kekekalan energi. Energi hanya berubah dari satu bentuk ke bentuk lain.",
  },
  {
    id: "ue-m-11",
    type: "bs",
    difficulty: "mudah",
    question:
      "Semakin tinggi kedudukan suatu benda, semakin kecil energi potensialnya.",
    answer: "Salah",
    explanation:
      "Energi potensial gravitasi Ep = m g h, sehingga semakin tinggi kedudukan benda, semakin besar energi potensialnya.",
  },
  {
    id: "ue-m-12",
    type: "bs",
    difficulty: "mudah",
    question: "Satuan daya dalam SI adalah watt.",
    answer: "Benar",
    explanation: "Satu watt sama dengan satu joule per sekon (1 W = 1 J/s).",
  },

  // ==================== SEDANG ====================
  {
    id: "ue-s-01",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah benda bermassa 3 kg berada pada ketinggian 4 m di atas lantai (g = 10 m/s²). Energi potensialnya terhadap lantai adalah ...",
    options: ["12 J", "40 J", "70 J", "120 J", "1.200 J"],
    answer: "120 J",
    explanation: "Ep = m g h = 3 × 10 × 4 = 120 J.",
  },
  {
    id: "ue-s-02",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah gaya 50 N bekerja membentuk sudut 60° terhadap arah perpindahan sejauh 10 m. Usaha yang dilakukan gaya tersebut adalah ...",
    options: ["100 J", "250 J", "433 J", "500 J", "5.000 J"],
    answer: "250 J",
    explanation:
      "W = F × s × cos θ = 50 × 10 × cos 60° = 500 × 0,5 = 250 J.",
  },
  {
    id: "ue-s-03",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah benda bermassa 1 kg dijatuhkan dari ketinggian 20 m tanpa kecepatan awal (g = 10 m/s², abaikan gesekan udara). Kecepatan benda saat menyentuh tanah adalah ...",
    options: ["10 m/s", "14 m/s", "20 m/s", "40 m/s", "400 m/s"],
    answer: "20 m/s",
    explanation:
      "Energi potensial berubah menjadi energi kinetik: m g h = ½ m v² → v = √(2gh) = √(2 × 10 × 20) = 20 m/s.",
  },
  {
    id: "ue-s-04",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah mesin melakukan usaha 6.000 J dalam waktu 10 sekon. Daya mesin tersebut adalah ...",
    options: ["60 W", "600 W", "6.000 W", "60.000 W", "600.000 W"],
    answer: "600 W",
    explanation: "P = W / t = 6.000 J / 10 s = 600 W.",
  },
  {
    id: "ue-s-05",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah benda bermassa 0,5 kg dilempar vertikal ke atas dengan kecepatan awal 20 m/s. Energi kinetik awal benda tersebut adalah ...",
    options: ["5 J", "10 J", "50 J", "100 J", "200 J"],
    answer: "100 J",
    explanation: "Ek = ½ × m × v² = ½ × 0,5 × 20² = 100 J.",
  },
  {
    id: "ue-s-06",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah peti didorong dengan gaya 40 N sehingga berpindah 5 m dalam waktu 4 s. Daya yang dikeluarkan untuk mendorong peti tersebut adalah ...",
    options: ["20 W", "32 W", "50 W", "100 W", "200 W"],
    answer: "50 W",
    explanation:
      "W = F × s = 40 × 5 = 200 J. Maka P = W / t = 200 / 4 = 50 W.",
  },
  {
    id: "ue-s-07",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah bola bermassa 2 kg jatuh dari ketinggian 10 m (g = 10 m/s²). Saat berada pada ketinggian 4 m dari tanah, energi kinetik bola adalah ...",
    options: ["40 J", "60 J", "80 J", "120 J", "200 J"],
    answer: "120 J",
    explanation:
      "Energi mekanik awal = Ep = 2 × 10 × 10 = 200 J. Di ketinggian 4 m: Ep = 2 × 10 × 4 = 80 J. Maka Ek = 200 − 80 = 120 J.",
  },
  {
    id: "ue-s-08",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah gaya 30 N menarik balok 4 kg di bidang datar licin sejauh 5 m. Jika kecepatan awal balok nol, kecepatan akhir balok adalah ...",
    options: ["4,3 m/s", "6,1 m/s", "7,5 m/s", "8,66 m/s", "12,2 m/s"],
    answer: "8,66 m/s",
    explanation:
      "Usaha W = F × s = 30 × 5 = 150 J. Semua usaha menjadi energi kinetik: 150 = ½ × 4 × v² → v² = 75 → v ≈ 8,66 m/s.",
  },
  {
    id: "ue-s-09",
    type: "bs",
    difficulty: "sedang",
    question:
      "Energi mekanik benda yang jatuh bebas tanpa gesekan udara selalu tetap.",
    answer: "Benar",
    explanation:
      "Selama jatuh bebas, energi potensial berkurang dan diimbangi oleh pertambahan energi kinetik, sehingga energi mekaniknya tetap.",
  },
  {
    id: "ue-s-10",
    type: "bs",
    difficulty: "sedang",
    question:
      "Usaha yang dilakukan gaya resultan sama dengan perubahan energi kinetik benda.",
    answer: "Benar",
    explanation:
      "Ini adalah teorema usaha-energi: W_total = ΔEk = Ek akhir − Ek awal.",
  },
  {
    id: "ue-s-11",
    type: "bs",
    difficulty: "sedang",
    question: "Daya 1 watt sama dengan 1 joule per sekon.",
    answer: "Benar",
    explanation:
      "Watt adalah satuan daya, yaitu laju penggunaan energi sebesar satu joule setiap sekon.",
  },
  {
    id: "ue-s-12",
    type: "bs",
    difficulty: "sedang",
    question:
      "Jika gaya 10 N mendorong dinding dan dinding tidak bergerak, usaha yang dilakukan gaya tersebut sebesar 100 J.",
    answer: "Salah",
    explanation:
      "Usaha memerlukan perpindahan. Karena dinding tidak bergerak (s = 0), usahanya W = 0 J.",
  },

  // ==================== SULIT ====================
  {
    id: "ue-t-01",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah balok 2 kg meluncur menuruni bidang miring licin setinggi 5 m (g = 10 m/s²). Kecepatan balok di dasar bidang adalah ...",
    options: ["5 m/s", "7,07 m/s", "10 m/s", "14,1 m/s", "20 m/s"],
    answer: "10 m/s",
    explanation:
      "Energi mekanik kekal: m g h = ½ m v² → v = √(2gh) = √(2 × 10 × 5) = 10 m/s.",
  },
  {
    id: "ue-t-02",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah benda 4 kg didorong dengan gaya 20 N di lantai kasar yang memberikan gaya gesek 8 N sejauh 5 m. Usaha total pada benda adalah ...",
    options: ["40 J", "60 J", "100 J", "140 J", "160 J"],
    answer: "60 J",
    explanation:
      "Resultan gaya = 20 − 8 = 12 N. Usaha total W = ΣF × s = 12 × 5 = 60 J.",
  },
  {
    id: "ue-t-03",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah pegas dengan konstanta 200 N/m ditarik sejauh 0,1 m dari posisi seimbang. Energi potensial pegas tersebut adalah ...",
    options: ["0,5 J", "1 J", "2 J", "10 J", "20 J"],
    answer: "1 J",
    explanation: "Energi potensial pegas = ½ k x² = ½ × 200 × (0,1)² = 1 J.",
  },
  {
    id: "ue-t-04",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah benda bermassa 2 kg dijatuhkan dari ketinggian 45 m (g = 10 m/s²). Energi kinetik benda tepat sebelum menyentuh tanah adalah ...",
    options: ["90 J", "300 J", "450 J", "900 J", "1.800 J"],
    answer: "900 J",
    explanation:
      "Seluruh energi potensial berubah menjadi energi kinetik: Ek = m g h = 2 × 10 × 45 = 900 J.",
  },
  {
    id: "ue-t-05",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah mesin pengangkat beban berdaya 500 W. Waktu minimum yang diperlukan untuk mengangkat beban bermassa 40 kg setinggi 5 m (g = 10 m/s²) adalah ...",
    options: ["2 s", "4 s", "5 s", "10 s", "20 s"],
    answer: "4 s",
    explanation:
      "Usaha W = m g h = 40 × 10 × 5 = 2.000 J. Waktu t = W / P = 2.000 / 500 = 4 s.",
  },
  {
    id: "ue-t-06",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah benda 5 kg dilepaskan dari ketinggian 10 m. Jika 20% energi mekaniknya hilang akibat gesekan udara, energi kinetik benda saat mencapai tanah adalah ... (g = 10 m/s²)",
    options: ["100 J", "200 J", "400 J", "500 J", "600 J"],
    answer: "400 J",
    explanation:
      "Energi mekanik awal = m g h = 5 × 10 × 10 = 500 J. Tersisa 80% menjadi energi kinetik: 0,8 × 500 = 400 J.",
  },
  {
    id: "ue-t-07",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah gaya 10 N bekerja pada benda bermassa 2 kg yang mula-mula diam selama 4 s. Usaha yang dilakukan gaya tersebut adalah ...",
    options: ["80 J", "160 J", "320 J", "400 J", "800 J"],
    answer: "400 J",
    explanation:
      "a = F/m = 10/2 = 5 m/s²; s = ½ a t² = ½ × 5 × 16 = 40 m. Usaha W = F × s = 10 × 40 = 400 J.",
  },
  {
    id: "ue-t-08",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah bola bermassa 0,5 kg dilempar vertikal ke atas dengan energi kinetik awal 100 J. Jika g = 10 m/s², ketinggian maksimum bola adalah ...",
    options: ["5 m", "10 m", "20 m", "40 m", "100 m"],
    answer: "20 m",
    explanation:
      "Di titik tertinggi seluruh energi kinetik berubah menjadi energi potensial: m g h = 100 → 0,5 × 10 × h = 100 → h = 20 m.",
  },
  {
    id: "ue-t-09",
    type: "bs",
    difficulty: "sulit",
    question:
      "Pada sistem yang hanya dipengaruhi gaya konservatif seperti gravitasi, jumlah energi mekanik selalu tetap.",
    answer: "Benar",
    explanation:
      "Gaya konservatif tidak mengubah energi mekanik total; energi potensial dan kinetik dapat saling berubah, tetapi jumlahnya tetap.",
  },
  {
    id: "ue-t-10",
    type: "bs",
    difficulty: "sulit",
    question:
      "Usaha oleh gaya gesek dapat bernilai negatif karena arahnya berlawanan dengan perpindahan.",
    answer: "Benar",
    explanation:
      "W = F s cos θ. Jika gaya gesek berlawanan arah perpindahan (θ = 180°), cos 180° = −1 sehingga usahanya negatif.",
  },
  {
    id: "ue-t-11",
    type: "bs",
    difficulty: "sulit",
    question:
      "Jika waktu yang diperlukan untuk melakukan usaha lebih singkat, daya yang dihasilkan semakin kecil.",
    answer: "Salah",
    explanation:
      "Daya P = W/t. Pada usaha yang sama, waktu lebih singkat berarti daya semakin besar.",
  },
  {
    id: "ue-t-12",
    type: "bs",
    difficulty: "sulit",
    question:
      "Energi potensial pegas sebanding dengan kuadrat pertambahan panjangnya.",
    answer: "Benar",
    explanation:
      "Energi potensial pegas = ½ k x², sehingga berbanding lurus dengan kuadrat x.",
  },
];
