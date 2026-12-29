"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Beranda", match: "home" },
  { href: "/materi", label: "Materi", match: "materi" },
  { href: "/kuis", label: "Kuis Fisika", match: "kuis" },
  { href: "/eksperimen", label: "Eksperimen Fisika", match: "eksperimen" },
  { href: "/kamus", label: "Kamus Fisika", match: "kamus" },
  {
    href: "/materi/getaran-dan-gelombang#simulasi",
    label: "Simulasi",
    match: "simulasi",
  },
  { href: "/#tentang", label: "Tentang", match: "tentang" },
];

function isActiveLink(pathname: string, match: string) {
  if (match === "home") return pathname === "/";
  if (match === "materi") return pathname.startsWith("/materi");
  if (match === "kuis") return pathname.startsWith("/kuis");
  if (match === "eksperimen") return pathname.startsWith("/eksperimen");
  if (match === "kamus") return pathname.startsWith("/kamus");
  return false;
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 print:hidden",
        scrolled || open
          ? cn(
              "border-b border-line/80 py-2.5",
              open ? "bg-background" : "nav-glass",
            )
          : "border-b border-transparent py-4",
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-5 sm:px-8 lg:gap-4">
        <BrandMark className="shrink-0" />

        <nav className="hidden items-center gap-0.5 lg:flex">
          {links.map((link) => {
            const active = isActiveLink(pathname, link.match);
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative whitespace-nowrap rounded-full px-2.5 py-2 text-[12px] font-medium transition-colors xl:px-3.5 xl:text-[13.5px]",
                  active
                    ? "text-foreground"
                    : "text-muted hover:bg-surface-2/70 hover:text-foreground",
                )}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-2.5 -bottom-0.5 h-px bg-linear-to-r from-brand to-accent xl:inset-x-3.5"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <Link
            href="/login"
            className="group hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-foreground px-3 py-2 text-[12.5px] font-semibold text-background transition-all hover:gap-2.5 sm:inline-flex lg:px-4 lg:text-[13px]"
          >
            Masuk Admin
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            className="grid size-9 place-items-center rounded-full border border-line bg-surface/60 text-foreground lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-background lg:hidden"
          >
            <nav className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-5 pb-5 pt-3 sm:px-8">
              {links.map((link) => {
                const active = isActiveLink(pathname, link.match);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-brand-soft text-brand"
                        : "text-muted hover:bg-surface-2 hover:text-foreground",
                    )}
                  >
                    {link.label}
                    {active && (
                      <span className="size-1.5 rounded-full bg-brand" />
                    )}
                  </Link>
                );
              })}
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-sm font-semibold text-background"
              >
                Masuk Admin
                <ArrowUpRight className="size-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
