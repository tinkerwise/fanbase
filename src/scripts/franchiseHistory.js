// ── Franchise history ─────────────────────────────────────────────
// Hand-curated history shared by the History page (history.js), the
// Postseason page (postseason.js) and Home's Postseason highlight. Plain
// data, no DOM, so Astro can also read it at build time.
//
// FRANCHISES, by MLB team id:
//   homes:  [[first season, name], …] — every city/name the club has played
//           under, oldest first
//   titles: World Series championship years
// Update WS_HISTORY (and the winner's titles) after each World Series.

export const WS_HISTORY = [
  { year: 2026, winner: 158, loser: 139, result: 'Brewers def. Rays 4–1', mvp: 'William Contreras' },
  { year: 2025, winner: 119, loser: 141, result: 'Dodgers def. Blue Jays 4–3', mvp: 'Yoshinobu Yamamoto' },
  { year: 2024, winner: 119, loser: 147, result: 'Dodgers def. Yankees 4–1', mvp: 'Freddie Freeman' },
  { year: 2023, winner: 140, loser: 109, result: 'Rangers def. Diamondbacks 4–1', mvp: 'Corey Seager' },
  { year: 2022, winner: 117, loser: 143, result: 'Astros def. Phillies 4–2', mvp: 'Jeremy Peña' },
  { year: 2021, winner: 144, loser: 117, result: 'Braves def. Astros 4–2', mvp: 'Jorge Soler' },
  { year: 2020, winner: 119, loser: 139, result: 'Dodgers def. Rays 4–2', mvp: 'Corey Seager' },
];

// Curated October results by team id; teams without a list skip the section.
export const TEAM_OCTOBER = {
  110: [
    { year: 2024, result: 'Lost AL Wild Card Series to Royals 0–2' },
    { year: 2023, result: 'Lost ALDS to Rangers 0–3 (101-win AL East champs)' },
    { year: 2016, result: 'Lost AL Wild Card Game at Toronto' },
    { year: 2014, result: 'Swept Tigers in ALDS; lost ALCS to Royals 0–4' },
    { year: 1983, result: 'World Series champions over the Phillies 4–1' },
    { year: 1970, result: 'World Series champions over the Reds 4–1' },
    { year: 1966, result: 'World Series champions, swept the Dodgers 4–0' },
  ],
};

export const FRANCHISES = {
  108: { homes: [[1961, 'Los Angeles Angels'], [1965, 'California Angels'], [1997, 'Anaheim Angels'], [2005, 'Los Angeles Angels of Anaheim'], [2016, 'Los Angeles Angels']], titles: [2002] },
  109: { homes: [[1998, 'Arizona Diamondbacks']], titles: [2001] },
  110: { homes: [[1901, 'Milwaukee Brewers'], [1902, 'St. Louis Browns'], [1954, 'Baltimore Orioles']], titles: [1966, 1970, 1983] },
  111: { homes: [[1901, 'Boston Americans'], [1908, 'Boston Red Sox']], titles: [1903, 1912, 1915, 1916, 1918, 2004, 2007, 2013, 2018] },
  112: { homes: [[1876, 'Chicago White Stockings'], [1903, 'Chicago Cubs']], titles: [1907, 1908, 2016] },
  113: { homes: [[1882, 'Cincinnati Red Stockings'], [1890, 'Cincinnati Reds']], titles: [1919, 1940, 1975, 1976, 1990] },
  114: { homes: [[1901, 'Cleveland Blues'], [1915, 'Cleveland Indians'], [2022, 'Cleveland Guardians']], titles: [1920, 1948] },
  115: { homes: [[1993, 'Colorado Rockies']], titles: [] },
  116: { homes: [[1901, 'Detroit Tigers']], titles: [1935, 1945, 1968, 1984] },
  117: { homes: [[1962, 'Houston Colt .45s'], [1965, 'Houston Astros']], titles: [2017, 2022] },
  118: { homes: [[1969, 'Kansas City Royals']], titles: [1985, 2015] },
  119: { homes: [[1884, 'Brooklyn Atlantics'], [1932, 'Brooklyn Dodgers'], [1958, 'Los Angeles Dodgers']], titles: [1955, 1959, 1963, 1965, 1981, 1988, 2020, 2024, 2025] },
  120: { homes: [[1969, 'Montreal Expos'], [2005, 'Washington Nationals']], titles: [2019] },
  121: { homes: [[1962, 'New York Mets']], titles: [1969, 1986] },
  133: { homes: [[1901, 'Philadelphia Athletics'], [1955, 'Kansas City Athletics'], [1968, 'Oakland Athletics'], [2025, 'Athletics (Sacramento)']], titles: [1910, 1911, 1913, 1929, 1930, 1972, 1973, 1974, 1989] },
  134: { homes: [[1882, 'Pittsburgh Alleghenys'], [1891, 'Pittsburgh Pirates']], titles: [1909, 1925, 1960, 1971, 1979] },
  135: { homes: [[1969, 'San Diego Padres']], titles: [] },
  136: { homes: [[1977, 'Seattle Mariners']], titles: [] },
  137: { homes: [[1883, 'New York Gothams'], [1885, 'New York Giants'], [1958, 'San Francisco Giants']], titles: [1905, 1921, 1922, 1933, 1954, 2010, 2012, 2014] },
  138: { homes: [[1882, 'St. Louis Brown Stockings'], [1900, 'St. Louis Cardinals']], titles: [1926, 1931, 1934, 1942, 1944, 1946, 1964, 1967, 1982, 2006, 2011] },
  139: { homes: [[1998, 'Tampa Bay Devil Rays'], [2008, 'Tampa Bay Rays']], titles: [] },
  140: { homes: [[1961, 'Washington Senators'], [1972, 'Texas Rangers']], titles: [2023] },
  141: { homes: [[1977, 'Toronto Blue Jays']], titles: [1992, 1993] },
  142: { homes: [[1901, 'Washington Senators'], [1961, 'Minnesota Twins']], titles: [1924, 1987, 1991] },
  143: { homes: [[1883, 'Philadelphia Phillies']], titles: [1980, 2008] },
  144: { homes: [[1871, 'Boston Red Stockings'], [1912, 'Boston Braves'], [1953, 'Milwaukee Braves'], [1966, 'Atlanta Braves']], titles: [1914, 1957, 1995, 2021] },
  145: { homes: [[1901, 'Chicago White Sox']], titles: [1906, 1917, 2005] },
  146: { homes: [[1993, 'Florida Marlins'], [2012, 'Miami Marlins']], titles: [1997, 2003] },
  147: { homes: [[1901, 'Baltimore Orioles'], [1903, 'New York Highlanders'], [1913, 'New York Yankees']], titles: [1923, 1927, 1928, 1932, 1936, 1937, 1938, 1939, 1941, 1943, 1947, 1949, 1950, 1951, 1952, 1953, 1956, 1958, 1961, 1962, 1977, 1978, 1996, 1998, 1999, 2000, 2009] },
  158: { homes: [[1969, 'Seattle Pilots'], [1970, 'Milwaukee Brewers']], titles: [2026] },
};

/** The most recent World Series, for Home's Postseason highlight. */
export const LATEST_WS = WS_HISTORY[0];
