"use client";

import { useEffect, useState } from "react";
import {
  Check,
  ChevronDown,
  Eye,
  FileText,
  Loader2,
  Sparkles,
  Waves,
  X,
} from "lucide-react";
import type {
  CoverVariant,
  MaterialDraft,
  PhysicsMaterial,
} from "@/lib/types";
import { MarkdownRenderer } from "@/components/physics/markdown-renderer";
import { MaterialCover } from "@/components/materials/material-cover";
import { cn, slugify } from "@/lib/utils";

const categoryOptions = [
  "Gelombang & Optik",
  "Mekanika",
  "Optika",
  "Termodinamika",
  "Listrik & Magnet",
] as const;

const coverOptions: { value: CoverVariant; label: string; swatch: string }[] = [
  { value: "wave", label: "Gelombang", swatch: "linear-gradient(135deg,#06111f,#0e7490)" },
  { value: "mechanics", label: "Mekanika", swatch: "linear-gradient(135deg,#0d0a20,#7c3aed)" },
  { value: "optics", label: "Optika", swatch: "linear-gradient(135deg,#1a1205,#d97706)" },
  { value: "thermo", label: "Termo", swatch: "linear-gradient(135deg,#1d0b07,#e11d48)" },
  { value: "electromagnet", label: "Listrik", swatch: "linear-gradient(135deg,#050f24,#2563eb)" },
  { value: "cosmos", label: "Sains", swatch: "linear-gradient(135deg,#0a0618,#9333ea)" },
];

type DraftState = {
  title: string;
  slug: string;
  category: (typeof categoryOptions)[number];
  summary: string;
  content: string;
  coverVariant: CoverVariant;
  hasSimulation: boolean;
  isPublished: boolean;
  level: "Dasar" | "Menengah";
};

const emptyDraft: DraftState = {
  title: "",
  slug: "",
  category: "Gelombang & Optik",
  summary: "",
  content: "",
  coverVariant: "wave",
  hasSimulation: false,
  isPublished: false,
  level: "Dasar",
};

