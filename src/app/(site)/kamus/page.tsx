import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FlaskConical,
  Layers3,
  Lightbulb,
  Search,
  Sigma,
  Sparkles,
  Type,
} from "lucide-react";
import {
  dictionaryAlphabet,
  dictionaryCategories,
  dictionaryCategoryOrder,
  getDictionaryCategory,
  getDictionaryCategoryCount,
  getDictionaryCategoryLetterCounts,
  getDictionaryLetterCounts,
  getDictionaryTermSummaries,
  getDictionaryTotals,
  type DictionaryCategoryId,
} from "@/lib/dictionary";
import { DictionaryExplorer } from "@/components/dictionary/dictionary-explorer";
import { DictionarySpotlight } from "@/components/dictionary/dictionary-spotlight";
import { dictionaryCategoryVisuals } from "@/components/dictionary/dictionary-theme";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export const instant = false;

export const metadata: Metadata = {
  title: "Kamus Fisika Interaktif",
  description:
    "Kamus fisika lengkap dengan 129 istilah dari A sampai Z: pengertian singkat, penjelasan mudah, contoh kehidupan sehari-hari, ilustrasi, dan 41 rumus ringkas dalam 8 kategori.",
};

const featuredSlugs = [
  "efek-doppler",
  "lensa-cembung",
  "kalor-jenis",
  "hukum-ohm",
  "lubang-hitam",
  "energi-kinetik",
  "dualisme-gelombang-partikel",
  "resonansi",
];

const howItWorks = [
  {
    icon: Search,
    title: "Cari atau saring istilah",
    text: "Ketik nama istilah atau kata kunci, lalu saring berdasarkan kategori dan huruf awal. Daftar langsung menyesuaikan saat kamu mengetik.",
  },
  {
    icon: BookOpen,
    title: "Baca pengertian & penjelasan",
    text: "Setiap istilah punya definisi ringkas dan penjelasan dengan bahasa sederhana, sehingga konsepnya mudah dipahami pelajar.",
  },
  {
    icon: Lightbulb,
    title: "Hubungkan dengan kehidupan",
    text: "Temukan contoh nyata sehari-hari dan ilustrasi visual yang membantu kamu membayangkan konsep fisika di sekitar.",
  },
  {
    icon: Sigma,
    title: "Kuasai rumus & uji pemahaman",
    text: "Bila diperlukan, rumus ringkas beserta keterangan simbolnya tersedia. Lanjutkan ke kuis untuk menguji pemahamanmu.",
  },
];

