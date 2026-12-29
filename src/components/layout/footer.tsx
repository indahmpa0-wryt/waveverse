import Link from "next/link";
import { ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { profile } from "@/lib/profile";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { CurrentYear } from "@/components/ui/current-year";

const socialIcons = {
  mail: Mail,
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
} as const;

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line bg-surface/40 print:hidden">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[46rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-8 pt-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div className="max-w-sm">
            <BrandMark />
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Ruang belajar fisika yang menghadirkan konsep, eksperimen, dan simulasi
              interaktif — dikelola oleh Indah Wuryanti, mahasiswa Pendidikan Fisika
              Universitas Nurul Huda.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {profile.socials.map((social) => {
                const Icon = socialIcons[social.icon as keyof typeof socialIcons];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                    aria-label={social.label}
                    className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-brand/50 hover:text-brand"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
              Jelajahi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-brand">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/materi" className="transition-colors hover:text-brand">
                  Katalog materi
                </Link>
              </li>
              <li>
                <Link href="/kuis" className="transition-colors hover:text-brand">
                  Kuis fisika
                </Link>
              </li>
              <li>
                <Link href="/eksperimen" className="transition-colors hover:text-brand">
                  Eksperimen fisika
                </Link>
              </li>
              <li>
                <Link href="/kamus" className="transition-colors hover:text-brand">
                  Kamus fisika
                </Link>
              </li>
              <li>
                <Link
                  href="/materi/getaran-dan-gelombang#simulasi"
                  className="transition-colors hover:text-brand"
                >
                  Simulasi gelombang
                </Link>
              </li>
              <li>
                <Link href="/#tentang" className="transition-colors hover:text-brand">
                  Tentang Indah
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
              Topik Fisika
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {["Gelombang & Optik", "Mekanika", "Termodinamika", "Listrik & Magnet"].map(
                (topic) => (
                  <li key={topic}>
                    <Link
                      href={`/materi?kategori=${encodeURIComponent(topic)}`}
                      className="transition-colors hover:text-brand"
                    >
                      {topic}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-surface/70 p-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand">
              <Sparkles className="size-3" />
              Terbuka untuk diskusi
            </span>
            <p className="mt-3 text-sm leading-relaxed text-foreground">
              Punya pertanyaan, ide kolaborasi, atau ingin berbagi materi?
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
            >
              Kirim email
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© <CurrentYear /> Indah Wuryanti. Dibuat untuk pembelajaran fisika.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Next.js · Tailwind CSS · KaTeX</span>
            <Link href="/login" className="transition-colors hover:text-brand">
              Area Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
