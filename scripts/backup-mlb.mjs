#!/usr/bin/env node
// ── npm run backup-mlb (#27) ──────────────────────────────────────
// Saves the MLB Stats API data the site leans on to public/mlb-backup/, in
// case MLB takes it down during the lockout. src/scripts/mlbBackup.js serves
// these files whenever MLB's live answer fails or comes back stripped.
//
// Each answer is trimmed to the fields the site reads. An answer that fails
// or has its names or numbers missing never replaces a good saved file, so
// it's safe to re-run at any time. Requests go out a few at a time.
// Player photos and logos aren't copied: imageFallback.js draws stand-ins.
//
// Usage: npm run backup-mlb [-- --only standings,leaders]
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TEAM_CONFIG } from '../src/scripts/teamConfig.js';
import { statsSeasonFor } from '../src/scripts/statsSeason.js';

const MLB = process.env.MLB_API ?? 'https://statsapi.mlb.com/api/v1';
const OUT = process.env.MLB_BACKUP_DIR ?? fileURLToPath(new URL('../public/mlb-backup', import.meta.url));
const onlyArg = process.argv.indexOf('--only');
const ONLY = onlyArg > 0 ? new Set(process.argv[onlyArg + 1].split(',')) : null;

const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
const SEASON = statsSeasonFor(now);
const TEAMS = Object.keys(TEAM_CONFIG).map(Number);
const problems = [];

const wait = ms => new Promise(r => setTimeout(r, ms));
async function get(path) {
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(`${MLB}${path}`, { signal: AbortSignal.timeout(60000) });
      if (!res.ok) throw Object.assign(new Error(`${res.status}`), { status: res.status });
      return await res.json();
    } catch (err) {
      if (i >= 2 || (err.status >= 400 && err.status < 500)) throw new Error(`${path}: ${err.message}`);
      await wait(1000 * 2 ** i);
    }
  }
}
async function each(items, fn, size = 4) {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await fn(queue.shift()); }));
}

// Keep only the named fields: { id: 1, team: { id: 1 } }; arrays map
// through. A shape can also be a function. Nulls and falses are dropped.
function pick(v, shape) {
  if (v == null || shape === 1) return v;
  if (typeof shape === 'function') return shape(v);
  if (Array.isArray(v)) return v.map(x => pick(x, shape));
  const out = {};
  for (const [k, s] of Object.entries(shape)) {
    if (v[k] != null && v[k] !== false) out[k] = pick(v[k], s);
  }
  return out;
}

async function readSaved(name) {
  try { return JSON.parse(await readFile(`${OUT}/${name}.json`, 'utf8')); } catch { return null; }
}
async function save(name, data) {
  const path = `${OUT}/${name}.json`;
  await mkdir(dirname(path), { recursive: true });
  const text = `${JSON.stringify(data)}\n`;
  await writeFile(path, text);
  console.log(`${name}: ${(text.length / 1024).toFixed(0)} KB`);
}
/** Runs one job; a failure or a check that says "not usable" keeps the old file */
async function job(name, group, build) {
  if (ONLY && !ONLY.has(group)) return;
  try { await save(name, await build()); } catch (err) { problems.push(`${name}: ${err.message}`); }
}
function need(ok, what) { if (!ok) throw new Error(`MLB's answer has no ${what}; kept the saved copy`); }
const named = (rows, get = r => r.person) => rows?.length > 0 && rows.filter(r => get(r)?.fullName).length > rows.length / 2;

