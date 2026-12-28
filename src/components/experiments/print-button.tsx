"use client";

import { Printer } from "lucide-react";
import { cn } from "@/lib/utils";

export function PrintButton({
  label = "Cetak / Simpan PDF",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-[12.5px] font-semibold text-foreground transition-all hover:border-brand/45 hover:bg-surface-2 active:scale-[0.98]",
        className,
      )}
    >
      <Printer className="size-4" />
      {label}
    </button>
  );
}
