export interface Tech {
  id: string;
  /** Card title; may contain HTML (emoji wrappers). */
  name: string;
  shortName: string;
  /** One-liner shown on the card. */
  description: string;
  /** Short explanation of what the technology is. */
  what: string;
  /** How I used it in real projects. */
  usage: string[];
  /** The advantages it brought. */
  advantages: string[];
  outline: string;
  filled: string;
  gradient: string;
  border: string;
  /** Accent used inside the expanded dialog (full class strings for Tailwind). */
  accent: {
    /** Subtle accent border for the dialog. */
    border: string;
    text: string;
    /** Dimmed accent for the dialog's eyebrow label. */
    eyebrow: string;
    glow: string;
  };
}

export const technologies: Tech[] = [
  {
    id: 'astro',
    name: '🚀 Astro',
    shortName: 'Astro',
    description: 'The all-in-one web framework designed for speed and content-focused websites.',
    what: 'Astro is a web framework that renders pages to plain HTML and ships zero JavaScript by default. Interactive parts are added as isolated "islands" that load only where they are needed.',
    usage: [
      'Built this portfolio with Astro and the Vercel adapter, including a serverless /api/contact endpoint that sends emails through Resend.',
      'Delivered client sites such as Da Lenin Barber Shop and my Video Portfolio as fast, content-first websites.',
      'Mixed in React only where interaction is needed, like the validated contact form, while the rest of the page stays static.',
    ],
    advantages: [
      'Near-zero JavaScript means fast load times and top Lighthouse scores.',
      'Static HTML is easy for search engines to crawl, which helps SEO.',
      'Lets me use React components without paying the cost on every page.',
    ],
    outline: '/icons/astro-outline.svg',
    filled: '/icons/astro.svg',
    gradient: 'bg-linear-to-br from-red-600/15 to-rose-500/10',
    border: 'hover:border-red-600',
    accent: {
      border: 'border-red-600/40',
      text: 'text-red-400',
      eyebrow: 'text-red-400/60',
      glow: 'bg-red-600/25',
    },
  },
  {
    id: 'nextjs',
    name: '<span class="filter grayscale">🔼</span> Next.js',
    shortName: 'Next.js',
    description: 'The React framework for production, offering hybrid static & server rendering.',
    what: 'Next.js is a React framework for full web applications. It combines server and static rendering, file-based routing and backend code in a single project.',
    usage: [
      'Built BigBenchApp, a web app for tracking progress in the Big Bench project, with Next.js on the front end and Supabase for data and authentication.',
      'Kept UI and server logic in one codebase and deployed it on Vercel with preview deployments for every change.',
    ],
    advantages: [
      'Server rendering gives a fast first paint, even for data-driven pages.',
      'Frontend and backend in one place means less glue code and quicker iterations.',
      'Smooth deploy workflow on Vercel, from preview to production.',
    ],
    outline: '/icons/nextjs-outline.svg',
    filled: '/icons/nextjs.svg',
    gradient: 'bg-linear-to-br from-zinc-500/10 to-slate-500/10',
    border: 'hover:border-slate-300',
    accent: {
      border: 'border-slate-300/40',
      text: 'text-slate-200',
      eyebrow: 'text-slate-200/60',
      glow: 'bg-slate-300/15',
    },
  },
  {
    id: 'react',
    name: '⚛️ React',
    shortName: 'React',
    description:
      'The most popular JavaScript library for building user interfaces. It allows you to create dynamic and interactive web applications with ease.',
    what: 'React is a JavaScript library for building user interfaces out of reusable components, where the UI updates automatically when the data changes.',
    usage: [
      'Built the interactive islands of my Astro sites, such as this contact form, validated with React Hook Form and Zod.',
      'Used Radix UI primitives to build accessible components like checkboxes, dialogs and toast notifications.',
      'Powers the whole interface of my Next.js apps, like BigBenchApp.',
    ],
    advantages: [
      'Reusable components keep large interfaces consistent and easy to maintain.',
      'A huge ecosystem lets me pick proven tools instead of reinventing them.',
      'The same skills work across Astro, Next.js and any React-based stack.',
    ],
    outline: '/icons/react-outline.svg',
    filled: '/icons/react.svg',
    gradient: 'bg-linear-to-br from-blue-500/10 to-cyan-500/10',
    border: 'hover:border-cyan-600',
    accent: {
      border: 'border-cyan-600/40',
      text: 'text-cyan-400',
      eyebrow: 'text-cyan-400/60',
      glow: 'bg-cyan-500/20',
    },
  },
];

export default technologies;
