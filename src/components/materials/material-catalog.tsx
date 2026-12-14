"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import type { PhysicsMaterial } from "@/lib/types";
import { MaterialCard } from "@/components/materials/material-card";
import { cn } from "@/lib/utils";

const categoryOptions = [
  "Semua",
  "Gelombang & Optik",
  "Mekanika",
  "Optika",
  "Termodinamika",
  "Listrik & Magnet",
] as const;

type CategoryOption = (typeof categoryOptions)[number];

const categoryDot: Record<string, string> = {
  Semua: "bg-foreground",
  "Gelombang & Optik": "bg-cyan-400",
  Mekanika: "bg-violet-400",
  Optika: "bg-amber-400",
  Termodinamika: "bg-rose-400",
  "Listrik & Magnet": "bg-blue-400",
};

export function MaterialCatalog({
  materials,
  initialCategory = "Semua",
}: {
  materials: PhysicsMaterial[];
  initialCategory?: string;
}) {
  const safeInitial = (categoryOptions as readonly string[]).includes(initialCategory)
    ? (initialCategory as CategoryOption)
    : "Semua";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryOption>(safeInitial);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return materials.filter((material) => {
      const matchesCategory =
        category === "Semua" || material.category === category;
      const matchesTerm =
        !term ||
        material.title.toLowerCase().includes(term) ||
        material.summary.toLowerCase().includes(term) ||
        material.category.toLowerCase().includes(term);
      return matchesCategory && matchesTerm;
    });
  }, [materials, query, category]);

  const hasFilter = query.trim().length > 0 || category !== "Semua";

  return (
    <div>
      <div className="sticky top-[62px] z-30 -mx-2 mb-8 rounded-2xl border border-line bg-background/80 p-2 backdrop-blur-xl sm:-mx-3 sm:p-2.5">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari materi atau topik…"
              aria-label="Cari materi fisika"
              className="h-10 w-full rounded-xl border border-line bg-surface/70 pl-10 pr-9 text-[13px] text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand/50 focus:bg-surface"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 grid size-5 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </label>

          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            <span className="mr-1 hidden size-8 shrink-0 place-items-center rounded-lg border border-line text-muted sm:grid">
              <SlidersHorizontal className="size-3.5" />
            </span>
            {categoryOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setCategory(option)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition-colors",
                  category === option
                    ? "border-foreground/80 bg-foreground text-background"
                    : "border-line bg-surface/50 text-muted hover:border-brand/35 hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    category === option ? "bg-background/80" : categoryDot[option],
                  )}
                />
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[12px] text-muted">
          Menampilkan{" "}
          <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
          dari {materials.length} materi
          {category !== "Semua" && (
            <>
              {" "}
              dalam <span className="text-foreground">{category}</span>
            </>
          )}
        </p>
        {hasFilter && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("Semua");
            }}
            className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-brand transition-opacity hover:opacity-75"
          >
            <X className="size-3.5" />
            Reset filter
          </button>
        )}
      </div>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((material) => (
            <motion.div
              layout
              key={material.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <MaterialCard material={material} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="grid place-items-center rounded-3xl border border-dashed border-line bg-surface/30 px-6 py-20 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-surface-2 text-muted">
            <Search className="size-6" />
          </span>
          <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
            Belum ada materi yang cocok
          </h3>
          <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-muted">
            Coba kata kunci lain atau pilih kategori yang berbeda. Materi baru
            ditambahkan secara berkala.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("Semua");
            }}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-[12px] font-semibold text-background"
          >
            <Sparkles className="size-3.5" />
            Tampilkan semua materi
          </button>
        </div>
      )}
    </div>
  );
}
