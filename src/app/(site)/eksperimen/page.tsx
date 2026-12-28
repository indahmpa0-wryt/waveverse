import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock3,
  FlaskConical,
  Layers3,
  Lightbulb,
  ListChecks,
  Microscope,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import {
  experimentCategories,
  experimentDifficulties,
  experimentDifficultyOrder,
  experimentCategoryOrder,
  getCategoryExperimentCount,
  getExperimentCategory,
  getExperimentDifficulty,
  getExperimentSummaries,
  getExperimentTotals,
  type ExperimentCategoryId,
  type ExperimentDifficulty,
} from "@/lib/experiments";
import { ExperimentArt } from "@/components/experiments/experiment-art";
import { ExperimentExplorer } from "@/components/experiments/experiment-explorer";
import { experimentCategoryVisuals } from "@/components/experiments/experiment-theme";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export const instant = false;

export const metadata: Metadata = {
  title: "Eksperimen Fisika Interaktif",
  description:
    "Jelajahi 18 panduan eksperimen fisika yang aman dan mudah dipraktikkan di rumah: getaran, bunyi, Hukum Newton, optika, suhu dan kalor, listrik dan magnet.",
};

function firstParam(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

const heroTiles = [
  {
    slug: "resonansi-bandul",
    title: "Resonansi bandul",
    category: "Getaran & Gelombang",
    className: "col-span-6 row-span-4",
  },
  {
    slug: "spektrum-pelangi",
    title: "Spektrum pelangi",
    category: "Optika & Cahaya",
    className: "col-span-3 row-span-2",
  },
  {
    slug: "elektromagnet-paku",
    title: "Elektromagnet paku",
    category: "Listrik & Magnet",
    className: "col-span-3 row-span-2",
  },
];

const howItWorks = [
  {
    icon: Search,
    title: "Pilih eksperimen",
    text: "Saring berdasarkan kategori, tingkat kesulitan, atau perkiraan waktu pengerjaan.",
  },
  {
    icon: ClipboardList,
    title: "Siapkan alat & bahan",
    text: "Semua percobaan memakai alat sehari-hari yang aman dan mudah ditemukan.",
  },
  {
    icon: ListChecks,
    title: "Ikuti langkah & centang",
    text: "Setiap langkah dilengkapi ilustrasi dan tips. Kemajuanmu tersimpan otomatis.",
  },
  {
    icon: Microscope,
    title: "Analisis & evaluasi",
    text: "Bandingkan hasil pengamatan dengan teori, lalu uji pemahaman lewat soal evaluasi.",
  },
];

export default async function ExperimentsLandingPage({
  searchParams,
}: {
  searchParams: Promise<{
    kategori?: string | string[];
    level?: string | string[];
    q?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const summaries = getExperimentSummaries();
  const totals = getExperimentTotals();
  const rawCategory = firstParam(params.kategori);
  const rawLevel = firstParam(params.level);
  const initialCategory: ExperimentCategoryId | "semua" =
    getExperimentCategory(rawCategory)?.id ?? "semua";
  const initialLevel: ExperimentDifficulty | "semua" =
    getExperimentDifficulty(rawLevel)?.id ?? "semua";
  const initialQuery = firstParam(params.q).slice(0, 80);

  const stats = [
    { icon: Layers3, value: totals.categories, label: "Kategori" },
    { icon: FlaskConical, value: totals.experiments, label: "Eksperimen" },
    { icon: Target, value: totals.levels, label: "Level kesulitan" },
    { icon: ListChecks, value: totals.totalSteps, label: "Langkah terilustrasi" },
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
              <span className="text-foreground">Eksperimen Fisika</span>
            </nav>

            <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-10">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand backdrop-blur">
                  <Sparkles className="size-3.5" />
                  Eksperimen Fisika
                </span>
                <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[3.5rem]">
                  Belajar fisika dengan
                  <br />
                  <span className="text-gradient">mencoba, bukan sekadar membaca.</span>
                </h1>
                <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-muted sm:text-[15px]">
                  {totals.experiments} panduan eksperimen fisika yang bisa kamu
                  praktikkan di rumah atau di kelas. Lengkap dengan ilustrasi
                  tiap langkah, tabel pengamatan, pembahasan, dan soal evaluasi
                  interaktif.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {[
                    "Alat sederhana & aman",
                    "Ilustrasi tiap langkah",
                    "Checklist tersimpan",
                    "Evaluasi interaktif",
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
                    <FlaskConical className="size-4" />
                    Mulai jelajahi eksperimen
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="#kategori"
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-5 py-3 text-[13px] font-semibold text-foreground backdrop-blur transition-colors hover:border-brand/45"
                  >
                    Lihat 6 kategori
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
                <div className="relative rounded-[2rem] border border-white/10 bg-panel p-3 shadow-[0_44px_90px_-46px_rgba(4,14,36,0.9)] sm:p-4">
                  <div className="pointer-events-none absolute inset-0 rounded-[2rem] dot-paper opacity-[0.08]" />
                  <div className="relative grid aspect-[4/3.6] grid-cols-6 grid-rows-6 gap-2.5 sm:gap-3">
                    {heroTiles.map((tile) => (
                      <div
                        key={tile.slug}
                        className={cn(
                          "group relative overflow-hidden rounded-[1.2rem] border border-white/10 bg-[#071120]",
                          tile.className,
                        )}
                      >
                        <ExperimentArt
                          slug={tile.slug}
                          stage="hero"
                          className="absolute inset-0 h-full w-full"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#04111f] via-[#04111f] via-65% to-transparent" />
                        <div className="absolute inset-x-3 bottom-2.5">
                          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-cyan-200/85">
                            {tile.category}
                          </p>
                          <p className="font-display text-[12px] font-semibold leading-tight text-white sm:text-[13.5px]">
                            {tile.title}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -right-2 -top-4 hidden items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-[11px] font-semibold text-foreground shadow-[0_18px_40px_-22px_rgba(6,20,45,0.65)] sm:inline-flex"
                >
                  <span className="grid size-6 place-items-center rounded-full bg-brand-soft text-brand">
                    <FlaskConical className="size-3.5" />
                  </span>
                  {totals.experiments} eksperimen siap dicoba
                </div>
                <div
                  aria-hidden="true"
                  className="absolute -bottom-4 -left-2 hidden items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-[11px] font-semibold text-foreground shadow-[0_18px_40px_-22px_rgba(6,20,45,0.65)] sm:inline-flex"
                >
                  <span className="grid size-6 place-items-center rounded-full bg-accent-soft text-accent">
                    <CheckCircle2 className="size-3.5" />
                  </span>
                  Progres langkah tersimpan otomatis
                </div>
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
                  Enam kategori
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-[1.7rem]">
                  Pilih topik yang ingin kamu selidiki.
                </h2>
              </div>
              <p className="max-w-md text-[12.5px] leading-relaxed text-muted sm:text-right">
                Setiap kategori memiliki tiga eksperimen dengan tingkat
                kesulitan mudah, sedang, dan sulit.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {experimentCategoryOrder.map((categoryId, index) => {
                const category = experimentCategories.find(
                  (item) => item.id === categoryId,
                );
                if (!category) return null;
                const visual = experimentCategoryVisuals[categoryId];
                const Icon = visual.icon;
                const count = getCategoryExperimentCount(categoryId);
                return (
                  <Link
                    key={categoryId}
                    href={`/eksperimen?kategori=${categoryId}#daftar`}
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
                    <h3 className="mt-4 font-display text-[17px] font-semibold tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand">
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
                        {count} eksperimen
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-brand">
                        Lihat eksperimen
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
            <ExperimentExplorer
              key={`${initialCategory}-${initialLevel}-${initialQuery}`}
              summaries={summaries}
              categories={experimentCategories}
              difficulties={experimentDifficulties}
              initialQuery={initialQuery}
              initialCategory={initialCategory}
              initialLevel={initialLevel}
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
                  Cara melakukan
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-[1.7rem]">
                  Empat langkah, seperti peneliti cilik.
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
                    <ShieldCheck className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                      Sudah selesai bereksperimen? Uji pemahamanmu.
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-[12.5px] leading-relaxed text-muted">
                      Baca ulang konsep di katalog materi bila ada yang belum
                      jelas, lalu lanjutkan ke kuis interaktif untuk mengukur
                      pemahamanmu. Utamakan keselamatan: dampingi anak saat
                      memakai air panas, gunting, atau api.
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
                  <Link
                    href="/kuis"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-[12.5px] font-semibold text-background transition-all hover:gap-3"
                  >
                    <Lightbulb className="size-4" />
                    Coba kuis fisika
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
                <Clock3 className="size-3.5 text-brand" />
                Estimasi 25–50 menit per eksperimen
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Target className="size-3.5 text-brand" />
                {experimentDifficultyOrder.length} tingkat kesulitan
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FlaskConical className="size-3.5 text-brand" />
                {summaries.length} panduan lengkap
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
