export type ExperimentCategoryId =
  | "getaran-dan-gelombang"
  | "bunyi"
  | "hukum-newton-dan-gerak"
  | "optika-dan-cahaya"
  | "suhu-dan-kalor"
  | "listrik-dan-magnet";

export type ExperimentDifficulty = "mudah" | "sedang" | "sulit";

export interface ExperimentCategoryMeta {
  id: ExperimentCategoryId;
  name: string;
  tagline: string;
  description: string;
  topics: string[];
  materialSlug?: string;
}

export interface ExperimentDifficultyMeta {
  id: ExperimentDifficulty;
  label: string;
  shortDescription: string;
  description: string;
}

export interface ExperimentTheoryPoint {
  title: string;
  text: string;
}

export interface ExperimentFormula {
  expression: string;
  caption: string;
}

export interface ExperimentStep {
  title: string;
  detail: string;
  tip: string;
}

export interface ExperimentObservation {
  intro: string;
  columns: string[];
  rows: string[][];
  note: string;
}

export interface ExperimentQuestion {
  id: string;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface Experiment {
  id: string;
  slug: string;
  title: string;
  category: ExperimentCategoryId;
  difficulty: ExperimentDifficulty;
  /** Estimasi waktu pengerjaan dalam menit. */
  durationMinutes: number;
  /** Deskripsi singkat satu sampai dua kalimat. */
  summary: string;
  keywords: string[];
  purpose: string[];
  theory: {
    intro: string;
    points: ExperimentTheoryPoint[];
    formulas: ExperimentFormula[];
  };
  tools: string[];
  safety: string[];
  steps: ExperimentStep[];
  observation: ExperimentObservation;
  expectedResults: string[];
  analysis: string[];
  conclusion: string[];
  questions: ExperimentQuestion[];
}

export interface ExperimentSummary {
  id: string;
  slug: string;
  title: string;
  category: ExperimentCategoryId;
  difficulty: ExperimentDifficulty;
  durationMinutes: number;
  summary: string;
  keywords: string[];
  stepCount: number;
  questionCount: number;
  toolCount: number;
}

export interface ExperimentTotals {
  categories: number;
  experiments: number;
  levels: number;
  totalSteps: number;
}
