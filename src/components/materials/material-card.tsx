import Link from "next/link";
import { ArrowUpRight, Clock3, Waves } from "lucide-react";
import type { PhysicsMaterial } from "@/lib/types";
import { readingTime } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { MaterialCover } from "./material-cover";

const categoryStyles: Record<string, string> = {
  "Gelombang & Optik": "bg-cyan-400/15 text-cyan-200 border-cyan-300/25",
  Mekanika: "bg-violet-400/15 text-violet-200 border-violet-300/25",
  Optika: "bg-amber-400/15 text-amber-200 border-amber-300/25",
  Termodinamika: "bg-rose-400/15 text-rose-200 border-rose-300/25",
  "Listrik & Magnet": "bg-blue-400/15 text-blue-200 border-blue-300/25",
};

export function MaterialCard({
  material,
  className,
}: {
  material: PhysicsMaterial;
  className?: string;
}) {
  return (
    <Link
      href={`/materi/${material.slug}`}
      className={cn(
        "card-lift group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-line bg-surface",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <MaterialCover variant={material.coverVariant} />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span
            className={cn(
              "rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] backdrop-blur-md",
              categoryStyles[material.category] ??
                "border-white/20 bg-white/10 text-white",
            )}
          >
            {material.category}
          </span>
          {material.hasSimulation && (
            <span className="inline-flex items-center gap-1 rounded-full border border-cyan-300/30 bg-[#04111f]/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-cyan-200 backdrop-blur-md">
              <Waves className="size-3" />
              Simulasi
            </span>
          )}
        </div>
        <div className="absolute inset-x-4 bottom-3 flex items-end justify-between">
          <span className="font-display text-[11px] font-medium uppercase tracking-[0.18em] text-white/55">
            {material.level}
          </span>
          <span className="rounded-full border border-white/10 bg-black/25 px-2 py-0.5 font-display text-[10px] tracking-widest text-white/60 backdrop-blur-sm">
            {material.slug.split("-")[0].toUpperCase()}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-[1.22rem] font-semibold leading-snug tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand">
          {material.title}
        </h3>
        <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-relaxed text-muted">
          {material.summary}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted">
            <Clock3 className="size-3.5" />
            {readingTime(material.content)} menit baca
          </span>
          <span className="grid size-8 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-brand/50 group-hover:bg-brand group-hover:text-white dark:group-hover:text-[#04111f]">
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
