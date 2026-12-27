"use client";

import type { RefObject } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Lightbulb,
  PartyPopper,
  Shuffle,
  Sparkles,
  Target,
  Trophy,
  XCircle,
} from "lucide-react";
import {
  quizDifficulties,
  quizDifficultyOrder,
} from "@/lib/quiz/categories";
import type { QuizSessionQuestion } from "@/lib/quiz/session";
import type { QuizCategoryMeta, QuizDifficultyMeta } from "@/lib/quiz/types";
import { cn } from "@/lib/utils";
import { formatDuration } from "./format";
import { categoryVisuals, difficultyVisuals } from "./quiz-theme";

export interface QuizAnswerRecord {
  question: QuizSessionQuestion;
  selected: string;
  isCorrect: boolean;
}

interface ScoreTheme {
  /** Warna utama untuk cincin nilai (inline, aman di mode terang & gelap). */
  color: string;
  tile: string;
  chip: string;
}

function getScoreTheme(percentage: number): ScoreTheme {
  if (percentage >= 80) {
    return {
      color: "#10b981",
      tile: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300",
      chip: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300",
    };
  }
  if (percentage >= 60) {
    return {
      color: "#f59e0b",
      tile: "bg-amber-500/10 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300",
      chip: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:border-amber-400/25 dark:text-amber-300",
    };
  }
  return {
    color: "#f43f5e",
    tile: "bg-rose-500/10 text-rose-600 dark:bg-rose-400/15 dark:text-rose-300",
    chip: "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:border-rose-400/25 dark:text-rose-300",
  };
}

function getFeedback(percentage: number) {
  if (percentage === 100) {
    return {
      title: "Sempurna! Semua jawabanmu benar.",
      message:
        "Konsepmu sudah matang. Coba level yang lebih tinggi atau kategori lain untuk tantangan baru.",
    };
  }
  if (percentage >= 80) {
    return {
      title: "Luar biasa, hasilmu sangat baik!",
      message:
        "Pemahamanmu sudah kuat. Baca ulang pembahasan soal yang terlewat, lalu uji lagi dengan soal acak berikutnya.",
    };
  }
  if (percentage >= 60) {
    return {
      title: "Bagus, terus tingkatkan!",
      message:
        "Kamu sudah memahami sebagian besar konsep. Pelajari pembahasan di bawah, lalu coba lagi agar makin mantap.",
    };
  }
  return {
    title: "Semangat, jangan menyerah!",
    message:
      "Setiap salah itu bagian dari belajar. Baca pembahasan tiap soal dengan tenang, lalu ulangi kuis ini.",
  };
}

const answerTypes: Record<QuizSessionQuestion["type"], string> = {
  pg: "Pilihan Ganda",
  bs: "Benar atau Salah",
};

function ReviewItem({
  answer,
  number,
}: {
  answer: QuizAnswerRecord;
  number: number;
}) {
  const { question, selected, isCorrect } = answer;

  return (
    <li className="rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
          Soal {number}
        </span>
        <span className="rounded-full border border-line bg-surface-2/60 px-2.5 py-0.5 text-[10px] font-medium text-muted">
          {answerTypes[question.type]}
        </span>
        <span
          className={cn(
            "ml-auto inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-semibold",
            isCorrect
              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300"
              : "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:border-rose-400/25 dark:text-rose-300",
          )}
        >
          {isCorrect ? (
            <CheckCircle2 className="size-3.5" />
          ) : (
            <XCircle className="size-3.5" />
          )}
          {isCorrect ? "Jawaban benar" : "Belum tepat"}
        </span>
      </div>

      <p className="mt-3 text-[14.5px] font-medium leading-relaxed text-foreground">
        {question.question}
      </p>

      <div className="mt-4 grid gap-2">
        {isCorrect ? (
          <p className="flex items-start gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-foreground">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span className="min-w-0 break-words">
              <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                Jawabanmu:{" "}
              </span>
              {selected}
            </span>
          </p>
        ) : (
          <>
            <p className="flex items-start gap-2.5 rounded-xl border border-rose-500/25 bg-rose-500/[0.07] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-foreground">
              <XCircle className="mt-0.5 size-4 shrink-0 text-rose-600 dark:text-rose-400" />
              <span className="min-w-0 break-words">
                <span className="font-semibold text-rose-700 dark:text-rose-300">
                  Jawabanmu:{" "}
                </span>
                {selected}
              </span>
            </p>
            <p className="flex items-start gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-foreground">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="min-w-0 break-words">
                <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                  Jawaban benar:{" "}
                </span>
                {question.answer}
              </span>
            </p>
          </>
        )}
      </div>

      <div className="mt-3 rounded-xl border border-line bg-surface-2/50 px-4 py-3.5">
        <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
          <Lightbulb className="size-3.5" />
          Pembahasan
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          {question.explanation}
        </p>
      </div>
    </li>
  );
}

