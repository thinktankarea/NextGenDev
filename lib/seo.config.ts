import { DefaultSeoProps } from "next-seo";

export const defaultSEO: DefaultSeoProps = {
  title: "NextGenDev — SaaS, Full‑Stack, ML, AI Integrations",
  description:
    "NextGenDev builds high‑impact SaaS, full‑stack platforms, and AI/ML integrations. We ship AI agents and production‑ready software.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nextgendev.example.com/",
    siteName: "NextGenDev",
    images: [
      {
        url: "https://nextgendev.example.com/api/og?title=NextGenDev",
        width: 1200,
        height: 630,
        alt: "NextGenDev",
      },
    ],
  },
  twitter: {
    handle: "@nextgendev",
    site: "@nextgendev",
    cardType: "summary_large_image",
  },
  additionalMetaTags: [
    { name: "theme-color", content: "#7C3AED" },
  ],
};