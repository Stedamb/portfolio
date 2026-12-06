import { CodeXml, Cpu, House, Mail, type LucideIcon } from 'lucide-react';

export interface Route {
  name: string;
  /** A page ("/tech") or a home-page section ("/#projects"). */
  href: string;
  icon: LucideIcon;
}

/** The site menu: the same items on every page. */
export const routes: Route[] = [
  { name: 'Home', href: '/', icon: House },
  { name: 'Tech', href: '/tech', icon: Cpu },
  { name: 'Projects', href: '/#projects', icon: CodeXml },
  { name: 'Contact', href: '/#contact', icon: Mail },
];

export { resolveHref, isCurrent } from '@/lib/nav';

export default routes;
