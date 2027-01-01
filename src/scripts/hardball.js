// ── Hardball page (#20) ───────────────────────────────────────────
// The one-page MLB/MLBPA labor explainer. Everything comes from
// public/hardball.json (hand-curated, every position sourced and dated):
// this file renders status, issues, timeline, basics and news;
// hardballExplore.js renders the interactive parts (career stages,
// arguments, numbers, voices, costs, your view); hardballNav.js makes
// the sections collapsible. League-wide only, so it works before a team
// is picked.
import './theme.js';
import { esc, safeUrl, renderNewsThumbCard, cleanFeedText, extractThumbnail, storyByline, mixSources } from './utils.js';
import { fetchFeedItems } from './feedSources.js';
import { orgMark } from './orgMarks.js';
import { loadHardball, nextKeyDate, countdownText, stoppageClock, localDate } from './season.js';
import { initExplorer } from './hardballExplore.js';
import { initNav } from './hardballNav.js';
import { initTake } from './hardballTake.js';
import { initSpotlight } from './hardballSpotlight.js';

const STATUS = {
  talks: { label: 'Negotiating', tone: 'talks' },
  expired: { label: 'CBA expired', tone: 'warn' },
  lockout: { label: 'Lockout', tone: 'stop' },
  tentative: { label: 'Tentative deal', tone: 'deal' },
  ratified: { label: 'Deal ratified', tone: 'deal' },
};
// Stories about the labor fight, not every mention of "cap" or "union"
const LABOR_RE = /\b(CBA|collective[- ]bargaining|labor (talks|deal|negotiations?|dispute|war|fight|battle)|lockout|work stoppage|MLBPA|players'? (union|association)|salary cap|salary floor|competitive integrity tax|revenue sharing|Bruce Meyer|bargaining)\b/i;
const MAX_NEWS = 12;
const STALE_DAYS = 21;

const $ = id => document.getElementById(id);

// "2026-05-28" → "May 28, 2026" (dates are calendar days, not instants)
function formatDate(iso, { year = true } = {}) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(year ? { year: 'numeric' } : {}) });
}

function sourceLinks(sources = []) {
  return sources
    .filter(s => safeUrl(s.url))
    .map(s => `<a href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener">${esc(s.label)}</a>`)
    .join(' · ');
}

const pad = n => String(n).padStart(2, '0');

// Issue names in lists, and a small icon for each
export const ISSUE_ICONS = {
  'salary-cap': '<path d="M4 4h16M12 20V9M8 13l4-4 4 4"/>',
  'revenue-sharing': '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
  'free-agency': '<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>',
  'early-career-pay': '<path d="M12 3v18M16.5 7H10a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6H7"/>',
  draft: '<path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',
  'luxury-tax': '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  schedule: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  rosters: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
};
export const GAP = { apart: 'Apart', partial: 'Partial', overlap: 'Overlap', agreed: 'Agreed' };
export const issueIcon = id => `<svg class="hbs-iic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ISSUE_ICONS[id] ?? '<circle cx="12" cy="12" r="4"/>'}</svg>`;
const shortName = i => i.short ?? i.title;
const tick = u => `<span class="hbs-tick" data-tick="${esc(u)}">✓</span>`;

function renderStatus(data) {
  const s = data.status ?? {};
  const meta = STATUS[s.code] ?? { label: 'Status', tone: 'talks' };
  const clock = stoppageClock(data);
  const next = clock ? null : nextKeyDate(data);
  $('hbStatus').innerHTML = `
    <div class="hb-status-top">
      <span class="hb-badge hb-badge--${meta.tone}">${esc(meta.label)}</span>
      ${next ? `<span class="hb-countdown">${esc(countdownText(next))}</span>` : ''}
    </div>
    <h2 class="hb-status-headline">${esc(s.headline ?? '')}${tick('now:status')}</h2>
    <p class="hb-status-summary">${esc(s.short ?? s.summary ?? '')}</p>
    ${s.short ? `<details class="hbs-more" data-unit="now:summary"><summary>Read the full summary${tick('now:summary')}</summary>
      <p class="hb-status-summary">${esc(s.summary ?? '')}</p></details>` : ''}
    <p class="hb-status-meta">As of ${esc(formatDate(s.asOf ?? data.lastUpdated))}${s.sources?.length ? ` · ${sourceLinks(s.sources)}` : ''}</p>`;
  $('hbStatus').dataset.unit = 'now:status';
  $('hbStatus').toggleAttribute('data-unit-auto', true);
  const stopped = ['lockout', 'expired'].includes(s.code);
  $('hbFrozen').innerHTML = stopped ? [
    ['Frozen', 'Signings and trades of major-league players'],
    ['Still on', 'Minor leagues (their own agreement)'],
    ['Next session', s.nextSession ?? 'Not announced'],
    ['Updated', formatDate(data.lastUpdated)],
  ].map(([k, v]) => `<div><b>${esc(k)}</b>${esc(v)}</div>`).join('') : '';
}

