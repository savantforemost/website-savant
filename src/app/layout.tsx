import type { Metadata } from "next";
import { Archivo, Geist } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--archivo-font",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--geist-font",
});

export const metadata: Metadata = {
  title: "Savant",
  description: "Trusted help, from people you can count on.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} ${geist.variable}`}>{children}</body>
    </html>
  );
}
