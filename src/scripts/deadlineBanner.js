// ── Home's trade-deadline banner ─────────────────────────────────
// A countdown linking to Trades, from July 1 until the deadline passes.
// Dates come from tradeSeason.js, so it starts and stops with the Trades
// page's own countdown. Hidden during a lockout: no major-league trades
// can happen then, and the Hardball banner has the story.
//
// ?asOf=YYYY-MM-DD previews another day.
import { TEAM_NICK } from './config.js';
import { loadHardball, localDate } from './season.js';
import { tradeView, deadlineProgress, countdown, deadlineDay, deadlineTime } from './tradeSeason.js';
import { $ } from './utils.js';

const asOfParam = new URLSearchParams(location.search).get('asOf');
const PREVIEW = /^\d{4}-\d{2}-\d{2}$/.test(asOfParam ?? '') ? new Date(`${asOfParam}T12:00:00`) : null;
const today = () => PREVIEW ?? new Date();

function render(deadlines) {
  const now = today();
  const { mode, deadline } = tradeView(now, { deadlines });
  const el = $('deadlineBanner');
  el.hidden = mode !== 'deadline';
  if (el.hidden) return;

  const left = countdown(now, deadline);
  // An announced deadline under a day out counts hours, not days
  const hours = left?.unit.startsWith('h');
  $('deadlineBannerTop').textContent = !left ? 'Due' : left.pre ? 'About' : hours ? 'Only' : 'Just';
  $('deadlineBannerNum').textContent = !left ? '⚾' : hours && left.num === '0' ? '<1' : left.num;
  $('deadlineBannerSub').textContent = !left ? 'any day' : hours ? (left.num <= 1 ? 'hour left' : 'hours left') : (left.num === '1' ? 'day left' : 'days left');
  $('deadlineBannerKicker').textContent = `${deadline.year} trade deadline`;
  $('deadlineBannerText').textContent = !left ? 'The trade deadline is due any day'
    : deadline.estimated ? `Trades are expected to close around ${deadlineDay(deadline)}`
    : `Trades close ${deadlineDay(deadline, { weekday: 'long', month: 'long', day: 'numeric' })} at ${deadlineTime(deadline)}`;
  $('deadlineBannerFill').style.width = `${deadlineProgress(now, deadline).toFixed(1)}%`;
  $('deadlineBannerEnd').textContent = deadlineDay(deadline, { month: 'short', day: 'numeric' });
  $('deadlineBannerCount').textContent = `Who could the ${TEAM_NICK} add?`;
}

async function init() {
  // Every deadline falls in July or early August; skip the fetches otherwise
  if (![6, 7].includes(today().getMonth())) return;
  const [trades, hardball] = await Promise.all([
    fetch(`${import.meta.env.BASE_URL}trades.json`).then(r => r.ok ? r.json() : null).catch(() => null),
    loadHardball().catch(() => null),
  ]);
  const status = hardball?.status;
  if (status?.code === 'lockout' && (!status.since || status.since <= localDate(today()))) return;
  render(trades?.deadlines);
  // Keep an open tab counting, and take the banner down on time
  if (!PREVIEW) setInterval(() => render(trades?.deadlines), 60e3);
}

init();
