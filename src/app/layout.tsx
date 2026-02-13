import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next.js Advanced Learning",
  description: "A comprehensive learning project covering advanced Next.js concepts including App Router, server components, data fetching, caching, middleware, and common pitfalls.",
  keywords: ["Next.js", "React", "Server Components", "App Router", "TypeScript"],
  authors: [{ name: "Next.js Learning Project" }],
  openGraph: {
    title: "Next.js Advanced Learning",
    description: "Learn advanced Next.js patterns and best practices",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 dark:bg-gray-900`}
      >
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
