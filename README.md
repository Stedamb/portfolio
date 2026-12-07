# Portfolio

Personal portfolio of Stefano D'Ambrosio, front-end developer based in Berlin.

**Live:** [stedamb.dev](https://www.stedamb.dev)

## Features

- Home with hero video, tech grid, featured projects and contact form; full pages for
  the tech stack (`/tech`), the projects (`/projects`) and a case study per project
  (`/projects/[slug]`)
- Liquid-glass UI: the navbar pill, buttons, cookie banner and dialogs bend the page at
  their rim in Chromium, with a plain blur elsewhere
- Contact form as a plain HTML form (works without JavaScript), upgraded with inline
  validation and a toast; mail goes through a serverless endpoint using
  [Resend](https://resend.com), with validation, HTML escaping and a honeypot
- Cookie consent: banner with Accept, Reject and a preferences dialog (Necessary,
  Analytics), reopened from the footer; Google Tag Manager loads only after consent
- SEO and GEO: JSON-LD graph (WebSite, Person, ProfilePage, breadcrumbs, ItemList,
  CreativeWork), Open Graph images per case study, sitemap, `robots.txt`, `llms.txt`
- Performance: every page prerendered, no client framework, CSS-only entrance
  animations, metric-matched fallback fonts (no layout shift), long-lived caching
- Smooth scrolling with Lenis and page transitions with Astro's view transitions

## Tech stack

| Area      | Tooling                                                  |
| --------- | -------------------------------------------------------- |
| Framework | Astro 7, static output with the Vercel adapter           |
| UI        | Astro components; Lucide icons rendered at build (no JS) |
| Styling   | Tailwind CSS 4                                           |
| Email     | Resend, from the `/api/contact` serverless function      |
| Hosting   | Vercel (headers and caching in `vercel.json`)            |
| Packages  | pnpm                                                     |

## Getting started

Requires Node.js 22 or later and [pnpm](https://pnpm.io).

```bash
pnpm install
cp .env.example .env   # add your Resend key and recipient address
pnpm dev
```

The dev server runs at <http://localhost:4321>.

### Environment variables

| Name             | Purpose                                     |
| ---------------- | ------------------------------------------- |
| `RESEND_API_KEY` | Resend API key used by `/api/contact`       |
| `CONTACT_EMAIL`  | Address that receives contact form messages |

## Scripts

| Command             | Description                                          |
| ------------------- | ---------------------------------------------------- |
| `pnpm dev`          | Start the dev server                                 |
| `pnpm build`        | Type-check with `astro check`, then build for Vercel |
| `pnpm preview`      | Preview the production build                         |
| `pnpm format`       | Format the codebase with Prettier                    |
| `pnpm format:check` | Check formatting without writing                     |

## Project structure

```text
public/
├── assets/       # Hero video, poster, default social image
├── og/           # Social images, one per case study (1200×630)
├── llms.txt      # Site summary for language models
└── robots.txt
src/
├── assets/       # Project screenshots (optimized at build)
├── components/
│   ├── blocks/   # Hero buttons, animated text, contact form, waves sound
│   ├── layout/   # Navbar pill and footer
│   ├── sections/ # Home sections: Hero, Tech, Projects, Contact
│   ├── seo/      # Cookie consent (loads GTM after consent)
│   └── ui/       # Button, card, listing link
├── data/         # Site config, projects, tech and routes
├── layouts/      # Layout: meta tags, JSON-LD, fonts, Lenis
├── lib/          # Helpers (class names, navigation)
├── pages/        # Home, tech, projects, case studies, policies, 404, /api/contact
├── scripts/      # Liquid glass
└── styles/       # Global styles, Tailwind theme, fonts
```

## License

Code is released under the [MIT License](LICENSE). Text, images and other content are © Stefano D'Ambrosio and are not covered by the license.
