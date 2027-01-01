// ── Trades page ──────────────────────────────────────────────────
// The active team's confirmed trades, its names in the rumor mill, and its
// whole organization cross-checked against rumor text. What leads the page
// follows the calendar (tradeSeason.js, #16): a countdown in July, a recap
// after the deadline, then the season, then a hand-off to Cleanup.
// League-wide details (deadlines, reporters) come from public/trades.json.
//
// ?asOf=YYYY-MM-DD previews another day (last July, say). Rumors and
// rosters stay current: only the view and the trades follow it.
import './theme.js';
import { MLB, TEAM_ID, TEAM, TEAM_NICK, SEASON, STATS_SEASON } from './config.js';
import { mlbFetch } from './mlbBackup.js';
import { TEAM_CONFIG } from './teamConfig.js';
import { requireTeam } from './teamPicker.js';
import { loadFeedSources, fetchFeedItems } from './feedSources.js';
import { isOffseason, loadHardball, localDate, offseasonWindow } from './season.js';
import { loadSeasonDates } from './seasonDates.js';
import { tradeView, deadlineProgress, groupTrades } from './tradeSeason.js';
import { $, esc, safeUrl, cleanFeedText, extractThumbnail, renderNewsThumbCard, fetchOgImage, fetchPlayerIndex, savantUrl, teamLogoSrc, decodeHtmlEntities, mlbPlayerUrl } from './utils.js';

const BASE = import.meta.env.BASE_URL;
const asOfParam = new URLSearchParams(location.search).get('asOf');
const NOW = /^\d{4}-\d{2}-\d{2}$/.test(asOfParam ?? '') ? new Date(`${asOfParam}T12:00:00`) : new Date();
const TODAY = localDate(NOW);
const DAY = 864e5;

const ICONS = {
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  swap: '<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
  cleanup: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
};
const icon = name => `<svg class="trades-view-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

const eastern = (d, opts) => d.toLocaleDateString('en-US', { timeZone: 'America/New_York', ...opts });
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function deadlineDay(deadline, opts = { month: 'long', day: 'numeric' }) {
  return eastern(deadline.at, opts);
}

/** "2 days 5h", "5h 12m", or days alone while the date is only an estimate */
function countdown(deadline) {
  const ms = deadline.at - NOW;
  if (ms <= 0) return null;
  const days = Math.floor(ms / DAY);
  const hours = Math.floor((ms % DAY) / 36e5);
  if (deadline.estimated) {
    const about = Math.ceil(ms / DAY);
    return { pre: 'About ', num: String(about), unit: about === 1 ? ' day' : ' days' };
  }
  if (days) return { num: String(days), unit: `${days === 1 ? ' day' : ' days'} ${hours}h` };
  return { num: String(hours), unit: `h ${Math.floor((ms % 36e5) / 6e4)}m` };
}

// ── The lead panel ──
function renderView({ mode, deadline }) {
  const el = $('tdView');
  const panel = (iconName, kicker, title, text, extra = '') => `
    <div class="trades-view-head">${icon(iconName)}<span class="trades-view-kicker">${esc(kicker)}</span></div>
    <h2 class="trades-view-title">${esc(title)}</h2>
    ${text ? `<p class="trades-view-text">${esc(text)}</p>` : ''}
    ${extra}`;
  const views = {
    deadline() {
      const left = countdown(deadline);
      const pct = deadlineProgress(NOW, deadline).toFixed(1);
      return panel('clock', 'Deadline season',
        left ? `${deadline.estimated ? 'Expected around' : 'Trades close'} ${deadlineDay(deadline, { weekday: deadline.estimated ? undefined : 'long', month: 'long', day: 'numeric' })}` : 'The deadline is due any day',
        deadline.estimated
          ? `The exact ${deadline.year} date isn't confirmed here yet. MLB usually picks a day between July 28 and August 3.`
          : `Every team has until ${announcedTime(deadline).split(' at ')[1]} that day to make a trade.`,
        `${left ? `<p class="trades-view-count">${left.pre ?? ''}<b>${left.num}</b>${left.unit} to go</p>` : ''}
        <div class="trades-view-bar" aria-hidden="true"><span style="width:${pct}%"></span></div>
        <div class="trades-view-ends" aria-hidden="true"><span>Jul 1</span><span>${deadlineDay(deadline, { month: 'short', day: 'numeric' })}</span></div>`);
    },
    recap() {
      return panel('check', 'Deadline recap', `The ${deadline.year} deadline has passed`,
        `What the ${TEAM_NICK} did, June 1 through the deadline.`,
        '<div class="trades-view-stats" id="tdRecap"></div>');
    },
    season() {
      const past = NOW > deadline.closes;
      return panel('swap', `${deadline.year} season`, past ? 'After the deadline' : 'Next up: the trade deadline',
        past
          ? `The deadline was ${deadlineDay(deadline)}. Until the season ends, teams mostly add players through waivers and minor-league deals.`
          : `${deadline.estimated ? `Expected around ${deadlineDay(deadline)}` : `Set for ${announcedTime(deadline)}`}. The countdown starts here on July 1.`);
    },
    offseason() {
      return panel('cleanup', 'Offseason', 'Follow the offseason on Cleanup',
        'Free agents, signings, claims and trades around the league are all on the Cleanup page until Opening Day.',
        `<a class="trades-view-link" href="${BASE}cleanup/">Open Cleanup</a>`);
    },
  };
  el.dataset.mode = mode;
  el.innerHTML = views[mode]();
  el.hidden = false;
  $('tdTitle').textContent = mode === 'deadline' || mode === 'recap' ? `${deadline.year} Trade Deadline` : 'Trades';
}

