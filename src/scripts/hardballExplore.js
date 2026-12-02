// ── Hardball Explorer (/hardball/explore/) ────────────────────────
// Interactive companion to Hardball (#20): the CBA, both sides'
// arguments, team payrolls against a cap and floor, player pay, the
// revenue split and past stoppages. Content is public/hardball-data.json
// (every figure sourced, dated and labeled for confidence); the status
// strip and lockout clock reuse hardball.json. Charts are plain HTML/SVG.
import './theme.js';
import { esc, safeUrl } from './utils.js';
import { loadHardball, stoppageClock } from './season.js';
import { PICKED_TEAM_ID } from './config.js';
import { orgMark } from './orgMarks.js';

const $ = id => document.getElementById(id);
const PRIS_KEY = 'fb_hx_priorities';
const SIDE = { mlb: 'MLB', mlbpa: 'MLBPA', neutral: 'Independent', both: 'Both', agent: 'Player agent' };
const CONF_LABEL = { confirmed: 'Confirmed', method: 'Method varies', party: 'Party source', disputed: 'Disputed', single: 'One source' };

let D = null;

// ── Shared bits ───────────────────────────────────────────────────
function links(keys = []) {
  return keys
    .map(k => D.sources[k])
    .filter(s => s && safeUrl(s.url))
    .map(s => `<a href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener">${esc(s.label)}</a>`)
    .join(' · ');
}

function conf(level, note = '') {
  if (!level) return '';
  const tip = [D.confidence[level] ?? '', note].filter(Boolean).join(' ');
  return `<span class="hx-conf hx-conf--${esc(level)}" title="${esc(tip)}" tabindex="0">${esc(CONF_LABEL[level] ?? level)}</span>`;
}

const money = m => (m >= 1000 ? `$${(m / 1000).toFixed(1)}B` : m >= 10 ? `$${m.toFixed(1)}M` : m >= 1 ? `$${m.toFixed(2)}M` : `$${Math.round(m * 1000)}K`);

function segmented(el, attr, onPick) {
  el.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    el.querySelectorAll('button').forEach(x => x.setAttribute('aria-selected', String(x === b)));
    onPick(b.dataset[attr]);
  });
}

function store(key, value) {
  try {
    if (value === undefined) return JSON.parse(localStorage.getItem(key) ?? 'null');
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* storage blocked: picks just won't persist */ }
  return null;
}

// ── Status strip with the lockout clock ───────────────────────────
function renderStatus(hb) {
  const s = hb.status ?? {};
  const pad = n => String(n).padStart(2, '0');
  $('hxStatus').innerHTML = `
    <div class="hx-status-row">
      <span class="hb-badge hb-badge--${s.code === 'lockout' ? 'stop' : 'talks'}">${esc(s.code === 'lockout' ? 'Lockout' : 'Negotiating')}</span>
      <span class="hx-status-clock" id="hxClock" role="timer"></span>
    </div>
    <p class="hx-status-head">${esc(s.headline ?? '')}</p>
    <a class="hx-status-link" href="${import.meta.env.BASE_URL}hardball/">Latest news, positions and timeline on Hardball →</a>`;
  const tick = () => {
    const c = stoppageClock(hb);
    const el = $('hxClock');
    if (!el) return;
    if (!c) { el.textContent = ''; return; }
    el.textContent = c.started
      ? `Day ${c.days + 1} · ${c.days}d ${pad(c.h)}h ${pad(c.m)}m ${pad(c.s)}s`
      : `Begins in ${c.days ? `${c.days}d ` : ''}${pad(c.h)}h ${pad(c.m)}m ${pad(c.s)}s`;
  };
  tick();
  setInterval(tick, 1000);
}

function renderLegend() {
  $('hxLegend').innerHTML = `<span class="hx-legend-title">How solid is it?</span> ` +
    ['confirmed', 'method', 'party', 'disputed'].map(k => `<span class="hx-legend-item">${conf(k)} <span>${esc(D.confidence[k])}</span></span>`).join('');
}

// ── How a career is paid ──────────────────────────────────────────
function renderCareer(mode = 'now') {
  $('hxCareer').innerHTML = D.career.map((c, i) => `
    <li class="hx-stage">
      <button type="button" class="hx-stage-btn" aria-expanded="${i === 1}" aria-controls="hxStage${i}">
        <span class="hx-stage-when">${esc(c.when)}</span>
        <span class="hx-stage-name">${esc(c.stage)}</span>
      </button>
      <div class="hx-stage-body hx-stage-body--${esc(mode)}" id="hxStage${i}"${i === 1 ? '' : ' hidden'}>
        <p>${esc(c[mode])}</p>
        ${mode !== 'now' ? `<p class="hx-src">${links(c.sources)}</p>` : ''}
      </div>
    </li>`).join('');
}

function wireCareer() {
  document.querySelectorAll('.hx-mode-mark').forEach(el => { el.outerHTML = orgMark(el.dataset.org); });
  let mode = 'now';
  renderCareer(mode);
  segmented($('hxCareerMode'), 'mode', m => {
    const open = [...document.querySelectorAll('.hx-stage-btn')].map(b => b.getAttribute('aria-expanded') === 'true');
    mode = m;
    renderCareer(mode);
    document.querySelectorAll('.hx-stage-btn').forEach((b, i) => {
      b.setAttribute('aria-expanded', String(open[i]));
      b.nextElementSibling.hidden = !open[i];
    });
  });
  $('hxCareer').addEventListener('click', e => {
    const b = e.target.closest('.hx-stage-btn');
    if (!b) return;
    const on = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(on));
    b.nextElementSibling.hidden = !on;
  });
}

