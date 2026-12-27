import type { QuizQuestion } from "../types";

export const bunyiQuestions: QuizQuestion[] = [
  // ==================== MUDAH ====================
  {
    id: "by-m-01",
    type: "pg",
    difficulty: "mudah",
    question: "Bunyi termasuk gelombang ...",
    options: [
      "transversal",
      "longitudinal",
      "elektromagnetik",
      "cahaya",
      "permukaan",
    ],
    answer: "longitudinal",
    explanation:
      "Bunyi merambat melalui rapatan dan regangan partikel medium, sehingga termasuk gelombang longitudinal.",
  },
  {
    id: "by-m-02",
    type: "pg",
    difficulty: "mudah",
    question: "Bunyi paling cepat merambat melalui ...",
    options: ["udara", "air", "ruang hampa", "zat padat", "gas"],
    answer: "zat padat",
    explanation:
      "Semakin rapat dan elastis medium, semakin cepat bunyi merambat. Karena itu bunyi paling cepat merambat di zat padat.",
  },
  {
    id: "by-m-03",
    type: "pg",
    difficulty: "mudah",
    question: "Bunyi yang frekuensinya lebih dari 20.000 Hz disebut ...",
    options: ["infrasonik", "audiosonik", "ultrasonik", "desibel", "resonansi"],
    answer: "ultrasonik",
    explanation:
      "Bunyi ultrasonik memiliki frekuensi di atas 20.000 Hz, misalnya digunakan pada USG dan sonar.",
  },
  {
    id: "by-m-04",
    type: "pg",
    difficulty: "mudah",
    question:
      "Bunyi yang dapat didengar oleh telinga manusia normal memiliki frekuensi ...",
    options: [
      "0–20 Hz",
      "20–20.000 Hz",
      "20.000–40.000 Hz",
      "1–100 Hz",
      "100–1.000 Hz",
    ],
    answer: "20–20.000 Hz",
    explanation:
      "Daerah pendengaran manusia (audiosonik) berkisar antara 20 Hz sampai 20.000 Hz.",
  },
  {
    id: "by-m-05",
    type: "pg",
    difficulty: "mudah",
    question: "Bunyi pantul yang terdengar setelah bunyi asli selesai disebut ...",
    options: ["gaung", "gema", "resonansi", "interferensi", "dispersi"],
    answer: "gema",
    explanation:
      "Gema terdengar setelah bunyi asli selesai karena jarak pemantul cukup jauh. Jika terdengar bersamaan dengan bunyi asli, disebut gaung.",
  },
  {
    id: "by-m-06",
    type: "pg",
    difficulty: "mudah",
    question: "Bunyi tidak dapat merambat melalui ...",
    options: ["udara", "air", "besi", "ruang hampa", "kayu"],
    answer: "ruang hampa",
    explanation:
      "Bunyi memerlukan medium untuk merambat. Di ruang hampa tidak ada partikel medium yang dapat bergetar.",
  },
  {
    id: "by-m-07",
    type: "pg",
    difficulty: "mudah",
    question: "Tinggi rendahnya bunyi ditentukan oleh ...",
    options: [
      "amplitudo",
      "frekuensi",
      "cepat rambat",
      "jenis medium",
      "jarak sumber bunyi",
    ],
    answer: "frekuensi",
    explanation:
      "Bunyi bernada tinggi memiliki frekuensi besar, sedangkan bunyi bernada rendah memiliki frekuensi kecil. Amplitudo menentukan kuat lemahnya bunyi.",
  },
  {
    id: "by-m-08",
    type: "pg",
    difficulty: "mudah",
    question:
      "Satuan yang digunakan untuk menyatakan tingkat kebisingan bunyi adalah ...",
    options: ["hertz", "desibel", "meter", "watt", "newton"],
    answer: "desibel",
    explanation:
      "Taraf intensitas bunyi atau tingkat kebisingan diukur dalam desibel (dB).",
  },
  {
    id: "by-m-09",
    type: "bs",
    difficulty: "mudah",
    question: "Bunyi dapat merambat melalui zat cair.",
    answer: "Benar",
    explanation:
      "Zat cair, seperti air, dapat meneruskan getaran bunyi. Cepat rambat bunyi di air sekitar 1.500 m/s.",
  },
  {
    id: "by-m-10",
    type: "bs",
    difficulty: "mudah",
    question:
      "Semakin besar amplitudo bunyi, semakin kuat bunyi yang terdengar.",
    answer: "Benar",
    explanation:
      "Amplitudo berhubungan dengan kuat lemahnya (intensitas) bunyi.",
  },
  {
    id: "by-m-11",
    type: "bs",
    difficulty: "mudah",
    question:
      "Gema terjadi karena bunyi dipantulkan oleh permukaan yang jauh dari sumber bunyi.",
    answer: "Benar",
    explanation:
      "Karena jarak pemantul cukup jauh, bunyi pantul tiba setelah bunyi asli selesai sehingga terdengar sebagai gema.",
  },
  {
    id: "by-m-12",
    type: "bs",
    difficulty: "mudah",
    question:
      "Cepat rambat bunyi di udara sama dengan cepat rambat bunyi di air.",
    answer: "Salah",
    explanation:
      "Cepat rambat bunyi di udara sekitar 340 m/s, sedangkan di air sekitar 1.500 m/s. Bunyi lebih cepat merambat di zat cair.",
  },

  // ==================== SEDANG ====================
  {
    id: "by-s-01",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah sumber bunyi menghasilkan frekuensi 680 Hz. Jika cepat rambat bunyi di udara 340 m/s, panjang gelombang bunyi tersebut adalah ...",
    options: ["0,25 m", "0,5 m", "1 m", "2 m", "340 m"],
    answer: "0,5 m",
    explanation: "λ = v / f = 340 m/s ÷ 680 Hz = 0,5 m.",
  },
  {
    id: "by-s-02",
    type: "pg",
    difficulty: "sedang",
    question:
      "Bunyi dipancarkan dari kapal ke dasar laut dan pantulannya diterima kembali setelah 4 sekon. Jika cepat rambat bunyi di air 1.500 m/s, kedalaman dasar laut tersebut adalah ...",
    options: ["1.500 m", "3.000 m", "4.500 m", "6.000 m", "12.000 m"],
    answer: "3.000 m",
    explanation:
      "Bunyi menempuh jarak pulang-pergi, sehingga s = v × t / 2 = 1.500 × 4 / 2 = 3.000 m.",
  },
  {
    id: "by-s-03",
    type: "pg",
    difficulty: "sedang",
    question: "Resonansi pada kolom udara terjadi ketika panjang kolom udara ...",
    options: [
      "selalu lebih pendek daripada sumber bunyi",
      "sama dengan 1/4 λ, 3/4 λ, dan seterusnya",
      "selalu sama dengan satu panjang gelombang penuh",
      "tidak bergantung pada panjang gelombang bunyi",
      "diisi dengan zat padat",
    ],
    answer: "sama dengan 1/4 λ, 3/4 λ, dan seterusnya",
    explanation:
      "Kolom udara beresonansi ketika panjangnya memenuhi L = (2n − 1)λ/4, yaitu 1/4 λ, 3/4 λ, 5/4 λ, dan seterusnya.",
  },
  {
    id: "by-s-04",
    type: "pg",
    difficulty: "sedang",
    question: "Intensitas bunyi didefinisikan sebagai ...",
    options: [
      "daya bunyi per satuan luas yang tegak lurus arah rambat",
      "banyaknya getaran setiap sekon",
      "jarak sumber bunyi ke pendengar",
      "tinggi rendahnya bunyi yang terdengar",
      "waktu yang diperlukan bunyi untuk merambat",
    ],
    answer: "daya bunyi per satuan luas yang tegak lurus arah rambat",
    explanation:
      "Intensitas bunyi (I) adalah daya bunyi per satuan luas, I = P/A, dengan satuan W/m².",
  },
  {
    id: "by-s-05",
    type: "pg",
    difficulty: "sedang",
    question: "Cara yang paling tepat untuk mengurangi gaung di dalam ruangan adalah ...",
    options: [
      "memperbesar volume ruangan",
      "melapisi dinding dengan bahan penyerap bunyi",
      "menambah jumlah sumber bunyi",
      "memperbesar frekuensi bunyi",
      "mengosongkan udara di dalam ruangan",
    ],
    answer: "melapisi dinding dengan bahan penyerap bunyi",
    explanation:
      "Bahan penyerap bunyi seperti karpet, gabus, atau panel akustik mengurangi bunyi pantul sehingga gaung berkurang.",
  },
  {
    id: "by-s-06",
    type: "pg",
    difficulty: "sedang",
    question:
      "Taraf intensitas bunyi 10 dB berarti intensitas bunyi tersebut ... kali intensitas ambang pendengaran (I₀ = 10⁻¹² W/m²).",
    options: ["0,1", "1", "10", "100", "1.000"],
    answer: "10",
    explanation:
      "TI = 10 log (I/I₀). Untuk TI = 10 dB: 10 = 10 log (I/I₀) sehingga log (I/I₀) = 1 dan I = 10 I₀.",
  },
  {
    id: "by-s-07",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah pesawat terbang mendekati pengamat dengan kecepatan tinggi. Frekuensi bunyi yang didengar pengamat menjadi ...",
    options: [
      "lebih rendah daripada frekuensi sumber",
      "lebih tinggi daripada frekuensi sumber",
      "sama dengan frekuensi sumber",
      "nol",
      "tidak terdengar sama sekali",
    ],
    answer: "lebih tinggi daripada frekuensi sumber",
    explanation:
      "Menurut efek Doppler, saat sumber mendekati pengamat, frekuensi bunyi yang terdengar menjadi lebih tinggi.",
  },
  {
    id: "by-s-08",
    type: "pg",
    difficulty: "sedang",
    question: "Lumba-lumba memancarkan bunyi ultrasonik untuk ...",
    options: [
      "berkomunikasi dengan manusia",
      "menentukan lokasi mangsa melalui pantulan bunyi",
      "mengukur suhu air laut",
      "menyerap oksigen dari air",
      "mengurangi kebisingan di laut",
    ],
    answer: "menentukan lokasi mangsa melalui pantulan bunyi",
    explanation:
      "Lumba-lumba menggunakan ekolokasi: memancarkan ultrasonik lalu mendengarkan pantulannya untuk mengetahui letak benda di sekitarnya.",
  },
  {
    id: "by-s-09",
    type: "bs",
    difficulty: "sedang",
    question:
      "Bunyi termasuk gelombang mekanik karena memerlukan medium untuk merambat.",
    answer: "Benar",
    explanation:
      "Bunyi dihasilkan oleh benda yang bergetar dan merambat melalui partikel medium, sehingga termasuk gelombang mekanik.",
  },
  {
    id: "by-s-10",
    type: "bs",
    difficulty: "sedang",
    question:
      "Semakin rapat medium, semakin lambat bunyi merambat di dalamnya.",
    answer: "Salah",
    explanation:
      "Pada medium yang lebih rapat dan elastis, bunyi umumnya merambat lebih cepat, misalnya bunyi lebih cepat di air daripada di udara.",
  },
  {
    id: "by-s-11",
    type: "bs",
    difficulty: "sedang",
    question: "Gaung dan gema sama-sama disebabkan oleh pemantulan bunyi.",
    answer: "Benar",
    explanation:
      "Keduanya adalah bunyi pantul. Bedanya, gema terdengar setelah bunyi asli selesai, sedangkan gaung terdengar bersamaan sehingga mengganggu.",
  },
  {
    id: "by-s-12",
    type: "bs",
    difficulty: "sedang",
    question:
      "Efek Doppler menyatakan bahwa frekuensi bunyi yang didengar pengamat berubah jika sumber dan pengamat bergerak relatif satu sama lain.",
    answer: "Benar",
    explanation:
      "Gerak relatif sumber dan pengamat membuat frekuensi yang didengar lebih tinggi saat saling mendekat dan lebih rendah saat saling menjauh.",
  },

  // ==================== SULIT ====================
  {
    id: "by-t-01",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah kapal mengirim bunyi ke dasar laut dan menerima pantulannya setelah 0,8 sekon. Jika kedalaman laut 600 m, cepat rambat bunyi di air laut tersebut adalah ...",
    options: ["480 m/s", "750 m/s", "1.200 m/s", "1.500 m/s", "2.400 m/s"],
    answer: "1.500 m/s",
    explanation:
      "Bunyi menempuh jarak 2s = 1.200 m dalam 0,8 s, sehingga v = 2s / t = 1.200 / 0,8 = 1.500 m/s.",
  },
  {
    id: "by-t-02",
    type: "pg",
    difficulty: "sulit",
    question:
      "Taraf intensitas bunyi sebuah mesin adalah 60 dB. Jika 100 mesin sejenis berbunyi bersamaan, taraf intensitas totalnya adalah ...",
    options: ["62 dB", "70 dB", "80 dB", "100 dB", "600 dB"],
    answer: "80 dB",
    explanation:
      "TIₙ = TI₁ + 10 log n = 60 + 10 log 100 = 60 + 20 = 80 dB.",
  },
  {
    id: "by-t-03",
    type: "pg",
    difficulty: "sulit",
    question:
      "Seekor kelelawar memancarkan ultrasonik dan menerima pantulannya setelah 0,02 sekon. Jika cepat rambat bunyi di udara 340 m/s, jarak kelelawar ke benda di depannya adalah ...",
    options: ["1,7 m", "3,4 m", "6,8 m", "34 m", "68 m"],
    answer: "3,4 m",
    explanation: "s = v × t / 2 = 340 × 0,02 / 2 = 3,4 m.",
  },
  {
    id: "by-t-04",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah sumber bunyi berfrekuensi 500 Hz bergerak mendekati pengamat yang diam dengan kecepatan 20 m/s. Jika cepat rambat bunyi di udara 340 m/s, frekuensi yang didengar pengamat adalah ...",
    options: ["472 Hz", "500 Hz", "531 Hz", "563 Hz", "625 Hz"],
    answer: "531 Hz",
    explanation:
      "f' = f × v / (v − v_s) = 500 × 340 / (340 − 20) = 500 × 340 / 320 = 531,25 Hz ≈ 531 Hz.",
  },
  {
    id: "by-t-05",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah pipa organa terbuka panjangnya 40 cm menghasilkan nada dasar. Jika cepat rambat bunyi 340 m/s, frekuensi nada dasarnya adalah ...",
    options: ["212,5 Hz", "340 Hz", "425 Hz", "850 Hz", "1.700 Hz"],
    answer: "425 Hz",
    explanation:
      "Pada pipa organa terbuka, nada dasar memiliki λ = 2L = 0,8 m. Maka f = v / λ = 340 / 0,8 = 425 Hz.",
  },
  {
    id: "by-t-06",
    type: "pg",
    difficulty: "sulit",
    question:
      "Intensitas bunyi pada jarak 2 m dari sebuah sumber adalah 10⁻⁴ W/m². Jika sumber memancar ke segala arah, intensitas bunyi pada jarak 4 m dari sumber adalah ...",
    options: [
      "5 × 10⁻⁴ W/m²",
      "2,5 × 10⁻⁵ W/m²",
      "5 × 10⁻⁵ W/m²",
      "1,25 × 10⁻⁵ W/m²",
      "10⁻⁴ W/m²",
    ],
    answer: "2,5 × 10⁻⁵ W/m²",
    explanation:
      "Intensitas berbanding terbalik dengan kuadrat jarak (I ∝ 1/r²). Jarak menjadi dua kali, sehingga intensitas menjadi 1/4 × 10⁻⁴ = 2,5 × 10⁻⁵ W/m².",
  },
  {
    id: "by-t-07",
    type: "pg",
    difficulty: "sulit",
    question:
      "Resonansi pertama pada kolom udara terjadi saat panjang kolom udara 25 cm. Jika cepat rambat bunyi 340 m/s, frekuensi sumber bunyi tersebut adalah ...",
    options: ["85 Hz", "170 Hz", "340 Hz", "680 Hz", "1.360 Hz"],
    answer: "340 Hz",
    explanation:
      "Resonansi pertama: L = λ/4, sehingga λ = 4 × 25 cm = 100 cm = 1 m. Maka f = v / λ = 340 / 1 = 340 Hz.",
  },
  {
    id: "by-t-08",
    type: "pg",
    difficulty: "sulit",
    question:
      "Taraf intensitas bunyi 80 dB setara dengan intensitas bunyi sebesar ... (I₀ = 10⁻¹² W/m²)",
    options: [
      "10⁻¹² W/m²",
      "10⁻⁸ W/m²",
      "10⁻⁴ W/m²",
      "10⁻² W/m²",
      "80 W/m²",
    ],
    answer: "10⁻⁴ W/m²",
    explanation:
      "80 = 10 log (I/I₀) sehingga log (I/I₀) = 8. Maka I = 10⁸ × 10⁻¹² = 10⁻⁴ W/m².",
  },
  {
    id: "by-t-09",
    type: "bs",
    difficulty: "sulit",
    question:
      "Pada efek Doppler, frekuensi bunyi yang didengar pengamat lebih rendah jika sumber bunyi menjauh dari pengamat.",
    answer: "Benar",
    explanation:
      "Saat sumber menjauh, frekuensi yang diterima pengamat lebih rendah daripada frekuensi sumber.",
  },
  {
    id: "by-t-10",
    type: "bs",
    difficulty: "sulit",
    question:
      "Taraf intensitas bunyi diukur dalam satuan watt per meter persegi (W/m²).",
    answer: "Salah",
    explanation:
      "W/m² adalah satuan intensitas bunyi. Taraf intensitas bunyi diukur dalam desibel (dB).",
  },
  {
    id: "by-t-11",
    type: "bs",
    difficulty: "sulit",
    question:
      "Nada dasar pipa organa terbuka memiliki panjang gelombang dua kali panjang pipa.",
    answer: "Benar",
    explanation:
      "Pada pipa organa terbuka, nada dasar membentuk satu perut di tengah dan dua simpul di ujung, sehingga L = λ/2 atau λ = 2L.",
  },
  {
    id: "by-t-12",
    type: "bs",
    difficulty: "sulit",
    question:
      "Jika jarak pendengar dari sumber bunyi menjadi dua kali lipat, intensitas bunyi menjadi setengahnya.",
    answer: "Salah",
    explanation:
      "Intensitas berbanding terbalik dengan kuadrat jarak. Jika jarak dua kali lipat, intensitas menjadi (1/2)² = 1/4 kali semula.",
  },
];
