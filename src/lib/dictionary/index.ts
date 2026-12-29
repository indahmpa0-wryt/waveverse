import { dictionaryCategories } from "./categories";
import { getaranDanGelombangTerms } from "./data/getaran-dan-gelombang";
import { bunyiTerms } from "./data/bunyi";
import { mekanikaTerms } from "./data/mekanika-dan-hukum-newton";
import { optikaTerms } from "./data/optika-dan-cahaya";
import { suhuDanKalorTerms } from "./data/suhu-dan-kalor";
import { listrikDanMagnetTerms } from "./data/listrik-dan-magnet";
import { fisikaModernTerms } from "./data/fisika-modern";
import { astronomiTerms } from "./data/astronomi";
import type {
  DictionaryCategoryId,
  DictionaryTerm,
  DictionaryTermInput,
  DictionaryTermSummary,
  DictionaryTotals,
} from "./types";

export {
  dictionaryCategories,
  dictionaryCategoryOrder,
} from "./categories";
export type {
  DictionaryCategoryId,
  DictionaryCategoryMeta,
  DictionaryTerm,
  DictionaryTermInput,
  DictionaryTermSummary,
  DictionaryTotals,
} from "./types";

function withCategory(
  category: DictionaryCategoryId,
  inputs: DictionaryTermInput[],
): DictionaryTerm[] {
  return inputs.map((item) => ({
    ...item,
    category,
    letter: item.term.trim().charAt(0).toUpperCase(),
  }));
}

function sortTerms(terms: DictionaryTerm[]): DictionaryTerm[] {
  return [...terms].sort(
    (a, b) =>
      a.term.localeCompare(b.term, "id", { sensitivity: "base" }) ||
      a.slug.localeCompare(b.slug),
  );
}

export const dictionaryTerms: DictionaryTerm[] = sortTerms([
  ...withCategory("getaran-dan-gelombang", getaranDanGelombangTerms),
  ...withCategory("bunyi", bunyiTerms),
  ...withCategory("mekanika-dan-hukum-newton", mekanikaTerms),
  ...withCategory("optika-dan-cahaya", optikaTerms),
  ...withCategory("suhu-dan-kalor", suhuDanKalorTerms),
  ...withCategory("listrik-dan-magnet", listrikDanMagnetTerms),
  ...withCategory("fisika-modern", fisikaModernTerms),
  ...withCategory("astronomi", astronomiTerms),
]);

export const dictionaryAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export function getDictionaryCategory(categoryId: string) {
  return dictionaryCategories.find((category) => category.id === categoryId);
}

export function getDictionaryTermBySlug(
  slug: string,
): DictionaryTerm | undefined {
  return dictionaryTerms.find((term) => term.slug === slug);
}

function toSummary(term: DictionaryTerm): DictionaryTermSummary {
  return {
    slug: term.slug,
    term: term.term,
    category: term.category,
    letter: term.letter,
    definition: term.definition,
    keywords: term.keywords,
    art: term.art,
    example: term.examples[0] ?? "",
    hasFormula: Boolean(term.formula),
  };
}

export function getDictionaryTermSummaries(): DictionaryTermSummary[] {
  return dictionaryTerms.map(toSummary);
}

export function getDictionaryTotals(): DictionaryTotals {
  return {
    terms: dictionaryTerms.length,
    categories: dictionaryCategories.length,
    letters: new Set(dictionaryTerms.map((term) => term.letter)).size,
    formulas: dictionaryTerms.filter((term) => term.formula).length,
  };
}

export function getDictionaryTermsByCategory(
  categoryId: DictionaryCategoryId,
): DictionaryTerm[] {
  return dictionaryTerms.filter((term) => term.category === categoryId);
}

export function getDictionaryCategoryCount(
  categoryId: DictionaryCategoryId,
): number {
  return dictionaryTerms.filter((term) => term.category === categoryId).length;
}

export function getDictionaryLetterCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const letter of dictionaryAlphabet) counts[letter] = 0;
  for (const term of dictionaryTerms) {
    counts[term.letter] = (counts[term.letter] ?? 0) + 1;
  }
  return counts;
}

export function getAdjacentDictionaryTerms(slug: string): {
  previous?: DictionaryTermSummary;
  next?: DictionaryTermSummary;
} {
  const index = dictionaryTerms.findIndex((term) => term.slug === slug);
  if (index === -1) return {};
  return {
    previous:
      index > 0 ? toSummary(dictionaryTerms[index - 1]) : undefined,
    next:
      index < dictionaryTerms.length - 1
        ? toSummary(dictionaryTerms[index + 1])
        : undefined,
  };
}

export function getRelatedDictionaryTerms(
  slug: string,
  limit = 4,
): DictionaryTermSummary[] {
  const current = getDictionaryTermBySlug(slug);
  if (!current) return [];

  const sameCategory = dictionaryTerms.filter(
    (term) => term.category === current.category && term.slug !== slug,
  );

  // Pilih istilah sekategori yang berdekatan secara abjad, lalu lengkapi
  // dengan istilah lain bila jumlahnya kurang.
  const index = sameCategory.findIndex(
    (term) =>
      term.term.localeCompare(current.term, "id", { sensitivity: "base" }) > 0,
  );
  const pivot = index === -1 ? sameCategory.length : index;
  const ordered = [
    ...sameCategory.slice(Math.max(0, pivot - 2), pivot),
    ...sameCategory.slice(pivot, pivot + 2),
    ...sameCategory,
  ];

  const seen = new Set<string>();
  const related: DictionaryTerm[] = [];
  for (const term of ordered) {
    if (related.length >= limit) break;
    if (seen.has(term.slug) || term.slug === slug) continue;
    seen.add(term.slug);
    related.push(term);
  }

  if (related.length < limit) {
    for (const term of dictionaryTerms) {
      if (related.length >= limit) break;
      if (seen.has(term.slug) || term.slug === slug) continue;
      seen.add(term.slug);
      related.push(term);
    }
  }

  return related.map(toSummary);
}

export function getDictionaryCategoryLetterCounts(
  categoryId: DictionaryCategoryId,
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const letter of dictionaryAlphabet) counts[letter] = 0;
  for (const term of dictionaryTerms) {
    if (term.category === categoryId) {
      counts[term.letter] = (counts[term.letter] ?? 0) + 1;
    }
  }
  return counts;
}