function firstParam(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

export default async function DictionaryLandingPage({
  searchParams,
}: {
  searchParams: Promise<{
    kategori?: string | string[];
    awalan?: string | string[];
    q?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const summaries = getDictionaryTermSummaries();
  const totals = getDictionaryTotals();
  const letterCountsAll = getDictionaryLetterCounts();
  const categoryLetterCounts = Object.fromEntries(
    dictionaryCategoryOrder.map((categoryId) => [
      categoryId,
      getDictionaryCategoryLetterCounts(categoryId),
    ]),
  ) as Record<DictionaryCategoryId, Record<string, number>>;

  const rawCategory = firstParam(params.kategori);
  const initialCategory: DictionaryCategoryId | "semua" =
    getDictionaryCategory(rawCategory)?.id ?? "semua";
  const rawLetter = firstParam(params.awalan).trim().toUpperCase().slice(0, 1);
  const activeLetterCounts =
    initialCategory === "semua"
      ? letterCountsAll
      : categoryLetterCounts[initialCategory];
  const initialLetter =
    rawLetter &&
    dictionaryAlphabet.includes(rawLetter) &&
    (activeLetterCounts[rawLetter] ?? 0) > 0
      ? rawLetter
      : "";
  const initialQuery = firstParam(params.q).slice(0, 80);

  const featured = featuredSlugs.flatMap((slug) => {
    const term = summaries.find((item) => item.slug === slug);
    return term ? [term] : [];
  });

  const stats = [
    { icon: BookOpen, value: totals.terms, label: "Istilah" },
    { icon: Layers3, value: totals.categories, label: "Kategori" },
    { icon: Sigma, value: totals.formulas, label: "Rumus ringkas" },
    { icon: Type, value: totals.letters, label: "Huruf awal" },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden pb-12 pt-32 sm:pt-36">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_12%,rgba(34,211,238,0.13),transparent_52%),radial-gradient(ellipse_at_8%_82%,rgba(124,58,237,0.11),transparent_50%)]" />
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
              <span className="text-foreground">Kamus Fisika</span>
            </nav>

            <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-10">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand backdrop-blur">
                  <Sparkles className="size-3.5" />
                  Kamus Fisika
                </span>
                <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[3.5rem]">
                  Setiap istilah fisika,
                  <br />
                  <span className="text-gradient">
                    dijelaskan dengan bahasa yang mudah.
                  </span>
                </h1>
                <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-muted sm:text-[15px]">
                  {totals.terms} istilah fisika tersusun dari A sampai Z dalam{" "}
                  {totals.categories} kategori. Setiap istilah dilengkapi
                  pengertian singkat, penjelasan yang mudah dipahami, contoh
                  dalam kehidupan sehari-hari, dan ilustrasi visual.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {[
                    "Definisi singkat & jelas",
                    "Contoh sehari-hari",
                    "Ilustrasi tiap istilah",
                    `${totals.formulas} rumus ringkas`,
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[11.5px] font-medium text-muted backdrop-blur"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-2.5">
                  <Link
                    href="#daftar"
                    className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-[13px] font-semibold text-background transition-all hover:gap-3"
                  >
                    <Search className="size-4" />
                    Mulai cari istilah
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="#kategori"
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-5 py-3 text-[13px] font-semibold text-foreground backdrop-blur transition-colors hover:border-brand/45"
                  >
                    <Layers3 className="size-4 text-brand" />
                    Lihat {totals.categories} kategori
                  </Link>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-line bg-surface/60 px-4 py-3.5 backdrop-blur"
                    >
                      <stat.icon className="size-4 text-brand" />
                      <p className="mt-2.5 font-display text-xl font-semibold leading-none text-foreground">
                        {stat.value}
                      </p>
                      <p className="mt-1.5 text-[9.5px] uppercase tracking-[0.13em] text-muted">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 -z-10 rounded-[2.6rem] bg-[radial-gradient(circle_at_70%_20%,rgba(34,211,238,0.22),transparent_60%),radial-gradient(circle_at_20%_90%,rgba(167,139,250,0.2),transparent_60%)] blur-2xl"
                />
                <Reveal delay={0.1} y={18}>
                  <DictionarySpotlight terms={featured} />
                </Reveal>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="kategori" className="scroll-mt-28 pb-14 pt-6">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                  Delapan kategori
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-[1.7rem]">
                  Telusuri kamus sesuai topik.
                </h2>
              </div>
              <p className="max-w-md text-[12.5px] leading-relaxed text-muted sm:text-right">
                Pilih kategori untuk langsung menyaring daftar istilah di bawah,
                atau mulai dari pencarian bebas.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {dictionaryCategoryOrder.map((categoryId, index) => {
                const category = dictionaryCategories.find(
                  (item) => item.id === categoryId,
                );
                if (!category) return null;
                const visual = dictionaryCategoryVisuals[categoryId];
                const Icon = visual.icon;
                const count = getDictionaryCategoryCount(categoryId);
                return (
                  <Link
                    key={categoryId}
                    href={`/kamus?kategori=${categoryId}#daftar`}
                    className="card-lift group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-line bg-surface/70 p-5 backdrop-blur sm:p-6"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 top-0 h-[3px] bg-linear-to-r opacity-80",
                        visual.bar,
                      )}
                    />
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={cn(
                          "grid size-11 place-items-center rounded-2xl",
                          visual.tile,
                        )}
                      >
                        <Icon className="size-5" />
                      </span>
                      <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-muted/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[16.5px] font-semibold tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                      {category.tagline}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {category.topics.map((topic) => (
                        <li
                          key={topic}
                          className={cn(
                            "rounded-full border px-2.5 py-1 text-[10px] font-medium",
                            visual.chip,
                          )}
                        >
                          {topic}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-line/80 pt-5">
                      <span className="text-[11.5px] font-medium text-muted">
                        {count} istilah
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-brand">
                        Lihat istilah
                        <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-8">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <DictionaryExplorer
              key={`${initialCategory}-${initialLetter}-${initialQuery}`}
              summaries={summaries}
              categories={dictionaryCategories}
              alphabet={dictionaryAlphabet}
              letterCountsAll={letterCountsAll}
              categoryLetterCounts={categoryLetterCounts}
              initialQuery={initialQuery}
              initialCategory={initialCategory}
              initialLetter={initialLetter}
            />
          </Reveal>
        </div>
      </section>

      <section className="pb-20 pt-14">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                  Cara memakai kamus
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-[1.7rem]">
                  Empat langkah memahami istilah baru.
                </h2>
              </div>
              <p className="max-w-md text-[12.5px] leading-relaxed text-muted sm:text-right">
                Tanpa login dan tanpa instalasi. Semua fitur berjalan di
                peramban, nyaman dipakai di laptop maupun ponsel.
              </p>
            </div>

            <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {howItWorks.map((step, index) => (
                <li
                  key={step.title}
                  className="relative flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-5 backdrop-blur"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
                      <step.icon className="size-5" />
                    </span>
                    <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-muted/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[15px] font-semibold tracking-[-0.01em] text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>

            <div className="relative mt-6 overflow-hidden rounded-[1.8rem] border border-line bg-surface/50 px-6 py-7 sm:px-10 sm:py-8">
              <div className="pointer-events-none absolute -right-10 -top-16 size-52 rounded-full bg-accent/10 blur-3xl" />
              <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4">
                  <span className="hidden size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand sm:grid">
                    <Lightbulb className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                      Sudah menemukan istilahnya? Uji pemahamanmu.
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-[12.5px] leading-relaxed text-muted">
                      Baca konsep lengkap di katalog materi, praktikkan lewat
                      eksperimen fisika, lalu ukur pemahamanmu dengan kuis
                      interaktif. Semua saling melengkapi.
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <Link
                    href="/kuis"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-[12.5px] font-semibold text-background transition-all hover:gap-3"
                  >
                    <Lightbulb className="size-4" />
                    Coba kuis fisika
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link
                    href="/eksperimen"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-[12.5px] font-semibold text-foreground transition-colors hover:border-brand/45"
                  >
                    <FlaskConical className="size-4" />
                    Lihat eksperimen
                  </Link>
                  <Link
                    href="/materi"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-[12.5px] font-semibold text-foreground transition-colors hover:border-brand/45"
                  >
                    <BookOpen className="size-4" />
                    Jelajahi materi
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="size-3.5 text-brand" />
                {totals.terms} istilah lengkap
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sigma className="size-3.5 text-brand" />
                {totals.formulas} rumus ringkas
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Type className="size-3.5 text-brand" />
                {totals.letters} huruf awal digunakan
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers3 className="size-3.5 text-brand" />
                {totals.categories} kategori fisika
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
