import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Arima, Dancing_Script } from "next/font/google";

import "./globals.css";
import "./rsvp-shadcn.css";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-romantic",
  display: "swap",
});

const arima = Arima({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
    <html lang="id" className={`${dancingScript.variable} ${arima.variable}`}>
      <body>{children}</body>
    </html>
  );
}
