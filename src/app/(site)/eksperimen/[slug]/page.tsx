import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  ClipboardList,
  FlaskConical,
  Info,
  Lightbulb,
  ListChecks,
  Play,
  ShieldAlert,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react";
import {
  experiments,
  getExperimentBySlug,
  getExperimentCategory,
  getExperimentDifficulty,
  getRelatedExperiments,
} from "@/lib/experiments";
import { ExperimentArt } from "@/components/experiments/experiment-art";
import { ExperimentCard } from "@/components/experiments/experiment-card";
import { ExperimentEvaluation } from "@/components/experiments/experiment-evaluation";
import { ExperimentSteps } from "@/components/experiments/experiment-steps";
import { PrintButton } from "@/components/experiments/print-button";
import {
  experimentCategoryVisuals,
  experimentDifficultyVisuals,
} from "@/components/experiments/experiment-theme";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export const instant = false;

const tocItems = [
  { id: "tujuan", label: "Tujuan" },
  { id: "konsep", label: "Konsep & Teori" },
  { id: "alat", label: "Alat & Bahan" },
  { id: "langkah", label: "Langkah-langkah" },
  { id: "hasil", label: "Hasil Pengamatan" },
  { id: "analisis", label: "Analisis" },
  { id: "kesimpulan", label: "Kesimpulan" },
  { id: "evaluasi", label: "Pertanyaan Evaluasi" },
];

