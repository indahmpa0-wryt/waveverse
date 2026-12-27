import type { QuizQuestion } from "../types";

export const getaranDanGelombangQuestions: QuizQuestion[] = [
  // ==================== MUDAH ====================
  {
    id: "gg-m-01",
    type: "pg",
    difficulty: "mudah",
    question:
      "Satu getaran penuh pada ayunan bandul sederhana adalah gerakan bandul dari ...",
    options: [
      "titik seimbang ke kiri lalu kembali ke titik seimbang",
      "titik seimbang ke kiri, ke kanan, lalu kembali ke titik seimbang",
      "titik kiri ke titik kanan saja",
      "titik seimbang ke kanan lalu berhenti",
      "titik kiri ke titik seimbang lalu berhenti",
    ],
    answer: "titik seimbang ke kiri, ke kanan, lalu kembali ke titik seimbang",
    explanation:
      "Satu getaran penuh adalah satu siklus lengkap: dari titik seimbang ke satu sisi, ke sisi lainnya, lalu kembali ke titik seimbang.",
  },
  {
    id: "gg-m-02",
    type: "pg",
    difficulty: "mudah",
    question:
      "Sebuah bandul bergetar 60 kali dalam 30 sekon. Periode getaran bandul tersebut adalah ...",
    options: ["0,25 s", "0,5 s", "1 s", "2 s", "30 s"],
    answer: "0,5 s",
    explanation:
      "Periode adalah waktu untuk satu getaran: T = t / n = 30 s / 60 = 0,5 s.",
  },
  {
    id: "gg-m-03",
    type: "pg",
    difficulty: "mudah",
    question: "Frekuensi suatu getaran didefinisikan sebagai ...",
    options: [
      "jumlah getaran dalam satu sekon",
      "waktu yang diperlukan untuk satu getaran",
      "simpangan terjauh dari titik seimbang",
      "jarak antara dua puncak gelombang",
      "cepat rambat gelombang di dalam medium",
    ],
    answer: "jumlah getaran dalam satu sekon",
    explanation:
      "Frekuensi (f) adalah banyaknya getaran setiap sekon, dengan satuan hertz (Hz).",
  },
  {
    id: "gg-m-04",
    type: "pg",
    difficulty: "mudah",
    question:
      "Gelombang yang arah getarannya tegak lurus terhadap arah rambatnya disebut gelombang ...",
    options: [
      "longitudinal",
      "transversal",
      "mekanik",
      "elektromagnetik",
      "stasioner",
    ],
    answer: "transversal",
    explanation:
      "Pada gelombang transversal, partikel medium bergetar tegak lurus terhadap arah rambat gelombang, seperti gelombang pada tali.",
  },
  {
    id: "gg-m-05",
    type: "pg",
    difficulty: "mudah",
    question: "Jarak antara dua puncak gelombang yang berdekatan disebut ...",
    options: [
      "amplitudo",
      "periode",
      "panjang gelombang",
      "frekuensi",
      "cepat rambat",
    ],
    answer: "panjang gelombang",
    explanation:
      "Panjang gelombang (λ) adalah jarak antara dua puncak berdekatan atau dua lembah berdekatan.",
  },
  {
    id: "gg-m-06",
    type: "pg",
    difficulty: "mudah",
    question:
      "Sebuah gelombang memiliki panjang gelombang 2 m dan frekuensi 4 Hz. Cepat rambat gelombang tersebut adalah ...",
    options: ["0,5 m/s", "2 m/s", "4 m/s", "8 m/s", "16 m/s"],
    answer: "8 m/s",
    explanation:
      "Cepat rambat gelombang dihitung dengan v = λ × f = 2 m × 4 Hz = 8 m/s.",
  },
  {
    id: "gg-m-07",
    type: "pg",
    difficulty: "mudah",
    question: "Simpangan terjauh suatu getaran dari titik seimbang disebut ...",
    options: [
      "amplitudo",
      "periode",
      "frekuensi",
      "panjang gelombang",
      "fase",
    ],
    answer: "amplitudo",
    explanation:
      "Amplitudo adalah simpangan maksimum atau simpangan terjauh dari titik seimbang.",
  },
  {
    id: "gg-m-08",
    type: "pg",
    difficulty: "mudah",
    question: "Gelombang bunyi yang merambat di udara termasuk gelombang ...",
    options: [
      "transversal",
      "longitudinal",
      "elektromagnetik",
      "cahaya",
      "permukaan",
    ],
    answer: "longitudinal",
    explanation:
      "Partikel udara bergetar sejajar dengan arah rambat bunyi, sehingga bunyi di udara termasuk gelombang longitudinal.",
  },
  {
    id: "gg-m-09",
    type: "bs",
    difficulty: "mudah",
    question:
      "Semakin besar frekuensi getaran, semakin kecil periode getarannya.",
    answer: "Benar",
    explanation:
      "Frekuensi dan periode berbanding terbalik: f = 1/T. Jika frekuensi besar, periode menjadi kecil.",
  },
  {
    id: "gg-m-10",
    type: "bs",
    difficulty: "mudah",
    question:
      "Gelombang pada tali termasuk gelombang mekanik yang memerlukan medium untuk merambat.",
    answer: "Benar",
    explanation:
      "Gelombang mekanik seperti gelombang tali memerlukan medium. Berbeda dengan gelombang elektromagnetik yang dapat merambat di ruang hampa.",
  },
  {
    id: "gg-m-11",
    type: "bs",
    difficulty: "mudah",
    question:
      "Panjang gelombang sama dengan jarak antara dua lembah gelombang yang berdekatan.",
    answer: "Benar",
    explanation:
      "Satu panjang gelombang transversal terdiri atas satu puncak dan satu lembah, sehingga jarak dua lembah berdekatan sama dengan panjang gelombang.",
  },
  {
    id: "gg-m-12",
    type: "bs",
    difficulty: "mudah",
    question: "Satuan frekuensi dalam SI adalah sekon.",
    answer: "Salah",
    explanation:
      "Satuan frekuensi adalah hertz (Hz), yang berarti satu getaran per sekon. Sekon adalah satuan waktu dan periode.",
  },

  // ==================== SEDANG ====================
  {
    id: "gg-s-01",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah pegas bergetar 120 kali dalam 1 menit. Frekuensi getaran pegas tersebut adalah ...",
    options: ["0,5 Hz", "1 Hz", "2 Hz", "60 Hz", "120 Hz"],
    answer: "2 Hz",
    explanation:
      "1 menit = 60 s, sehingga f = n / t = 120 / 60 s = 2 Hz.",
  },
  {
    id: "gg-s-02",
    type: "pg",
    difficulty: "sedang",
    question: "Resonansi terjadi ketika ...",
    options: [
      "benda bergetar sangat cepat lalu berhenti sendiri",
      "frekuensi getaran yang diberikan sama dengan frekuensi alami benda",
      "amplitudo getaran selalu bernilai nol",
      "gelombang merambat tanpa memerlukan medium",
      "periode getaran menjadi tidak terhingga",
    ],
    answer: "frekuensi getaran yang diberikan sama dengan frekuensi alami benda",
    explanation:
      "Resonansi adalah peristiwa ikut bergetarnya suatu benda karena frekuensi getaran dari luar sama dengan frekuensi alaminya, sehingga amplitudo membesar.",
  },
  {
    id: "gg-s-03",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah gelombang transversal memiliki 3 puncak dan 2 lembah yang berurutan dalam jarak 60 cm. Panjang gelombang tersebut adalah ...",
    options: ["15 cm", "20 cm", "30 cm", "60 cm", "120 cm"],
    answer: "30 cm",
    explanation:
      "Jarak dari puncak pertama ke puncak ketiga sama dengan 2 panjang gelombang. Jadi, 2λ = 60 cm dan λ = 30 cm.",
  },
  {
    id: "gg-s-04",
    type: "pg",
    difficulty: "sedang",
    question:
      "Gelombang permukaan air merambat dengan cepat rambat 1,5 m/s. Jika frekuensinya 3 Hz, panjang gelombangnya adalah ...",
    options: ["0,25 m", "0,5 m", "2 m", "4,5 m", "5 m"],
    answer: "0,5 m",
    explanation: "Gunakan λ = v / f = 1,5 m/s ÷ 3 Hz = 0,5 m.",
  },
  {
    id: "gg-s-05",
    type: "pg",
    difficulty: "sedang",
    question:
      "Peristiwa pembelokan arah gelombang ketika melewati celah yang sempit disebut ...",
    options: [
      "refleksi",
      "refraksi",
      "difraksi",
      "dispersi",
      "interferensi",
    ],
    answer: "difraksi",
    explanation:
      "Difraksi adalah pembelokan atau penyebaran gelombang saat melewati celah sempit atau tepi penghalang.",
  },
  {
    id: "gg-s-06",
    type: "pg",
    difficulty: "sedang",
    question:
      "Dua gelombang dengan frekuensi sama bertemu dan saling menguatkan atau melemahkan. Peristiwa ini disebut ...",
    options: [
      "polarisasi",
      "interferensi",
      "difraksi",
      "resonansi",
      "pemantulan",
    ],
    answer: "interferensi",
    explanation:
      "Interferensi adalah perpaduan dua gelombang atau lebih. Hasilnya bisa saling menguatkan (konstruktif) atau melemahkan (destruktif).",
  },
  {
    id: "gg-s-07",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah gelombang memiliki periode 0,02 s. Frekuensi gelombang tersebut adalah ...",
    options: ["0,02 Hz", "0,2 Hz", "20 Hz", "50 Hz", "200 Hz"],
    answer: "50 Hz",
    explanation:
      "Frekuensi adalah kebalikan periode: f = 1 / T = 1 / 0,02 s = 50 Hz.",
  },
  {
    id: "gg-s-08",
    type: "pg",
    difficulty: "sedang",
    question: "Gelombang stasioner (gelombang berdiri) terbentuk dari ...",
    options: [
      "dua gelombang searah yang saling menguatkan",
      "dua gelombang berlawanan arah dengan frekuensi dan amplitudo sama",
      "satu gelombang yang berhenti di tengah medium",
      "gelombang yang hanya merambat di ruang hampa",
      "getaran yang tidak memiliki simpul maupun perut",
    ],
    answer:
      "dua gelombang berlawanan arah dengan frekuensi dan amplitudo sama",
    explanation:
      "Gelombang stasioner terbentuk dari superposisi dua gelombang berjalan yang berlawanan arah dengan frekuensi dan amplitudo sama.",
  },
  {
    id: "gg-s-09",
    type: "bs",
    difficulty: "sedang",
    question: "Jika periode sebuah getaran 0,5 s, maka frekuensinya 2 Hz.",
    answer: "Benar",
    explanation: "f = 1/T = 1/0,5 s = 2 Hz.",
  },
  {
    id: "gg-s-10",
    type: "bs",
    difficulty: "sedang",
    question:
      "Cepat rambat gelombang dapat dihitung dengan membagi panjang gelombang dengan frekuensi.",
    answer: "Salah",
    explanation:
      "Rumus yang benar adalah v = λ × f (panjang gelombang dikali frekuensi), bukan dibagi.",
  },
  {
    id: "gg-s-11",
    type: "bs",
    difficulty: "sedang",
    question:
      "Bunyi memerlukan medium untuk merambat sehingga tidak dapat merambat di ruang hampa.",
    answer: "Benar",
    explanation:
      "Bunyi adalah gelombang mekanik. Tanpa partikel medium, tidak ada yang bergetar untuk meneruskan bunyi.",
  },
  {
    id: "gg-s-12",
    type: "bs",
    difficulty: "sedang",
    question:
      "Dalam satu panjang gelombang transversal terdapat satu puncak dan satu lembah.",
    answer: "Benar",
    explanation:
      "Satu siklus gelombang transversal terdiri atas satu puncak dan satu lembah.",
  },

  // ==================== SULIT ====================
  {
    id: "gg-t-01",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah gelombang berjalan memiliki persamaan y = 0,2 sin (4πt − 0,5πx), dengan y dan x dalam meter serta t dalam sekon. Cepat rambat gelombang tersebut adalah ...",
    options: ["0,125 m/s", "2 m/s", "4 m/s", "8 m/s", "16 m/s"],
    answer: "8 m/s",
    explanation:
      "Dari persamaan, ω = 4π sehingga f = ω/(2π) = 2 Hz, dan k = 0,5π sehingga λ = 2π/k = 4 m. Maka v = λf = 4 × 2 = 8 m/s.",
  },
  {
    id: "gg-t-02",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah gelombang stasioner pada tali memiliki persamaan y = 0,4 sin (0,2πx) cos (10πt), dengan x dalam meter dan t dalam sekon. Panjang gelombangnya adalah ...",
    options: ["0,2 m", "0,4 m", "5 m", "10 m", "20 m"],
    answer: "10 m",
    explanation:
      "Dari bentuk y = 2A sin(kx) cos(ωt), nilai k = 0,2π. Panjang gelombang λ = 2π/k = 2π/0,2π = 10 m.",
  },
  {
    id: "gg-t-03",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah sumber bergetar dengan frekuensi 20 Hz dan menghasilkan gelombang yang merambat dengan cepat rambat 8 m/s. Jarak yang ditempuh gelombang dalam 5 sekon adalah ...",
    options: ["8 m", "16 m", "32 m", "40 m", "160 m"],
    answer: "40 m",
    explanation:
      "Jarak tempuh gelombang s = v × t = 8 m/s × 5 s = 40 m. Frekuensi tidak diperlukan untuk perhitungan ini.",
  },
  {
    id: "gg-t-04",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah bandul sederhana memiliki panjang tali 1 m. Jika percepatan gravitasi g = π² ≈ 9,8 m/s², periode bandul tersebut adalah ...",
    options: ["0,5 s", "1 s", "2 s", "3,14 s", "6,28 s"],
    answer: "2 s",
    explanation:
      "T = 2π√(L/g) = 2π√(1/π²) = 2π/π = 2 s.",
  },
  {
    id: "gg-t-05",
    type: "pg",
    difficulty: "sulit",
    question:
      "Gelombang merambat dari medium A ke medium B. Frekuensinya tetap, tetapi cepat rambat di medium B menjadi dua kali cepat rambat di medium A. Panjang gelombang di medium B menjadi ...",
    options: [
      "seperempat kali di medium A",
      "setengah kali di medium A",
      "sama dengan di medium A",
      "dua kali di medium A",
      "empat kali di medium A",
    ],
    answer: "dua kali di medium A",
    explanation:
      "Karena v = λf dan f tetap, λ sebanding dengan v. Jika v menjadi dua kali, panjang gelombang juga menjadi dua kali.",
  },
  {
    id: "gg-t-06",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sudut fase gelombang y = 0,1 sin (2πt − πx/3) pada x = 2 m dan t = 1 s adalah ...",
    options: [
      "π/3 rad",
      "2π/3 rad",
      "π rad",
      "4π/3 rad",
      "5π/3 rad",
    ],
    answer: "4π/3 rad",
    explanation:
      "Sudut fase θ = 2πt − πx/3 = 2π(1) − π(2)/3 = 2π − 2π/3 = 4π/3 rad.",
  },
  {
    id: "gg-t-07",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah gelombang transversal memiliki amplitudo 4 cm dan frekuensi 5 Hz. Kecepatan maksimum partikel medium yang dilalui gelombang adalah ...",
    options: ["0,2π m/s", "0,4π m/s", "4π m/s", "20π m/s", "40π m/s"],
    answer: "0,4π m/s",
    explanation:
      "Kecepatan maksimum partikel v_maks = ωA = 2πfA = 2π × 5 × 0,04 m = 0,4π m/s ≈ 1,26 m/s.",
  },
  {
    id: "gg-t-08",
    type: "pg",
    difficulty: "sulit",
    question:
      "Dawai sepanjang 60 cm digetarkan sehingga terbentuk gelombang stasioner dengan 4 perut. Panjang gelombang pada dawai tersebut adalah ...",
    options: ["15 cm", "20 cm", "30 cm", "60 cm", "120 cm"],
    answer: "30 cm",
    explanation:
      "Satu perut panjangnya setengah panjang gelombang (λ/2). Empat perut berarti 4 × λ/2 = 2λ = 60 cm, sehingga λ = 30 cm.",
  },
  {
    id: "gg-t-09",
    type: "bs",
    difficulty: "sulit",
    question:
      "Pada gelombang berjalan, partikel medium hanya bergetar di sekitar posisi seimbang dan tidak ikut berpindah bersama gelombang.",
    answer: "Benar",
    explanation:
      "Yang merambat pada gelombang mekanik adalah energi, bukan partikel mediumnya. Partikel hanya bergetar di sekitar posisi seimbang.",
  },
  {
    id: "gg-t-10",
    type: "bs",
    difficulty: "sulit",
    question:
      "Jika panjang gelombang diperkecil menjadi setengahnya pada frekuensi yang sama, cepat rambat gelombang menjadi dua kali lipat.",
    answer: "Salah",
    explanation:
      "Karena v = λf, jika λ menjadi setengah dan f tetap, cepat rambat justru menjadi setengahnya.",
  },
  {
    id: "gg-t-11",
    type: "bs",
    difficulty: "sulit",
    question:
      "Jarak antara simpul dan perut terdekat pada gelombang stasioner adalah seperempat panjang gelombang.",
    answer: "Benar",
    explanation:
      "Simpul dan perut berurutan berjarak λ/4, sedangkan jarak dua simpul atau dua perut berdekatan adalah λ/2.",
  },
  {
    id: "gg-t-12",
    type: "bs",
    difficulty: "sulit",
    question:
      "Resonansi dapat terjadi pada dua benda yang memiliki frekuensi alami yang sama.",
    answer: "Benar",
    explanation:
      "Benda akan bergetar dengan amplitudo besar ketika digetarkan pada frekuensi yang sama dengan frekuensi alaminya.",
  },
];
