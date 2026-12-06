export interface Tech {
  id: string;
  /**
   * Position in the Tech section on the home page (1 = first); the /tech page shows
   * every entry, in array order.
   */
  featured?: number;
  /**
   * Size on the /tech bento grid (2 columns on phones, 3 on desktop), as span classes.
   * Rows are a 2.25rem unit: with the grid gaps, 2 units on phones and desktop make
   * one "row" of the earlier layout, so spans can go in halves.
   * Without it the card takes one cell. The array order is the placement order.
   */
  bento?: string;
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
  /**
   * Stroke-only logo drawn as a line when the dialog opens. Defaults to `outline`;
   * set it when the outline is a filled shape and can't be traced.
   */
  line?: string;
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
    id: 'nextjs',
    bento: 'col-span-2 row-span-6',
    featured: 2,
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
    line: '/icons/nextjs-line.svg',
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
    bento: 'row-span-8',
    featured: 3,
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
    line: '/icons/react-line.svg',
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
  {
    id: 'claude-code',
    bento: 'row-span-6',
    name: '🤖 Claude Code',
    shortName: 'Claude Code',
    description: "Anthropic's AI coding agent, working in the terminal alongside me.",
    what: 'Claude Code is an AI coding agent by Anthropic. It reads a codebase, edits files and runs commands from the terminal, working on a task together with the developer.',
    usage: [
      'Use it daily on this portfolio and client projects to build features, refactor and review changes.',
      'Hand it repetitive work, like migrations and audits, so I can focus on design and details.',
    ],
    advantages: [
      'Ships features faster without lowering the bar on quality.',
      'A second pair of eyes for reviews and debugging.',
      'More time for the parts that need a human touch.',
    ],
    outline: '/icons/claude-outline.svg',
    filled: '/icons/claude.svg',
    gradient: 'bg-linear-to-br from-orange-600/15 to-amber-600/10',
    border: 'hover:border-orange-500',
    accent: {
      border: 'border-orange-500/40',
      text: 'text-orange-400',
      eyebrow: 'text-orange-400/60',
      glow: 'bg-orange-500/20',
    },
  },
  {
    id: 'gsap',
    bento: 'row-span-6 lg:row-span-5',
    name: '⚡ GSAP',
    shortName: 'GSAP',
    description: 'A professional animation library for smooth, timeline-based motion on the web.',
    what: 'GSAP is a JavaScript animation library. It animates anything the browser can render and lets you chain animations into timelines, including ones driven by scrolling.',
    usage: [
      'Built scroll-driven sections and entrance animations, choreographed with timelines.',
      'Used it for motion that goes beyond CSS transitions, like sequences and scrubbing tied to the scroll position.',
    ],
    advantages: [
      'Precise control over timing and sequencing, even across many elements.',
      'Smooth, consistent results across browsers.',
      'ScrollTrigger makes scroll-based storytelling simple to build.',
    ],
    outline: '/icons/gsap-outline.svg',
    filled: '/icons/gsap.svg',
    gradient: 'bg-linear-to-br from-lime-500/15 to-green-500/10',
    border: 'hover:border-lime-500',
    accent: {
      border: 'border-lime-500/40',
      text: 'text-lime-400',
      eyebrow: 'text-lime-400/60',
      glow: 'bg-lime-500/20',
    },
  },
  {
    id: 'astro',
    bento: 'row-span-6',
    featured: 1,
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
    id: 'tailwind',
    bento: 'row-span-6 lg:row-span-5',
    name: '🎨 Tailwind CSS',
    shortName: 'Tailwind CSS',
    description:
      'A utility-first CSS framework for building custom designs straight in the markup.',
    what: 'Tailwind CSS is a CSS framework made of small utility classes. Instead of writing separate stylesheets, you style each element directly in the markup, from a shared set of spacing, colors and type sizes.',
    usage: [
      'Styled this whole portfolio with Tailwind, from the layout to these cards and their dialogs.',
      'Built reusable, consistent components by combining Tailwind with a few design tokens.',
    ],
    advantages: [
      'Fast iteration: change the design without jumping between files.',
      'A shared scale for spacing and colors keeps the interface consistent.',
      'Only the classes in use end up in the final CSS, so it stays small.',
    ],
    outline: '/icons/tailwind-outline.svg',
    filled: '/icons/tailwind.svg',
    gradient: 'bg-linear-to-br from-sky-500/15 to-cyan-400/10',
    border: 'hover:border-sky-400',
    accent: {
      border: 'border-sky-400/40',
      text: 'text-sky-400',
      eyebrow: 'text-sky-400/60',
      glow: 'bg-sky-400/20',
    },
  },
  {
    id: 'rust',
    bento: 'row-span-7 lg:row-span-5',
    name: '🦀 Rust',
    shortName: 'Rust',
    description: 'A fast, memory-safe systems language for tools that need to be reliable.',
    what: 'Rust is a systems programming language focused on speed and safety. Its compiler checks how memory is used, so whole classes of crashes and bugs are ruled out before the program runs.',
    usage: [
      'Write small command-line tools and utilities where speed matters.',
      'Explore it for performance-critical pieces, like code compiled to WebAssembly for the browser.',
    ],
    advantages: [
      'Performance close to C and C++, without a garbage collector.',
      'Memory safety checked at compile time, so fewer crashes in production.',
      'Strict, helpful compiler errors that make the code easier to trust.',
    ],
    outline: '/icons/rust-outline.svg',
    filled: '/icons/rust.svg',
    gradient: 'bg-linear-to-br from-orange-900/20 to-stone-500/10',
    border: 'hover:border-orange-300',
    accent: {
      border: 'border-orange-300/40',
      text: 'text-orange-300',
      eyebrow: 'text-orange-300/60',
      glow: 'bg-orange-300/15',
    },
  },
  {
    id: 'linux',
    bento: 'row-span-5 lg:row-span-4',
    name: '🐧 Linux',
    shortName: 'Linux',
    description: 'The open-source operating system that runs most of the web.',
    what: 'Linux is the open-source operating system behind most servers and cloud platforms. Knowing it means being at home in the terminal and on the machines that run websites.',
    usage: [
      'Work in the terminal every day: Git, package managers, scripts and SSH.',
      'Set up and maintain servers and development environments.',
    ],
    advantages: [
      'Comfort on the same kind of system that runs production.',
      'Automating repetitive tasks with the shell saves time.',
      'Easier debugging of builds and deployments.',
    ],
    outline: '/icons/linux-outline.svg',
    filled: '/icons/linux.svg',
    gradient: 'bg-linear-to-br from-yellow-500/15 to-amber-500/10',
    border: 'hover:border-yellow-500',
    accent: {
      border: 'border-yellow-500/40',
      text: 'text-yellow-400',
      eyebrow: 'text-yellow-400/60',
      glow: 'bg-yellow-500/20',
    },
  },
  {
    id: 'typescript',
    bento: 'row-span-7 lg:row-span-6',
    name: '🔷 TypeScript',
    shortName: 'TypeScript',
    description: 'JavaScript with types: catches mistakes while you write, not in production.',
    what: 'TypeScript is JavaScript with a type system on top. The editor knows the shape of every value, so many bugs show up while writing code instead of in the browser.',
    usage: [
      'Every project I build is in TypeScript, this portfolio included: components, data files and the contact API.',
      'Typed the content of my sites, like the data behind these cards, so a missing field fails the build instead of the page.',
    ],
    advantages: [
      'Fewer runtime bugs, because many errors are caught before the code runs.',
      'Safer refactors: renaming or changing a field shows every place that needs updating.',
      'Better autocomplete and docs right in the editor.',
    ],
    outline: '/icons/typescript-outline.svg',
    filled: '/icons/typescript.svg',
    gradient: 'bg-linear-to-br from-blue-600/15 to-sky-500/10',
    border: 'hover:border-blue-500',
    accent: {
      border: 'border-blue-500/40',
      text: 'text-blue-400',
      eyebrow: 'text-blue-400/60',
      glow: 'bg-blue-500/20',
    },
  },
  {
    id: 'sanity',
    bento: 'row-span-5',
    name: '🗂️ Sanity',
    shortName: 'Sanity',
    description: 'A headless CMS that lets clients edit content while the site stays fast.',
    what: 'Sanity is a headless CMS: content is edited in a customizable studio and delivered through an API, so any front end can display it.',
    usage: [
      'Set up content models and an editing studio so clients can update their sites on their own.',
      'Connected Sanity content to Astro and Next.js front ends.',
    ],
    advantages: [
      'Clients edit text and images without touching the code.',
      'Structured content can be reused across pages and channels.',
      'The front end stays free to use any framework.',
    ],
    outline: '/icons/sanity-outline.svg',
    filled: '/icons/sanity.svg',
    gradient: 'bg-linear-to-br from-red-500/15 to-orange-600/10',
    border: 'hover:border-red-500',
    accent: {
      border: 'border-red-500/40',
      text: 'text-red-400',
      eyebrow: 'text-red-400/60',
      glow: 'bg-red-500/20',
    },
  },
  {
    id: 'vercel',
    bento: 'col-span-2 row-span-4 lg:col-span-1',
    name: '<span class="filter grayscale">🔼</span> Vercel',
    shortName: 'Vercel',
    description: 'The cloud platform for deploying frontends, with previews for every change.',
    what: 'Vercel is a cloud platform for hosting websites and web apps. It builds and deploys a project on every push and runs its server code as functions.',
    usage: [
      'This portfolio runs on Vercel, including the serverless function behind the contact form.',
      'Deploy my Next.js and Astro projects there, with a preview link for every branch before it goes live.',
    ],
    advantages: [
      'Push to Git and the site is live: no servers to manage.',
      'Preview deployments make it easy to review changes with clients.',
      'Fast global delivery out of the box.',
    ],
    outline: '/icons/vercel-outline.svg',
    filled: '/icons/vercel.svg',
    gradient: 'bg-linear-to-br from-neutral-400/10 to-zinc-600/10',
    border: 'hover:border-white',
    accent: {
      border: 'border-white/30',
      text: 'text-white',
      eyebrow: 'text-white/60',
      glow: 'bg-white/10',
    },
  },
];

export default technologies;
