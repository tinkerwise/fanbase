// ── Team data ─────────────────────────────────────────────────────
// Pure data, no browser globals, so Layout.astro can import it at build
// time for the head color script. MLB team id → id, nickname, full name,
// abbreviation, city, division ('AL East'; the league is its first word),
// and `color`, the brand color the site themes itself with
// (stored as-is; Layout.astro lightens or darkens it per theme until it has
// enough contrast). `colorDark` is used instead in dark mode where the
// primary is black or near-navy: those teams use their secondary color.
// `banner` colors Home's banners: [deep background, corner glow, trim for
// numbers, bars and buttons], from the team's own palette and a shade darker
// or lighter where text needs it. The trim must be readable on the deep color
// (4.5:1). The Orioles use their City Connect green and cream; the Cardinals
// lead with cardinal red and the Mariners with Northwest Green, so neither
// reads as another club's navy.
export const TEAM_CONFIG = {
  108: { id: 108, name: 'Angels',    fullName: 'Los Angeles Angels',    abbr: 'LAA', city: 'Los Angeles',   div: 'AL West',    color: '#BA0021', banner: ['#003263', '#BA0021', '#C4CED4'] },
  109: { id: 109, name: 'D-backs',   fullName: 'Arizona Diamondbacks',  abbr: 'AZ',  city: 'Arizona',       div: 'NL West',    color: '#A71930', banner: ['#A71930', '#000000', '#E3D4AD'] },
  110: { id: 110, name: 'Orioles',   fullName: 'Baltimore Orioles',     abbr: 'BAL', city: 'Baltimore',     div: 'AL East',    color: '#DF4601', banner: ['#1F4A33', '#3F7D5A', '#F3E4C4'] },
  111: { id: 111, name: 'Red Sox',   fullName: 'Boston Red Sox',        abbr: 'BOS', city: 'Boston',        div: 'AL East',    color: '#BD3039', banner: ['#0C2340', '#BD3039', '#F5F1E8'] },
  112: { id: 112, name: 'Cubs',      fullName: 'Chicago Cubs',          abbr: 'CHC', city: 'Chicago',       div: 'NL Central', color: '#0E3386', colorDark: '#CC3433', banner: ['#0E3386', '#CC3433', '#F5F1E8'] },
  113: { id: 113, name: 'Reds',      fullName: 'Cincinnati Reds',       abbr: 'CIN', city: 'Cincinnati',    div: 'NL Central', color: '#C6011F', banner: ['#9B0018', '#000000', '#F5F1E8'] },
  114: { id: 114, name: 'Guardians', fullName: 'Cleveland Guardians',   abbr: 'CLE', city: 'Cleveland',     div: 'AL Central', color: '#E31937', banner: ['#00385D', '#E50022', '#F5F1E8'] },
  115: { id: 115, name: 'Rockies',   fullName: 'Colorado Rockies',      abbr: 'COL', city: 'Colorado',      div: 'NL West',    color: '#8B5EA5', banner: ['#333366', '#8B5EA5', '#C4CED4'] },
  116: { id: 116, name: 'Tigers',    fullName: 'Detroit Tigers',        abbr: 'DET', city: 'Detroit',       div: 'AL Central', color: '#FA4616', banner: ['#0C2340', '#FA4616', '#F5F1E8'] },
  117: { id: 117, name: 'Astros',    fullName: 'Houston Astros',        abbr: 'HOU', city: 'Houston',       div: 'AL West',    color: '#EB6E1F', banner: ['#002D62', '#EB6E1F', '#F5F1E8'] },
  118: { id: 118, name: 'Royals',    fullName: 'Kansas City Royals',    abbr: 'KC',  city: 'Kansas City',   div: 'AL Central', color: '#004687', colorDark: '#BD9B60', banner: ['#004687', '#BD9B60', '#E0CBA0'] },
  119: { id: 119, name: 'Dodgers',   fullName: 'Los Angeles Dodgers',   abbr: 'LAD', city: 'Los Angeles',   div: 'NL West',    color: '#005A9C', banner: ['#005A9C', '#EF3E42', '#F5F1E8'] },
  120: { id: 120, name: 'Nationals', fullName: 'Washington Nationals',  abbr: 'WSH', city: 'Washington',    div: 'NL East',    color: '#AB0003', banner: ['#14225A', '#AB0003', '#F5F1E8'] },
  121: { id: 121, name: 'Mets',      fullName: 'New York Mets',         abbr: 'NYM', city: 'New York',      div: 'NL East',    color: '#002D72', colorDark: '#FF5910', banner: ['#002D72', '#FF5910', '#F5F1E8'] },
  133: { id: 133, name: 'Athletics', fullName: 'Athletics',             abbr: 'ATH', city: 'Sacramento',     div: 'AL West',    color: '#EFB21E', banner: ['#003831', '#EFB21E', '#EFB21E'] },
  134: { id: 134, name: 'Pirates',   fullName: 'Pittsburgh Pirates',    abbr: 'PIT', city: 'Pittsburgh',    div: 'NL Central', color: '#FDB827', banner: ['#27251F', '#FDB827', '#FDB827'] },
  135: { id: 135, name: 'Padres',    fullName: 'San Diego Padres',      abbr: 'SD',  city: 'San Diego',     div: 'NL West',    color: '#2F241D', colorDark: '#FFC425', banner: ['#2F241D', '#FFC425', '#FFC425'] },
  136: { id: 136, name: 'Mariners',  fullName: 'Seattle Mariners',      abbr: 'SEA', city: 'Seattle',       div: 'AL West',    color: '#0C2C56', colorDark: '#005C5C', banner: ['#00494A', '#0C2C56', '#C4CED4'] },
  137: { id: 137, name: 'Giants',    fullName: 'San Francisco Giants',  abbr: 'SF',  city: 'San Francisco', div: 'NL West',    color: '#FD5A1E', banner: ['#27251F', '#FD5A1E', '#EFD19F'] },
  138: { id: 138, name: 'Cardinals', fullName: 'St. Louis Cardinals',   abbr: 'STL', city: 'St. Louis',     div: 'NL Central', color: '#C41E3A', banner: ['#8C1529', '#0C2340', '#F5F1E8'] },
  139: { id: 139, name: 'Rays',      fullName: 'Tampa Bay Rays',        abbr: 'TB',  city: 'Tampa Bay',     div: 'AL East',    color: '#8FBCE6', banner: ['#092C5C', '#8FBCE6', '#8FBCE6'] },
  140: { id: 140, name: 'Rangers',   fullName: 'Texas Rangers',         abbr: 'TEX', city: 'Texas',         div: 'AL West',    color: '#C0111F', banner: ['#003278', '#C0111F', '#F5F1E8'] },
  141: { id: 141, name: 'Blue Jays', fullName: 'Toronto Blue Jays',     abbr: 'TOR', city: 'Toronto',       div: 'AL East',    color: '#134A8E', banner: ['#134A8E', '#E8291C', '#F5F1E8'] },
  142: { id: 142, name: 'Twins',     fullName: 'Minnesota Twins',       abbr: 'MIN', city: 'Minnesota',     div: 'AL Central', color: '#D31145', banner: ['#002B5C', '#D31145', '#F5F1E8'] },
  143: { id: 143, name: 'Phillies',  fullName: 'Philadelphia Phillies', abbr: 'PHI', city: 'Philadelphia',  div: 'NL East',    color: '#E81828', banner: ['#002D72', '#E81828', '#F5F1E8'] },
  144: { id: 144, name: 'Braves',    fullName: 'Atlanta Braves',        abbr: 'ATL', city: 'Atlanta',       div: 'NL East',    color: '#CE1141', banner: ['#13274F', '#CE1141', '#F5F1E8'] },
  145: { id: 145, name: 'White Sox', fullName: 'Chicago White Sox',     abbr: 'CWS', city: 'Chicago',       div: 'AL Central', color: '#27251F', colorDark: '#C4CED4', banner: ['#27251F', '#C4CED4', '#C4CED4'] },
  146: { id: 146, name: 'Marlins',   fullName: 'Miami Marlins',         abbr: 'MIA', city: 'Miami',         div: 'NL East',    color: '#00A3E0', banner: ['#004B67', '#EF3340', '#8EDCF7'] },
  147: { id: 147, name: 'Yankees',   fullName: 'New York Yankees',      abbr: 'NYY', city: 'New York',      div: 'AL East',    color: '#003087', colorDark: '#C4CED3', banner: ['#0C2340', '#C4CED3', '#C4CED3'] },
  158: { id: 158, name: 'Brewers',   fullName: 'Milwaukee Brewers',     abbr: 'MIL', city: 'Milwaukee',     div: 'NL Central', color: '#FFC52F', banner: ['#12284B', '#FFC52F', '#FFC52F'] },
};

// Abbreviations MLB has since changed, so old ?team= / ?view= links still
// resolve (config.js and Layout.astro's head script both check these)
export const LEGACY_ABBR = { ARI: 109, OAK: 133 };

// MLB id → URL slug: mlb.com paths, and the Front Office data files
// (src/data/front-office/<slug>.json)
export const TEAM_SLUG = {
  108: 'angels',    109: 'd-backs',      110: 'orioles',   111: 'red-sox',
  112: 'cubs',      113: 'reds',         114: 'guardians', 115: 'rockies',
  116: 'tigers',    117: 'astros',       118: 'royals',    119: 'dodgers',
  120: 'nationals', 121: 'mets',         133: 'athletics', 134: 'pirates',
  135: 'padres',    136: 'mariners',     137: 'giants',    138: 'cardinals',
  139: 'rays',      140: 'rangers',      141: 'blue-jays', 142: 'twins',
  143: 'phillies',  144: 'braves',       145: 'white-sox', 146: 'marlins',
  147: 'yankees',   158: 'brewers',
};
