import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scrap Metal Perth | Challenger Metal Recycling WA",
  description: "Top scrap metal prices in Perth. We buy scrap metal, cars, machinery & industrial equipment. Fast quotes & WA-wide service.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
