// ── Saved copy of MLB data (#27) ──────────────────────────────────
// Every Stats API request goes through mlbFetch(). It asks MLB first; if
// MLB doesn't answer, answers with an error, or answers with the names or
// numbers stripped out, it serves the saved copy in public/mlb-backup/
// (written by `npm run backup-mlb`) in the same shape, and puts a dated
// notice on the page. Anything the copy doesn't cover (box scores, live
// scores, video, minor league rosters) fails the way it always has.
import { MLB } from './config.js';
import { TEAM_CONFIG } from './teamConfig.js';

const DIR = `${import.meta.env.BASE_URL}mlb-backup/`;
const TIMEOUT = 8000;
const files = new Map();
let mlbDown = false; // set after a request gets no answer, so later ones don't wait too

function file(name) {
  if (!files.has(name)) {
    files.set(name, fetch(`${DIR}${name}.json`).then(r => (r.ok ? r.json() : null)).catch(() => null));
  }
  return files.get(name);
}

const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const day = t => (t.date || t.effectiveDate || '').slice(0, 10);
const between = (d, q) => d >= (q.get('startDate') ?? '') && d <= (q.get('endDate') ?? '9999');

// The copy stores a major league club as its id alone; put its names back
const TEAM_KEYS = new Set(['team', 'toTeam', 'fromTeam', 'originalTeam', 'newTeam', 'currentTeam']);
function withTeamNames(key, value) {
  const t = TEAM_KEYS.has(key) ? TEAM_CONFIG[value?.id] : null;
  return t ? { id: t.id, name: t.fullName, abbreviation: t.abbr, teamName: t.name } : value;
}

// [path pattern, (match, query) → data in the API's shape, or null]
const ROUTES = [
  [/^\/teams\/(\d+)\/roster$/, async ([, id], q) => {
    const roster = (await file(`teams/${id}`))?.rosters?.[q.get('rosterType')];
    return roster ? { roster } : null;
  }],
  [/^\/teams\/(\d+)\/coaches$/, async ([, id]) => {
    const roster = (await file(`teams/${id}`))?.coaches;
    return roster ? { roster } : null;
  }],
  [/^\/teams\/(\d+)\/leaders$/, async ([, id], q) => {
    const t = await file(`teams/${id}`);
    return t?.leaders && String(t.season) === q.get('season') ? { teamLeaders: t.leaders } : null;
  }],
  [/^\/transactions$/, async (_, q) => {
    const id = q.get('teamId');
    const all = id ? (await file(`teams/${id}`))?.transactions : (await file('transactions'))?.transactions;
    return all ? { transactions: all.filter(t => between(day(t), q)) } : null;
  }],
  [/^\/standings$/, async (_, q) => {
    const s = await file('standings');
    return s && String(s.season) === q.get('season') ? { records: s.records } : null;
  }],
  [/^\/stats\/leaders$/, async (_, q) => {
    const l = await file('leaders');
    if (!l || String(l.season) !== q.get('season')) return null;
    const key = q.get('leaderGameTypes') === 'P' ? 'postseason'
      : `${q.get('playerPool') === 'Rookies' ? 'rookies' : 'all'}-${q.get('leagueId') ?? 'mlb'}`;
    return l.leaders[key] ? { leagueLeaders: l.leaders[key] } : null;
  }],
  [/^\/people\/freeAgents$/, async (_, q) => {
    const f = await file('free-agents');
    return f && String(f.season) === q.get('season') ? { freeAgents: f.freeAgents } : null;
  }],
  [/^\/people\/search$/, async (_, q) => {
    const people = (await file('players'))?.people;
    const name = norm(q.get('names'));
    const hits = (people ?? []).filter(p => norm(p.fullName) === name);
    return hits.length ? { people: hits } : null;
  }],
  [/^\/people\/(\d+)\/stats$/, async ([, id], q) => {
    if (q.get('stats') !== 'season') return null;
    const s = await file('stats');
    const stat = String(s?.season) === q.get('season') ? s[q.get('group')]?.[id] : null;
    return stat ? { stats: [{ splits: [{ stat }] }] } : null;
  }],
  [/^\/people\/(\d+)$/, async ([, id]) => {
    const p = (await file('players'))?.people.find(x => x.id === Number(id));
    return p ? { people: [p] } : null;
  }],
  [/^\/people$/, async (_, q) => {
    const ids = new Set((q.get('personIds') ?? '').split(',').map(Number));
    const known = await Promise.all([file('players'), file('signees')]);
    const people = known.flatMap(k => k?.people ?? []).filter(p => ids.has(p.id));
    return people.length ? { people } : null;
  }],
  [/^\/sports\/1\/players$/, async () => {
    const people = (await file('players'))?.people;
    return people ? { people } : null;
  }],
  [/^\/seasons\/(\d+)$/, async ([, year]) => {
    const s = (await file('seasons'))?.[year];
    return s ? { seasons: [s] } : null;
  }],
  [/^\/venues\/(\d+)$/, async ([, id]) => {
    const v = (await file('venues'))?.[id];
    return v ? { venues: [v] } : null;
  }],
  [/^\/draft\/(\d+)$/, async ([, year], q) => {
    const rounds = (await file(`draft-${year}`))?.rounds;
    if (!rounds) return null;
    const team = Number(q.get('teamId'));
    return { drafts: { rounds: team ? rounds.map(r => ({ ...r, picks: r.picks.filter(p => p.team?.id === team) })) : rounds } };
  }],
  [/^\/schedule\/postseason$/, async (_, q) => {
    const p = await file('postseason');
    return p && String(p.season) === q.get('season') ? { dates: p.dates } : null;
  }],
  [/^\/schedule$/, async (_, q) => {
    if (q.get('hydrate')?.includes('content')) return null; // game video: live only
    const id = q.get('teamId');
    if (id) {
      const s = await file(`schedule/${id}`);
      return s ? { dates: s.dates.filter(d => between(d.date, q)) } : null;
    }
    // The league scoreboard: outside the season the answer is "no games"
    const date = q.get('date');
    const s = date && (await file('seasons'))?.[date.slice(0, 4)];
    return s && (date < s.springStartDate || date > s.postSeasonEndDate) ? { dates: [] } : null;
  }],
];