// ── Argument map ──────────────────────────────────────────────────
function renderArgs() {
  $('hxArgs').innerHTML = D.arguments.map(a => `
    <article class="hx-arg hx-arg--${esc(a.side)}">
      <span class="hx-arg-side">${!a.speaker && orgMark(a.side) ? orgMark(a.side) : esc(a.speaker ?? SIDE[a.side] ?? a.side)}${a.side === 'neutral' ? '' : ' says'}</span>
      <h3 class="hx-arg-claim">${esc(a.claim)}</h3>
      <div class="hx-arg-cols">
        <div><h4>Backs it up</h4><ul>${a.support.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
        <div><h4>Complicates it</h4><ul>${a.complicate.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
      </div>
      <p class="hx-arg-reply"><strong>${a.side === 'neutral' ? 'Takeaway' : 'The other side'}:</strong> ${esc(a.reply)}</p>
      <p class="hx-src">${links(a.sources)}</p>
    </article>`).join('');
}

// ── Voices ────────────────────────────────────────────────────────
// Perspectives from inside and outside the talks, each labeled with
// who's speaking (voiceTypes) and their stake, plus a question to think about.
function renderVoices(filter = 'all') {
  const T = D.voiceTypes;
  const used = [...new Set(D.voices.map(v => v.type))];
  $('hxVoiceFilter').innerHTML = [['all', 'Everyone'], ...used.map(t => [t, T[t]?.label ?? t])]
    .map(([id, label]) => `<button type="button" class="hx-pri" data-type="${esc(id)}" aria-pressed="${id === filter}">${esc(label)}</button>`).join('');
  const list = D.voices.filter(v => filter === 'all' || v.type === filter);
  $('hxVoices').innerHTML = list.map(v => `
    <article class="hx-voice hx-voice--${esc(v.type)}">
      <span class="hx-voice-type" title="${esc(T[v.type]?.desc ?? '')}">${esc(T[v.type]?.label ?? v.type)}${v.org ? ` ${orgMark(v.org)}` : ''}</span>
      <h3 class="hx-voice-who">${esc(v.who)} <span>${esc(v.role)}</span></h3>
      <p class="hx-voice-stake"><strong>At stake:</strong> ${esc(v.stake)}</p>
      <p class="hx-voice-view">${esc(v.view)}</p>
      ${v.quote ? `<blockquote class="hx-voice-quote">“${esc(v.quote)}”</blockquote>` : ''}
      <p class="hx-voice-think"><strong>Think about it:</strong> ${esc(v.think)}</p>
      <p class="hx-src">${links(v.sources)}</p>
    </article>`).join('');
}

