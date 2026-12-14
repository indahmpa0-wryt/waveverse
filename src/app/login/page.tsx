import type { Metadata } from "next";
import Link from "next/link";
import { Atom, GraduationCap, Sparkles, Waves } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { BrandMark } from "@/components/layout/brand-mark";
import { CurrentYear } from "@/components/ui/current-year";

export const metadata: Metadata = {
  title: "Masuk Admin",
  description: "Masuk ke area admin ruang belajar fisika Indah Wuryanti.",
};

export default function LoginPage() {
  return (
    <main className="relative grid min-h-screen lg:grid-cols-[1.02fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-[#050b18] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,184,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(148,184,255,0.055) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "radial-gradient(ellipse at 55% 40%, black, transparent 75%)",
          }}
        />
        <div className="pointer-events-none absolute -left-20 top-1/4 size-80 rounded-full bg-cyan-500/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 size-96 rounded-full bg-violet-600/20 blur-[110px]" />

        <div className="relative">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-[linear-gradient(135deg,#22d3ee,#8b5cf6)] text-[#04111f]">
              <Atom className="size-[18px]" strokeWidth={2.2} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[17px] font-semibold tracking-tight text-white">
                fisika<span className="text-cyan-300">.</span>indah
              </span>
              <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.22em] text-white/35">
                ruang belajar
              </span>
            </span>
          </Link>
        </div>

        <div className="relative my-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
            <Sparkles className="size-3" />
            Portal pengelolaan
          </span>
          <h1 className="mt-5 max-w-md font-display text-[2.7rem] font-semibold leading-[1.04] tracking-[-0.04em] xl:text-[3.1rem]">
            Materi rapi,
            <br />
            pembelajaran{" "}
            <span className="text-gradient-light">bertumbuh.</span>
          </h1>
          <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-white/50">
            Satu tempat untuk menulis materi, mengunggah ilustrasi, dan mengatur
            simulasi — tanpa perlu menyentuh kode.
          </p>

          <div className="relative mt-9 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-cyan-200/70">
                <Waves className="size-3.5" />
                Pratinjau gelombang
              </span>
              <span className="inline-flex items-center gap-1.5 text-[9px] text-white/35">
                <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
                live
              </span>
            </div>
            <svg
              viewBox="0 0 420 110"
              className="mt-3 w-full"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="login-wave" x1="0" x2="1">
                  <stop offset="0" stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#a78bfa" />
                </linearGradient>
              </defs>
              <line
                x1="0"
                y1="58"
                x2="420"
                y2="58"
                stroke="rgba(255,255,255,0.08)"
                strokeDasharray="3 5"
              />
              <path
                d="M0 58 C 18 20, 35 20, 52 58 S 88 96 105 58 S 140 20 158 58 S 193 96 210 58 S 246 20 263 58 S 298 96 315 58 S 350 20 368 58 S 403 82 420 58"
                fill="none"
                stroke="url(#login-wave)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <g fill="#22d3ee">
                <circle cx="52" cy="20" r="2.2" />
                <circle cx="210" cy="20" r="2.2" />
                <circle cx="368" cy="20" r="2.2" />
              </g>
            </svg>
            <div className="mt-1 flex items-center justify-between font-mono text-[9px] text-white/30">
              <span>y = A sin(kx − ωt)</span>
              <span>λ = 4,0 m · f = 2,0 Hz</span>
            </div>
          </div>
        </div>

        <div className="relative flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-[linear-gradient(135deg,#22d3ee,#8b5cf6)] font-display text-[11px] font-semibold text-[#04111f]">
            IW
          </span>
          <div>
            <p className="text-[11.5px] font-semibold text-white/85">Indah Wuryanti</p>
            <p className="mt-0.5 flex items-center gap-1 text-[9.5px] text-white/35">
              <GraduationCap className="size-2.5" />
              Pendidikan Fisika · Universitas Nurul Huda
            </p>
          </div>
        </div>
      </aside>

      <section className="relative flex min-h-screen flex-col bg-background px-5 py-8 sm:px-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(34,211,238,0.08),transparent_46%)]" />
        <div className="dot-paper pointer-events-none absolute inset-0 opacity-[0.18] [mask-image:radial-gradient(ellipse_at_70%_20%,black,transparent_65%)]" />

        <div className="relative flex items-center justify-between lg:justify-end">
          <div className="lg:hidden">
            <BrandMark />
          </div>
          <ThemeToggle />
        </div>

        <div className="relative flex flex-1 items-center justify-center py-10">
          <LoginForm />
        </div>

        <p className="relative text-center text-[9.5px] tracking-wide text-muted/60">
          © <CurrentYear /> Fisika Indah · Dibangun dengan Next.js & Supabase
        </p>
      </section>
    </main>
  );
}