function renderSide(key, side, party) {
  return `<div class="hb-side hb-side--${key}">
    <div class="hb-side-name hb-side-name--mark" title="${esc(party?.full ?? '')}">${orgMark(key, { size: 'md' }) || esc(party?.name ?? key.toUpperCase())}</div>
    <p class="hbs-side-short">${esc(side?.short ?? side?.position ?? 'No position reported yet.')}</p>
    ${side?.short ? `<details class="hbs-more hbs-more--sm"><summary>Full position</summary>
      <p class="hb-side-position">${esc(side.position)}</p>
      ${side?.date ? `<p class="hb-side-source">Reported ${esc(formatDate(side.date))}${side.sources?.length ? ` · ${sourceLinks(side.sources)}` : ''}</p>` : ''}
    </details>` : ''}
  </div>`;
}

// The Issues: folding rows, biggest first (the order in hardball.json),
// with a filter by how far apart the sides are and a "furthest apart" sort
function renderIssues(data) {
  const issues = data.issues ?? [];
  $('hbIssues').innerHTML = issues.map(issue => `
    <article class="hbs-issue" id="issue-${esc(issue.id)}" data-gap="${esc(issue.gap ?? '')}" data-unit="issues:${esc(issue.id)}">
      <button type="button" class="hbs-issue-btn" aria-expanded="false" aria-controls="issue-${esc(issue.id)}-b">
        <span class="hbs-issue-t">${issueIcon(issue.id)}${esc(issue.title)}${tick(`issues:${issue.id}`)}</span>
        ${issue.tiedToCap ? '<span class="hbs-capflag">MLB: tied to a cap</span>' : '<span></span>'}
        ${issue.gap ? `<span class="hbs-pill hbs-g-${esc(issue.gap)}">${esc(GAP[issue.gap] ?? issue.gap)}</span>` : '<span></span>'}
        <span class="hbs-issue-s">${esc(issue.summary ?? '')}</span>
      </button>
      <div class="hbs-issue-b" id="issue-${esc(issue.id)}-b" hidden>
        <div class="hb-sides">
          ${renderSide('mlb', issue.mlb, data.parties?.mlb)}
          ${renderSide('mlbpa', issue.mlbpa, data.parties?.mlbpa)}
        </div>
        <div class="hb-issue-args" data-issue="${esc(issue.id)}"></div>
      </div>
    </article>`).join('');
  const gaps = [...new Set(issues.map(i => i.gap).filter(Boolean))];
  const order = ['apart', 'partial', 'overlap', 'agreed'];
  $('hbIssueFilter').innerHTML = [['all', 'All'], ...order.filter(g => gaps.includes(g)).map(g => [g, GAP[g]])]
    .map(([g, l]) => `<button type="button" class="hbs-chip" data-filter="${g}" aria-pressed="${g === 'all'}">${esc(l)}</button>`).join('');
  $('hbIssueFilter').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    $('hbIssueFilter').querySelectorAll('[data-filter]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    document.querySelectorAll('.hbs-issue').forEach(el => { el.hidden = b.dataset.filter !== 'all' && el.dataset.gap !== b.dataset.filter; });
  });
  document.querySelectorAll('[data-sort]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('[data-sort]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const ids = issues.map(i => i.id);
    const sorted = b.dataset.sort === 'gap'
      ? [...issues].sort((a, c) => order.indexOf(a.gap) - order.indexOf(c.gap) || ids.indexOf(a.id) - ids.indexOf(c.id))
      : issues;
    sorted.forEach(i => $('hbIssues').appendChild($(`issue-${i.id}`)));
  }));
  $('hbIssues').addEventListener('click', e => {
    const b = e.target.closest('.hbs-issue-btn');
    if (b) openIssue(b.closest('.hbs-issue'), b.getAttribute('aria-expanded') !== 'true');
  });
  $('hbRailIssues').innerHTML = issues.map(i => `<li><a href="#issue-${esc(i.id)}">${issueIcon(i.id)}<span>${esc(shortName(i))}</span></a></li>`).join('');
}

