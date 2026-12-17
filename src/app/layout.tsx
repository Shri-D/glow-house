import type { Metadata } from "next";
import { PageMotion } from "@/components/PageMotion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Glow House — Beauty, your way", template: "%s | Glow House" },
  description: "A modern, welcoming beauty studio for men and women. Hair, skin, grooming and a little time for yourself in Latur, Maharashtra.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader /><PageMotion>{children}</PageMotion><SiteFooter /></body></html>;
}

