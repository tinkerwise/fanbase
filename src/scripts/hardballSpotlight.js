// ── Hardball: spotlight and comparisons (Dec 2026) ────────────────
// The parts of Hardball meant to pull a visitor in, all drawn from
// public/hardball.json:
// - "Since your last visit": a welcome-back line counting new timeline
//   moments since the last lastUpdated this browser saw.
// - Spotlight (data.spotlight): the latest development, with count-up
//   stat tiles and a "claim check" deck that pairs each MLB claim with
//   the strongest pushback, revealed on request.
// - Hope gap (data.hope): MLB's yearly title odds by market half, shown
//   as the chance of seeing a title by a chosen age.
// - Share trend (data.shareTrend): MLB's players'-share series with the
//   union's counter-figure.
// - Then and now (data.thenNow): past stoppages explained simply and set
//   side by side with today's lockout.
import { esc, safeUrl } from './utils.js';
import { orgMark } from './orgMarks.js';

const $ = id => document.getElementById(id);
const SEEN_KEY = 'fb_hb_seen';
const CONF_LABEL = { confirmed: 'Confirmed', method: 'Method varies', party: 'Party source', disputed: 'Disputed', single: 'One source' };
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let D = null;

function links(keys = []) {
  return keys
    .map(k => D.refs?.[k])
    .filter(s => s && safeUrl(s.url))
    .map(s => `<a href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener">${esc(s.label)}</a>`)
    .join(' · ');
}

function conf(level) {
  if (!level) return '';
  return `<span class="hx-conf hx-conf--${esc(level)}" title="${esc(D.confidence?.[level] ?? '')}" tabindex="0">${esc(CONF_LABEL[level] ?? level)}</span>`;
}

const MON = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
const shortDate = iso => `${MON[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}`;

// ── Since your last visit ─────────────────────────────────────────
// Stores the lastUpdated this browser has seen. On a later visit after an
// update, counts timeline moments dated after it (up to today).
function renderSince() {
  const el = $('hbSince');
  if (!el || !D.lastUpdated) return;
  let seen = null;
  try { seen = localStorage.getItem(SEEN_KEY); localStorage.setItem(SEEN_KEY, D.lastUpdated); } catch { return; }
  if (!seen || seen >= D.lastUpdated) return;
  const today = new Date().toISOString().slice(0, 10);
  const fresh = (D.timeline ?? []).filter(t => t.date > seen && t.date <= today);
  el.innerHTML = `<p class="hbs-since" role="status">
    <span class="hbs-since-dot" aria-hidden="true"></span>
    <span><b>Welcome back.</b> Since your last visit (${esc(shortDate(seen))}), Hardball has been updated${fresh.length ? ` with ${fresh.length} new moment${fresh.length === 1 ? '' : 's'} on the timeline` : ''}.</span>
    ${fresh.length ? '<a href="#timeline">See what\'s new</a>' : ''}
    <button type="button" class="hbs-since-x" aria-label="Dismiss">×</button></p>`;
  el.querySelector('.hbs-since-x').addEventListener('click', () => { el.innerHTML = ''; });
}

// ── Spotlight ─────────────────────────────────────────────────────
function fmtStat(s, v) {
  const n = s.decimals ? v.toFixed(s.decimals) : Math.round(v).toLocaleString('en-US');
  return `${s.prefix ?? ''}${n}${s.suffix ?? ''}`;
}

// Count each stat up from zero the first time it scrolls into view
function countUp(root, stats) {
  const nums = [...root.querySelectorAll('[data-stat]')];
  const run = el => {
    const s = stats[Number(el.dataset.stat)];
    if (reduceMotion()) { el.textContent = fmtStat(s, s.value); return; }
    const t0 = performance.now();
    const dur = 900;
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = fmtStat(s, s.value * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
  }), { threshold: 0.6 });
  nums.forEach(el => io.observe(el));
}

