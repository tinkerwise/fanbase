// ── Stand-ins for MLB-hosted images (#27) ─────────────────────────
// Team logos and player photos load from MLB's image servers. If one fails,
// draw a stand-in: the club's abbreviation on its color, "AL"/"NL"/"MLB"
// for league marks, a plain silhouette for a player. Loaded on every page
// by Layout.astro.
import { TEAM_CONFIG } from './teamConfig.js';

const svgUrl = body => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">${body}</svg>`)}`;

function textColor(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#111' : '#fff';
}

function badge(text, color) {
  return svgUrl(`<circle cx="32" cy="32" r="31" fill="${color}"/><text x="32" y="33" fill="${textColor(color)}" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${text.length > 2 ? 23 : 28}" text-anchor="middle" dominant-baseline="central">${text}</text>`);
}

const SILHOUETTE = svgUrl('<rect width="64" height="64" fill="#c9ced6"/><circle cx="32" cy="25" r="11" fill="#7b8494"/><path d="M10 64c0-14 10-22 22-22s22 8 22 22z" fill="#7b8494"/>');

/** The stand-in for an MLB image URL, or null if it isn't one we cover */
export function standInFor(src) {
  if (!/^https:\/\/[a-z]+\.mlbstatic\.com\//.test(src)) return null;
  const team = TEAM_CONFIG[src.match(/team-logos\/(\d+)\.svg/)?.[1]];
  if (team) return badge(team.abbr, team.color);
  if (/american-league/.test(src)) return badge('AL', '#BA0C2F');
  if (/national-league/.test(src)) return badge('NL', '#0A2B5C');
  if (/\/mlb\.png/.test(src)) return badge('MLB', '#0A2B5C');
  if (/\/headshot\//.test(src)) return SILHOUETTE;
  return null; // league-on-light/dark have their own text fallback (orgMarks.js)
}

function swap(img) {
  const src = standInFor(img.src);
  if (src) img.src = src;
  return Boolean(src);
}

// Capture phase, stopped here, so an image's own onerror (which hides or
// removes it) doesn't also run
window.addEventListener('error', e => {
  if (e.target instanceof HTMLImageElement && swap(e.target)) e.stopPropagation();
}, true);

// Images that failed before this script ran
document.querySelectorAll('img[src*="mlbstatic.com"]').forEach(img => {
  if (img.complete && img.currentSrc) img.decode().catch(() => { swap(img); img.style.removeProperty('display'); });
});
