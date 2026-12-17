// Sister sites. Safe to import from Astro frontmatter (no browser globals).
// Tailgate is the NFL edition of Fanbase, on the same host.
export const TAILGATE_URL = 'https://www.briancsmith.org/tailgate/';
// Tailgate's apple-touch-icon, copied into public/ so it loads with Fanbase
export const TAILGATE_ICON = `${import.meta.env.BASE_URL}tailgate-icon.png`;
// 24x24 stroke football, matches the NAV_ICONS style in Layout.astro
export const FOOTBALL_ICON = '<ellipse cx="12" cy="12" rx="10" ry="5.6" transform="rotate(-45 12 12)"/><path d="m9 15 6-6"/><path d="m10.2 11.4 2.4 2.4M11.6 10l2.4 2.4"/>';
