import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredMaterials } from "@/lib/materials";
import { MaterialCard } from "@/components/materials/material-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function FeaturedMaterials() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Materi Pilihan"
            title={
              <>
                Mulai dari konsep yang{" "}
                <span className="text-gradient">paling hidup.</span>
              </>
            }
            description="Materi disusun bertahap dengan bahasa yang bersahabat, rumus yang terbaca jelas, dan simulasi untuk mencoba langsung."
            action={
              <Link
                href="/materi"
                className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface/50 px-5 py-2.5 text-[13px] font-semibold text-foreground transition-colors hover:border-brand/40 hover:text-brand"
              >
                Semua materi
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredMaterials.map((material, index) => (
            <Reveal key={material.id} delay={index * 0.08}>
              <MaterialCard material={material} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-dashed border-line bg-surface/30 px-5 py-4">
            <p className="text-[12.5px] leading-relaxed text-muted">
              <span className="font-semibold text-foreground">Catatan belajar:</span>{" "}
              setiap materi bisa dibaca ulang, dan simulasi dapat diatur sesuai
              keinginanmu.
            </p>
            <Link
              href="/materi"
              className="group hidden shrink-0 items-center gap-1.5 text-[12px] font-semibold text-brand sm:inline-flex"
            >
              Jelajahi katalog
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
