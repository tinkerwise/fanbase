// ── Which view the Trades page shows (#16) ────────────────────────
// Trades follows the calendar, with no yearly edit needed:
//
//   deadline   July 1 to the trade deadline: countdown, deadline moves
//   recap      two weeks after it: what the team did
//   season     the rest of the season: every trade since Opening Day
//   offseason  after the postseason: trades since then, handing off to
//              Cleanup (#22)
//
// MLB sets the deadline each year. `deadlines` in public/trades.json holds
// the announced ones; a year that isn't there (or is mistyped) falls back
// to July 31, 6 p.m. ET, marked `estimated` so the page says "expected".
// Under the 2022-26 CBA MLB could pick any day from July 28 to August 3,
// so an estimated deadline isn't called passed until that window closes.
//
// No imports and no DOM, so Node can load it too.

export const RECAP_DAYS = 14;
const DAY = 24 * 3600 * 1000;

// July and August are always daylight time in the East
const eastern = (year, monthDay) => new Date(`${year}-${monthDay}T18:00:00-04:00`);

/**
 * `year`'s trade deadline: { year, at, closes, estimated, source }.
 * `closes` is when it has passed for certain: `at` itself once announced,
 * the end of MLB's window while it's an estimate.
 */
export function tradeDeadline(year, deadlines = {}) {
  const entry = deadlines?.[year];
  const at = new Date(entry?.time ?? NaN);
  if (!Number.isNaN(at.getTime()) && at.getUTCFullYear() === Number(year)) {
    return { year, at, closes: at, estimated: false, source: entry.source ?? null };
  }
  return { year, at: eastern(year, '07-31'), closes: eastern(year, '08-03'), estimated: true, source: null };
}

/**
 * The view for `now`. `offseason` is season.js's answer for the same day.
 * { mode, deadline }, where deadline is this year's, or next year's once
 * the season is over.
 */
export function tradeView(now, { deadlines, offseason = false } = {}) {
  const year = now.getFullYear();
  const deadline = tradeDeadline(year, deadlines);
  if (now >= new Date(year, 6, 1) && now < deadline.closes) return { mode: 'deadline', deadline };
  if (now >= deadline.closes && now - deadline.closes < RECAP_DAYS * DAY) return { mode: 'recap', deadline };
  if (!offseason) return { mode: 'season', deadline };
  return { mode: 'offseason', deadline: now > deadline.closes ? tradeDeadline(year + 1, deadlines) : deadline };
}

/** How far through the July 1 to deadline stretch `now` is, 0 to 100 */
export function deadlineProgress(now, deadline) {
  const start = new Date(deadline.year, 6, 1).getTime();
  return Math.min(100, Math.max(0, ((now - start) / (deadline.at - start)) * 100));
}

/**
 * Trades out of MLB's transaction log. The log has a row per player, and
 * lists some twice (once per team), each repeating the whole trade's
 * description, so rows sharing a date and description are one trade.
 * [{ date, description, players, acquired, dealt }], newest first, where
 * the last two are the players `teamId` got and gave up.
 */
export function groupTrades(transactions, teamId) {
  const trades = new Map();
  for (const t of transactions ?? []) {
    if (t.typeCode !== 'TR') continue;
    const date = (t.date || t.effectiveDate || '').slice(0, 10);
    const key = `${date}|${t.description}`;
    if (!trades.has(key)) trades.set(key, { date, description: t.description ?? '', players: [], acquired: [], dealt: [] });
    const trade = trades.get(key);
    const { id, fullName } = t.person ?? {};
    if (!id || !fullName || trade.players.some(p => p.id === id)) continue;
    const player = { id, name: fullName };
    trade.players.push(player);
    if (t.toTeam?.id === teamId) trade.acquired.push(player);
    else if (t.fromTeam?.id === teamId) trade.dealt.push(player);
  }
  return [...trades.values()].sort((a, b) => b.date.localeCompare(a.date));
}