function wireVoices() {
  renderVoices();
  $('hxVoiceFilter').addEventListener('click', e => {
    const b = e.target.closest('.hx-pri');
    if (b) renderVoices(b.dataset.type);
  });
}

// ── Who else pays (stoppage ripple by calendar milestone) ────────
function renderRipple(id) {
  const st = D.ripple.stages.find(s => s.id === id);
  $('hxRippleSteps').querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.stage === id)));
  const now = new Date();
  const reached = now >= new Date(`${st.date}T00:00:00-05:00`);
  $('hxRipple').innerHTML = `
    <h3 class="hx-ripple-title">${esc(st.title)} <span class="hx-dim">${reached ? 'Under way' : `If the lockout lasts to ${esc(st.label)}`}</span></h3>
    <div class="hx-ripple-grid">
      ${st.who.map(w => `
        <div class="hx-ripple-card">
          <h4>${esc(w.name)} ${conf(w.confidence, w.note ?? '')}</h4>
          <p>${esc(w.text)}</p>
          ${w.note ? `<p class="hx-note">${esc(w.note)}</p>` : ''}
          <p class="hx-src">${links(w.sources)}</p>
        </div>`).join('')}
    </div>
    <p class="hx-ripple-note">${esc(st.note)}</p>`;
}

function wireRipple() {
  const R = D.ripple;
  $('hxRippleIntro').textContent = R.intro;
  $('hxRippleSteps').innerHTML = R.stages.map(s => `<button type="button" role="tab" data-stage="${esc(s.id)}" aria-selected="false">${esc(s.label)}</button>`).join('');
  // Open on the latest milestone already reached
  const now = new Date();
  const current = [...R.stages].reverse().find(s => now >= new Date(`${s.date}T00:00:00-05:00`)) ?? R.stages[0];
  renderRipple(current.id);
  $('hxRippleSteps').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) renderRipple(b.dataset.stage);
  });
}

// ── Payroll explorer ──────────────────────────────────────────────
let payLine = 'mlb2028';
let paySort = 'payroll';

function renderPayroll() {
  const P = D.payrolls;
  const line = D.lines[payLine];
  const max = Math.max(...P.teams.map(t => t.payroll), line.cap) * 1.04;
  const pct = v => `${(v / max) * 100}%`;
  const teams = [...P.teams].sort((a, b) => paySort === 'wins' ? b.w - a.w : b.payroll - a.payroll);
  const zone = t => t.payroll > line.cap ? 'over' : (line.floor && t.payroll < line.floor ? 'under' : 'ok');

  const over = P.teams.filter(t => zone(t) === 'over');
  const under = P.teams.filter(t => zone(t) === 'under');
  const cut = over.reduce((s, t) => s + t.payroll - line.cap, 0);
  const add = under.reduce((s, t) => s + line.floor - t.payroll, 0);
  $('hxPayReadout').innerHTML = line.floor
    ? `<strong>${esc(line.label)}:</strong> cap ${money(line.cap)}, floor ${money(line.floor)}. <span class="hx-k hx-k--over">${over.length} teams over</span> would cut about ${money(cut)}; <span class="hx-k hx-k--under">${under.length} under</span> would add about ${money(add)}. ${links(line.sources)}`
    : `<strong>${esc(line.label)}:</strong> ${money(line.cap)}. ${over.length} teams are past it and pay a tax on the overage, but there is no limit. ${links(line.sources)}`;

  $('hxPayChart').innerHTML = `
    <div class="hx-bars" role="img" aria-label="${esc(`2026 payrolls for 30 teams, ${over.length} above ${money(line.cap)}${line.floor ? ` and ${under.length} below ${money(line.floor)}` : ''}`)}">
      <div class="hx-bar-lines" aria-hidden="true">
        <span class="hx-vline hx-vline--cap" style="left:${pct(line.cap)}"><span>${line.floor ? 'Cap' : 'Tax line'} ${money(line.cap)}</span></span>
        ${line.floor ? `<span class="hx-vline hx-vline--floor" style="left:${pct(line.floor)}"><span>Floor ${money(line.floor)}</span></span>` : ''}
      </div>
      ${teams.map(t => `
        <div class="hx-bar-row${t.id === PICKED_TEAM_ID ? ' hx-bar-row--mine' : ''}">
          <span class="hx-bar-name">${esc(t.name)}</span>
          <span class="hx-bar-track"><span class="hx-bar hx-bar--${zone(t)}" style="width:${pct(t.payroll)}"></span></span>
          <span class="hx-bar-val">${money(t.payroll)} <span class="hx-dim">${t.w}–${t.l}</span></span>
        </div>`).join('')}
    </div>
    <details class="hx-table"><summary>Show as a table</summary>
      <table><thead><tr><th>Team</th><th>2026 payroll (est.)</th><th>2026 record</th></tr></thead>
      <tbody>${teams.map(t => `<tr><td>${esc(t.name)}</td><td>${money(t.payroll)}</td><td>${t.w}–${t.l}</td></tr>`).join('')}</tbody></table>
    </details>`;
}

