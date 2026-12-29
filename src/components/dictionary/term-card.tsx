import Link from "next/link";
import { ArrowUpRight, Lightbulb, Sigma } from "lucide-react";
import type { DictionaryTermSummary } from "@/lib/dictionary";
import { cn } from "@/lib/utils";
import { TermArt } from "./term-art";
import { dictionaryCategoryVisuals } from "./dictionary-theme";

export function TermCard({
  term,
  className,
}: {
  term: DictionaryTermSummary;
  className?: string;
}) {
  const visual = dictionaryCategoryVisuals[term.category];
  const CategoryIcon = visual.icon;

  return (
    <Link
      href={`/kamus/${term.slug}`}
      className={cn(
        "card-lift group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-line bg-surface",
        className,
      )}
    >
      <div className="relative">
        <TermArt
          category={term.category}
          art={term.art}
          className="aspect-[16/9] w-full"
        />
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 bottom-0 h-[3px] bg-linear-to-r opacity-90",
            visual.bar,
          )}
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex min-w-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em]",
              visual.chip,
            )}
          >
            <CategoryIcon className="size-3 shrink-0" />
            <span className="truncate">{visual.label}</span>
          </span>
          <span
            aria-hidden="true"
            className="grid size-7 shrink-0 place-items-center rounded-full border border-line bg-surface-2/70 font-display text-[11px] font-bold text-muted"
          >
            {term.letter}
          </span>
        </div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-[1.08rem] font-semibold leading-snug tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand">
            {term.term}
          </h3>
          {term.hasFormula && (
            <span
              title="Istilah ini memiliki rumus ringkas"
              className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full border border-line bg-surface-2/70 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.06em] text-muted"
            >
              <Sigma className="size-3 text-brand" />
              Rumus
            </span>
          )}
        </div>
        <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-muted">
          {term.definition}
        </p>

        <div className="mt-4 rounded-xl border border-line/80 bg-surface-2/45 p-3">
          <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-brand">
            <Lightbulb className="size-3" />
            Contoh sehari-hari
          </p>
          <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-relaxed text-muted">
            {term.example}
          </p>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-3 border-t border-line/80 pt-4">
            <span className="truncate text-[11px] font-medium text-muted">
              {visual.label}
            </span>
            <span className="inline-flex shrink-0 items-center gap-2 text-[11.5px] font-semibold text-brand">
              Pelajari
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
