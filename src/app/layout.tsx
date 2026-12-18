import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daxili Dünya — oyunlarla xarakter kəşfi",
  description:
    "Psixoloji və məntiq oyunları vasitəsilə xarakterin, keçmiş izlərinin və gələcək ehtimallarının geniş təhlili. Fərdi və seans rejimi.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="az">
      <body className="antialiased">{children}</body>
    </html>
  );
}
