"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import type { ExperimentQuestion } from "@/lib/experiments/types";
import { cn } from "@/lib/utils";

const LETTERS = ["A", "B", "C", "D", "E"];

export function ExperimentEvaluation({
  questions,
}: {
  questions: ExperimentQuestion[];
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = questions.filter(
    (question) => answers[question.id] !== undefined,
  ).length;
  const correctCount = useMemo(
    () =>
      questions.filter(
        (question) =>
          answers[question.id] !== undefined &&
          question.options[answers[question.id]] === question.answer,
      ).length,
    [answers, questions],
  );
  const allAnswered = answeredCount === questions.length;
  const score =
    questions.length === 0
      ? 0
      : Math.round((correctCount / questions.length) * 100);

  function choose(question: ExperimentQuestion, optionIndex: number) {
    if (answers[question.id] !== undefined) return;
    setAnswers((current) => ({ ...current, [question.id]: optionIndex }));
  }

  function retry() {
    setAnswers({});
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface/70 p-4 sm:p-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
            Evaluasi pemahaman
          </p>
          <p className="mt-1 text-[13px] text-muted">
            <span className="font-semibold text-foreground">
              {answeredCount} dari {questions.length} soal
            </span>{" "}
            terjawab · pilih satu jawaban untuk melihat pembahasan.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {answeredCount > 0 && (
            <span className="rounded-full border border-line bg-surface px-3 py-1.5 text-[11.5px] font-semibold text-muted">
              Benar {correctCount}/{answeredCount}
            </span>
          )}
          {allAnswered && (
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3.5 py-2 text-[11.5px] font-semibold text-background transition-transform hover:-translate-y-0.5 print:hidden"
            >
              <RotateCcw className="size-3.5" />
              Ulangi evaluasi
            </button>
          )}
        </div>
      </div>

      {allAnswered && (
        <div
          aria-live="polite"
          className="mt-4 flex flex-col gap-4 rounded-[1.5rem] border border-brand/25 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--brand-soft)_78%,transparent),color-mix(in_srgb,var(--accent-soft)_70%,transparent))] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <div className="flex items-start gap-3.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-surface text-brand shadow-[0_12px_28px_-18px_var(--glow)]">
              <Sparkles className="size-5" />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
                Hasil evaluasi
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
                Skor kamu {score} · {correctCount} dari {questions.length} benar
              </h3>
              <p className="mt-1.5 max-w-xl text-[12.5px] leading-relaxed text-muted">
                {score === 100
                  ? "Luar biasa! Kamu sudah memahami seluruh konsep pada eksperimen ini."
                  : score >= 67
                    ? "Bagus! Baca kembali pembahasan soal yang belum tepat, lalu coba ulangi evaluasi."
                    : "Jangan menyerah. Tinjau lagi bagian konsep, analisis, dan pembahasan di bawah, lalu ulangi evaluasinya."}
              </p>
            </div>
          </div>
          <div className="shrink-0 text-left sm:text-right">
            <p className="font-display text-4xl font-semibold leading-none tracking-[-0.04em] text-gradient">
              {score}
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              dari 100
            </p>
          </div>
        </div>
      )}

      <ol className="mt-5 space-y-4 sm:space-y-5">
        {questions.map((question, questionIndex) => {
          const selectedIndex = answers[question.id];
          const answered = selectedIndex !== undefined;
          const isCorrect =
            answered && question.options[selectedIndex] === question.answer;

          return (
            <li
              key={question.id}
              data-question-id={question.id}
              className="rounded-[1.5rem] border border-line bg-surface p-5 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-brand-soft text-[12px] font-bold text-brand">
                  {questionIndex + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[15px] font-semibold leading-relaxed tracking-[-0.01em] text-foreground sm:text-[16px]">
                    {question.question}
                  </p>

                  <div
                    role="group"
                    aria-label={`Pilihan jawaban soal ${questionIndex + 1}`}
                    className="mt-4 grid gap-2.5"
                  >
                    {question.options.map((option, optionIndex) => {
                      const isSelected = selectedIndex === optionIndex;
                      const isAnswer =
                        option === question.answer && answered;
                      const showWrong = answered && isSelected && !isCorrect;
                      return (
                        <button
                          key={option}
                          type="button"
                          data-option-index={optionIndex}
                          aria-pressed={isSelected}
                          disabled={answered}
                          onClick={() => choose(question, optionIndex)}
                          className={cn(
                            "flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-[13px] leading-relaxed transition-all duration-200",
                            !answered &&
                              "border-line bg-surface-2/45 text-foreground hover:border-brand/50 hover:bg-surface-2",
                            answered &&
                              isAnswer &&
                              "border-emerald-500/60 bg-emerald-500/10 text-foreground dark:border-emerald-400/55",
                            showWrong &&
                              "border-rose-500/60 bg-rose-500/10 text-foreground dark:border-rose-400/55",
                            answered &&
                              !isAnswer &&
                              !showWrong &&
                              "border-line bg-surface-2/30 text-muted opacity-65",
                            !answered && "cursor-pointer",
                            answered && "cursor-default",
                          )}
                        >
                          <span
                            className={cn(
                              "grid size-6 shrink-0 place-items-center rounded-lg text-[11px] font-bold",
                              !answered && "bg-surface text-muted",
                              answered &&
                                isAnswer &&
                                "bg-emerald-500 text-white dark:text-[#04130d]",
                              showWrong && "bg-rose-500 text-white",
                              answered &&
                                !isAnswer &&
                                !showWrong &&
                                "bg-surface text-muted",
                            )}
                          >
                            {LETTERS[optionIndex] ?? optionIndex + 1}
                          </span>
                          <span className="min-w-0 flex-1">{option}</span>
                          {answered && isAnswer && (
                            <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-emerald-600 dark:text-emerald-300" />
                          )}
                          {showWrong && (
                            <XCircle className="mt-0.5 size-4.5 shrink-0 text-rose-600 dark:text-rose-300" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {answered && (
                    <div
                      aria-live="polite"
                      className={cn(
                        "mt-4 rounded-xl border px-4 py-3.5",
                        isCorrect
                          ? "border-emerald-500/30 bg-emerald-500/[0.07]"
                          : "border-rose-500/30 bg-rose-500/[0.06]",
                      )}
                    >
                      <p
                        className={cn(
                          "flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em]",
                          isCorrect
                            ? "text-emerald-700 dark:text-emerald-300"
                            : "text-rose-700 dark:text-rose-300",
                        )}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="size-3.5" />
                        ) : (
                          <XCircle className="size-3.5" />
                        )}
                        {isCorrect ? "Tepat!" : "Belum tepat"}
                      </p>
                      {!isCorrect && (
                        <p className="mt-2 text-[12.5px] font-semibold text-foreground">
                          Jawaban benar: {LETTERS[question.options.indexOf(question.answer)] ?? "–"}.{" "}
                          {question.answer}
                        </p>
                      )}
                      <p className="mt-1.5 flex items-start gap-2 text-[12.5px] leading-relaxed text-muted">
                        <Lightbulb className="mt-0.5 size-3.5 shrink-0 text-amber-500 dark:text-amber-300" />
                        <span>
                          <span className="font-semibold text-foreground">
                            Pembahasan:{" "}
                          </span>
                          {question.explanation}
                        </span>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
