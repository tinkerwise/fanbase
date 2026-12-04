// ── History page ──────────────────────────────────────────────────
// The selected team's past (/history/): franchise facts and titles
// (franchiseHistory.js), recent seasons and draft classes from the curated
// front office file (frontOfficeData.js), October results and recent
// World Series. All of it is local data, so the page needs no API calls.
import './theme.js';
import { requireTeam } from './teamPicker.js';
import { TEAM } from './config.js';
import { TEAM_CONFIG } from './teamConfig.js';
import { $, esc, teamLogoSrc } from './utils.js';
import { loadTeamFile } from './frontOfficeData.js';
import { FRANCHISES, WS_HISTORY, TEAM_OCTOBER } from './franchiseHistory.js';
import { initCollapsible } from './collapsibleSections.js';

const THIS_YEAR = new Date().getFullYear();

function renderHero(team, file) {
  const logo = $('hiLogo');
  if (logo) {
    logo.src = teamLogoSrc(team.id, 56);
    logo.alt = `${team.name} logo`;
  }
  const meta = [team.div, file?.ballpark].filter(Boolean).join(' · ');
  if (meta) $('hiMeta').textContent = meta;
}

// Big numbers, then every home as a segment of one bar (width = years
// there), then the title years as chips
function renderGlance(team) {
  const wrap = $('hiGlance');
  const f = FRANCHISES[team.id];
  if (!f) {
    wrap.innerHTML = '<span class="sidebar-msg">Franchise history isn\'t available yet.</span>';
    return;
  }
  const first = f.homes[0][0];
  const current = f.homes[f.homes.length - 1];
  const span = THIS_YEAR + 1 - first;
  const last = f.titles[f.titles.length - 1];
  const stats = [
    [f.titles.length, f.titles.length === 1 ? 'World Series title' : 'World Series titles'],
    [first, 'First season'],
    [THIS_YEAR + 1 - current[0], `Seasons as the ${current[1].replace(/ \(.+\)$/, '')}`],
    [last ?? '—', last ? 'Last title' : 'Still chasing the first title'],
  ];
  const segs = f.homes.map(([year, name], i) => {
    const end = f.homes[i + 1]?.[0] ?? THIS_YEAR + 1;
    return { year, name, end, pct: ((end - year) / span) * 100 };
  });
  wrap.innerHTML = `
    <div class="hi-stats">${stats.map(([n, l]) => `<div class="hi-stat"><span class="hi-stat-num">${esc(n)}</span><span class="hi-stat-label">${esc(l)}</span></div>`).join('')}</div>
    <h3 class="hi-subhead">Every home</h3>
    <div class="hi-homes" role="img" aria-label="${esc(segs.map(s => `${s.name}, ${s.year}–${s.end === THIS_YEAR + 1 ? 'today' : s.end - 1}`).join('; '))}">
      ${segs.map((s, i) => `<span class="hi-home hi-home--${i === segs.length - 1 ? 'now' : 'past'}" style="flex-basis:${s.pct.toFixed(2)}%" title="${esc(s.name)}"></span>`).join('')}
    </div>
    <ol class="hi-home-list">${segs.map(s => `<li><span class="hi-home-years">${s.year}–${s.end === THIS_YEAR + 1 ? 'today' : s.end - 1}</span> ${esc(s.name)}</li>`).join('')}</ol>
    ${f.titles.length ? `<h3 class="hi-subhead">Championship years</h3>
    <ul class="hi-titles">${[...f.titles].reverse().map(y => `<li class="hi-title">${y}</li>`).join('')}</ul>` : ''}`;
}

