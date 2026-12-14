"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileText,
  Info,
  LayoutDashboard,
  LogOut,
  Menu,
  Pencil,
  Plus,
  Search,
  Settings,
  Trash2,
  UserRound,
  Waves,
  X,
} from "lucide-react";
import { materials as seedMaterials } from "@/lib/materials";
import type { MaterialDraft, PhysicsMaterial } from "@/lib/types";
import { cn, formatShortDate, slugify } from "@/lib/utils";
import { MaterialCover } from "@/components/materials/material-cover";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { MaterialEditor } from "./material-editor";

const STORAGE_KEY = "fisika-materials-v1";

const categoryDot: Record<string, string> = {
  "Gelombang & Optik": "bg-cyan-400",
  Mekanika: "bg-violet-400",
  Optika: "bg-amber-400",
  Termodinamika: "bg-rose-400",
  "Listrik & Magnet": "bg-blue-400",
};

type StatusFilter = "all" | "published" | "draft";
type ToastState = { message: string; tone: "success" | "danger" } | null;

function makeId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `mat-${Date.now()}`;
}

export function AdminDashboard() {
  const router = useRouter();
  const [items, setItems] = useState<PhysicsMaterial[]>(seedMaterials);
  const [hydrated, setHydrated] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<PhysicsMaterial | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PhysicsMaterial | null>(null);
  const [toast, setToast] = useState<ToastState>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminEmail, setAdminEmail] = useState("indah@fisikaindah.id");

  /* eslint-disable react-hooks/set-state-in-effect -- demo data dibaca dari localStorage setelah mount */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PhysicsMaterial[];
        if (Array.isArray(parsed) && parsed.length) setItems(parsed);
      }
      const email = sessionStorage.getItem("fisika-admin-email");
      if (email) setAdminEmail(email);
    } catch {
      /* ignore corrupted local data */
    } finally {
      setHydrated(true);
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage may be unavailable */
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const stats = useMemo(() => {
    const published = items.filter((item) => item.isPublished).length;
    return {
      total: items.length,
      published,
      drafts: items.length - published,
      simulations: items.filter((item) => item.hasSimulation).length,
    };
  }, [items]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return [...items]
      .filter((item) => {
        const matchesStatus =
          statusFilter === "all" ||
          (statusFilter === "published" ? item.isPublished : !item.isPublished);
        const matchesTerm =
          !term ||
          item.title.toLowerCase().includes(term) ||
          item.slug.toLowerCase().includes(term) ||
          item.category.toLowerCase().includes(term);
        return matchesStatus && matchesTerm;
      })
      .sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      );
  }, [items, query, statusFilter]);

  function openCreate() {
    setEditing(null);
    setEditorOpen(true);
  }

  function openEdit(material: PhysicsMaterial) {
    setEditing(material);
    setEditorOpen(true);
  }

  function handleSave(draft: MaterialDraft) {
    const now = new Date().toISOString();
    let saved = false;

    if (editing) {
      setItems((current) =>
        current.map((item) =>
          item.id === editing.id ? { ...item, ...draft, updatedAt: now } : item,
        ),
      );
      setToast({ message: `Materi “${draft.title}” berhasil diperbarui.`, tone: "success" });
      saved = true;
    } else {
      let uniqueSlug = draft.slug || slugify(draft.title);
      let counter = 2;
      while (items.some((item) => item.slug === uniqueSlug)) {
        uniqueSlug = `${draft.slug}-${counter}`;
        counter += 1;
      }
      const newItem: PhysicsMaterial = {
        ...draft,
        slug: uniqueSlug,
        id: makeId(),
        createdAt: now,
        updatedAt: now,
      };
      setItems((current) => [newItem, ...current]);
      setToast({ message: "Materi baru berhasil ditambahkan.", tone: "success" });
      saved = true;
    }

    if (saved) {
      setEditorOpen(false);
      setEditing(null);
    }
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    setItems((current) => current.filter((item) => item.id !== deleteTarget.id));
    setToast({ message: `Materi “${deleteTarget.title}” dihapus.`, tone: "danger" });
    setDeleteTarget(null);
  }

  function logout() {
    try {
      sessionStorage.removeItem("fisika-admin");
      sessionStorage.removeItem("fisika-admin-email");
    } catch {
      /* ignore */
    }
    router.push("/login");
  }

  return (
    <div className="min-h-screen bg-background">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Tutup menu"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#020617]/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[244px] flex-col border-r border-line bg-surface/50 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-line px-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-[linear-gradient(135deg,#0e7490,#7c3aed)] font-display text-[11px] font-semibold text-white dark:bg-[linear-gradient(135deg,#22d3ee,#8b5cf6)] dark:text-[#04111f]">
              IW
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[13.5px] font-semibold tracking-tight text-foreground">
                fisika<span className="text-brand">.</span>indah
              </span>
              <span className="mt-0.5 text-[8px] font-medium uppercase tracking-[0.2em] text-muted">
                admin workspace
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Tutup menu"
            className="grid size-7 place-items-center rounded-lg text-muted hover:bg-surface-2 lg:hidden"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          <p className="px-2 pb-1.5 pt-2 text-[8.5px] font-semibold uppercase tracking-[0.2em] text-muted/60">
            Workspace
          </p>

          <a
            href="#ringkasan"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] font-medium text-muted transition-colors hover:bg-surface-2/70 hover:text-foreground"
          >
            <LayoutDashboard className="size-4" />
            Ringkasan
          </a>

          <div className="flex items-center gap-2.5 rounded-lg border border-brand/20 bg-brand-soft/60 px-2.5 py-2 text-[12px] font-semibold text-brand">
            <BookOpen className="size-4" />
            Materi
            <span className="ml-auto rounded-full bg-brand/15 px-1.5 py-0.5 font-mono text-[9px]">
              {items.length}
            </span>
          </div>

          {[
            { label: "Profil", icon: UserRound },
            { label: "Simulasi", icon: Waves },
            { label: "Pengaturan", icon: Settings },
          ].map((item) => (
            <div
              key={item.label}
              aria-disabled="true"
              className="flex cursor-not-allowed items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] font-medium text-muted/45"
            >
              <item.icon className="size-4" />
              {item.label}
              <span className="ml-auto rounded border border-line px-1 py-0.5 text-[7.5px] uppercase tracking-wider">
                soon
              </span>
            </div>
          ))}

          <div className="mt-5 rounded-xl border border-dashed border-line bg-surface/50 p-3">
            <p className="flex items-center gap-1.5 text-[9.5px] font-semibold text-foreground">
              <Info className="size-3 text-brand" />
              Mode demo frontend
            </p>
            <p className="mt-1 text-[9px] leading-relaxed text-muted">
              Data disimpan di browser. Supabase Auth & database menyusul pada
              tahap backend.
            </p>
          </div>
        </nav>

        <div className="border-t border-line p-3">
          <div className="flex items-center gap-2.5 rounded-xl bg-surface/60 p-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#0e7490,#7c3aed)] font-display text-[10px] font-semibold text-white dark:bg-[linear-gradient(135deg,#22d3ee,#8b5cf6)] dark:text-[#04111f]">
              IW
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold text-foreground">
                Indah Wuryanti
              </p>
              <p className="truncate text-[8.5px] text-muted">{adminEmail}</p>
            </div>
            <button
              type="button"
              onClick={logout}
              aria-label="Keluar dari area admin"
              title="Keluar"
              className="grid size-7 shrink-0 place-items-center rounded-lg text-muted transition-colors hover:bg-rose-500/10 hover:text-rose-500"
            >
              <LogOut className="size-3.5" />
            </button>
          </div>
        </div>
      </aside>

      <div className="lg:pl-[244px]">
        <header className="sticky top-0 z-30 border-b border-line bg-background/80 backdrop-blur-xl">
          <div className="flex h-14 items-center gap-3 px-4 sm:px-6">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka menu"
              className="grid size-8 place-items-center rounded-lg border border-line text-muted lg:hidden"
            >
              <Menu className="size-4" />
            </button>

            <div className="flex items-center gap-2 text-[11px] text-muted">
              <span className="hidden sm:inline">Admin</span>
              <span className="hidden text-line sm:inline">/</span>
              <span className="font-medium text-foreground">Materi</span>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <label className="relative hidden md:block">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Cari materi…"
                  aria-label="Cari materi di dashboard"
                  className="h-8 w-52 rounded-lg border border-line bg-surface/60 pl-8 pr-3 text-[11px] text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-brand/50"
                />
              </label>

              <Link
                href="/"
                target="_blank"
                className="hidden h-8 items-center gap-1.5 rounded-lg border border-line bg-surface/60 px-2.5 text-[10.5px] font-medium text-muted transition-colors hover:text-foreground sm:inline-flex"
              >
                <ExternalLink className="size-3" />
                Lihat situs
              </Link>

              <ThemeToggle className="size-8" />

              <span className="hidden size-8 place-items-center rounded-full bg-[linear-gradient(135deg,#0e7490,#7c3aed)] font-display text-[9px] font-semibold text-white sm:grid dark:bg-[linear-gradient(135deg,#22d3ee,#8b5cf6)] dark:text-[#04111f]">
                IW
              </span>
            </div>
          </div>
        </header>

        <main className="px-4 py-7 sm:px-6 lg:px-9">
          <div
            id="ringkasan"
            className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-brand">
                Dashboard · Materi
              </p>
              <h1 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-[1.9rem]">
                Manajemen materi
              </h1>
              <p className="mt-1.5 max-w-xl text-[12px] leading-relaxed text-muted">
                Tambah, edit, dan atur publikasi materi fisika. Perubahan langsung
                terlihat pada pratinjau di panel editor.
              </p>
            </div>

            <button
              type="button"
              onClick={openCreate}
              className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl bg-foreground px-4 text-[11.5px] font-semibold text-background transition-opacity hover:opacity-90 sm:self-auto"
            >
              <Plus className="size-4" />
              Tulis materi
            </button>
          </div>

          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-brand/20 bg-brand-soft/40 px-3.5 py-3">
            <Info className="mt-0.5 size-3.5 shrink-0 text-brand" />
            <p className="text-[10.5px] leading-relaxed text-muted">
              <span className="font-semibold text-foreground">
                Ini adalah tampilan frontend dengan data demo.
              </span>{" "}
              Materi baru tersimpan di perangkat ini. Pada tahap berikutnya, CRUD
              akan terhubung ke Supabase (PostgreSQL) beserta autentikasi dan
              penyimpanan gambar.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                label: "Total materi",
                value: stats.total,
                icon: BookOpen,
                hint: `${stats.published} publish · ${stats.drafts} draft`,
                tone: "text-brand bg-brand-soft",
              },
              {
                label: "Dipublikasikan",
                value: stats.published,
                icon: CheckCircle2,
                hint: "Tampil di katalog publik",
                tone: "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400",
              },
              {
                label: "Draft",
                value: stats.drafts,
                icon: FileText,
                hint: "Belum ditampilkan",
                tone: "text-amber-600 bg-amber-500/10 dark:text-amber-400",
              },
              {
                label: "Simulasi aktif",
                value: stats.simulations,
                icon: Waves,
                hint: "Terhubung ke materi",
                tone: "text-cyan-600 bg-cyan-500/10 dark:text-cyan-300",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-line bg-surface p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">
                    {stat.label}
                  </p>
                  <span
                    className={cn(
                      "grid size-7 shrink-0 place-items-center rounded-lg",
                      stat.tone,
                    )}
                  >
                    <stat.icon className="size-3.5" />
                  </span>
                </div>
                <p className="mt-2.5 font-display text-2xl font-semibold leading-none text-foreground">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[9px] text-muted">{stat.hint}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <h2 className="font-display text-[14px] font-semibold tracking-tight text-foreground">
                  Daftar materi
                </h2>
                <p className="mt-0.5 text-[10px] text-muted">
                  {filtered.length} dari {items.length} materi ditampilkan
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative md:hidden">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted" />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Cari materi…"
                    aria-label="Cari materi"
                    className="h-8 w-40 rounded-lg border border-line bg-surface/60 pl-8 pr-2 text-[10.5px] text-foreground outline-none focus:border-brand/50"
                  />
                </div>

                <div className="relative">
                  <select
                    value={statusFilter}
                    onChange={(event) =>
                      setStatusFilter(event.target.value as StatusFilter)
                    }
                    aria-label="Filter status publikasi"
                    className="h-8 appearance-none rounded-lg border border-line bg-surface/60 pl-2.5 pr-7 text-[10.5px] text-foreground outline-none focus:border-brand/50"
                  >
                    <option value="all">Semua status</option>
                    <option value="published">Dipublikasikan</option>
                    <option value="draft">Draft</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3 -translate-y-1/2 text-muted" />
                </div>
              </div>
            </div>

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[640px] text-left">
                <thead>
                  <tr className="border-b border-line bg-surface-2/40">
                    {["Materi", "Kategori", "Status", "Diperbarui", "Aksi"].map(
                      (header) => (
                        <th
                          key={header}
                          className={cn(
                            "px-4 py-2.5 text-[8.5px] font-semibold uppercase tracking-[0.14em] text-muted",
                            header === "Aksi" && "text-right",
                          )}
                        >
                          {header}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {filtered.map((material) => (
                    <tr
                      key={material.id}
                      className="transition-colors hover:bg-surface-2/30"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative h-10 w-16 shrink-0 overflow-hidden rounded-lg border border-white/5">
                            <MaterialCover variant={material.coverVariant} />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-[11.5px] font-semibold text-foreground">
                              {material.title}
                            </p>
                            <p className="mt-0.5 flex items-center gap-1.5 truncate font-mono text-[9px] text-muted">
                              /{material.slug}
                              {material.hasSimulation && (
                                <span className="inline-flex items-center gap-0.5 rounded bg-cyan-500/10 px-1 py-0.5 text-[7.5px] font-sans font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-300">
                                  <Waves className="size-2" />
                                  sim
                                </span>
                              )}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1.5 text-[10px] text-muted">
                          <span
                            className={cn(
                              "size-1.5 rounded-full",
                              categoryDot[material.category] ?? "bg-muted",
                            )}
                          />
                          {material.category}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-wider",
                            material.isPublished
                              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              : "border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400",
                          )}
                        >
                          <span
                            className={cn(
                              "size-1 rounded-full",
                              material.isPublished ? "bg-emerald-500" : "bg-amber-500",
                            )}
                          />
                          {material.isPublished ? "Publish" : "Draft"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[10px] text-muted">
                        {formatShortDate(material.updatedAt)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(material)}
                            aria-label={`Edit ${material.title}`}
                            className="grid size-7 place-items-center rounded-lg text-muted transition-colors hover:bg-brand-soft hover:text-brand"
                          >
                            <Pencil className="size-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(material)}
                            aria-label={`Hapus ${material.title}`}
                            className="grid size-7 place-items-center rounded-lg text-muted transition-colors hover:bg-rose-500/10 hover:text-rose-500"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-line md:hidden">
              {filtered.map((material) => (
                <div key={material.id} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border border-white/5">
                      <MaterialCover variant={material.coverVariant} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12px] font-semibold leading-snug text-foreground">
                        {material.title}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[9px] text-muted">
                        /{material.slug}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wider",
                            material.isPublished
                              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              : "border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400",
                          )}
                        >
                          {material.isPublished ? "Publish" : "Draft"}
                        </span>
                        <span className="text-[9px] text-muted">
                          {formatShortDate(material.updatedAt)}
                        </span>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(material)}
                        aria-label={`Edit ${material.title}`}
                        className="grid size-7 place-items-center rounded-lg border border-line text-muted hover:text-brand"
                      >
                        <Pencil className="size-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(material)}
                        aria-label={`Hapus ${material.title}`}
                        className="grid size-7 place-items-center rounded-lg border border-line text-muted hover:text-rose-500"
                      >
                        <Trash2 className="size-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="grid place-items-center px-5 py-14 text-center">
                <span className="grid size-11 place-items-center rounded-xl bg-surface-2 text-muted">
                  <Search className="size-5" />
                </span>
                <p className="mt-3 font-display text-[13px] font-semibold text-foreground">
                  Tidak ada materi yang cocok
                </p>
                <p className="mt-1 max-w-xs text-[10.5px] leading-relaxed text-muted">
                  Ubah kata kunci pencarian atau filter status publikasi.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setStatusFilter("all");
                  }}
                  className="mt-4 rounded-lg bg-foreground px-3 py-1.5 text-[10.5px] font-semibold text-background"
                >
                  Reset filter
                </button>
              </div>
            )}
          </div>

          <p className="mt-5 text-[9px] text-muted/60">
            Terakhir disinkronkan dari penyimpanan lokal ·{" "}
            {hydrated ? "data siap" : "memuat…"}
          </p>
        </main>
      </div>

      <MaterialEditor
        open={editorOpen}
        material={editing}
        onClose={() => {
          setEditorOpen(false);
          setEditing(null);
        }}
        onSave={handleSave}
      />

      {deleteTarget && (
        <div
          className="fixed inset-0 z-[90] grid place-items-center bg-[#020617]/70 p-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi hapus materi"
        >
          <div className="w-full max-w-sm rounded-2xl border border-line bg-background p-5 shadow-2xl">
            <span className="grid size-10 place-items-center rounded-xl bg-rose-500/10 text-rose-500">
              <AlertTriangle className="size-5" />
            </span>
            <h3 className="mt-3.5 font-display text-[15px] font-semibold text-foreground">
              Hapus materi ini?
            </h3>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
              <span className="font-semibold text-foreground">
                “{deleteTarget.title}”
              </span>{" "}
              akan dihapus dari daftar. Pada versi demo, tindakan ini tidak dapat
              dibatalkan.
            </p>
            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="h-8 rounded-lg border border-line bg-surface/60 px-3 text-[11px] font-medium text-muted hover:text-foreground"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-rose-500 px-3 text-[11px] font-semibold text-white hover:bg-rose-600"
              >
                <Trash2 className="size-3.5" />
                Ya, hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          role="status"
          className={cn(
            "fixed bottom-5 right-5 z-[100] flex max-w-sm items-start gap-2.5 rounded-xl border bg-surface px-4 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.4)]",
            toast.tone === "success" ? "border-emerald-500/25" : "border-rose-500/25",
          )}
        >
          {toast.tone === "success" ? (
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
          ) : (
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-rose-500" />
          )}
          <p className="text-[11px] leading-relaxed text-foreground">
            {toast.message}
          </p>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Tutup notifikasi"
            className="ml-1 grid size-5 shrink-0 place-items-center rounded text-muted hover:bg-surface-2"
          >
            <X className="size-3" />
          </button>
        </div>
      )}
    </div>
  );
}
