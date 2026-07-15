import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";
import "./rsvp-shadcn.css";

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
      <body>{children}</body>
    </html>
  );
}
