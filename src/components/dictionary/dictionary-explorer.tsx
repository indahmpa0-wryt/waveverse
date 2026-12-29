"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  RotateCcw,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type {
  DictionaryCategoryId,
  DictionaryCategoryMeta,
  DictionaryTermSummary,
} from "@/lib/dictionary/types";
import { cn } from "@/lib/utils";
import { TermCard } from "./term-card";
import {
  dictionaryCategoryVisuals,
  type DictionaryCategoryVisual,
} from "./dictionary-theme";

type CategoryFilter = DictionaryCategoryId | "semua";

const popularKeywords = [
  "gelombang",
  "gaya",
  "cahaya",
  "kalor",
  "listrik",
  "planet",
  "energi",
  "bunyi",
];

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function categoryLabel(
  categoryId: DictionaryCategoryId,
  categories: DictionaryCategoryMeta[],
) {
  return (
    categories.find((item) => item.id === categoryId)?.name ??
    dictionaryCategoryVisuals[categoryId].label
  );
}

export function DictionaryExplorer({
  summaries,
  categories,
  alphabet,
  letterCountsAll,
  categoryLetterCounts,
  initialQuery,
  initialCategory,
  initialLetter,
}: {
  summaries: DictionaryTermSummary[];
  categories: DictionaryCategoryMeta[];
  alphabet: string[];
  letterCountsAll: Record<string, number>;
  categoryLetterCounts: Record<DictionaryCategoryId, Record<string, number>>;
  initialQuery: string;
  initialCategory: CategoryFilter;
  initialLetter: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [letter, setLetter] = useState(initialLetter);

  const categoryNames = useMemo(() => {
    const map = new Map<DictionaryCategoryId, string>();
    categories.forEach((item) => map.set(item.id, item.name));
    return map;
  }, [categories]);

  const counts = useMemo(() => {
    const map = new Map<DictionaryCategoryId, number>();
    summaries.forEach((item) => {
      map.set(item.category, (map.get(item.category) ?? 0) + 1);
    });
    return map;
  }, [summaries]);

  const activeLetterCounts =
    category === "semua" ? letterCountsAll : categoryLetterCounts[category];

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());
    const words = needle.split(/\s+/).filter(Boolean);
    return summaries.filter((item) => {
      if (category !== "semua" && item.category !== category) return false;
      if (letter && item.letter !== letter) return false;
      if (words.length === 0) return true;
      const visual = dictionaryCategoryVisuals[item.category];
      const haystack = normalize(
        [
          item.term,
          item.definition,
          item.example,
          ...item.keywords,
          visual.label,
          categoryNames.get(item.category) ?? "",
        ].join(" "),
      );
      return words.every((word) => haystack.includes(word));
    });
  }, [category, categoryNames, letter, query, summaries]);

  const grouped = useMemo(() => {
    const groups: Array<{ letter: string; items: DictionaryTermSummary[] }> = [];
    for (const term of filtered) {
      const last = groups[groups.length - 1];
      if (last && last.letter === term.letter) last.items.push(term);
      else groups.push({ letter: term.letter, items: [term] });
    }
    return groups;
  }, [filtered]);

  const hasActiveFilter =
    query.trim().length > 0 || category !== "semua" || letter !== "";

  function syncUrl(
    nextQuery: string,
    nextCategory: CategoryFilter,
    nextLetter: string,
  ) {
    const url = new URL(window.location.href);
    const trimmed = nextQuery.trim();
    if (trimmed) url.searchParams.set("q", trimmed);
    else url.searchParams.delete("q");
    if (nextCategory === "semua") url.searchParams.delete("kategori");
    else url.searchParams.set("kategori", nextCategory);
    if (nextLetter) url.searchParams.set("awalan", nextLetter);
    else url.searchParams.delete("awalan");
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
  }

  function handleQuery(next: string, nextLetter = letter) {
    setQuery(next);
    setLetter(nextLetter);
    syncUrl(next, category, nextLetter);
  }

  function handleCategory(next: CategoryFilter) {
    const available =
      next === "semua" ? letterCountsAll : categoryLetterCounts[next];
    const nextLetter = letter && (available[letter] ?? 0) > 0 ? letter : "";
    setCategory(next);
    setLetter(nextLetter);
    syncUrl(query, next, nextLetter);
  }

  function handleLetter(next: string) {
    const nextLetter = letter === next ? "" : next;
    setLetter(nextLetter);
    syncUrl(query, category, nextLetter);
  }

  function resetFilters() {
    setQuery("");
    setCategory("semua");
    setLetter("");
    syncUrl("", "semua", "");
  }

  return (
    <div
      id="daftar"
      className="scroll-mt-28 rounded-[1.9rem] border border-line bg-surface/50 p-4 backdrop-blur sm:p-6 lg:p-8"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
            <BookOpen className="size-3.5" />
            Pustaka istilah
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-[1.7rem]">
            Cari istilah fisika dengan cepat
          </h2>
        </div>
        <p className="max-w-lg text-[12.5px] leading-relaxed text-muted lg:text-right">
          Ketik nama istilah atau kata kunci, lalu saring berdasarkan kategori
          dan huruf awal. Daftar tersusun rapi dari A sampai Z.
        </p>
      </div>

      <div className="mt-6">
        <label className="relative block">
          <span className="sr-only">Cari istilah fisika</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(event) => handleQuery(event.target.value)}
            placeholder="Cari istilah atau kata kunci, mis. “gelombang” atau “kalor”…"
            autoComplete="off"
            enterKeyHint="search"
            className="h-12 w-full rounded-full border border-line bg-surface pl-11 pr-11 text-[13.5px] text-foreground outline-none transition-colors placeholder:text-muted/75 focus:border-brand/60 focus:ring-2 focus:ring-brand/15"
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
      </div>

      <div
        role="group"
        aria-label="Filter kategori istilah"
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
          const visual: DictionaryCategoryVisual =
            dictionaryCategoryVisuals[item.id];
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

      <div className="mt-4 rounded-2xl border border-line/80 bg-surface-2/35 p-3.5 sm:p-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            <SlidersHorizontal className="size-3.5" />
            Abjad A–Z
          </span>
          <p className="text-[11px] leading-relaxed text-muted/85">
            Huruf yang tidak tersedia pada kategori terpilih ditampilkan redup
            dan tidak dapat dipilih.
          </p>
        </div>
        <div
          role="group"
          aria-label="Filter huruf awal istilah"
          className="mt-3 flex flex-col gap-2.5"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-pressed={letter === ""}
              onClick={() => {
                setLetter("");
                syncUrl(query, category, "");
              }}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-all",
                letter === ""
                  ? "border-foreground bg-foreground text-background"
                  : "border-line bg-surface text-muted hover:border-brand/40 hover:text-foreground",
              )}
            >
              Semua huruf
            </button>
            {letter && (
              <button
                type="button"
                onClick={() => {
                  setLetter("");
                  syncUrl(query, category, "");
                }}
                className="inline-flex items-center gap-1 rounded-full px-2 py-1.5 text-[11px] font-medium text-brand transition-colors hover:text-brand-strong"
              >
                <X className="size-3" />
                Hapus awalan {letter}
              </button>
            )}
          </div>
          <div className="grid grid-cols-9 gap-1.5 sm:flex sm:flex-wrap sm:gap-1.5">
            {alphabet.map((item) => {
              const count = activeLetterCounts[item] ?? 0;
              const available = count > 0;
              const active = letter === item;
              return (
                <button
                  key={item}
                  type="button"
                  disabled={!available}
                  aria-pressed={active}
                  aria-label={
                    available
                      ? `Awalan ${item}, ${count} istilah`
                      : `Awalan ${item}, belum ada istilah`
                  }
                  title={
                    available
                      ? `Awalan ${item} · ${count} istilah`
                      : `Belum ada istilah berawalan ${item}`
                  }
                  onClick={() => handleLetter(item)}
                  className={cn(
                    "grid h-8 w-full place-items-center rounded-lg border font-display text-[12px] font-semibold transition-all sm:w-9",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : available
                        ? "border-line bg-surface text-muted hover:border-brand/45 hover:text-foreground"
                        : "cursor-not-allowed border-line/55 bg-surface/35 text-muted/35",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2 border-t border-line/80 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="text-[12.5px] leading-relaxed text-muted">
          Menampilkan{" "}
          <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
          dari {summaries.length} istilah
          {category !== "semua" && (
            <>
              {" "}
              pada kategori{" "}
              <span className="font-medium text-foreground">
                {categoryLabel(category, categories)}
              </span>
            </>
          )}
          {letter && (
            <>
              {" "}
              berawalan{" "}
              <span className="font-medium text-foreground">{letter}</span>
            </>
          )}
          {query.trim() && (
            <>
              {" "}
              untuk pencarian “
              <span className="font-medium text-foreground">
                {query.trim()}
              </span>
              ”
            </>
          )}
          .
        </p>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-line bg-surface px-3.5 py-1.5 text-[11.5px] font-semibold text-muted transition-colors hover:border-brand/40 hover:text-foreground sm:self-auto"
          >
            <RotateCcw className="size-3.5" />
            Hapus filter
          </button>
        )}
      </div>

      {grouped.length > 0 ? (
        <div className="mt-6 space-y-8">
          {grouped.map((group) => (
            <section
              key={group.letter}
              aria-labelledby={`huruf-${group.letter}`}
            >
              <div className="mb-4 flex items-center gap-3">
                <span
                  id={`huruf-${group.letter}`}
                  className="grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-surface font-display text-[15px] font-bold text-foreground shadow-[0_10px_24px_-16px_rgba(6,20,45,0.55)]"
                >
                  {group.letter}
                </span>
                <p className="shrink-0 text-[11.5px] font-medium text-muted">
                  {group.items.length} istilah berawalan {group.letter}
                </p>
                <span
                  aria-hidden="true"
                  className="h-px min-w-4 flex-1 bg-linear-to-r from-line to-transparent"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                {group.items.map((term) => (
                  <TermCard key={term.slug} term={term} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-line bg-surface/60 px-6 py-14 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand">
            <SearchX className="size-6" />
          </span>
          <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-foreground">
            Istilah tidak ditemukan
          </h3>
          <p className="mt-1.5 max-w-sm text-[12.5px] leading-relaxed text-muted">
            Coba kata kunci yang lebih umum, periksa ejaan, atau hapus filter
            kategori dan huruf awal yang sedang aktif.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {popularKeywords.map((keyword) => (
              <button
                key={keyword}
                type="button"
                onClick={() => handleQuery(keyword, "")}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[11.5px] font-medium text-muted transition-colors hover:border-brand/45 hover:text-foreground"
              >
                <Search className="size-3" />
                {keyword}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-[12px] font-semibold text-background transition-transform hover:-translate-y-0.5"
          >
            <RotateCcw className="size-3.5" />
            Tampilkan semua istilah
          </button>
        </div>
      )}
    </div>
  );
}
