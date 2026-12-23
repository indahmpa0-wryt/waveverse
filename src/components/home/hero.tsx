import Link from "next/link";
import { ArrowRight, GraduationCap, Sparkles, Waves } from "lucide-react";
import { profile } from "@/lib/profile";
import { HeroWaveCanvas } from "./hero-wave-canvas";
import { HeroWaveDolphin } from "./hero-wave-dolphin";
import { PhysicsMascot } from "./physics-mascot";
import { Reveal } from "@/components/ui/reveal";

function PhysicsOrb() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[434px]">
      <div className="absolute inset-[12%] rounded-full bg-brand/15 blur-[70px]" />
      <div className="absolute inset-[26%] rounded-full bg-accent/15 blur-[54px]" />

      <div className="absolute inset-[4%] rounded-full border border-line/70" />
      <div className="rainbow-ring [--ring-thickness:1.5px] absolute inset-[10%] animate-orbit rounded-full opacity-70" />
      <div className="absolute inset-[17%] rounded-full border border-line/60" />
      <div
        className="rainbow-ring [--ring-thickness:1px] absolute inset-[9%] animate-orbit-reverse rounded-full opacity-50"
        style={{ transform: "rotate(-22deg) scaleY(0.55)" }}
      />

      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full animate-orbit"
        aria-hidden="true"
      >
        <defs>
          <path
            id="hero-orbit-text"
            d="M200,200 m-172,0 a172,172 0 1,1 344,0 a172,172 0 1,1 -344,0"
          />
        </defs>
        <text
          fill="currentColor"
          className="text-muted/70"
          fontSize="9.5"
          letterSpacing="3.4"
          fontFamily="var(--font-display)"
        >
          <textPath href="#hero-orbit-text">
            PENDIDIKAN FISIKA · UNIVERSITAS NURUL HUDA · EKSPLORASI SAINS ·
          </textPath>
        </text>
      </svg>

      <div className="absolute inset-[20%] overflow-hidden rounded-full border border-white/25 bg-mint-soft/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_24px_60px_-24px_rgba(15,138,99,0.5)]">
        <PhysicsMascot className="size-full" />
        <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/20 ring-inset" />
      </div>

      <div className="absolute left-[-2%] top-[13%] animate-float rounded-2xl border border-line bg-surface/85 px-3.5 py-2.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-lg bg-brand/10 text-brand">
            <Waves className="size-3.5" />
          </span>
          <div>
            <p className="font-display text-[10px] uppercase tracking-[0.14em] text-muted">
              Panjang gelombang
            </p>
            <p className="font-display text-sm font-semibold text-foreground">
              λ = 4,0 m
            </p>
          </div>
        </div>
      </div>

      <div className="absolute right-[-3%] top-[34%] animate-float-slow rounded-2xl border border-line bg-surface/85 px-3.5 py-2.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-brand" />
          </span>
          <div>
            <p className="font-display text-[10px] uppercase tracking-[0.14em] text-muted">
              Cepat rambat
            </p>
            <p className="font-display text-sm font-semibold text-foreground">
              v = λ · f
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[11%] left-[5%] animate-float-slow rounded-2xl border border-line bg-surface/85 px-3.5 py-2.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] backdrop-blur-xl">
        <p className="font-display text-[10px] uppercase tracking-[0.14em] text-muted">
          Frekuensi
        </p>
        <p className="font-display text-sm font-semibold text-foreground">f = 4,0 Hz</p>
      </div>

      <div className="absolute bottom-[2%] right-[3%] flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 py-1.5 pl-2 pr-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand backdrop-blur-md">
        <Sparkles className="size-3" />
        Simulasi siap dicoba
      </div>

      <span className="absolute left-[30%] top-[6%] size-1.5 animate-pulse rounded-full bg-brand" />
      <span className="absolute bottom-[28%] right-[8%] size-1 rounded-full bg-accent" />
      <span className="absolute left-[13%] bottom-[34%] size-[3px] rounded-full bg-brand/60" />
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 sm:pt-32">
      <div className="absolute inset-0 -z-20 bg-background" />
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_74%_18%,rgba(34,211,238,0.13),transparent_52%),radial-gradient(ellipse_at_16%_82%,rgba(124,58,237,0.11),transparent_48%)]" />
        <HeroWaveCanvas />
        <div className="grid-paper absolute inset-0 opacity-[0.28] [mask-image:radial-gradient(ellipse_at_center,black_18%,transparent_72%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-background" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div>
          <Reveal>
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-surface/60 py-1.5 pl-1.5 pr-4 backdrop-blur-md">
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-foreground px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-background">
                <GraduationCap className="size-3" />
                Pend. Fisika
              </span>
              <span className="truncate text-[11px] font-medium tracking-wide text-muted sm:text-[11.5px]">
                <span className="sm:hidden">Indah Wuryanti · UNU Nurul Huda</span>
                <span className="hidden sm:inline">
                  Indah Wuryanti · Universitas Nurul Huda
                </span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative">
              <h1 className="mt-7 font-display text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.045em] text-foreground sm:text-[3.55rem] lg:text-[3.75rem]">
                Menjelajah fisika,
                <br />
                <span className="text-gradient">satu gelombang</span>
                <br />
                demi satu gelombang.
              </h1>
              <HeroWaveDolphin
                id="hero-side"
                className="hero-wave-spot pointer-events-none absolute right-0 top-0 w-[140px] select-none min-[800px]:w-[168px] lg:top-[7.5rem] lg:w-[180px]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-[33rem] text-[15px] leading-relaxed text-muted sm:text-base">
              Halo, saya <strong className="font-semibold text-foreground">Indah Wuryanti</strong>{" "}
              — mahasiswa Pendidikan Fisika Universitas Nurul Huda. Website ini hadir sebagai
              ruang belajar interaktif yang berfokus pada materi getaran dan gelombang, serta
              dilengkapi dengan berbagai materi fisika lainnya. Melalui simulasi interaktif dan
              pengalaman belajar yang menarik, mari menjelajahi konsep fisika dengan cara yang
              lebih mudah dan menyenangkan.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/materi"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background shadow-[0_16px_40px_-20px_rgba(0,0,0,0.7)] transition-all hover:gap-3.5"
              >
                Mulai Belajar Fisika
                <span className="grid size-5 place-items-center rounded-full bg-background/15">
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
              <Link
                href="#tentang"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface/40 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors hover:border-brand/40 hover:bg-surface"
              >
                Kenali Saya
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-12 flex items-center gap-4 sm:gap-10">
              {profile.stats.map((stat, index) => (
                <div key={stat.label} className="flex items-center gap-4 sm:gap-10">
                  {index > 0 && <span className="h-9 w-px bg-line" />}
                  <div>
                    <p className="font-display text-2xl font-semibold tracking-tight text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 whitespace-nowrap text-[9px] uppercase tracking-[0.12em] text-muted sm:text-[10.5px] sm:tracking-[0.14em]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.18} className="lg:pl-4">
          <PhysicsOrb />
        </Reveal>
      </div>

      <div className="absolute inset-x-0 bottom-7 hidden justify-center lg:flex">
        <a
          href="#tentang"
          className="group inline-flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-brand"
        >
          Gulir untuk mengenal
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-line py-1.5 transition-colors group-hover:border-brand/40">
            <span className="h-1.5 w-1 animate-bounce rounded-full bg-brand" />
          </span>
        </a>
      </div>
    </section>
  );
}
