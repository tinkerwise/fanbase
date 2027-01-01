// ── Your Take (Hardball, Dec 2026) ────────────────────────────────
// A checklist of statements from the fight (data.take): half that MLB
// would agree with, half the players would. Agree / Not sure / Disagree.
// After four answers it shows where the answers lean, then, for each firm
// answer, the strongest sourced point from the side the reader didn't
// pick (the ones behind the lean first) with what lawmakers say about it
// (s.lawmakers, where there is any), a question for each "Not sure", the
// check-it-yourself list, and a "Copy my take" text for sharing.
// Answers stay on this device. The lean describes the answers, never the
// reader, and every card ends with a question rather than a conclusion.
import { esc, safeUrl } from './utils.js';

const KEY = 'fb_hb_take';
const ANSWERS = [['agree', 'Agree'], ['unsure', 'Not sure'], ['disagree', 'Disagree']];
const $ = id => document.getElementById(id);

function load() {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {}; } catch { return {}; }
}
function save(a) {
  try { localStorage.setItem(KEY, JSON.stringify(a)); } catch { /* storage blocked */ }
}

export function initTake(data) {
  const list = $('hbTake');
  const out = $('hbTakeResult');
  const T = data.take ?? [];
  if (!list || !T.length) return;
  const name = id => data.issues?.find(i => i.id === id)?.short ?? 'The lockout';
  const tag = s => s.tag ?? name(s.issue);
  let ans = load();

  list.innerHTML = T.map((s, n) => `
    <li>
      <p class="hbs-tq-q">${n + 1}. ${esc(s.q)}<span class="hbs-tq-tag">${esc(tag(s))}</span></p>
      <div class="hbs-group" role="group" aria-label="Your answer to statement ${n + 1}">
        ${ANSWERS.map(([a, l]) => `<button type="button" class="hbs-chip" data-q="${n}" data-a="${a}" aria-pressed="false">${l}</button>`).join('')}
      </div>
    </li>`).join('');

  const toward = k => (ans[k] === 'agree' ? T[k].lean : T[k].lean === 'mlb' ? 'mlbpa' : 'mlb');
  const links = s => (s ?? []).filter(x => safeUrl(x.url)).map(x => `<a href="${esc(safeUrl(x.url))}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join(' · ');

  const draw = () => {
    list.querySelectorAll('[data-q]').forEach(b => b.setAttribute('aria-pressed', String(ans[b.dataset.q] === b.dataset.a)));
    const keys = Object.keys(ans).filter(k => T[k]);
    if (keys.length < 4) {
      out.innerHTML = `<p class="hb-section-sub">Answer at least four to see where you lean. ${keys.length} of ${T.length} so far.</p>`;
      return;
    }
    const firm = keys.filter(k => ans[k] !== 'unsure');
    const m = firm.filter(k => toward(k) === 'mlb').length;
    const p = firm.length - m;
    const most = Math.ceil(T.length * 0.6);
    const label = Math.abs(p - m) <= 1 ? 'In between'
      : p > m ? (p - m >= most ? 'Mostly with the players' : 'Leaning toward the players')
        : (m - p >= most ? 'Mostly with MLB' : 'Leaning toward MLB');
    const lean = p > m ? 'mlbpa' : m > p ? 'mlb' : null;
    const pos = 50 + ((p - m) / T.length) * 50;
    const ordered = [...firm].sort((a, b) => (toward(b) === lean) - (toward(a) === lean));
    const cards = ordered.map(k => {
      const s = T[k];
      const c = ans[k] === 'agree' ? s.ifAgree : s.ifDisagree;
      const other = toward(k) === 'mlb' ? 'mlbpa' : 'mlb';
      return `<div class="hbs-con hbs-con--${other}">
        <p class="hbs-con-w">On "${esc(s.q.replace(/\.$/, ''))}": ${esc(c.who)}</p>
        <p>${esc(c.text)}</p>
        ${s.lawmakers ? `<p class="hbs-con-law"><b>What lawmakers say:</b> ${esc(s.lawmakers.text)} <a href="#lawmakers">More takes</a></p>` : ''}
        <p class="hbs-con-q">${esc(s.ask)}</p>
        <p class="hx-src">${links([...(c.sources ?? []), ...(s.lawmakers?.sources ?? [])].filter((x, i, all) => all.findIndex(y => y.url === x.url) === i))}</p>
      </div>`;
    });
    const unsure = keys.filter(k => ans[k] === 'unsure').map(k => T[k]);
    out.innerHTML = `
      <h3 class="hbs-tres-h">${esc(label)}<span class="hbs-tick" data-tick="take:done">✓</span></h3>
      <p class="hb-section-sub">On these ${keys.length} statements, ${firm.length ? `${m} of your firm answers line up with MLB's positions and ${p} with the players'.` : 'you were unsure on all of them.'} That's a starting point, not a verdict.</p>
      <div class="hbs-meter" role="img" aria-label="${esc(label)}"><i style="left:${pos}%"></i></div>
      <div class="hbs-meter-l"><span class="hbs-mlb">MLB</span><span>In between</span><span class="hbs-pa">Players</span></div>
      ${cards.length ? `<h3 class="hx-subhead">Before you settle: the case you may not have heard</h3>
        <p class="hb-section-sub">For each firm answer, the strongest point from the side you didn't pick, starting with the ones behind your lean.</p>
        <div class="hbs-cons" id="hbCons">${cards.slice(0, 3).join('')}</div>
        ${cards.length > 3 ? `<button type="button" class="hbs-chip" id="hbConsMore">Show ${cards.length - 3} more</button>` : ''}` : ''}
      ${unsure.length ? `<h3 class="hx-subhead">Still deciding?</h3>
        <p class="hb-section-sub">You marked these "Not sure." A question to start with on each:</p>
        ${unsure.map(s => `<p class="hbs-think"><b>Ask</b><span>${esc(s.ask)}</span></p>`).join('')}` : ''}
      <h3 class="hx-subhead">Before you decide: check it yourself</h3>
      <ul class="hbs-check">${(data.checkIt ?? []).map(c => `<li>${esc(c)}</li>`).join('')}</ul>
      <div class="hbs-tools">
        <button type="button" class="hbs-chip hbs-chip--go" id="hbTakeCopy">Copy my take to share</button>
        <button type="button" class="hbs-chip" id="hbTakeReset">Start over</button>
      </div>
      <div id="hbTakeOut"></div>`;
    $('hbConsMore')?.addEventListener('click', e => { $('hbCons').innerHTML = cards.join(''); e.target.remove(); });
    $('hbTakeReset').addEventListener('click', () => { ans = {}; save(ans); draw(); });
    $('hbTakeCopy').addEventListener('click', e => {
      const withMlb = firm.filter(k => toward(k) === 'mlb').map(k => tag(T[k]));
      const withPa = firm.filter(k => toward(k) === 'mlbpa').map(k => tag(T[k]));
      const q = T[ordered[0] ?? 0].ask;
      const text = `My take on the MLB lockout: ${label.toLowerCase()}.\n`
        + (withMlb.length ? `Where I side with MLB: ${[...new Set(withMlb)].join(', ')}.\n` : '')
        + (withPa.length ? `Where I side with the players: ${[...new Set(withPa)].join(', ')}.\n` : '')
        + `A question I'm still thinking about: ${q}\nWhat's yours? ${location.origin}${location.pathname}#take`;
      const show = () => {
        $('hbTakeOut').innerHTML = '<label class="hb-section-sub" for="hbTakeText">Copy this text:</label><textarea id="hbTakeText" class="hbs-takeText" readonly></textarea>';
        $('hbTakeText').value = text;
        $('hbTakeText').select();
      };
      try {
        navigator.clipboard.writeText(text).then(() => { e.target.textContent = 'Copied'; }, show);
      } catch { show(); }
    });
    out.dispatchEvent(new CustomEvent('hb:read', { bubbles: true, detail: 'take:done' }));
    // New ticks were just drawn: let the nav repaint them
    out.dispatchEvent(new CustomEvent('hb:read', { bubbles: true, detail: null }));
  };

  list.addEventListener('click', e => {
    const b = e.target.closest('[data-q]');
    if (!b) return;
    ans[b.dataset.q] = b.dataset.a;
    save(ans);
    draw();
  });
  draw();
}
