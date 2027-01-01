// ── Hardball interactive parts (#20) ──────────────────────────────
// Renders the interactive sections of the one-page Hardball explainer:
// career stages, the arguments under each issue, the numbers (payrolls,
// player pay, revenue split), voices and what it costs. Everything comes from public/hardball.json, passed in by
// hardball.js. Each side's positions live only in data.issues; career
// stages, priorities and arguments point at issues by id. Every figure
// is sourced (data.refs) and labeled for confidence. Plain HTML/SVG charts.
import { esc, safeUrl } from './utils.js';
import { PICKED_TEAM_ID } from './config.js';
import { orgMark } from './orgMarks.js';

const $ = id => document.getElementById(id);
const SIDE = { mlb: 'MLB', mlbpa: 'MLBPA', neutral: 'Independent', both: 'Both', agent: 'Player agent' };
const CONF_LABEL = { confirmed: 'Confirmed', method: 'Method varies', party: 'Party source', disputed: 'Disputed', single: 'One source' };

let D = null;

// ── Shared bits ───────────────────────────────────────────────────
function links(keys = []) {
  return keys
    .map(k => D.refs[k])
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

function renderLegend() {
  $('hxLegend').innerHTML = `<span class="hx-legend-title">How solid is it?</span> ` +
    ['confirmed', 'method', 'party', 'disputed'].map(k => `<span class="hx-legend-item">${conf(k)} <span>${esc(D.confidence[k])}</span></span>`).join('');
}

// ── How a career is paid ──────────────────────────────────────────
const issueTitle = id => D.issues.find(i => i.id === id)?.title ?? id;
const issueLink = id => `<a class="hx-issue-link" href="#issue-${esc(id)}">${esc(issueTitle(id))}</a>`;

function wireCareer() {
  $('hxCareer').innerHTML = D.career.map((c, i) => `
    <li class="hx-stage">
      <button type="button" class="hx-stage-btn" aria-expanded="${i === 1}" aria-controls="hxStage${i}">
        <span class="hx-stage-when">${esc(c.when)}</span>
        <span class="hx-stage-name">${esc(c.stage)}</span>
      </button>
      <div class="hx-stage-body" id="hxStage${i}"${i === 1 ? '' : ' hidden'}>
        <p>${esc(c.now)}</p>
        ${c.issues?.length ? `<p class="hx-stage-links">What each side proposes: ${c.issues.map(issueLink).join(' · ')}</p>` : ''}
      </div>
    </li>`).join('');
  $('hxCareer').addEventListener('click', e => {
    const b = e.target.closest('.hx-stage-btn');
    if (!b) return;
    const on = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(on));
    b.nextElementSibling.hidden = !on;
  });
}

// ── Argument map ──────────────────────────────────────────────────
function argCard(a) {
  return `<article class="hx-arg hx-arg--${esc(a.side)}">
      <span class="hx-arg-side">${!a.speaker && orgMark(a.side) ? orgMark(a.side) : esc(a.speaker ?? SIDE[a.side] ?? a.side)}${a.side === 'neutral' ? '' : ' says'}</span>
      <h4 class="hx-arg-claim">${esc(a.claim)}</h4>
      <div class="hx-arg-cols">
        <div><h5>Backs it up</h5><ul>${a.support.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
        <div><h5>Complicates it</h5><ul>${a.complicate.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
      </div>
      <p class="hx-arg-reply"><strong>${a.side === 'neutral' ? 'Takeaway' : 'The other side'}:</strong> ${esc(a.reply)}</p>
      <p class="hx-src">${links(a.sources)}</p>
    </article>`;
}

