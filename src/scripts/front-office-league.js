// ── League Front Offices page ─────────────────────────────────────
// /front-office/league/ (#38): Club Executives, a directory of who runs
// all 30 clubs (from the curated team files). Each club opens to three
// levels: 1 ownership, 2 baseball operations (top exec, GM and anyone else
// curated), 3 the manager and the coaching staff (live from MLB, fetched
// the first time a club is opened). The sidebar has executive news, then
// the league's transactions with a team filter. Needs no team, so it
// doesn't wait for the picker.
import './theme.js';
import './teamPicker.js';
import { MLB, MY_TEAM_ID, viewUrl } from './config.js';
import { mlbFetch } from './mlbBackup.js';
import { TEAM_CONFIG } from './teamConfig.js';
import { $, esc, localDateStr, teamLogoSrc } from './utils.js';
import { loadAllTeamFiles, chainOfCommand, classifyTx, newestFirst, loadGoogleNews, loadCoaches } from './frontOfficeData.js';
import { initCollapsible } from './collapsibleSections.js';

const DIVISIONS = ['AL East', 'AL Central', 'AL West', 'NL East', 'NL Central', 'NL West'];

// The directory's three columns, from the shared chain of command
const ROLES = [
  ['Top exec', c => c.president],
  ['GM', c => c.gm],
  ['Manager', c => c.manager],
];

function personCell(p) {
  if (!p) return '<span class="fo-dir-empty">—</span>';
  if (p.vacant) return '<span class="fo-dir-vacant">Vacant</span>';
  return esc(p.name);
}

// One person in an opened club: title, name, since
function leader(p, fallbackTitle) {
  if (!p) return '';
  return `<li class="fo-lead">
    <span class="fo-lead-title">${esc(p.title || fallbackTitle)}</span>
    <span class="fo-lead-name${p.vacant ? ' fo-dir-vacant' : ''}">${p.vacant ? 'Vacant' : esc(p.name)}</span>
    ${p.since ? `<span class="fo-lead-since">since ${esc(p.since)}</span>` : ''}
  </li>`;
}

// A level of the org: a numbered tier with its people
function tier(n, label, items) {
  return `<div class="fo-tier">
    <span class="fo-tier-num" aria-hidden="true">${n}</span>
    <div class="fo-tier-body">
      <span class="fo-tier-label">${label}</span>
      <ul class="fo-tier-list">${items}</ul>
    </div>
  </div>`;
}

function clubDetail(t, file) {
  const chain = chainOfCommand(file);
  const ops = [chain.president, chain.combined ? null : chain.gm].filter(Boolean);
  const placed = new Set([chain.president, chain.gm, chain.manager]);
  const others = (file?.brass ?? []).filter(p => !placed.has(p));
  return `${tier(1, 'Ownership', chain.owner ? leader(chain.owner, 'Owner') : '<li class="fo-lead fo-dir-empty">Not listed</li>')}
    ${tier(2, 'Baseball operations', ops.length || others.length ? [...ops, ...others].map(p => leader(p)).join('') : '<li class="fo-lead fo-dir-empty">Not listed</li>')}
    ${tier(3, 'Manager &amp; coaching staff', `${leader(chain.manager, 'Manager')}<li class="fo-lead-coaches" data-coaches="${t.id}"><span class="sidebar-msg">Loading coaches…</span></li>`)}
    <a class="fo-club-link" href="${esc(viewUrl(t.id, 'front-office/'))}">Full ${esc(t.name)} front office →</a>`;
}

async function fillCoaches(details) {
  const slot = details.querySelector('[data-coaches]');
  if (!slot || slot.dataset.filled) return;
  slot.dataset.filled = '1';
  const coaches = (await loadCoaches(Number(slot.dataset.coaches))).slice(0, 6);
  slot.innerHTML = coaches.length
    ? `<ul class="fo-coach-list">${coaches.map(c => `<li><span class="fo-lead-title">${esc(c.job)}</span> ${esc(c.name)}</li>`).join('')}</ul>`
    : '<span class="sidebar-msg">Coaching staff not listed.</span>';
}

