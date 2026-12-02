// ── Tailgate promo ────────────────────────────────────────────────
// A small "house ad" card for Tailgate (the NFL edition) that slides up in
// the bottom-right corner (above the tab bar on phones). It is not a modal:
// no scrim, no scroll lock, and the page stays usable behind it.
//
// Kept infrequent on purpose:
//   - never on a first few visits: only from the 3rd visit (a visit is a
//     browser session, counted once via sessionStorage)
//   - never while onboarding is pending, while viewing another team, or
//     before a team is picked
//   - at most once every 14 days, and at most 3 times ever
//   - never again after "Try Tailgate" or "Don't show again"
//   - waits a few seconds after load, and skips that visit if another
//     overlay (settings, reader, search, picker) is open at the time
// Every page loads this (Layout.astro). Settings and Home's left sidebar
// carry permanent links, so dismissing the card loses nothing.
import { PICKED_TEAM_ID, VIEWING, ONBOARD_PENDING_KEY } from './config.js';
import { TAILGATE_URL, TAILGATE_ICON, FOOTBALL_ICON } from './siblings.js';

const KEY = 'fb_tailgate_promo';
const SESSION_KEY = 'fb_tailgate_visit';
const MIN_VISITS = 3;
const MAX_SHOWS = 3;
const GAP_MS = 14 * 24 * 60 * 60 * 1000;
const DELAY_MS = 6000;

function read() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
function write(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage blocked */ }
}

// Count this visit once per browser session
function countVisit(state) {
  try {
    if (sessionStorage.getItem(SESSION_KEY)) return state;
    sessionStorage.setItem(SESSION_KEY, '1');
  } catch { return state; }
  const next = { ...state, visits: (state.visits || 0) + 1 };
  write(next);
  return next;
}

function eligible(state) {
  if (!PICKED_TEAM_ID || VIEWING || state.done) return false;
  try { if (localStorage.getItem(ONBOARD_PENDING_KEY) === '1') return false; } catch { return false; }
  if ((state.visits || 0) < MIN_VISITS) return false;
  if ((state.shown || 0) >= MAX_SHOWS) return false;
  return Date.now() - (state.lastShown || 0) >= GAP_MS;
}

// Something else already has the visitor's attention
function busy() {
  if (document.hidden || document.body.style.overflow === 'hidden') return true;
  return Boolean(document.querySelector(
    '.ob-overlay:not(.hidden), #settingsOverlay:not(.hidden), .reader-overlay:not(.hidden), ' +
    '.team-picker-overlay:not(.hidden), .srch-overlay:not(.hidden), #moreSheet:not([hidden])'
  ));
}

function headline() {
  // Offseason (season.js / Layout head script set data-offseason)
  return document.documentElement.hasAttribute('data-offseason')
    ? "Baseball's on break. Football isn't."
    : 'Your football team deserves a Fanbase too.';
}

function show() {
  const card = document.createElement('aside');
  card.className = 'tg-promo';
  card.setAttribute('role', 'complementary');
  card.setAttribute('aria-label', 'Tailgate, from the maker of Fanbase');
  card.innerHTML = `
    <button class="tg-promo-close" type="button" aria-label="Close" data-tg="later">✕</button>
    <div class="tg-promo-eyebrow">
      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${FOOTBALL_ICON}</svg>
      Also from Fanbase
    </div>
    <div class="tg-promo-main">
      <img class="tg-promo-icon" src="${TAILGATE_ICON}" alt="" width="52" height="52" loading="lazy" onerror="this.remove()">
      <div>
        <p class="tg-promo-title">${headline()}</p>
        <p class="tg-promo-text"><b>Tailgate</b> is Fanbase for the NFL: pick your team and get its news, scores, standings and depth chart in its colors.</p>
      </div>
    </div>
    <div class="tg-promo-actions">
      <a class="tg-promo-cta" href="${TAILGATE_URL}" target="_blank" rel="noopener" data-tg="go">Try Tailgate</a>
      <button class="tg-promo-later" type="button" data-tg="later">Not now</button>
      <button class="tg-promo-never" type="button" data-tg="never">Don't show again</button>
    </div>`;
  document.body.appendChild(card);
  requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('tg-promo--in')));

  const state = read();
  write({ ...state, shown: (state.shown || 0) + 1, lastShown: Date.now() });

  function dismiss(done) {
    if (done) write({ ...read(), done: true });
    card.classList.remove('tg-promo--in');
    document.removeEventListener('keydown', onKey);
    setTimeout(() => card.remove(), 300);
  }
  function onKey(e) { if (e.key === 'Escape') dismiss(false); }
  document.addEventListener('keydown', onKey);
  card.addEventListener('click', e => {
    const action = e.target.closest('[data-tg]')?.dataset.tg;
    if (action === 'go' || action === 'never') dismiss(true);
    else if (action === 'later') dismiss(false);
  });
}

function init() {
  // ?tgpromo in the URL forces the card, for testing
  if (new URLSearchParams(location.search).has('tgpromo')) { setTimeout(show, 500); return; }
  const state = countVisit(read());
  if (!eligible(state)) return;
  setTimeout(() => { if (!busy() && eligible(read())) show(); }, DELAY_MS);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
