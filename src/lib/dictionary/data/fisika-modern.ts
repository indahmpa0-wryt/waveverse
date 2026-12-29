import type { DictionaryTermInput } from "../types";

export const fisikaModernTerms: DictionaryTermInput[] = [
  {
    term: "Atom",
    slug: "atom",
    definition:
      "Partikel terkecil penyusun materi yang masih memiliki sifat unsur tersebut.",
    explanation:
      "Atom tersusun atas inti atom (proton dan neutron) serta elektron yang mengelilinginya. Ukurannya sangat kecil; diameter atom sekitar 10⁻¹⁰ m.",
    examples: [
      "Emas, oksigen, dan karbon tersusun dari atom-atom unsur yang berbeda.",
      "Model atom yang sering digambar dalam pelajaran fisika menunjukkan elektron mengelilingi inti.",
    ],
    keywords: ["inti atom", "elektron", "proton", "materi"],
    art: "atom",
  },
  {
    term: "Dualisme gelombang-partikel",
    slug: "dualisme-gelombang-partikel",
    definition:
      "Sifat cahaya dan materi yang dapat menunjukkan perilaku gelombang sekaligus partikel.",
    explanation:
      "Cahaya dapat berinterferensi seperti gelombang dan berperilaku sebagai foton seperti partikel. Elektron juga dapat berdifraksi seperti gelombang. Prinsip ini dijelaskan oleh mekanika kuantum.",
    examples: [
      "Cahaya yang melewati dua celah sempit membentuk pola interferensi sebagai bukti sifat gelombangnya.",
      "Mikroskop elektron memanfaatkan sifat gelombang elektron untuk memperbesar objek yang sangat kecil.",
    ],
    keywords: ["gelombang", "partikel", "foton", "elektron", "de Broglie"],
    art: "dualism",
  },
  {
    term: "Elektron",
    slug: "elektron",
    definition:
      "Partikel subatom bermuatan negatif yang mengelilingi inti atom.",
    explanation:
      "Elektron memiliki muatan −1,6 × 10⁻¹⁹ C dan massa yang sangat kecil dibandingkan proton. Perpindahan elektron dalam penghantar menghasilkan arus listrik.",
    examples: [
      "Aliran elektron dalam kabel menghasilkan arus listrik yang menyalakan lampu.",
      "Layar TV lama memanfaatkan berkas elektron yang dibelokkan medan magnet untuk membentuk gambar.",
    ],
    keywords: ["muatan negatif", "subatom", "kulit atom", "arus listrik"],
    art: "atom",
  },
  {
    term: "Foton",
    slug: "foton",
    definition:
      "Paket energi terkecil dari gelombang elektromagnetik seperti cahaya.",
    explanation:
      "Energi foton sebanding dengan frekuensi cahaya, yaitu E = h × f dengan h adalah konstanta Planck. Konsep foton menunjukkan bahwa cahaya memiliki sifat partikel sekaligus gelombang.",
    examples: [
      "Panel surya mengubah energi foton cahaya Matahari menjadi energi listrik.",
      "Sensor kamera ponsel mendeteksi foton yang masuk untuk membentuk gambar digital.",
    ],
    keywords: ["kuantum cahaya", "energi", "Planck", "dualisme"],
    formula: "E = h × f",
    formulaNote:
      "E = energi foton (J), h = konstanta Planck (6,63 × 10⁻³⁴ J·s), f = frekuensi (Hz)",
    art: "photon",
  },
  {
    term: "Inti atom",
    slug: "inti-atom",
    definition:
      "Bagian tengah atom yang tersusun atas proton dan neutron.",
    explanation:
      "Inti atom memuat hampir seluruh massa atom dan bermuatan positif karena proton. Jumlah proton menentukan jenis unsur, sedangkan jumlah neutron dapat berbeda dan membentuk isotop.",
    examples: [
      "Reaksi inti atom di Matahari menggabungkan inti hidrogen menjadi helium dan melepaskan energi besar.",
      "Pemeriksaan kedokteran nuklir memanfaatkan zat radioaktif yang memancarkan radiasi dari inti atom.",
    ],
    keywords: ["proton", "neutron", "nukleus", "isotop"],
    art: "nucleus",
  },
  {
    term: "Isotop",
    slug: "isotop",
    definition:
      "Atom-atom dari unsur yang sama yang memiliki jumlah proton sama tetapi jumlah neutron berbeda.",
    explanation:
      "Isotop suatu unsur memiliki nomor atom sama tetapi nomor massa berbeda. Beberapa isotop tidak stabil (radioaktif) dan meluruh dengan memancarkan radiasi.",
    examples: [
      "Karbon-14 adalah isotop radioaktif yang dipakai untuk memperkirakan usia fosil.",
      "Yodium-131 digunakan dalam pengobatan gangguan tiroid.",
    ],
    keywords: ["neutron", "proton", "radioaktif", "nomor massa"],
    art: "isotope",
  },
  {
    term: "Kuantum",
    slug: "kuantum",
    definition:
      "Satuan terkecil energi atau besaran fisika yang terlibat dalam interaksi mikroskopis.",
    explanation:
      "Dalam fisika kuantum, energi, momentum, dan besaran lain sering hanya dapat bernilai kelipatan tertentu atau terkuantisasi. Ini berbeda dengan fisika klasik yang menganggap besaran dapat bernilai kontinu.",
    examples: [
      "Tingkat energi elektron dalam atom bersifat terkuantisasi sehingga atom hanya memancarkan cahaya pada panjang gelombang tertentu.",
      "Laser memanfaatkan transisi energi kuantum elektron untuk memancarkan cahaya yang sejajar.",
    ],
    keywords: ["diskrit", "energi", "mikroskopis", "fisika kuantum"],
    art: "quantum",
  },
  {
    term: "Laser",
    slug: "laser",
    definition:
      "Cahaya yang diperkuat melalui pancaran terstimulasi sehingga menghasilkan berkas sejajar, satu warna, dan berenergi tinggi.",
    explanation:
      "Laser dihasilkan ketika atom dalam medium aktif dipompa energinya lalu memancarkan foton yang seragam dan saling memperkuat. Berkas laser bersifat searah dan tidak menyebar seperti cahaya lampu.",
    examples: [
      "Pena laser dan pemindai barcode di toko memakai laser untuk membaca informasi.",
      "Dokter memakai laser untuk operasi mata yang presisi.",
    ],
    keywords: ["cahaya sejajar", "monokromatik", "foton", "teknologi"],
    art: "laser",
  },
  {
    term: "Mekanika kuantum",
    slug: "mekanika-kuantum",
    definition:
      "Cabang fisika yang mempelajari gerak dan interaksi partikel pada skala atom dan subatom.",
    explanation:
      "Mekanika kuantum menggunakan gelombang dan peluang untuk menggambarkan perilaku elektron, foton, dan partikel kecil lain. Hukum Newton tidak cukup akurat untuk menjelaskan gerak pada skala ini.",
    examples: [
      "Perkembangan komputer, laser, dan MRI berakar pada mekanika kuantum.",
      "Struktur elektron dalam atom dijelaskan oleh mekanika kuantum.",
    ],
    keywords: ["kuantum", "atom", "peluang", "mikroskopis"],
    art: "quantum",
  },
  {
    term: "Neutron",
    slug: "neutron",
    definition:
      "Partikel subatom tidak bermuatan yang berada di dalam inti atom.",
    explanation:
      "Neutron bermassa hampir sama dengan proton. Bersama proton, neutron membentuk inti atom dan membantu menstabilkan inti melalui gaya nuklir kuat.",
    examples: [
      "Reaktor nuklir memanfaatkan neutron untuk memicu reaksi fisi berantai.",
      "Isotop karbon-14 memiliki 6 proton dan 8 neutron di dalam intinya.",
    ],
    keywords: ["netral", "inti atom", "nuklir", "isotop"],
    art: "nucleus",
  },
  {
    term: "Proton",
    slug: "proton",
    definition:
      "Partikel subatom bermuatan positif yang berada di dalam inti atom.",
    explanation:
      "Proton memiliki muatan +1,6 × 10⁻¹⁹ C dan massa sekitar 1.836 kali massa elektron. Jumlah proton dalam inti menentukan nomor atom dan jenis unsur.",
    examples: [
      "Unsur hidrogen memiliki satu proton dalam intinya, sedangkan oksigen memiliki delapan proton.",
      "Terapi proton memanfaatkan proton berkecepatan tinggi untuk mengobati tumor secara presisi.",
    ],
    keywords: ["muatan positif", "inti atom", "nomor atom", "subatom"],
    art: "nucleus",
  },
  {
    term: "Radioaktivitas",
    slug: "radioaktivitas",
    definition:
      "Peristiwa peluruhan inti atom yang tidak stabil dengan memancarkan partikel atau gelombang elektromagnetik.",
    explanation:
      "Inti yang tidak stabil meluruh menjadi inti yang lebih stabil sambil memancarkan sinar alfa, beta, atau gamma. Waktu yang dibutuhkan hingga separuh inti meluruh disebut waktu paruh.",
    examples: [
      "Bahan radioaktif dimanfaatkan untuk radioterapi kanker dengan dosis yang dihitung cermat.",
      "Karbon-14 yang meluruh secara bertahap dipakai untuk menentukan usia temuan arkeologi.",
    ],
    keywords: ["peluruhan", "alfa", "beta", "gamma", "waktu paruh"],
    art: "radiation-symbol",
  },
  {
    term: "Relativitas",
    slug: "relativitas",
    definition:
      "Teori Einstein yang menyatakan bahwa hukum fisika sama bagi semua pengamat dan kecepatan cahaya di ruang hampa selalu sama.",
    explanation:
      "Relativitas khusus menunjukkan bahwa waktu, panjang, dan massa bersifat relatif terhadap pengamat yang bergerak mendekati kecepatan cahaya. Relativitas umum menjelaskan gravitasi sebagai kelengkungan ruang-waktu.",
    examples: [
      "Jam pada satelit GPS berjalan sedikit berbeda dibandingkan jam di Bumi karena efek relativitas, sehingga perlu dikoreksi agar navigasi akurat.",
      "Partikel kosmik yang bergerak mendekati kecepatan cahaya mengalami pemuluran waktu sehingga dapat mencapai permukaan Bumi.",
    ],
    keywords: ["Einstein", "ruang-waktu", "kecepatan cahaya", "GPS"],
    art: "relativity",
  },
  {
    term: "Sinar-X",
    slug: "sinar-x",
    definition:
      "Gelombang elektromagnetik berenergi tinggi dengan panjang gelombang sangat pendek yang dapat menembus jaringan lunak.",
    explanation:
      "Sinar-X dihasilkan ketika elektron berkecepatan tinggi menumbuk logam target dalam tabung sinar-X. Karena mampu menembus jaringan tetapi diserap tulang, sinar-X dipakai untuk radiografi.",
    examples: [
      "Dokter memakai foto Rontgen (sinar-X) untuk memeriksa tulang yang retak.",
      "Petugas bandara memakai mesin sinar-X untuk memeriksa isi tas tanpa membukanya.",
    ],
    keywords: ["Rontgen", "radiografi", "elektromagnetik", "panjang gelombang pendek"],
    art: "xray",
  },
  {
    term: "Sinar gamma",
    slug: "sinar-gamma",
    definition:
      "Radiasi elektromagnetik berenergi paling tinggi yang dipancarkan oleh inti atom radioaktif.",
    explanation:
      "Sinar gamma memiliki daya tembus sangat besar dan tidak bermuatan. Karena berbahaya bagi sel hidup, sinar gamma dimanfaatkan secara terkendali untuk membunuh sel kanker dan mensterilkan alat medis.",
    examples: [
      "Radioterapi menggunakan sinar gamma terarah untuk mengobati tumor.",
      "Alat bedah rumah sakit disterilkan dengan sinar gamma agar bebas kuman.",
    ],
    keywords: ["radioaktif", "energi tinggi", "radioterapi", "sterilisasi"],
    art: "gamma",
  },
  {
    term: "Waktu paruh",
    slug: "waktu-paruh",
    definition:
      "Waktu yang diperlukan agar separuh inti atom radioaktif meluruh.",
    explanation:
      "Waktu paruh tidak dipengaruhi suhu, tekanan, atau reaksi kimia karena peluruhan berlangsung di dalam inti atom. Waktu paruh karbon-14 sekitar 5.730 tahun.",
    examples: [
      "Arkeolog memakai waktu paruh karbon-14 untuk menentukan usia fosil berumur ribuan tahun.",
      "Waktu paruh yodium-131 sekitar 8 hari sehingga cepat hilang dari tubuh pasien.",
    ],
    keywords: ["peluruhan", "radioaktif", "karbon-14", "inti"],
    art: "half-life",
  },
];