function renderSpotlight() {
  const S = D.spotlight;
  const el = $('hbSpot');
  if (!S || !el) return;
  const claims = S.claims ?? [];
  const stats = S.stats ?? [];
  el.innerHTML = `
    <div class="hbs-spot-card">
      <div class="hbs-spot-top">
        <p class="hbs-spot-kick"><span class="hbs-live" aria-hidden="true"></span>${esc(S.kicker ?? 'Latest')} · ${esc(shortDate(S.date))}</p>
        <h2 class="hbs-spot-title">${esc(S.title)}</h2>
        <p class="hbs-spot-dek">${esc(S.dek ?? '')}</p>
      </div>
      ${stats.length ? `<div class="hbs-spot-stats">${stats.map((s, i) => `
        <div class="hbs-stat">
          <span class="hbs-stat-n" data-stat="${i}">${esc(fmtStat(s, s.value))}</span>
          <span class="hbs-stat-l">${esc(s.label)}</span>
          <span class="hbs-stat-c">${conf(s.conf)}</span>
        </div>`).join('')}</div>` : ''}
      ${claims.length ? `
      <div class="hbs-deck" id="hbDeck">
        <div class="hbs-deck-head">
          <h3 class="hbs-deck-h">Claim check</h3>
          <p class="hbs-deck-sub">Read MLB's claim, decide what you think, then see the pushback.</p>
        </div>
        <div class="hbs-deck-tags" role="tablist" aria-label="Claims">
          ${claims.map((c, i) => `<button type="button" role="tab" class="hbs-chip" data-claim="${i}" aria-selected="${i === 0}" aria-controls="hbClaim">${esc(c.tag)}</button>`).join('')}
        </div>
        <div class="hbs-claim" id="hbClaim" role="tabpanel" aria-live="polite"></div>
        <div class="hbs-deck-nav">
          <button type="button" class="hbs-chip" data-step="-1" aria-label="Previous claim">‹ Prev</button>
          <span class="hbs-deck-count" id="hbDeckCount"></span>
          <button type="button" class="hbs-chip" data-step="1" aria-label="Next claim">Next ›</button>
        </div>
      </div>` : ''}
      <p class="hbs-spot-src">${D.refs?.['mlb-letter'] ? `<a class="hbs-spot-read" href="${esc(safeUrl(D.refs['mlb-letter'].url))}" target="_blank" rel="noopener">Read the full letter (PDF)</a> · ` : ''}${links((S.sources ?? []).filter(k => k !== 'mlb-letter'))}</p>
    </div>`;
  countUp(el, stats);
  if (!claims.length) return;

  let at = 0;
  const shown = new Set();
  const draw = () => {
    const c = claims[at];
    const open = shown.has(at);
    $('hbClaim').innerHTML = `
      <div class="hbs-claim-side hbs-claim-side--mlb">
        <p class="hbs-claim-who">${orgMark('mlb') || 'MLB'} <span>says</span></p>
        <p class="hbs-claim-text">${esc(c.mlb)}</p>
      </div>
      <div class="hbs-claim-side hbs-claim-side--push${open ? ' is-open' : ''}">
        ${open ? `
          <p class="hbs-claim-who"><span>The pushback</span></p>
          <p class="hbs-claim-text">${esc(c.push)}</p>
          <p class="hbs-claim-src">${conf(c.conf)} ${links(c.sources)}</p>`
        : '<button type="button" class="hbs-reveal" id="hbReveal">See the pushback</button>'}
      </div>`;
    $('hbDeckCount').textContent = `${at + 1} of ${claims.length}${shown.size ? ` · ${shown.size} checked` : ''}`;
    el.querySelectorAll('[data-claim]').forEach(b => {
      b.setAttribute('aria-selected', String(Number(b.dataset.claim) === at));
      b.classList.toggle('is-done', shown.has(Number(b.dataset.claim)));
    });
    $('hbReveal')?.addEventListener('click', () => { shown.add(at); draw(); });
  };
  const go = i => { at = (i + claims.length) % claims.length; draw(); };
  el.querySelector('.hbs-deck-tags').addEventListener('click', e => {
    const b = e.target.closest('[data-claim]');
    if (b) go(Number(b.dataset.claim));
  });
  el.querySelector('.hbs-deck-nav').addEventListener('click', e => {
    const b = e.target.closest('[data-step]');
    if (b) go(at + Number(b.dataset.step));
  });
  // Arrow keys within the deck, swipes on touch screens
  $('hbDeck').addEventListener('keydown', e => {
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight') { go(at + 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { go(at - 1); e.preventDefault(); }
  });
  let x0 = null;
  $('hbClaim').addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  $('hbClaim').addEventListener('touchend', e => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) go(at + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  draw();
}

// ── Hope gap ──────────────────────────────────────────────────────
// Each group's yearly title odds p give the chance of at least one title
// in `age` years: 1 − (1 − p)^age. "Equal" is 1 in 30 for every team.
function renderHope() {
  const H = D.hope;
  const el = $('hxHope');
  if (!H || !el) return;
  const groups = [
    { key: 'top', label: '15 biggest markets', p: H.annual.top / 100 },
    { key: 'eq', label: 'If every team had an equal shot', p: 1 / (H.teams ?? 30) },
    { key: 'bottom', label: '15 smallest markets', p: H.annual.bottom / 100 },
  ];
  const chance = (p, age) => 1 - (1 - p) ** age;
  const halfAge = p => Math.ceil(Math.log(0.5) / Math.log(1 - p));
  el.innerHTML = `
    <div class="hx-hope">
      <label class="hx-hope-age">If you're a fan from birth, by age <output id="hxHopeAgeOut">12</output>
        <input type="range" id="hxHopeAge" min="5" max="80" step="1" value="12" aria-describedby="hxHopeRead">
      </label>
      <div class="hx-hope-bars">${groups.map(g => `
        <div class="hx-hope-row hx-hope-row--${g.key}">
          <span class="hx-hope-l">${esc(g.label)}</span>
          <span class="hx-hope-track"><span class="hx-hope-fill" data-g="${g.key}"></span></span>
          <span class="hx-hope-v" data-v="${g.key}"></span>
        </div>`).join('')}</div>
      <p class="hx-readout" id="hxHopeRead" aria-live="polite"></p>
      <p class="hx-note">${conf(H.conf)} ${esc(H.note ?? '')} ${links(H.sources)}</p>
    </div>`;
  const input = $('hxHopeAge');
  const show = () => {
    const age = Number(input.value);
    $('hxHopeAgeOut').textContent = String(age);
    groups.forEach(g => {
      const c = chance(g.p, age);
      el.querySelector(`[data-g="${g.key}"]`).style.width = `${(c * 100).toFixed(1)}%`;
      el.querySelector(`[data-v="${g.key}"]`).textContent = `${Math.round(c * 100)}%`;
    });
    const [top, , bottom] = groups;
    $('hxHopeRead').innerHTML = `By age ${age}, a big-market fan has about a <b>${Math.round(chance(top.p, age) * 100)}%</b> chance of having seen a title, and a small-market fan about <b>${Math.round(chance(bottom.p, age) * 100)}%</b>. Coin-flip odds come at about age ${halfAge(top.p)} in a big market and ${halfAge(bottom.p)} in a small one.`;
  };
  input.addEventListener('input', show);
  show();
}

// ── Players' share over time ──────────────────────────────────────
function renderShareTrend() {
  const T = D.shareTrend;
  const el = $('hxShareTrend');
  if (!T || !el) return;
  const lo = 40, hi = 60;
  const h = v => ((v - lo) / (hi - lo)) * 100;
  el.innerHTML = `
    <h3 class="hx-subhead">MLB's count, over time</h3>
    <div class="hx-trend" role="img" aria-label="${esc(`Players' share of revenue by MLB's count: ${T.points.map(([l, v]) => `${l} ${v}%`).join(', ')}. The union says more than ${T.union.value}%.`)}">
      <span class="hx-trend-line" style="bottom:${h(50)}%"><em>50-50</em></span>
      <span class="hx-trend-line hx-trend-line--pa" style="bottom:${h(T.union.value)}%"><em>${esc(T.union.label)}</em></span>
      ${T.points.map(([l, v]) => `
        <span class="hx-trend-col">
          <span class="hx-trend-bar" style="height:${h(v)}%"><b>${v}%</b></span>
          <span class="hx-trend-x">${esc(l)}</span>
        </span>`).join('')}
    </div>
    <p class="hx-note">${conf(T.conf)} ${esc(T.note ?? '')} ${links(T.sources)} · Union: ${links(T.union.sources)}</p>`;
}

// ── Then and now ──────────────────────────────────────────────────
function renderThenNow() {
  const T = D.thenNow;
  const el = $('hxThenNow');
  if (!T || !el) return;
  const eras = T.eras ?? [];
  const stops = D.stoppages ?? [];
  const now = stops.find(s => !s.end);
  const nowDays = now?.since ? Math.max(1, Math.floor((Date.now() - new Date(now.since)) / 86400000) + 1) : null;
  const statFor = years => stops.find(s => s.years.replace('–', '-') === years);
  el.innerHTML = `
    <p class="hx-tn-intro">${esc(T.intro)}</p>
    <ul class="hx-tn-pat">${(T.patterns ?? []).map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    <div class="hx-seg hx-tn-tabs" role="tablist" aria-label="Pick a past stoppage">
      ${eras.map((e, i) => `<button type="button" role="tab" data-era="${i}" aria-selected="${i === eras.length - 2}">${esc(e.years.replace('-', '–'))}</button>`).join('')}
    </div>
    <div class="hx-tn" id="hxTn" aria-live="polite"></div>`;
  const draw = i => {
    const e = eras[i];
    const s = statFor(e.years);
    const rows = [
      ['Who stopped work', e.who, T.now.who],
      ['When it started', e.when, T.now.when],
      ['How long', s?.days ? `${s.days} days` : '', nowDays ? `${nowDays} days so far` : 'Ongoing'],
      ['Games lost', s ? (s.games ? s.games.toLocaleString('en-US') : 'None') : '', 'None yet'],
      ['Salary cap on the table?', e.cap, T.now.cap],
      ['How it ended', e.ended, T.now.ended],
    ];
    $('hxTn').innerHTML = `
      <div class="hx-tn-story">
        <p class="hx-tn-eli"><span class="hx-tn-badge">Explain it simply</span></p>
        <p>${esc(e.eli12)}</p>
      </div>
      <div class="hx-tn-cols">
        <div class="hx-tn-col hx-tn-col--same"><h4>Sounds familiar</h4><ul>${e.same.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div class="hx-tn-col hx-tn-col--diff"><h4>What's different</h4><ul>${e.diff.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      </div>
      <table class="hx-tn-table">
        <caption class="hbs-sr">${esc(e.years)} compared with the current lockout</caption>
        <thead><tr><th scope="col"></th><th scope="col">${esc(e.years.replace('-', '–'))}</th><th scope="col">Now (2026–)</th></tr></thead>
        <tbody>${rows.map(([k, a, b]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody>
      </table>
      <p class="hx-src">${links(e.sources)}</p>`;
    el.querySelectorAll('[data-era]').forEach(b => b.setAttribute('aria-selected', String(Number(b.dataset.era) === i)));
  };
  el.querySelector('.hx-tn-tabs').addEventListener('click', ev => {
    const b = ev.target.closest('[data-era]');
    if (b) draw(Number(b.dataset.era));
  });
  // Open on 1994–95, the closest match to today's cap fight
  draw(Math.max(0, eras.length - 2));
}

export function initSpotlight(data) {
  D = data;
  for (const part of [renderSince, renderSpotlight, renderHope, renderShareTrend, renderThenNow]) {
    try { part(); } catch (err) { console.error('Hardball:', part.name, err); }
  }
}
