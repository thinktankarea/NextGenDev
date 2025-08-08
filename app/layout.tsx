import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  metadataBase: new URL("https://nextgendev.example.com"),
  title: {
    default: "NextGenDev — SaaS, Full‑Stack, ML, AI Integrations",
    template: "%s | NextGenDev",
  },
  description:
    "NextGenDev builds high‑impact SaaS, full‑stack platforms, and AI/ML integrations. We ship AI agents and production‑ready software.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-white dark:focus:bg-gray-800 focus:text-black dark:focus:text-white focus:px-3 focus:py-1 focus:rounded">Skip to content</a>
          <SiteHeader />
          <main id="content" className="container py-10">
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}