function announcedTime(deadline) {
  const time = deadline.at.toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' });
  return `${deadlineDay(deadline)} at ${time.replace(':00', '').replace('AM', 'a.m.').replace('PM', 'p.m.')} ET`;
}

// During a lockout nobody on a 40-man roster can be traded, whatever the month
async function renderLabor() {
  const el = $('tdLabor');
  const data = await loadHardball().catch(() => null);
  if (data?.status?.code !== 'lockout' || NOW < new Date(data.status.since ?? 0)) return;
  el.dataset.tone = 'stop';
  el.innerHTML = `<strong>Lockout: major-league trades are frozen.</strong> They're on hold until there's a new CBA. <a href="${BASE}hardball/">Follow it on Hardball</a>.`;
  el.hidden = false;
}

// ── Team trades, straight from MLB's own transaction log (not the
// rumor mill below) ───────────────────────────────────────────────
// The stretch each view covers, and what to call it
async function movesWindow({ mode, deadline }) {
  if (mode === 'deadline') return { start: `${deadline.year}-06-01`, end: TODAY, head: 'Deadline Moves', empty: 'No trades made yet this deadline season' };
  if (mode === 'recap') {
    // Trades made at the buzzer can be filed the next day
    const end = localDate(new Date(deadline.closes.getTime() + DAY));
    return { start: `${deadline.year}-06-01`, end: end < TODAY ? end : TODAY, head: 'Deadline Moves', empty: `The ${TEAM_NICK} made no trades this deadline season` };
  }
  if (mode === 'season') {
    const dates = await loadSeasonDates(deadline.year).catch(() => null);
    return { start: dates?.regularSeasonStartDate ?? `${deadline.year}-03-25`, end: TODAY, head: 'Trades This Season', empty: 'No trades yet this season' };
  }
  const { start } = await offseasonWindow(NOW);
  return { start, end: TODAY, head: 'Trades This Offseason', empty: 'No trades yet this offseason' };
}

function tradeText(trade) {
  // Longest names first, so one player's name can't match inside another's
  const byName = new Map(trade.players.map(p => [esc(p.name), p]));
  const names = [...byName.keys()].sort((a, b) => b.length - a.length).map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const text = esc(trade.description);
  if (!names.length) return text;
  return text.replace(new RegExp(names.join('|'), 'g'), n =>
    `<a class="txn-player" href="${mlbPlayerUrl(byName.get(n).id)}" target="_blank" rel="noopener">${n}</a>`);
}

function renderRecap(trades) {
  const el = $('tdRecap');
  if (!el) return;
  const count = key => trades.reduce((n, t) => n + t[key].length, 0);
  const stat = (n, label) => `<div class="trades-view-stat"><b>${n}</b><span>${label}</span></div>`;
  el.innerHTML = stat(trades.length, trades.length === 1 ? 'trade' : 'trades')
    + stat(count('acquired'), 'players in') + stat(count('dealt'), 'players out');
}

