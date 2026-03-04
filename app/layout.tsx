/* ============================================
   ROOT LAYOUT
   Shared layout with Navbar, Footer, custom
   fonts, and global metadata/SEO.
   ============================================ */

import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* --- Fonts --- */
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

/* --- Global SEO Metadata --- */
export const metadata: Metadata = {
  title: {
    default: "KAHLOUCHE Mohamed Ali — Full-Stack Developer",
    template: "%s | KAHLOUCHE Mohamed Ali",
  },
  description:
    "Portfolio of KAHLOUCHE Mohamed Ali — Full-Stack Developer specializing in React, Next.js, Node.js & TypeScript. Explore my projects, skills, and get in touch.",
  keywords: [
    "Full-Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Portfolio",
    "Web Developer",
    "KAHLOUCHE Mohamed Ali",
  ],
  authors: [{ name: "KAHLOUCHE Mohamed Ali" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mohamedkahlouche.dev",
    siteName: "KAHLOUCHE Mohamed Ali",
    title: "KAHLOUCHE Mohamed Ali — Full-Stack Developer",
    description:
      "Explore my portfolio — modern web applications built with React, Next.js, Node.js & TypeScript.",
    images: [{ url: "/images/avatar.png", width: 800, height: 800, alt: "KAHLOUCHE Mohamed Ali" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Youssef Benmoussa — Full-Stack Developer",
    description:
      "Explore my portfolio — modern web applications built with React, Next.js, Node.js & TypeScript.",
    images: ["/images/avatar.png"],
  },
  robots: { index: true, follow: true },
};

/* --- Layout --- */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" id="top">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
