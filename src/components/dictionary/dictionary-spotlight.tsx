"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Shuffle, Sparkles } from "lucide-react";
import type { DictionaryTermSummary } from "@/lib/dictionary";
import { cn } from "@/lib/utils";
import { TermArt } from "./term-art";
import { dictionaryCategoryVisuals } from "./dictionary-theme";

export function DictionarySpotlight({
  terms,
}: {
  terms: DictionaryTermSummary[];
}) {
  const [index, setIndex] = useState(0);
  if (terms.length === 0) return null;

  const safeIndex = index % terms.length;
  const current = terms[safeIndex];
  const visual = dictionaryCategoryVisuals[current.category];
  const CategoryIcon = visual.icon;

  function shuffle() {
    setIndex((previous) => {
      if (terms.length < 2) return previous;
      let next = previous;
      while (next === previous) {
        next = Math.floor(Math.random() * terms.length);
      }
      return next;
    });
  }

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-panel p-3 text-white shadow-[0_44px_90px_-46px_rgba(4,14,36,0.9)] sm:p-4">
      <div className="pointer-events-none absolute inset-0 dot-paper opacity-[0.08]" />
      <div className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 size-56 rounded-full bg-violet-500/15 blur-3xl" />

      <div className="relative flex items-center justify-between gap-3 px-1.5 pb-3">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-200/85">
          <Sparkles className="size-3.5" />
          Istilah pilihan
        </span>
        <button
          type="button"
          onClick={shuffle}
          aria-label="Acak istilah pilihan"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-white/85 transition-colors hover:border-white/30 hover:bg-white/[0.12] hover:text-white"
        >
          <Shuffle className="size-3.5" />
          Acak istilah
        </button>
      </div>

      <div className="relative">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={`/kamus/${current.slug}`}
              className="group block overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#071120] transition-colors hover:border-cyan-300/35"
            >
              <div className="relative">
                <TermArt
                  category={current.category}
                  art={current.art}
                  className="aspect-[16/9] w-full"
                />
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/85">
                    <CategoryIcon className="size-3 shrink-0" />
                    <span className="truncate">{visual.label}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "hidden h-1.5 w-8 rounded-full bg-linear-to-r sm:block",
                        visual.bar,
                      )}
                    />
                    <span
                      aria-hidden="true"
                      className="grid size-7 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.06] font-display text-[11px] font-bold text-white/85"
                    >
                      {current.letter}
                    </span>
                  </span>
                </div>
                <p className="mt-3 font-display text-[1.4rem] font-semibold leading-tight tracking-[-0.02em] text-white sm:text-[1.6rem]">
                  {current.term}
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/75 sm:text-[13px]">
                  {current.definition}
                </p>
                <div className="mt-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-cyan-200/80">
                    Contoh sehari-hari
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-relaxed text-white/70 sm:text-[12px]">
                    {current.example}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-[11px] tabular-nums text-white/50">
                    {safeIndex + 1} / {terms.length} istilah pilihan
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-cyan-200 transition-colors group-hover:text-cyan-100">
                    Pelajari istilah
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
