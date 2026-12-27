import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Clock3,
  Layers3,
  Lightbulb,
  ListChecks,
  MousePointerClick,
  RotateCcw,
  Shuffle,
  Sparkles,
  Target,
  Trophy,
  Waves,
} from "lucide-react";
import {
  getQuizCategorySummaries,
  getQuizDifficulty,
  getQuizTotals,
} from "@/lib/quiz";
import { QuizHub } from "@/components/quiz/quiz-hub";
import { Reveal } from "@/components/ui/reveal";

export const instant = false;

export const metadata: Metadata = {
  title: "Kuis Fisika Interaktif",
  description:
    "Uji pemahaman fisika lewat kuis interaktif: 8 kategori, 3 tingkat kesulitan, soal pilihan ganda dan benar/salah, dengan pembahasan langsung dan hasil otomatis.",
};

const previewOptions = [
  { label: "A", text: "2 m/s" },
  { label: "B", text: "4 m/s" },
  { label: "C", text: "8 m/s", correct: true },
  { label: "D", text: "16 m/s" },
];

const steps = [
  {
    icon: MousePointerClick,
    title: "Pilih kategori & level",
    text: "Tentukan topik fisika dan tingkat kesulitan yang ingin diuji.",
  },
  {
    icon: ListChecks,
    title: "Jawab 10 soal acak",
    text: "7 pilihan ganda dengan 5 opsi dan 3 pernyataan benar atau salah.",
  },
  {
    icon: Lightbulb,
    title: "Pelajari pembahasan",
    text: "Setiap jawaban langsung dinilai dan dijelaskan, tanpa menunggu selesai.",
  },
  {
    icon: RotateCcw,
    title: "Ulangi dengan soal baru",
    text: "Ulangi sesi untuk mendapatkan kombinasi soal dan urutan pilihan yang baru.",
  },
];