async function loadTeamMoves(view) {
  const el = $('tdMoves');
  if (!el) return;
  try {
    const win = await movesWindow(view);
    $('tdMovesHead').textContent = win.head;
    const res = await mlbFetch(`${MLB}/transactions?teamId=${TEAM_ID}&startDate=${win.start}&endDate=${win.end}`);
    if (!res.ok) throw new Error(`transactions ${res.status}`);
    const trades = groupTrades((await res.json()).transactions, TEAM_ID);
    renderRecap(trades);

    if (!trades.length) {
      el.innerHTML = `<span class="sidebar-msg">${esc(win.empty)}</span>`;
      return;
    }

    el.innerHTML = `<div class="txn-list">${trades.map(t => {
      const day = new Date(`${t.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      return `<div class="txn-item">
        <span class="txn-date">${esc(day)}</span>
        <span class="txn-desc">${tradeText(t)}${tradeSides(t)}</span>
      </div>`;
    }).join('')}</div>`;
  } catch {
    el.innerHTML = '<span class="sidebar-msg">Unavailable</span>';
  }
}

function tradeSides(t) {
  if (!t.acquired.length && !t.dealt.length) return '';
  const side = (cls, label, players) => (players.length
    ? `<span class="trades-side trades-side--${cls}"><b>${label}</b> ${players.map(p => esc(p.name)).join(', ')}</span>` : '');
  return `<span class="trades-sides">${side('in', 'In', t.acquired)}${side('out', 'Out', t.dealt)}</span>`;
}

// ── Deadline info (date + countdown) ────────────────────────────
function loadDeadlineInfo({ deadline }) {
  const el = $('tdInfo');
  if (!el) return;
  const passed = NOW >= deadline.closes;
  // Rounded like the countdown panel
  const left = (deadline.at - NOW) / DAY;
  const days = deadline.estimated ? Math.ceil(left) : Math.floor(left);
  const line = passed ? 'The deadline has passed'
    : left <= 0 ? 'Due any day'
    : days < 1 ? 'Less than a day away'
    : `${deadline.estimated ? 'About ' : ''}${plural(days, 'day')} away`;
  const source = deadline.source ? safeUrl(deadline.source) : '';
  el.innerHTML = `
    <div class="event-game-card">
      <div class="event-game-date">${deadline.estimated
        ? `Around July 31, ${deadline.year}`
        : `${esc(deadlineDay(deadline))}, ${deadline.year}`}</div>
      <div class="event-countdown">${line}</div>
      <div class="event-history-meta">${deadline.estimated ? 'Expected date, not confirmed here yet' : `${esc(announcedTime(deadline).split(' at ')[1])}`}</div>
    </div>
    ${source ? `<a class="widget-link" href="${esc(source)}" target="_blank" rel="noopener">MLB's announcement ↗</a>` : ''}
    <a class="widget-link" href="https://www.mlb.com/trade-deadline" target="_blank" rel="noopener">MLB Trade Deadline hub ↗</a>
  `;
}

// ── Reporters to follow ───────────────────────────────────────────
function loadReportersToWatch(data) {
  const el = $('tdReporters');
  if (!el) return;
  const reporters = data.reporters ?? [];
  if (!reporters.length) {
    el.innerHTML = '<span class="sidebar-msg">Unavailable</span>';
    return;
  }
  el.innerHTML = reporters.map(r => `
    <a class="reporter-item" href="${esc(r.link)}" target="_blank" rel="noopener">
      <span class="reporter-name">${esc(r.name)}</span>
      <span class="reporter-outlet">${esc(r.outlet)}</span>
    </a>
  `).join('');
}

async function init() {
  // Without trades.json the calendar still works, on the usual date
  const [data, offseason] = await Promise.all([
    fetch(`${BASE}trades.json`).then(r => (r.ok ? r.json() : Promise.reject(new Error(`trades.json ${r.status}`)))).catch(() => ({})),
    isOffseason(NOW),
  ]);
  const view = tradeView(NOW, { deadlines: data.deadlines, offseason });
  renderView(view);
  loadDeadlineInfo(view);
  loadReportersToWatch(data);
  loadTeamMoves(view);
}

// ── On the Block — the team's names mentioned in trade rumors ────
// Headline/description text-matching only: this can't tell "being shopped"
// from "rumored trade target" from "reporter floated the idea," so it's
// framed honestly as mentions, not confirmed direction.
// Matches the team's nickname, plus its city where no other club shares it
// ("Baltimore" yes; "New York", "Chicago", "Los Angeles" no).
function teamMentionRe() {
  const cityShared = Object.values(TEAM_CONFIG).filter(t => t.city === TEAM.city).length > 1;
  const words = [TEAM.nick, ...(cityShared ? [] : [TEAM.city])]
    .map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp(`\\b(${words.join('|')})\\b`, 'i');
}

function findMentionedPlayers(text, playerIndex) {
  const lower = text.toLowerCase();
  return playerIndex.filter(p => lower.includes(p.fullName.toLowerCase()));
}

function renderMentionRow(entry) {
  const { player, count } = entry;
  return `<a class="mention-item" href="${savantUrl(player.id)}" target="_blank" rel="noopener"
      data-player-id="${player.id}" data-team-id="${player.teamId ?? ''}" data-player-name="${esc(player.fullName)}">
    ${player.teamId ? `<img class="event-team-logo" src="${teamLogoSrc(player.teamId, 16)}" alt="" width="16" height="16" loading="lazy">` : ''}
    <span class="mention-name">${esc(player.fullName)}</span>
    <span class="mention-count">${count} mention${count === 1 ? '' : 's'}</span>
  </a>`;
}

// ── Hover profile card — headshot, position, current stat line, and a
// Spotrac link for the contract situation. ──
const profileCache = new Map();
let profilePopoverEl = null;

function ensureProfilePopover() {
  if (!profilePopoverEl) {
    profilePopoverEl = document.createElement('div');
    profilePopoverEl.className = 'player-hover-card hidden';
    document.body.appendChild(profilePopoverEl);
  }
  return profilePopoverEl;
}

async function fetchPlayerProfile(playerId) {
  if (profileCache.has(playerId)) return profileCache.get(playerId);
  const promise = (async () => {
    const bioData = await mlbFetch(`${MLB}/people/${playerId}`).then(r => r.json()).catch(() => null);
    const person = bioData?.people?.[0] ?? null;
    const group = person?.primaryPosition?.type === 'Pitcher' ? 'pitching' : 'hitting';
    const statsData = await mlbFetch(`${MLB}/people/${playerId}/stats?stats=season&season=${STATS_SEASON}&group=${group}`).then(r => r.json()).catch(() => null);
    const stat = statsData?.stats?.[0]?.splits?.[0]?.stat ?? null;
    return { person, group, stat };
  })();
  profileCache.set(playerId, promise);
  return promise;
}

function renderProfileCard(playerName, profile) {
  if (!profile) {
    return `<div class="phc-header">
      <div class="phc-photo phc-photo--empty"></div>
      <div class="phc-id"><div class="phc-name">${esc(playerName)}</div><div class="phc-meta">Loading…</div></div>
    </div>`;
  }

  const { person, group, stat } = profile;
  const photoUrl = person
    ? `https://img.mlbstatic.com/mlb-photos/image/upload/d_people:generic:headshot:67:current.png/w_213,q_auto:best/v1/people/${person.id}/headshot/67/current`
    : '';
  const pos = person?.primaryPosition?.abbreviation ?? '';
  const teamName = person?.currentTeam?.name ?? '';
  const statLine = stat
    ? (group === 'hitting'
      ? `${stat.avg ?? '.---'}/${stat.obp ?? '.---'}/${stat.slg ?? '.---'}, ${stat.homeRuns ?? 0} HR`
      : `${stat.era ?? '-.--'} ERA, ${stat.strikeOuts ?? 0} K`)
    : `No ${STATS_SEASON} stats yet`;
  const contractHtml = `<a class="phc-contract-link" href="${esc(`https://www.spotrac.com/search?q=${encodeURIComponent(playerName)}`)}" target="_blank" rel="noopener">Contract details on Spotrac ↗</a>`;

  return `
    <div class="phc-header">
      ${photoUrl ? `<img class="phc-photo" src="${photoUrl}" alt="" loading="lazy">` : '<div class="phc-photo phc-photo--empty"></div>'}
      <div class="phc-id">
        <div class="phc-name">${esc(playerName)}</div>
        <div class="phc-meta">${esc([pos, teamName].filter(Boolean).join(' · '))}</div>
      </div>
    </div>
    <div class="phc-stat">${esc(statLine)}</div>
    ${contractHtml}
  `;
}