// True when MLB answered but there's nothing usable in it: no rows, or rows
// with the players' names taken out. Empty schedules and transaction lists
// are ordinary in winter, so those never count.
function isStripped(d) {
  const nameless = rows => !rows.some(r => (r.person ?? r.player ?? r).fullName);
  if ('roster' in d) return nameless(d.roster ?? []);
  if ('people' in d) return !d.people?.length || (d.people.some(p => 'fullName' in p) && nameless(d.people));
  if ('freeAgents' in d) return nameless(d.freeAgents ?? []);
  if ('records' in d) return !d.records?.some(r => r.teamRecords?.length);
  if ('stats' in d) return !d.stats?.some(s => s.splits?.length);
  const leaders = d.leagueLeaders ?? d.teamLeaders;
  if (leaders) return nameless(leaders.flatMap(c => c.leaders ?? []));
  return false;
}

async function fromBackup(url) {
  const u = new URL(url);
  const path = u.pathname.replace('/api/v1', '');
  for (const [re, resolve] of ROUTES) {
    const m = path.match(re);
    if (m) return resolve(m, u.searchParams);
  }
  return null;
}

let noticed = false;
async function showNotice() {
  if (noticed) return;
  noticed = true;
  const saved = (await file('meta'))?.saved;
  const main = document.querySelector('main');
  if (!saved || !main) return;
  const when = new Date(`${saved}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const p = document.createElement('p');
  p.className = 'mlb-backup-note';
  p.setAttribute('role', 'status');
  p.textContent = `Some MLB data isn't available live right now. What's missing is filled in from a copy saved ${when}.`;
  main.prepend(p);
}

const asResponse = data => new Response(JSON.stringify(data, withTeamNames), { headers: { 'Content-Type': 'application/json' } });

/** fetch() for Stats API URLs, with the saved copy behind it. */
export async function mlbFetch(url) {
  if (!String(url).startsWith(MLB)) return fetch(url);
  let live = null;
  let error = null;
  if (!mlbDown) {
    try {
      live = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) });
      if (live.ok && !isStripped(await live.clone().json())) return live;
    } catch (err) {
      error = err;
      if (!live) mlbDown = true;
    }
  }
  const saved = await fromBackup(url).catch(() => null);
  if (saved) {
    // Season dates and an empty winter scoreboard read the same either way
    if (!('seasons' in saved) && !('dates' in saved && !saved.dates.length)) showNotice();
    return asResponse(saved);
  }
  if (live && !error) return live;
  if (error) throw error;
  return fetch(url); // MLB looked down and there's no copy: one honest try
}
