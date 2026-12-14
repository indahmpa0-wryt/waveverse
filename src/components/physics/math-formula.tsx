"use client";

import { useMemo } from "react";
import katex from "katex";
import { cn } from "@/lib/utils";

export function MathFormula({
  tex,
  display = false,
  className,
}: {
  tex: string;
  display?: boolean;
  className?: string;
}) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        output: "html",
      });
    } catch {
      return tex;
    }
  }, [tex, display]);

  return (
    <span
      className={cn(display && "block overflow-x-auto py-1", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