function positionProfilePopover(popover, anchorEl) {
  const rect = anchorEl.getBoundingClientRect();
  const popRect = popover.getBoundingClientRect();
  let left = rect.left + window.scrollX;
  let top = rect.bottom + window.scrollY + 6;
  if (left + popRect.width > window.scrollX + window.innerWidth - 12) {
    left = window.scrollX + window.innerWidth - popRect.width - 12;
  }
  if (rect.bottom + popRect.height > window.innerHeight - 12) {
    top = rect.top + window.scrollY - popRect.height - 6;
  }
  popover.style.left = `${Math.max(8, left)}px`;
  popover.style.top = `${Math.max(8, top)}px`;
}

function setupPlayerHoverCards(containerEl) {
  const popover = ensureProfilePopover();
  let hideTimer = null;

  const show = async (anchorEl) => {
    clearTimeout(hideTimer);
    const { playerId, playerName } = anchorEl.dataset;
    popover.innerHTML = renderProfileCard(playerName, null);
    popover.classList.remove('hidden');
    positionProfilePopover(popover, anchorEl);
    const profile = await fetchPlayerProfile(Number(playerId));
    if (popover.dataset.forPlayer !== playerId) return;
    popover.innerHTML = renderProfileCard(playerName, profile);
    positionProfilePopover(popover, anchorEl);
  };
  const hide = () => {
    hideTimer = setTimeout(() => popover.classList.add('hidden'), 120);
  };

  containerEl.addEventListener('mouseover', e => {
    const item = e.target.closest('.mention-item');
    if (!item) return;
    popover.dataset.forPlayer = item.dataset.playerId;
    show(item);
  });
  containerEl.addEventListener('mouseout', e => {
    if (e.target.closest('.mention-item')) hide();
  });
  containerEl.addEventListener('focusin', e => {
    const item = e.target.closest('.mention-item');
    if (item) show(item);
  });
  containerEl.addEventListener('focusout', e => {
    if (e.target.closest('.mention-item')) hide();
  });
  popover.addEventListener('mouseover', () => clearTimeout(hideTimer));
  popover.addEventListener('mouseout', hide);
}

