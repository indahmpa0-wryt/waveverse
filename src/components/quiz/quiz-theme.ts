import type { LucideIcon } from "lucide-react";
import {
  Aperture,
  AudioLines,
  Compass,
  Flame,
  Gauge,
  Scale,
  Sprout,
  Target,
  Thermometer,
  Waves,
  Zap,
} from "lucide-react";
import type { QuizCategoryId, QuizDifficulty } from "@/lib/quiz/types";

export interface CategoryVisual {
  icon: LucideIcon;
  /** Ikon di atas permukaan terang/gelap. */
  tile: string;
  /** Chip/badge dengan warna aksen kategori. */
  chip: string;
  /** Gradien bilah aksen. */
  bar: string;
  /** Bayangan lembut untuk elemen ikon. */
  glow: string;
}

export const categoryVisuals: Record<QuizCategoryId, CategoryVisual> = {
  "getaran-dan-gelombang": {
    icon: Waves,
    tile: "bg-cyan-500/12 text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300",
    chip: "border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/25 dark:text-cyan-300",
    bar: "from-cyan-400 to-sky-500",
    glow: "shadow-[0_16px_36px_-18px_rgba(6,182,212,0.75)]",
  },
  bunyi: {
    icon: AudioLines,
    tile: "bg-violet-500/12 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300",
    chip: "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:border-violet-400/25 dark:text-violet-300",
    bar: "from-violet-400 to-fuchsia-500",
    glow: "shadow-[0_16px_36px_-18px_rgba(139,92,246,0.75)]",
  },
  "hukum-newton": {
    icon: Scale,
    tile: "bg-emerald-500/12 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
    chip: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300",
    bar: "from-emerald-400 to-teal-500",
    glow: "shadow-[0_16px_36px_-18px_rgba(16,185,129,0.75)]",
  },
  optika: {
    icon: Aperture,
    tile: "bg-amber-500/12 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
    chip: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:border-amber-400/25 dark:text-amber-300",
    bar: "from-amber-400 to-orange-500",
    glow: "shadow-[0_16px_36px_-18px_rgba(245,158,11,0.75)]",
  },
  "suhu-dan-kalor": {
    icon: Thermometer,
    tile: "bg-rose-500/12 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300",
    chip: "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:border-rose-400/25 dark:text-rose-300",
    bar: "from-rose-400 to-orange-400",
    glow: "shadow-[0_16px_36px_-18px_rgba(244,63,94,0.75)]",
  },
  "listrik-dan-magnet": {
    icon: Zap,
    tile: "bg-blue-500/12 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300",
    chip: "border-blue-500/25 bg-blue-500/10 text-blue-700 dark:border-blue-400/25 dark:text-blue-300",
    bar: "from-blue-400 to-indigo-500",
    glow: "shadow-[0_16px_36px_-18px_rgba(59,130,246,0.75)]",
  },
  "usaha-dan-energi": {
    icon: Gauge,
    tile: "bg-lime-500/12 text-lime-700 dark:bg-lime-400/15 dark:text-lime-300",
    chip: "border-lime-500/25 bg-lime-500/10 text-lime-700 dark:border-lime-400/25 dark:text-lime-300",
    bar: "from-lime-400 to-emerald-500",
    glow: "shadow-[0_16px_36px_-18px_rgba(132,204,22,0.75)]",
  },
  "gerak-parabola": {
    icon: Compass,
    tile: "bg-orange-500/12 text-orange-700 dark:bg-orange-400/15 dark:text-orange-300",
    chip: "border-orange-500/25 bg-orange-500/10 text-orange-700 dark:border-orange-400/25 dark:text-orange-300",
    bar: "from-orange-400 to-amber-500",
    glow: "shadow-[0_16px_36px_-18px_rgba(249,115,22,0.75)]",
  },
};

export interface DifficultyVisual {
  icon: LucideIcon;
  tile: string;
  chip: string;
  selected: string;
  bar: string;
}

export const difficultyVisuals: Record<QuizDifficulty, DifficultyVisual> = {
  mudah: {
    icon: Sprout,
    tile: "bg-emerald-500/12 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
    chip: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300",
    selected:
      "border-emerald-500/60 bg-emerald-500/[0.08] shadow-[0_18px_44px_-26px_rgba(16,185,129,0.65)] dark:border-emerald-400/50",
    bar: "from-emerald-400 to-teal-400",
  },
  sedang: {
    icon: Target,
    tile: "bg-amber-500/12 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
    chip: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:border-amber-400/25 dark:text-amber-300",
    selected:
      "border-amber-500/60 bg-amber-500/[0.08] shadow-[0_18px_44px_-26px_rgba(245,158,11,0.6)] dark:border-amber-400/50",
    bar: "from-amber-400 to-orange-400",
  },
  sulit: {
    icon: Flame,
    tile: "bg-rose-500/12 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300",
    chip: "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:border-rose-400/25 dark:text-rose-300",
    selected:
      "border-rose-500/60 bg-rose-500/[0.08] shadow-[0_18px_44px_-26px_rgba(244,63,94,0.6)] dark:border-rose-400/50",
    bar: "from-rose-400 to-orange-400",
  },
};