// Wins per season as bars (a .500 line at 81), then the table that used
// to be Front Office's Track Record
function renderSeasons(file) {
  const wrap = $('foRecord');
  const rows = file?.eraRecord ?? [];
  if (!rows.length) {
    wrap.innerHTML = '<span class="sidebar-msg">Season records aren\'t available yet.</span>';
    return;
  }
  $('hiSeasonsNote').textContent = `last ${rows.length} seasons`;
  const pct = r => (r.w + r.l ? r.w / (r.w + r.l) : 0);
  const bars = rows.map(r => {
    const h = Math.max(4, Math.round(((pct(r) - 0.25) / 0.5) * 100));
    const made = !/missed/i.test(r.note ?? '');
    return `<div class="hi-bar-col" title="${esc(`${r.year}: ${r.w}–${r.l}, ${r.finish}`)}">
      <span class="hi-bar-val">${esc(r.w)}</span>
      <span class="hi-bar${pct(r) >= 0.5 ? ' hi-bar--win' : ''}${made ? ' hi-bar--october' : ''}" style="height:${Math.min(100, h)}%"></span>
      <span class="hi-bar-year">'${String(r.year).slice(2)}</span>
    </div>`;
  }).join('');
  const body = [...rows].reverse().map(r => `<tr>
      <th scope="row">${esc(r.year)}</th>
      <td class="fo-num${r.w > r.l ? ' fo-win' : ''}">${esc(r.w)}</td>
      <td class="fo-num">${esc(r.l)}</td>
      <td class="fo-num">${esc(r.pct)}</td>
      <td>${esc(r.finish)}</td>
      <td class="fo-record-note">${esc(r.note)}</td>
    </tr>`).join('');
  wrap.innerHTML = `<div class="hi-bars" role="img" aria-label="Wins by season">${bars}<span class="hi-bars-500" aria-hidden="true">.500</span></div>
    <p class="hi-legend"><span class="hi-key hi-key--win"></span> Winning season <span class="hi-key hi-key--october"></span> Made the postseason</p>
    <div class="fo-table-wrap"><table class="fo-record">
      <thead><tr><th scope="col">Year</th><th scope="col" class="fo-num">W</th><th scope="col" class="fo-num">L</th><th scope="col" class="fo-num">Pct</th><th scope="col">Finish</th><th scope="col">Postseason</th></tr></thead>
      <tbody>${body}</tbody>
    </table></div>`;
}

function renderOctober(team) {
  const wrap = $('hiOctober');
  const item = h => `<div class="event-history-item">
    <span class="event-history-year">${h.year}</span>
    <div class="event-history-body">
      <div class="event-history-result">${esc(h.result)}</div>
      ${h.mvp ? `<div class="event-history-meta">WS MVP: ${esc(h.mvp)}</div>` : ''}
    </div>
  </div>`;
  const ws = h => {
    const mine = h.winner === team.id || h.loser === team.id;
    return `<div class="event-history-item${mine ? ' hi-ws--mine' : ''}">
      <span class="event-history-year">${h.year}</span>
      ${TEAM_CONFIG[h.winner] ? `<img class="hi-ws-logo" src="${teamLogoSrc(h.winner, 22)}" alt="" width="22" height="22" loading="lazy">` : ''}
      <div class="event-history-body">
        <div class="event-history-result">${esc(h.result)}</div>
        <div class="event-history-meta">WS MVP: ${esc(h.mvp)}</div>
      </div>
    </div>`;
  };
  const own = TEAM_OCTOBER[team.id];
  wrap.innerHTML = `${own ? `<div class="roster-group-label">${esc(team.name)} in October</div>${own.map(item).join('')}` : ''}
    <div class="roster-group-label">Recent World Series</div>
    ${WS_HISTORY.map(ws).join('')}`;
}

function renderDrafts(file) {
  const wrap = $('foDrafts');
  const classes = (file?.recentDraftClasses ?? []).filter(c => c.picks?.length);
  if (!classes.length) {
    wrap.innerHTML = '<span class="sidebar-msg">Draft history isn\'t available yet.</span>';
    return;
  }
  wrap.innerHTML = `<div class="fo-drafts">${[...classes].reverse().map(c => `
    <div class="fo-draft-class">
      <span class="fo-draft-year">${esc(c.year)}</span>
      ${c.picks.map(p => `<div class="fo-draft-pick">
        <span class="fo-draft-slot">Rd ${esc(p.round)} · #${esc(p.overall)}</span>
        <span class="fo-draft-name">${esc(p.name)} <span class="fo-draft-pos">${esc(p.pos)}</span></span>
        <span class="fo-draft-status">${esc(p.status)}</span>
      </div>`).join('')}
    </div>`).join('')}</div>`;
}

const sections = initCollapsible({ key: 'fb_hi_collapsed', toggleId: 'hiToggleAll' });

if (requireTeam()) {
  renderGlance(TEAM);
  renderOctober(TEAM);
  loadTeamFile(TEAM.id).then(file => {
    renderHero(TEAM, file);
    renderSeasons(file);
    renderDrafts(file);
    if (location.hash.startsWith('#hi-')) sections.reveal(location.hash);
  });
}
