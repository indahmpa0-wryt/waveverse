import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  BookOpenCheck,
  FlaskConical,
  GraduationCap,
  Mail,
  MapPin,
  Quote,
  Sparkles,
} from "lucide-react";
import { profile } from "@/lib/profile";
import { Reveal } from "@/components/ui/reveal";
import { ProfileWaveBackground } from "./profile-wave-background";

const interestIcons = {
  sparkles: Sparkles,
  flask: FlaskConical,
  book: BookOpenCheck,
} as const;

function ProfileCard() {
  return (
    <div
      className="profile-card-glow relative overflow-hidden rounded-[1.8rem] bg-surface p-4 sm:p-5"
      style={{
        border: "1.5px solid #062d3a",
        boxShadow:
          "0 0 0 1px rgba(14,116,144,0.35), 0 0 18px rgba(34,211,238,0.4), 0 0 46px -10px rgba(14,116,144,0.55), inset 0 0 0 1px rgba(255,255,255,0.08), 0 30px 80px -50px rgba(2,8,23,0.55)",
      }}
    >
      <div className="absolute -right-20 -top-20 size-56 rounded-full bg-mint/10 blur-3xl" />

      <div className="relative flex items-center justify-between px-1.5 pb-4">
        <span className="font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
          Kartu Profil
        </span>
        <span className="rounded-full border border-line bg-surface-2/60 px-2.5 py-1 font-display text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">
          Akademik · 2026
        </span>
      </div>

      <div className="relative h-[252px] overflow-hidden rounded-[1.3rem] border border-white/70 bg-[linear-gradient(135deg,#f8fdff_0%,#e2f6ff_38%,#d4f4f1_72%,#ecfaff_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_18px_40px_-28px_rgba(8,145,178,0.4)]">
        <ProfileWaveBackground />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.22),transparent_56%)]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 size-[188px] -translate-x-1/2 -translate-y-[56%] rounded-full border border-white/70 bg-white/15 shadow-[0_18px_40px_-24px_rgba(8,145,178,0.4)] backdrop-blur-[2px]" />

        <div className="absolute inset-0 grid place-items-center">
          <div className="relative">
            <div className="relative size-[136px] overflow-hidden rounded-full border-[3px] border-white/85 shadow-[0_22px_44px_-20px_rgba(8,89,120,0.55)]">
              <Image
                src="/images/indah-wuryanti.jpeg"
                alt="Foto Indah Wuryanti"
                fill
                sizes="136px"
                className="object-cover object-[50%_18%]"
              />
            </div>
            <span className="absolute -right-1 -top-1 grid size-9 place-items-center rounded-full border border-white/80 bg-white/90 text-[#0b5f75] shadow-[0_10px_24px_-12px_rgba(8,89,120,0.55)] backdrop-blur">
              <GraduationCap className="size-4" />
            </span>
          </div>
        </div>

        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/75 bg-white/75 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#0b5f75] shadow-[0_8px_22px_-14px_rgba(8,89,120,0.45)] backdrop-blur-md">
          <span className="size-1.5 rounded-full bg-[#14b8a6]" />
          Pendidikan Fisika
        </div>
      </div>

      <div className="px-1.5 pt-5">
        <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
          {profile.name}
        </h3>
        <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
          {profile.major} · {profile.university}
        </p>

        <div className="my-4 border-t border-dashed border-line" />

        <dl className="grid grid-cols-2 gap-x-4 gap-y-3.5">
          {[
            { label: "Program Studi", value: "Pendidikan Fisika" },
            { label: "Fakultas", value: "FIP" },
            { label: "Kampus", value: "Universitas Nurul Huda" },
            { label: "Domisili", value: "Sumatera Selatan" },
          ].map((item) => (
            <div key={item.label}>
              <dt className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">
                {item.label}
              </dt>
              <dd className="mt-1 text-[12px] font-medium leading-snug text-foreground">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <a
          href={`mailto:${profile.email}`}
          className="group mt-5 flex items-center justify-between rounded-xl border border-line bg-surface-2/50 px-3.5 py-3 transition-colors hover:border-mint/35 hover:bg-mint-soft/50"
        >
          <span className="flex items-center gap-2 text-[11.5px] font-medium text-foreground">
            <Mail className="size-3.5 text-mint" />
            Mari berkolaborasi
          </span>
          <ArrowUpRight className="size-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}

export function ProfileSection() {
  return (
    <section id="tentang" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute left-0 top-1/3 size-72 rounded-full bg-accent/5 blur-3xl" />
      <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <Reveal>
          <ProfileCard />
        </Reveal>

        <div className="flex flex-col justify-center">
          <Reveal delay={0.06}>
            <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-6 bg-linear-to-r from-transparent to-brand" />
              Tentang Saya
            </div>
            <h2 className="max-w-xl font-display text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-foreground sm:text-4xl md:text-[2.65rem]">
              Fisika yang dekat,
              <br />
              <span className="text-gradient">belajar yang bermakna.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-6 space-y-4 text-[14.5px] leading-relaxed text-muted sm:text-[15px]">
              {profile.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <blockquote className="relative mt-7 overflow-hidden rounded-2xl border border-line bg-surface/60 p-5 pl-12">
              <Quote className="absolute left-4 top-5 size-5 text-brand/50" />
              <p className="text-[13.5px] leading-relaxed text-foreground/85 italic">
                “{profile.vision}”
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {profile.interests.map((interest) => {
                const Icon =
                  interestIcons[interest.icon as keyof typeof interestIcons];
                return (
                  <div
                    key={interest.title}
                    className="group rounded-2xl border border-line bg-surface/50 p-4 transition-colors hover:border-brand/30 hover:bg-surface"
                  >
                    <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand transition-transform duration-300 group-hover:-rotate-6">
                      <Icon className="size-4" />
                    </span>
                    <h3 className="mt-3 font-display text-[13px] font-semibold leading-snug text-foreground">
                      {interest.title}
                    </h3>
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
                      {interest.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 text-brand" />
                {profile.location}
              </span>
              <span className="hidden h-3.5 w-px bg-line sm:block" />
              <Link
                href="/materi"
                className="group inline-flex items-center gap-1.5 font-semibold text-foreground transition-colors hover:text-brand"
              >
                Lihat materi yang saya susun
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
