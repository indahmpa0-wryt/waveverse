import type { QuizQuestion } from "../types";

export const hukumNewtonQuestions: QuizQuestion[] = [
  // ==================== MUDAH ====================
  {
    id: "hn-m-01",
    type: "pg",
    difficulty: "mudah",
    question: "Hukum I Newton disebut juga hukum ...",
    options: [
      "aksi-reaksi",
      "kelembaman",
      "gravitasi",
      "kekekalan energi",
      "Archimedes",
    ],
    answer: "kelembaman",
    explanation:
      "Hukum I Newton disebut hukum kelembaman (inersia) karena menjelaskan sifat benda yang cenderung mempertahankan keadaan geraknya.",
  },
  {
    id: "hn-m-02",
    type: "pg",
    difficulty: "mudah",
    question: "Pernyataan Hukum I Newton yang benar adalah ...",
    options: [
      "resultan gaya pada benda selalu bernilai nol",
      "benda tetap diam atau bergerak lurus beraturan jika resultan gayanya nol",
      "percepatan benda sebanding dengan massanya",
      "setiap aksi menimbulkan reaksi yang sama besar",
      "gaya gesek selalu searah dengan gerak benda",
    ],
    answer:
      "benda tetap diam atau bergerak lurus beraturan jika resultan gayanya nol",
    explanation:
      "Hukum I Newton: jika ΣF = 0, benda yang diam tetap diam dan benda yang bergerak tetap bergerak lurus dengan kecepatan tetap.",
  },
  {
    id: "hn-m-03",
    type: "pg",
    difficulty: "mudah",
    question: "Rumus Hukum II Newton adalah ...",
    options: ["F = m / a", "ΣF = m × a", "F = m × v", "F = m / s", "ΣF = m / a"],
    answer: "ΣF = m × a",
    explanation:
      "Hukum II Newton menyatakan resultan gaya sama dengan massa dikali percepatan: ΣF = m × a.",
  },
  {
    id: "hn-m-04",
    type: "pg",
    difficulty: "mudah",
    question:
      "Sebuah benda bermassa 4 kg diberi gaya 12 N. Percepatan benda tersebut adalah ...",
    options: ["0,33 m/s²", "3 m/s²", "8 m/s²", "16 m/s²", "48 m/s²"],
    answer: "3 m/s²",
    explanation: "a = F / m = 12 N / 4 kg = 3 m/s².",
  },
  {
    id: "hn-m-05",
    type: "pg",
    difficulty: "mudah",
    question:
      "Gaya berat sebuah benda bermassa 5 kg di tempat dengan g = 10 m/s² adalah ...",
    options: ["0,5 N", "2 N", "5 N", "50 N", "500 N"],
    answer: "50 N",
    explanation: "Gaya berat w = m × g = 5 kg × 10 m/s² = 50 N.",
  },
  {
    id: "hn-m-06",
    type: "pg",
    difficulty: "mudah",
    question: "Hukum III Newton menyatakan bahwa ...",
    options: [
      "benda cenderung mempertahankan keadaan geraknya",
      "percepatan benda sebanding dengan gaya yang bekerja",
      "setiap aksi menimbulkan reaksi yang sama besar dan berlawanan arah",
      "energi tidak dapat diciptakan dan dimusnahkan",
      "gaya gesek selalu berlawanan dengan gaya berat",
    ],
    answer: "setiap aksi menimbulkan reaksi yang sama besar dan berlawanan arah",
    explanation:
      "Hukum III Newton dikenal sebagai hukum aksi-reaksi: F_aksi = −F_reaksi. Kedua gaya sama besar, berlawanan arah, dan bekerja pada dua benda berbeda.",
  },
  {
    id: "hn-m-07",
    type: "pg",
    difficulty: "mudah",
    question:
      "Gaya gesek yang bekerja pada benda yang bergerak di permukaan kasar arahnya ...",
    options: [
      "searah dengan gerak benda",
      "berlawanan dengan arah gerak benda",
      "selalu menuju pusat Bumi",
      "selalu tegak lurus permukaan",
      "sama dengan gaya berat benda",
    ],
    answer: "berlawanan dengan arah gerak benda",
    explanation:
      "Gaya gesek kinetis melawan arah gerak benda, sehingga cenderung memperlambat gerak benda.",
  },
  {
    id: "hn-m-08",
    type: "pg",
    difficulty: "mudah",
    question: "Satuan gaya dalam Sistem Internasional (SI) adalah ...",
    options: ["joule", "newton", "watt", "pascal", "kg·m/s"],
    answer: "newton",
    explanation:
      "Satuan gaya dalam SI adalah newton (N). Satu newton adalah gaya yang memberi percepatan 1 m/s² pada benda bermassa 1 kg.",
  },
  {
    id: "hn-m-09",
    type: "bs",
    difficulty: "mudah",
    question: "Benda yang sedang diam tidak memiliki gaya yang bekerja padanya.",
    answer: "Salah",
    explanation:
      "Benda diam bisa memiliki gaya, tetapi resultan gayanya nol. Contohnya buku di meja mengalami gaya berat dan gaya normal yang saling meniadakan.",
  },
  {
    id: "hn-m-10",
    type: "bs",
    difficulty: "mudah",
    question:
      "Semakin besar massa benda, semakin kecil percepatannya jika gaya yang diberikan tetap.",
    answer: "Benar",
    explanation:
      "Dari a = F/m, percepatan berbanding terbalik dengan massa. Massa lebih besar menghasilkan percepatan lebih kecil.",
  },
  {
    id: "hn-m-11",
    type: "bs",
    difficulty: "mudah",
    question: "Gaya aksi dan reaksi bekerja pada dua benda yang berbeda.",
    answer: "Benar",
    explanation:
      "Gaya aksi bekerja pada satu benda dan gaya reaksinya bekerja pada benda lain. Karena itu keduanya tidak saling meniadakan.",
  },
  {
    id: "hn-m-12",
    type: "bs",
    difficulty: "mudah",
    question:
      "Gaya normal pada benda di atas bidang datar selalu sama dengan gaya berat benda.",
    answer: "Salah",
    explanation:
      "Gaya normal sama dengan gaya berat hanya jika bidang datar, benda diam, dan tidak ada gaya vertikal lain. Jika ada gaya tambahan atau lift bergerak, nilainya bisa berbeda.",
  },

  // ==================== SEDANG ====================
  {
    id: "hn-s-01",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah peti bermassa 20 kg didorong dengan gaya 80 N di lantai datar. Jika gaya gesek 20 N, percepatan peti adalah ...",
    options: ["1 m/s²", "2 m/s²", "3 m/s²", "4 m/s²", "5 m/s²"],
    answer: "3 m/s²",
    explanation:
      "Resultan gaya ΣF = 80 − 20 = 60 N. Maka a = ΣF / m = 60 / 20 = 3 m/s².",
  },
  {
    id: "hn-s-02",
    type: "pg",
    difficulty: "sedang",
    question:
      "Seorang siswa bermassa 50 kg berada di dalam lift yang bergerak ke atas dengan percepatan 2 m/s² (g = 10 m/s²). Gaya normal lantai lift pada siswa adalah ...",
    options: ["400 N", "500 N", "600 N", "1.000 N", "1.200 N"],
    answer: "600 N",
    explanation:
      "Pada lift yang dipercepat ke atas: N = m(g + a) = 50 × (10 + 2) = 600 N.",
  },
  {
    id: "hn-s-03",
    type: "pg",
    difficulty: "sedang",
    question:
      "Dua gaya searah 12 N dan 8 N bekerja pada benda bermassa 2 kg. Percepatan benda tersebut adalah ...",
    options: ["2 m/s²", "4 m/s²", "10 m/s²", "20 m/s²", "40 m/s²"],
    answer: "10 m/s²",
    explanation:
      "Resultan gaya searah ΣF = 12 + 8 = 20 N. Maka a = 20 / 2 = 10 m/s².",
  },
  {
    id: "hn-s-04",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah buku diam di atas meja. Pasangan aksi-reaksi dari gaya berat buku adalah ...",
    options: [
      "gaya normal meja terhadap buku",
      "gaya tarik buku terhadap Bumi",
      "gaya berat meja terhadap buku",
      "gaya gesek meja terhadap buku",
      "gaya dorong buku terhadap meja",
    ],
    answer: "gaya tarik buku terhadap Bumi",
    explanation:
      "Gaya berat adalah tarikan Bumi pada buku. Pasangan reaksinya adalah tarikan buku pada Bumi. Gaya normal adalah reaksi dari gaya tekan buku terhadap meja.",
  },
  {
    id: "hn-s-05",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah mobil bermassa 1.000 kg bergerak dengan kecepatan tetap 20 m/s di jalan lurus. Resultan gaya yang bekerja pada mobil adalah ...",
    options: ["0 N", "200 N", "1.000 N", "20.000 N", "50.000 N"],
    answer: "0 N",
    explanation:
      "Kecepatan tetap berarti percepatan nol. Menurut Hukum I Newton, jika percepatan nol maka resultan gaya juga nol.",
  },
  {
    id: "hn-s-06",
    type: "pg",
    difficulty: "sedang",
    question:
      "Gaya sebesar 15 N bekerja pada sebuah benda sehingga percepatannya 3 m/s². Massa benda tersebut adalah ...",
    options: ["0,2 kg", "3 kg", "5 kg", "12 kg", "45 kg"],
    answer: "5 kg",
    explanation: "m = F / a = 15 N / 3 m/s² = 5 kg.",
  },
  {
    id: "hn-s-07",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah benda bermassa 10 kg berada pada bidang miring licin dengan sudut kemiringan 30° (g = 10 m/s²). Percepatan benda menuruni bidang adalah ...",
    options: ["2,5 m/s²", "5 m/s²", "8,66 m/s²", "10 m/s²", "100 m/s²"],
    answer: "5 m/s²",
    explanation:
      "Pada bidang miring licin, a = g sin θ = 10 × sin 30° = 10 × 0,5 = 5 m/s².",
  },
  {
    id: "hn-s-08",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah bola dilempar vertikal ke atas. Pada titik tertinggi lintasannya (abaikan gesekan udara), resultan gaya yang bekerja pada bola adalah ...",
    options: [
      "nol",
      "gaya berat yang arahnya ke bawah",
      "gaya dorong yang arahnya ke atas",
      "gaya berat yang arahnya ke atas",
      "gaya normal yang arahnya ke atas",
    ],
    answer: "gaya berat yang arahnya ke bawah",
    explanation:
      "Di titik tertinggi kecepatan bola nol sesaat, tetapi percepatannya tetap g ke bawah. Jadi resultan gayanya adalah gaya berat m × g ke bawah.",
  },
  {
    id: "hn-s-09",
    type: "bs",
    difficulty: "sedang",
    question:
      "Jika resultan gaya pada sebuah benda nol, benda tersebut pasti dalam keadaan diam.",
    answer: "Salah",
    explanation:
      "Resultan gaya nol juga terjadi pada benda yang bergerak lurus dengan kecepatan tetap.",
  },
  {
    id: "hn-s-10",
    type: "bs",
    difficulty: "sedang",
    question: "Gaya normal selalu tegak lurus terhadap permukaan bidang sentuh.",
    answer: "Benar",
    explanation:
      "Gaya normal adalah gaya kontak yang arahnya tegak lurus permukaan bidang sentuh.",
  },
  {
    id: "hn-s-11",
    type: "bs",
    difficulty: "sedang",
    question:
      "Pada lift yang bergerak ke bawah dengan percepatan, gaya normal orang di dalamnya lebih kecil daripada gaya beratnya.",
    answer: "Benar",
    explanation:
      "Untuk lift yang dipercepat ke bawah: N = m(g − a), sehingga N < m g.",
  },
  {
    id: "hn-s-12",
    type: "bs",
    difficulty: "sedang",
    question:
      "Gaya gesek kinetis umumnya lebih besar daripada gaya gesek statis maksimum pada dua permukaan yang sama.",
    answer: "Salah",
    explanation:
      "Umumnya koefisien gesek statis lebih besar daripada koefisien gesek kinetis, sehingga gaya gesek statis maksimum lebih besar daripada gaya gesek kinetis.",
  },

  // ==================== SULIT ====================
  {
    id: "hn-t-01",
    type: "pg",
    difficulty: "sulit",
    question:
      "Dua balok dihubungkan dengan tali melalui katrol licin (mesin Atwood). Massa balok pertama 4 kg dan balok kedua 2 kg. Jika g = 10 m/s², percepatan sistem adalah ...",
    options: ["1,67 m/s²", "2,5 m/s²", "3,33 m/s²", "5 m/s²", "6,67 m/s²"],
    answer: "3,33 m/s²",
    explanation:
      "a = (m₁ − m₂)g / (m₁ + m₂) = (4 − 2) × 10 / (4 + 2) = 20 / 6 ≈ 3,33 m/s².",
  },
  {
    id: "hn-t-02",
    type: "pg",
    difficulty: "sulit",
    question:
      "Balok 5 kg ditarik dengan gaya 30 N yang membentuk sudut 60° terhadap arah horizontal di lantai licin. Percepatan balok tersebut adalah ...",
    options: ["1,5 m/s²", "3 m/s²", "5,2 m/s²", "6 m/s²", "30 m/s²"],
    answer: "3 m/s²",
    explanation:
      "Komponen gaya horizontal F cos 60° = 30 × 0,5 = 15 N. Maka a = 15 / 5 = 3 m/s².",
  },
  {
    id: "hn-t-03",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah benda 2 kg meluncur di lantai datar kasar dan berhenti setelah 4 s dari kecepatan 8 m/s. Besar gaya gesek yang bekerja pada benda adalah ...",
    options: ["2 N", "4 N", "8 N", "16 N", "32 N"],
    answer: "4 N",
    explanation:
      "Perlambatan a = Δv / Δt = 8 / 4 = 2 m/s². Gaya gesek F = m × a = 2 × 2 = 4 N.",
  },
  {
    id: "hn-t-04",
    type: "pg",
    difficulty: "sulit",
    question:
      "Total massa lift dan isinya 800 kg. Lift bergerak ke atas dengan percepatan 1 m/s² (g = 10 m/s²). Tegangan kabel lift tersebut adalah ...",
    options: ["7.200 N", "8.000 N", "8.800 N", "9.600 N", "10.000 N"],
    answer: "8.800 N",
    explanation:
      "T − mg = ma, sehingga T = m(g + a) = 800 × (10 + 1) = 8.800 N.",
  },
  {
    id: "hn-t-05",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah benda bermassa 3 kg berada di lantai lift yang bergerak ke bawah dengan percepatan 4 m/s² (g = 10 m/s²). Gaya normal benda tersebut adalah ...",
    options: ["12 N", "18 N", "30 N", "42 N", "54 N"],
    answer: "18 N",
    explanation:
      "Untuk lift yang dipercepat ke bawah: N = m(g − a) = 3 × (10 − 4) = 18 N.",
  },
  {
    id: "hn-t-06",
    type: "pg",
    difficulty: "sulit",
    question:
      "Gaya 20 N bekerja pada benda bermassa 4 kg selama 5 sekon. Jika benda mula-mula diam dan gaya searah dengan geraknya, kecepatan benda setelah 5 sekon adalah ...",
    options: ["4 m/s", "5 m/s", "20 m/s", "25 m/s", "100 m/s"],
    answer: "25 m/s",
    explanation:
      "a = F/m = 20/4 = 5 m/s². Kecepatan v = v₀ + at = 0 + 5 × 5 = 25 m/s.",
  },
  {
    id: "hn-t-07",
    type: "pg",
    difficulty: "sulit",
    question:
      "Benda A (6 kg) dan B (4 kg) bersentuhan di lantai licin. Benda A didorong dari kiri dengan gaya 20 N sehingga keduanya bergerak bersama. Gaya kontak yang diberikan A kepada B adalah ...",
    options: ["4 N", "8 N", "12 N", "20 N", "24 N"],
    answer: "8 N",
    explanation:
      "Percepatan sistem a = F/(m_A + m_B) = 20/10 = 2 m/s². Gaya kontak yang mendorong B: F_AB = m_B × a = 4 × 2 = 8 N.",
  },
  {
    id: "hn-t-08",
    type: "pg",
    difficulty: "sulit",
    question:
      "Resultan gaya 10 N bekerja pada benda bermassa 2 kg yang mula-mula diam selama 4 sekon. Jarak yang ditempuh benda tersebut adalah ...",
    options: ["10 m", "20 m", "40 m", "80 m", "160 m"],
    answer: "40 m",
    explanation:
      "a = F/m = 10/2 = 5 m/s². Jarak s = v₀t + ½at² = 0 + ½ × 5 × 4² = 40 m.",
  },
  {
    id: "hn-t-09",
    type: "bs",
    difficulty: "sulit",
    question:
      "Pada mesin Atwood dengan katrol licin, percepatan sistem bergantung pada selisih dan jumlah massa kedua benda.",
    answer: "Benar",
    explanation:
      "Rumusnya a = (m₁ − m₂)g / (m₁ + m₂). Jadi percepatan ditentukan oleh selisih massa (pembilang) dan jumlah massa (penyebut).",
  },
  {
    id: "hn-t-10",
    type: "bs",
    difficulty: "sulit",
    question:
      "Tegangan tali lift yang bergerak ke atas dengan percepatan lebih besar daripada tegangan tali ketika lift bergerak dengan kecepatan tetap.",
    answer: "Benar",
    explanation:
      "Saat dipercepat ke atas, T = m(g + a) > mg. Saat kecepatan tetap (a = 0), T = mg.",
  },
  {
    id: "hn-t-11",
    type: "bs",
    difficulty: "sulit",
    question:
      "Jika sebuah benda bergerak melingkar dengan kelajuan tetap, resultan gaya pada benda tersebut nol.",
    answer: "Salah",
    explanation:
      "Kelajuan memang tetap, tetapi arah kecepatan terus berubah. Perubahan arah ini memerlukan gaya ke pusat lingkaran (gaya sentripetal), sehingga resultan gaya tidak nol.",
  },
  {
    id: "hn-t-12",
    type: "bs",
    difficulty: "sulit",
    question:
      "Pada bidang miring licin, percepatan benda yang meluncur menuruni bidang tidak bergantung pada massa benda.",
    answer: "Benar",
    explanation:
      "a = g sin θ, sehingga yang memengaruhi hanya percepatan gravitasi dan sudut kemiringan, bukan massa.",
  },
];
