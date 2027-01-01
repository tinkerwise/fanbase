// The season whose stats to show on `now`: last year's until mid-March, so
// standings, leaders and stat lines don't go blank on January 1.
// No browser globals: scripts/backup-mlb.mjs uses it too.
export function statsSeasonFor(now = new Date()) {
  const y = now.getFullYear();
  return now.getMonth() < 2 || (now.getMonth() === 2 && now.getDate() < 15) ? y - 1 : y;
}