function correlation(xs, ys) {
  const n = xs.length;
  const mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) ** 2; syy += (ys[i] - my) ** 2; }
  return sxy / Math.sqrt(sxx * syy);
}

function renderScatter() {
  const T = D.payrolls.teams;
  const r = correlation(T.map(t => t.payroll), T.map(t => t.w));
  // Narrow screens get a narrower drawing so labels stay readable
  const narrow = ($('hxScatter').clientWidth || 640) < 520;
  const W = narrow ? 400 : 640, H = narrow ? 340 : 360, L = 40, R = 12, TOP = 14, B = 40;
  const x0 = 50, x1 = 420, y0 = 55, y1 = 110;
  const X = v => L + ((v - x0) / (x1 - x0)) * (W - L - R);
  const Y = v => H - B - ((v - y0) / (y1 - y0)) * (H - TOP - B);
  const label = new Set([119, 121, 139, 158, 115, PICKED_TEAM_ID]);
  const strength = Math.abs(r) < 0.3 ? 'weak' : Math.abs(r) < 0.6 ? 'moderate' : 'strong';
  $('hxScatterSub').textContent = `Each dot is a team. In 2026 the link between payroll and wins was ${strength} (correlation ${r.toFixed(2)}, where 1 would be a perfect match). One season is a small sample: see MLB's 1998–2025 figure above for the long run.`;
  const xt = narrow ? [100, 250, 400] : [100, 200, 300, 400], yt = [60, 70, 81, 90, 100, 110];
  $('hxScatter').innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" class="hx-svg" role="img" aria-label="${esc(`Scatter of 2026 payroll against wins for 30 teams; correlation ${r.toFixed(2)}`)}">
      ${yt.map(v => `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" class="hx-grid${v === 81 ? ' hx-grid--mid' : ''}"/><text x="${L - 6}" y="${Y(v) + 4}" class="hx-tick" text-anchor="end">${v}</text>`).join('')}
      ${xt.map(v => `<text x="${X(v)}" y="${H - B + 16}" class="hx-tick" text-anchor="middle">$${v}M</text>`).join('')}
      <text x="${(W + L) / 2}" y="${H - 6}" class="hx-axis" text-anchor="middle">2026 payroll (estimated)</text>
      <text x="12" y="${(H - B) / 2}" class="hx-axis" text-anchor="middle" transform="rotate(-90 12 ${(H - B) / 2})">Wins</text>
      <text x="${W - R}" y="${Y(81) - 5}" class="hx-tick" text-anchor="end">.500</text>
      ${T.map(t => `<circle cx="${X(t.payroll)}" cy="${Y(t.w)}" r="${t.id === PICKED_TEAM_ID ? 7 : 5}" class="hx-dot${t.id === PICKED_TEAM_ID ? ' hx-dot--mine' : ''}"><title>${esc(`${t.name}: ${money(t.payroll)}, ${t.w}–${t.l}`)}</title></circle>`).join('')}
      ${T.filter(t => label.has(t.id)).map(t => `<text x="${X(t.payroll) + 8}" y="${Y(t.w) + 4}" class="hx-dot-label${t.id === PICKED_TEAM_ID ? ' hx-dot-label--mine' : ''}">${esc(t.name)}</text>`).join('')}
    </svg>`;
}

function renderPayFacts() {
  const P = D.payrolls;
  $('hxPayFacts').innerHTML = D.payrollFacts.map(f => `
    <div class="hx-fact">
      <span class="hx-fact-val">${esc(f.value)}</span>
      <span class="hx-fact-label">${esc(f.label)} ${conf(f.confidence)}</span>
      <span class="hx-fact-detail">${esc(f.detail)}</span>
      <span class="hx-src">${links(f.sources)}</span>
    </div>`).join('');
  $('hxPayNote').innerHTML = `${conf(P.confidence)} <strong>About these payrolls:</strong> ${esc(P.method)} ${esc(P.note)} Records: ${esc(P.winsSource)}. ${links(P.sources)}`;
}

function wirePayroll() {
  renderPayroll();
  renderScatter();
  renderPayFacts();
  segmented($('hxLines'), 'line', l => { payLine = l; renderPayroll(); });
  let wasNarrow = $('hxScatter').clientWidth < 520;
  addEventListener('resize', () => {
    const n = $('hxScatter').clientWidth < 520;
    if (n !== wasNarrow) { wasNarrow = n; renderScatter(); }
  });
  $('hxSort').addEventListener('change', e => { paySort = e.target.value; renderPayroll(); });
}

// ── Player pay ────────────────────────────────────────────────────
function renderSalaries() {
  const S = D.salaries;
  const max = Math.log10(Math.max(...S.ladder.map(l => l.value)) * 1.3);
  const min = Math.log10(0.5);
  const pos = v => ((Math.log10(v) - min) / (max - min)) * 100;
  $('hxLadder').innerHTML = `
    <ol class="hx-ladder">
      ${S.ladder.map(l => `
        <li class="hx-rung">
          <span class="hx-rung-label">${esc(l.label)} ${conf(l.confidence, l.note ?? '')}</span>
          <span class="hx-rung-track"><span class="hx-rung-bar" style="width:${pos(l.value)}%"></span><span class="hx-rung-val">${money(l.value)}</span></span>
          ${l.note ? `<span class="hx-rung-note">${esc(l.note)}</span>` : ''}
          <span class="hx-src">${links(l.sources)}</span>
        </li>`).join('')}
    </ol>
    <p class="hx-note">Bars use a log scale so the minimum and the top salary fit on one chart: equal steps right mean the pay multiplies, not adds.</p>`;

  const total = S.players;
  $('hxConc').innerHTML = `
    <div class="hx-stack" role="img" aria-label="${esc(S.concentrationNote)}">
      ${S.concentration.map((c, i) => `<span class="hx-stack-seg hx-stack-seg--${i}" style="width:${c.share}%"><b>${c.share}%</b></span>`).join('')}
    </div>
    <div class="hx-stack hx-stack--people" aria-hidden="true">
      ${S.concentration.map((c, i) => `<span class="hx-stack-seg hx-stack-seg--${i}" style="width:${(c.players / total) * 100}%"></span>`).join('')}
    </div>
    <ul class="hx-stack-key">
      ${S.concentration.map((c, i) => `<li><span class="hx-sw hx-stack-seg--${i}"></span>${esc(c.label)}: ${c.share}% of the money, ${c.players} of ${total} players</li>`).join('')}
    </ul>
    <p class="hx-note">Top bar: share of all salaries. Bottom bar: share of players. ${conf('confirmed')} ${links(S.concentrationSources)}</p>`;
  $('hxSalNote').innerHTML = `${esc(S.method)} ${S.players} players, ${esc(S.asOf)}.`;
}

// ── Revenue split ─────────────────────────────────────────────────
function renderSplit() {
  const R = D.revenue;
  const lo = 40, hi = 60;
  const at = v => ((v - lo) / (hi - lo)) * 100;
  $('hxSplit').innerHTML = `
    <div class="hx-split-out" aria-live="polite">
      <span class="hx-split-share" id="hxShare">50%</span>
      <span class="hx-split-money" id="hxShareMoney"></span>
    </div>
    <div class="hx-split-scale">
      <input type="range" id="hxShareIn" min="${lo}" max="${hi}" step="0.5" value="50" aria-label="Players' share of revenue, percent">
      <div class="hx-split-marks">
        ${R.markers.map(m => `<button type="button" class="hx-mark hx-mark--${esc(m.who)}" style="left:${at(m.share)}%" data-share="${m.share}">${m.share}%</button>`).join('')}
      </div>
    </div>
    <ul class="hx-split-key">${R.markers.map(m => `<li>${orgMark(m.who) || `<span class="hx-sw hx-sw--${esc(m.who)}"></span>`} <b>${m.share}%</b> ${esc(m.label)}</li>`).join('')}</ul>
    <p class="hx-note">${conf(R.confidence)} Dollars use MLB's ${R.totalYear} revenue of $${R.total}B (${links(R.totalSources)}) for scale. The sides don't agree on that base either.</p>
    <h3 class="hx-subhead">Why the numbers don't match</h3>
    <ul class="hx-why">${R.why.map(w => `<li>${esc(w)}</li>`).join('')}</ul>
    <p class="hx-src">${links([...new Set(R.markers.flatMap(m => m.sources))])}</p>`;
  const input = $('hxShareIn');
  const show = () => {
    const v = Number(input.value);
    $('hxShare').textContent = `${v}%`;
    const players = R.total * v / 100;
    const gap = R.total * (v - 50) / 100;
    $('hxShareMoney').textContent = `≈ $${players.toFixed(2)}B to players${v !== 50 ? `, ${gap > 0 ? '$' + gap.toFixed(2) + 'B more' : '$' + (-gap).toFixed(2) + 'B less'} than a 50-50 split` : ''}`;
  };
  input.addEventListener('input', show);
  $('hxSplit').addEventListener('click', e => {
    const b = e.target.closest('.hx-mark');
    if (!b) return;
    input.value = b.dataset.share;
    show();
  });
  show();
}

// ── Past stoppages ────────────────────────────────────────────────
function renderHistory() {
  const now = new Date();
  const rows = D.stoppages.map(s => {
    let days = s.days;
    if (days == null && s.since) days = Math.max(0, Math.floor((now - new Date(s.since)) / 86400000) + (now >= new Date(s.since) ? 1 : 0));
    return { ...s, days };
  });
  const max = Math.max(...rows.map(r => r.days ?? 0));
  $('hxHistory').innerHTML = `
    <ol class="hx-hist">
      ${rows.map(r => `
        <li class="hx-hist-row${r.end ? '' : ' hx-hist-row--now'}">
          <span class="hx-hist-year">${esc(r.years)}</span>
          <span class="hx-hist-main">
            <span class="hx-hist-track"><span class="hx-hist-bar hx-hist-bar--${esc(r.type)}" style="width:${Math.max(1.2, (r.days / max) * 100)}%"></span></span>
            <span class="hx-hist-meta"><strong>${r.type === 'strike' ? 'Strike' : 'Lockout'}</strong>, ${r.end ? `${r.days} day${r.days === 1 ? '' : 's'}` : (r.days ? `day ${r.days} so far` : 'begins Dec. 2')} · ${r.games ? `${r.games} games lost` : 'no games lost'} · ${esc(r.issue)} ${conf(r.confidence, r.note ?? '')}</span>
            <span class="hx-hist-out">${esc(r.outcome)}${r.note ? ` <em>${esc(r.note)}</em>` : ''} <span class="hx-src">${links(r.sources)}</span></span>
          </span>
        </li>`).join('')}
    </ol>
    <p class="hx-note"><span class="hx-sw hx-hist-bar--strike"></span> Strike (players stop work) <span class="hx-sw hx-hist-bar--lockout"></span> Lockout (owners shut players out)</p>`;
}

// ── Your view ─────────────────────────────────────────────────────
function renderView(picked) {
  $('hxPris').innerHTML = D.priorities.map(p => {
    const rank = picked.indexOf(p.id);
    return `<button type="button" class="hx-pri" data-id="${esc(p.id)}" aria-pressed="${rank >= 0}">${rank >= 0 ? `<b>${rank + 1}</b> ` : ''}${esc(p.label)}</button>`;
  }).join('');
  if (!picked.length) {
    $('hxView').innerHTML = '<p class="hx-note">Pick a priority above to compare the two plans on it.</p>';
    return;
  }
  $('hxView').innerHTML = picked.map((id, i) => {
    const p = D.priorities.find(x => x.id === id);
    if (!p) return '';
    return `<article class="hx-pick">
      <h3><b>${i + 1}</b> ${esc(p.label)}</h3>
      <div class="hb-sides">
        <div class="hb-side hb-side--mlb"><div class="hb-side-name hb-side-name--mark">${orgMark('mlb', { size: 'md' })}</div><p class="hb-side-position">${esc(p.mlb)}</p></div>
        <div class="hb-side hb-side--mlbpa"><div class="hb-side-name hb-side-name--mark">${orgMark('mlbpa', { size: 'md' })}</div><p class="hb-side-position">${esc(p.mlbpa)}</p></div>
      </div>
      <p class="hx-tradeoff"><strong>The tradeoff:</strong> ${esc(p.tradeoff)}</p>
    </article>`;
  }).join('') + `<p class="hx-note">Neither plan is final, and each side's offer is a package: many MLB items depend on a cap being accepted. Positions are as of ${esc(D.lastUpdated)}; see <a href="${import.meta.env.BASE_URL}hardball/">Hardball</a> for the latest.</p>`;
}

