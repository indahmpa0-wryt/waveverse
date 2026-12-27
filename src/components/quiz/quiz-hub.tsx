"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  ListChecks,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { quizDifficulties } from "@/lib/quiz/categories";
import { QUIZ_SESSION_LENGTH } from "@/lib/quiz/session";
import type {
  QuizCategorySummary,
  QuizDifficulty,
} from "@/lib/quiz/types";
import { cn } from "@/lib/utils";
import { CategoryArt } from "./category-art";
import { categoryVisuals, difficultyVisuals } from "./quiz-theme";

export function QuizHub({
  categories,
  initialLevel,
}: {
  categories: QuizCategorySummary[];
  initialLevel: QuizDifficulty;
}) {
  const [level, setLevel] = useState<QuizDifficulty>(initialLevel);
  const activeDifficulty =
    quizDifficulties.find((item) => item.id === level) ?? quizDifficulties[0];
  const ActiveLevelIcon = difficultyVisuals[level].icon;

  function chooseLevel(next: QuizDifficulty) {
    setLevel(next);
    const url = new URL(window.location.href);
    if (next === "mudah") {
      url.searchParams.delete("level");
    } else {
      url.searchParams.set("level", next);
    }
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
  }

  return (
    <div>
      <section aria-labelledby="pilih-level" className="scroll-mt-28">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
              Langkah 1
            </span>
            <h2
              id="pilih-level"
              className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-[1.7rem]"
            >
              Pilih tingkat kesulitan
            </h2>
          </div>
          <p className="max-w-md text-[12.5px] leading-relaxed text-muted sm:text-right">
            Tingkat yang kamu pilih menentukan bank soal yang diacak untuk
            sesimu.
          </p>
        </div>

        <div
          role="group"
          aria-label="Tingkat kesulitan"
          className="mt-5 grid gap-3 sm:grid-cols-3"
        >
          {quizDifficulties.map((item) => {
            const visual = difficultyVisuals[item.id];
            const Icon = visual.icon;
            const active = level === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => chooseLevel(item.id)}
                className={cn(
                  "group relative flex items-start gap-3.5 overflow-hidden rounded-2xl border bg-surface/60 p-4 text-left backdrop-blur transition-all duration-300 hover:border-brand/35 hover:bg-surface sm:p-5",
                  active ? visual.selected : "border-line",
                )}
              >
                <span
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-105",
                    visual.tile,
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-display text-[15px] font-semibold text-foreground">
                      {item.label}
                    </span>
                    {active ? (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em]",
                          visual.chip,
                        )}
                      >
                        <Check className="size-3" />
                        Dipilih
                      </span>
                    ) : (
                      <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted/70">
                        Level
                      </span>
                    )}
                  </span>
                  <span className="mt-1.5 block text-[12px] leading-relaxed text-muted">
                    {item.shortDescription}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r transition-opacity duration-300",
                    visual.bar,
                    active ? "opacity-100" : "opacity-0",
                  )}
                />
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="mt-3 flex items-start gap-2 text-[12px] leading-relaxed text-muted"
        >
          <Sparkles className="mt-0.5 size-3.5 shrink-0 text-brand" />
          <span>
            <span className="font-semibold text-foreground">
              {activeDifficulty.label}:
            </span>{" "}
            {activeDifficulty.description}
          </span>
        </p>
      </section>

      <section
        aria-labelledby="pilih-kategori"
        className="mt-12 scroll-mt-28 sm:mt-14"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
              Langkah 2
            </span>
            <h2
              id="pilih-kategori"
              className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-[1.7rem]"
            >
              Pilih kategori fisika
            </h2>
          </div>
          <p className="max-w-md text-[12.5px] leading-relaxed text-muted sm:text-right">
            Ada{" "}
            <span className="font-semibold text-foreground">
              {categories.length} kategori
            </span>{" "}
            dengan bank soal level {activeDifficulty.label.toLowerCase()}.
            Setiap sesi berisi {QUIZ_SESSION_LENGTH} soal acak.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => {
            const visual = categoryVisuals[category.id];
            const Icon = visual.icon;
            return (
              <Link
                key={category.id}
                href={`/kuis/${category.id}/${level}`}
                className="card-lift group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-line bg-surface"
              >
                <div className="relative">
                  <CategoryArt
                    category={category.id}
                    className="aspect-[2/1] w-full"
                  />
                  <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
                    <span className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/10 text-white shadow-[0_10px_24px_-14px_rgba(0,0,0,0.8)] backdrop-blur-md">
                      <Icon className="size-5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#04111f]/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/90 backdrop-blur-md">
                      <ActiveLevelIcon className="size-3" />
                      {activeDifficulty.label}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-[3px] bg-linear-to-r opacity-90",
                      visual.bar,
                    )}
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-[1.1rem] font-semibold leading-snug tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand">
                    {category.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-muted">
                    {category.tagline}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {category.topics.slice(0, 3).map((topic) => (
                      <li
                        key={topic}
                        className={cn(
                          "rounded-full border px-2.5 py-1 text-[10px] font-medium",
                          visual.chip,
                        )}
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between gap-3 border-t border-line/80 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-muted">
                        <ListChecks className="size-3.5" />
                        {QUIZ_SESSION_LENGTH} soal acak
                      </span>
                      <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold text-brand">
                        Mulai
                        <span className="grid size-8 place-items-center rounded-full border border-line bg-surface text-muted transition-all duration-300 group-hover:border-brand/50 group-hover:bg-brand group-hover:text-white dark:group-hover:text-[#04111f]">
                          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-surface/50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2.5 text-[12px] leading-relaxed text-muted sm:items-center">
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
              <Shuffle className="size-4" />
            </span>
            <span>
              Setiap sesi berisi{" "}
              <span className="font-semibold text-foreground">
                7 soal pilihan ganda
              </span>{" "}
              dan{" "}
              <span className="font-semibold text-foreground">
                3 soal benar atau salah
              </span>
              . Urutan soal dan pilihan jawaban selalu diacak ulang.
            </span>
          </p>
          <span className="hidden shrink-0 items-center gap-1.5 text-[11px] font-medium text-muted sm:inline-flex">
            Tanpa login · Bisa diulang sebanyaknya
          </span>
        </div>
      </section>
    </div>
  );
}