async function loadOnTheBlock(matches) {
  const el = $('tdOnBlock');
  if (!el) return;
  try {
    const playerIndex = await fetchPlayerIndex();
    const mine = new Map();
    const others = new Map();
    const teamRe = teamMentionRe();

    for (const a of matches) {
      const text = decodeHtmlEntities(`${a.title} ${a.description || ''}`);
      if (!teamRe.test(text)) continue;
      const mentioned = findMentionedPlayers(text, playerIndex);
      for (const p of mentioned) {
        const bucket = p.teamId === TEAM_ID ? mine : others;
        if (!bucket.has(p.id)) bucket.set(p.id, { player: p, count: 0, link: a.link });
        bucket.get(p.id).count++;
      }
    }

    const sortByCount = m => [...m.values()].sort((a, b) => b.count - a.count).slice(0, 6);
    const mineTop = sortByCount(mine);
    const othersTop = sortByCount(others);

    if (!mineTop.length) {
      el.innerHTML = `<span class="sidebar-msg">No ${esc(TEAM_NICK)} names in recent rumors</span>`;
      return;
    }

    el.innerHTML = `
      <div class="roster-group-label">${esc(TEAM_NICK)} Names in the Mix</div>
      ${mineTop.map(renderMentionRow).join('')}
      ${othersTop.length ? `
        <div class="roster-group-label">Mentioned Alongside the ${esc(TEAM_NICK)}</div>
        ${othersTop.map(renderMentionRow).join('')}
      ` : ''}
    `;
    setupPlayerHoverCards(el);
  } catch {
    el.innerHTML = '<span class="sidebar-msg">Unavailable</span>';
  }
}

