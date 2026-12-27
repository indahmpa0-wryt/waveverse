import type {
  QuizCategoryMeta,
  QuizDifficulty,
  QuizDifficultyMeta,
} from "./types";

export const quizCategories: QuizCategoryMeta[] = [
  {
    id: "getaran-dan-gelombang",
    name: "Getaran dan Gelombang",
    tagline:
      "Dari ayunan bandul sampai gelombang berjalan: periode, frekuensi, panjang gelombang, dan cepat rambat.",
    description:
      "Pelajari getaran pada bandul dan pegas, ciri gelombang transversal dan longitudinal, hingga hubungan panjang gelombang, frekuensi, dan cepat rambat.",
    topics: ["Periode & frekuensi", "Gelombang berjalan", "Resonansi & difraksi"],
    materialSlug: "getaran-dan-gelombang",
  },
  {
    id: "bunyi",
    name: "Bunyi",
    tagline:
      "Kenali sifat bunyi, cepat rambat di berbagai medium, gema, resonansi, dan efek Doppler.",
    description:
      "Mulai dari syarat terdengarnya bunyi dan cepat rambatnya di zat padat, cair, serta gas, sampai gema, resonansi, taraf intensitas, dan efek Doppler.",
    topics: ["Sifat & cepat rambat bunyi", "Gema & resonansi", "Efek Doppler"],
  },
  {
    id: "hukum-newton",
    name: "Hukum Newton",
    tagline:
      "Pahami hukum I, II, dan III Newton lewat gaya, massa, percepatan, gesekan, dan lift.",
    description:
      "Latih pemahaman tentang kelembaman, hubungan gaya–massa–percepatan, aksi-reaksi, gaya normal, gaya gesek, serta penerapannya pada lift dan bidang miring.",
    topics: ["Hukum I, II, III Newton", "Gaya normal & gesek", "Lift & bidang miring"],
    materialSlug: "hukum-newton",
  },
  {
    id: "optika",
    name: "Optika",
    tagline:
      "Telusuri sifat cahaya, pemantulan, pembiasan, cermin, lensa, dan alat optik di sekitar kita.",
    description:
      "Uji pemahaman tentang pemantulan dan pembiasan cahaya, pembentukan bayangan pada cermin dan lensa, kekuatan lensa, cacat mata, serta alat optik.",
    topics: ["Pemantulan & pembiasan", "Cermin & lensa", "Alat optik"],
    materialSlug: "optika-geometri",
  },
  {
    id: "suhu-dan-kalor",
    name: "Suhu dan Kalor",
    tagline:
      "Bandingkan skala suhu, hitung kalor, pahami perubahan wujud, dan perpindahan kalor.",
    description:
      "Pelajari konversi skala termometer, pemuaian, kalor jenis, kalor lebur, Asas Black, sampai perpindahan kalor secara konduksi, konveksi, dan radiasi.",
    topics: ["Skala suhu & pemuaian", "Kalor & perubahan wujud", "Konduksi, konveksi, radiasi"],
    materialSlug: "suhu-dan-kalor",
  },
  {
    id: "listrik-dan-magnet",
    name: "Listrik dan Magnet",
    tagline:
      "Dari Hukum Ohm, rangkaian seri-paralel, daya listrik, sampai magnet dan induksi elektromagnetik.",
    description:
      "Latih pemahaman tentang arus, tegangan, hambatan, rangkaian seri dan paralel, energi listrik, kemagnetan, trafo, dan induksi elektromagnetik.",
    topics: ["Hukum Ohm & rangkaian", "Energi & daya listrik", "Magnet & induksi"],
    materialSlug: "listrik-magnet-dasar",
  },
  {
    id: "usaha-dan-energi",
    name: "Usaha dan Energi",
    tagline:
      "Hitung usaha, energi kinetik dan potensial, daya, serta terapkan hukum kekekalan energi.",
    description:
      "Pelajari cara menghitung usaha berbagai gaya, energi kinetik dan potensial, hubungan usaha dengan energi, daya, efisiensi, dan hukum kekekalan energi mekanik.",
    topics: ["Usaha & daya", "Energi kinetik & potensial", "Kekekalan energi"],
  },
  {
    id: "gerak-parabola",
    name: "Gerak Parabola",
    tagline:
      "Bedah gerak lurus, jatuh bebas, dan lintasan parabola dengan komponen kecepatan yang jelas.",
    description:
      "Uji pemahaman tentang GLB dan GLBB, gerak jatuh bebas, komponen kecepatan awal, titik tertinggi, waktu terbang, dan jarak terjauh gerak parabola.",
    topics: ["GLB & GLBB", "Jatuh bebas", "Gerak parabola"],
    materialSlug: "gerak-parabola",
  },
];

export const quizDifficultyOrder: QuizDifficulty[] = ["mudah", "sedang", "sulit"];

export const quizDifficulties: QuizDifficultyMeta[] = [
  {
    id: "mudah",
    label: "Mudah",
    shortDescription: "Konsep dasar & hitungan sederhana",
    description: "Cocok untuk mengingat kembali konsep inti dan rumus dasar.",
  },
  {
    id: "sedang",
    label: "Sedang",
    shortDescription: "Penerapan rumus & analisis singkat",
    description: "Mulai menggabungkan beberapa konsep dengan perhitungan bertahap.",
  },
  {
    id: "sulit",
    label: "Sulit",
    shortDescription: "Analisis mendalam & soal bertahap",
    description: "Tantangan untuk siswa yang sudah siap mengerjakan soal bertingkat.",
  },
];

export function getQuizCategory(categoryId: string) {
  return quizCategories.find((category) => category.id === categoryId);
}

export function getQuizDifficulty(difficulty: string) {
  return quizDifficulties.find((item) => item.id === difficulty);
}
