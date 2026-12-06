import bigbenchapp from '@/assets/bigbenchapp.webp';
import daleninbarbershop from '@/assets/daleninbarbershop.webp';
import videoJournal from '@/assets/video-journal.webp';
import type { ImageMetadata } from 'astro';

export type ProjectColor = 'pink' | 'green' | 'blue';
export type ProjectBorder = `hover:border-${string}`;

/** One decision in a case study: what was built and why. */
export interface CaseStudyPoint {
  title: string;
  body: string;
}

export interface Project {
  /** The case study's URL: /projects/{slug}. */
  slug: string;
  title: string;
  /** One line, for the cards. */
  description: string;
  image: ImageMetadata;
  color: ProjectColor;
  border: ProjectBorder;
  github: string;
  demo: string;
  /** When it started, and until when, if it's no longer worked on. */
  year: string;
  /** What kind of project it is (side project, client site...). */
  kind: string;
  stack: string[];
  /** What the project had to solve. */
  challenge: string;
  /** The decisions that shaped it. */
  approach: CaseStudyPoint[];
  /** Where it stands now. */
  outcome: string;
}

export const projects: Project[] = [
  {
    slug: 'big-bench-app',
    title: 'Big Bench App',
    description:
      'Map, passport and guestbook for the 450+ Big Benches across Italy and Europe. React, Supabase and a Capacitor Android app.',
    image: bigbenchapp,
    color: 'pink',
    border: 'hover:border-pink-600',
    github: 'https://github.com/Stedamb/big-bench-app',
    demo: 'https://big-bench-app.vercel.app',
    year: '2026',
    kind: 'Side project',
    stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'TanStack Query', 'Leaflet', 'Capacitor'],
    challenge:
      'The Big Benches (Panchine Giganti) are oversized benches built across Italy and Europe, and their fans collect visits like stamps. The only data was a community GeoJSON file with names and coordinates buried in HTML strings, and the colors of each bench existed only in the pixels of its map marker. The goal was a map where you can find every bench, log the ones you visited and share the trip with others, on the web and on Android.',
    approach: [
      {
        title: 'From a GeoJSON file to a real database',
        body: 'A Node.js migration script parsed the HTML in each feature to get clean names and numbers, mapped Italian provinces to their regions, removed duplicates and read the pixels of the original marker icons with jimp to recover each bench’s colors. Everything landed in Supabase Postgres, with Row Level Security on every table.',
      },
      {
        title: 'A map that stays fast with 500+ markers',
        body: 'Leaflet with custom two-color SVG markers that match the real bench, marker clustering and viewport-based rendering. TanStack Query caches the database results, so moving around the map doesn’t refetch them.',
      },
      {
        title: 'Google reviews without a big API bill',
        body: 'Reviews are fetched on demand by a Supabase Edge Function and cached in Postgres for 30 days (stale-while-revalidate). Place IDs are resolved once through the free IDs-only search, a refresh-slot claim stops cache stampedes, and benches with no match are cached too, so they aren’t looked up again.',
      },
      {
        title: 'One codebase for the web and Android',
        body: 'A React Native (Expo) port was built first as a proof of concept, then set aside: Capacitor wraps the same web frontend, so every feature ships to the app on the next sync. Google sign-in, which Google blocks inside a WebView, goes through the system browser and comes back through a deep link with a PKCE code exchange.',
      },
    ],
    outcome:
      'Live on the web with 450+ official benches and 70+ under construction, sign-in with Google, a visited-benches passport, a guestbook with multi-photo posts and an Android build. Next on the roadmap: moderation roles enforced by RLS, a CI pipeline with RLS policy tests, and client-side image compression before upload.',
  },
  {
    slug: 'da-lenin-barber-shop',
    title: 'Da Lenin Barber Shop',
    description:
      'Website for a barber shop in Rimini: prices, opening hours, gallery and a one-tap call button. Built with Astro.',
    image: daleninbarbershop,
    color: 'green',
    border: 'hover:border-teal-600',
    github: 'https://github.com/Stedamb/DaLeninBarberShop',
    demo: 'https://www.daleninbarbershop.it',
    year: '2022',
    kind: 'Client website',
    stack: ['Astro', 'React', 'Tailwind CSS', 'Vercel'],
    challenge:
      'A local barber shop needed a site that answers the questions customers actually have (how much, when it’s open, where it is) and turns a visit into a phone call. Most visitors arrive on a phone, from a Google search, so the page has to load fast on mobile data and rank for the shop’s name and town.',
    approach: [
      {
        title: 'A call button that follows you',
        body: 'On mobile the call button on the hero turns into a floating “slide to call” pill once the page scrolls: drag the knob or tap it. Desktop keeps the plain button in the hero.',
      },
      {
        title: 'Fast on a phone',
        body: 'The page is prerendered, the logo (the LCP element) loads eagerly with a srcset, gallery images are responsive and lazy, fonts above the fold are preloaded and the Google Maps embed waits until it’s near the viewport. The hero video ships as H.264 MP4 with a poster and plays inline on iOS.',
      },
      {
        title: 'Found by the people nearby',
        body: 'Italian language and locale, a title and description with the shop’s name and town, the address visible on the page, BarberShop structured data and a sitemap.',
      },
      {
        title: 'A loader with the shop’s logo',
        body: 'On the first visit the logo draws itself as an outline, then fills in. Returning visitors skip it: an inline script checks before the first paint, so it never flashes.',
      },
    ],
    outcome:
      'Live at daleninbarbershop.it. It started in 2022 as a hand-written HTML page, was rebuilt on Astro in 2025 and moved to Astro 7 in 2026, when the mobile call pill, the loader and the SEO and performance work were added.',
  },
  {
    slug: 'video-portfolio',
    title: 'Video Portfolio',
    description:
      'A video journal of travels and videomaking experiments, with page transitions that morph each video into its page. Built with Astro.',
    image: videoJournal,
    color: 'blue',
    border: 'hover:border-cyan-600',
    github: 'https://github.com/Stedamb/videomaker-portfolio',
    demo: 'https://video-journal.vercel.app',
    year: '2024',
    kind: 'Personal project',
    stack: ['Astro', 'React', 'Tailwind CSS', 'TypeScript', 'View Transitions'],
    challenge:
      'A home for my own travel and videomaking work. Video is the heaviest thing a page can load, and a grid of autoplaying clips can easily jump around, stutter and feel slow. The site had to put the videos first and still feel instant.',
    approach: [
      {
        title: 'Transitions that keep you in place',
        body: 'Astro’s client router with View Transitions: a tile in the grid morphs into the video on its project page, and the rest of the page fades with a blur. Everything respects prefers-reduced-motion.',
      },
      {
        title: 'No layout shift',
        body: 'Every video sits in a fixed-size box with a skeleton placeholder, so the page never jumps while media loads.',
      },
      {
        title: 'Light where it counts',
        body: 'Static output with one page per video, generated at build time from a data file. Fonts are self-hosted Latin subsets (about 35 KB in total), preloaded, with size-matched fallbacks. React only runs in the islands that need it: the player controls, the grid and a custom cursor that reacts to videos and links.',
      },
    ],
    outcome:
      'Live, and adding a video takes one file and one entry in the data list. Started in 2024 and moved to Astro 7, React 19 and Tailwind 4 in 2026.',
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export default projects;
