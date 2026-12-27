import type { QuizDifficulty, QuizQuestion, QuizQuestionType } from "./types";

export const QUIZ_SESSION_LENGTH = 10;

export interface QuizSessionQuestion {
  id: string;
  type: QuizQuestionType;
  difficulty: QuizDifficulty;
  question: string;
  /** Pilihan yang sudah diacak untuk pilihan ganda, atau ["Benar", "Salah"]. */
  options: string[];
  answer: string;
  explanation: string;
}

/** Fisher–Yates shuffle; mengembalikan array baru tanpa mengubah array asli. */
export function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function toSessionQuestion(question: QuizQuestion): QuizSessionQuestion {
  return {
    id: question.id,
    type: question.type,
    difficulty: question.difficulty,
    question: question.question,
    options:
      question.type === "pg" ? shuffle(question.options) : ["Benar", "Salah"],
    answer: question.answer,
    explanation: question.explanation,
  };
}

/**
 * Menyusun sesi kuis acak dari bank soal: soal dan pilihan jawaban diacak,
 * dan komposisinya menjaga agar ada pilihan ganda sekaligus benar/salah.
 */
export function buildQuizSession(
  pool: readonly QuizQuestion[],
  length = QUIZ_SESSION_LENGTH,
): QuizSessionQuestion[] {
  const target = Math.min(length, pool.length);
  if (target === 0) return [];

  const multipleChoice = shuffle(pool.filter((question) => question.type === "pg"));
  const trueFalse = shuffle(pool.filter((question) => question.type === "bs"));

  // Untuk 10 soal dengan bank 8 PG + 4 BS, hasilnya 7 pilihan ganda + 3 benar/salah.
  const trueFalseCount = Math.min(
    trueFalse.length,
    Math.max(1, Math.round(target * 0.3)),
  );
  const multipleChoiceCount = Math.min(
    multipleChoice.length,
    target - trueFalseCount,
  );

  const chosen: QuizQuestion[] = [
    ...multipleChoice.slice(0, multipleChoiceCount),
    ...trueFalse.slice(0, trueFalseCount),
  ];

  if (chosen.length < target) {
    const chosenIds = new Set(chosen.map((question) => question.id));
    for (const question of shuffle(pool)) {
      if (chosen.length >= target) break;
      if (!chosenIds.has(question.id)) {
        chosen.push(question);
        chosenIds.add(question.id);
      }
    }
  }

  return shuffle(chosen).map(toSessionQuestion);
}
