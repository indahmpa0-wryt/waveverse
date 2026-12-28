"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import type {
  ExperimentCategoryId,
  ExperimentCategoryMeta,
  ExperimentDifficulty,
  ExperimentDifficultyMeta,
  ExperimentSummary,
} from "@/lib/experiments/types";
import { cn } from "@/lib/utils";
import { ExperimentCard } from "./experiment-card";
import {
  experimentCategoryVisuals,
  experimentDifficultyVisuals,
} from "./experiment-theme";

type CategoryFilter = ExperimentCategoryId | "semua";
type LevelFilter = ExperimentDifficulty | "semua";

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function ExperimentExplorer({
  summaries,
  categories,
  difficulties,
  initialQuery,
  initialCategory,
  initialLevel,
}: {
  summaries: ExperimentSummary[];
  categories: ExperimentCategoryMeta[];
  difficulties: ExperimentDifficultyMeta[];
  initialQuery: string;
  initialCategory: CategoryFilter;
  initialLevel: LevelFilter;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [level, setLevel] = useState<LevelFilter>(initialLevel);

  const categoryNames = useMemo(() => {
    const map = new Map<ExperimentCategoryId, string>();
    categories.forEach((item) => map.set(item.id, item.name));
    return map;
  }, [categories]);

  const levelLabels = useMemo(() => {
    const map = new Map<ExperimentDifficulty, string>();
    difficulties.forEach((item) => map.set(item.id, item.label));
    return map;
  }, [difficulties]);

  const counts = useMemo(() => {
    const map = new Map<ExperimentCategoryId, number>();
    summaries.forEach((item) => {
      map.set(item.category, (map.get(item.category) ?? 0) + 1);
    });
    return map;
  }, [summaries]);

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());
    return summaries.filter((item) => {
      if (category !== "semua" && item.category !== category) return false;
      if (level !== "semua" && item.difficulty !== level) return false;
      if (!needle) return true;
      const haystack = normalize(
        [
          item.title,
          item.summary,
          ...item.keywords,
          categoryNames.get(item.category) ?? "",
          levelLabels.get(item.difficulty) ?? "",
        ].join(" "),
      );
      return needle
        .split(/\s+/)
        .filter(Boolean)
        .every((word) => haystack.includes(word));
    });
  }, [category, categoryNames, level, levelLabels, query, summaries]);

  const hasActiveFilter =
    query.trim().length > 0 || category !== "semua" || level !== "semua";

  function syncUrl(
    nextQuery: string,
    nextCategory: CategoryFilter,
    nextLevel: LevelFilter,
  ) {
    const url = new URL(window.location.href);
    const trimmed = nextQuery.trim();
    if (trimmed) url.searchParams.set("q", trimmed);
    else url.searchParams.delete("q");
    if (nextCategory === "semua") url.searchParams.delete("kategori");
    else url.searchParams.set("kategori", nextCategory);
    if (nextLevel === "semua") url.searchParams.delete("level");
    else url.searchParams.set("level", nextLevel);
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
  }

  function handleQuery(next: string) {
    setQuery(next);
    syncUrl(next, category, level);
  }

  function handleCategory(next: CategoryFilter) {
    setCategory(next);
    syncUrl(query, next, level);
  }

  function handleLevel(next: LevelFilter) {
    setLevel(next);
    syncUrl(query, category, next);
  }

  function resetFilters(scroll = false) {
    setQuery("");
    setCategory("semua");
    setLevel("semua");
    syncUrl("", "semua", "semua");
    if (scroll) {
      document
        .getElementById("daftar")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div
      id="daftar"
      className="scroll-mt-28 rounded-[1.9rem] border border-line bg-surface/50 p-4 backdrop-blur sm:p-6 lg:p-8"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
            Pustaka eksperimen
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-[1.7rem]">
            Temukan eksperimen yang cocok
          </h2>
        </div>
        <p className="max-w-lg text-[12.5px] leading-relaxed text-muted lg:text-right">
          Cari berdasarkan judul, konsep, atau alat. Saring juga berdasarkan
          kategori dan tingkat kesulitan.
        </p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <label className="relative block">
          <span className="sr-only">Cari eksperimen</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(event) => handleQuery(event.target.value)}
            placeholder="Cari judul, konsep, atau alat…"
            autoComplete="off"
            enterKeyHint="search"
            className="h-11 w-full rounded-full border border-line bg-surface pl-11 pr-11 text-[13px] text-foreground outline-none transition-colors placeholder:text-muted/75 focus:border-brand/60 focus:ring-2 focus:ring-brand/15"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQuery("")}
              aria-label="Hapus kata pencarian"
              className="absolute right-2.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          )}
        </label>

        <div
          role="group"
          aria-label="Filter tingkat kesulitan"
          className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar lg:pb-0"
        >
          <span className="inline-flex shrink-0 items-center gap-1.5 pr-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
            <SlidersHorizontal className="size-3.5" />
            Level
          </span>
          <button
            type="button"
            aria-pressed={level === "semua"}
            onClick={() => handleLevel("semua")}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-2 text-[11.5px] font-semibold transition-all",
              level === "semua"
                ? "border-foreground bg-foreground text-background"
                : "border-line bg-surface text-muted hover:border-brand/40 hover:text-foreground",
            )}
          >
            Semua
          </button>
          {difficulties.map((item) => {
            const visual = experimentDifficultyVisuals[item.id];
            const Icon = visual.icon;
            const active = level === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleLevel(item.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11.5px] font-semibold transition-all",
                  active
                    ? visual.chip
                    : "border-line bg-surface text-muted hover:border-brand/40 hover:text-foreground",
                )}
              >
                <Icon className="size-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="group"
        aria-label="Filter kategori eksperimen"
        className="mt-4 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
      >
        <button
          type="button"
          aria-pressed={category === "semua"}
          onClick={() => handleCategory("semua")}
          className={cn(
            "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[11.5px] font-semibold transition-all",
            category === "semua"
              ? "border-foreground bg-foreground text-background"
              : "border-line bg-surface text-muted hover:border-brand/40 hover:text-foreground",
          )}
        >
          Semua kategori
          <span
            className={cn(
              "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
              category === "semua" ? "bg-background/15" : "bg-surface-2",
            )}
          >
            {summaries.length}
          </span>
        </button>
        {categories.map((item) => {
          const visual = experimentCategoryVisuals[item.id];
          const Icon = visual.icon;
          const active = category === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleCategory(item.id)}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[11.5px] font-semibold transition-all",
                active
                  ? visual.chip
                  : "border-line bg-surface text-muted hover:border-brand/40 hover:text-foreground",
              )}
            >
              <Icon className="size-3.5" />
              {visual.label}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                  active ? "bg-surface/70" : "bg-surface-2",
                )}
              >
                {counts.get(item.id) ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col gap-2 border-t border-line/80 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="text-[12.5px] text-muted">
          Menampilkan{" "}
          <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
          dari {summaries.length} eksperimen
          {category !== "semua" && (
            <>
              {" "}
              pada kategori{" "}
              <span className="font-medium text-foreground">
                {categoryNames.get(category)}
              </span>
            </>
          )}
          {level !== "semua" && (
            <>
              {" "}
              tingkat{" "}
              <span className="font-medium text-foreground">
                {levelLabels.get(level)}
              </span>
            </>
          )}
          {query.trim() && (
            <>
              {" "}
              untuk pencarian “
              <span className="font-medium text-foreground">{query.trim()}</span>”
            </>
          )}
          .
        </p>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={() => resetFilters()}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-line bg-surface px-3.5 py-1.5 text-[11.5px] font-semibold text-muted transition-colors hover:border-brand/40 hover:text-foreground sm:self-auto"
          >
            <RotateCcw className="size-3.5" />
            Hapus filter
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {filtered.map((experiment) => (
            <ExperimentCard key={experiment.id} experiment={experiment} />
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-line bg-surface/60 px-6 py-14 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand">
            <SearchX className="size-6" />
          </span>
          <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-foreground">
            Eksperimen tidak ditemukan
          </h3>
          <p className="mt-1.5 max-w-sm text-[12.5px] leading-relaxed text-muted">
            Coba kata kunci yang lebih umum seperti “gelombang”, “air”, atau
            “listrik”, atau hapus filter yang sedang aktif.
          </p>
          <button
            type="button"
            onClick={() => resetFilters()}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-[12px] font-semibold text-background transition-transform hover:-translate-y-0.5"
          >
            <RotateCcw className="size-3.5" />
            Tampilkan semua eksperimen
          </button>
        </div>
      )}
    </div>
  );
}
