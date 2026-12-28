import Link from "next/link";
import {
  ArrowUpRight,
  Clock3,
  FlaskConical,
  ListChecks,
} from "lucide-react";
import type { ExperimentSummary } from "@/lib/experiments";
import { cn } from "@/lib/utils";
import { ExperimentArt } from "./experiment-art";
import {
  experimentCategoryVisuals,
  experimentDifficultyVisuals,
} from "./experiment-theme";

export function ExperimentCard({
  experiment,
  className,
}: {
  experiment: ExperimentSummary;
  className?: string;
}) {
  const categoryVisual = experimentCategoryVisuals[experiment.category];
  const difficultyVisual = experimentDifficultyVisuals[experiment.difficulty];
  const CategoryIcon = categoryVisual.icon;
  const DifficultyIcon = difficultyVisual.icon;

  return (
    <Link
      href={`/eksperimen/${experiment.slug}`}
      className={cn(
        "card-lift group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-line bg-surface",
        className,
      )}
    >
      <div className="relative">
        <ExperimentArt
          slug={experiment.slug}
          stage="hero"
          className="aspect-[16/9] w-full"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-[#04111f]/75 to-transparent" />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#04111f]/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/90 backdrop-blur-md">
            <CategoryIcon className="size-3" />
            {categoryVisual.label}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#04111f]/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/90 backdrop-blur-md",
            )}
          >
            <DifficultyIcon className="size-3" />
            {difficultyVisual.label}
          </span>
        </div>
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 bottom-0 h-[3px] bg-linear-to-r opacity-90",
            categoryVisual.bar,
          )}
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[1.08rem] font-semibold leading-snug tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand">
          {experiment.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-muted">
          {experiment.summary}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {experiment.keywords.slice(0, 3).map((keyword) => (
            <li
              key={keyword}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[10px] font-medium",
                categoryVisual.chip,
              )}
            >
              {keyword}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-line/80 pt-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="size-3.5" />
                {experiment.durationMinutes} menit
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ListChecks className="size-3.5" />
                {experiment.stepCount} langkah
              </span>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 text-[11.5px] font-semibold text-brand">
              Buka panduan
              <span className="grid size-8 place-items-center rounded-full border border-line bg-surface text-muted transition-all duration-300 group-hover:border-brand/50 group-hover:bg-brand group-hover:text-white dark:group-hover:text-[#04111f]">
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function ExperimentCardMeta({
  experiment,
  className,
}: {
  experiment: ExperimentSummary;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[11px] text-muted",
        className,
      )}
    >
      <FlaskConical className="size-3.5 text-brand" />
      {experiment.stepCount} langkah · {experiment.durationMinutes} menit
    </span>
  );
}
