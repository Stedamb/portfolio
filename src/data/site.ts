export const site = {
  name: "Stefano D'Ambrosio",
  title: "Stefano D'Ambrosio - Front-End Developer in Berlin",
  description:
    "Stefano D'Ambrosio, front-end developer in Berlin. Fast, content-driven websites and web apps with Astro, React and TypeScript, from design to deployment.",
  url: 'https://www.stedamb.dev',
  image: '/assets/og-image.jpg',
  email: 'stedamb@gmail.com',
  twitter: '@stedamb',
  themeColor: '#000000',
  /** Open Graph locale, and the BCP 47 tag for schema.org's inLanguage. */
  locale: 'en_US',
  language: 'en',
  knowsAbout: [
    'Astro',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Next.js',
    'Supabase',
    'Sanity',
    'Web performance',
    'Technical SEO',
  ],
} as const;

export const socialLinks = {
  github: 'https://github.com/Stedamb',
  linkedin: 'https://linkedin.com/in/ste-damb',
  email: 'mailto:stedamb@gmail.com',
  cv: '/data/CV_Stefano_DAmbrosio.pdf',
  vercel: 'http://stedamb.vercel.app',
} as const;

export default site;