// ── Shapes: the fields the site reads ──
// A major league club is saved as its id; mlbBackup.js puts the names back
const TEAM = t => (TEAM_CONFIG[t.id] ? { id: t.id } : pick(t, { id: 1, name: 1, abbreviation: 1, teamName: 1 }));
const PERSON = { id: 1, fullName: 1 };
const TX = { id: 1, person: PERSON, toTeam: TEAM, fromTeam: TEAM, date: 1, typeCode: 1, typeDesc: 1, description: 1 };
const LEADERS = { leaderCategory: 1, statGroup: 1, leaders: { rank: 1, value: 1, team: TEAM, person: PERSON } };
const ROSTER = { person: PERSON, jerseyNumber: 1, position: { code: 1, name: 1, type: 1, abbreviation: 1 }, status: 1, note: 1 };
const BROADCAST = { name: 1, type: 1, language: 1, callSign: 1, homeAway: 1, isNational: 1 };
const SIDE = { team: TEAM, score: 1, isWinner: 1 };
const GAME = {
  gamePk: 1, gameType: 1, gameDate: 1, officialDate: 1, rescheduleGameDate: 1, rescheduledFromDate: 1, resumeGameDate: 1, resumedFromDate: 1,
  status: { abstractGameState: 1, codedGameState: 1, detailedState: 1, reason: 1, startTimeTBD: 1 },
  teams: { away: SIDE, home: SIDE }, venue: { id: 1, name: 1 }, gameNumber: 1, seriesGameNumber: 1,
  doubleHeader: 1, ifNecessary: 1,
};
// Finished regular-season games need no more than this; the postseason
// page also shows the innings, records and probable pitchers
const PS_SIDE = { ...SIDE, leagueRecord: 1, probablePitcher: PERSON };
const PS_GAME = { ...GAME, teams: { away: PS_SIDE, home: PS_SIDE }, decisions: { winner: PERSON, loser: PERSON, save: PERSON }, description: 1, isTie: 1,
  gamesInSeries: 1, seriesDescription: 1, seriesStatus: 1, linescore: { currentInning: 1, scheduledInnings: 1, innings: { num: 1, home: { runs: 1 }, away: { runs: 1 } }, teams: 1 }, broadcasts: BROADCAST };

async function transactions(query) {
  const { transactions: all = [] } = await get(`/transactions?${query}`);
  return pick(all, TX);
}

// The same categories sidebars.js and postseason.js ask for
const TEAM_CATS = 'onBasePlusSlugging,sluggingPercentage,onBasePercentage,battingAverage,homeRuns,runsBattedIn,hits,baseOnBalls,earnedRunAverage,walksAndHitsPerInningPitched,strikeoutsPer9Inn,strikeouts,walksPer9Inn,qualityStarts,wins';
const LEAGUE_CATS = 'onBasePlusSlugging,sluggingPercentage,onBasePercentage,battingAverage,homeRuns,runsBattedIn,hits,walks,earnedRunAverage,walksAndHitsPerInningPitched,strikeoutsPer9Inn,strikeouts,walksPer9Inn,wins';
const ROOKIE_CATS = 'onBasePlusSlugging,homeRuns,battingAverage,earnedRunAverage,strikeouts,walksAndHitsPerInningPitched';
const POSTSEASON_CATS = 'homeRuns,runsBattedIn,hits';

// If MLB can't be reached at all, say so now rather than after 70 retries
try { await get('/sports/1'); } catch (err) {
  console.error(`MLB isn't answering (${err.message}). The saved copy is unchanged.`);
  process.exit(1);
}

// ── League-wide files ──
await job('standings', 'standings', async () => {
  const { records } = await get(`/standings?leagueId=103,104&season=${SEASON}&standingsTypes=regularSeason`);
  need(records?.flatMap(r => r.teamRecords ?? []).length === 30, 'full standings');
  return { season: SEASON, records: pick(records, { division: { id: 1 }, league: { id: 1 }, teamRecords: {
    team: TEAM, streak: { streakCode: 1 }, divisionRank: 1, leagueRank: 1, wildCardRank: 1, gamesBack: 1, wildCardGamesBack: 1,
    leagueRecord: 1, runsScored: 1, runsAllowed: 1, runDifferential: 1, divisionChamp: 1, divisionLeader: 1, clinched: 1, wins: 1, losses: 1, winningPercentage: 1 } }) };
});

