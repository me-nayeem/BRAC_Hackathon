import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nishchit — flag risky COD orders before they ship",
  description:
    "AI back-office automation for small online sellers in Bangladesh. Reads orders, checks addresses, scores return risk with reasons, and lets the seller decide. Aethermind 2026 Round 1 prototype.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
