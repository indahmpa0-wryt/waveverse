"use client";

import { useEffect, useState } from "react";
import { ListTree } from "lucide-react";
import { cn } from "@/lib/utils";

type TocItem = { id: string; text: string; depth: number };

function useActiveHeading(items: TocItem[]) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (!headings.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -68% 0px", threshold: [0, 1] },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [items]);

  return [activeId, setActiveId] as const;
}

function TocLinks({
  items,
  activeId,
}: {
  items: TocItem[];
  activeId: string;
}) {
  return (
    <ul className="space-y-0.5">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className={cn(
              "block border-l py-1.5 text-[11.5px] leading-snug transition-colors",
              item.depth === 3 ? "pl-6" : "pl-3",
              activeId === item.id
                ? "border-brand font-semibold text-brand"
                : "border-line text-muted hover:border-muted/50 hover:text-foreground",
            )}
          >
            {item.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId] = useActiveHeading(items);

  return (
    <nav aria-label="Daftar isi materi">
      <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground">
        <ListTree className="size-3.5 text-brand" />
        Daftar Isi
      </div>
      <div className="mt-3" onClick={() => undefined}>
        <TocLinks items={items} activeId={activeId} />
      </div>
    </nav>
  );
}

export function MobileTableOfContents({ items }: { items: TocItem[] }) {
  const [activeId] = useActiveHeading(items);

  return (
    <details className="group rounded-2xl border border-line bg-surface/50 p-4 lg:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between text-[12px] font-semibold text-foreground [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2">
          <ListTree className="size-3.5 text-brand" />
          Daftar isi
        </span>
        <span className="text-[10px] font-normal text-muted group-open:hidden">
          Buka
        </span>
        <span className="hidden text-[10px] font-normal text-muted group-open:inline">
          Tutup
        </span>
      </summary>
      <div className="mt-4 border-t border-line pt-3">
        <TocLinks items={items} activeId={activeId} />
      </div>
    </details>
  );
}