// ── Long Shots — headlines using speculative/outlier language, pulled
// from the same trade-rumor set rather than a separate curated list, so
// it stays live and never goes stale. ────────────────────────────
const LONGSHOT_RE = /long shot|longshot|long-shot|wild card scenario|blockbuster|dream scenario|far-fetched|farfetched|pie[- ]in[- ]the[- ]sky|shocking trade|stunning trade|surprise trade|outside[- ]the[- ]box|unlikely|swing for the fences|dark horse|fantasy trade/i;

async function loadLongShots(matches) {
  const el = $('tdLongShots');
  if (!el) return;
  try {
    const hits = matches.filter(a => LONGSHOT_RE.test(decodeHtmlEntities(`${a.title} ${a.description || ''}`))).slice(0, 6);
    if (!hits.length) {
      el.innerHTML = '<span class="sidebar-msg">No outlier rumors surfaced recently</span>';
      return;
    }
    await Promise.all(hits.map(async a => {
      if (!a.thumbnail) a.thumbnail = await fetchOgImage(a.link);
    }));
    el.innerHTML = `<div class="news-thumb-list">${hits.map(renderNewsThumbCard).join('')}</div>`;
  } catch {
    el.innerHTML = '<span class="sidebar-msg">Unavailable</span>';
  }
}

// ── Organization Watch — the full 40-man + full-season MiLB system,
// with anyone turning up in trade-rumor text highlighted in place. ──
const ORG_LEVEL_ORDER = ['40-Man', 'AAA', 'AA', 'A+', 'A', 'Rook'];
// MLB sport id → level label for minor-league affiliates
const MILB_LEVELS = { 11: 'AAA', 12: 'AA', 13: 'A+', 14: 'A', 16: 'Rook' };

// One affiliate per level, looked up by parent club. Rookie ball has the
// stateside complex team plus Dominican Summer League clubs; keep the
// complex team, as the DSL rosters rarely surface in rumors.
async function fetchAffiliates() {
  const ids = Object.keys(MILB_LEVELS).join(',');
  const data = await mlbFetch(`${MLB}/teams?sportIds=${ids}&season=${SEASON}`).then(r => r.json()).catch(() => ({ teams: [] }));
  const byLevel = new Map();
  for (const t of data.teams ?? []) {
    const level = MILB_LEVELS[t.sport?.id];
    if (t.parentOrgId !== TEAM_ID || !level) continue;
    if (!byLevel.has(level) || /^DSL\b/.test(byLevel.get(level).team)) byLevel.set(level, { id: t.id, level, team: t.name });
  }
  return ORG_LEVEL_ORDER.map(l => byLevel.get(l)).filter(Boolean);
}

async function fetchOrgRoster() {
  const affiliates = await fetchAffiliates();
  const [mlbData, ...affData] = await Promise.all([
    mlbFetch(`${MLB}/teams/${TEAM_ID}/roster?rosterType=40Man&season=${SEASON}`).then(r => r.json()).catch(() => ({ roster: [] })),
    ...affiliates.map(a =>
      mlbFetch(`${MLB}/teams/${a.id}/roster?rosterType=active&season=${SEASON}`).then(r => r.json()).catch(() => ({ roster: [] }))),
  ]);

  const seen = new Set();
  const org = [];
  for (const p of mlbData.roster ?? []) {
    if (!p.person?.id || seen.has(p.person.id)) continue;
    seen.add(p.person.id);
    org.push({ id: p.person.id, name: p.person.fullName, pos: p.position?.abbreviation ?? '', level: '40-Man' });
  }
  affiliates.forEach((aff, i) => {
    for (const p of affData[i]?.roster ?? []) {
      if (!p.person?.id || seen.has(p.person.id)) continue;
      seen.add(p.person.id);
      org.push({ id: p.person.id, name: p.person.fullName, pos: p.position?.abbreviation ?? '', level: aff.level, team: aff.team });
    }
  });
  return org;
}

