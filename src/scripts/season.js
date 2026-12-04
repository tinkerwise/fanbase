// ── Season phase and Hardball's prominence (#20) ──────────────────
// Hardball, the labor page, is surfaced in the offseason (from the end of
// the postseason to Opening Day, per MLB's season dates) and whenever
// public/hardball.json says the CBA has expired or there's a lockout;
// hardball.json's `visibility` can force it on or off. "Surfaced" means
// <html data-hardball>, which shows the [data-offseason-only] nav entries
// and Home's banner (style.css). The answer is cached in localStorage so
// Layout.astro's head script can apply it before first paint next time.
// Cleanup (#22), the offseason free-agency page, follows the calendar
// alone: <html data-offseason> shows its [data-cleanup-only] nav entries.
// Every page loads this (Layout.astro). MLB's season dates come from
// seasonDates.js, which caches them and re-checks once a week.
import { keyDatesFor, keyDateNote, isOff } from './keyDates.js';
import { loadSeasonDates } from './seasonDates.js';

const PROMINENT_KEY = 'fb_hardball';
const OFFSEASON_KEY = 'fb_offseason';
const DAY = 24 * 3600 * 1000;

let hardballLoad = null;

/**
 * public/hardball.json, fetched once per page, with its timeline joined by
 * the key dates tagged `hardball` in key-dates.json (#42): CBA expiry,
 * spring training, Opening Day. Those come in as `key` items, which count
 * down, carrying `note` ('Canceled', 'Postponed') and `off` when
 * they won't happen on their date.
 */
export function loadHardball() {
  hardballLoad ??= Promise.all([
    fetch(`${import.meta.env.BASE_URL}hardball.json`)
      .then(r => (r.ok ? r.json() : Promise.reject(new Error(`hardball.json ${r.status}`)))),
    keyDatesFor('hardball'),
  ]).then(([data, keys]) => ({
    ...data,
    timeline: [
      ...(data.timeline ?? []),
      ...keys.filter(k => k.date).map(k => ({
        date: k.date,
        ...(k.time ? { time: k.time } : {}),
        key: true,
        title: k.title,
        detail: k.hardballDetail ?? k.detail,
        source: k.hardballSource ?? k.source,
        note: keyDateNote(k),
        off: isOff(k),
      })),
    ],
  }));
  return hardballLoad;
}

// Opening Day and the last day of the postseason for `year`
async function seasonDates(year) {
  const s = await loadSeasonDates(year);
  if (!s?.regularSeasonStartDate || !s?.postSeasonEndDate) throw new Error('No season dates');
  return { year, start: s.regularSeasonStartDate, end: s.postSeasonEndDate };
}

