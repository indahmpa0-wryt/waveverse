export type DictionaryCategoryId =
  | "getaran-dan-gelombang"
  | "bunyi"
  | "mekanika-dan-hukum-newton"
  | "optika-dan-cahaya"
  | "suhu-dan-kalor"
  | "listrik-dan-magnet"
  | "fisika-modern"
  | "astronomi";

export interface DictionaryCategoryMeta {
  id: DictionaryCategoryId;
  name: string;
  tagline: string;
  description: string;
  topics: string[];
}

/** Data mentah satu istilah sebelum dilengkapi kategori dan huruf awal. */
export interface DictionaryTermInput {
  term: string;
  slug: string;
  definition: string;
  explanation: string;
  examples: string[];
  keywords: string[];
  /** Rumus ringkas dalam teks biasa, mis. "v = λ × f". */
  formula?: string;
  /** Keterangan simbol dan satuan untuk rumus. */
  formulaNote?: string;
  /** Kunci ilustrasi kategori, lihat components/dictionary/art. */
  art: string;
}

export interface DictionaryTerm extends DictionaryTermInput {
  category: DictionaryCategoryId;
  /** Huruf awal istilah (A–Z) untuk pengelompokan abjad. */
  letter: string;
}

export interface DictionaryTermSummary {
  slug: string;
  term: string;
  category: DictionaryCategoryId;
  letter: string;
  definition: string;
  keywords: string[];
  art: string;
  /** Contoh pertama untuk pratinjau di kartu. */
  example: string;
  hasFormula: boolean;
}

export interface DictionaryTotals {
  terms: number;
  categories: number;
  letters: number;
  formulas: number;
}
