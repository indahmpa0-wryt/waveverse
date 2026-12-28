"use client";

import { useMemo, useSyncExternalStore } from "react";
import { Check, Lightbulb, RotateCcw } from "lucide-react";
import type { ExperimentStep } from "@/lib/experiments/types";
import { cn } from "@/lib/utils";
import { ExperimentArt } from "./experiment-art";

function storageKey(slug: string) {
  return `fisika-indah:experiment-progress:${slug}`;
}

/**
 * Penyimpanan progres checklist berbasis localStorage. Snapshot berupa string
 * mentah agar stabil untuk useSyncExternalStore; bila localStorage diblokir,
 * progres tetap tersimpan di memori selama halaman terbuka.
 */
const progressListeners = new Set<() => void>();
const progressFallback = new Map<string, string>();

function readProgress(key: string): string | null {
  try {
    const stored = window.localStorage.getItem(key);
    if (stored !== null) return stored;
  } catch {
    // Penyimpanan lokal tidak tersedia — pakai cadangan memori.
  }
  return progressFallback.get(key) ?? null;
}

function writeProgress(key: string, value: string) {
  progressFallback.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Abaikan jika penyimpanan lokal diblokir.
  }
  progressListeners.forEach((listener) => listener());
}

function subscribeProgress(callback: () => void) {
  progressListeners.add(callback);
  const onStorage = () => callback();
  window.addEventListener("storage", onStorage);
  return () => {
    progressListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function parseProgress(raw: string | null, total: number): boolean[] {
  const initial = Array.from({ length: total }, () => false);
  if (!raw) return initial;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return initial.map((_, index) => Boolean(parsed[index]));
    }
  } catch {
    // Data rusak diabaikan; checklist dimulai dari awal.
  }
  return initial;
}

export function ExperimentSteps({
  slug,
  steps,
}: {
  slug: string;
  steps: ExperimentStep[];
}) {
  const key = storageKey(slug);
  const raw = useSyncExternalStore(
    subscribeProgress,
    () => readProgress(key),
    () => null,
  );

  const checked = useMemo(
    () => parseProgress(raw, steps.length),
    [raw, steps.length],
  );

  const total = steps.length;
  const doneCount = checked.filter(Boolean).length;
  const percent = total === 0 ? 0 : Math.round((doneCount / total) * 100);
  const allDone = total > 0 && doneCount === total;

  function toggle(index: number) {
    const next = checked.map((value, i) => (i === index ? !value : value));
    writeProgress(key, JSON.stringify(next));
  }

  function reset() {
    writeProgress(key, JSON.stringify(Array.from({ length: total }, () => false)));
  }

  return (
    <div>
      <div className="rounded-2xl border border-line bg-surface/70 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
              Checklist praktikum
            </p>
            <p className="mt-1 text-[13px] text-muted">
              <span className="font-semibold text-foreground">
                {doneCount} dari {total} langkah
              </span>{" "}
              sudah kamu selesaikan.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {doneCount > 0 && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-semibold text-muted transition-colors hover:border-brand/40 hover:text-foreground print:hidden"
              >
                <RotateCcw className="size-3.5" />
                Hapus centang
              </button>
            )}
            <span className="font-display text-lg font-semibold text-foreground">
              {percent}%
            </span>
          </div>
        </div>
        <div
          role="progressbar"
          aria-label="Kemajuan langkah eksperimen"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2"
        >
          <div
            className={cn(
              "h-full rounded-full bg-linear-to-r transition-[width] duration-500 ease-out",
              allDone ? "from-emerald-400 to-teal-400" : "from-brand to-accent",
            )}
            style={{ width: `${percent}%` }}
          />
        </div>
        <p aria-live="polite" className="sr-only">
          {doneCount} dari {total} langkah selesai
        </p>
      </div>

      {allDone && (
        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3.5 text-[12.5px] leading-relaxed text-emerald-700 dark:text-emerald-300">
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-emerald-500/15">
            <Check className="size-3.5" />
          </span>
          <p>
            <span className="font-semibold">Semua langkah sudah dicentang!</span>{" "}
            Lanjutkan ke bagian hasil pengamatan dan pertanyaan evaluasi untuk
            menguji pemahamanmu.
          </p>
        </div>
      )}

      <ol className="mt-5 space-y-4 sm:space-y-5">
        {steps.map((step, index) => {
          const isDone = checked[index];
          return (
            <li
              key={`${slug}-${index}`}
              className={cn(
                "overflow-hidden rounded-[1.5rem] border bg-surface transition-colors duration-300",
                isDone
                  ? "border-emerald-500/35 bg-emerald-500/[0.035] dark:border-emerald-400/30"
                  : "border-line",
              )}
            >
              <div className="grid lg:grid-cols-[220px_minmax(0,1fr)]">
                <div className="relative">
                  <ExperimentArt
                    slug={slug}
                    stage={index + 1}
                    className="aspect-[16/9] w-full lg:h-full lg:aspect-auto"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#04111f]/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/90 backdrop-blur-md">
                    Langkah {index + 1}
                  </span>
                  {isDone && (
                    <span className="absolute right-3 top-3 grid size-7 place-items-center rounded-full bg-emerald-400 text-[#04130d] shadow-[0_8px_20px_-8px_rgba(52,211,153,0.9)]">
                      <Check className="size-4" strokeWidth={3} />
                    </span>
                  )}
                </div>

                <div className="flex flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="flex items-start gap-2.5 font-display text-[16.5px] font-semibold leading-snug tracking-[-0.015em] text-foreground sm:text-[17.5px]">
                      <span
                        className={cn(
                          "mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg text-[11.5px] font-bold",
                          isDone
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : "bg-brand-soft text-brand",
                        )}
                      >
                        {index + 1}
                      </span>
                      {step.title}
                    </h3>
                    <button
                      type="button"
                      aria-pressed={isDone}
                      onClick={() => toggle(index)}
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all print:hidden",
                        isDone
                          ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                          : "border-line bg-surface text-muted hover:border-brand/40 hover:text-foreground",
                      )}
                    >
                      <span
                        className={cn(
                          "grid size-4 place-items-center rounded-[5px] border transition-colors",
                          isDone
                            ? "border-emerald-500 bg-emerald-500 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-[#04130d]"
                            : "border-line bg-surface-2",
                        )}
                      >
                        {isDone && <Check className="size-3" strokeWidth={3} />}
                      </span>
                      {isDone ? "Selesai" : "Tandai selesai"}
                    </button>
                  </div>

                  <p className="mt-3 text-[13px] leading-relaxed text-muted sm:text-[13.5px]">
                    {step.detail}
                  </p>

                  <div className="mt-auto pt-4">
                    <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/20 bg-amber-500/[0.07] px-3.5 py-2.5 text-[12px] leading-relaxed text-amber-800 dark:text-amber-200">
                      <Lightbulb className="mt-0.5 size-3.5 shrink-0" />
                      <p>
                        <span className="font-semibold">Tips: </span>
                        {step.tip}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