export function MaterialEditor({
  open,
  material,
  onClose,
  onSave,
}: {
  open: boolean;
  material: PhysicsMaterial | null;
  onClose: () => void;
  onSave: (draft: MaterialDraft) => void;
}) {
  const [draft, setDraft] = useState<DraftState>(emptyDraft);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [slugTouched, setSlugTouched] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect -- form direset setiap dialog dibuka */
  useEffect(() => {
    if (!open) return;
    if (material) {
      setDraft({
        title: material.title,
        slug: material.slug,
        category: material.category as DraftState["category"],
        summary: material.summary,
        content: material.content,
        coverVariant: material.coverVariant,
        hasSimulation: material.hasSimulation,
        isPublished: material.isPublished,
        level: material.level,
      });
      setSlugTouched(true);
    } else {
      setDraft(emptyDraft);
      setSlugTouched(false);
    }
    setTab("write");
    setError("");
  }, [open, material]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  if (!open) return null;

  function update<K extends keyof DraftState>(key: K, value: DraftState[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function handleSave() {
    if (!draft.title.trim()) return setError("Judul materi belum diisi.");
    if (!draft.summary.trim()) return setError("Ringkasan materi belum diisi.");
    if (!draft.content.trim()) return setError("Isi materi masih kosong.");

    setError("");
    setSaving(true);
    window.setTimeout(() => {
      onSave({
        title: draft.title.trim(),
        slug: slugify(draft.slug || draft.title),
        category: draft.category,
        summary: draft.summary.trim(),
        content: draft.content,
        coverVariant: draft.coverVariant,
        hasSimulation: draft.hasSimulation,
        simulationType: draft.hasSimulation ? "wave_simulator" : "none",
        isPublished: draft.isPublished,
        level: draft.level,
      });
      setSaving(false);
    }, 300);
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#020617]/70 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={material ? "Edit materi" : "Tulis materi baru"}
    >
      <div className="flex h-full w-full flex-col overflow-hidden border border-line bg-background shadow-2xl sm:h-[93vh] sm:max-w-6xl sm:rounded-2xl">
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-6">
          <div className="min-w-0">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-brand">
              {material ? "Edit materi" : "Materi baru"}
            </p>
            <h2 className="mt-0.5 truncate font-display text-[16px] font-semibold tracking-tight text-foreground">
              {draft.title || "Tanpa judul"}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 rounded-lg border border-line bg-surface/60 px-3.5 text-[11.5px] font-medium text-muted transition-colors hover:text-foreground"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-foreground px-4 text-[11.5px] font-semibold text-background transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Check className="size-3.5" />
              )}
              {material ? "Simpan perubahan" : "Simpan materi"}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup editor"
              className="grid size-9 place-items-center rounded-lg border border-line text-muted transition-colors hover:text-foreground sm:hidden"
            >
              <X className="size-4" />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto lg:grid lg:grid-cols-[1fr_320px] lg:overflow-hidden">
          <div className="space-y-5 p-4 sm:p-6 lg:overflow-y-auto">
            <div>
              <label
                htmlFor="material-title"
                className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
              >
                Judul materi
              </label>
              <input
                id="material-title"
                value={draft.title}
                onChange={(event) => {
                  const title = event.target.value;
                  setDraft((current) => ({
                    ...current,
                    title,
                    slug: slugTouched ? current.slug : slugify(title),
                  }));
                }}
                placeholder="Contoh: Getaran dan Gelombang"
                className="h-11 w-full rounded-xl border border-line bg-surface/60 px-3.5 font-display text-[15px] font-medium text-foreground outline-none transition-colors placeholder:font-sans placeholder:text-[13px] placeholder:text-muted/60 focus:border-brand/50"
              />
            </div>

            <div>
              <label
                htmlFor="material-slug"
                className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
              >
                Slug URL
              </label>
              <div className="flex h-10 items-center overflow-hidden rounded-xl border border-line bg-surface/40">
                <span className="border-r border-line px-3 font-mono text-[11px] text-muted">
                  /materi/
                </span>
                <input
                  id="material-slug"
                  value={draft.slug}
                  onChange={(event) => {
                    setSlugTouched(true);
                    update("slug", slugify(event.target.value));
                  }}
                  placeholder="getaran-dan-gelombang"
                  className="h-full w-full bg-transparent px-3 font-mono text-[11.5px] text-foreground outline-none placeholder:text-muted/50"
                />
              </div>
              <p className="mt-1 text-[9.5px] text-muted/70">
                Terbentuk otomatis dari judul. Bisa diubah manual.
              </p>
            </div>

            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Isi materi
                </span>
                <div className="inline-flex rounded-lg border border-line bg-surface/50 p-0.5">
                  <button
                    type="button"
                    onClick={() => setTab("write")}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[10.5px] font-medium transition-colors",
                      tab === "write"
                        ? "bg-surface text-foreground shadow-sm"
                        : "text-muted hover:text-foreground",
                    )}
                  >
                    <FileText className="size-3" />
                    Tulis
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("preview")}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[10.5px] font-medium transition-colors",
                      tab === "preview"
                        ? "bg-surface text-foreground shadow-sm"
                        : "text-muted hover:text-foreground",
                    )}
                  >
                    <Eye className="size-3" />
                    Pratinjau
                  </button>
                </div>
              </div>

              {tab === "write" ? (
                <textarea
                  value={draft.content}
                  onChange={(event) => update("content", event.target.value)}
                  placeholder={"## Subjudul\n\nTulis penjelasan materi di sini…\n\nRumus inline: $v = \\lambda f$\n\n$$y = A \\sin(\\omega t - kx)$$"}
                  spellCheck={false}
                  className="h-[330px] w-full resize-y rounded-xl border border-line bg-[#fbfcff] p-3.5 font-mono text-[11.5px] leading-relaxed text-[#0a1024] outline-none transition-colors placeholder:text-slate-400 focus:border-brand/50 dark:bg-[#070e1d] dark:text-[#dbe7ff] dark:placeholder:text-slate-500 sm:h-[400px]"
                />
              ) : (
                <div className="h-[330px] overflow-y-auto rounded-xl border border-line bg-surface/40 p-4 sm:h-[400px] sm:p-5">
                  {draft.content.trim() ? (
                    <MarkdownRenderer
                      content={draft.content}
                      className="prose-physics max-w-none text-[13px]"
                    />
                  ) : (
                    <p className="text-[12px] text-muted">
                      Pratinjau akan muncul di sini saat kamu mulai menulis.
                    </p>
                  )}
                </div>
              )}
              <p className="mt-1.5 flex items-center gap-1.5 text-[9.5px] text-muted/70">
                <Sparkles className="size-3 text-brand" />
                Mendukung Markdown, tabel, dan rumus LaTeX ($...$ atau $$...$$).
              </p>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-[11px] text-rose-500 dark:text-rose-300"
              >
                {error}
              </p>
            )}
          </div>

          <aside className="space-y-5 border-t border-line bg-surface/25 p-4 sm:p-6 lg:overflow-y-auto lg:border-l lg:border-t-0">
            <div>
              <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                Status publikasi
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: false, label: "Draft", hint: "Disimpan privat" },
                  { value: true, label: "Publish", hint: "Tampil di situs" },
                ].map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => update("isPublished", option.value)}
                    className={cn(
                      "rounded-xl border p-2.5 text-left transition-colors",
                      draft.isPublished === option.value
                        ? "border-brand/45 bg-brand-soft/60"
                        : "border-line bg-surface/50 hover:border-brand/25",
                    )}
                  >
                    <span className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-foreground">
                        {option.label}
                      </span>
                      <span
                        className={cn(
                          "size-2 rounded-full",
                          option.value ? "bg-emerald-400" : "bg-amber-400",
                        )}
                      />
                    </span>
                    <span className="mt-0.5 block text-[9px] text-muted">
                      {option.hint}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="material-category"
                  className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
                >
                  Kategori
                </label>
                <div className="relative">
                  <select
                    id="material-category"
                    value={draft.category}
                    onChange={(event) =>
                      update("category", event.target.value as DraftState["category"])
                    }
                    className="h-9 w-full appearance-none rounded-lg border border-line bg-surface/60 pl-2.5 pr-7 text-[11px] text-foreground outline-none focus:border-brand/50"
                  >
                    {categoryOptions.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3 -translate-y-1/2 text-muted" />
                </div>
              </div>
              <div>
                <label
                  htmlFor="material-level"
                  className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
                >
                  Tingkat
                </label>
                <div className="relative">
                  <select
                    id="material-level"
                    value={draft.level}
                    onChange={(event) =>
                      update("level", event.target.value as DraftState["level"])
                    }
                    className="h-9 w-full appearance-none rounded-lg border border-line bg-surface/60 pl-2.5 pr-7 text-[11px] text-foreground outline-none focus:border-brand/50"
                  >
                    <option value="Dasar">Dasar</option>
                    <option value="Menengah">Menengah</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3 -translate-y-1/2 text-muted" />
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="material-summary"
                className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
              >
                Ringkasan singkat
              </label>
              <textarea
                id="material-summary"
                value={draft.summary}
                onChange={(event) => update("summary", event.target.value)}
                rows={3}
                maxLength={220}
                placeholder="Dua sampai tiga kalimat yang menggambarkan materi ini…"
                className="w-full resize-none rounded-xl border border-line bg-surface/60 p-2.5 text-[11.5px] leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-brand/50"
              />
              <p className="mt-1 text-right font-mono text-[9px] text-muted/60">
                {draft.summary.length}/220
              </p>
            </div>

            <div>
              <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                Sampul materi
              </span>
              <div className="grid grid-cols-3 gap-2">
                {coverOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => update("coverVariant", option.value)}
                    className={cn(
                      "group overflow-hidden rounded-lg border text-left transition-colors",
                      draft.coverVariant === option.value
                        ? "border-brand/60 ring-1 ring-brand/30"
                        : "border-line hover:border-brand/30",
                    )}
                  >
                    <span
                      className="block h-9 w-full"
                      style={{ background: option.swatch }}
                    />
                    <span className="flex items-center justify-between px-1.5 py-1 text-[8.5px] text-muted">
                      {option.label}
                      {draft.coverVariant === option.value && (
                        <Check className="size-2.5 text-brand" />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div
              className={cn(
                "rounded-xl border p-3 transition-colors",
                draft.hasSimulation
                  ? "border-cyan-400/30 bg-cyan-400/[0.07]"
                  : "border-line bg-surface/40",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-2">
                  <Waves
                    className={cn(
                      "mt-0.5 size-4",
                      draft.hasSimulation ? "text-cyan-500" : "text-muted",
                    )}
                  />
                  <div>
                    <p className="text-[11px] font-semibold text-foreground">
                      Simulasi virtual
                    </p>
                    <p className="mt-0.5 text-[9px] leading-relaxed text-muted">
                      Sematkan Wave Simulator pada halaman materi.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={draft.hasSimulation}
                  onClick={() => update("hasSimulation", !draft.hasSimulation)}
                  className={cn(
                    "relative mt-0.5 h-5 w-9 shrink-0 rounded-full transition-colors",
                    draft.hasSimulation ? "bg-cyan-400" : "bg-line",
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 size-4 rounded-full bg-white shadow-sm transition-transform",
                      draft.hasSimulation ? "translate-x-[18px]" : "translate-x-0.5",
                    )}
                  />
                </button>
              </div>
              {draft.hasSimulation && (
                <div className="mt-2.5 flex items-center justify-between rounded-md border border-line bg-surface/60 px-2 py-1.5">
                  <span className="text-[9.5px] text-muted">Komponen</span>
                  <span className="font-mono text-[9.5px] text-cyan-600 dark:text-cyan-300">
                    wave_simulator
                  </span>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-line bg-surface/40 p-3">
              <div className="flex gap-2">
                <Sparkles className="mt-0.5 size-3.5 shrink-0 text-brand" />
                <p className="text-[9.5px] leading-relaxed text-muted">
                  <span className="font-semibold text-foreground">Mode demo:</span>{" "}
                  perubahan disimpan di browser ini. Integrasi Supabase akan
                  menggantikan penyimpanan lokal.
                </p>
              </div>
            </div>

            {draft.title && (
              <div className="overflow-hidden rounded-xl border border-line">
                <div className="relative h-20">
                  <MaterialCover variant={draft.coverVariant} />
                  <span className="absolute inset-x-2 bottom-1.5 line-clamp-1 font-display text-[9.5px] font-semibold text-white">
                    {draft.title}
                  </span>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