await job('leaders', 'leaders', async () => {
  const base = `/stats/leaders?season=${SEASON}`;
  const urls = { 'all-mlb': `${base}&leaderCategories=${LEAGUE_CATS}&leaderGameTypes=R&playerPool=Qualified&limit=1` };
  for (const lg of [103, 104]) {
    urls[`all-${lg}`] = `${urls['all-mlb']}&leagueId=${lg}`;
    urls[`rookies-${lg}`] = `${base}&leaderCategories=${ROOKIE_CATS}&leaderGameTypes=R&leagueId=${lg}&playerPool=Rookies&limit=1`;
  }
  urls.postseason = `${base}&leaderCategories=${POSTSEASON_CATS}&leaderGameTypes=P&playerPool=All&limit=5`;
  const leaders = {};
  for (const [key, url] of Object.entries(urls)) {
    const { leagueLeaders } = await get(url);
    need(named(leagueLeaders?.flatMap(c => c.leaders ?? [])), `${key} leaders`);
    leaders[key] = pick(leagueLeaders, LEADERS);
  }
  return { season: SEASON, leaders };
});

await job('players', 'players', async () => {
  const { people } = await get(`/sports/1/players?season=${SEASON}`);
  need(named(people, p => p), 'player names');
  return { season: SEASON, people: pick(people, { ...PERSON, primaryNumber: 1, currentAge: 1, birthCountry: 1, currentTeam: { id: 1 }, primaryPosition: { abbreviation: 1, type: 1 } }) };
});

await job('stats', 'stats', async () => {
  const out = { season: SEASON };
  for (const [group, shape] of [['hitting', { avg: 1, obp: 1, slg: 1, homeRuns: 1 }], ['pitching', { era: 1, strikeOuts: 1 }]]) {
    const { stats } = await get(`/stats?stats=season&group=${group}&season=${SEASON}&sportIds=1&playerPool=ALL&limit=3000`);
    const splits = stats?.[0]?.splits ?? [];
    need(splits.length > 300, `${group} stats`);
    out[group] = {};
    // A traded player's combined line has numTeams > 1 or comes without a team
    for (const s of splits) {
      if (s.player?.id && (!out[group][s.player.id] || !s.team || s.numTeams > 1)) out[group][s.player.id] = pick(s.stat, shape);
    }
  }
  return out;
});

await job('free-agents', 'free-agents', async () => {
  const { freeAgents } = await get(`/people/freeAgents?season=${SEASON}`);
  need(named(freeAgents, f => f.player), 'free agents');
  return { season: SEASON, freeAgents: pick(freeAgents, { player: PERSON, originalTeam: TEAM, newTeam: TEAM, notes: 1, dateSigned: 1, dateDeclared: 1, position: { abbreviation: 1 } }) };
});

// This winter's moves by major league clubs
await job('transactions', 'transactions', async () => {
  const all = await transactions(`sportId=1&startDate=${SEASON}-10-15&endDate=${today}`);
  const rows = all.filter(t => TEAM_CONFIG[t.toTeam?.id] || TEAM_CONFIG[t.fromTeam?.id]);
  need(rows.filter(t => t.person?.fullName).length > 50, 'transactions');
  return { transactions: rows };
});

// Age and birthplace of this winter's minor league signings, which is how
// Cleanup and Draft spot the international amateurs (intlSignings.js)
await job('signees', 'transactions', async () => {
  const { transactions: rows = [] } = (await readSaved('transactions')) ?? {};
  const ids = [...new Set(rows.filter(t => t.typeCode === 'SFA' && /minor league/i.test(t.description ?? '')).map(t => t.person?.id).filter(Boolean))];
  const people = [];
  for (let i = 0; i < ids.length; i += 200) {
    const d = await get(`/people?personIds=${ids.slice(i, i + 200).join(',')}&fields=people,id,currentAge,birthCountry`);
    people.push(...(d.people ?? []));
  }
  need(!ids.length || people.some(p => p.birthCountry), 'signee details');
  return { people };
});

await job('seasons', 'seasons', async () => {
  const out = (await readSaved('seasons')) ?? {};
  for (const y of [SEASON, SEASON + 1]) {
    const { seasons: [s] = [] } = await get(`/seasons/${y}?sportId=1`);
    if (s?.regularSeasonStartDate) out[y] = s;
  }
  need(out[SEASON], 'season dates');
  return out;
});

