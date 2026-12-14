"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
  Sparkles,
} from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(true);

  function fillDemo() {
    setEmail("indah@fisikaindah.id");
    setPassword("fisika2026");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      try {
        sessionStorage.setItem("fisika-admin", "1");
        sessionStorage.setItem("fisika-admin-email", email);
      } catch {
        /* ignore */
      }
      router.push("/admin/dashboard");
    }, 650);
  }

  return (
    <div className="w-full max-w-md">
      <Link
        href="/"
        className="group mb-8 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-muted transition-colors hover:text-brand"
      >
        <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
        Kembali ke beranda
      </Link>

      <div className="mb-7">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/60 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-brand">
          <Sparkles className="size-3" />
          Area Admin
        </span>
        <h1 className="mt-4 font-display text-[2rem] font-semibold leading-[1.1] tracking-[-0.035em] text-foreground">
          Selamat datang kembali.
        </h1>
        <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
          Masuk untuk mengelola materi, profil, dan simulasi di ruang belajar
          fisika.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted"
          >
            Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="nama@email.com"
              className="h-11 w-full rounded-xl border border-line bg-surface/70 pl-10 pr-4 text-[13px] text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-brand/50 focus:bg-surface"
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="password"
              className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted"
            >
              Kata sandi
            </label>
            <button
              type="button"
              onClick={() =>
                setPassword((value) => (value ? value : "fisika2026"))
              }
              className="text-[10px] font-medium text-brand transition-opacity hover:opacity-75"
            >
              Lupa kata sandi?
            </button>
          </div>
          <div className="relative">
            <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Minimal 6 karakter"
              className="h-11 w-full rounded-xl border border-line bg-surface/70 pl-10 pr-11 text-[13px] text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-brand/50 focus:bg-surface"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
              className="absolute right-2.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-[11.5px] text-muted">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="size-3.5 rounded border-line accent-[var(--brand)]"
            />
            Ingat saya di perangkat ini
          </label>
          <button
            type="button"
            onClick={fillDemo}
            className="text-[10.5px] font-semibold text-brand transition-opacity hover:opacity-75"
          >
            Isi akun demo
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="group flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-foreground text-[13px] font-semibold text-background transition-all hover:opacity-90 disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Memverifikasi…
            </>
          ) : (
            <>
              Masuk ke dashboard
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </form>

      <div className="mt-5 rounded-xl border border-dashed border-line bg-surface/40 p-3.5">
        <p className="text-[10.5px] leading-relaxed text-muted">
          <span className="font-semibold text-foreground">Mode demo frontend.</span>{" "}
          Gunakan akun demo di atas. Autentikasi Supabase akan dihubungkan pada
          tahap backend berikutnya.
        </p>
      </div>

      <p className="mt-7 text-center text-[10.5px] text-muted">
        Butuh bantuan?{" "}
        <a
          href="mailto:indahmpa0@gmail.com"
          className="font-semibold text-foreground transition-colors hover:text-brand"
        >
          Hubungi pemilik website
        </a>
      </p>
    </div>
  );
}
