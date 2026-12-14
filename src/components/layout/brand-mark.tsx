import Link from "next/link";
import { Atom } from "lucide-react";
import { cn } from "@/lib/utils";

export function BrandMark({
  className,
  showText = true,
}: {
  className?: string;
  showText?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Fisika Indah — beranda"
      className={cn("group flex items-center gap-2.5", className)}
    >
      <span className="relative grid size-9 place-items-center overflow-hidden rounded-xl bg-[linear-gradient(135deg,#0e7490,#7c3aed)] text-white shadow-[0_8px_24px_-10px_rgba(14,116,144,0.9)] transition-transform duration-300 group-hover:rotate-6 dark:bg-[linear-gradient(135deg,#22d3ee,#8b5cf6)] dark:text-[#04111f]">
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.45),transparent_55%)]" />
        <Atom className="relative size-[18px]" strokeWidth={2.2} />
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[17px] font-semibold tracking-tight text-foreground">
            fisika<span className="text-brand">.</span>indah
          </span>
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.22em] text-muted">
            ruang belajar
          </span>
        </span>
      )}
    </Link>
  );
}
