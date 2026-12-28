import {
  experimentCategories,
  experimentDifficultyOrder,
} from "./categories";
import { getaranDanGelombangExperiments } from "./data/getaran-dan-gelombang";
import { bunyiExperiments } from "./data/bunyi";
import { hukumNewtonExperiments } from "./data/hukum-newton-dan-gerak";
import { optikaDanCahayaExperiments } from "./data/optika-dan-cahaya";
import { suhuDanKalorExperiments } from "./data/suhu-dan-kalor";
import { listrikDanMagnetExperiments } from "./data/listrik-dan-magnet";
import type {
  Experiment,
  ExperimentCategoryId,
  ExperimentSummary,
  ExperimentTotals,
} from "./types";

export {
  experimentCategories,
  experimentCategoryOrder,
  experimentDifficulties,
  experimentDifficultyOrder,
  getExperimentCategory,
  getExperimentDifficulty,
} from "./categories";
export type {
  Experiment,
  ExperimentCategoryId,
  ExperimentCategoryMeta,
  ExperimentDifficulty,
  ExperimentDifficultyMeta,
  ExperimentFormula,
  ExperimentObservation,
  ExperimentQuestion,
  ExperimentStep,
  ExperimentSummary,
  ExperimentTheoryPoint,
  ExperimentTotals,
} from "./types";

export const experiments: Experiment[] = [
  ...getaranDanGelombangExperiments,
  ...bunyiExperiments,
  ...hukumNewtonExperiments,
  ...optikaDanCahayaExperiments,
  ...suhuDanKalorExperiments,
  ...listrikDanMagnetExperiments,
];

export function getExperimentBySlug(slug: string): Experiment | undefined {
  return experiments.find((experiment) => experiment.slug === slug);
}

function toSummary(experiment: Experiment): ExperimentSummary {
  return {
    id: experiment.id,
    slug: experiment.slug,
    title: experiment.title,
    category: experiment.category,
    difficulty: experiment.difficulty,
    durationMinutes: experiment.durationMinutes,
    summary: experiment.summary,
    keywords: experiment.keywords,
    stepCount: experiment.steps.length,
    questionCount: experiment.questions.length,
    toolCount: experiment.tools.length,
  };
}

export function getExperimentSummaries(): ExperimentSummary[] {
  return experiments.map(toSummary);
}

export function getExperimentTotals(): ExperimentTotals {
  return {
    categories: experimentCategories.length,
    experiments: experiments.length,
    levels: experimentDifficultyOrder.length,
    totalSteps: experiments.reduce(
      (total, experiment) => total + experiment.steps.length,
      0,
    ),
  };
}

export function getExperimentsByCategory(
  categoryId: ExperimentCategoryId,
): Experiment[] {
  return experiments.filter(
    (experiment) => experiment.category === categoryId,
  );
}

export function getRelatedExperiments(
  slug: string,
  limit = 3,
): ExperimentSummary[] {
  const current = getExperimentBySlug(slug);
  if (!current) {
    return [];
  }

  const sameCategory = experiments.filter(
    (experiment) =>
      experiment.category === current.category && experiment.slug !== slug,
  );
  const otherCategories = experiments.filter(
    (experiment) => experiment.category !== current.category,
  );

  const ordered = [...sameCategory, ...otherCategories].slice(0, limit);
  return ordered.map(toSummary);
}

export function getCategoryExperimentCount(categoryId: ExperimentCategoryId) {
  return experiments.filter(
    (experiment) => experiment.category === categoryId,
  ).length;
}
