import type { QuizQuestion } from "../types";

export const gerakParabolaQuestions: QuizQuestion[] = [
  // ==================== MUDAH ====================
  {
    id: "gp-m-01",
    type: "pg",
    difficulty: "mudah",
    question:
      "Gerak benda yang dipengaruhi gravitasi dengan kecepatan awal tertentu sehingga lintasannya melengkung disebut ...",
    options: [
      "gerak lurus beraturan",
      "gerak parabola",
      "gerak melingkar beraturan",
      "gerak harmonik sederhana",
      "gerak acak",
    ],
    answer: "gerak parabola",
    explanation:
      "Gerak parabola (gerak peluru) adalah perpaduan gerak lurus beraturan pada arah horizontal dan gerak lurus berubah beraturan pada arah vertikal.",
  },
  {
    id: "gp-m-02",
    type: "pg",
    difficulty: "mudah",
    question:
      "Pada gerak parabola (tanpa gesekan udara), gerak pada arah horizontal merupakan ...",
    options: [
      "GLBB dipercepat",
      "GLBB diperlambat",
      "GLB (kecepatan tetap)",
      "gerak jatuh bebas",
      "gerak melingkar",
    ],
    answer: "GLB (kecepatan tetap)",
    explanation:
      "Pada arah horizontal tidak ada gaya (abaikan gesekan udara), sehingga kecepatan horizontal tetap dan geraknya merupakan GLB.",
  },
  {
    id: "gp-m-03",
    type: "pg",
    difficulty: "mudah",
    question:
      "Pada gerak parabola tanpa gesekan udara, percepatan benda pada arah vertikal adalah ...",
    options: [
      "nol",
      "g ke atas",
      "g ke bawah",
      "selalu bertambah",
      "berubah-ubah arah",
    ],
    answer: "g ke bawah",
    explanation:
      "Gravitasi selalu menarik benda ke bawah, sehingga percepatan vertikalnya tetap sebesar g ke bawah.",
  },
  {
    id: "gp-m-04",
    type: "pg",
    difficulty: "mudah",
    question:
      "Di titik tertinggi lintasan gerak parabola, kecepatan benda pada arah vertikal adalah ...",
    options: [
      "maksimum",
      "nol",
      "sama dengan kecepatan awal",
      "setengah kecepatan awal",
      "sama dengan g",
    ],
    answer: "nol",
    explanation:
      "Di titik tertinggi, benda berhenti sesaat pada arah vertikal (v_y = 0), tetapi masih memiliki kecepatan horizontal.",
  },
  {
    id: "gp-m-05",
    type: "pg",
    difficulty: "mudah",
    question:
      "Sebuah bola dilempar dengan kecepatan awal 20 m/s membentuk sudut 30° terhadap horizontal. Komponen kecepatan awal pada arah horizontal adalah ...",
    options: ["10 m/s", "10√3 m/s", "20 m/s", "10√2 m/s", "20√3 m/s"],
    answer: "10√3 m/s",
    explanation:
      "v_x = v₀ cos θ = 20 × cos 30° = 20 × ½√3 = 10√3 ≈ 17,3 m/s.",
  },
  {
    id: "gp-m-06",
    type: "pg",
    difficulty: "mudah",
    question:
      "Sebuah bola dilempar dengan kecepatan awal 20 m/s pada sudut elevasi 30°. Komponen kecepatan awal pada arah vertikal adalah ...",
    options: ["5 m/s", "10 m/s", "17,3 m/s", "20 m/s", "34,6 m/s"],
    answer: "10 m/s",
    explanation: "v_y = v₀ sin θ = 20 × sin 30° = 20 × 0,5 = 10 m/s.",
  },
  {
    id: "gp-m-07",
    type: "pg",
    difficulty: "mudah",
    question:
      "Waktu yang diperlukan benda untuk mencapai titik tertinggi pada gerak parabola dirumuskan ...",
    options: [
      "t = v₀ sin θ / g",
      "t = 2 v₀ sin θ / g",
      "t = v₀ cos θ / g",
      "t = v₀ / g",
      "t = 2 v₀ / g",
    ],
    answer: "t = v₀ sin θ / g",
    explanation:
      "Di titik tertinggi v_y = 0. Dari v_y = v₀ sin θ − g t, diperoleh t = v₀ sin θ / g.",
  },
  {
    id: "gp-m-08",
    type: "pg",
    difficulty: "mudah",
    question: "Lintasan gerak parabola berbentuk ...",
    options: ["garis lurus", "lingkaran sempurna", "parabola", "elips", "zig-zag"],
    answer: "parabola",
    explanation:
      "Perpaduan gerak lurus beraturan pada sumbu x dan gerak diperlambat/dipercepat beraturan pada sumbu y menghasilkan lintasan berbentuk parabola.",
  },
  {
    id: "gp-m-09",
    type: "bs",
    difficulty: "mudah",
    question:
      "Pada gerak parabola tanpa gesekan udara, kecepatan horizontal benda selalu tetap.",
    answer: "Benar",
    explanation:
      "Tidak ada percepatan pada arah horizontal, sehingga v_x = v₀ cos θ selalu tetap.",
  },
  {
    id: "gp-m-10",
    type: "bs",
    difficulty: "mudah",
    question: "Di titik tertinggi gerak parabola, kecepatan total benda selalu nol.",
    answer: "Salah",
    explanation:
      "Di titik tertinggi hanya kecepatan vertikalnya yang nol. Kecepatan horizontalnya tetap, sehingga kecepatan total tidak nol.",
  },
  {
    id: "gp-m-11",
    type: "bs",
    difficulty: "mudah",
    question:
      "Gerak jatuh bebas merupakan contoh GLBB dipercepat karena percepatannya tetap sebesar g.",
    answer: "Benar",
    explanation:
      "Pada gerak jatuh bebas, v₀ = 0 dan benda hanya dipengaruhi gravitasi, sehingga kecepatannya bertambah tetap sebesar g setiap sekon.",
  },
  {
    id: "gp-m-12",
    type: "bs",
    difficulty: "mudah",
    question:
      "Jarak terjauh (jangkauan) gerak parabola dipengaruhi oleh besar kecepatan awal dan sudut elevasi.",
    answer: "Benar",
    explanation:
      "Jangkauan R = v₀² sin 2θ / g, sehingga bergantung pada kecepatan awal v₀ dan sudut elevasi θ (serta percepatan gravitasi g).",
  },

  // ==================== SEDANG ====================
  {
    id: "gp-s-01",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah bola dilempar dengan kecepatan awal 20 m/s pada sudut elevasi 30° (g = 10 m/s²). Waktu untuk mencapai titik tertinggi adalah ...",
    options: ["0,5 s", "1 s", "2 s", "3,46 s", "4 s"],
    answer: "1 s",
    explanation:
      "t_p = v₀ sin θ / g = 20 × sin 30° / 10 = 10 / 10 = 1 s.",
  },
  {
    id: "gp-s-02",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah bola dilempar dengan kecepatan awal 20 m/s pada sudut elevasi 30° (g = 10 m/s²). Tinggi maksimum bola tersebut adalah ...",
    options: ["2,5 m", "5 m", "10 m", "15 m", "20 m"],
    answer: "5 m",
    explanation:
      "h_maks = v₀² sin²θ / (2g) = 20² × (0,5)² / (2 × 10) = 100 / 20 = 5 m.",
  },
  {
    id: "gp-s-03",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah bola dilempar dengan kecepatan awal 20 m/s pada sudut elevasi 30° (g = 10 m/s²). Jarak horizontal terjauh (jangkauan) bola adalah ...",
    options: ["17,3 m", "20 m", "34,6 m", "40 m", "69,3 m"],
    answer: "34,6 m",
    explanation:
      "R = v₀² sin 2θ / g = 20² × sin 60° / 10 = 400 × 0,866 / 10 ≈ 34,6 m.",
  },
  {
    id: "gp-s-04",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah benda dijatuhkan dari ketinggian 20 m tanpa kecepatan awal (g = 10 m/s²). Waktu yang diperlukan untuk mencapai tanah adalah ...",
    options: ["1 s", "2 s", "3 s", "4 s", "5 s"],
    answer: "2 s",
    explanation: "h = ½ g t² → 20 = ½ × 10 × t² → t² = 4 → t = 2 s.",
  },
  {
    id: "gp-s-05",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah benda dijatuhkan dari ketinggian 45 m (g = 10 m/s²). Kecepatan benda saat menyentuh tanah adalah ...",
    options: ["15 m/s", "20 m/s", "30 m/s", "45 m/s", "90 m/s"],
    answer: "30 m/s",
    explanation: "v = √(2gh) = √(2 × 10 × 45) = √900 = 30 m/s.",
  },
  {
    id: "gp-s-06",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah bola dilempar horizontal dari ketinggian 20 m dengan kecepatan 10 m/s (g = 10 m/s²). Waktu bola sampai di tanah adalah ...",
    options: ["1 s", "2 s", "2,5 s", "4 s", "5 s"],
    answer: "2 s",
    explanation:
      "Gerak vertikal tidak dipengaruhi kecepatan horizontal. t = √(2h/g) = √(2 × 20 / 10) = √4 = 2 s.",
  },
  {
    id: "gp-s-07",
    type: "pg",
    difficulty: "sedang",
    question:
      "Sebuah bola dilempar horizontal dari ketinggian 20 m dengan kecepatan 10 m/s (g = 10 m/s²). Jarak horizontal yang ditempuh bola sampai di tanah adalah ...",
    options: ["10 m", "20 m", "30 m", "40 m", "100 m"],
    answer: "20 m",
    explanation:
      "Waktu jatuh t = 2 s, sehingga x = v_x × t = 10 × 2 = 20 m.",
  },
  {
    id: "gp-s-08",
    type: "pg",
    difficulty: "sedang",
    question:
      "Jarak terjauh (jangkauan) gerak parabola di bidang datar mencapai nilai maksimum jika sudut elevasinya ...",
    options: ["30°", "37°", "45°", "60°", "90°"],
    answer: "45°",
    explanation:
      "R = v₀² sin 2θ / g bernilai maksimum saat sin 2θ = 1, yaitu 2θ = 90° sehingga θ = 45°.",
  },
  {
    id: "gp-s-09",
    type: "bs",
    difficulty: "sedang",
    question:
      "Pada gerak parabola tanpa hambatan udara, waktu untuk naik ke titik tertinggi sama dengan waktu untuk turun kembali ke ketinggian semula.",
    answer: "Benar",
    explanation:
      "Gerak vertikal simetris: waktu naik = v₀ sin θ / g dan waktu turun sama besar, sehingga waktu total = 2 v₀ sin θ / g.",
  },
  {
    id: "gp-s-10",
    type: "bs",
    difficulty: "sedang",
    question:
      "Jangkauan terjauh gerak parabola di bidang datar dicapai pada sudut elevasi 60°.",
    answer: "Salah",
    explanation: "Jangkauan maksimum dicapai pada sudut elevasi 45°.",
  },
  {
    id: "gp-s-11",
    type: "bs",
    difficulty: "sedang",
    question:
      "Pada gerak jatuh bebas, massa benda tidak mempengaruhi waktu jatuh jika gesekan udara diabaikan.",
    answer: "Benar",
    explanation:
      "Dari h = ½ g t², waktu jatuh hanya bergantung pada ketinggian dan percepatan gravitasi, bukan massa.",
  },
  {
    id: "gp-s-12",
    type: "bs",
    difficulty: "sedang",
    question:
      "Kecepatan horizontal benda yang dilempar horizontal dari ketinggian tertentu mempengaruhi waktu benda mencapai tanah.",
    answer: "Salah",
    explanation:
      "Gerak horizontal dan vertikal saling bebas. Waktu jatuh hanya ditentukan oleh ketinggian dan g.",
  },

  // ==================== SULIT ====================
  {
    id: "gp-t-01",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah bola dilempar dengan kecepatan awal 30 m/s pada sudut elevasi 37° (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²). Tinggi maksimum bola adalah ...",
    options: ["8,1 m", "16,2 m", "24,3 m", "32,4 m", "45 m"],
    answer: "16,2 m",
    explanation:
      "v₀y = v₀ sin 37° = 30 × 0,6 = 18 m/s. h_maks = v₀y² / (2g) = 18² / 20 = 324 / 20 = 16,2 m.",
  },
  {
    id: "gp-t-02",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah bola dilempar dengan kecepatan awal 30 m/s pada sudut elevasi 37° (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²). Jangkauan terjauh bola adalah ...",
    options: ["43,2 m", "64,8 m", "72 m", "86,4 m", "100 m"],
    answer: "86,4 m",
    explanation:
      "R = v₀² sin 2θ / g = 30² × (2 × 0,6 × 0,8) / 10 = 900 × 0,96 / 10 = 86,4 m.",
  },
  {
    id: "gp-t-03",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah bola ditendang dari tanah dengan kecepatan awal 25 m/s pada sudut elevasi 53° (sin 53° = 0,8; cos 53° = 0,6; g = 10 m/s²). Waktu total bola berada di udara adalah ...",
    options: ["2 s", "3 s", "4 s", "5 s", "8 s"],
    answer: "4 s",
    explanation:
      "t_total = 2 v₀ sin θ / g = 2 × 25 × 0,8 / 10 = 40 / 10 = 4 s.",
  },
  {
    id: "gp-t-04",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah bola dilempar horizontal dari atap gedung setinggi 25 m dengan kecepatan 15 m/s (g = 10 m/s²). Jarak horizontal dari dasar gedung saat bola menyentuh tanah adalah ...",
    options: ["15 m", "25 m", "33,5 m", "75 m", "150 m"],
    answer: "33,5 m",
    explanation:
      "Waktu jatuh t = √(2h/g) = √(2 × 25 / 10) = √5 ≈ 2,24 s. Jarak horizontal x = v t = 15 × 2,24 ≈ 33,5 m.",
  },
  {
    id: "gp-t-05",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah proyektil ditembakkan dengan kecepatan awal 40 m/s pada sudut elevasi 60° (g = 10 m/s²). Kecepatan proyektil di titik tertinggi adalah ...",
    options: ["0", "10 m/s", "20 m/s", "34,6 m/s", "40 m/s"],
    answer: "20 m/s",
    explanation:
      "Di titik tertinggi v_y = 0, sehingga kecepatan total = v_x = v₀ cos 60° = 40 × 0,5 = 20 m/s.",
  },
  {
    id: "gp-t-06",
    type: "pg",
    difficulty: "sulit",
    question:
      "Dua bola dilempar dari tanah dengan kecepatan awal sama 20 m/s, masing-masing pada sudut elevasi 30° dan 60° (g = 10 m/s²). Pernyataan yang benar adalah ...",
    options: [
      "jangkauan bola 30° lebih jauh daripada bola 60°",
      "jangkauan bola 60° lebih jauh daripada bola 30°",
      "jangkauan kedua bola sama besar",
      "tinggi maksimum kedua bola sama besar",
      "waktu terbang kedua bola sama besar",
    ],
    answer: "jangkauan kedua bola sama besar",
    explanation:
      "R = v₀² sin 2θ / g. Untuk θ = 30°, sin 60° = ½√3; untuk θ = 60°, sin 120° = ½√3. Karena kecepatan awal sama, jangkauan keduanya sama, yaitu sekitar 34,6 m.",
  },
  {
    id: "gp-t-07",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah bola dilempar dengan sudut elevasi 45°. Agar jangkauan horizontalnya menjadi dua kali lipat, kecepatan awal bola harus diubah menjadi ...",
    options: [
      "setengah kali semula",
      "√2 kali semula",
      "dua kali semula",
      "empat kali semula",
      "delapan kali semula",
    ],
    answer: "√2 kali semula",
    explanation:
      "Jangkauan R = v₀² sin 2θ / g sebanding dengan v₀². Agar R menjadi dua kali, v₀² harus dua kali, sehingga v₀ menjadi √2 kali semula.",
  },
  {
    id: "gp-t-08",
    type: "pg",
    difficulty: "sulit",
    question:
      "Sebuah batu dilempar dari tanah dengan kecepatan awal 20 m/s pada sudut elevasi 53° (sin 53° = 0,8; cos 53° = 0,6; g = 10 m/s²). Ketinggian batu saat 2 s setelah dilempar adalah ...",
    options: ["4 m", "8 m", "12 m", "20 m", "32 m"],
    answer: "12 m",
    explanation:
      "v₀y = v₀ sin 53° = 20 × 0,8 = 16 m/s. y = v₀y t − ½ g t² = 16(2) − ½ × 10 × 2² = 32 − 20 = 12 m.",
  },
  {
    id: "gp-t-09",
    type: "bs",
    difficulty: "sulit",
    question:
      "Dua proyektil dengan kecepatan awal sama dan sudut elevasi 30° serta 60° akan memiliki jangkauan horizontal yang sama di bidang datar tanpa hambatan udara.",
    answer: "Benar",
    explanation:
      "Sudut 30° dan 60° saling berpenyiku, sehingga sin 2θ bernilai sama (sin 60° = sin 120°). Dengan v₀ sama, jangkauannya sama.",
  },
  {
    id: "gp-t-10",
    type: "bs",
    difficulty: "sulit",
    question:
      "Waktu terbang proyektil yang ditembakkan dari bidang datar sebanding dengan komponen kecepatan awal pada arah vertikal.",
    answer: "Benar",
    explanation:
      "t_total = 2 v₀ sin θ / g = 2 v₀y / g, sehingga sebanding dengan v₀y.",
  },
  {
    id: "gp-t-11",
    type: "bs",
    difficulty: "sulit",
    question:
      "Komponen kecepatan horizontal proyektil berubah selama gerak karena dipengaruhi gravitasi.",
    answer: "Salah",
    explanation:
      "Gravitasi hanya mempengaruhi arah vertikal. Komponen kecepatan horizontal tetap selama tidak ada hambatan udara.",
  },
  {
    id: "gp-t-12",
    type: "bs",
    difficulty: "sulit",
    question:
      "Untuk kecepatan awal tetap, semakin besar sudut elevasi (sampai 90°), semakin tinggi titik maksimum yang dicapai proyektil.",
    answer: "Benar",
    explanation:
      "h_maks = v₀² sin²θ / (2g). Untuk 0° ≤ θ ≤ 90°, sin θ makin besar seiring bertambahnya θ, sehingga h_maks makin tinggi.",
  },
];