function renderOrgRoster(org, mentionedIds) {
  const groups = ORG_LEVEL_ORDER
    .map(level => ({ level, players: org.filter(p => p.level === level) }))
    .filter(g => g.players.length);

  return groups.map(g => {
    // Mentioned players float to the top of their level so they aren't
    // buried in a 25-30 player affiliate roster.
    const sorted = [...g.players].sort((a, b) => (mentionedIds.has(b.id) ? 1 : 0) - (mentionedIds.has(a.id) ? 1 : 0));
    const label = g.level === '40-Man' ? '40-Man Roster' : `${g.level} · ${esc(g.players[0].team ?? '')}`;
    return `<div class="roster-group-label">${label}</div>
      ${sorted.map(p => {
        return `
        <div class="roster-item${mentionedIds.has(p.id) ? ' org-player--mentioned' : ''}">
          <a class="roster-name" href="${savantUrl(p.id)}" target="_blank" rel="noopener">${esc(p.name)}</a>
          <span class="roster-pos">${esc(p.pos)}</span>
          ${mentionedIds.has(p.id) ? '<span class="roster-badge roster-badge--replacement">Rumor Mill</span>' : ''}
        </div>
      `;
      }).join('')}`;
  }).join('');
}

async function loadOrgWatch(matches) {
  const el = $('tdOrgRoster');
  if (!el) return;
  try {
    const org = await fetchOrgRoster();
    const mentionedIds = new Set();
    for (const a of matches) {
      const text = decodeHtmlEntities(`${a.title} ${a.description || ''}`);
      for (const p of org) {
        if (text.toLowerCase().includes(p.name.toLowerCase())) mentionedIds.add(p.id);
      }
    }
    const countEl = $('tdOrgCount');
    if (countEl) countEl.textContent = `${org.length} players · ${mentionedIds.size} in the rumor mill`;
    el.innerHTML = renderOrgRoster(org, mentionedIds);
  } catch {
    el.innerHTML = '<span class="sidebar-msg">Unavailable</span>';
  }
}

// ── Trade rumor news (reuses the site's existing RSS sources) ────
async function loadDeadlineNews() {
  const wrap = $('tdNews');
  if (!wrap) return;
  try {
    const feeds = await loadFeedSources();
    const results = await Promise.allSettled(feeds.map(source =>
      fetchFeedItems(source)
        .then(data => ({ source, articles: data.items ?? [] }))
    ));

    const cutoff = Date.now() - 14 * 864e5;
    const tradeRe = /trade deadline|trade rumor|traded to|traded for|trade target|acquire[sd]?|dealt to|deadline deal/i;
    const matches = [];
    for (const r of results) {
      if (r.status !== 'fulfilled') continue;
      const { source, articles } = r.value;
      for (const a of articles) {
        const title = cleanFeedText(a.title || '');
        if (!tradeRe.test(title) && !tradeRe.test(a.description || '')) continue;
        const d = new Date(a.pubDate);
        if (isNaN(d) || d.getTime() < cutoff) continue;
        matches.push({ title, link: a.link, pubDate: a.pubDate, sourceName: source.name, thumbnail: extractThumbnail(a), description: a.description });
      }
    }

    matches.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
    loadOnTheBlock(matches);
    loadLongShots(matches);
    loadOrgWatch(matches);

    const top = matches.slice(0, 8);
    if (!top.length) {
      wrap.innerHTML = '<span class="sidebar-msg">No recent trade rumors</span>';
      return;
    }

    await Promise.all(top.map(async a => {
      if (!a.thumbnail) a.thumbnail = await fetchOgImage(a.link);
    }));

    wrap.innerHTML = `<div class="news-thumb-list">${top.map(renderNewsThumbCard).join('')}</div>`;
  } catch {
    wrap.innerHTML = '<span class="sidebar-msg">Unavailable</span>';
  }
}

// ── Sidebar accordion (mirrors app.js behavior for the right sidebar) ──
function setupAccordion() {
  document.querySelectorAll('.section-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const section = toggle.closest('.sidebar-section');
      const sidebar = section.closest('.sidebar');
      const isCollapsed = section.classList.contains('collapsed');
      sidebar?.querySelectorAll('.sidebar-section.collapsible').forEach(peer => {
        if (peer !== section) peer.classList.add('collapsed');
      });
      section.classList.toggle('collapsed', !isCollapsed);
    });
  });
}

setupAccordion();
if (requireTeam()) {
  init();
  renderLabor();
  loadDeadlineNews();
}
