import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/ui/motion-provider";

export const metadata: Metadata = {
  title: {
    default: "Fisika Indah — Ruang Belajar Fisika Indah Wuryanti",
    template: "%s · Fisika Indah",
  },
  description:
    "Portofolio dan ruang belajar fisika Indah Wuryanti, mahasiswa Pendidikan Fisika Universitas Nurul Huda. Materi tersusun, rumus LaTeX, dan simulasi gelombang interaktif.",
  keywords: [
    "fisika",
    "pendidikan fisika",
    "Indah Wuryanti",
    "Universitas Nurul Huda",
    "simulasi gelombang",
    "belajar fisika",
  ],
  authors: [{ name: "Indah Wuryanti" }],
  openGraph: {
    title: "Fisika Indah — Ruang Belajar Fisika",
    description:
      "Materi fisika, eksperimen, dan simulasi interaktif oleh Indah Wuryanti.",
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f7fc" },
    { media: "(prefers-color-scheme: dark)", color: "#050914" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeScript = `(function(){try{var t=localStorage.getItem('fisika-theme')||'dark';var d=t==='dark';document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