await job('postseason', 'postseason', async () => {
  const { dates } = await get(`/schedule/postseason?season=${SEASON}&hydrate=team,linescore,probablePitcher,broadcasts(all),seriesStatus`);
  need(dates?.some(d => d.games?.length), 'postseason games');
  return { season: SEASON, dates: pick(dates, { date: 1, games: PS_GAME }) };
});

for (const y of [SEASON + 1, SEASON, SEASON - 1, SEASON - 2, SEASON - 3]) {
  await job(`draft-${y}`, 'draft', async () => {
    const { drafts } = await get(`/draft/${y}`);
    const picks = drafts?.rounds?.flatMap(r => r.picks ?? []) ?? [];
    // Next summer's draft has no picks yet; its order is worth keeping if set
    need(picks.length, `${y} draft picks`);
    return { rounds: pick(drafts.rounds, { round: 1, picks: { pickRound: 1, pickNumber: 1, roundPickNumber: 1, isDrafted: 1, isPass: 1, team: TEAM,
      person: { ...PERSON, primaryPosition: { abbreviation: 1, type: 1 } }, school: { name: 1 } } }) };
  });
}

// ── Per-team files ──
await each(TEAMS, async id => {
  await job(`teams/${id}`, 'teams', async () => {
    const [forty, depth, coaches, leaders, tx] = await Promise.all([
      get(`/teams/${id}/roster?rosterType=40Man`),
      get(`/teams/${id}/roster?rosterType=depthChart`),
      get(`/teams/${id}/coaches?season=${SEASON}`),
      get(`/teams/${id}/leaders?leaderCategories=${TEAM_CATS}&season=${SEASON}&leaderGameTypes=R&playerPool=Qualified`),
      transactions(`teamId=${id}&startDate=${SEASON}-01-01&endDate=${today}`),
    ]);
    need(named(forty.roster) && named(depth.roster), 'roster names');
    need(named(leaders.teamLeaders?.flatMap(c => c.leaders ?? [])), 'team leaders');
    return {
      season: SEASON,
      rosters: { '40Man': pick(forty.roster, ROSTER), depthChart: pick(depth.roster, ROSTER) },
      coaches: pick(coaches.roster, { person: PERSON, jerseyNumber: 1, job: 1, jobId: 1, title: 1 }),
      leaders: pick(leaders.teamLeaders, LEADERS).map(c => ({ ...c, leaders: c.leaders?.slice(0, 5) })),
      transactions: tx,
    };
  });
  await job(`schedule/${id}`, 'schedule', async () => {
    const dates = [];
    for (const y of [SEASON, SEASON + 1]) {
      const d = await get(`/schedule?sportId=1&teamId=${id}&season=${y}&gameType=S,R,F,D,L,W&startDate=${y}-01-01&endDate=${y}-12-31&hydrate=team,linescore,decisions,probablePitcher(note),broadcasts(all),venue`);
      // Broadcasts only matter for games still to come
      dates.push(...pick(d.dates ?? [], { date: 1, games: y > SEASON ? { ...GAME, broadcasts: BROADCAST } : GAME }));
    }
    need(dates.length > 150, 'schedule');
    return { dates };
  });
}, 3);

await job('venues', 'venues', async () => {
  const src = await readFile(new URL('../src/scripts/config.js', import.meta.url), 'utf8');
  const ids = [...src.slice(src.indexOf('VENUE_COORDS')).matchAll(/^\s+(\d+):\s+\{ lat/gm)].map(m => m[1]);
  const out = {};
  await each(ids, async v => {
    const { venues: [venue] = [] } = await get(`/venues/${v}?hydrate=fieldInfo`);
    if (venue) out[v] = pick(venue, { id: 1, name: 1, fieldInfo: 1 });
  });
  need(Object.keys(out).length > 25, 'ballparks');
  return out;
});

if (problems.length) {
  console.error(`\nNot saved this time (${problems.length}):\n  ${problems.join('\n  ')}`);
  process.exitCode = 1;
}
// Only a full, clean run moves the date shown on the site
if (!ONLY && problems.every(p => p.startsWith(`draft-${SEASON + 1}`))) {
  process.exitCode = 0;
  await save('meta', { saved: today, season: SEASON });
}
