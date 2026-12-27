export type QuizDifficulty = "mudah" | "sedang" | "sulit";

export type QuizQuestionType = "pg" | "bs";

export type QuizCategoryId =
  | "getaran-dan-gelombang"
  | "bunyi"
  | "hukum-newton"
  | "optika"
  | "suhu-dan-kalor"
  | "listrik-dan-magnet"
  | "usaha-dan-energi"
  | "gerak-parabola";

interface QuizQuestionBase {
  /** Unik di seluruh bank soal, contoh: "gg-m-01" */
  id: string;
  difficulty: QuizDifficulty;
  question: string;
  explanation: string;
}

export interface QuizMultipleChoiceQuestion extends QuizQuestionBase {
  type: "pg";
  /** Tepat lima pilihan jawaban. */
  options: [string, string, string, string, string];
  /** Teks jawaban benar, harus sama persis dengan salah satu pilihan. */
  answer: string;
}

export interface QuizTrueFalseQuestion extends QuizQuestionBase {
  type: "bs";
  answer: "Benar" | "Salah";
}

export type QuizQuestion = QuizMultipleChoiceQuestion | QuizTrueFalseQuestion;

export interface QuizCategoryMeta {
  id: QuizCategoryId;
  /** mis. "Getaran dan Gelombang" */
  name: string;
  /** Deskripsi singkat untuk kartu kategori. */
  tagline: string;
  /** Deskripsi untuk header halaman kuis. */
  description: string;
  /** Topik utama yang diujikan. */
  topics: string[];
  /** Slug materi terkait di /materi, bila ada. */
  materialSlug?: string;
}

export interface QuizCategorySummary extends QuizCategoryMeta {
  /** Jumlah seluruh soal kategori ini (semua tingkat). */
  totalQuestions: number;
  /** Jumlah soal per tingkat kesulitan. */
  counts: Record<QuizDifficulty, number>;
}

export interface QuizDifficultyMeta {
  id: QuizDifficulty;
  label: string;
  shortDescription: string;
  description: string;
}
