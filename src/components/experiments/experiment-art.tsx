import { cn } from "@/lib/utils";
import { Backdrop, PALETTES, Pill, Txt, type SceneFn } from "./art/kit";
import {
  bandulScene,
  resonansiBandulScene,
  taliScene,
} from "./art/getaran-art";
import {
  gelasAirScene,
  gemaScene,
  teleponScene,
} from "./art/bunyi-art";
import {
  gesekScene,
  koinScene,
  mobilScene,
} from "./art/newton-art";
import {
  kameraScene,
  pelangiScene,
  pembiasanScene,
} from "./art/optika-art";
import { leburScene, sendokScene, termometerScene } from "./art/suhu-art";
import {
  elektromagnetScene,
  induksiScene,
  rangkaianScene,
} from "./art/listrik-art";

const scenes: Record<string, SceneFn> = {
  "bandul-sederhana": bandulScene,
  "gelombang-tali": taliScene,
  "resonansi-bandul": resonansiBandulScene,
  "telepon-gelas": teleponScene,
  "resonansi-gelas-air": gelasAirScene,
  "kecepatan-bunyi-gema": gemaScene,
  "koin-hukum-newton": koinScene,
  "hukum-ii-newton-mobil": mobilScene,
  "koefisien-gesek-bidang-miring": gesekScene,
  "pembiasan-air": pembiasanScene,
  "kamera-lubang-jarum": kameraScene,
  "spektrum-pelangi": pelangiScene,
  "perpindahan-kalor-sendok": sendokScene,
  "termometer-sederhana": termometerScene,
  "kalor-lebur-es": leburScene,
  "rangkaian-seri-paralel": rangkaianScene,
  "elektromagnet-paku": elektromagnetScene,
  "induksi-elektromagnetik": induksiScene,
};

const fallbackScene: SceneFn = (_, uid) => (
  <>
    <Backdrop uid={uid} {...PALETTES.listrik} />
    <circle cx="160" cy="86" r="34" fill="none" stroke="#93c5fd" strokeWidth="2.5" />
    <ellipse cx="160" cy="86" rx="54" ry="20" fill="none" stroke="#fbbf24" strokeWidth="2" />
    <circle cx="160" cy="86" r="7" fill="#fbbf24" />
    <Pill x={92} y={142} w={136} label="Eksperimen Fisika" color="#60a5fa" />
    <Txt x={160} y={30} fill="#dbeafe" size={11}>
      Fisika Indah
    </Txt>
  </>
);

export type ExperimentArtStage = "hero" | number;

export function ExperimentArt({
  slug,
  stage = "hero",
  className,
}: {
  slug: string;
  stage?: ExperimentArtStage;
  className?: string;
}) {
  const scene = scenes[slug] ?? fallbackScene;
  const numericStage =
    stage === "hero" ? 0 : Math.min(6, Math.max(1, Math.round(stage)));
  const uid = `exp-${slug}-${numericStage}`;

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
        {scene(numericStage, uid)}
      </svg>
    </div>
  );
}
