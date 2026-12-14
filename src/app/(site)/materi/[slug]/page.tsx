import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  GraduationCap,
  Mail,
  Sparkles,
  Waves,
} from "lucide-react";
import { getMaterialBySlug, materials } from "@/lib/materials";
import { profile } from "@/lib/profile";
import { extractHeadings, formatDate, readingTime } from "@/lib/utils";
import { MaterialCover } from "@/components/materials/material-cover";
import { MarkdownRenderer } from "@/components/physics/markdown-renderer";
import { WaveSimulator } from "@/components/physics/wave-simulator";
import {
  MobileTableOfContents,
  TableOfContents,
} from "@/components/materials/table-of-contents";
import { ReadingProgress } from "@/components/materials/reading-progress";
import { Reveal } from "@/components/ui/reveal";

export const instant = false;

export function generateStaticParams() {
  return materials.map((material) => ({ slug: material.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const material = getMaterialBySlug(slug);
  if (!material) return { title: "Materi tidak ditemukan" };

  return {
    title: material.title,
    description: material.summary,
    openGraph: {
      title: material.title,
      description: material.summary,
      type: "article",
    },
  };
}

const steps = [
  {
    number: "01",
    title: "Geser parameternya",
    text: "Ubah amplitudo, frekuensi, panjang gelombang, atau fase awal.",
  },
  {
    number: "02",
    title: "Bandingkan mode",
    text: "Lihat perbedaan getaran transversal dan longitudinal.",
  },
  {
    number: "03",
    title: "Baca hasilnya",
    text: "Perhatikan periode, cepat rambat, dan persamaan yang terbentuk.",
  },
];

export default async function MaterialDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const material = getMaterialBySlug(slug);
  if (!material) notFound();

  const headings = extractHeadings(material.content);
  if (material.hasSimulation) {
    headings.push({ id: "simulasi", text: "Simulasi Interaktif", depth: 2 });
  }

  const currentIndex = materials.findIndex((item) => item.slug === material.slug);
  const nextMaterial = materials[(currentIndex + 1) % materials.length];
  const related = materials
    .filter((item) => item.slug !== material.slug)
    .slice(0, 2);

  return (
    <>
      <ReadingProgress />

      <article>
        <header className="relative isolate overflow-hidden pb-10 pt-28 sm:pt-32">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_8%,rgba(34,211,238,0.1),transparent_48%),radial-gradient(ellipse_at_12%_60%,rgba(124,58,237,0.08),transparent_46%)]" />
            <div className="grid-paper absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_8%,transparent_66%)]" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-background" />
          </div>

          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <Reveal>
              <nav
                aria-label="Breadcrumb"
                className="mb-7 flex flex-wrap items-center gap-2 text-[11px] text-muted"
              >
                <Link href="/" className="transition-colors hover:text-brand">
                  Beranda
                </Link>
                <span className="text-line">/</span>
                <Link href="/materi" className="transition-colors hover:text-brand">
                  Materi
                </Link>
                <span className="text-line">/</span>
                <span className="line-clamp-1 text-foreground">{material.title}</span>
              </nav>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/materi?kategori=${encodeURIComponent(material.category)}`}
                  className="rounded-full border border-brand/25 bg-brand-soft/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand transition-colors hover:border-brand/50"
                >
                  {material.category}
                </Link>
                <span className="rounded-full border border-line bg-surface/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  {material.level}
                </span>
                {material.hasSimulation && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cyan-500 dark:text-cyan-300">
                    <Waves className="size-3" />
                    Dilengkapi simulasi
                  </span>
                )}
              </div>

              <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-foreground sm:text-5xl">
                {material.title}
              </h1>
              <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-muted sm:text-[15px]">
                {material.summary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-[11.5px] text-muted">
                <span className="flex items-center gap-2">
                  <span className="grid size-7 place-items-center rounded-full bg-[linear-gradient(135deg,#0e7490,#7c3aed)] font-display text-[10px] font-semibold text-white dark:bg-[linear-gradient(135deg,#22d3ee,#8b5cf6)] dark:text-[#04111f]">
                    IW
                  </span>
                  <span className="font-medium text-foreground">{profile.name}</span>
                </span>
                <span className="hidden h-3.5 w-px bg-line sm:block" />
                <span className="flex items-center gap-1.5">
                  <Clock3 className="size-3.5" />
                  {readingTime(material.content)} menit baca
                </span>
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" />
                  Diperbarui {formatDate(material.updatedAt)}
                </span>
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="size-3.5" />
                  {profile.university}
                </span>
              </div>
            </Reveal>
          </div>
        </header>

        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="relative h-[220px] overflow-hidden rounded-[1.6rem] border border-line sm:h-[300px] lg:h-[340px]">
              <MaterialCover variant={material.coverVariant} />
              <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-3 sm:inset-x-7 sm:bottom-7">
                <div className="max-w-md">
                  <p className="font-display text-[9px] font-semibold uppercase tracking-[0.22em] text-white/50">
                    Catatan belajar · {material.category}
                  </p>
                  <p className="mt-1.5 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                    {material.title}
                  </p>
                </div>
                {material.hasSimulation && (
                  <Link
                    href="#simulasi"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-3.5 py-2 text-[11px] font-semibold text-white/85 backdrop-blur-md transition-colors hover:bg-black/50"
                  >
                    <Sparkles className="size-3.5 text-cyan-300" />
                    Buka simulasi
                  </Link>
                )}
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_272px] lg:gap-14">
            <div className="min-w-0 max-w-[46rem]">
              <MobileTableOfContents items={headings} />

              <div className="mt-8 lg:mt-0">
                <MarkdownRenderer content={material.content} />
              </div>

              {material.hasSimulation && (
                <section id="simulasi" className="scroll-mt-24 pt-14">
                  <div className="mb-6">
                    <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-300">
                      <Waves className="size-3.5" />
                      Laboratorium Virtual
                    </span>
                    <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
                      Simulasi Interaktif
                    </h2>
                    <p className="mt-2.5 max-w-xl text-[13.5px] leading-relaxed text-muted">
                      Sekarang giliranmu mengendalikan gelombang. Ubah setiap
                      parameter dan perhatikan bagaimana bentuk serta hasil
                      perhitungannya berubah.
                    </p>
                  </div>

                  <WaveSimulator />

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {steps.map((step) => (
                      <div
                        key={step.number}
                        className="rounded-2xl border border-line bg-surface/50 p-4"
                      >
                        <span className="font-display text-[10px] font-semibold tracking-[0.16em] text-brand">
                          {step.number}
                        </span>
                        <h3 className="mt-2 font-display text-[12.5px] font-semibold text-foreground">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-[11px] leading-relaxed text-muted">
                          {step.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <div className="mt-14 flex flex-col gap-4 rounded-2xl border border-line bg-surface/50 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-[13px] font-semibold text-foreground">
                    Selesai membaca materi ini?
                  </p>
                  <p className="mt-1 text-[11.5px] text-muted">
                    Lanjutkan ke topik berikutnya atau ulangi simulasi kapan saja.
                  </p>
                </div>
                <Link
                  href={`/materi/${nextMaterial.slug}`}
                  className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-[11.5px] font-semibold text-background"
                >
                  Materi berikutnya
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-4">
                <div className="rounded-2xl border border-line bg-surface/60 p-5">
                  <TableOfContents items={headings} />
                </div>

                {material.hasSimulation ? (
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#060d1d] p-5 text-white">
                    <div className="pointer-events-none absolute -right-6 -top-8 size-28 rounded-full bg-cyan-400/20 blur-2xl" />
                    <Waves className="size-5 text-cyan-300" />
                    <p className="mt-3 font-display text-[13px] font-semibold">
                      Coba simulasi gelombang
                    </p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-white/50">
                      Atur amplitudo, frekuensi, dan panjang gelombang secara
                      langsung.
                    </p>
                    <a
                      href="#simulasi"
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-cyan-300 px-3 py-2 text-[11px] font-semibold text-[#04111f] transition-colors hover:bg-cyan-200"
                    >
                      Buka simulasi
                      <ArrowRight className="size-3.5" />
                    </a>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-line bg-surface/60 p-5">
                    <Mail className="size-5 text-brand" />
                    <p className="mt-3 font-display text-[13px] font-semibold text-foreground">
                      Ada yang ingin ditanyakan?
                    </p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
                      Kirim pertanyaan tentang materi ini lewat email.
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand"
                    >
                      Hubungi Indah
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                )}

                <div className="rounded-2xl border border-line bg-surface/60 p-5">
                  <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Materi lainnya
                  </p>
                  <div className="mt-3 space-y-3">
                    {related.map((item) => (
                      <Link
                        key={item.id}
                        href={`/materi/${item.slug}`}
                        className="group block"
                      >
                        <span className="text-[9.5px] uppercase tracking-[0.12em] text-brand/80">
                          {item.category}
                        </span>
                        <span className="mt-1 block text-[12px] font-medium leading-snug text-foreground transition-colors group-hover:text-brand">
                          {item.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/materi"
                    className="mt-4 inline-flex items-center gap-1.5 border-t border-line pt-3 text-[10.5px] font-semibold text-muted transition-colors hover:text-brand"
                  >
                    Lihat katalog
                    <ArrowRight className="size-3" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-14 border-t border-line pt-8">
            <Link
              href="/materi"
              className="group inline-flex items-center gap-2 text-[12px] font-semibold text-muted transition-colors hover:text-brand"
            >
              <span className="grid size-7 place-items-center rounded-full border border-line transition-colors group-hover:border-brand/40">
                <ArrowLeft className="size-3.5" />
              </span>
              Kembali ke katalog materi
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
