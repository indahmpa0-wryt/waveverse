import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <div
          className={cn(
            "mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand",
            align === "center" && "justify-center",
          )}
        >
          <span className="h-px w-6 bg-linear-to-r from-transparent to-brand" />
          {eyebrow}
          <span className="h-px w-6 bg-linear-to-l from-transparent to-brand" />
        </div>
        <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-foreground sm:text-4xl md:text-[2.65rem]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-[15px] leading-relaxed text-muted">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
