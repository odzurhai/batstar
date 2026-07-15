import { Montserrat, Onest, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
});

const body = Onest({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata = {
  title: "BatStar LLC — Олон улсын худалдаа, автомат худалдааны шийдэл",
  description:
    "BatStar LLC нь олон улсын худалдаа эрхэлдэг монгол компани. Perfume vending machine-ийг Улаанбаатар хотод анхлан амжилттай нутагшуулсан туршлагатай.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="mn">
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <div className="bs-watermark" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}