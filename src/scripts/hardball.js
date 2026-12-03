// ── Hardball page (#20) ───────────────────────────────────────────
// The one-page MLB/MLBPA labor explainer. Everything comes from
// public/hardball.json (hand-curated, every position sourced and dated):
// this file renders status, issues, timeline, basics and news;
// hardballExplore.js renders the interactive parts (career stages,
// arguments, numbers, voices, costs, your view); hardballSections.js makes
// the sections collapsible. League-wide only, so it works before a team
// is picked.
import './theme.js';
import { esc, safeUrl, renderNewsThumbCard, cleanFeedText, extractThumbnail, storyByline, mixSources } from './utils.js';
import { fetchFeedItems } from './feedSources.js';
import { orgMark } from './orgMarks.js';
import { loadHardball, nextKeyDate, countdownText, stoppageClock } from './season.js';
import { initExplorer } from './hardballExplore.js';
import { initSections } from './hardballSections.js';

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

// The lockout clock (status.since): ticks every second, counting down to
// the start and then up from it.
const pad = n => String(n).padStart(2, '0');
function clockHtml(c) {
  const units = `${c.days}<small>d</small> ${pad(c.h)}<small>h</small> ${pad(c.m)}<small>m</small> ${pad(c.s)}<small>s</small>`;
  return c.started
    ? `<span class="hb-clock-label">${esc(c.label)}: day ${c.days + 1}</span><span class="hb-clock-time">${units}</span>`
    : `<span class="hb-clock-label">${esc(c.label)} begins in</span><span class="hb-clock-time">${units}</span>`;
}
let clockTimer = null;
function startClock(data) {
  const el = $('hbClock');
  if (!el) return;
  const since = new Date(data.status.since);
  el.setAttribute('aria-label', `${data.status.code === 'lockout' ? 'Lockout' : 'CBA expired'} since ${since.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/New_York' })} ET`);
  const tick = () => {
    const c = stoppageClock(data);
    if (c) el.innerHTML = clockHtml(c);
  };
  tick();
  clearInterval(clockTimer);
  clockTimer = setInterval(tick, 1000);
}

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
    ${clock ? `<div class="hb-clock" id="hbClock" role="timer"></div>` : ''}
    <h2 class="hb-status-headline">${esc(s.headline ?? '')}</h2>
    <p class="hb-status-summary">${esc(s.summary ?? '')}</p>
    <p class="hb-status-meta">As of ${esc(formatDate(s.asOf ?? data.lastUpdated))}${s.sources?.length ? ` · ${sourceLinks(s.sources)}` : ''}</p>`;
}

function renderSide(key, side, party) {
  return `<div class="hb-side hb-side--${key}">
    <div class="hb-side-name hb-side-name--mark" title="${esc(party?.full ?? '')}">${orgMark(key, { size: 'md' }) || esc(party?.name ?? key.toUpperCase())}</div>
    <p class="hb-side-position">${esc(side?.position ?? 'No position reported yet.')}</p>
    ${side?.date ? `<p class="hb-side-source">Reported ${esc(formatDate(side.date))}${side.sources?.length ? ` · ${sourceLinks(side.sources)}` : ''}</p>` : ''}
  </div>`;
}

function renderIssues(data) {
  $('hbIssues').innerHTML = (data.issues ?? []).map(issue => `
    <article class="hb-issue" id="issue-${esc(issue.id)}">
      <header class="hb-issue-head">
        <h3 class="hb-issue-title">${esc(issue.title)}</h3>
        ${issue.status && issue.status !== 'open' ? `<span class="hb-issue-status">${esc(issue.status === 'agreed' ? 'Agreed' : issue.status)}</span>` : ''}
      </header>
      <p class="hb-issue-summary">${esc(issue.summary ?? '')}</p>
      <div class="hb-sides">
        ${renderSide('mlb', issue.mlb, data.parties?.mlb)}
        ${renderSide('mlbpa', issue.mlbpa, data.parties?.mlbpa)}
      </div>
      <div class="hb-issue-args" data-issue="${esc(issue.id)}"></div>
    </article>`).join('');
}

// Timeline: the latest few events and anything upcoming stay open; the
// rest collapse under "Earlier" so the page doesn't scroll forever.
const TIMELINE_RECENT = 4;
function renderTimeline(data) {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const items = [...(data.timeline ?? [])].sort((a, b) => a.date.localeCompare(b.date));
  const row = t => {
    const upcoming = t.date > today;
    // A key date that moved or was called off says so (key-dates.json, #42)
    const tag = t.note ? `<span class="hb-event-tag hb-event-tag--note">${esc(t.note)}</span>` : (upcoming ? '<span class="hb-event-tag">Upcoming</span>' : '');
    return `<li class="hb-event${upcoming ? ' hb-event--upcoming' : ''}${t.key ? ' hb-event--key' : ''}${t.off ? ' hb-event--off' : ''}">
      <time class="hb-event-date" datetime="${esc(t.date)}">${esc(formatDate(t.date))}</time>
      <div class="hb-event-body">
        <span class="hb-event-title">${esc(t.title)}${tag ? ` ${tag}` : ''}</span>
        ${t.detail ? `<span class="hb-event-detail">${esc(t.detail)}</span>` : ''}
        ${t.source && safeUrl(t.source.url) ? `<a class="hb-event-source" href="${esc(safeUrl(t.source.url))}" target="_blank" rel="noopener">${esc(t.source.label)}</a>` : ''}
      </div>
    </li>`;
  };
  const past = items.filter(t => t.date <= today);
  const upcoming = items.filter(t => t.date > today).slice(0, 3);
  const earlier = past.slice(0, Math.max(0, past.length - TIMELINE_RECENT));
  const recent = past.slice(-TIMELINE_RECENT);
  $('hbTimeline').innerHTML = `
    ${earlier.length ? `<details class="hb-timeline-earlier">
      <summary>Earlier: ${earlier.length} events since ${esc(formatDate(earlier[0].date))}</summary>
      <ol class="hb-timeline hb-timeline--compact">${earlier.map(row).join('')}</ol>
    </details>` : ''}
    <ol class="hb-timeline hb-timeline--compact">${recent.map(row).join('')}${upcoming.map(row).join('')}</ol>`;
}

// The three most recent developments, for "Where things stand"
function renderLatest(data) {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const items = [...(data.timeline ?? [])].filter(t => t.date <= today && !t.key).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  $('hbLatest').innerHTML = items.map(t => `
    <li class="hb-event">
      <time class="hb-event-date" datetime="${esc(t.date)}">${esc(formatDate(t.date))}</time>
      <div class="hb-event-body">
        <span class="hb-event-title">${esc(t.title)}</span>
        ${t.detail ? `<span class="hb-event-detail">${esc(t.detail)}</span>` : ''}
        ${t.source && safeUrl(t.source.url) ? `<a class="hb-event-source" href="${esc(safeUrl(t.source.url))}" target="_blank" rel="noopener">${esc(t.source.label)}</a>` : ''}
      </div>
    </li>`).join('') + `<li class="hb-latest-more"><a href="#timeline">Full timeline and news →</a></li>`;
}

function renderExplainer(data) {
  const refs = data.refs ?? {};
  $('hbExplainer').innerHTML = (data.explainer ?? []).map(e => {
    const src = sourceLinks((e.sources ?? []).map(k => refs[k]).filter(Boolean));
    return `
    <details class="hb-faq">
      <summary>${esc(e.q)}</summary>
      <p>${esc(e.a)}</p>
      ${src ? `<p class="hb-faq-src">Source: ${src}</p>` : ''}
    </details>`;
  }).join('');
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
    initSections();
    return;
  }
  renderStatus(data);
  if (stoppageClock(data)) startClock(data);
  renderIssues(data);
  renderLatest(data);
  renderTimeline(data);
  renderVideos(data);
  renderExplainer(data);
  renderFootnote(data);
  initExplorer(data);
  const sections = initSections();
  sections.reveal(location.hash);
  loadNews(data);
}

init();
