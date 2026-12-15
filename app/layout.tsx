import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Sky } from "@/components/Sky";
import { siteDescription, siteName, siteUrl, allowIndexing } from "@/data/site";
import { categoriesWithGenerators, generatorPath, shortLabel } from "@/data/generators";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const menu = categoriesWithGenerators().map((c) => ({
  key: c.key,
  name: c.name,
  accent: c.accent,
  items: c.generators.map((g) => ({ href: generatorPath(g.slug), name: shortLabel(g) })),
}));

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteName}: Fantasy Name Generators`, template: `%s | ${siteName}` },
  description: siteDescription,
  openGraph: { siteName, type: "website", locale: "en_US" },
  twitter: { card: "summary" },
  // Every page inherits this, so the whole site stays out of search results until indexing is allowed.
  ...(!allowIndexing && { robots: { index: false, follow: false } }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body className="antialiased min-h-screen flex flex-col">
        <Sky />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:text-canvas focus:px-4 focus:py-2 font-display text-sm"
        >
          Skip to content
        </a>
        <Header menu={menu} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