export function QuizResult({
  category,
  difficulty,
  answers,
  elapsedSeconds,
  onRestart,
  headingRef,
}: {
  category: QuizCategoryMeta;
  difficulty: QuizDifficultyMeta;
  answers: QuizAnswerRecord[];
  elapsedSeconds: number;
  onRestart: () => void;
  headingRef: RefObject<HTMLHeadingElement | null>;
}) {
  const total = answers.length;
  const correct = answers.filter((answer) => answer.isCorrect).length;
  const wrong = total - correct;
  // Setiap soal bernilai 10 poin sehingga nilai akhir 0–100.
  const percentage = total === 0 ? 0 : Math.round((correct / total) * 100);
  const score = total === 10 ? correct * 10 : percentage;
  const theme = getScoreTheme(percentage);
  const feedback = getFeedback(percentage);
  const CategoryIcon = categoryVisuals[category.id].icon;
  const DifficultyIcon = difficultyVisuals[difficulty.id].icon;

  const tiles = [
    {
      label: "Jawaban Benar",
      value: String(correct),
      hint: `dari ${total} soal`,
      icon: CheckCircle2,
      tile: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300",
    },
    {
      label: "Jawaban Salah",
      value: String(wrong),
      hint: `dari ${total} soal`,
      icon: XCircle,
      tile: "bg-rose-500/10 text-rose-600 dark:bg-rose-400/15 dark:text-rose-300",
    },
    {
      label: "Nilai Akhir",
      value: String(score),
      hint: "skala 0–100",
      icon: Trophy,
      tile: "bg-brand/10 text-brand dark:bg-cyan-400/15 dark:text-cyan-300",
    },
    {
      label: "Persentase",
      value: `${percentage}%`,
      hint: "jawaban benar",
      icon: Target,
      tile: "bg-accent/10 text-accent dark:bg-violet-400/15 dark:text-violet-300",
    },
    {
      label: "Waktu Pengerjaan",
      value: formatDuration(elapsedSeconds),
      hint: "menit : detik",
      icon: Clock3,
      tile: "bg-surface-2 text-muted",
    },
  ];

  return (
    <div className="space-y-10">
      <motion.section
        aria-labelledby="hasil-kuis"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[1.8rem] border border-line bg-surface/70 p-5 backdrop-blur sm:p-8 lg:p-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: theme.color }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-16 size-64 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="relative grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-10">
          <div className="flex justify-center">
            <div
              role="img"
              aria-label={`Nilai akhir ${score} dari 100`}
              className="relative grid size-40 place-items-center sm:size-44"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full opacity-25 blur-2xl"
                style={{ backgroundColor: theme.color }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full"
                style={{
                  background: `conic-gradient(from -90deg, ${theme.color} 0deg ${
                    percentage * 3.6
                  }deg, var(--surface-2) ${percentage * 3.6}deg 360deg)`,
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-[11px] rounded-full bg-surface shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
              <div className="relative text-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                  Nilai
                </p>
                <p className="mt-1 font-display text-5xl font-semibold leading-none tracking-[-0.04em] text-foreground">
                  {score}
                </p>
                <p className="mt-1.5 text-[11px] text-muted">dari 100</p>
              </div>
            </div>
          </div>

          <div className="text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-[11px] font-semibold text-foreground">
                <PartyPopper className="size-3.5 text-brand" />
                Hasil Kuis
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-[11px] font-medium text-muted">
                <CategoryIcon className="size-3.5 text-brand" />
                {category.name}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold",
                  theme.chip,
                )}
              >
                <DifficultyIcon className="size-3.5" />
                {difficulty.label}
              </span>
            </div>

            <h2
              id="hasil-kuis"
              ref={headingRef}
              tabIndex={-1}
              className="mt-4 font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-foreground outline-none sm:text-[2rem]"
            >
              {feedback.title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[13.5px] leading-relaxed text-muted lg:mx-0">
              {feedback.message}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-surface-2/70 px-3.5 py-1.5 text-[12px] text-muted">
              <Sparkles className="size-3.5 text-brand" />
              Kamu menjawab{" "}
              <span className="font-semibold text-foreground">{correct}</span>{" "}
              dari {total} soal dengan benar.
            </p>
          </div>
        </div>

        <div className="relative mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {tiles.map((tile) => (
            <div
              key={tile.label}
              className="rounded-2xl border border-line bg-surface/70 p-4 last:col-span-2 sm:last:col-span-1"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  {tile.label}
                </p>
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-lg",
                    tile.tile,
                  )}
                >
                  <tile.icon className="size-4" />
                </span>
              </div>
              <p className="mt-3 font-display text-[1.6rem] font-semibold leading-none tracking-[-0.03em] tabular-nums text-foreground">
                {tile.value}
              </p>
              <p className="mt-1.5 text-[10.5px] text-muted">{tile.hint}</p>
            </div>
          ))}
        </div>

        <div className="relative mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={onRestart}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-[13px] font-semibold text-background transition-all duration-300 hover:gap-3"
          >
            <Shuffle className="size-4" />
            Ulangi Kuis (Acak)
          </button>
          <Link
            href={`/kuis?level=${difficulty.id}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-[13px] font-semibold text-foreground transition-colors hover:border-brand/40 hover:text-brand"
          >
            <ArrowLeft className="size-4" />
            Pilih Kategori Lain
          </Link>
          {category.materialSlug && (
            <Link
              href={`/materi/${category.materialSlug}`}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-[13px] font-semibold text-foreground transition-colors hover:border-brand/40 hover:text-brand"
            >
              <BookOpen className="size-4" />
              Pelajari Materi Terkait
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          )}
        </div>

        <div className="relative mt-5 flex flex-wrap items-center gap-2 text-[11.5px] text-muted">
          <span className="font-medium">Coba level lain:</span>
          {quizDifficultyOrder.map((id) => {
            const meta = quizDifficulties.find((item) => item.id === id);
            if (!meta) return null;
            if (id === difficulty.id) {
              return (
                <span
                  key={id}
                  className={cn(
                    "rounded-full border px-3 py-1 text-[11px] font-semibold",
                    theme.chip,
                  )}
                >
                  {meta.label} (level ini)
                </span>
              );
            }
            return (
              <Link
                key={id}
                href={`/kuis/${category.id}/${id}`}
                className="rounded-full border border-line bg-surface/70 px-3 py-1 text-[11px] font-medium text-muted transition-colors hover:border-brand/40 hover:text-foreground"
              >
                {meta.label}
              </Link>
            );
          })}
        </div>
      </motion.section>

      <section aria-labelledby="pembahasan-lengkap" className="scroll-mt-28">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
              Review
            </span>
            <h3
              id="pembahasan-lengkap"
              className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-[1.7rem]"
            >
              Pembahasan lengkap
            </h3>
          </div>
          <p className="max-w-md text-[12.5px] leading-relaxed text-muted sm:text-right">
            Pelajari kembali {total} soal beserta kunci dan penjelasannya agar
            pemahamanmu makin kuat.
          </p>
        </div>

        <ol className="mt-5 space-y-4">
          {answers.map((answer, index) => (
            <ReviewItem
              key={`${answer.question.id}-${index}`}
              answer={answer}
              number={index + 1}
            />
          ))}
        </ol>
      </section>
    </div>
  );
}