function wireView() {
  let picked = (store(PRIS_KEY) ?? []).filter(id => D.priorities.some(p => p.id === id));
  renderView(picked);
  $('hxPris').addEventListener('click', e => {
    const b = e.target.closest('.hx-pri');
    if (!b) return;
    const id = b.dataset.id;
    picked = picked.includes(id) ? picked.filter(x => x !== id) : [...picked, id].slice(-3);
    store(PRIS_KEY, picked);
    renderView(picked);
  });
  $('hxCheck').innerHTML = D.checkIt.map(c => `<li>${esc(c)}</li>`).join('');
}

// ── Init ──────────────────────────────────────────────────────────
async function init() {
  try {
    D = await fetch(`${import.meta.env.BASE_URL}hardball-data.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  } catch {
    $('hxStatus').innerHTML = '<span class="sidebar-msg">The Explorer is unavailable right now.</span>';
    return;
  }
  loadHardball().then(renderStatus).catch(() => { $('hxStatus').hidden = true; });
  renderLegend();
  wireCareer();
  renderArgs();
  wireVoices();
  wireRipple();
  wirePayroll();
  renderSalaries();
  renderSplit();
  renderHistory();
  wireView();
  $('hxFootnote').innerHTML = `Figures are labeled for how solid they are and link to their sources. MLB.com is published by the league and mlbplayers.com by the union; both are used for positions but not alone for a disputed fact. Data last updated ${esc(D.lastUpdated)}.`;
}

init();
