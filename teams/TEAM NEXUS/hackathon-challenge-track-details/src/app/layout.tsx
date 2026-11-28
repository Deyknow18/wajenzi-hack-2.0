import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "IMARA — Verify. Fund. Deploy. | Celina AI × Celo × PrimeCloud",
  description: "AI-verified community impact on Celo via Celina (usecelina.xyz/api), deployed on PrimeCloud (primecloud.cloud). Wajenzi Hack 2.0 — Salamander Tech Hub.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en"><body className="antialiased">{children}</body></html>
  );
}
