import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Clock3,
  ListChecks,
  Shuffle,
  Sparkles,
} from "lucide-react";
import {
  getQuizCategory,
  getQuizDifficulty,
  getQuizQuestions,
  quizCategories,
  quizDifficultyOrder,
  QUIZ_SESSION_LENGTH,
} from "@/lib/quiz";
import { QuizPlayer } from "@/components/quiz/quiz-player";
import {
  categoryVisuals,
  difficultyVisuals,
} from "@/components/quiz/quiz-theme";
import { cn } from "@/lib/utils";

export const instant = false;

export function generateStaticParams() {
  return quizCategories.flatMap((category) =>
    quizDifficultyOrder.map((level) => ({
      kategori: category.id,
      level,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kategori: string; level: string }>;
}): Promise<Metadata> {
  const { kategori, level } = await params;
  const category = getQuizCategory(kategori);
  const difficulty = getQuizDifficulty(level);
  if (!category || !difficulty) return { title: "Kuis tidak ditemukan" };

  const title = `Kuis ${category.name} — Level ${difficulty.label}`;
  const description = `Kerjakan ${QUIZ_SESSION_LENGTH} soal acak ${category.name} tingkat ${difficulty.label}: pilihan ganda dan benar/salah, lengkap dengan pembahasan dan nilai otomatis.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function QuizPlayPage({
  params,
}: {
  params: Promise<{ kategori: string; level: string }>;
}) {
  const { kategori, level } = await params;
  const category = getQuizCategory(kategori);
  const difficulty = getQuizDifficulty(level);
  if (!category || !difficulty) notFound();

  const pool = getQuizQuestions(category.id, difficulty.id);
  if (pool.length === 0) notFound();

  const categoryVisual = categoryVisuals[category.id];
  const difficultyVisual = difficultyVisuals[difficulty.id];
  const CategoryIcon = categoryVisual.icon;
  const DifficultyIcon = difficultyVisual.icon;
  const hubHref =
    difficulty.id === "mudah"
      ? "/kuis"
      : `/kuis?level=${difficulty.id}`;

  return (
    <>
      <section className="relative isolate overflow-hidden pb-8 pt-32 sm:pt-36">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_15%,rgba(34,211,238,0.12),transparent_50%),radial-gradient(ellipse_at_10%_80%,rgba(124,58,237,0.1),transparent_50%)]" />
          <div className="grid-paper absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-background" />
        </div>

        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap items-center gap-2 text-[11px] text-muted"
          >
            <Link href="/" className="transition-colors hover:text-brand">
              Beranda
            </Link>
            <span className="text-line">/</span>
            <Link href={hubHref} className="transition-colors hover:text-brand">
              Kuis Fisika
            </Link>
            <span className="text-line">/</span>
            <span className="text-foreground">{category.name}</span>
          </nav>

          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold",
                    categoryVisual.chip,
                  )}
                >
                  <CategoryIcon className="size-3.5" />
                  {category.name}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold",
                    difficultyVisual.chip,
                  )}
                >
                  <DifficultyIcon className="size-3.5" />
                  Level {difficulty.label}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[11px] font-medium text-muted backdrop-blur">
                  <Sparkles className="size-3.5 text-brand" />
                  {QUIZ_SESSION_LENGTH} soal acak
                </span>
              </div>

              <h1 className="mt-4 font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-[2.5rem]">
                Kuis{" "}
                <span className="text-gradient">{category.name}</span>
              </h1>
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-muted sm:text-[14.5px]">
                {category.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {category.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-line bg-surface/60 px-2.5 py-1 text-[10.5px] font-medium text-muted backdrop-blur"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </div>

            <div className="w-full shrink-0 rounded-2xl border border-line bg-surface/60 p-4 backdrop-blur lg:w-64">
              <div className="flex items-start gap-3">
                <span
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-xl",
                    difficultyVisual.tile,
                  )}
                >
                  <DifficultyIcon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[13.5px] font-semibold text-foreground">
                    Level {difficulty.label}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                    {difficulty.description}
                  </p>
                </div>
              </div>
              <div className="mt-3.5 grid grid-cols-2 gap-2 border-t border-line/80 pt-3.5 text-[11px] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <ListChecks className="size-3.5 text-brand" />
                  {QUIZ_SESSION_LENGTH} soal
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Shuffle className="size-3.5 text-brand" />
                  Acak ulang
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="size-3.5 text-brand" />
                  ± 5 menit
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="size-3.5 text-brand" />
                  Ada pembahasan
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-10">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <QuizPlayer
            category={category}
            difficulty={difficulty}
            pool={pool}
          />
        </div>
      </section>
    </>
  );
}
