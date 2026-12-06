// Kept apart from data/routes (which pulls in the icons) so client scripts can
// import these without bundling anything else.

/**
 * The link to render on a given page. On the home page, section links become
 * plain hashes so they scroll in place, and "Home" scrolls back to the top.
 */
export function resolveHref(href: string, pathname: string) {
  if (pathname !== '/') return href;
  if (href === '/') return '#top';
  return href.startsWith('/#') ? href.slice(1) : href;
}

/** Whether a menu item is the page being viewed (sections never are). */
export function isCurrent(href: string, pathname: string) {
  return href === pathname;
}
