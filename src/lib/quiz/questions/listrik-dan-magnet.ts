import type { QuizQuestion } from "../types";

export const listrikDanMagnetQuestions: QuizQuestion[] = [
  // ==================== MUDAH ====================
  {
    id: "lm-m-01",
    type: "pg",
    difficulty: "mudah",
    question: "Dua muatan listrik yang sejenis jika didekatkan akan ...",
    options: [
      "tarik-menarik",
      "tolak-menolak",
      "saling menghilang",
      "tidak berinteraksi",
      "berubah warna",
    ],
    answer: "tolak-menolak",
    explanation:
      "Muatan sejenis (positif dengan positif atau negatif dengan negatif) saling tolak-menolak, sedangkan muatan tidak sejenis saling tarik-menarik.",
  },
  {
    id: "lm-m-02",
    type: "pg",
    difficulty: "mudah",
    question: "Alat yang digunakan untuk mengukur kuat arus listrik adalah ...",
    options: [
      "voltmeter",
      "amperemeter",
      "ohmmeter",
      "termometer",
      "barometer",
    ],
    answer: "amperemeter",
    explanation:
      "Amperemeter mengukur kuat arus listrik dan dipasang seri dalam rangkaian. Voltmeter mengukur tegangan dan dipasang paralel.",
  },
  {
    id: "lm-m-03",
    type: "pg",
    difficulty: "mudah",
    question: "Satuan hambatan listrik adalah ...",
    options: ["ampere", "volt", "ohm", "watt", "joule"],
    answer: "ohm",
    explanation: "Hambatan listrik (R) diukur dalam ohm (Ω).",
  },
  {
    id: "lm-m-04",
    type: "pg",
    difficulty: "mudah",
    question:
      "Hubungan antara tegangan, kuat arus, dan hambatan menurut Hukum Ohm adalah ...",
    options: [
      "V = I / R",
      "V = I × R",
      "I = V × R",
      "R = V × I",
      "V = R / I",
    ],
    answer: "V = I × R",
    explanation:
      "Hukum Ohm: V = I × R, dengan V tegangan (volt), I kuat arus (ampere), dan R hambatan (ohm).",
  },
  {
    id: "lm-m-05",
    type: "pg",
    difficulty: "mudah",
    question:
      "Sebuah resistor 10 Ω dialiri arus listrik 2 A. Tegangan pada resistor tersebut adalah ...",
    options: ["0,2 V", "5 V", "12 V", "20 V", "40 V"],
    answer: "20 V",
    explanation: "V = I × R = 2 A × 10 Ω = 20 V.",
  },
  {
    id: "lm-m-06",
    type: "pg",
    difficulty: "mudah",
    question: "Magnet memiliki dua kutub, yaitu ...",
    options: [
      "positif dan negatif",
      "utara dan selatan",
      "timur dan barat",
      "atas dan bawah",
      "panas dan dingin",
    ],
    answer: "utara dan selatan",
    explanation:
      "Setiap magnet memiliki kutub utara dan kutub selatan. Kutub sejenis tolak-menolak, kutub tidak sejenis tarik-menarik.",
  },
  {
    id: "lm-m-07",
    type: "pg",
    difficulty: "mudah",
    question: "Dua kutub magnet yang sejenis jika didekatkan akan ...",
    options: [
      "tarik-menarik",
      "tolak-menolak",
      "diam tidak bereaksi",
      "meleleh",
      "menghilang",
    ],
    answer: "tolak-menolak",
    explanation:
      "Kutub magnet sejenis (utara dengan utara atau selatan dengan selatan) saling tolak-menolak.",
  },
  {
    id: "lm-m-08",
    type: "pg",
    difficulty: "mudah",
    question: "Energi listrik yang digunakan oleh suatu alat listrik dirumuskan ...",
    options: [
      "W = V / I",
      "W = I × R",
      "W = V × I × t",
      "W = m × g × h",
      "W = F × s",
    ],
    answer: "W = V × I × t",
    explanation:
      "Energi listrik W = V × I × t, dengan V tegangan, I kuat arus, dan t waktu (sekon). Satuannya joule.",
  },
  {
    id: "lm-m-09",
    type: "bs",
    difficulty: "mudah",
    question:
      "Arus listrik konvensional mengalir dari potensial tinggi ke potensial rendah pada rangkaian luar.",
    answer: "Benar",
    explanation:
      "Arus konvensional digambarkan mengalir dari kutub positif (potensial tinggi) ke kutub negatif (potensial rendah) melalui rangkaian luar.",
  },
  {
    id: "lm-m-10",
    type: "bs",
    difficulty: "mudah",
    question: "Benda bermuatan negatif memiliki kelebihan elektron.",
    answer: "Benar",
    explanation:
      "Elektron bermuatan negatif. Benda menjadi bermuatan negatif jika kelebihan elektron.",
  },
  {
    id: "lm-m-11",
    type: "bs",
    difficulty: "mudah",
    question:
      "Magnet dapat menarik semua jenis logam, termasuk aluminium dan plastik.",
    answer: "Salah",
    explanation:
      "Magnet hanya menarik kuat bahan ferromagnetik seperti besi, baja, nikel, dan kobalt. Aluminium dan plastik tidak tertarik kuat oleh magnet.",
  },
  {
    id: "lm-m-12",
    type: "bs",
    difficulty: "mudah",
    question: "Rangkaian listrik seri hanya memiliki satu jalur untuk arus listrik.",
    answer: "Benar",
    explanation:
      "Pada rangkaian seri, arus mengalir melalui satu jalur yang sama sehingga kuat arus di setiap komponen sama.",
  },

  // ==================== SEDANG ====================
  {
    id: "lm-s-01",
    type: "pg",
    difficulty: "sedang",
    question:
      "Tiga resistor 2 Ω, 3 Ω, dan 5 Ω disusun seri. Hambatan totalnya adalah ...",
    options: ["0,97 Ω", "1 Ω", "3,33 Ω", "10 Ω", "30 Ω"],
    answer: "10 Ω",
    explanation:
      "Pada rangkaian seri, hambatan total adalah jumlah semua hambatan: R_total = 2 + 3 + 5 = 10 Ω.",
  },
  {
    id: "lm-s-02",
    type: "pg",
    difficulty: "sedang",
    question:
      "Dua resistor 6 Ω dan 3 Ω disusun paralel. Hambatan penggantinya adalah ...",
    options: ["1,5 Ω", "2 Ω", "3 Ω", "4,5 Ω", "9 Ω"],
    answer: "2 Ω",
    explanation:
      "1/Rp = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 → Rp = 2 Ω. Bisa juga Rp = (6 × 3)/(6 + 3) = 2 Ω.",
  },
  {
    id: "lm-s-03",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah lampu dialiri arus 0,5 A pada tegangan 12 V. Daya lampu tersebut adalah ...",
    options: ["3 W", "6 W", "12 W", "24 W", "60 W"],
    answer: "6 W",
    explanation: "P = V × I = 12 V × 0,5 A = 6 W.",
  },
  {
    id: "lm-s-04",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah setrika listrik 220 V memiliki daya 440 W. Kuat arus yang mengalir pada setrika adalah ...",
    options: ["0,5 A", "1 A", "2 A", "4 A", "440 A"],
    answer: "2 A",
    explanation: "I = P / V = 440 W / 220 V = 2 A.",
  },
  {
    id: "lm-s-05",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah lampu 10 W menyala 5 jam setiap hari. Energi listrik yang digunakan lampu selama 30 hari adalah ...",
    options: ["0,15 kWh", "1,5 kWh", "15 kWh", "150 kWh", "1.500 kWh"],
    answer: "1,5 kWh",
    explanation:
      "Energi = P × t = 10 W × 5 jam × 30 hari = 1.500 Wh = 1,5 kWh.",
  },
  {
    id: "lm-s-06",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah kawat penghantar berhambatan 20 Ω dialiri arus 0,5 A selama 2 menit. Energi kalor yang dihasilkan adalah ...",
    options: ["60 J", "300 J", "600 J", "1.200 J", "2.400 J"],
    answer: "600 J",
    explanation:
      "t = 2 menit = 120 s. W = I² R t = (0,5)² × 20 × 120 = 0,25 × 20 × 120 = 600 J.",
  },
  {
    id: "lm-s-07",
    type: "pg",
    difficulty: "sedang",
    question:
      "Arah garis-garis gaya magnet di sekitar kawat lurus berarus listrik dapat ditentukan dengan ...",
    options: [
      "aturan tangan kanan",
      "hukum Pascal",
      "hukum Archimedes",
      "hukum Boyle",
      "hukum Snellius",
    ],
    answer: "aturan tangan kanan",
    explanation:
      "Aturan tangan kanan: jika ibu jari menunjukkan arah arus, arah lipatan jari-jari menunjukkan arah garis gaya magnet.",
  },
  {
    id: "lm-s-08",
    type: "pg",
    difficulty: "sedang",
    question:
      "Gaya gerak listrik (GGL) induksi dapat timbul pada sebuah kumparan jika ...",
    options: [
      "kumparan diam di dalam medan magnet yang seragam",
      "jumlah garis medan magnet yang menembus kumparan berubah terhadap waktu",
      "kumparan tidak memiliki lilitan",
      "arus listrik mengalir tanpa medan magnet",
      "kumparan terbuat dari plastik",
    ],
    answer:
      "jumlah garis medan magnet yang menembus kumparan berubah terhadap waktu",
    explanation:
      "Menurut Hukum Faraday, GGL induksi timbul jika fluks magnet (jumlah garis medan magnet) yang menembus kumparan berubah terhadap waktu.",
  },
  {
    id: "lm-s-09",
    type: "bs",
    difficulty: "sedang",
    question: "Pada rangkaian paralel, tegangan pada setiap cabang sama besar.",
    answer: "Benar",
    explanation:
      "Semua cabang rangkaian paralel terhubung ke dua titik yang sama, sehingga tegangannya sama.",
  },
  {
    id: "lm-s-10",
    type: "bs",
    difficulty: "sedang",
    question:
      "Semakin besar hambatan suatu rangkaian pada tegangan tetap, semakin kecil arus yang mengalir.",
    answer: "Benar",
    explanation:
      "Menurut Hukum Ohm, I = V/R. Pada V tetap, I berbanding terbalik dengan R.",
  },
  {
    id: "lm-s-11",
    type: "bs",
    difficulty: "sedang",
    question:
      "Trafo step-up digunakan untuk menaikkan tegangan listrik bolak-balik.",
    answer: "Benar",
    explanation:
      "Trafo step-up memiliki jumlah lilitan sekunder lebih banyak daripada lilitan primer sehingga menaikkan tegangan AC.",
  },
  {
    id: "lm-s-12",
    type: "bs",
    difficulty: "sedang",
    question:
      "Daya listrik 100 W yang digunakan selama 1 jam sama dengan energi 100 Wh.",
    answer: "Benar",
    explanation:
      "Energi = daya × waktu = 100 W × 1 jam = 100 Wh = 0,1 kWh.",
  },

  // ==================== SULIT ====================
  {
    id: "lm-t-01",
    type: "pg",
    difficulty: "sulit",
    question:
      "Dua resistor 4 Ω dan 6 Ω disusun paralel, lalu dirangkai seri dengan resistor 5 Ω. Jika tegangan sumber 12 V, kuat arus total rangkaian adalah ...",
    options: ["0,62 A", "1,0 A", "1,62 A", "2,4 A", "2,5 A"],
    answer: "1,62 A",
    explanation:
      "Hambatan paralel: (4 × 6)/(4 + 6) = 2,4 Ω. Hambatan total = 2,4 + 5 = 7,4 Ω. Arus total I = V/R = 12/7,4 ≈ 1,62 A.",
  },
  {
    id: "lm-t-02",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah lampu bertuliskan 60 W/220 V dipasang pada tegangan 110 V. Jika hambatan lampu dianggap tetap, daya lampu tersebut menjadi ...",
    options: ["7,5 W", "15 W", "30 W", "60 W", "120 W"],
    answer: "15 W",
    explanation:
      "Hambatan lampu R = V²/P. Daya sebanding dengan kuadrat tegangan (P = V²/R). Karena tegangan menjadi setengahnya, daya menjadi (1/2)² × 60 W = 15 W.",
  },
  {
    id: "lm-t-03",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah penghantar berhambatan 10 Ω dialiri arus 3 A selama 2 menit. Kalor yang timbul pada penghantar tersebut adalah ...",
    options: ["1.080 J", "5.400 J", "10.800 J", "21.600 J", "64.800 J"],
    answer: "10.800 J",
    explanation:
      "t = 2 menit = 120 s. Q = I² R t = 3² × 10 × 120 = 9 × 10 × 120 = 10.800 J.",
  },
  {
    id: "lm-t-04",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah trafo memiliki 200 lilitan primer dan 50 lilitan sekunder. Jika tegangan primernya 220 V, tegangan sekundernya adalah ...",
    options: ["27,5 V", "55 V", "110 V", "440 V", "880 V"],
    answer: "55 V",
    explanation:
      "V_s / V_p = N_s / N_p → V_s = (50/200) × 220 = 55 V.",
  },
  {
    id: "lm-t-05",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah trafo memiliki daya masukan 100 W dan tegangan sekunder 20 V. Jika kuat arus sekundernya 4 A, efisiensi trafo tersebut adalah ...",
    options: ["20%", "50%", "80%", "100%", "125%"],
    answer: "80%",
    explanation:
      "Daya keluaran P_out = V_s × I_s = 20 × 4 = 80 W. Efisiensi η = (P_out / P_in) × 100% = (80/100) × 100% = 80%.",
  },
  {
    id: "lm-t-06",
    type: "pg",
    difficulty: "sulit",
    question:
      "Dua muatan listrik masing-masing 2 μC dan 3 μC terpisah sejauh 3 cm. Besar gaya Coulomb antara kedua muatan tersebut adalah ... (k = 9 × 10⁹ N·m²/C²)",
    options: ["6 N", "20 N", "60 N", "180 N", "600 N"],
    answer: "60 N",
    explanation:
      "F = k q₁ q₂ / r² = 9 × 10⁹ × (2 × 10⁻⁶)(3 × 10⁻⁶) / (0,03)² = 5,4 × 10⁻² / 9 × 10⁻⁴ = 60 N.",
  },
  {
    id: "lm-t-07",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah kawat lurus panjang dialiri arus listrik 5 A. Induksi magnet di titik yang berjarak 10 cm dari kawat adalah ... (μ₀ = 4π × 10⁻⁷ Wb/A·m)",
    options: [
      "1 × 10⁻⁷ T",
      "1 × 10⁻⁶ T",
      "1 × 10⁻⁵ T",
      "2 × 10⁻⁵ T",
      "1 × 10⁻⁴ T",
    ],
    answer: "1 × 10⁻⁵ T",
    explanation:
      "B = μ₀ I / (2π r) = (4π × 10⁻⁷ × 5) / (2π × 0,1) = (2 × 10⁻⁷ × 5) / 0,1 = 1 × 10⁻⁵ T.",
  },
  {
    id: "lm-t-08",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah kumparan memiliki 500 lilitan. Dalam waktu 0,01 s, fluks magnet yang menembus kumparan berubah dari 0,02 Wb menjadi 0,01 Wb. Besar GGL induksi rata-rata yang timbul adalah ...",
    options: ["0,5 V", "5 V", "50 V", "500 V", "5.000 V"],
    answer: "500 V",
    explanation:
      "ε = N ΔΦ/Δt = 500 × (0,02 − 0,01) / 0,01 = 500 × 1 = 500 V.",
  },
  {
    id: "lm-t-09",
    type: "bs",
    difficulty: "sulit",
    question:
      "Pada rangkaian seri, kuat arus yang melalui setiap resistor sama besar.",
    answer: "Benar",
    explanation:
      "Karena hanya ada satu jalur, muatan yang mengalir per sekon di setiap resistor sama.",
  },
  {
    id: "lm-t-10",
    type: "bs",
    difficulty: "sulit",
    question:
      "Jika kuat arus listrik dijadikan dua kali lipat pada hambatan yang sama, energi kalor yang dihasilkan menjadi dua kali lipat.",
    answer: "Salah",
    explanation:
      "Energi kalor W = I² R t sebanding dengan kuadrat arus. Jika arus dua kali lipat, energi kalor menjadi empat kali lipat.",
  },
  {
    id: "lm-t-11",
    type: "bs",
    difficulty: "sulit",
    question: "Efisiensi trafo nyata selalu 100%.",
    answer: "Salah",
    explanation:
      "Trafo nyata mengalami kehilangan energi, misalnya menjadi panas pada kumparan dan inti besi, sehingga efisiensinya kurang dari 100%.",
  },
  {
    id: "lm-t-12",
    type: "bs",
    difficulty: "sulit",
    question:
      "Gaya Lorentz bekerja pada kawat berarus listrik yang berada di dalam medan magnet.",
    answer: "Benar",
    explanation:
      "Gaya Lorentz pada kawat berarus: F = B I L sin θ. Gaya ini tegak lurus terhadap arah arus dan arah medan magnet.",
  },
];