export default async function QuizLandingPage({
  searchParams,
}: {
  searchParams: Promise<{ level?: string | string[] }>;
}) {
  const params = await searchParams;
  const levelParam = typeof params.level === "string" ? params.level : "";
  const initialLevel = getQuizDifficulty(levelParam)?.id ?? "mudah";
  const categories = getQuizCategorySummaries();
  const totals = getQuizTotals();

  const stats = [
    { icon: Layers3, value: totals.categories, label: "Kategori" },
    { icon: ListChecks, value: totals.questions, label: "Bank soal" },
    { icon: Target, value: totals.levels, label: "Level" },
    { icon: Shuffle, value: totals.sessionLength, label: "Soal / sesi" },
  ];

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
              <span className="text-foreground">Kuis Fisika</span>
            </nav>

            <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand backdrop-blur">
                  <Sparkles className="size-3.5" />
                  Kuis Interaktif
                </span>
                <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[3.6rem]">
                  Uji pemahaman fisika,
                  <br />
                  <span className="text-gradient">
                    satu soal demi satu soal.
                  </span>
                </h1>
                <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-muted sm:text-[15px]">
                  Pilih kategori dan tingkat kesulitan, lalu kerjakan{" "}
                  {totals.sessionLength} soal acak yang menggabungkan pilihan
                  ganda dan benar/salah. Nilai keluar otomatis, lengkap dengan
                  pembahasan di setiap soal.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {[
                    "5 opsi jawaban",
                    "Benar / Salah",
                    "Pembahasan instan",
                    "Soal diacak ulang",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[11.5px] font-medium text-muted backdrop-blur"
                    >
                      {item}
                    </span>
                  ))}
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
                      <p className="mt-1.5 text-[9.5px] uppercase tracking-[0.14em] text-muted">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 -z-10 rounded-[2.6rem] bg-[radial-gradient(circle_at_70%_20%,rgba(34,211,238,0.22),transparent_60%),radial-gradient(circle_at_20%_90%,rgba(167,139,250,0.2),transparent_60%)] blur-2xl"
                />
                <div className="relative">
                  <div className="relative overflow-hidden rounded-[1.9rem] border border-white/10 bg-panel p-5 text-white shadow-[0_44px_90px_-46px_rgba(4,14,36,0.9)] sm:p-6">
                    <div className="pointer-events-none absolute inset-0 dot-paper opacity-[0.09]" />
                    <div className="pointer-events-none absolute -right-20 -top-24 size-56 rounded-full bg-cyan-400/20 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 -left-16 size-52 rounded-full bg-violet-500/20 blur-3xl" />

                    <div className="relative" aria-hidden="true">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/25 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cyan-200">
                          <Waves className="size-3" />
                          Getaran dan Gelombang
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[10px] font-medium text-white/60">
                          Soal 6 dari 10
                        </span>
                      </div>

                      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-[60%] rounded-full bg-linear-to-r from-cyan-400 to-violet-400" />
                      </div>

                      <p className="mt-5 font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.01em] text-white sm:text-[1.15rem]">
                        Sebuah gelombang memiliki panjang gelombang 2 m dan
                        frekuensi 4 Hz. Cepat rambat gelombang tersebut adalah
                        …
                      </p>

                      <div className="mt-4 space-y-2">
                        {previewOptions.map((option) => (
                          <div
                            key={option.label}
                            className={
                              option.correct
                                ? "flex items-center gap-3 rounded-xl border border-emerald-300/40 bg-emerald-400/10 px-3.5 py-2.5"
                                : "flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
                            }
                          >
                            <span
                              className={
                                option.correct
                                  ? "grid size-6 place-items-center rounded-lg bg-emerald-400 text-[10px] font-bold text-[#04130d]"
                                  : "grid size-6 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-[10px] font-semibold text-white/60"
                              }
                            >
                              {option.label}
                            </span>
                            <span
                              className={
                                option.correct
                                  ? "text-[12.5px] font-semibold text-emerald-100"
                                  : "text-[12.5px] text-white/65"
                              }
                            >
                              {option.text}
                            </span>
                            {option.correct && (
                              <span className="ml-auto text-[10px] font-semibold uppercase tracking-[0.1em] text-emerald-300">
                                Benar
                              </span>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 rounded-2xl border border-emerald-300/20 bg-emerald-400/[0.08] p-3.5">
                        <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-200">
                          <Lightbulb className="size-3.5" />
                          Pembahasan
                        </p>
                        <p className="mt-1.5 text-[11.5px] leading-relaxed text-white/65">
                          v = λ × f = 2 m × 4 Hz = 8 m/s.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    aria-hidden="true"
                    className="absolute -right-2 -top-4 hidden items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-[11px] font-semibold text-foreground shadow-[0_18px_40px_-22px_rgba(6,20,45,0.65)] sm:inline-flex"
                  >
                    <span className="grid size-6 place-items-center rounded-full bg-brand-soft text-brand">
                      <Shuffle className="size-3.5" />
                    </span>
                    10 soal acak
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-4 -left-2 hidden items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-[11px] font-semibold text-foreground shadow-[0_18px_40px_-22px_rgba(6,20,45,0.65)] sm:inline-flex"
                  >
                    <span className="grid size-6 place-items-center rounded-full bg-accent-soft text-accent">
                      <Trophy className="size-3.5" />
                    </span>
                    Nilai &amp; pembahasan otomatis
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-6">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <QuizHub categories={categories} initialLevel={initialLevel} />
        </div>
      </section>

      <section className="pb-20 pt-14">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                  Cara main
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-[1.7rem]">
                  Empat langkah, langsung bisa.
                </h2>
              </div>
              <p className="max-w-md text-[12.5px] leading-relaxed text-muted sm:text-right">
                Tanpa login dan tanpa instalasi. Semua berjalan di peramban,
                nyaman dipakai di laptop maupun ponsel.
              </p>
            </div>

            <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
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
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="hidden size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand sm:grid">
                    <BookOpen className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                      Masih ada konsep yang terasa kabur?
                    </h3>
                    <p className="mt-1.5 max-w-xl text-[12.5px] leading-relaxed text-muted">
                      Buka katalog materi untuk membaca ulang rumus, contoh
                      soal, dan simulasi interaktif sebelum mencoba kuis lagi.
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                  <Link
                    href="/materi"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-[12.5px] font-semibold text-background transition-all hover:gap-3"
                  >
                    <BookOpen className="size-4" />
                    Jelajahi materi
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <span className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2.5 text-[11.5px] font-medium text-muted">
                    <Clock3 className="size-3.5 text-brand" />
                    ± 5 menit per sesi
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
