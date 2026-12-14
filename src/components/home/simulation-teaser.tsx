import Link from "next/link";
import {
  ArrowRight,
  Gauge,
  MousePointer2,
  Pause,
  Play,
  SlidersHorizontal,
  Waves,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

function SimulatorPreview() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-[2rem] bg-cyan-400/10 blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#040b18]/90 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]">
        <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-rose-400/80" />
            <span className="size-2 rounded-full bg-amber-300/80" />
            <span className="size-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-display text-[10px] tracking-[0.14em] text-white/35">
            wave_simulator.tsx
          </span>
          <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-cyan-300">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-cyan-300" />
            </span>
            Live
          </span>
        </div>

        <div className="relative h-52 overflow-hidden border-b border-white/8 bg-[#030814]">
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(rgba(148,184,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(148,184,255,0.07) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-white/10" />

          <svg
            viewBox="0 0 480 208"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g className="animate-wave-slide">
              <path
                d="M-240 104 C -210 44, -180 44, -150 104 S -90 164 -60 104 S 0 44 30 104 S 90 164 120 104 S 180 44 210 104 S 270 164 300 104 S 360 44 390 104 S 450 164 480 104 S 540 44 570 104 S 630 164 660 104 S 720 44 750 104"
                fill="none"
                stroke="#22d3ee"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
            <g className="animate-wave-slide-slow">
              <path
                d="M-240 116 C -210 56, -180 56, -150 116 S -90 176 -60 116 S 0 56 30 116 S 90 176 120 116 S 180 56 210 116 S 270 176 300 116 S 360 56 390 116 S 450 176 480 116 S 540 56 570 116 S 630 176 660 116 S 720 56 750 116"
                fill="none"
                stroke="#a78bfa"
                strokeWidth="1.2"
                opacity="0.45"
              />
            </g>
          </svg>

          <div className="absolute left-[16%] top-[18%] flex items-center gap-1.5 text-[9px] font-medium tracking-[0.1em] text-cyan-200/70">
            <span className="h-px w-5 bg-cyan-300/40" />
            A
          </div>
          <div className="absolute bottom-[18%] left-[42%] flex items-center gap-1.5 text-[9px] font-medium tracking-[0.1em] text-violet-200/70">
            <span className="h-px w-7 bg-violet-300/40" />λ
          </div>

          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-1.5">
            {[
              ["T", "0,50 s"],
              ["v", "8,0 m/s"],
              ["f", "2,0 Hz"],
            ].map(([symbol, value]) => (
              <span
                key={symbol}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-black/30 px-2 py-1 font-display text-[9.5px] text-white/70 backdrop-blur"
              >
                <span className="text-cyan-300">{symbol}</span>
                {value}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 px-4 py-3.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cyan-300 text-[#04111f]">
            <Pause className="size-3.5 fill-current" />
          </span>
          <div className="flex flex-1 items-center gap-2">
            <span className="text-[9px] text-white/40">A</span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[62%] rounded-full bg-linear-to-r from-cyan-400 to-violet-400" />
            </div>
            <span className="text-[9px] text-white/40">f</span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[38%] rounded-full bg-linear-to-r from-cyan-400 to-violet-400" />
            </div>
          </div>
          <span className="rounded-md border border-white/10 px-2 py-1 text-[9px] uppercase tracking-[0.1em] text-white/50">
            Transversal
          </span>
        </div>
      </div>
    </div>
  );
}

export function SimulationTeaser() {
  return (
    <section className="relative py-14 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#060d1d] text-white shadow-[0_50px_120px_-60px_rgba(2,8,23,0.9)]">
            <div className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-cyan-500/20 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-32 right-0 size-96 rounded-full bg-violet-600/20 blur-[100px]" />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(148,184,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,184,255,0.06) 1px, transparent 1px)",
                backgroundSize: "54px 54px",
                maskImage: "radial-gradient(ellipse at 70% 40%, black, transparent 72%)",
              }}
            />

            <div className="relative grid items-center gap-12 p-7 sm:p-10 lg:grid-cols-[1fr_1.02fr] lg:p-14">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-300">
                  <Waves className="size-3.5" />
                  Laboratorium Virtual
                </span>
                <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.6rem]">
                  Putar, geser, dan lihat
                  <br className="hidden sm:block" />{" "}
                  <span className="text-gradient-light">gelombang berubah.</span>
                </h2>
                <p className="mt-4 max-w-md text-[14px] leading-relaxed text-white/55">
                  Ubah amplitudo, frekuensi, dan panjang gelombang. Bandingkan
                  gelombang transversal dengan longitudinal, lalu baca hasil
                  perhitungannya secara langsung.
                </p>

                <ul className="mt-7 grid gap-3 text-[12.5px] sm:grid-cols-2">
                  {[
                    { icon: SlidersHorizontal, label: "4 parameter real-time" },
                    { icon: Waves, label: "2 mode gelombang" },
                    { icon: Gauge, label: "Kalkulasi otomatis" },
                    { icon: MousePointer2, label: "Interaksi di kanvas" },
                  ].map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center gap-2.5 text-white/65"
                    >
                      <span className="grid size-7 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-cyan-300">
                        <item.icon className="size-3.5" />
                      </span>
                      {item.label}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/materi/getaran-dan-gelombang#simulasi"
                  className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-3 text-[13px] font-semibold text-[#06101f] transition-all hover:gap-3.5"
                >
                  <span className="grid size-5 place-items-center rounded-full bg-[#06101f] text-white">
                    <Play className="size-2.5 fill-current" />
                  </span>
                  Buka simulasi gelombang
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>

              <SimulatorPreview />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