export function generateStaticParams() {
  return experiments.map((experiment) => ({ slug: experiment.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);
  if (!experiment) return { title: "Eksperimen tidak ditemukan" };

  const category = getExperimentCategory(experiment.category);
  const difficulty = getExperimentDifficulty(experiment.difficulty);
  const title = `${experiment.title} — Panduan Eksperimen`;
  const description = `${experiment.summary} Kategori ${category?.name ?? ""}, tingkat ${difficulty?.label ?? ""}, estimasi ${experiment.durationMinutes} menit.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
    },
  };
}

function SectionHeading({
  id,
  step,
  icon: Icon,
  title,
  description,
}: {
  id: string;
  step: string;
  icon: typeof Target;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex items-start gap-3.5">
      <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
        <Icon className="size-[18px]" />
      </span>
      <div className="min-w-0">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
          {step}
        </span>
        <h2
          id={id}
          className="mt-0.5 font-display text-[1.35rem] font-semibold tracking-[-0.03em] text-foreground sm:text-[1.55rem]"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-1.5 max-w-2xl text-[12.5px] leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

export default async function ExperimentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);
  if (!experiment) notFound();

  const category = getExperimentCategory(experiment.category);
  const difficulty = getExperimentDifficulty(experiment.difficulty);
  const categoryVisual = experimentCategoryVisuals[experiment.category];
  const difficultyVisual = experimentDifficultyVisuals[experiment.difficulty];
  const CategoryIcon = categoryVisual.icon;
  const DifficultyIcon = difficultyVisual.icon;
  const related = getRelatedExperiments(experiment.slug, 3);

  return (
    <>
      <section className="relative isolate overflow-hidden pb-10 pt-28 sm:pt-32 print:pb-4 print:pt-0">
        <div className="absolute inset-0 -z-10 print:hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_8%,rgba(34,211,238,0.12),transparent_52%),radial-gradient(ellipse_at_8%_85%,rgba(124,58,237,0.1),transparent_50%)]" />
          <div className="grid-paper absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-background" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-7 flex flex-wrap items-center gap-2 text-[11px] text-muted print:hidden"
            >
              <Link href="/" className="transition-colors hover:text-brand">
                Beranda
              </Link>
              <span className="text-line">/</span>
              <Link
                href="/eksperimen"
                className="transition-colors hover:text-brand"
              >
                Eksperimen Fisika
              </Link>
              <span className="text-line">/</span>
              <span className="line-clamp-1 text-foreground">
                {experiment.title}
              </span>
            </nav>

            <div className="grid gap-9 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-10">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em]",
                      categoryVisual.chip,
                    )}
                  >
                    <CategoryIcon className="size-3.5" />
                    {category?.name ?? categoryVisual.label}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em]",
                      difficultyVisual.chip,
                    )}
                  >
                    <DifficultyIcon className="size-3.5" />
                    Tingkat {difficulty?.label ?? experiment.difficulty}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[10.5px] font-semibold text-muted backdrop-blur">
                    <Clock3 className="size-3.5 text-brand" />
                    ± {experiment.durationMinutes} menit
                  </span>
                </div>

                <h1 className="mt-5 font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-[2.5rem] lg:text-[2.8rem]">
                  {experiment.title}
                </h1>
                <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-muted sm:text-[15px]">
                  {experiment.summary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-2.5 print:hidden">
                  <Link
                    href="#langkah"
                    className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-[13px] font-semibold text-background transition-all hover:gap-3"
                  >
                    <Play className="size-4 fill-current" />
                    Mulai eksperimen
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/eksperimen"
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-3 text-[12.5px] font-semibold text-foreground backdrop-blur transition-colors hover:border-brand/45"
                  >
                    <ArrowLeft className="size-4" />
                    Kembali ke daftar eksperimen
                  </Link>
                  <PrintButton />
                </div>

                <dl className="mt-7 grid max-w-xl grid-cols-3 gap-3">
                  {[
                    {
                      icon: ListChecks,
                      value: experiment.steps.length,
                      label: "Langkah praktikum",
                    },
                    {
                      icon: Wrench,
                      value: experiment.tools.length,
                      label: "Alat & bahan",
                    },
                    {
                      icon: ClipboardList,
                      value: experiment.questions.length,
                      label: "Soal evaluasi",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-line bg-surface/60 px-3.5 py-3 backdrop-blur"
                    >
                      <item.icon className="size-4 text-brand" />
                      <dd className="mt-2 font-display text-xl font-semibold leading-none text-foreground">
                        {item.value}
                      </dd>
                      <dt className="mt-1.5 text-[9.5px] uppercase tracking-[0.11em] text-muted">
                        {item.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none print:hidden">
                <div
                  aria-hidden="true"
                  className="absolute -inset-5 -z-10 rounded-[2.6rem] bg-[radial-gradient(circle_at_72%_18%,rgba(34,211,238,0.2),transparent_60%),radial-gradient(circle_at_18%_88%,rgba(167,139,250,0.18),transparent_60%)] blur-2xl"
                />
                <div className="relative rounded-[2rem] border border-white/10 bg-panel p-3 shadow-[0_44px_90px_-46px_rgba(4,14,36,0.9)] sm:p-4">
                  <div className="pointer-events-none absolute inset-0 rounded-[2rem] dot-paper opacity-[0.08]" />
                  <div className="relative overflow-hidden rounded-[1.4rem] border border-white/10">
                    <ExperimentArt
                      slug={experiment.slug}
                      stage="hero"
                      className="aspect-[16/10] w-full"
                    />
                    <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-[#04111f]/65 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-white/85 backdrop-blur-md">
                      Panduan interaktif
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/70">
                      <FlaskConical className="size-3.5 text-cyan-300" />
                      Ilustrasi percobaan
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/70">
                      <Sparkles className="size-3.5 text-violet-300" />
                      {category?.name ?? categoryVisual.label}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_232px] xl:items-start">
          <article className="min-w-0 space-y-12 sm:space-y-14">
            <section id="tujuan" className="scroll-mt-28">
              <SectionHeading
                id="tujuan-heading"
                step="01 · Pendahuluan"
                icon={Target}
                title="Tujuan Eksperimen"
                description="Setelah menyelesaikan percobaan ini, kamu diharapkan mampu mencapai tujuan berikut."
              />
              <div className="mt-5 rounded-[1.5rem] border border-line bg-surface/70 p-5 backdrop-blur sm:p-6">
                <ul className="grid gap-3.5">
                  {experiment.purpose.map((item, index) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg bg-brand-soft text-[11px] font-bold text-brand">
                        {index + 1}
                      </span>
                      <p className="text-[13.5px] leading-relaxed text-muted">
                        {item}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section id="konsep" className="scroll-mt-28">
              <SectionHeading
                id="konsep-heading"
                step="02 · Landasan teori"
                icon={BookOpen}
                title="Konsep dan Teori"
                description="Pahami konsep dasarnya sebelum memulai percobaan agar hasil pengamatanmu lebih bermakna."
              />
              <div className="mt-5 rounded-[1.5rem] border border-line bg-surface/70 p-5 backdrop-blur sm:p-6">
                <p className="text-[13.5px] leading-relaxed text-muted">
                  {experiment.theory.intro}
                </p>

                <div className="mt-5 grid gap-3.5 md:grid-cols-2">
                  {experiment.theory.points.map((point, index) => (
                    <div
                      key={point.title}
                      className={cn(
                        "rounded-2xl border border-line bg-surface-2/45 p-4",
                        index === 2 && "md:col-span-2",
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-7 place-items-center rounded-lg bg-accent-soft font-display text-[11px] font-bold text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-display text-[14.5px] font-semibold tracking-[-0.01em] text-foreground">
                          {point.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">
                        {point.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                    <Sparkles className="size-3.5" />
                    Rumus kunci
                  </p>
                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    {experiment.theory.formulas.map((formula) => (
                      <div
                        key={formula.expression}
                        className={cn(
                          "relative overflow-hidden rounded-2xl border border-white/10 bg-panel p-4 text-white",
                          experiment.theory.formulas.length === 3 &&
                            "md:last:col-span-2",
                        )}
                      >
                        <div className="pointer-events-none absolute inset-0 dot-paper opacity-[0.08]" />
                        <div className="pointer-events-none absolute -right-10 -top-12 size-32 rounded-full bg-cyan-400/15 blur-2xl" />
                        <p className="relative font-display text-[19px] font-semibold leading-snug tracking-[-0.01em] text-cyan-50 sm:text-[21px]">
                          {formula.expression}
                        </p>
                        <p className="relative mt-1.5 text-[11.5px] leading-relaxed text-white/60">
                          {formula.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section id="alat" className="scroll-mt-28">
              <SectionHeading
                id="alat-heading"
                step="03 · Persiapan"
                icon={Wrench}
                title="Alat dan Bahan"
                description="Siapkan semua alat dan bahan berikut di atas meja yang rata sebelum memulai."
              />
              <div className="mt-5 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-[1.5rem] border border-line bg-surface/70 p-5 backdrop-blur sm:p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Alat &amp; bahan
                  </p>
                  <ul className="mt-4 space-y-3">
                    {experiment.tools.map((tool) => (
                      <li key={tool} className="flex items-start gap-2.5">
                        <span className="mt-[7px] size-1.5 shrink-0 rotate-45 rounded-[2px] bg-brand" />
                        <span className="text-[13px] leading-relaxed text-muted">
                          {tool}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-[1.5rem] border border-amber-500/25 bg-amber-500/[0.06] p-5 sm:p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300">
                      <ShieldAlert className="size-[18px]" />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">
                        Keselamatan
                      </p>
                      <h3 className="font-display text-[15px] font-semibold text-foreground">
                        Baca sebelum mulai
                      </h3>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {experiment.safety.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-300" />
                        <span className="text-[12.5px] leading-relaxed text-amber-900/80 dark:text-amber-100/75">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section id="langkah" className="scroll-mt-28">
              <SectionHeading
                id="langkah-heading"
                step="04 · Praktikum"
                icon={ListChecks}
                title="Langkah-langkah Percobaan"
                description="Ikuti langkah secara berurutan. Centang setiap langkah yang sudah selesai — kemajuanmu tersimpan otomatis di peramban ini."
              />
              <div className="mt-5">
                <ExperimentSteps slug={experiment.slug} steps={experiment.steps} />
              </div>
            </section>

            <section id="hasil" className="scroll-mt-28">
              <SectionHeading
                id="hasil-heading"
                step="05 · Data & pengamatan"
                icon={ClipboardList}
                title="Hasil Pengamatan"
                description={experiment.observation.intro}
              />
              <div className="mt-5 overflow-hidden rounded-[1.5rem] border border-line bg-surface/70 backdrop-blur">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left">
                    <thead className="bg-surface-2/80">
                      <tr>
                        {experiment.observation.columns.map((column) => (
                          <th
                            key={column}
                            scope="col"
                            className="border-b border-line px-4 py-3.5 text-[10px] font-bold uppercase tracking-[0.08em] text-muted"
                          >
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {experiment.observation.rows.map((row, rowIndex) => (
                        <tr
                          key={`${experiment.slug}-row-${rowIndex}`}
                          className="border-b border-line/70 last:border-b-0"
                        >
                          {row.map((cell, cellIndex) => (
                            <td
                              key={`${experiment.slug}-cell-${rowIndex}-${cellIndex}`}
                              className={cn(
                                "px-4 py-3.5 align-top text-[12px] leading-relaxed",
                                cellIndex === 0
                                  ? "font-semibold text-foreground"
                                  : "text-muted",
                              )}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex items-start gap-2.5 border-t border-line bg-surface-2/40 px-4 py-3.5">
                  <Info className="mt-0.5 size-4 shrink-0 text-brand" />
                  <p className="text-[12px] leading-relaxed text-muted">
                    <span className="font-semibold text-foreground">Catatan: </span>
                    {experiment.observation.note}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-[1.5rem] border border-emerald-500/25 bg-emerald-500/[0.055] p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-9 place-items-center rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    <Lightbulb className="size-[18px]" />
                  </span>
                  <h3 className="font-display text-[16px] font-semibold tracking-[-0.01em] text-foreground">
                    Hasil yang diharapkan
                  </h3>
                </div>
                <ul className="mt-4 grid gap-3">
                  {experiment.expectedResults.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                      <span className="text-[12.5px] leading-relaxed text-muted">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section id="analisis" className="scroll-mt-28">
              <SectionHeading
                id="analisis-heading"
                step="06 · Pembahasan"
                icon={Lightbulb}
                title="Analisis Data"
                description="Hubungkan data pengamatanmu dengan konsep fisika yang sudah dipelajari."
              />
              <div className="mt-5 rounded-[1.5rem] border border-line bg-surface/70 p-5 backdrop-blur sm:p-6">
                <div className="space-y-4">
                  {experiment.analysis.map((paragraph, index) => (
                    <div key={paragraph} className="flex items-start gap-3.5">
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-brand-soft font-display text-[11px] font-bold text-brand">
                        {index + 1}
                      </span>
                      <p className="text-[13px] leading-relaxed text-muted">
                        {paragraph}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="kesimpulan" className="scroll-mt-28">
              <SectionHeading
                id="kesimpulan-heading"
                step="07 · Rangkuman"
                icon={Sparkles}
                title="Kesimpulan"
              />
              <div className="relative mt-5 overflow-hidden rounded-[1.5rem] border border-brand/25 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--brand-soft)_72%,transparent),color-mix(in_srgb,var(--accent-soft)_65%,transparent))] p-5 sm:p-6">
                <div className="pointer-events-none absolute -right-10 -top-14 size-48 rounded-full bg-accent/10 blur-3xl" />
                <ul className="relative space-y-3.5">
                  {experiment.conclusion.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-white dark:text-[#04111f]">
                        <CheckCircle2 className="size-3.5" />
                      </span>
                      <p className="text-[13px] font-medium leading-relaxed text-foreground">
                        {item}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section id="evaluasi" className="scroll-mt-28">
              <SectionHeading
                id="evaluasi-heading"
                step="08 · Uji pemahaman"
                icon={ClipboardList}
                title="Pertanyaan Evaluasi"
                description="Jawab pertanyaan berikut setelah melakukan percobaan. Setiap jawaban langsung diberi umpan balik dan pembahasan."
              />
              <div className="mt-5">
                <ExperimentEvaluation questions={experiment.questions} />
              </div>
            </section>

            <section aria-hidden="true" className="hidden print:block">
              <h2 className="font-display text-xl font-semibold text-black">
                Kunci Jawaban dan Pembahasan
              </h2>
              <ol className="mt-3 space-y-3">
                {experiment.questions.map((question, index) => (
                  <li key={`key-${question.id}`} className="text-[11px] leading-relaxed text-black">
                    <p className="font-semibold">
                      {index + 1}. {question.question}
                    </p>
                    <p className="mt-1">
                      <span className="font-semibold">Jawaban: </span>
                      {question.answer}
                    </p>
                    <p className="mt-0.5">
                      <span className="font-semibold">Pembahasan: </span>
                      {question.explanation}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          </article>

          <aside className="hidden xl:block print:hidden">
            <div className="sticky top-28 rounded-2xl border border-line bg-surface/60 p-4 backdrop-blur">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                Daftar isi
              </p>
              <nav aria-label="Daftar isi panduan" className="mt-3">
                <ul className="space-y-1">
                  {tocItems.map((item, index) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] font-medium text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                      >
                        <span className="font-display text-[10px] font-semibold text-muted/55 transition-colors group-hover:text-brand">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-4 border-t border-line pt-4">
                <Link
                  href={`/eksperimen?kategori=${experiment.category}#daftar`}
                  className="flex items-center justify-between gap-2 rounded-xl bg-surface-2/70 px-3 py-2.5 text-[11.5px] font-semibold text-foreground transition-colors hover:text-brand"
                >
                  Eksperimen {categoryVisual.label}
                  <ArrowRight className="size-3.5" />
                </Link>
                <PrintButton label="Cetak panduan" className="mt-2 w-full" />
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16 border-t border-line pt-10 print:hidden">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                  Lanjut bereksperimen
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  Eksperimen terkait
                </h2>
              </div>
              <Link
                href="/eksperimen#daftar"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand transition-colors hover:text-brand-strong"
              >
                Lihat semua eksperimen
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ExperimentCard key={item.id} experiment={item} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 flex flex-col gap-4 rounded-[1.6rem] border border-line bg-surface/60 px-5 py-6 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-7 print:hidden">
          <div className="flex items-start gap-3">
            <span className="hidden size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand sm:grid">
              <FlaskConical className="size-[18px]" />
            </span>
            <div>
              <h2 className="font-display text-[16px] font-semibold tracking-[-0.01em] text-foreground">
                Siap mencoba eksperimen lainnya?
              </h2>
              <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                Kembali ke daftar untuk memilih kategori dan tingkat kesulitan
                berikutnya, atau cetak panduan ini sebagai lembar kerja.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              href="/eksperimen"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-[12px] font-semibold text-background transition-transform hover:-translate-y-0.5"
            >
              <ArrowLeft className="size-3.5" />
              Kembali ke daftar eksperimen
            </Link>
            <PrintButton label="Cetak / Simpan PDF" />
          </div>
        </div>
      </div>
    </>
  );
}
