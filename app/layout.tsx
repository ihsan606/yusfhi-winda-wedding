import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Dancing_Script, Lora } from "next/font/google";

import "./globals.css";
import "./rsvp-shadcn.css";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-romantic",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yushfi & Winda",
  description: "Undangan pernikahan Yushfi dan Winda",
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="id">
      <body className={`${dancingScript.variable} ${cormorantGaramond.variable} ${lora.variable}`}>{children}</body>
    </html>
  );
}
