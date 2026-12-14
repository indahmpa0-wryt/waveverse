export type CoverVariant =
  | "wave"
  | "mechanics"
  | "optics"
  | "thermo"
  | "electromagnet"
  | "cosmos";

export type SimulationType = "wave_simulator" | "none";

export type PhysicsCategory =
  | "Gelombang & Optik"
  | "Mekanika"
  | "Optika"
  | "Termodinamika"
  | "Listrik & Magnet";

export interface PhysicsMaterial {
  id: string;
  title: string;
  slug: string;
  category: PhysicsCategory;
  summary: string;
  content: string;
  coverVariant: CoverVariant;
  hasSimulation: boolean;
  simulationType: SimulationType;
  isPublished: boolean;
  level: "Dasar" | "Menengah";
  createdAt: string;
  updatedAt: string;
}

export type MaterialDraft = Omit<PhysicsMaterial, "id" | "createdAt" | "updatedAt">;
