import type {
  ExperimentCategoryId,
  ExperimentCategoryMeta,
  ExperimentDifficulty,
  ExperimentDifficultyMeta,
} from "./types";

export const experimentCategoryOrder: ExperimentCategoryId[] = [
  "getaran-dan-gelombang",
  "bunyi",
  "hukum-newton-dan-gerak",
  "optika-dan-cahaya",
  "suhu-dan-kalor",
  "listrik-dan-magnet",
];

export const experimentCategories: ExperimentCategoryMeta[] = [
  {
    id: "getaran-dan-gelombang",
    name: "Getaran dan Gelombang",
    tagline:
      "Amati ayunan bandul, rambatan gelombang pada tali, dan resonansi lewat alat sehari-hari.",
    description:
      "Eksperimen pada kategori ini membantu memahami periode, frekuensi, panjang gelombang, cepat rambat, serta peristiwa resonansi melalui pengamatan langsung.",
    topics: ["Periode & frekuensi", "Gelombang tali", "Resonansi"],
    materialSlug: "getaran-dan-gelombang",
  },
  {
    id: "bunyi",
    name: "Bunyi",
    tagline:
      "Buktikan bahwa bunyi adalah gelombang mekanik yang merambat melalui medium bergetar.",
    description:
      "Uji bagaimana getaran menghasilkan bunyi, bagaimana bunyi merambat melalui benang atau udara, dan bagaimana tinggi rendah nada serta gema dapat diamati.",
    topics: ["Sumber & perambatan bunyi", "Resonansi gelas", "Gema & cepat rambat"],
  },
  {
    id: "hukum-newton-dan-gerak",
    name: "Hukum Newton dan Gerak",
    tagline:
      "Selidiki kelembaman, hubungan gaya–massa–percepatan, dan gaya gesek dengan alat sederhana.",
    description:
      "Eksperimen di sini mengajak kamu membuktikan Hukum I, II, dan III Newton serta mengukur gaya gesek melalui percobaan yang mudah diulang.",
    topics: ["Kelembaman (Hukum I)", "Gaya & percepatan", "Gaya gesek"],
    materialSlug: "hukum-newton",
  },
  {
    id: "optika-dan-cahaya",
    name: "Optika dan Cahaya",
    tagline:
      "Telusuri pembiasan, pembentukan bayangan, dan penguraian cahaya dengan air, cermin, dan kaleng bekas.",
    description:
      "Amati bagaimana cahaya dibelokkan saat berpindah medium, bagaimana bayangan terbentuk tanpa lensa, dan bagaimana cahaya putih terurai menjadi spektrum warna.",
    topics: ["Pembiasan cahaya", "Kamera lubang jarum", "Dispersi cahaya"],
    materialSlug: "optika-geometri",
  },
  {
    id: "suhu-dan-kalor",
    name: "Suhu dan Kalor",
    tagline:
      "Amati perpindahan kalor, pemuaian zat cair, dan kalor lebur es melalui percobaan dapur.",
    description:
      "Eksperimen pada kategori ini menunjukkan bahwa kalor berpindah dari benda bersuhu lebih tinggi ke benda bersuhu lebih rendah dan dapat mengubah wujud zat.",
    topics: ["Konduksi kalor", "Pemuaian zat cair", "Kalor lebur"],
    materialSlug: "suhu-dan-kalor",
  },
  {
    id: "listrik-dan-magnet",
    name: "Listrik dan Magnet",
    tagline:
      "Rakit rangkaian listrik, buat elektromagnet dari paku, dan amati induksi elektromagnetik.",
    description:
      "Pahami arus, tegangan, dan hambatan lewat rangkaian seri-paralel, lalu jelajahi hubungan listrik dan magnet melalui elektromagnet serta induksi.",
    topics: ["Rangkaian seri & paralel", "Elektromagnet", "Induksi elektromagnetik"],
    materialSlug: "listrik-magnet-dasar",
  },
];

export const experimentDifficultyOrder: ExperimentDifficulty[] = [
  "mudah",
  "sedang",
  "sulit",
];

export const experimentDifficulties: ExperimentDifficultyMeta[] = [
  {
    id: "mudah",
    label: "Mudah",
    shortDescription: "Alat sederhana & langkah singkat",
    description:
      "Cocok untuk percobaan pertama di rumah atau di kelas dengan alat yang mudah ditemukan.",
  },
  {
    id: "sedang",
    label: "Sedang",
    shortDescription: "Ada pengukuran & pencatatan data",
    description:
      "Mengajak mengukur, membandingkan, dan mencatat hasil dengan lebih teliti.",
  },
  {
    id: "sulit",
    label: "Sulit",
    shortDescription: "Analisis data & variabel lebih dalam",
    description:
      "Untuk yang siap mengolah data, membuat grafik sederhana, dan menarik kesimpulan.",
  },
];

export function getExperimentCategory(categoryId: string) {
  return experimentCategories.find((category) => category.id === categoryId);
}

export function getExperimentDifficulty(difficulty: string) {
  return experimentDifficulties.find((item) => item.id === difficulty);
}