export function openIssue(el, open = true) {
  if (!el) return;
  const b = el.querySelector('.hbs-issue-btn');
  b.setAttribute('aria-expanded', String(open));
  el.querySelector('.hbs-issue-b').hidden = !open;
  if (open) el.dispatchEvent(new CustomEvent('hb:read', { bubbles: true, detail: el.dataset.unit }));
}

// At a glance: the stoppage clock, the next pressure points, the issue
// line score. Desktop shows it in the right rail; narrower screens above
// the chapters.
function renderGlance(data) {
  const clock = stoppageClock(data);
  const now = new Date();
  const stages = (data.ripple?.stages ?? []).filter(s => new Date(`${s.date}T00:00:00-05:00`) > now);
  const keys = (data.timeline ?? []).filter(t => t.key && !t.off && new Date(`${t.date}T12:00:00`) > now);
  const points = stages.length
    ? stages.map(s => [s.title, s.label])
    : keys.slice(0, 3).map(k => [k.title, formatDate(k.date, { year: false })]);
  const html = `
    ${clock ? `<div class="hbs-card hbs-clockcard"><div class="hb-clock" data-clock role="timer"></div></div>` : ''}
    ${points.length ? `<div class="hbs-card"><h3 class="hbs-card-h">Next pressure points</h3>${points.map(([t, d]) => `<div class="hbs-row"><span>${esc(t)}</span><span>${esc(d)}</span></div>`).join('')}</div>` : ''}
    <div class="hbs-card"><h3 class="hbs-card-h">Where the issues stand</h3><div class="hbs-ls">${(data.issues ?? []).map(i => `
      <a href="#issue-${esc(i.id)}">${issueIcon(i.id)}<span>${esc(shortName(i))}</span><em class="hbs-g-${esc(i.gap ?? '')}">${esc(GAP[i.gap] ?? '')}</em></a>`).join('')}</div></div>`;
  $('hbGlance').innerHTML = html;
  $('hbGlanceTop').innerHTML = html;
}

// The lockout clock (status.since) in every glance card: day count big,
// the running time under it
let clockTimer = null;
function startClock(data) {
  const els = document.querySelectorAll('[data-clock]');
  if (!els.length) return;
  const since = new Date(data.status.since);
  const label = `${data.status.code === 'lockout' ? 'Lockout' : 'CBA expired'} since ${since.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/New_York' })} ET`;
  const tick = () => {
    const c = stoppageClock(data);
    if (!c) return;
    const units = `${c.days}<small>d</small> ${pad(c.h)}<small>h</small> ${pad(c.m)}<small>m</small> ${pad(c.s)}<small>s</small>`;
    const html = c.started
      ? `<span class="hb-clock-label">${esc(c.label)}</span><span class="hbs-day">Day ${c.days + 1}</span><span class="hb-clock-time">${units}</span>`
      : `<span class="hb-clock-label">${esc(c.label)} begins in</span><span class="hb-clock-time">${units}</span>`;
    els.forEach(el => { el.innerHTML = html; el.setAttribute('aria-label', label); });
  };
  tick();
  clearInterval(clockTimer);
  clockTimer = setInterval(tick, 1000);
}

