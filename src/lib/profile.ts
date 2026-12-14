import type { PhysicsCategory } from "./types";

export const profile = {
  name: "Indah Wuryanti",
  initials: "IW",
  university: "Universitas Nurul Huda",
  universityShort: "UNU Nurul Huda",
  major: "Pendidikan Fisika",
  faculty: "Fakultas Ilmu Pendidikan",
  tagline: "Mahasiswa Pendidikan Fisika · Eksplorasi Sains & Media Pembelajaran Interaktif",
  location: "Sumatera Selatan, Indonesia",
  email: "indahmpa0@gmail.com",
  instagram: "https://instagram.com/indah_swg.girl",
  linkedin: "https://linkedin.com/",
  bio: [
    "Saya adalah mahasiswa Pendidikan Fisika di Universitas Nurul Huda yang percaya bahwa fisika paling indah dipelajari ketika ia bisa dilihat, disentuh, dan dicoba — bukan hanya dihafalkan.",
    "Di ruang belajar ini, saya mengubah konsep-konsep fisika menjadi materi yang runtut dan simulasi interaktif. Tujuannya sederhana: membuat siapa pun bisa merasakan momen “oh, ternyata begitu caranya alam bekerja”.",
  ],
  vision:
    "Menjadi calon pendidik yang menghadirkan fisika sebagai pengalaman belajar yang hidup, inklusif, dan dekat dengan kehidupan sehari-hari.",
  interests: [
    {
      icon: "sparkles",
      title: "Media Pembelajaran Digital",
      description:
        "Merancang simulasi dan visualisasi yang membuat konsep abstrak terasa konkret.",
    },
    {
      icon: "flask",
      title: "Eksperimen Fisika",
      description:
        "Menyusun kegiatan praktikum sederhana yang aman, murah, dan tetap bermakna.",
    },
    {
      icon: "book",
      title: "Literasi Sains",
      description:
        "Membantu pembaca menilai informasi ilmiah dengan nalar kritis dan terbuka.",
    },
  ],
  stats: [
    { value: "6", label: "Materi tersusun" },
    { value: "1", label: "Simulasi interaktif" },
    { value: "100%", label: "Akses gratis" },
  ],
  socials: [
    { label: "Email", href: "mailto:indahmpa0@gmail.com", icon: "mail" },
    { label: "Instagram", href: "https://instagram.com/indah_swg.girl", icon: "instagram" },
    { label: "LinkedIn", href: "https://linkedin.com/", icon: "linkedin" },
  ],
} as const;

export const categories: { label: PhysicsCategory | "Semua"; color: string }[] = [
  { label: "Semua", color: "brand" },
  { label: "Gelombang & Optik", color: "cyan" },
  { label: "Mekanika", color: "violet" },
  { label: "Optika", color: "amber" },
  { label: "Termodinamika", color: "orange" },
  { label: "Listrik & Magnet", color: "blue" },
];
