import type { CSSProperties } from "react";
import { ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { profile } from "@/lib/profile";
import { InstagramIcon } from "@/components/ui/social-icons";
import { Reveal } from "@/components/ui/reveal";

const ORBIT_CENTER = 120;
const RAINBOW_CONIC =
  "conic-gradient(from 0deg, #ff8787, #ffb86b, #ffe066, #8ce99a, #63e6be, #66d9e8, #74c0fc, #9775fa, #e599f7, #ff8787)";

/**
 * Membuat satu lintasan lingkaran bergelombang halus sebagai path Bézier
 * tertutup. Path dipakai sebagai mask, sehingga garis orbit tetap mulus
 * sementara gradasi conic rainbow di belakangnya ikut berputar.
 */
function wavyCirclePath(
  radius: number,
  amplitude: number,
  waves: number,
  phase: number,
  segments = 160,
) {
  const points = Array.from({ length: segments }, (_, i) => {
    const angle = (i / segments) * Math.PI * 2;
    const r =
      radius +
      amplitude * Math.sin(waves * angle + phase) +
      amplitude * 0.28 * Math.sin((waves * 2 + 1) * angle + phase * 1.6);
    return {
      x: ORBIT_CENTER + r * Math.cos(angle),
      y: ORBIT_CENTER + r * Math.sin(angle),
    };
  });

  let path = `M${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < segments; i += 1) {
    const previous = points[(i - 1 + segments) % segments];
    const current = points[i];
    const next = points[(i + 1) % segments];
    const afterNext = points[(i + 2) % segments];
    const control1X = current.x + (next.x - previous.x) / 6;
    const control1Y = current.y + (next.y - previous.y) / 6;
    const control2X = next.x - (afterNext.x - current.x) / 6;
    const control2Y = next.y - (afterNext.y - current.y) / 6;
    path += `C${control1X.toFixed(2)} ${control1Y.toFixed(2)} ${control2X.toFixed(2)} ${control2Y.toFixed(2)} ${next.x.toFixed(2)} ${next.y.toFixed(2)}`;
  }
  return `${path}Z`;
}

function wavyRingStyle(
  radius: number,
  amplitude: number,
  waves: number,
  thickness: number,
  phase: number,
): CSSProperties {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><path d="${wavyCirclePath(radius, amplitude, waves, phase)}" fill="none" stroke="#fff" stroke-width="${thickness}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const mask = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  return {
    background: RAINBOW_CONIC,
    WebkitMaskImage: mask,
    maskImage: mask,
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
  };
}

const outerRingStyle = wavyRingStyle(117, 1.8, 9, 2.5, 0.4);
const innerRingStyle = wavyRingStyle(117, 2, 7, 2.2, 1.1);

export function ContactSection() {
  const instagramHandle = `@${profile.instagram.replace(/\/+$/, "").split("/").pop()}`;

  return (
    <section id="kontak" className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-brand/10 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-24 left-1/4 size-72 rounded-full bg-accent/10 blur-[80px]" />
            <div className="dot-paper pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_60%)]" />

            <div className="relative grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-brand">
                  <Sparkles className="size-3.5" />
                  Mari terhubung
                </span>
                <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-foreground sm:text-[2.5rem]">
                  Ada pertanyaan fisika?
                  <br />
                  <span className="text-gradient">Mari cari jawabannya bersama.</span>
                </h2>
                <p className="mt-4 max-w-lg text-[14px] leading-relaxed text-muted">
                  Terbuka untuk diskusi materi, kolaborasi media pembelajaran, atau
                  sekadar bertukar ide tentang cara belajar fisika yang lebih hidup.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label={`Kirim email ke ${profile.email}`}
                    className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-foreground px-5 py-3 text-[13px] font-semibold text-background transition-all hover:gap-3"
                  >
                    <Mail className="size-4 shrink-0" />
                    {profile.email}
                    <ArrowUpRight className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href={profile.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Buka profil Instagram ${instagramHandle}`}
                    className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface/60 px-5 py-3 text-[13px] font-semibold text-foreground transition-colors hover:border-brand/40"
                  >
                    <InstagramIcon className="size-4 shrink-0" />
                    {instagramHandle}
                    <ArrowUpRight className="size-3.5 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                  </a>
                </div>
              </div>

              <div className="relative mx-auto hidden aspect-square w-full max-w-[230px] md:block">
                <div className="absolute -inset-2 rounded-full bg-[conic-gradient(from_0deg,#f87171,#fbbf24,#4ade80,#22d3ee,#818cf8,#e879f9,#f87171)] opacity-20 blur-2xl" />
                <div
                  className="absolute inset-0 animate-orbit rounded-full"
                  style={outerRingStyle}
                />
                <div className="absolute inset-[14%] rounded-full border border-line" />
                <div
                  className="absolute inset-[14%] animate-orbit-reverse rounded-full opacity-70"
                  style={innerRingStyle}
                />
                <div className="absolute inset-[28%] grid place-items-center rounded-full border border-line bg-surface/60 backdrop-blur">
                  <span className="font-display text-4xl font-semibold tracking-[-0.06em] text-gradient">
                    IW
                  </span>
                </div>
                <span className="absolute left-[8%] top-[24%] size-2 rounded-full bg-brand shadow-[0_0_14px_var(--glow)]" />
                <span className="absolute bottom-[16%] right-[12%] size-1.5 rounded-full bg-accent" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