// Timeline: one horizontal strip of dots, oldest to newest, that scrolls
// sideways (swipe, trackpad, the arrow buttons or arrow keys). Upcoming key
// dates are hollow. Picking a dot shows its full entry and source in the
// panel under the strip; the page opens on the latest moment so far.
const MON = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
const shortDate = iso => `${MON[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}`;
const shortTitle = t => {
  if (t.short ?? t.banner) return t.short ?? t.banner;
  const s = t.title.split(/[;:]/)[0].trim();
  if (s.length <= 26) return s;
  let o = '';
  for (const w of s.split(' ')) { if (`${o} ${w}`.trim().length > 24) break; o = `${o} ${w}`.trim(); }
  return `${o}…`;
};
const TL_STEP = 104; // px between dots
const TL_PAD = 60; // px before the first dot and after the last
function renderTimeline(data) {
  const el = $('hbTimeline');
  const today = localDate();
  const items = [...(data.timeline ?? [])].sort((a, b) => a.date.localeCompare(b.date));
  if (!items.length) return;
  let prevYear = '';
  const marks = items.map((it, i) => {
    const x = TL_PAD + i * TL_STEP;
    const y = it.date.slice(0, 4);
    const year = y !== prevYear ? `<span class="hbs-ty" style="left:${x}px">${esc(y)}</span>` : '';
    prevYear = y;
    const cls = [it.date > today ? 'up' : '', /lockout/i.test(it.title) ? 'key' : '', it.off ? 'off' : ''].filter(Boolean).join(' ');
    return `${year}<button type="button" class="hbs-dot ${cls}" style="left:${x}px" data-k="${i}" aria-pressed="false" aria-label="${esc(`${formatDate(it.date)}: ${it.title}`)}"><i></i></button>
      <span class="hbs-dl" style="left:${x}px"><b>${esc(shortDate(it.date))}</b>${esc(shortTitle(it))}${it.note ? ` (${esc(it.note.toLowerCase())})` : ''}</span>`;
  }).join('');
  const nowAt = items.reduce((n, it, i) => (it.date <= today ? i : n), 0);
  const nowX = TL_PAD + (nowAt + 0.5) * TL_STEP;
  el.innerHTML = `
    <div class="hbs-tl">
      <button type="button" class="hbs-tl-arrow" data-dir="-1" aria-label="Scroll timeline back">‹</button>
      <div class="hbs-tl-scroll">
        <div class="hbs-tl-track" style="width:${TL_PAD * 2 + (items.length - 1) * TL_STEP}px">
          ${nowAt < items.length - 1 ? `<span class="hbs-tl-now" style="left:${nowX}px">Today</span>` : ''}
          ${marks}
        </div>
      </div>
      <button type="button" class="hbs-tl-arrow" data-dir="1" aria-label="Scroll timeline forward">›</button>
    </div>
    <div class="hbs-tl-detail" aria-live="polite"></div>`;
  const scroller = el.querySelector('.hbs-tl-scroll');
  const detail = el.querySelector('.hbs-tl-detail');
  const dots = [...el.querySelectorAll('.hbs-dot')];
  const arrows = [...el.querySelectorAll('.hbs-tl-arrow')];
  const center = (b, smooth) => {
    const left = b.offsetLeft - scroller.clientWidth / 2;
    scroller.scrollTo({ left, behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' });
  };
  const select = (i, { smooth = true, focus = false } = {}) => {
    const it = items[i];
    dots.forEach((d, j) => d.setAttribute('aria-pressed', String(j === i)));
    const tag = it.note ? ` <span class="hb-event-tag hb-event-tag--note">${esc(it.note)}</span>` : (it.date > today ? ' <span class="hb-event-tag">Upcoming</span>' : '');
    detail.innerHTML = `<div class="hbs-tl-dnav"><time>${esc(formatDate(it.date))}</time><span>${i + 1} of ${items.length}</span></div>
      <b>${esc(it.title)}${tag}</b>${it.detail ? `<p>${esc(it.detail)}</p>` : ''}${it.source && safeUrl(it.source.url) ? `<a href="${esc(safeUrl(it.source.url))}" target="_blank" rel="noopener">${esc(it.source.label)}</a>` : ''}`;
    center(dots[i], smooth);
    if (focus) dots[i].focus({ preventScroll: true });
  };
  const edges = () => {
    const max = scroller.scrollWidth - scroller.clientWidth;
    arrows[0].disabled = scroller.scrollLeft <= 2;
    arrows[1].disabled = scroller.scrollLeft >= max - 2;
    el.querySelector('.hbs-tl').classList.toggle('at-start', arrows[0].disabled);
    el.querySelector('.hbs-tl').classList.toggle('at-end', arrows[1].disabled);
  };
  dots.forEach((b, i) => {
    b.addEventListener('click', () => select(i));
    b.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowLeft: -1, Home: -items.length, End: items.length }[e.key];
      if (d == null) return;
      e.preventDefault();
      select(Math.min(items.length - 1, Math.max(0, i + d)), { focus: true });
    });
  });
  arrows.forEach(a => a.addEventListener('click', () => {
    scroller.scrollBy({ left: Number(a.dataset.dir) * scroller.clientWidth * 0.8, behavior: 'smooth' });
  }));
  scroller.addEventListener('scroll', edges, { passive: true });
  new ResizeObserver(edges).observe(scroller);
  // The chapter may be folded at first; center the latest moment when the
  // strip first has a width
  let placed = false;
  const place = () => {
    if (placed || !scroller.clientWidth) return;
    placed = true;
    select(nowAt, { smooth: false });
    edges();
  };
  place();
  new ResizeObserver(place).observe(scroller);
}

