import type { DictionaryTermInput } from "../types";

export const getaranDanGelombangTerms: DictionaryTermInput[] = [
  {
    term: "Amplitudo",
    slug: "amplitudo",
    definition:
      "Simpangan terjauh dari titik seimbang saat suatu benda bergetar.",
    explanation:
      "Pada ayunan, amplitudo menunjukkan seberapa jauh bandul bergeser dari posisi tengah. Amplitudo menentukan besar energi getaran: makin besar amplitudo, makin besar energinya. Namun, untuk sudut ayunan kecil, periode bandul tidak bergantung pada amplitudo.",
    examples: [
      "Ayunan anak yang diayun rendah dan tinggi memiliki periode hampir sama, tetapi ayunan yang lebih tinggi memiliki amplitudo lebih besar.",
      "Riak air dari batu yang lebih besar memiliki amplitudo lebih tinggi saat merambat di kolam.",
    ],
    keywords: ["simpangan", "ayunan", "energi getaran", "titik seimbang"],
    formula: "A = simpangan maksimum",
    formulaNote: "A = amplitudo (m)",
    art: "pendulum",
  },
  {
    term: "Cepat rambat gelombang",
    slug: "cepat-rambat-gelombang",
    definition: "Jarak yang ditempuh gelombang setiap satu detik.",
    explanation:
      "Cepat rambat gelombang ditentukan oleh sifat medium dan jenis gelombang, bukan oleh amplitudonya. Hubungan antara cepat rambat, panjang gelombang, dan frekuensi ditulis v = λ × f.",
    examples: [
      "Kamu melihat kilat lebih dulu daripada mendengar guntur karena cahaya merambat jauh lebih cepat daripada bunyi di udara.",
      "Siaran radio FM berfrekuensi sekitar 100 MHz memiliki panjang gelombang sekitar 3 m sehingga cepat rambatnya sekitar 3 × 10⁸ m/s.",
    ],
    keywords: ["kecepatan gelombang", "lambda", "frekuensi", "medium"],
    formula: "v = λ × f",
    formulaNote:
      "v = cepat rambat (m/s), λ = panjang gelombang (m), f = frekuensi (Hz)",
    art: "wave-speed",
  },
  {
    term: "Difraksi",
    slug: "difraksi",
    definition:
      "Peristiwa pembelokan atau penyebaran gelombang ketika melewati celah sempit atau tepi penghalang.",
    explanation:
      "Difraksi terjadi pada semua jenis gelombang dan makin jelas jika lebar celah sebanding dengan panjang gelombang. Karena dapat berdifraksi, gelombang mampu menjangkau daerah di balik penghalang.",
    examples: [
      "Suara orang di ruangan lain masih terdengar meskipun pintu hanya terbuka sedikit karena gelombang bunyi berdifraksi di celah pintu.",
      "Riak air di kolam menyebar setelah melewati celah di antara dua batu.",
    ],
    keywords: ["celah sempit", "pembelokan", "penghalang", "gelombang"],
    art: "diffraction",
  },
  {
    term: "Frekuensi",
    slug: "frekuensi",
    definition: "Banyaknya getaran atau gelombang yang terjadi dalam satu detik.",
    explanation:
      "Frekuensi menunjukkan seberapa cepat suatu benda bergetar. Satuannya hertz (Hz), yaitu satu getaran per detik. Frekuensi berbanding terbalik dengan periode, sehingga f = 1/T.",
    examples: [
      "Listrik PLN di Indonesia berfrekuensi 50 Hz, artinya arus bolak-balik berubah arah 50 kali setiap detik.",
      "Dawai gitar yang dikencangkan bergetar dengan frekuensi lebih tinggi sehingga nadanya terdengar lebih tinggi.",
    ],
    keywords: ["hertz", "getaran per detik", "periode", "Hz"],
    formula: "f = n / t",
    formulaNote: "f = frekuensi (Hz), n = jumlah getaran, t = waktu (s)",
    art: "oscillation-graph",
  },
  {
    term: "Gelombang",
    slug: "gelombang",
    definition:
      "Getaran yang merambat dan membawa energi dari satu tempat ke tempat lain.",
    explanation:
      "Gelombang memindahkan energi tanpa memindahkan medium secara permanen. Gelombang mekanik memerlukan medium, seperti bunyi dan riak air, sedangkan gelombang elektromagnetik seperti cahaya dapat merambat tanpa medium.",
    examples: [
      "Riak air merambat di permukaan kolam saat kita menjatuhkan batu ke dalamnya.",
      "Gelombang laut membawa energi hingga ke pantai dan menggerakkan perahu yang terapung.",
    ],
    keywords: ["merambat", "energi", "medium", "osilasi"],
    art: "wave-profile",
  },
  {
    term: "Gelombang longitudinal",
    slug: "gelombang-longitudinal",
    definition: "Gelombang yang arah getarnya sejajar dengan arah rambatnya.",
    explanation:
      "Gelombang longitudinal membentuk rapatan (bagian medium yang rapat) dan renggangan (bagian yang renggang). Bunyi di udara adalah contoh utama gelombang longitudinal.",
    examples: [
      "Saat bertepuk tangan, udara di depan tangan membentuk rapatan dan renggangan yang merambat sampai ke telinga.",
      "Pegas slinky yang ujungnya didorong dan ditarik menunjukkan rapatan dan renggangan yang merambat sepanjang pegas.",
    ],
    keywords: ["rapatan", "renggangan", "sejajar", "bunyi"],
    art: "longitudinal-wave",
  },
  {
    term: "Gelombang transversal",
    slug: "gelombang-transversal",
    definition:
      "Gelombang yang arah getarnya tegak lurus terhadap arah rambatnya.",
    explanation:
      "Bentuk gelombang transversal menyerupai bukit dan lembah. Satu gelombang penuh terdiri atas satu puncak dan satu lembah.",
    examples: [
      "Tali yang ujungnya digerakkan naik-turun membentuk gelombang transversal yang merambat ke ujung lainnya.",
      "Gelombang permukaan air laut yang naik-turun saat merambat menuju pantai.",
    ],
    keywords: ["puncak", "lembah", "tegak lurus", "tali"],
    art: "transverse-wave",
  },
  {
    term: "Getaran",
    slug: "getaran",
    definition:
      "Gerak bolak-balik suatu benda secara teratur melalui titik seimbangnya.",
    explanation:
      "Satu getaran penuh adalah gerakan dari titik awal kembali ke titik awal dengan arah yang sama. Setiap getaran memiliki periode dan frekuensi.",
    examples: [
      "Bandul jam dinding berayun ke kiri dan ke kanan secara teratur.",
      "Senar gitar yang dipetik bergetar sehingga menghasilkan bunyi.",
    ],
    keywords: ["bolak-balik", "titik seimbang", "ayunan", "periodik"],
    art: "pendulum",
  },
  {
    term: "Panjang gelombang",
    slug: "panjang-gelombang",
    definition:
      "Jarak antara dua puncak yang berurutan atau dua lembah yang berurutan pada gelombang.",
    explanation:
      "Panjang gelombang disimbolkan λ (lambda). Pada gelombang transversal, satu panjang gelombang sama dengan jarak dari puncak ke puncak berikutnya atau dari lembah ke lembah berikutnya.",
    examples: [
      "Riak air yang berulang setiap 20 cm memiliki panjang gelombang 20 cm.",
      "Siaran radio FM 100 MHz memiliki panjang gelombang sekitar 3 m.",
    ],
    keywords: ["lambda", "puncak", "satu gelombang penuh", "meter"],
    formula: "λ = v / f",
    formulaNote:
      "λ = panjang gelombang (m), v = cepat rambat (m/s), f = frekuensi (Hz)",
    art: "wavelength",
  },
  {
    term: "Periode",
    slug: "periode",
    definition:
      "Waktu yang dibutuhkan untuk melakukan satu getaran atau satu gelombang penuh.",
    explanation:
      "Periode berbanding terbalik dengan frekuensi, yaitu T = 1/f. Pada bandul sederhana, periode dipengaruhi panjang tali dan percepatan gravitasi, tetapi tidak dipengaruhi massa bandul untuk sudut ayunan kecil.",
    examples: [
      "Bandul yang berayun 10 kali dalam 20 detik memiliki periode 2 detik.",
      "Denyut jantung yang berdebar 75 kali per menit memiliki periode sekitar 0,8 detik.",
    ],
    keywords: ["waktu", "satu getaran", "sekon", "T"],
    formula: "T = t / n",
    formulaNote: "T = periode (s), t = waktu (s), n = jumlah getaran",
    art: "clock-pendulum",
  },
  {
    term: "Redaman",
    slug: "redaman",
    definition:
      "Berkurangnya amplitudo getaran secara bertahap karena energi getaran diubah menjadi bentuk energi lain.",
    explanation:
      "Redaman terjadi akibat gesekan atau hambatan medium yang mengubah energi mekanik menjadi panas. Pada osilasi teredam, amplitudo makin lama makin kecil hingga akhirnya benda berhenti.",
    examples: [
      "Gendang yang ditabuh makin lama suaranya makin pelan dan akhirnya berhenti karena getarannya teredam.",
      "Ayunan yang tidak terus didorong lama-kelamaan berhenti karena gesekan udara dan tali.",
    ],
    keywords: ["amplitudo mengecil", "gesekan", "osilasi teredam", "energi"],
    art: "damping",
  },
  {
    term: "Resonansi",
    slug: "resonansi",
    definition:
      "Peristiwa ikut bergetarnya suatu benda karena benda lain bergetar dengan frekuensi yang sama dengan frekuensi alaminya.",
    explanation:
      "Resonansi terjadi ketika frekuensi penggerak sama dengan frekuensi alami benda, sehingga energi getaran diserap secara maksimal dan amplitudonya menjadi besar.",
    examples: [
      "Mendorong ayunan dengan waktu yang tepat membuat ayunan makin tinggi karena terjadi resonansi.",
      "Garpu tala yang dibunyikan di dekat garpu tala lain berfrekuensi sama membuat garpu tala kedua ikut berbunyi.",
    ],
    keywords: ["frekuensi alami", "amplitudo", "ikut bergetar", "energi"],
    art: "resonance",
  },
  {
    term: "Simpangan",
    slug: "simpangan",
    definition:
      "Jarak posisi benda yang bergetar diukur dari titik seimbangnya pada suatu saat.",
    explanation:
      "Simpangan selalu berubah selama getaran berlangsung. Simpangan terbesar disebut amplitudo, sedangkan posisi ketika simpangan bernilai nol disebut titik seimbang.",
    examples: [
      "Saat bandul jam berada di posisi paling kiri, simpangannya mencapai amplitudo.",
      "Penunjuk pada pegas yang bergetar bergerak naik-turun di sekitar posisi setimbangnya.",
    ],
    keywords: ["posisi", "titik seimbang", "amplitudo", "sesaat"],
    art: "pendulum-offset",
  },
];
