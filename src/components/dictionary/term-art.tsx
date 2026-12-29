import type { DictionaryCategoryId } from "@/lib/dictionary/types";
import { cn } from "@/lib/utils";
import { Backdrop, PALETTES, Pill, Txt, type SceneFn } from "./art/kit";
import { getaranScenes } from "./art/getaran-art";
import { bunyiScenes } from "./art/bunyi-art";
import { mekanikaScenes } from "./art/mekanika-art";
import { optikaScenes } from "./art/optika-art";
import { suhuScenes } from "./art/suhu-art";
import { listrikScenes } from "./art/listrik-art";
import { modernScenes } from "./art/modern-art";
import { astronomiScenes } from "./art/astronomi-art";

const scenes: Record<DictionaryCategoryId, Record<string, SceneFn>> = {
  "getaran-dan-gelombang": getaranScenes,
  bunyi: bunyiScenes,
  "mekanika-dan-hukum-newton": mekanikaScenes,
  "optika-dan-cahaya": optikaScenes,
  "suhu-dan-kalor": suhuScenes,
  "listrik-dan-magnet": listrikScenes,
  "fisika-modern": modernScenes,
  astronomi: astronomiScenes,
};

const fallbackScene: SceneFn = (uid) => (
  <>
    <Backdrop uid={uid} {...PALETTES.gelombang} />
    <circle cx="160" cy="84" r="34" fill="none" stroke="#67e8f9" strokeWidth="2.5" />
    <ellipse cx="160" cy="84" rx="56" ry="20" fill="none" stroke="#fbbf24" strokeWidth="2" />
    <circle cx="160" cy="84" r="7" fill="#fbbf24" />
    <Pill x={94} y={142} w={132} label="Kamus Fisika" color="#67e8f9" />
    <Txt x={160} y={30} fill="#dbeafe" size={11}>
      Fisika Indah
    </Txt>
  </>
);

export function TermArt({
  category,
  art,
  className,
}: {
  category: DictionaryCategoryId;
  art: string;
  className?: string;
}) {
  const scene = scenes[category]?.[art] ?? fallbackScene;
  const uid = `dict-${category}-${art}`;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative isolate overflow-hidden bg-[#071120]",
        className,
      )}
    >
      <svg
        viewBox="0 0 320 180"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        focusable="false"
      >
        {scene(uid)}
      </svg>
    </div>
  );
}
