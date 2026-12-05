import type { Metadata } from "next";
import { Archivo, Geist } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--archivo-font",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--geist-font",
});

export const metadata: Metadata = {
  title: "Savant — Trusted help. Right around the corner.",
  description:
    "Find skilled workers near you, explain what needs doing, and compare offers before you choose who to hire.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} ${geist.variable}`}>{children}</body>
    </html>
  );
}
