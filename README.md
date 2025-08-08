# NextGenDev Portfolio (Next.js 14 + TS)

A modern portfolio and blog for NextGenDev (SaaS, full‑stack, ML, AI agents) built with Next.js 14, TypeScript, Tailwind CSS, shadcn-style UI, MDX, and Netlify deployment.

## Features
- Next.js 14 App Router + TypeScript
- Tailwind CSS + shadcn-style UI, dark/light mode via `next-themes`
- lucide-react icons
- MDX Blog & Case Studies
- SEO via `next-seo`, OG image endpoint, sitemap and robots
- Responsive, accessible, violet/green branding
- Netlify Forms on Contact page
- Netlify-ready `netlify.toml`

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the dev server:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

## Content
- Blog posts: `content/blog/*.mdx`
- Case studies: `content/case-studies/*.mdx`

Frontmatter fields supported: `title`, `description`, `date`, `tags`, `cover`.

## Deploy to Netlify
- Connect your repo to Netlify
- Build command: `npm run build`
- Publish directory: `.next`
- Ensure `@netlify/plugin-nextjs` is enabled (via `netlify.toml`)

## License
MIT