"use client";

import { useEffect } from "react";

/**
 * Saat pengguna mencetak dari mode gelap, lepaskan sementara kelas `dark`
 * agar variasi warna terang dan kontras cetak tetap terbaca. Kelas
 * dikembalikan setelah dialog cetak ditutup.
 */
export function PrintThemeGuard() {
  useEffect(() => {
    let wasDark = false;

    const beforePrint = () => {
      wasDark = document.documentElement.classList.contains("dark");
      if (wasDark) document.documentElement.classList.remove("dark");
    };

    const afterPrint = () => {
      if (wasDark) document.documentElement.classList.add("dark");
      wasDark = false;
    };

    window.addEventListener("beforeprint", beforePrint);
    window.addEventListener("afterprint", afterPrint);
    return () => {
      window.removeEventListener("beforeprint", beforePrint);
      window.removeEventListener("afterprint", afterPrint);
    };
  }, []);

  return null;
}
