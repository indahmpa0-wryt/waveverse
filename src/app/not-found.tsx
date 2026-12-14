import Link from "next/link";
import { ArrowLeft, Atom, Compass, Waves } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-5">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(34,211,238,0.1),transparent_55%),radial-gradient(ellipse_at_70%_80%,rgba(124,58,237,0.1),transparent_50%)]" />
        <div className="grid-paper absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
      </div>

      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-lg text-center">
        <div className="relative mx-auto grid size-20 place-items-center">
          <span className="rainbow-ring [--ring-thickness:2px] absolute inset-0 animate-orbit rounded-full opacity-80" />
          <span className="absolute inset-2 rounded-full border border-line" />
          <Atom className="relative size-8 text-brand" />
        </div>

        <p className="mt-7 font-display text-[11px] font-semibold uppercase tracking-[0.28em] text-brand">
          Gelombang tidak ditemukan
        </p>
        <h1 className="mt-3 font-display text-6xl font-semibold tracking-[-0.05em] text-foreground sm:text-7xl">
          4<span className="text-gradient">0</span>4
        </h1>
        <h2 className="mt-4 font-display text-xl font-semibold tracking-tight text-foreground">
          Sepertinya halaman ini berada di fase yang berbeda.
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed text-muted">
          Alamat yang kamu tuju tidak ada, sudah dipindahkan, atau mungkin sedang
          bergetar di dimensi lain.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-[12.5px] font-semibold text-background"
          >
            <ArrowLeft className="size-4" />
            Kembali ke beranda
          </Link>
          <Link
            href="/materi"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-5 py-3 text-[12.5px] font-semibold text-foreground transition-colors hover:border-brand/40"
          >
            <Compass className="size-4" />
            Jelajahi materi
          </Link>
        </div>

        <p className="mt-10 inline-flex items-center gap-1.5 text-[10px] text-muted/60">
          <Waves className="size-3" />
          Fisika Indah — ruang belajar fisika
        </p>
      </div>
    </main>
  );
}