async function loadDirectory() {
  const wrap = $('foDirectory');
  const files = await loadAllTeamFiles();
  wrap.innerHTML = `<div class="fo-directory">${DIVISIONS.map(div => {
    const teams = Object.values(TEAM_CONFIG).filter(t => t.div === div).sort((a, b) => a.name.localeCompare(b.name));
    return `<div class="fo-dir-div">
      <h3 class="fo-dir-div-title">${div}</h3>
      ${teams.map(t => {
        const chain = chainOfCommand(files[t.id]);
        return `<details class="fo-club${t.id === MY_TEAM_ID ? ' fo-dir-row--mine' : ''}">
          <summary class="fo-dir-row">
            <img class="fo-dir-logo" src="${teamLogoSrc(t.id, 24)}" alt="" width="24" height="24" loading="lazy">
            <span class="fo-dir-team">${esc(t.name)}</span>
            <span class="fo-dir-people">${ROLES.map(([label, pick]) =>
              `<span class="fo-dir-person"><span class="fo-dir-role">${label}</span> ${personCell(pick(chain))}</span>`).join('')}</span>
            <svg class="fo-club-chevron" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </summary>
          <div class="fo-club-body">${clubDetail(t, files[t.id])}</div>
        </details>`;
      }).join('')}
    </div>`;
  }).join('')}</div>`;
  // Coaches load the first time a club is opened (30 clubs at once would be
  // 30 requests nobody asked for)
  wrap.querySelectorAll('details.fo-club').forEach(d => d.addEventListener('toggle', () => { if (d.open) fillCoaches(d); }));
}

// ── Transactions ──
let allTxs = [];

// The clubs a move involves: the API has toTeam and fromTeam (both for a
// trade), no `team`. Minor league affiliates are left out.
function mlbTeams(tx) {
  return [tx.toTeam, tx.fromTeam].map(t => TEAM_CONFIG[t?.id]).filter(Boolean);
}

function renderTx() {
  const wrap = $('foLeagueTx');
  const filter = $('foTxFilter').value;
  const shown = (filter ? allTxs.filter(tx => mlbTeams(tx).some(t => String(t.id) === filter)) : allTxs).slice(0, 50);
  if (!shown.length) {
    wrap.innerHTML = '<span class="sidebar-msg">No transactions in the last 14 days.</span>';
    return;
  }
  wrap.innerHTML = `<div class="txn-list fo-league-tx">${shown.map(tx => {
    const team = mlbTeams(tx)[0];
    const kind = classifyTx(tx);
    const date = new Date(tx.date || tx.effectiveDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `<div class="txn-item">
      <span class="txn-date">${esc(date)}</span>
      ${team ? `<img class="fo-tx-logo" src="${teamLogoSrc(team.id, 18)}" alt="${esc(team.abbr)}" title="${esc(team.name)}" width="18" height="18" loading="lazy">` : ''}
      <span class="fo-tx-type fo-tx-type--${kind.cls}">${kind.label}</span>
      <span class="txn-desc">${esc(tx.description ?? 'Transaction')}</span>
    </div>`;
  }).join('')}</div>`;
}

async function loadLeagueTx() {
  const start = new Date();
  start.setDate(start.getDate() - 14);
  try {
    const data = await mlbFetch(`${MLB}/transactions?sportId=1&startDate=${start.toISOString().slice(0, 10)}&endDate=${localDateStr(0)}`).then(r => r.json());
    // MLB teams only: the feed also carries minor league affiliates' moves
    // A trade is listed once per club; keep one
    const seen = new Set();
    allTxs = newestFirst((data.transactions ?? []).filter(tx => {
      const key = `${tx.date}|${tx.description}`;
      if (!mlbTeams(tx).length || seen.has(key)) return false;
      seen.add(key);
      return true;
    }));
    renderTx();
  } catch {
    $('foLeagueTx').innerHTML = '<span class="sidebar-msg">Transactions unavailable. Try refreshing.</span>';
  }
}

initCollapsible({ key: 'fb_fo_league_collapsed', toggleId: 'foLeagueToggleAll' });
$('foTxFilter').addEventListener('change', renderTx);
loadDirectory();
loadLeagueTx();
loadGoogleNews($('foExecNews'), 'MLB "general manager" OR "president of baseball operations" hired OR fired OR named', 12);
