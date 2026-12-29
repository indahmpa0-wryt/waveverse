import type {
  DictionaryCategoryId,
  DictionaryCategoryMeta,
} from "./types";

export const dictionaryCategoryOrder: DictionaryCategoryId[] = [
  "getaran-dan-gelombang",
  "bunyi",
  "mekanika-dan-hukum-newton",
  "optika-dan-cahaya",
  "suhu-dan-kalor",
  "listrik-dan-magnet",
  "fisika-modern",
  "astronomi",
];

export const dictionaryCategories: DictionaryCategoryMeta[] = [
  {
    id: "getaran-dan-gelombang",
    name: "Getaran dan Gelombang",
    tagline:
      "Ayunan, riak air, dan gelombang tali — semuanya adalah getaran yang merambat.",
    description:
      "Istilah pada kategori ini membantu memahami gerak bolak-balik, gelombang transversal dan longitudinal, panjang gelombang, hingga peristiwa resonansi di sekitar kita.",
    topics: ["Getaran & periode", "Gelombang & panjang gelombang", "Resonansi"],
  },
  {
    id: "bunyi",
    name: "Bunyi",
    tagline:
      "Gelombang mekanik yang kita dengar setiap hari, dari percakapan sampai gema di lembah.",
    description:
      "Pelajari bagaimana getaran menjadi bunyi, bagaimana bunyi merambat, serta istilah seperti nada, desibel, efek Doppler, gema, dan ultrasonik.",
    topics: ["Sumber & perambatan", "Nada & intensitas", "Gema & ultrasonik"],
  },
  {
    id: "mekanika-dan-hukum-newton",
    name: "Mekanika dan Hukum Newton",
    tagline:
      "Gaya, gerak, energi, dan momentum yang menjelaskan cara benda bergerak.",
    description:
      "Dari gaya gesek sepatu sampai roket yang meluncur, kategori ini mengumpulkan istilah dasar mekanika dan ketiga Hukum Newton.",
    topics: ["Gaya & Hukum Newton", "Gerak & percepatan", "Energi & momentum"],
  },
  {
    id: "optika-dan-cahaya",
    name: "Optika dan Cahaya",
    tagline:
      "Cermin, lensa, pembiasan, dan warna cahaya yang membentuk cara kita melihat dunia.",
    description:
      "Kenali sifat cahaya, cara kerja mata dan lensa, pembentukan bayangan pada cermin, hingga dispersi cahaya menjadi pelangi.",
    topics: ["Pemantulan & cermin", "Pembiasan & lensa", "Warna & spektrum"],
  },
  {
    id: "suhu-dan-kalor",
    name: "Suhu dan Kalor",
    tagline:
      "Panas, dingin, pemuaian, dan perpindahan energi kalor di sekitar kita.",
    description:
      "Pahami perbedaan suhu dan kalor, cara termometer bekerja, perubahan wujud zat, serta konduksi, konveksi, dan radiasi.",
    topics: ["Suhu & termometer", "Kalor & perubahan wujud", "Perpindahan kalor"],
  },
  {
    id: "listrik-dan-magnet",
    name: "Listrik dan Magnet",
    tagline:
      "Muatan, arus, tegangan, dan medan magnet yang menggerakkan perangkat sehari-hari.",
    description:
      "Mulai dari arus listrik dan Hukum Ohm sampai elektromagnet, gaya Lorentz, dan induksi elektromagnetik pada generator.",
    topics: ["Listrik statis & dinamis", "Rangkaian & hambatan", "Magnet & induksi"],
  },
  {
    id: "fisika-modern",
    name: "Fisika Modern",
    tagline:
      "Dunia atom, foton, dan relativitas yang mengubah cara kita memahami alam semesta.",
    description:
      "Jelajahi konsep abad ke-20 seperti atom, kuantum, radioaktivitas, sinar-X, laser, dan teori relativitas Einstein.",
    topics: ["Atom & inti", "Kuantum & foton", "Relativitas"],
  },
  {
    id: "astronomi",
    name: "Astronomi",
    tagline:
      "Bumi, tata surya, bintang, dan galaksi dalam skala ruang yang sangat luas.",
    description:
      "Kenali benda-benda langit dan fenomena kosmis, dari Bulan dan gerhana hingga nebula, galaksi, dan tahun cahaya.",
    topics: ["Tata surya", "Bintang & galaksi", "Alam semesta"],
  },
];
