import { quizCategories, quizDifficulties } from "./categories";
import { questionBank } from "./questions";
import { QUIZ_SESSION_LENGTH } from "./session";
import type {
  QuizCategoryId,
  QuizCategorySummary,
  QuizDifficulty,
  QuizQuestion,
} from "./types";

export {
  quizCategories,
  quizDifficulties,
  getQuizCategory,
  getQuizDifficulty,
  quizDifficultyOrder,
} from "./categories";
export { QUIZ_SESSION_LENGTH } from "./session";
export type {
  QuizCategoryId,
  QuizCategoryMeta,
  QuizCategorySummary,
  QuizDifficulty,
  QuizDifficultyMeta,
  QuizQuestion,
  QuizQuestionType,
} from "./types";

export function getQuizQuestions(
  categoryId: QuizCategoryId,
  difficulty: QuizDifficulty,
): QuizQuestion[] {
  return (questionBank[categoryId] ?? []).filter(
    (question) => question.difficulty === difficulty,
  );
}

export function getQuizCategorySummaries(): QuizCategorySummary[] {
  return quizCategories.map((category) => {
    const questions = questionBank[category.id] ?? [];
    const counts: Record<QuizDifficulty, number> = {
      mudah: 0,
      sedang: 0,
      sulit: 0,
    };
    for (const question of questions) {
      counts[question.difficulty] += 1;
    }
    return { ...category, totalQuestions: questions.length, counts };
  });
}

export function getQuizTotals() {
  const summaries = getQuizCategorySummaries();
  return {
    categories: summaries.length,
    questions: summaries.reduce((sum, item) => sum + item.totalQuestions, 0),
    levels: quizDifficulties.length,
    sessionLength: QUIZ_SESSION_LENGTH,
  };
}
