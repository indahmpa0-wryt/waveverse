"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  CircleCheck,
  Clock3,
  Lightbulb,
  ListChecks,
  Sparkles,
  Trophy,
  X,
  XCircle,
} from "lucide-react";
import {
  buildQuizSession,
  type QuizSessionQuestion,
} from "@/lib/quiz/session";
import type {
  QuizCategoryMeta,
  QuizDifficultyMeta,
  QuizQuestion,
} from "@/lib/quiz/types";
import { cn } from "@/lib/utils";
import { formatDuration } from "./format";
import { QuizResult, type QuizAnswerRecord } from "./quiz-result";
import { categoryVisuals, difficultyVisuals } from "./quiz-theme";

type Phase = "playing" | "result";

export function QuizPlayer({
  category,
  difficulty,
  pool,
}: {
  category: QuizCategoryMeta;
  difficulty: QuizDifficultyMeta;
  pool: QuizQuestion[];
}) {
  const [phase, setPhase] = useState<Phase>("playing");
  const [session, setSession] = useState<QuizSessionQuestion[] | null>(null);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<QuizAnswerRecord[]>([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const startedAtRef = useRef(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const feedbackHeadingRef = useRef<HTMLHeadingElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const reduceMotion = useReducedMotion();

  // Sesi acak dibangun di klien setelah mount agar tidak terjadi hydration mismatch.
  useEffect(() => {
    const nextSession = buildQuizSession(pool);
    startedAtRef.current = Date.now();
    /* eslint-disable react-hooks/set-state-in-effect -- pengacakan soal hanya boleh dilakukan di klien */
    setSession(nextSession);
    setElapsedSeconds(0);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [pool]);

  useEffect(() => {
    if (phase !== "playing" || session === null) return;
    const id = window.setInterval(() => {
      setElapsedSeconds(
        Math.floor((Date.now() - startedAtRef.current) / 1000),
      );
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, session]);

  useEffect(() => {
    if (phase !== "result") return;
    const id = requestAnimationFrame(() => {
      resultHeadingRef.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(id);
  }, [phase]);

  function scrollToCard() {
    cardRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  function startNewSession() {
    const nextSession = buildQuizSession(pool);
    startedAtRef.current = Date.now();
    setSession(nextSession);
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
    setElapsedSeconds(0);
    setPhase("playing");
    requestAnimationFrame(() => {
      scrollToCard();
      headingRef.current?.focus({ preventScroll: true });
    });
  }

  function handleSelect(option: string) {
    if (!session || selected !== null) return;
    const question = session[current];
    if (!question) return;
    setSelected(option);
    setAnswers((previous) => [
      ...previous,
      {
        question,
        selected: option,
        isCorrect: option === question.answer,
      },
    ]);
    requestAnimationFrame(() => {
      feedbackHeadingRef.current?.focus({ preventScroll: true });
    });
  }

  function handleNext() {
    if (!session || selected === null) return;
    if (current >= session.length - 1) {
      setElapsedSeconds(
        Math.floor((Date.now() - startedAtRef.current) / 1000),
      );
      setPhase("result");
      requestAnimationFrame(scrollToCard);
      return;
    }
    setCurrent((value) => value + 1);
    setSelected(null);
    requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
      scrollToCard();
    });
  }

  if (!session) {
    return (
      <div ref={cardRef} className="scroll-mt-28">
        <div
          aria-hidden="true"
          className="rounded-[1.8rem] border border-line bg-surface/60 p-5 backdrop-blur sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="h-6 w-36 animate-pulse rounded-full bg-surface-2" />
            <div className="h-6 w-24 animate-pulse rounded-full bg-surface-2" />
          </div>
          <div className="mt-4 h-1.5 w-full animate-pulse rounded-full bg-surface-2" />
          <div className="mt-8 space-y-3">
            <div className="h-4 w-28 animate-pulse rounded-full bg-surface-2" />
            <div className="h-6 w-11/12 animate-pulse rounded-full bg-surface-2" />
            <div className="h-6 w-2/3 animate-pulse rounded-full bg-surface-2" />
          </div>
          <div className="mt-7 space-y-2.5">
            {[0, 1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-[3.4rem] animate-pulse rounded-2xl bg-surface-2/70"
              />
            ))}
          </div>
        </div>
        <span role="status" className="sr-only">
          Menyiapkan soal kuis…
        </span>
      </div>
    );
  }

  if (phase === "result") {
    return (
      <div ref={cardRef} className="scroll-mt-28">
        <QuizResult
          category={category}
          difficulty={difficulty}
          answers={answers}
          elapsedSeconds={elapsedSeconds}
          onRestart={startNewSession}
          headingRef={resultHeadingRef}
        />
      </div>
    );
  }

  const total = session.length;
  const currentIndex = Math.min(current, total - 1);
  const question = session[currentIndex];
  if (!question) return null;

  const totalSafe = total === 0 ? 1 : total;
  const progress = Math.round(((currentIndex + 1) / totalSafe) * 100);
  const answered = selected !== null;
  const isCorrect = answered && selected === question.answer;
  const isLast = currentIndex === total - 1;
  const correctSoFar = answers.filter((answer) => answer.isCorrect).length;
  const answeredCount = answers.length;

  const DifficultyIcon = difficultyVisuals[difficulty.id].icon;
  const CategoryIcon = categoryVisuals[category.id].icon;

  return (
    <div ref={cardRef} className="scroll-mt-28">
      <motion.div
        key={question.id}
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[1.8rem] border border-line bg-surface/75 p-5 backdrop-blur sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-brand/10 blur-3xl"
        />

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold",
                  difficultyVisuals[difficulty.id].chip,
                )}
              >
                <DifficultyIcon className="size-3.5" />
                {difficulty.label}
              </span>
              <span className="text-[12.5px] font-medium text-muted">
                Soal{" "}
                <span className="font-semibold text-foreground">
                  {currentIndex + 1}
                </span>{" "}
                dari {total}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                title="Waktu pengerjaan"
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-[11.5px] font-medium tabular-nums text-muted"
              >
                <Clock3 className="size-3.5 text-brand" />
                <span className="sr-only">Waktu berjalan: </span>
                {formatDuration(elapsedSeconds)}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-[11.5px] font-medium text-muted">
                <CheckCircle2 className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="tabular-nums font-semibold text-foreground">
                  {correctSoFar}
                </span>
                benar
              </span>
            </div>
          </div>

          <div
            role="progressbar"
            aria-label="Kemajuan kuis"
            aria-valuemin={1}
            aria-valuemax={total}
            aria-valuenow={currentIndex + 1}
            aria-valuetext={`Soal ${currentIndex + 1} dari ${total}`}
            className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-surface-2"
          >
            <motion.div
              className="h-full rounded-full bg-linear-to-r from-brand to-accent"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
              }
            />
          </div>

          <div className="mt-7 sm:mt-8">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                {question.type === "pg" ? (
                  <ListChecks className="size-3.5 text-brand" />
                ) : (
                  <CircleCheck className="size-3.5 text-brand" />
                )}
                {question.type === "pg"
                  ? "Pilihan Ganda"
                  : "Benar atau Salah"}
              </span>
              <span className="text-[11.5px] text-muted">
                {question.type === "pg"
                  ? "Pilih satu jawaban yang paling tepat."
                  : "Tentukan apakah pernyataan berikut benar atau salah."}
              </span>
            </div>

            <h2
              ref={headingRef}
              tabIndex={-1}
              className="mt-3.5 font-display text-[1.3rem] font-semibold leading-snug tracking-[-0.02em] text-foreground outline-none sm:text-[1.6rem]"
            >
              {question.question}
            </h2>
          </div>

          <div
            role="group"
            aria-label={
              question.type === "pg"
                ? "Pilihan jawaban"
                : "Pilih benar atau salah"
            }
            className={cn(
              "mt-6",
              question.type === "bs"
                ? "grid gap-3 sm:grid-cols-2"
                : "space-y-2.5",
            )}
          >
            {question.options.map((option, optionIndex) => {
              const isCorrectOption = option === question.answer;
              const isPicked = option === selected;
              const showCorrect = answered && isCorrectOption;
              const showWrong = answered && isPicked && !isCorrectOption;
              const dimmed = answered && !showCorrect && !showWrong;
              const letter = String.fromCharCode(65 + optionIndex);
              const isTrueFalse = question.type === "bs";
              const BaseIcon =
                isTrueFalse && option === "Salah" ? X : Check;

              return (
                <button
                  key={option}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelect(option)}
                  className={cn(
                    "group flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 disabled:cursor-default sm:px-5",
                    isTrueFalse && "py-4",
                    !answered &&
                      "border-line bg-surface/70 text-foreground hover:border-brand/50 hover:bg-surface hover:shadow-[0_16px_38px_-26px_var(--glow)] active:scale-[0.995]",
                    showCorrect &&
                      "border-emerald-500/60 bg-emerald-500/10 text-foreground",
                    showWrong &&
                      "border-rose-500/60 bg-rose-500/10 text-foreground",
                    dimmed && "border-line/70 bg-surface/40 text-muted opacity-65",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-xl border font-display text-[12px] font-semibold transition-colors",
                      showCorrect && "border-emerald-500 bg-emerald-500 text-white",
                      showWrong && "border-rose-500 bg-rose-500 text-white",
                      answered &&
                        !showCorrect &&
                        !showWrong &&
                        "border-line bg-surface-2 text-muted",
                      !answered &&
                        "border-line bg-surface-2 text-muted group-hover:border-brand/40 group-hover:bg-brand-soft group-hover:text-brand",
                    )}
                  >
                    {showCorrect ? (
                      <Check className="size-4" />
                    ) : showWrong ? (
                      <X className="size-4" />
                    ) : isTrueFalse ? (
                      <BaseIcon className="size-4" />
                    ) : (
                      letter
                    )}
                  </span>

                  {isTrueFalse ? (
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[15px] font-semibold leading-snug text-foreground">
                        {option}
                      </span>
                      <span className="mt-0.5 block text-[11.5px] leading-relaxed text-muted">
                        {option === "Benar"
                          ? "Pernyataan tersebut benar."
                          : "Pernyataan tersebut salah."}
                      </span>
                    </span>
                  ) : (
                    <span className="min-w-0 flex-1 break-words text-[13.5px] leading-relaxed sm:text-[14px]">
                      {option}
                    </span>
                  )}

                  {showCorrect && (
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="size-4" />
                      <span className="hidden sm:inline">Jawaban benar</span>
                      <span className="sr-only sm:hidden">
                        {" "}
                        Jawaban benar
                      </span>
                    </span>
                  )}
                  {showWrong && (
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                      <XCircle className="size-4" />
                      <span className="hidden sm:inline">Jawabanmu</span>
                      <span className="sr-only sm:hidden"> Jawabanmu</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {answered ? (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6"
            >
              <div
                aria-live="polite"
                className={cn(
                  "rounded-2xl border p-4 sm:p-5",
                  isCorrect
                    ? "border-emerald-500/30 bg-emerald-500/[0.07]"
                    : "border-rose-500/30 bg-rose-500/[0.07]",
                )}
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-xl",
                      isCorrect
                        ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                        : "bg-rose-500/15 text-rose-600 dark:text-rose-300",
                    )}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="size-5" />
                    ) : (
                      <XCircle className="size-5" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3
                      ref={feedbackHeadingRef}
                      tabIndex={-1}
                      className={cn(
                        "font-display text-[15px] font-semibold outline-none",
                        isCorrect
                          ? "text-emerald-700 dark:text-emerald-300"
                          : "text-rose-700 dark:text-rose-300",
                      )}
                    >
                      {isCorrect ? "Jawabanmu benar!" : "Belum tepat."}
                    </h3>
                    {!isCorrect && (
                      <p className="mt-1 break-words text-[12.5px] leading-relaxed text-foreground/90">
                        Jawaban yang benar:{" "}
                        <span className="font-semibold text-foreground">
                          {question.answer}
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-line/80 bg-surface/70 p-4">
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
                    <Lightbulb className="size-3.5" />
                    Pembahasan
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted sm:text-[13.5px]">
                    {question.explanation}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-center text-[11.5px] text-muted sm:text-left">
                  {answeredCount} dari {total} soal sudah terjawab ·{" "}
                  {correctSoFar} benar
                </p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-[13px] font-semibold text-background transition-all duration-300 hover:gap-3"
                >
                  {isLast ? "Lihat Hasil Kuis" : "Soal Berikutnya"}
                  {isLast ? (
                    <Trophy className="size-4" />
                  ) : (
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  )}
                </button>
              </div>
            </motion.div>
          ) : (
            <p className="mt-6 flex items-start gap-2 text-[12px] leading-relaxed text-muted">
              <Sparkles className="mt-0.5 size-3.5 shrink-0 text-brand" />
              Pilih satu jawaban. Pembahasan akan langsung muncul setelah kamu
              menjawab.
            </p>
          )}
        </div>
      </motion.div>

      <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[11px] text-muted sm:justify-start">
        <CategoryIcon className="size-3.5 text-brand" />
        {category.name}
        <span className="text-line">·</span>
        {total} soal acak
        <span className="text-line">·</span>
        Pilihan jawaban diacak setiap sesi
      </p>
    </div>
  );
}
