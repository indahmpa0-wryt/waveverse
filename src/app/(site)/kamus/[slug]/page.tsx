import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Sigma,
  Sparkles,
  Tag,
  type LucideIcon,
} from "lucide-react";
import {
  dictionaryTerms,
  getAdjacentDictionaryTerms,
  getDictionaryCategory,
  getDictionaryTermBySlug,
  getRelatedDictionaryTerms,
} from "@/lib/dictionary";
import { TermArt } from "@/components/dictionary/term-art";
import { TermCard } from "@/components/dictionary/term-card";
import { dictionaryCategoryVisuals } from "@/components/dictionary/dictionary-theme";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export const instant = false;

export function generateStaticParams() {
  return dictionaryTerms.map((term) => ({ slug: term.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const term = getDictionaryTermBySlug(slug);
  if (!term) return { title: "Istilah tidak ditemukan" };

  const category = getDictionaryCategory(term.category);
  const title = `${term.term} — Kamus Fisika`;
  const description = `${term.definition} Contoh sehari-hari: ${term.examples[0] ?? ""} Kategori: ${category?.name ?? ""}.`;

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
  icon: LucideIcon;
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

export default async function DictionaryTermPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const term = getDictionaryTermBySlug(slug);
  if (!term) notFound();

  const category = getDictionaryCategory(term.category);
  const visual = dictionaryCategoryVisuals[term.category];
  const CategoryIcon = visual.icon;
  const { previous, next } = getAdjacentDictionaryTerms(term.slug);
  const related = getRelatedDictionaryTerms(term.slug, 4);

  const tocItems = [
    { id: "pengertian", label: "Pengertian" },
    { id: "contoh", label: "Contoh sehari-hari" },
    ...(term.formula ? [{ id: "rumus", label: "Rumus ringkas" }] : []),
    { id: "terkait", label: "Istilah terkait" },
  ];
  const hasMultipleExamples = term.examples.length > 1;

  return (
    <>
      <section className="relative isolate overflow-hidden pb-10 pt-28 sm:pt-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_8%,rgba(34,211,238,0.12),transparent_52%),radial-gradient(ellipse_at_8%_85%,rgba(124,58,237,0.1),transparent_50%)]" />
          <div className="grid-paper absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-background" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-7 flex flex-wrap items-center gap-2 text-[11px] text-muted"
            >
              <Link href="/" className="transition-colors hover:text-brand">
                Beranda
              </Link>
              <span className="text-line">/</span>
              <Link href="/kamus" className="transition-colors hover:text-brand">
                Kamus Fisika
              </Link>
              <span className="text-line">/</span>
              <span className="line-clamp-1 text-foreground">{term.term}</span>
            </nav>

            <div className="grid gap-9 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-10">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em]",
                      visual.chip,
                    )}
                  >
                    <CategoryIcon className="size-3.5" />
                    {category?.name ?? visual.label}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted backdrop-blur">
                    <span
                      aria-hidden="true"
                      className="grid size-4 place-items-center rounded-full bg-brand-soft font-display text-[9px] font-bold text-brand"
                    >
                      {term.letter}
                    </span>
                    Huruf awal {term.letter}
                  </span>
                  {term.formula && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted backdrop-blur">
                      <Sigma className="size-3.5 text-brand" />
                      Memiliki rumus
                    </span>
                  )}
                </div>

                <h1 className="mt-5 font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-[2.5rem] lg:text-[2.8rem]">
                  {term.term}
                </h1>
                <p className="mt-4 max-w-xl text-[15px] font-medium leading-relaxed text-foreground/85 sm:text-[16px]">
                  {term.definition}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    <Tag className="size-3" />
                    Kata kunci
                  </span>
                  {term.keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="rounded-full border border-line bg-surface/60 px-2.5 py-1 text-[11px] font-medium text-muted backdrop-blur"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-2.5">
                  <Link
                    href="#pengertian"
                    className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-[13px] font-semibold text-background transition-all hover:gap-3"
                  >
                    <BookOpen className="size-4" />
                    Baca pengertian
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/kamus#daftar"
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-3 text-[12.5px] font-semibold text-foreground backdrop-blur transition-colors hover:border-brand/45"
                  >
                    <ArrowLeft className="size-4" />
                    Kembali ke kamus
                  </Link>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -inset-5 -z-10 rounded-[2.6rem] bg-[radial-gradient(circle_at_72%_18%,rgba(34,211,238,0.2),transparent_60%),radial-gradient(circle_at_18%_88%,rgba(167,139,250,0.18),transparent_60%)] blur-2xl"
                />
                <div className="relative rounded-[2rem] border border-white/10 bg-panel p-3 shadow-[0_44px_90px_-46px_rgba(4,14,36,0.9)] sm:p-4">
                  <div className="pointer-events-none absolute inset-0 rounded-[2rem] dot-paper opacity-[0.08]" />
                  <div className="relative overflow-hidden rounded-[1.4rem] border border-white/10">
                    <TermArt
                      category={term.category}
                      art={term.art}
                      className="aspect-[16/9] w-full"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3">
                    <span className="inline-flex min-w-0 items-center gap-1.5 text-[11px] font-medium text-white/70">
                      <Sparkles className="size-3.5 shrink-0 text-cyan-300" />
                      <span className="truncate">Ilustrasi {term.term}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium text-white/70">
                      <CategoryIcon className="size-3.5 text-violet-300" />
                      {visual.label}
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
            <section id="pengertian" className="scroll-mt-28">
              <SectionHeading
                id="pengertian-heading"
                step="01 · Definisi"
                icon={BookOpen}
                title={`Pengertian ${term.term}`}
                description="Definisi singkat diikuti penjelasan yang lebih mudah dipahami."
              />
              <div className="mt-5 rounded-[1.5rem] border border-line bg-surface/70 p-5 backdrop-blur sm:p-6">
                <p className="text-[15.5px] font-medium leading-relaxed text-foreground sm:text-[16.5px]">
                  {term.definition}
                </p>
                <div className="mt-5 border-t border-line/80 pt-5">
                  <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                    <Sparkles className="size-3.5" />
                    Penjelasan singkat
                  </p>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">
                    {term.explanation}
                  </p>
                </div>
              </div>
            </section>

            <section id="contoh" className="scroll-mt-28">
              <SectionHeading
                id="contoh-heading"
                step="02 · Penerapan"
                icon={Lightbulb}
                title="Contoh dalam kehidupan sehari-hari"
                description={`Contoh nyata yang berkaitan dengan ${term.term.toLowerCase()} di sekitar kita.`}
              />
              <div
                className={cn(
                  "mt-5 grid gap-4",
                  hasMultipleExamples && "sm:grid-cols-2",
                )}
              >
                {term.examples.map((example, index) => (
                  <div
                    key={example}
                    className="relative flex h-full items-start gap-3.5 overflow-hidden rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.055] p-5"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                      <Lightbulb className="size-[18px]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
                        Contoh {index + 1}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/85">
                        {example}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {term.formula && (
              <section id="rumus" className="scroll-mt-28">
                <SectionHeading
                  id="rumus-heading"
                  step="03 · Rumus"
                  icon={Sigma}
                  title="Rumus ringkas"
                  description="Rumus praktis untuk mengingat hubungan antarbesaran."
                />
                <div className="relative mt-5 overflow-hidden rounded-[1.5rem] border border-white/10 bg-panel p-5 text-white sm:p-6">
                  <div className="pointer-events-none absolute inset-0 dot-paper opacity-[0.08]" />
                  <div className="pointer-events-none absolute -right-12 -top-16 size-44 rounded-full bg-cyan-400/15 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-16 -left-12 size-44 rounded-full bg-violet-500/15 blur-3xl" />
                  <p className="relative flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-200/85">
                    <Sigma className="size-3.5" />
                    Rumus {term.term}
                  </p>
                  <p className="relative mt-3 font-display text-[22px] font-semibold leading-snug tracking-[-0.01em] text-cyan-50 sm:text-[26px]">
                    {term.formula}
                  </p>
                  {term.formulaNote && (
                    <div className="relative mt-4 border-t border-white/10 pt-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
                        Keterangan
                      </p>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/70">
                        {term.formulaNote}
                      </p>
                    </div>
                  )}
                </div>
              </section>
            )}

            {(previous || next) && (
              <nav
                aria-label="Istilah sebelumnya dan berikutnya"
                className="grid gap-4 sm:grid-cols-2"
              >
                {previous ? (
                  <Link
                    href={`/kamus/${previous.slug}`}
                    className="card-lift group flex h-full flex-col rounded-2xl border border-line bg-surface/70 p-4 backdrop-blur"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      <ChevronLeft className="size-3.5 text-brand transition-transform group-hover:-translate-x-0.5" />
                      Istilah sebelumnya
                    </span>
                    <span className="mt-2 font-display text-[16px] font-semibold tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand">
                      {previous.term}
                    </span>
                    <span className="mt-1 text-[11px] text-muted">
                      {dictionaryCategoryVisuals[previous.category].label}
                    </span>
                  </Link>
                ) : (
                  <span aria-hidden="true" className="hidden sm:block" />
                )}
                {next ? (
                  <Link
                    href={`/kamus/${next.slug}`}
                    className="card-lift group flex h-full flex-col rounded-2xl border border-line bg-surface/70 p-4 text-left backdrop-blur sm:text-right"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted sm:justify-end">
                      Istilah berikutnya
                      <ChevronRight className="size-3.5 text-brand transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="mt-2 font-display text-[16px] font-semibold tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand">
                      {next.term}
                    </span>
                    <span className="mt-1 text-[11px] text-muted">
                      {dictionaryCategoryVisuals[next.category].label}
                    </span>
                  </Link>
                ) : (
                  <span aria-hidden="true" className="hidden sm:block" />
                )}
              </nav>
            )}
          </article>

          <aside className="hidden xl:block">
            <div className="sticky top-28 rounded-2xl border border-line bg-surface/60 p-4 backdrop-blur">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                Isi halaman
              </p>
              <nav aria-label="Daftar isi istilah" className="mt-3">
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
                  href={`/kamus?kategori=${term.category}#daftar`}
                  className="flex items-center justify-between gap-2 rounded-xl bg-surface-2/70 px-3 py-2.5 text-[11.5px] font-semibold text-foreground transition-colors hover:text-brand"
                >
                  Kategori {visual.label}
                  <ArrowRight className="size-3.5 shrink-0" />
                </Link>
                <p className="mt-3 px-1 text-[11px] leading-relaxed text-muted">
                  Istilah terkait di bawah dipilih dari kategori yang sama agar
                  konsepmu makin runtut.
                </p>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section
            id="terkait"
            className="mt-16 scroll-mt-28 border-t border-line pt-10"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                  Perdalam konsep
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  Istilah terkait
                </h2>
              </div>
              <Link
                href="/kamus#daftar"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand transition-colors hover:text-brand-strong"
              >
                Lihat semua istilah
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {related.map((item) => (
                <TermCard key={item.slug} term={item} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 flex flex-col gap-4 rounded-[1.6rem] border border-line bg-surface/60 px-5 py-6 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-start gap-3">
            <span className="hidden size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand sm:grid">
              <Lightbulb className="size-[18px]" />
            </span>
            <div>
              <h2 className="font-display text-[16px] font-semibold tracking-[-0.01em] text-foreground">
                Siap menguji pemahamanmu?
              </h2>
              <p className="mt-1 max-w-2xl text-[12.5px] leading-relaxed text-muted">
                Jelajahi istilah lain di kamus, atau lanjutkan ke kuis
                interaktif untuk mengukur pemahamanmu tentang {term.term}.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              href="/kuis"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-[12px] font-semibold text-background transition-transform hover:-translate-y-0.5"
            >
              <Lightbulb className="size-3.5" />
              Coba kuis fisika
            </Link>
            <Link
              href="/kamus#daftar"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-[12px] font-semibold text-foreground transition-colors hover:border-brand/45"
            >
              <ArrowLeft className="size-3.5" />
              Kamus fisika
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
