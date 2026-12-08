# AGENTS.md

Guidance for coding agents working on this repository. The README covers setup and
structure; this file covers how the code is meant to be changed.

## Workflow

- Work on a feature branch; merge into `main` and push only when the owner says so.
- Before every commit: `pnpm format` (Prettier, with the Astro and Tailwind plugins),
  `npx astro check` (0 errors) and `pnpm astro build`.
- Commits follow Conventional Commits with a scope, in English:
  `style(cookies): …`, `feat(cookies): …`, `perf/seo: …`. The subject says what changed
  for the visitor, not which classes moved.
- Check visual changes in a real browser at desktop width and at 390px (mobile) on
  the built site (`.vercel/output/static`), not only on the dev server. The project
  images use Vercel's image service and don't load in a local static preview; that's
  expected.
- Comments explain why, not what: a constraint, a browser quirk, a measured value.
  Keep them current when the code they describe changes.

## Architecture

- **Every page is prerendered.** The only function is `src/pages/api/contact.ts`
  (`prerender = false`). Don't add server rendering to a page; read cookies and other
  per-visitor state in the browser.
- **No client framework.** Components are `.astro`. Lucide icons are React components,
  but they render at build time only (`@astrojs/react` stays for that); never add a
  `client:*` directive. Interactivity is small `<script>` blocks.
- **View transitions.** The site uses Astro's `ClientRouter`. Page scripts run on
  `astro:page-load`. `transition:persist` elements (the navbar, the cookie banner and
  its dialog) survive page changes, and their `is:inline` scripts run once per visit.
- **Data lives in `src/data/`.** `site.ts` (name, URL, social links, default image),
  `projects.ts` (cards and case studies), `tech.ts` (tech grid and dialogs),
  `routes.ts` (menu).

## Design system

- **Glass.** Navbar pill, outline buttons (`ui/button.astro`, `variant="outline"`),
  listing links (`ui/ListingLink.astro`), sound toggle, cookie banner and preferences
  dialog share one surface: `glass-rim border border-white/20 bg-white/6
backdrop-blur-xs` plus `data-glass`. Keep that 6% white everywhere.
- **Liquid glass** (`src/scripts/liquid-glass.ts`): every `[data-glass]` element gets
  an SVG displacement filter in Chromium, and keeps its CSS blur elsewhere.
  `data-glass="name"` fixes the filter id; `data-glass-blur="12"` gives a stronger
  blur to surfaces that carry text (only the preferences dialog uses it). A new
  persisted glass element must be added to the `releaseLiquidGlass` predicate in
  `Navbar.astro`, or it stops resizing its filter after the first page change.
- **Entrances** (CSS, first load only): navbar slides down at 0.2s, cookie banner up
  at 0.4s, sound toggle up at 0.55s, scroll arrow up at 1s; all 1s with
  `cubic-bezier(0.19, 1, 0.22, 1)`. Persisted elements drop their entrance class on
  `animationend`, so a page change doesn't replay it. Every animation has a
  `prefers-reduced-motion` fallback.
- **Typography.** Geist (sans) and Momo Signature (headings and the footer name),
  self-hosted in `public/fonts`. The hero name is an SVG of Momo's outlines
  (`SignatureName.astro`), so it loads no font. The fallback faces in `src/styles/typography.css` have measured
  `size-adjust` and ascent/descent overrides; keep them if the fonts change, or the
  swap shifts the layout.
- **Home sections** end with a centered `ListingLink` ("All technologies", "All
  projects") one gap below the content. `Projects` takes `limit` and `columns` (2 or 3);
  the home shows 3 in 3 columns. Project images are 16:9.
- **Project card colors** (`pink`, `blue`, `green`): no two neighbours share one.

## SEO and GEO

- `src/layouts/Layout.astro` builds the meta tags and one JSON-LD `@graph` (WebSite,
  Person, WebPage or ProfilePage, BreadcrumbList) from its props: `title`,
  `description`, `image`, `imageAlt`, `type`, `pageType`, `breadcrumbs`, `schema`.
  Every page passes its own `description`; pages below the home pass `breadcrumbs`.
- Adding a project: add it to `src/data/projects.ts` (screenshot in `src/assets/`),
  add a 1200×630 JPG at `public/og/{slug}.jpg`, and list it in `public/llms.txt`. The
  sitemap and the case study page are generated.
- Adding a page: give it a `description`, check its heading order (one `h1`, no
  skipped levels) and add it to `llms.txt` if it matters to readers.

## Performance budget

Lighthouse scores 100 in all four categories on the home (mobile and desktop),
`/projects`, `/tech` and a case study; LCP 0.8s on throttled mobile, CLS near 0. Keep
them there:

- The cookie banner is visible text on a first visit: it's shown by an inline script
  before first paint. Don't defer it.
- Don't re-encode the hero video (`public/assets/waves.mp4`, the only source); the owner chose its
  quality. Its sound is a separate opt-in file (`waves_sound.webm`).
- CSS is inlined (`inlineStylesheets: 'always'`) on purpose.

## Cookies and consent

- The `cookie-consent` cookie holds `accepted` or `rejected`. GTM (`window.__loadGTM`)
  runs only after `accepted`.
- The banner offers Reject, Accept and "View preferences" with equal weight: Reject
  and Accept share one style on purpose. Don't make Accept more prominent.
- Withdrawing consent clears the `_ga` cookies and reloads the page, since GTM can't
  be unloaded. `window.__cookiePreferences()` opens the dialog (the footer uses it).
- Any new cookie or tracker needs a category in the dialog
  (`src/components/seo/CookieConsent.astro`) and a row in `src/pages/cookie-policy.astro`.

## Contact form

`src/components/blocks/ContactForm.astro` and `src/pages/api/contact.ts` share the same
field limits (name 2–100, email ≤200, subject 2–150, message 10–5000); change both
together. The API answers JSON to the script and redirects plain form posts.
