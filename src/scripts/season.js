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
        ...(k.bannerLabel ? { banner: k.bannerLabel } : {}),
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

// <html data-lockout> while status.code is lockout or expired: Hardball
// takes Schedule's place in the phone tab bar (Layout.astro reads the
// last answer early)
const LOCKOUT_KEY = 'fb_lockout';
function applyLockout(on) {
  document.documentElement.toggleAttribute('data-lockout', on);
  try { localStorage.setItem(LOCKOUT_KEY, on ? '1' : '0'); } catch { /* storage blocked */ }
}


// Home's banner: the status headline and the next key date
// ── Home's Hardball banner ──
// A scoreboard-style strip: a big day counter on the left, an
// "MLB • Lockout" kicker and the status headline, and a mini timeline of
// the big labor stops (first and last bargaining sessions, the lockout,
// the Winter Meetings, spring games, Opening Day) with a "today" marker,
// plus a meter against the longest stoppage ever.
const KICKER = { lockout: 'Lockout', expired: 'CBA Expired' };

/** The banner's kicker word after "MLB •" for a status code */
export function bannerTag(code) {
  return KICKER[code] ?? 'Labor Watch';
}

// Eastern, like the key dates themselves
const shortDate = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/New_York' });

/**
 * Milestones for the banner's timeline: key dates tagged hardball (Winter
 * Meetings, spring games, Opening Day), hardball.json events marked
 * `banner` (big bargaining sessions; the value is the short label), and
 * the stoppage's start. [{ at, label, past }], oldest first, at most six.
 */
export function bannerMilestones(data, now = new Date()) {
  const items = (data?.timeline ?? [])
    .filter(t => (t.key || t.banner) && t.date)
    .map(t => ({ at: keyDateTime(t), label: typeof t.banner === 'string' ? t.banner : t.title, off: t.off, keep: !!t.banner }));
  const st = data?.status ?? {};
  if (st.since && ['expired', 'lockout'].includes(st.code)) {
    const at = new Date(st.since);
    if (!Number.isNaN(at.getTime())) items.push({ at, label: st.code === 'lockout' ? 'Lockout' : 'CBA expires' });
  }
  // Stops within two days of each other (CBA expiry at midnight, the
  // lockout a minute later) say the same thing: keep the later. Hand-picked
  // `banner` events always stay.
  const sorted = items.filter(m => !Number.isNaN(m.at.getTime())).sort((a, b) => a.at - b.at);
  return sorted
    .filter((m, i) => m.keep || !(sorted[i + 1] && sorted[i + 1].at - m.at < 2 * DAY))
    .slice(-6)
    .map(({ keep, ...m }) => ({ ...m, past: m.at <= now }));
}

function renderTrack(el, milestones, now) {
  if (!el || milestones.length < 2) return;
  // Stops sit evenly spaced (months of talks and a few winter weeks would
  // otherwise bunch up); "today" slides between its two neighbours by time
  const last = milestones.length - 1;
  const pos = t => {
    const i = milestones.findIndex(m => m.at.getTime() > t);
    if (i === 0) return 0;
    if (i === -1) return 100;
    const a = milestones[i - 1].at.getTime();
    const frac = (t - a) / (milestones[i].at.getTime() - a || 1);
    return ((i - 1 + frac) / last) * 100;
  };
  const today = pos(now.getTime());
  el.innerHTML = `<span class="hb2-rail"></span>
    <span class="hb2-fill" style="width:${today.toFixed(1)}%"></span>
    ${milestones.map((m, i) => `<span class="hb2-stop${m.past ? ' hb2-stop--past' : ''}${m.off ? ' hb2-stop--off' : ''}${i % 2 ? ' hb2-stop--low' : ''}${i === 0 ? ' hb2-stop--first' : ''}${i === milestones.length - 1 ? ' hb2-stop--last' : ''}" style="left:${pos(m.at.getTime()).toFixed(1)}%">
      <span class="hb2-stop-label"><b>${shortDate(m.at)}</b> ${m.label.replace(/[<>&]/g, '')}</span>
    </span>`).join('')}
    <span class="hb2-today" style="left:${today.toFixed(1)}%"><span>Today</span></span>`;
  el.hidden = false;
}

async function fillBanner() {
  const text = document.getElementById('hardballBannerText');
  if (!text) return;
  const data = await loadHardball();
  const now = new Date();
  text.textContent = data.status?.headline ?? text.textContent;
  const tag = document.getElementById('hardballBannerTag');
  if (tag) tag.textContent = bannerTag(data.status?.code);

  // The big number: days into the stoppage, or days to the next key date
  const clock = stoppageClock(data, now);
  const next = nextKeyDate(data, now);
  const num = document.getElementById('hardballBannerDay');
  const top = document.getElementById('hardballBannerDayLabel');
  const sub = document.getElementById('hardballBannerDaySub');
  if (num && clock?.started) {
    num.textContent = String(clock.days + 1);
    top.textContent = 'Day';
    sub.textContent = clock.label === 'Lockout' ? 'of the lockout' : 'without a deal';
  } else if (num && (clock || next)) {
    num.textContent = String(clock ? clock.days : next.days);
    top.textContent = 'Days to';
    sub.textContent = clock ? clock.label.toLowerCase() : next.item.title;
  }
  const count = document.getElementById('hardballBannerCount');
  if (count) count.textContent = next ? countdownText(next) : '';

  renderTrack(document.getElementById('hardballBannerTrack'), bannerMilestones(data, now), now);

  // Against the longest stoppage ever (1994–95), while one is on
  const meter = document.getElementById('hardballBannerMeter');
  const longest = [...(data.stoppages ?? [])].sort((a, b) => (b.days ?? 0) - (a.days ?? 0))[0];
  if (meter && clock?.started && longest?.days) {
    const pct = Math.min(100, ((clock.days + 1) / longest.days) * 100);
    meter.innerHTML = `<span class="hb2-meter-bar"><span style="width:${Math.max(1.5, pct).toFixed(1)}%"></span></span>
      <span class="hb2-meter-text">${clock.days + 1} of ${longest.days} days, the record (${longest.years})</span>`;
    meter.hidden = false;
  }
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
}).catch(() => applyLockout(false));

// Home's Postseason highlight: during October it points at the live
// bracket instead of last year's champion
(function postseasonHighlight() {
  const el = document.querySelector('.ps-highlight');
  if (!el || new Date().getMonth() !== 9) return;
  el.querySelector('.ps-highlight-kicker').textContent = 'Postseason · live now';
  const result = el.querySelector('.ps-highlight-result');
  const meta = el.querySelector('.ps-highlight-meta');
  meta.textContent = `Last champions: ${result.textContent}`;
  result.textContent = 'Bracket, scores and series';
}());