function renderArgs() {
  document.querySelectorAll('.hb-issue-args').forEach(slot => {
    const list = D.arguments.filter(a => a.issue === slot.dataset.issue);
    slot.innerHTML = list.length ? `<details class="hx-args-drawer">
      <summary>The arguments (${list.length}): each side's case and the evidence</summary>
      <div class="hx-args">${list.map(argCard).join('')}</div>
    </details>` : '';
  });
  const loose = D.arguments.filter(a => !a.issue);
  $('hxLockoutArg').innerHTML = loose.length ? `<details class="hx-args-drawer">
      <summary>Why a lockout now? The argument and the evidence</summary>
      <div class="hx-args">${loose.map(argCard).join('')}</div>
    </details>` : '';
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
      <p class="hx-voice-think"><strong>Consider this:</strong> ${esc(v.think)}</p>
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

// ── Lawmakers' takes (data.lawmakers, Jan 2027) ──────────────────
// What elected officials say, filtered by position tag (an official can
// carry more than one), plus what lawmakers can and can't do.
const POWER_ICONS = {
  change: '<path d="M4 20l4-1L19 8l-3-3L5 16zM13 20h7"/>',
  ask: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
  limit: '<path d="M8 12l3 3 5-6"/><circle cx="12" cy="12" r="9"/>',
};
// Art behind the initials, one per position (colors: .hx-tc--* in style.css)
const TAG_ART = {
  players: '<path d="M16 56 46 20a5 5 0 0 1 8 7L22 60zM12 60l6 6"/><circle cx="62" cy="58" r="9"/>',
  cap: '<path d="M14 50a26 26 0 0 1 52 0zM66 50h12c0 7-12 8-20 6M40 24v-4"/>',
  antitrust: '<path d="M40 14v50M24 66h32M16 24h48M16 24 6 46h20zM64 24 54 46h20z"/>',
  answers: '<path d="M10 16h60v38H38L22 68V54H10zM24 30h32M24 41h20"/>',
  stayout: '<circle cx="40" cy="40" r="27"/><path d="M21 21l38 38"/>',
  local: '<path d="M8 66V38l16-12 16 12v28M40 66V30l16-14 16 14v36M4 66h72M20 66V52h8v14M52 66V46h8v20"/>',
};
const CARDS_KEY = 'fb_hb_cards';
function flippedCards() {
  try { return new Set(JSON.parse(localStorage.getItem(CARDS_KEY) ?? '[]')); } catch { return new Set(); }
}
const lawQuote = v => `<blockquote class="hx-voice-quote">“${esc(v.quote)}”${v.quoteBy ? ` <cite>${esc(v.quoteBy)}</cite>` : ''}</blockquote>`;

function lawCard(v, n, total) {
  const T = D.lawmakers.tags;
  return `<article class="hx-tc hx-tc--${esc(v.tags[0])}" data-card="${esc(v.id)}">
    <div class="hx-tc-in">
      <div class="hx-tc-face hx-tc-front">
        <div class="hx-tc-art" aria-hidden="true">
          <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${TAG_ART[v.tags[0]] ?? ''}</svg>
          <span class="hx-tc-no">${n} of ${total}</span>
          <span class="hx-tc-marks">${v.marks.map(m => `<i>${esc(m)}</i>`).join('')}</span>
        </div>
        <p class="hx-tc-tags">${v.tags.map(t => `<span>${esc(T[t] ?? t)}</span>`).join('')}</p>
        <h3 class="hx-voice-who">${esc(v.who)} <span>${esc(v.role)}</span></h3>
        ${v.short ? `<p class="hx-law-line">${esc(v.short)}</p>` : lawQuote(v)}
        <button type="button" class="hx-tc-flip" aria-label="${esc(`Flip the card for ${v.who}`)}">Flip ↻</button>
      </div>
      <div class="hx-tc-face hx-tc-back" inert>
        <h3 class="hx-voice-who">${esc(v.who)}</h3>
        <dl><dt>Wants</dt><dd>${esc(v.wants)}</dd><dt>Can use</dt><dd>${esc(v.power)}</dd></dl>
        <p class="hx-voice-think"><strong>Consider this:</strong> ${esc(v.think)}</p>
        <details class="hbs-more hbs-more--sm">
          <summary>Full story and sources</summary>
          <p class="hx-voice-view">${esc(v.view)}</p>
          ${v.short && v.quote ? lawQuote(v) : ''}
          <p class="hx-voice-stake"><strong>Their part in it:</strong> ${esc(v.stake)}</p>
          <p class="hx-src">${links(v.sources)}</p>
        </details>
        <button type="button" class="hx-tc-flip" aria-label="${esc(`Flip back the card for ${v.who}`)}">Flip back ↻</button>
      </div>
    </div>
  </article>`;
}

function renderLawCards(filter = 'all') {
  const L = D.lawmakers;
  const used = Object.keys(L.tags).filter(t => L.items.some(v => v.tags.includes(t)));
  $('hxLawFilter').innerHTML = [['all', 'Everyone'], ...used.map(t => [t, L.tags[t]])]
    .map(([id, label]) => `<button type="button" class="hx-pri" data-tag="${esc(id)}" aria-pressed="${id === filter}">${esc(label)}</button>`).join('');
  $('hxLawmakers').innerHTML = L.items
    .map((v, i) => (filter === 'all' || v.tags.includes(filter) ? lawCard(v, i + 1, L.items.length) : '')).join('');
}

// How many different cards this reader has flipped (kept on this device)
function countCards() {
  const all = D.lawmakers.items;
  const n = all.filter(v => flippedCards().has(v.id)).length;
  $('hxLawCount').textContent = n === all.length ? `Full set: all ${n} cards flipped ✓` : `${n} of ${all.length} cards flipped`;
}

function flipCard(card, refocus) {
  const on = card.classList.toggle('is-flipped');
  const [front, back] = card.querySelectorAll('.hx-tc-face');
  front.inert = on;
  back.inert = !on;
  if (refocus) (on ? back : front).querySelector('.hx-tc-flip').focus({ preventScroll: true });
  if (!on) return;
  const seen = flippedCards().add(card.dataset.card);
  try { localStorage.setItem(CARDS_KEY, JSON.stringify([...seen])); } catch { /* storage blocked */ }
  countCards();
}

function wireLawmakers() {
  const L = D.lawmakers;
  if (!L) return;
  $('hxLawIntro').textContent = L.intro;
  $('hxLawPowers').innerHTML = L.powers.map(p => `
    <div class="hx-power">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${POWER_ICONS[p.id] ?? ''}</svg>
      <div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><p class="hx-src">${links(p.sources)}</p></div>
    </div>`).join('');
  const asOf = new Date(`${L.asOf}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  $('hxLawNote').innerHTML = `${esc(L.note)} As of ${esc(asOf)}.`;
  renderLawCards();
  countCards();
  // Tap anywhere on a card to flip it, except its links and the full story
  $('hxLawmakers').addEventListener('click', e => {
    const card = e.target.closest('.hx-tc');
    if (!card || e.target.closest('a, details') || String(getSelection())) return;
    flipCard(card, !!e.target.closest('.hx-tc-flip'));
  });
  $('hxLawFilter').addEventListener('click', e => {
    const b = e.target.closest('.hx-pri');
    if (!b) return;
    renderLawCards(b.dataset.tag);
    $('hxLawmakers').scrollLeft = 0;
    $('hxLawFilter').querySelector('[aria-pressed="true"]')?.focus();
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
  $('hxRippleSteps').innerHTML = R.stages.map(s => `<button type="button" role="tab" data-stage="${esc(s.id)}" aria-selected="false">${esc(s.label)}<span class="hbs-tick" data-tick="stakes:${esc(s.id)}">✓</span></button>`).join('');
  // Open on the latest milestone already reached
  const now = new Date();
  const current = [...R.stages].reverse().find(s => now >= new Date(`${s.date}T00:00:00-05:00`)) ?? R.stages[0];
  renderRipple(current.id);
  // Read marks (hardballNav.js): the stage it opens on counts once the
  // chapter is opened; others when picked
  $('hx-ripple').dataset.unit = `stakes:${current.id}`;
  $('hx-ripple').toggleAttribute('data-unit-auto', true);
  $('hxRippleSteps').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    renderRipple(b.dataset.stage);
    b.dispatchEvent(new CustomEvent('hb:read', { bubbles: true, detail: `stakes:${b.dataset.stage}` }));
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

// Your view moved to Your Take (hardballTake.js), Dec 2026

// ── Init (called by hardball.js with the loaded hardball.json) ────
export function initExplorer(data) {
  D = data;
  const parts = [renderLegend, wireCareer, renderArgs, wireVoices, wireLawmakers, wireRipple, wirePayroll, renderSalaries, renderSplit, renderHistory];
  // One broken part shouldn't take the rest of the page down
  for (const part of parts) {
    try { part(); } catch (err) { console.error('Hardball:', part.name, err); }
  }
}
