import type { QuizCategoryId, QuizQuestion } from "../types";
import { getaranDanGelombangQuestions } from "./getaran-dan-gelombang";
import { bunyiQuestions } from "./bunyi";
import { hukumNewtonQuestions } from "./hukum-newton";
import { optikaQuestions } from "./optika";
import { suhuDanKalorQuestions } from "./suhu-dan-kalor";
import { listrikDanMagnetQuestions } from "./listrik-dan-magnet";
import { usahaDanEnergiQuestions } from "./usaha-dan-energi";
import { gerakParabolaQuestions } from "./gerak-parabola";

export const questionBank: Record<QuizCategoryId, QuizQuestion[]> = {
  "getaran-dan-gelombang": getaranDanGelombangQuestions,
  bunyi: bunyiQuestions,
  "hukum-newton": hukumNewtonQuestions,
  optika: optikaQuestions,
  "suhu-dan-kalor": suhuDanKalorQuestions,
  "listrik-dan-magnet": listrikDanMagnetQuestions,
  "usaha-dan-energi": usahaDanEnergiQuestions,
  "gerak-parabola": gerakParabolaQuestions,
};
