import type { DictionaryTermInput } from "../types";

export const bunyiTerms: DictionaryTermInput[] = [
  {
    term: "Audiosonik",
    slug: "audiosonik",
    definition:
      "Bunyi dengan frekuensi antara 20 Hz sampai 20.000 Hz yang dapat didengar oleh telinga manusia.",
    explanation:
      "Rentang audiosonik adalah rentang pendengaran manusia yang sehat. Bunyi di bawah 20 Hz disebut infrasonik, sedangkan bunyi di atas 20.000 Hz disebut ultrasonik; keduanya tidak dapat didengar manusia.",
    examples: [
      "Percakapan manusia, musik, dan suara burung berkicau berada dalam rentang audiosonik.",
      "Suara kendaraan di jalan yang terlalu keras tetap termasuk audiosonik jika frekuensinya di bawah 20.000 Hz.",
    ],
    keywords: ["20 Hz", "20.000 Hz", "pendengaran manusia", "frekuensi"],
    art: "frequency-scale",
  },
  {
    term: "Bunyi",
    slug: "bunyi",
    definition:
      "Gelombang mekanik longitudinal yang dihasilkan oleh benda bergetar dan dapat didengar oleh telinga.",
    explanation:
      "Bunyi memerlukan medium untuk merambat; di ruang hampa bunyi tidak dapat merambat. Bunyi dapat dipantulkan, dibiaskan, diserap, dan memiliki frekuensi serta intensitas tertentu.",
    examples: [
      "Berbicara dan bernyanyi melibatkan getaran pita suara yang menggetarkan udara di sekitarnya.",
      "Guntur terdengar setelah kilat karena bunyi merambat lebih lambat daripada cahaya.",
    ],
    keywords: ["gelombang mekanik", "longitudinal", "getaran", "telinga"],
    art: "speaker-wave",
  },
  {
    term: "Cepat rambat bunyi",
    slug: "cepat-rambat-bunyi",
    definition:
      "Jarak yang ditempuh bunyi setiap satu detik melalui suatu medium.",
    explanation:
      "Cepat rambat bunyi paling besar di zat padat, lebih kecil di zat cair, dan paling kecil di gas. Di udara pada suhu sekitar 20 °C, cepat rambat bunyi sekitar 340 m/s.",
    examples: [
      "Jika guntur terdengar 3 detik setelah kilat terlihat, jarak sumber guntur sekitar 340 × 3 = 1.020 m.",
      "Menempelkan telinga ke rel kereta membuat suara kereta yang masih jauh terdengar lebih cepat karena bunyi merambat lebih cepat di besi.",
    ],
    keywords: ["340 m/s", "udara", "medium", "jarak"],
    formula: "v = s / t",
    formulaNote: "v = cepat rambat bunyi (m/s), s = jarak (m), t = waktu (s)",
    art: "thunder-distance",
  },
  {
    term: "Desibel",
    slug: "desibel",
    definition:
      "Satuan untuk menyatakan taraf intensitas atau tingkat kekuatan bunyi.",
    explanation:
      "Skala desibel bersifat logaritmik: kenaikan 10 dB berarti intensitas bunyi menjadi sepuluh kali lebih besar. Karena itu bunyi 100 dB terasa jauh lebih keras daripada bunyi 90 dB.",
    examples: [
      "Bisikan lembut sekitar 30 dB, percakapan biasa sekitar 60 dB, dan suara jalan raya yang ramai bisa mencapai 80–90 dB.",
      "Konser musik yang sangat keras dapat melebihi 120 dB dan berbahaya bagi pendengaran.",
    ],
    keywords: ["intensitas", "logaritmik", "kebisingan", "dB"],
    formula: "TI = 10 log (I / I₀)",
    formulaNote:
      "TI = taraf intensitas bunyi (dB), I = intensitas bunyi (W/m²), I₀ = 10⁻¹² W/m²",
    art: "db-meter",
  },
  {
    term: "Efek Doppler",
    slug: "efek-doppler",
    definition:
      "Perubahan frekuensi bunyi yang didengar pengamat ketika sumber bunyi dan pengamat bergerak saling mendekat atau menjauh.",
    explanation:
      "Saat sumber bunyi mendekat, gelombang bunyi menjadi lebih rapat sehingga frekuensi yang terdengar lebih tinggi. Saat sumber menjauh, gelombang merenggang sehingga frekuensi yang terdengar lebih rendah.",
    examples: [
      "Suara sirene ambulans terdengar makin nyaring saat mendekat lalu berubah lebih rendah setelah melewati kita.",
      "Pengamat di stasiun mendengar klakson kereta yang mendekat lebih tinggi daripada klakson kereta yang menjauh.",
    ],
    keywords: ["frekuensi", "sirene", "mendekat", "menjauh"],
    formula: "fₚ = fₛ (v ± vₚ) / (v ∓ vₛ)",
    formulaNote:
      "fₚ = frekuensi pendengar, fₛ = frekuensi sumber, v = cepat rambat bunyi, vₚ = kecepatan pendengar, vₛ = kecepatan sumber",
    art: "doppler",
  },
  {
    term: "Gaung",
    slug: "gaung",
    definition:
      "Bunyi pantul yang datang hampir bersamaan dengan bunyi asli sehingga bunyi terdengar tidak jelas.",
    explanation:
      "Gaung terjadi di ruang tertutup berdinding keras yang memantulkan bunyi dalam waktu sangat singkat. Karpet, gorden, dan bahan peredam membantu mengurangi gaung.",
    examples: [
      "Suara di aula kosong tanpa karpet terdengar bergema dan kurang jelas.",
      "Studio musik dilapisi busa peredam agar suara tidak saling bertumpuk.",
    ],
    keywords: ["bunyi pantul", "ruang tertutup", "keredaman", "aula"],
    art: "reverb-room",
  },
  {
    term: "Gema",
    slug: "gema",
    definition:
      "Bunyi pantul yang terdengar setelah bunyi asli selesai.",
    explanation:
      "Gema terjadi jika jarak bidang pemantul cukup jauh sehingga selang waktu antara bunyi asli dan bunyi pantul lebih dari 0,1 sekon. Gema dimanfaatkan untuk mengukur jarak dengan sonar.",
    examples: [
      "Berteriak di depan tebing atau di lembah akan menghasilkan gema beberapa saat kemudian.",
      "Sonar di kapal memancarkan bunyi ke dasar laut lalu menghitung waktu pantulnya untuk mengetahui kedalaman laut.",
    ],
    keywords: ["bunyi pantul", "sonar", "tebing", "kedalaman laut"],
    formula: "s = (v × t) / 2",
    formulaNote:
      "s = jarak pemantul (m), v = cepat rambat bunyi (m/s), t = selang waktu pantul (s)",
    art: "echo-cliff",
  },
  {
    term: "Infrasonik",
    slug: "infrasonik",
    definition:
      "Bunyi dengan frekuensi di bawah 20 Hz yang tidak dapat didengar telinga manusia.",
    explanation:
      "Meskipun tidak terdengar manusia, infrasonik dapat dideteksi oleh hewan seperti gajah dan paus. Infrasonik juga muncul dari getaran gempa bumi atau mesin berukuran besar.",
    examples: [
      "Gajah berkomunikasi dengan infrasonik yang merambat jauh melalui tanah dan udara.",
      "Getaran halus gempa bumi dan kipas angin besar menghasilkan infrasonik.",
    ],
    keywords: ["di bawah 20 Hz", "gajah", "gempa", "tidak terdengar"],
    art: "frequency-scale",
  },
  {
    term: "Intensitas bunyi",
    slug: "intensitas-bunyi",
    definition:
      "Banyaknya energi bunyi yang menembus satu satuan luas setiap detik.",
    explanation:
      "Intensitas bunyi berkurang ketika jarak dari sumber bertambah karena energi tersebar ke area yang makin luas. Telinga manusia dapat mendengar bunyi dengan intensitas antara sekitar 10⁻¹² W/m² hingga 1 W/m².",
    examples: [
      "Semakin dekat ke speaker, bunyi terdengar makin keras.",
      "Semakin jauh dari sumber ledakan, bunyi terdengar makin lemah.",
    ],
    keywords: ["energi", "luas", "daya", "desibel"],
    formula: "I = P / A",
    formulaNote:
      "I = intensitas bunyi (W/m²), P = daya bunyi (W), A = luas area (m²)",
    art: "intensity-sphere",
  },
  {
    term: "Nada",
    slug: "nada",
    definition:
      "Bunyi dengan frekuensi teratur sehingga terdengar berirama dan memiliki tinggi tertentu.",
    explanation:
      "Tinggi rendah nada ditentukan oleh frekuensi: makin tinggi frekuensi, makin tinggi nadanya. Bunyi yang frekuensinya tidak teratur disebut desah atau bising.",
    examples: [
      "Tangga nada pada piano tersusun dari nada-nada dengan frekuensi tertentu.",
      "Menyetel gitar berarti mengubah ketegangan senar agar nadanya sesuai.",
    ],
    keywords: ["frekuensi", "tinggi rendah", "musik", "teratur"],
    art: "pitch-compare",
  },
  {
    term: "Pemantulan bunyi",
    slug: "pemantulan-bunyi",
    definition:
      "Peristiwa kembalinya arah rambat bunyi ketika mengenai suatu permukaan atau penghalang.",
    explanation:
      "Permukaan keras dan rata memantulkan bunyi dengan baik, sedangkan permukaan lunak seperti karpet menyerap bunyi. Hukum pemantulan bunyi menyatakan sudut datang sama dengan sudut pantul.",
    examples: [
      "Gema di lembah terjadi karena bunyi dipantulkan oleh dinding tebing.",
      "Dinding bioskop dilapisi bahan penyerap agar bunyi tidak memantul dan mengganggu.",
    ],
    keywords: ["sudut datang", "sudut pantul", "permukaan keras", "serap"],
    art: "sound-reflection",
  },
  {
    term: "Timbre",
    slug: "timbre",
    definition:
      "Kualitas atau ciri khas bunyi yang membedakan satu sumber bunyi dengan sumber lain meskipun nada dan kekuatannya sama.",
    explanation:
      "Timbre ditentukan oleh bentuk gelombang bunyi, terutama campuran nada-nada tambahan yang disebut harmonik. Karena timbre, kita dapat membedakan suara gitar dan piano walaupun keduanya memainkan nada yang sama.",
    examples: [
      "Mengenali suara teman melalui telepon meskipun tidak melihat wajahnya.",
      "Suara biola dan gitar terdengar berbeda meskipun memainkan nada yang sama.",
    ],
    keywords: ["warna bunyi", "harmonik", "bentuk gelombang", "khas"],
    art: "waveform",
  },
  {
    term: "Ultrasonik",
    slug: "ultrasonik",
    definition:
      "Bunyi dengan frekuensi di atas 20.000 Hz yang tidak dapat didengar telinga manusia.",
    explanation:
      "Ultrasonik dimanfaatkan untuk USG, sonar, pembersih ultrasonik, dan navigasi kelelawar melalui pantulan bunyi (ekolokasi).",
    examples: [
      "Dokter memakai USG untuk melihat gambar organ dalam tubuh dengan gelombang ultrasonik.",
      "Kelelawar memancarkan ultrasonik lalu mendengarkan pantulannya untuk terbang dan berburu di kegelapan.",
    ],
    keywords: ["di atas 20.000 Hz", "USG", "kelelawar", "sonar"],
    art: "ultrasound",
  },
];
