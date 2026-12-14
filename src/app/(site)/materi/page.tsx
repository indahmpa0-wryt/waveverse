import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Layers3, Waves } from "lucide-react";
import { materials } from "@/lib/materials";
import { MaterialCatalog } from "@/components/materials/material-catalog";
import { Reveal } from "@/components/ui/reveal";

export const instant = false;

export const metadata: Metadata = {
  title: "Katalog Materi Fisika",
  description:
    "Jelajahi katalog materi fisika: gelombang, mekanika, optika, termodinamika, dan listrik magnet — lengkap dengan rumus dan simulasi interaktif.",
};

export default async function MaterialsPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string | string[] }>;
}) {
  const params = await searchParams;
  const initialCategory =
    typeof params.kategori === "string" ? params.kategori : "Semua";

  return (
    <>
      <section className="relative isolate overflow-hidden pb-12 pt-32 sm:pt-36">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_15%,rgba(34,211,238,0.12),transparent_50%),radial-gradient(ellipse_at_10%_80%,rgba(124,58,237,0.1),transparent_50%)]" />
          <div className="grid-paper absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-background" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-7 flex items-center gap-2 text-[11px] text-muted"
            >
              <Link href="/" className="transition-colors hover:text-brand">
                Beranda
              </Link>
              <span className="text-line">/</span>
              <span className="text-foreground">Materi</span>
            </nav>

            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand backdrop-blur">
                  <BookOpen className="size-3.5" />
                  Perpustakaan Fisika
                </span>
                <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[3.7rem]">
                  Katalog materi
                  <br />
                  <span className="text-gradient">fisika yang hidup.</span>
                </h1>
                <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-muted sm:text-[15px]">
                  Setiap materi disusun runtut, dilengkapi rumus yang terbaca
                  jelas, contoh nyata, dan — bila memungkinkan — simulasi untuk
                  mencoba sendiri.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 lg:shrink-0">
                {[
                  { icon: Layers3, value: materials.length, label: "Materi" },
                  { icon: BookOpen, value: 5, label: "Topik" },
                  { icon: Waves, value: 1, label: "Simulasi" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-line bg-surface/60 px-4 py-3.5 backdrop-blur"
                  >
                    <stat.icon className="size-4 text-brand" />
                    <p className="mt-2.5 font-display text-xl font-semibold leading-none text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[9.5px] uppercase tracking-[0.14em] text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <MaterialCatalog materials={materials} initialCategory={initialCategory} />
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.8rem] border border-line bg-surface/50 px-6 py-8 sm:px-10 sm:py-9">
              <div className="pointer-events-none absolute -right-10 -top-14 size-48 rounded-full bg-brand/10 blur-3xl" />
              <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-display text-lg font-semibold tracking-tight text-foreground">
                    Materi baru sedang disiapkan.
                  </h2>
                  <p className="mt-1.5 max-w-lg text-[12.5px] leading-relaxed text-muted">
                    Katalog ini tumbuh seiring proses belajar. Punya topik fisika
                    yang ingin dibahas lebih dulu? Sampaikan lewat email.
                  </p>
                </div>
                <a
                  href="mailto:indahmpa0@gmail.com"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-[12px] font-semibold text-foreground transition-colors hover:border-brand/40 hover:text-brand"
                >
                  Usulkan topik
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
