import type { LucideIcon } from "lucide-react";
import {
  Aperture,
  AudioLines,
  Flame,
  Scale,
  Sprout,
  Target,
  Thermometer,
  Waves,
  Zap,
} from "lucide-react";
import type {
  ExperimentCategoryId,
  ExperimentDifficulty,
} from "@/lib/experiments/types";

export interface ExperimentCategoryVisual {
  label: string;
  icon: LucideIcon;
  /** Warna ikon pada kotak lembut. */
  tile: string;
  /** Chip/badge dengan aksen kategori. */
  chip: string;
  /** Gradien bilah aksen. */
  bar: string;
  /** Warna titik kecil penanda. */
  dot: string;
}

export const experimentCategoryVisuals: Record<
  ExperimentCategoryId,
  ExperimentCategoryVisual
> = {
  "getaran-dan-gelombang": {
    label: "Getaran & Gelombang",
    icon: Waves,
    tile: "bg-cyan-500/12 text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300",
    chip: "border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/25 dark:text-cyan-300",
    bar: "from-cyan-400 to-sky-500",
    dot: "bg-cyan-500",
  },
  bunyi: {
    label: "Bunyi",
    icon: AudioLines,
    tile: "bg-violet-500/12 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300",
    chip: "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:border-violet-400/25 dark:text-violet-300",
    bar: "from-violet-400 to-fuchsia-500",
    dot: "bg-violet-500",
  },
  "hukum-newton-dan-gerak": {
    label: "Hukum Newton & Gerak",
    icon: Scale,
    tile: "bg-emerald-500/12 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
    chip: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300",
    bar: "from-emerald-400 to-teal-500",
    dot: "bg-emerald-500",
  },
  "optika-dan-cahaya": {
    label: "Optika & Cahaya",
    icon: Aperture,
    tile: "bg-amber-500/12 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
    chip: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:border-amber-400/25 dark:text-amber-300",
    bar: "from-amber-400 to-orange-500",
    dot: "bg-amber-500",
  },
  "suhu-dan-kalor": {
    label: "Suhu & Kalor",
    icon: Thermometer,
    tile: "bg-rose-500/12 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300",
    chip: "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:border-rose-400/25 dark:text-rose-300",
    bar: "from-rose-400 to-orange-400",
    dot: "bg-rose-500",
  },
  "listrik-dan-magnet": {
    label: "Listrik & Magnet",
    icon: Zap,
    tile: "bg-blue-500/12 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300",
    chip: "border-blue-500/25 bg-blue-500/10 text-blue-700 dark:border-blue-400/25 dark:text-blue-300",
    bar: "from-blue-400 to-indigo-500",
    dot: "bg-blue-500",
  },
};

export interface ExperimentDifficultyVisual {
  label: string;
  icon: LucideIcon;
  chip: string;
  tile: string;
  bar: string;
}

export const experimentDifficultyVisuals: Record<
  ExperimentDifficulty,
  ExperimentDifficultyVisual
> = {
  mudah: {
    label: "Mudah",
    icon: Sprout,
    chip: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300",
    tile: "bg-emerald-500/12 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
    bar: "from-emerald-400 to-teal-400",
  },
  sedang: {
    label: "Sedang",
    icon: Target,
    chip: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:border-amber-400/25 dark:text-amber-300",
    tile: "bg-amber-500/12 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
    bar: "from-amber-400 to-orange-400",
  },
  sulit: {
    label: "Sulit",
    icon: Flame,
    chip: "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:border-rose-400/25 dark:text-rose-300",
    tile: "bg-rose-500/12 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300",
    bar: "from-rose-400 to-orange-400",
  },
};
