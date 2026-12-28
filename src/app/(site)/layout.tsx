import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PrintThemeGuard } from "@/components/ui/print-theme-guard";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PrintThemeGuard />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
