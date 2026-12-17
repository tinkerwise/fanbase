// ── MLB / MLBPA marks for Hardball pages ──────────────────────────
// MLB: the league's official logo from MLB's own image server (the same
// host Fanbase uses for team logos), light and dark versions.
// MLBPA: a styled text badge. The union's site says its logos may not be
// used without consent, so no logo file is used for it.
const MLB_LOGO = {
  light: 'https://www.mlbstatic.com/team-logos/league-on-light/1.svg',
  dark: 'https://www.mlbstatic.com/team-logos/league-on-dark/1.svg',
};

/** HTML for an org mark; key is 'mlb' or 'mlbpa'. Returns '' for others. */
export function orgMark(key, { size = 'sm' } = {}) {
  if (key === 'mlb') {
    return `<span class="org-mark org-mark--mlb org-mark--${size}" role="img" aria-label="MLB" title="Major League Baseball">` +
      `<img class="org-logo org-logo--light" src="${MLB_LOGO.light}" alt="" loading="lazy" onerror="this.closest('.org-mark').classList.add('org-mark--fallback')">` +
      `<img class="org-logo org-logo--dark" src="${MLB_LOGO.dark}" alt="" loading="lazy" onerror="this.closest('.org-mark').classList.add('org-mark--fallback')">` +
      `<span class="org-mark-text">MLB</span></span>`;
  }
  if (key === 'mlbpa') {
    return `<span class="org-mark org-mark--mlbpa org-mark--${size}" title="MLB Players Association">MLBPA</span>`;
  }
  return '';
}