function renderExplainer(data) {
  const refs = data.refs ?? {};
  $('hbExplainer').innerHTML = (data.explainer ?? []).map((e, n) => {
    const src = sourceLinks((e.sources ?? []).map(k => refs[k]).filter(Boolean));
    return `
    <details class="hb-faq" data-unit="basics:faq${n}">
      <summary>${esc(e.q)}${tick(`basics:faq${n}`)}</summary>
      <p>${esc(e.a)}</p>
      ${src ? `<p class="hb-faq-src">Source: ${src}</p>` : ''}
    </details>`;
  }).join('');
  $('hbFaqFilter')?.addEventListener('input', ev => {
    const q = ev.target.value.trim().toLowerCase();
    $('hbExplainer').querySelectorAll('.hb-faq').forEach(d => {
      const m = !q || d.textContent.toLowerCase().includes(q);
      d.hidden = !m;
    });
  });
}

// One Socratic question per chapter (data.think), and each chapter's
// one-line summary for when it's folded
function renderChapterText(data) {
  document.querySelectorAll('[data-think]').forEach(p => {
    const q = data.think?.[p.dataset.think];
    if (q) { p.innerHTML = `<b>Consider This:</b><span>${esc(q)}</span>`; p.hidden = false; }
  });
  const issues = data.issues ?? [];
  const apart = issues.filter(i => i.gap === 'apart').length;
  const clock = stoppageClock(data);
  const sub = {
    now: clock?.started ? `Day ${clock.days + 1} of the ${clock.label === 'Lockout' ? 'lockout' : 'stoppage'}. ${data.status?.nextSession ? `Next session: ${data.status.nextSession.charAt(0).toLowerCase() + data.status.nextSession.slice(1)}.` : ''}` : (data.status?.headline ?? ''),
    issues: `${issues.length} issues: ${apart} apart, ${issues.length - apart} with some movement. Plus who's saying what.`,
    numbers: 'Payrolls against the proposed cap and floor, when fans can expect a title, what players make, and the 50-50 question.',
    stakes: 'When pressure builds, every work stoppage since 1972, and how past fights compare with this one.',
    basics: `How a player's pay works, and ${data.explainer?.length ?? 0} plain-English answers.`,
    lawmakers: 'What elected officials are saying, and what they could actually do about it.',
    take: `${data.take?.length ?? 0} statements, where your answers lean, and the case you may not have heard.`,
    timeline: `${data.timeline?.length ?? 0} moments from the 2021 lockout to what's next.`,
  };
  document.querySelectorAll('[data-sub]').forEach(s => { s.textContent = sub[s.dataset.sub] ?? ''; });
}

// X posts with video (data.videos), each embedded with X's own widget in
// its section (data-video-section). The blockquote is a readable link on
// its own; widgets.js turns it into the player, and loads only when an
// embed nears the screen. data-dnt asks X not to use the visit for
// personalization.
const X_WIDGETS = 'https://platform.twitter.com/widgets.js';
function loadXWidgets() {
  if (document.querySelector(`script[src="${X_WIDGETS}"]`)) return;
  const s = document.createElement('script');
  s.src = X_WIDGETS;
  s.async = true;
  s.charset = 'utf-8';
  document.head.append(s);
}