/** YYYY-MM-DD for `now` in local time (toISOString is UTC, a day ahead on US evenings) */
export function localDate(now = new Date()) {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function addDay(iso, days) {
  const [y, m, d] = iso.split('-').map(Number);
  return localDate(new Date(y, m - 1, d + days));
}

/**
 * The offseason `now` falls in, or the one coming up: { start, end, season }
 * where start is the day after the postseason, end is Opening Day, and
 * season is the year that just finished (2026 for the 2026-27 offseason).
 */
export async function offseasonWindow(now = new Date()) {
  const today = localDate(now);
  const year = now.getFullYear();
  try {
    const cur = await seasonDates(year);
    if (today < cur.start) {
      const prev = await seasonDates(year - 1);
      return { start: addDay(prev.end, 1), end: cur.start, season: year - 1 };
    }
    const next = await seasonDates(year + 1).catch(() => null);
    return { start: addDay(cur.end, 1), end: next?.start ?? `${year + 1}-03-26`, season: year };
  } catch {
    const season = now.getMonth() >= 10 ? year : year - 1;
    return { start: `${season}-11-01`, end: `${season + 1}-03-26`, season };
  }
}

/** True between the end of the postseason and Opening Day */
export async function isOffseason(now = new Date()) {
  const today = localDate(now);
  try {
    const { start, end } = await seasonDates(now.getFullYear());
    return today < start || today > end;
  } catch {
    // Stats API unavailable: November through late March
    const m = now.getMonth();
    return m >= 10 || m <= 1 || (m === 2 && now.getDate() < 25);
  }
}

export async function isHardballProminent(now = new Date()) {
  let data = null;
  try { data = await loadHardball(); } catch { /* fall back to the calendar */ }
  if (data?.visibility === 'show') return true;
  if (data?.visibility === 'hide') return false;
  if (['expired', 'lockout'].includes(data?.status?.code)) return true;
  return isOffseason(now);
}

// Timeline dates are Eastern; December through mid-March is EST
function keyDateTime(item) {
  const month = Number(item.date.slice(5, 7));
  const offset = month >= 11 || month <= 3 ? '-05:00' : '-04:00';
  return new Date(`${item.date}T${item.time ?? '00:00'}:00${offset}`);
}

/** The next upcoming key date in hardball.json's timeline: { item, at, days } */
export function nextKeyDate(data, now = new Date()) {
  const upcoming = (data?.timeline ?? [])
    .filter(t => t.key && !t.off)
    .map(item => ({ item, at: keyDateTime(item) }))
    .filter(t => t.at > now)
    .sort((a, b) => a.at - b.at)[0];
  if (!upcoming) return null;
  return { ...upcoming, days: Math.ceil((upcoming.at - now) / DAY) };
}

/**
 * The work-stoppage clock: status.since (an ISO instant with offset, e.g.
 * "2026-12-02T00:01:00-05:00") on an expired or lockout status. Before that
 * instant it counts down to it; after, it counts up. Returns null if unset.
 * { started, ms, label, days, h, m, s }
 */
export function stoppageClock(data, now = new Date()) {
  const st = data?.status ?? {};
  if (!st.since || !['expired', 'lockout'].includes(st.code)) return null;
  const at = new Date(st.since);
  if (Number.isNaN(at.getTime())) return null;
  const label = st.code === 'lockout' ? 'Lockout' : 'CBA expired';
  const ms = Math.abs(now - at);
  return {
    started: now >= at, ms, label,
    days: Math.floor(ms / DAY),
    h: Math.floor(ms / 3600000) % 24,
    m: Math.floor(ms / 60000) % 60,
    s: Math.floor(ms / 1000) % 60,
  };
}

/** Short form for Home's banner: "Day 3 of the lockout" */
export function stoppageDayText(clock) {
  if (!clock) return '';
  if (!clock.started) return `${clock.label} begins in ${clock.days ? `${clock.days}d ` : ''}${clock.h}h ${clock.m}m`;
  return clock.label === 'Lockout' ? `Day ${clock.days + 1} of the lockout` : `Day ${clock.days + 1} without a CBA`;
}

export function countdownText(next) {
  if (!next) return '';
  if (next.days <= 1) return `${next.item.title} today`;
  return `${next.item.title} in ${next.days} days`;
}

function apply(on) {
  document.documentElement.toggleAttribute('data-hardball', on);
  try { localStorage.setItem(PROMINENT_KEY, on ? '1' : '0'); } catch { /* storage blocked */ }
}

// <html data-lockout> while status.code is lockout or expired: Home's
// lockout desk replaces the banner, and Hardball takes Schedule's place
// in the phone tab bar (Layout.astro reads the last answer early)
const LOCKOUT_KEY = 'fb_lockout';
function applyLockout(on) {
  document.documentElement.toggleAttribute('data-lockout', on);
  try { localStorage.setItem(LOCKOUT_KEY, on ? '1' : '0'); } catch { /* storage blocked */ }
}

const GAP_LABEL = { apart: 'Apart', partial: 'Partial', overlap: 'Overlap', agreed: 'Agreed' };
const FOLD_KEY = 'fb_lockout_desk_folded';
const MONTHS = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
const deskDate = iso => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}`;
const escText = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Home's lockout desk. Folding is remembered until hardball.json's
// lastUpdated changes, so a new development always reopens it.
async function fillDesk() {
  const desk = document.getElementById('lockoutDesk');
  if (!desk) return;
  const data = await loadHardball();
  const clock = stoppageClock(data);
  const $d = id => document.getElementById(id);
  if (clock) {
    $d('lockoutDeskLabel').textContent = clock.started ? clock.label : `${clock.label} in`;
    $d('lockoutDeskDay').textContent = clock.started ? String(clock.days + 1) : String(clock.days);
    desk.querySelector('.ld-u').textContent = clock.started ? 'day' : 'days';
  }
  $d('lockoutDeskHead').textContent = data.status?.headline ?? 'The MLB lockout';
  $d('lockoutDeskSum').textContent = data.status?.short ?? data.status?.summary ?? '';
  const today = localDate();
  const latest = [...(data.timeline ?? [])].filter(t => !t.key && t.date <= today).sort((a, b) => b.date.localeCompare(a.date))[0];
  if (latest) $d('lockoutDeskLatest').innerHTML = `<time datetime="${escText(latest.date)}">${escText(deskDate(latest.date))}</time> · ${escText(latest.title)}`;
  $d('lockoutDeskIssues').innerHTML = (data.issues ?? []).map(i =>
    `<li><a href="${import.meta.env.BASE_URL}hardball/#issue-${escText(i.id)}">${escText(i.short ?? i.title)}</a><span class="ld-g ld-g--${escText(i.gap ?? '')}">${escText(GAP_LABEL[i.gap] ?? '')}</span></li>`).join('');
  $d('lockoutDeskSlim').textContent = clock?.started ? `${clock.label}, day ${clock.days + 1}: ${data.status?.headline ?? ''}` : (data.status?.headline ?? '');
  const btn = $d('lockoutDeskFold');
  const fold = on => {
    desk.classList.toggle('lockout-desk--folded', on);
    btn.textContent = on ? 'Expand' : 'Collapse';
    btn.setAttribute('aria-expanded', String(!on));
  };
  let folded = false;
  try { folded = localStorage.getItem(FOLD_KEY) === data.lastUpdated; } catch { /* storage blocked */ }
  fold(folded);
  btn.addEventListener('click', () => {
    const on = !desk.classList.contains('lockout-desk--folded');
    fold(on);
    try { if (on) localStorage.setItem(FOLD_KEY, data.lastUpdated ?? '1'); else localStorage.removeItem(FOLD_KEY); } catch { /* storage blocked */ }
  });
}

// Home's banner: the status headline and the next key date
async function fillBanner() {
  const text = document.getElementById('hardballBannerText');
  if (!text) return;
  const data = await loadHardball();
  text.textContent = data.status?.headline ?? text.textContent;
  const count = document.getElementById('hardballBannerCount');
  if (count) count.textContent = stoppageDayText(stoppageClock(data)) || countdownText(nextKeyDate(data));
}

isOffseason().then(on => {
  document.documentElement.toggleAttribute('data-offseason', on);
  try { localStorage.setItem(OFFSEASON_KEY, on ? '1' : '0'); } catch { /* storage blocked */ }
});
isHardballProminent().then(on => {
  apply(on);
  if (on) fillBanner().catch(() => { /* keep the static banner text */ });
});
loadHardball().then(data => {
  const stopped = ['lockout', 'expired'].includes(data?.status?.code);
  applyLockout(stopped);
  if (stopped) fillDesk().catch(err => console.error('Lockout desk:', err));
}).catch(() => applyLockout(false));