function videoHtml(v, theme) {
  const url = safeUrl(v.url);
  return `
    <h3 class="hx-subhead">Watch: ${esc(v.title)}</h3>
    ${v.blurb ? `<p class="hb-section-sub">${esc(v.blurb)}</p>` : ''}
    <div class="hb-video-embed">
      <blockquote class="twitter-tweet" data-dnt="true" data-theme="${theme}" data-align="center">
        <p>${esc(v.title)}</p>
        &mdash; ${esc(v.author)} (@${esc(v.handle)})
        <a href="${esc(url)}">${esc(formatDate(v.date))}</a>
      </blockquote>
    </div>
    <p class="hb-video-credit">Video posted by <a href="${esc(url)}" target="_blank" rel="noopener">${esc(v.author)} on X</a>${v.length ? ` (${esc(v.length)})` : ''}.${v.note ? ` ${esc(v.note)}` : ''}</p>`;
}

function renderVideos(data) {
  const theme = ['light', 'city-connect'].includes(document.documentElement.dataset.theme) ? 'light' : 'dark';
  const shown = [];
  document.querySelectorAll('[data-video-section]').forEach(wrap => {
    const list = (data.videos ?? []).filter(v =>
      v.section === wrap.dataset.videoSection && /^\d+$/.test(v.tweetId ?? '') && safeUrl(v.url));
    if (!list.length) return;
    wrap.innerHTML = list.map(v => videoHtml(v, theme)).join('');
    wrap.hidden = false;
    shown.push(wrap);
  });
  if (!shown.length) return;
  if (!('IntersectionObserver' in window)) { loadXWidgets(); return; }
  const io = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) { io.disconnect(); loadXWidgets(); }
  }, { rootMargin: '600px 0px' });
  shown.forEach(w => io.observe(w));
}

function renderFootnote(data) {
  const age = (Date.now() - new Date(`${data.lastUpdated}T12:00:00`)) / (24 * 3600 * 1000);
  const active = ['talks', 'expired', 'lockout', 'tentative'].includes(data.status?.code);
  $('hbFootnote').innerHTML =
    `Positions are summarized as each side stated or proposed them, with sources; Fanbase doesn't take a side. Last updated ${esc(formatDate(data.lastUpdated))}.` +
    (active && age > STALE_DAYS ? ' <strong>This summary may be out of date: check the news for the latest.</strong>' : '');
}

async function loadNews(data) {
  const wrap = $('hbNews');
  try {
    const feeds = await fetch(`${import.meta.env.BASE_URL}feeds.json`).then(r => r.json());
    // teamFeed entries belong to the active team (feedSources.js), and this page is league-wide
    const sources = [...feeds.filter(f => f.teamId === 0 && !f.teamFeed), ...(data.newsSources ?? [])];
    const results = await Promise.allSettled(sources.map(async source => ({ source, data: await fetchFeedItems(source) })));
    const seen = new Set();
    const stories = [];
    for (const r of results) {
      if (r.status !== 'fulfilled') continue;
      for (const item of r.value.data.items ?? []) {
        const { title, sourceName } = storyByline(r.value.source, item.title);
        const link = safeUrl(item.link);
        if (!link || seen.has(link) || !LABOR_RE.test(`${title} ${cleanFeedText(item.description ?? '')}`)) continue;
        seen.add(link);
        stories.push({ title, link, pubDate: item.pubDate, sourceName, thumbnail: extractThumbnail(item) });
      }
    }
    wrap.innerHTML = stories.length
      ? mixSources(stories, MAX_NEWS).map(renderNewsThumbCard).join('')
      : '<span class="sidebar-msg">No labor stories in the feeds right now.</span>';
  } catch {
    wrap.innerHTML = '<span class="sidebar-msg">News is unavailable right now.</span>';
  }
}

async function init() {
  let data;
  try {
    data = await loadHardball();
  } catch {
    $('hbStatus').innerHTML = '<span class="sidebar-msg">Hardball is unavailable right now.</span>';
    initNav();
    return;
  }
  const parts = [renderStatus, renderIssues, renderGlance, renderExplainer, renderChapterText, renderVideos, renderFootnote, initExplorer, initTake, initSpotlight];
  for (const part of parts) {
    try { part(data); } catch (err) { console.error('Hardball:', part.name, err); }
  }
  if (stoppageClock(data)) startClock(data);
  const nav = initNav();
  // The timeline measures its width, so draw it once its chapter can show
  try { renderTimeline(data); } catch (err) { console.error('Hardball: timeline', err); }
  nav.reveal(location.hash);
  loadNews(data);
}

init();
