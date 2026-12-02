import{E as e,s as t,z as n}from"./utils.DaJInyY3.js";import"./theme.CU5GnKc5.js";import{n as r,o as i}from"./season.BwtKwybQ.js";import{t as a}from"./orgMarks.BWWpbHpI.js";var o=e=>document.getElementById(e),s=`fb_hx_priorities`,c={mlb:`MLB`,mlbpa:`MLBPA`,neutral:`Independent`,both:`Both`,agent:`Player agent`},l={confirmed:`Confirmed`,method:`Method varies`,party:`Party source`,disputed:`Disputed`,single:`One source`},u=null;function d(n=[]){return n.map(e=>u.sources[e]).filter(t=>t&&e(t.url)).map(n=>`<a href="${t(e(n.url))}" target="_blank" rel="noopener">${t(n.label)}</a>`).join(` · `)}function f(e,n=``){if(!e)return``;let r=[u.confidence[e]??``,n].filter(Boolean).join(` `);return`<span class="hx-conf hx-conf--${t(e)}" title="${t(r)}" tabindex="0">${t(l[e]??e)}</span>`}var p=e=>e>=1e3?`$${(e/1e3).toFixed(1)}B`:e>=10?`$${e.toFixed(1)}M`:e>=1?`$${e.toFixed(2)}M`:`$${Math.round(e*1e3)}K`;function m(e,t,n){e.addEventListener(`click`,r=>{let i=r.target.closest(`button`);i&&(e.querySelectorAll(`button`).forEach(e=>e.setAttribute(`aria-selected`,String(e===i))),n(i.dataset[t]))})}function h(e,t){try{if(t===void 0)return JSON.parse(localStorage.getItem(e)??`null`);localStorage.setItem(e,JSON.stringify(t))}catch{}return null}function g(e){let n=e.status??{},r=e=>String(e).padStart(2,`0`);o(`hxStatus`).innerHTML=`
    <div class="hx-status-row">
      <span class="hb-badge hb-badge--${n.code===`lockout`?`stop`:`talks`}">${t(n.code===`lockout`?`Lockout`:`Negotiating`)}</span>
      <span class="hx-status-clock" id="hxClock" role="timer"></span>
    </div>
    <p class="hx-status-head">${t(n.headline??``)}</p>
    <a class="hx-status-link" href="/fanbase/hardball/">Latest news, positions and timeline on Hardball →</a>`;let a=()=>{let t=i(e),n=o(`hxClock`);n&&(n.textContent=t?t.started?`Day ${t.days+1} · ${t.days}d ${r(t.h)}h ${r(t.m)}m ${r(t.s)}s`:`Begins in ${t.days?`${t.days}d `:``}${r(t.h)}h ${r(t.m)}m ${r(t.s)}s`:``)};a(),setInterval(a,1e3)}function _(){o(`hxLegend`).innerHTML=`<span class="hx-legend-title">How solid is it?</span> `+[`confirmed`,`method`,`party`,`disputed`].map(e=>`<span class="hx-legend-item">${f(e)} <span>${t(u.confidence[e])}</span></span>`).join(``)}function v(e=`now`){o(`hxCareer`).innerHTML=u.career.map((n,r)=>`
    <li class="hx-stage">
      <button type="button" class="hx-stage-btn" aria-expanded="${r===1}" aria-controls="hxStage${r}">
        <span class="hx-stage-when">${t(n.when)}</span>
        <span class="hx-stage-name">${t(n.stage)}</span>
      </button>
      <div class="hx-stage-body hx-stage-body--${t(e)}" id="hxStage${r}"${r===1?``:` hidden`}>
        <p>${t(n[e])}</p>
        ${e===`now`?``:`<p class="hx-src">${d(n.sources)}</p>`}
      </div>
    </li>`).join(``)}function y(){document.querySelectorAll(`.hx-mode-mark`).forEach(e=>{e.outerHTML=a(e.dataset.org)});let e=`now`;v(e),m(o(`hxCareerMode`),`mode`,t=>{let n=[...document.querySelectorAll(`.hx-stage-btn`)].map(e=>e.getAttribute(`aria-expanded`)===`true`);e=t,v(e),document.querySelectorAll(`.hx-stage-btn`).forEach((e,t)=>{e.setAttribute(`aria-expanded`,String(n[t])),e.nextElementSibling.hidden=!n[t]})}),o(`hxCareer`).addEventListener(`click`,e=>{let t=e.target.closest(`.hx-stage-btn`);if(!t)return;let n=t.getAttribute(`aria-expanded`)!==`true`;t.setAttribute(`aria-expanded`,String(n)),t.nextElementSibling.hidden=!n})}function b(){o(`hxArgs`).innerHTML=u.arguments.map(e=>`
    <article class="hx-arg hx-arg--${t(e.side)}">
      <span class="hx-arg-side">${!e.speaker&&a(e.side)?a(e.side):t(e.speaker??c[e.side]??e.side)}${e.side===`neutral`?``:` says`}</span>
      <h3 class="hx-arg-claim">${t(e.claim)}</h3>
      <div class="hx-arg-cols">
        <div><h4>Backs it up</h4><ul>${e.support.map(e=>`<li>${t(e)}</li>`).join(``)}</ul></div>
        <div><h4>Complicates it</h4><ul>${e.complicate.map(e=>`<li>${t(e)}</li>`).join(``)}</ul></div>
      </div>
      <p class="hx-arg-reply"><strong>${e.side===`neutral`?`Takeaway`:`The other side`}:</strong> ${t(e.reply)}</p>
      <p class="hx-src">${d(e.sources)}</p>
    </article>`).join(``)}function x(e=`all`){let n=u.voiceTypes,r=[...new Set(u.voices.map(e=>e.type))];o(`hxVoiceFilter`).innerHTML=[[`all`,`Everyone`],...r.map(e=>[e,n[e]?.label??e])].map(([n,r])=>`<button type="button" class="hx-pri" data-type="${t(n)}" aria-pressed="${n===e}">${t(r)}</button>`).join(``);let i=u.voices.filter(t=>e===`all`||t.type===e);o(`hxVoices`).innerHTML=i.map(e=>`
    <article class="hx-voice hx-voice--${t(e.type)}">
      <span class="hx-voice-type" title="${t(n[e.type]?.desc??``)}">${t(n[e.type]?.label??e.type)}${e.org?` ${a(e.org)}`:``}</span>
      <h3 class="hx-voice-who">${t(e.who)} <span>${t(e.role)}</span></h3>
      <p class="hx-voice-stake"><strong>At stake:</strong> ${t(e.stake)}</p>
      <p class="hx-voice-view">${t(e.view)}</p>
      ${e.quote?`<blockquote class="hx-voice-quote">“${t(e.quote)}”</blockquote>`:``}
      <p class="hx-voice-think"><strong>Think about it:</strong> ${t(e.think)}</p>
      <p class="hx-src">${d(e.sources)}</p>
    </article>`).join(``)}function S(){x(),o(`hxVoiceFilter`).addEventListener(`click`,e=>{let t=e.target.closest(`.hx-pri`);t&&x(t.dataset.type)})}function C(e){let n=u.ripple.stages.find(t=>t.id===e);o(`hxRippleSteps`).querySelectorAll(`button`).forEach(t=>t.setAttribute(`aria-selected`,String(t.dataset.stage===e)));let r=new Date>=new Date(`${n.date}T00:00:00-05:00`);o(`hxRipple`).innerHTML=`
    <h3 class="hx-ripple-title">${t(n.title)} <span class="hx-dim">${r?`Under way`:`If the lockout lasts to ${t(n.label)}`}</span></h3>
    <div class="hx-ripple-grid">
      ${n.who.map(e=>`
        <div class="hx-ripple-card">
          <h4>${t(e.name)} ${f(e.confidence,e.note??``)}</h4>
          <p>${t(e.text)}</p>
          ${e.note?`<p class="hx-note">${t(e.note)}</p>`:``}
          <p class="hx-src">${d(e.sources)}</p>
        </div>`).join(``)}
    </div>
    <p class="hx-ripple-note">${t(n.note)}</p>`}function w(){let e=u.ripple;o(`hxRippleIntro`).textContent=e.intro,o(`hxRippleSteps`).innerHTML=e.stages.map(e=>`<button type="button" role="tab" data-stage="${t(e.id)}" aria-selected="false">${t(e.label)}</button>`).join(``);let n=new Date;C(([...e.stages].reverse().find(e=>n>=new Date(`${e.date}T00:00:00-05:00`))??e.stages[0]).id),o(`hxRippleSteps`).addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&C(t.dataset.stage)})}var T=`mlb2028`,E=`payroll`;function D(){let e=u.payrolls,r=u.lines[T],i=Math.max(...e.teams.map(e=>e.payroll),r.cap)*1.04,a=e=>`${e/i*100}%`,s=[...e.teams].sort((e,t)=>E===`wins`?t.w-e.w:t.payroll-e.payroll),c=e=>e.payroll>r.cap?`over`:r.floor&&e.payroll<r.floor?`under`:`ok`,l=e.teams.filter(e=>c(e)===`over`),f=e.teams.filter(e=>c(e)===`under`),m=l.reduce((e,t)=>e+t.payroll-r.cap,0),h=f.reduce((e,t)=>e+r.floor-t.payroll,0);o(`hxPayReadout`).innerHTML=r.floor?`<strong>${t(r.label)}:</strong> cap ${p(r.cap)}, floor ${p(r.floor)}. <span class="hx-k hx-k--over">${l.length} teams over</span> would cut about ${p(m)}; <span class="hx-k hx-k--under">${f.length} under</span> would add about ${p(h)}. ${d(r.sources)}`:`<strong>${t(r.label)}:</strong> ${p(r.cap)}. ${l.length} teams are past it and pay a tax on the overage, but there is no limit. ${d(r.sources)}`,o(`hxPayChart`).innerHTML=`
    <div class="hx-bars" role="img" aria-label="${t(`2026 payrolls for 30 teams, ${l.length} above ${p(r.cap)}${r.floor?` and ${f.length} below ${p(r.floor)}`:``}`)}">
      <div class="hx-bar-lines" aria-hidden="true">
        <span class="hx-vline hx-vline--cap" style="left:${a(r.cap)}"><span>${r.floor?`Cap`:`Tax line`} ${p(r.cap)}</span></span>
        ${r.floor?`<span class="hx-vline hx-vline--floor" style="left:${a(r.floor)}"><span>Floor ${p(r.floor)}</span></span>`:``}
      </div>
      ${s.map(e=>`
        <div class="hx-bar-row${e.id===n?` hx-bar-row--mine`:``}">
          <span class="hx-bar-name">${t(e.name)}</span>
          <span class="hx-bar-track"><span class="hx-bar hx-bar--${c(e)}" style="width:${a(e.payroll)}"></span></span>
          <span class="hx-bar-val">${p(e.payroll)} <span class="hx-dim">${e.w}–${e.l}</span></span>
        </div>`).join(``)}
    </div>
    <details class="hx-table"><summary>Show as a table</summary>
      <table><thead><tr><th>Team</th><th>2026 payroll (est.)</th><th>2026 record</th></tr></thead>
      <tbody>${s.map(e=>`<tr><td>${t(e.name)}</td><td>${p(e.payroll)}</td><td>${e.w}–${e.l}</td></tr>`).join(``)}</tbody></table>
    </details>`}function O(e,t){let n=e.length,r=e.reduce((e,t)=>e+t)/n,i=t.reduce((e,t)=>e+t)/n,a=0,o=0,s=0;for(let c=0;c<n;c++)a+=(e[c]-r)*(t[c]-i),o+=(e[c]-r)**2,s+=(t[c]-i)**2;return a/Math.sqrt(o*s)}function k(){let e=u.payrolls.teams,r=O(e.map(e=>e.payroll),e.map(e=>e.w)),i=(o(`hxScatter`).clientWidth||640)<520,a=i?400:640,s=i?340:360,c=e=>40+(e-50)/370*(a-40-12),l=e=>s-40-(e-55)/55*(s-14-40),d=new Set([119,121,139,158,115,n]),f=Math.abs(r)<.3?`weak`:Math.abs(r)<.6?`moderate`:`strong`;o(`hxScatterSub`).textContent=`Each dot is a team. In 2026 the link between payroll and wins was ${f} (correlation ${r.toFixed(2)}, where 1 would be a perfect match). One season is a small sample: see MLB's 1998–2025 figure above for the long run.`;let m=i?[100,250,400]:[100,200,300,400],h=[60,70,81,90,100,110];o(`hxScatter`).innerHTML=`
    <svg viewBox="0 0 ${a} ${s}" class="hx-svg" role="img" aria-label="${t(`Scatter of 2026 payroll against wins for 30 teams; correlation ${r.toFixed(2)}`)}">
      ${h.map(e=>`<line x1="40" x2="${a-12}" y1="${l(e)}" y2="${l(e)}" class="hx-grid${e===81?` hx-grid--mid`:``}"/><text x="34" y="${l(e)+4}" class="hx-tick" text-anchor="end">${e}</text>`).join(``)}
      ${m.map(e=>`<text x="${c(e)}" y="${s-40+16}" class="hx-tick" text-anchor="middle">$${e}M</text>`).join(``)}
      <text x="${(a+40)/2}" y="${s-6}" class="hx-axis" text-anchor="middle">2026 payroll (estimated)</text>
      <text x="12" y="${(s-40)/2}" class="hx-axis" text-anchor="middle" transform="rotate(-90 12 ${(s-40)/2})">Wins</text>
      <text x="${a-12}" y="${l(81)-5}" class="hx-tick" text-anchor="end">.500</text>
      ${e.map(e=>`<circle cx="${c(e.payroll)}" cy="${l(e.w)}" r="${e.id===n?7:5}" class="hx-dot${e.id===n?` hx-dot--mine`:``}"><title>${t(`${e.name}: ${p(e.payroll)}, ${e.w}–${e.l}`)}</title></circle>`).join(``)}
      ${e.filter(e=>d.has(e.id)).map(e=>`<text x="${c(e.payroll)+8}" y="${l(e.w)+4}" class="hx-dot-label${e.id===n?` hx-dot-label--mine`:``}">${t(e.name)}</text>`).join(``)}
    </svg>`}function A(){let e=u.payrolls;o(`hxPayFacts`).innerHTML=u.payrollFacts.map(e=>`
    <div class="hx-fact">
      <span class="hx-fact-val">${t(e.value)}</span>
      <span class="hx-fact-label">${t(e.label)} ${f(e.confidence)}</span>
      <span class="hx-fact-detail">${t(e.detail)}</span>
      <span class="hx-src">${d(e.sources)}</span>
    </div>`).join(``),o(`hxPayNote`).innerHTML=`${f(e.confidence)} <strong>About these payrolls:</strong> ${t(e.method)} ${t(e.note)} Records: ${t(e.winsSource)}. ${d(e.sources)}`}function j(){D(),k(),A(),m(o(`hxLines`),`line`,e=>{T=e,D()});let e=o(`hxScatter`).clientWidth<520;addEventListener(`resize`,()=>{let t=o(`hxScatter`).clientWidth<520;t!==e&&(e=t,k())}),o(`hxSort`).addEventListener(`change`,e=>{E=e.target.value,D()})}function M(){let e=u.salaries,n=Math.log10(Math.max(...e.ladder.map(e=>e.value))*1.3),r=Math.log10(.5),i=e=>(Math.log10(e)-r)/(n-r)*100;o(`hxLadder`).innerHTML=`
    <ol class="hx-ladder">
      ${e.ladder.map(e=>`
        <li class="hx-rung">
          <span class="hx-rung-label">${t(e.label)} ${f(e.confidence,e.note??``)}</span>
          <span class="hx-rung-track"><span class="hx-rung-bar" style="width:${i(e.value)}%"></span><span class="hx-rung-val">${p(e.value)}</span></span>
          ${e.note?`<span class="hx-rung-note">${t(e.note)}</span>`:``}
          <span class="hx-src">${d(e.sources)}</span>
        </li>`).join(``)}
    </ol>
    <p class="hx-note">Bars use a log scale so the minimum and the top salary fit on one chart: equal steps right mean the pay multiplies, not adds.</p>`;let a=e.players;o(`hxConc`).innerHTML=`
    <div class="hx-stack" role="img" aria-label="${t(e.concentrationNote)}">
      ${e.concentration.map((e,t)=>`<span class="hx-stack-seg hx-stack-seg--${t}" style="width:${e.share}%"><b>${e.share}%</b></span>`).join(``)}
    </div>
    <div class="hx-stack hx-stack--people" aria-hidden="true">
      ${e.concentration.map((e,t)=>`<span class="hx-stack-seg hx-stack-seg--${t}" style="width:${e.players/a*100}%"></span>`).join(``)}
    </div>
    <ul class="hx-stack-key">
      ${e.concentration.map((e,n)=>`<li><span class="hx-sw hx-stack-seg--${n}"></span>${t(e.label)}: ${e.share}% of the money, ${e.players} of ${a} players</li>`).join(``)}
    </ul>
    <p class="hx-note">Top bar: share of all salaries. Bottom bar: share of players. ${f(`confirmed`)} ${d(e.concentrationSources)}</p>`,o(`hxSalNote`).innerHTML=`${t(e.method)} ${e.players} players, ${t(e.asOf)}.`}function N(){let e=u.revenue,n=e=>(e-40)/20*100;o(`hxSplit`).innerHTML=`
    <div class="hx-split-out" aria-live="polite">
      <span class="hx-split-share" id="hxShare">50%</span>
      <span class="hx-split-money" id="hxShareMoney"></span>
    </div>
    <div class="hx-split-scale">
      <input type="range" id="hxShareIn" min="40" max="60" step="0.5" value="50" aria-label="Players' share of revenue, percent">
      <div class="hx-split-marks">
        ${e.markers.map(e=>`<button type="button" class="hx-mark hx-mark--${t(e.who)}" style="left:${n(e.share)}%" data-share="${e.share}">${e.share}%</button>`).join(``)}
      </div>
    </div>
    <ul class="hx-split-key">${e.markers.map(e=>`<li>${a(e.who)||`<span class="hx-sw hx-sw--${t(e.who)}"></span>`} <b>${e.share}%</b> ${t(e.label)}</li>`).join(``)}</ul>
    <p class="hx-note">${f(e.confidence)} Dollars use MLB's ${e.totalYear} revenue of $${e.total}B (${d(e.totalSources)}) for scale. The sides don't agree on that base either.</p>
    <h3 class="hx-subhead">Why the numbers don't match</h3>
    <ul class="hx-why">${e.why.map(e=>`<li>${t(e)}</li>`).join(``)}</ul>
    <p class="hx-src">${d([...new Set(e.markers.flatMap(e=>e.sources))])}</p>`;let r=o(`hxShareIn`),i=()=>{let t=Number(r.value);o(`hxShare`).textContent=`${t}%`;let n=e.total*t/100,i=e.total*(t-50)/100;o(`hxShareMoney`).textContent=`≈ $${n.toFixed(2)}B to players${t===50?``:`, ${i>0?`$`+i.toFixed(2)+`B more`:`$`+(-i).toFixed(2)+`B less`} than a 50-50 split`}`};r.addEventListener(`input`,i),o(`hxSplit`).addEventListener(`click`,e=>{let t=e.target.closest(`.hx-mark`);t&&(r.value=t.dataset.share,i())}),i()}function P(){let e=new Date,n=u.stoppages.map(t=>{let n=t.days;return n==null&&t.since&&(n=Math.max(0,Math.floor((e-new Date(t.since))/864e5)+ +(e>=new Date(t.since)))),{...t,days:n}}),r=Math.max(...n.map(e=>e.days??0));o(`hxHistory`).innerHTML=`
    <ol class="hx-hist">
      ${n.map(e=>`
        <li class="hx-hist-row${e.end?``:` hx-hist-row--now`}">
          <span class="hx-hist-year">${t(e.years)}</span>
          <span class="hx-hist-main">
            <span class="hx-hist-track"><span class="hx-hist-bar hx-hist-bar--${t(e.type)}" style="width:${Math.max(1.2,e.days/r*100)}%"></span></span>
            <span class="hx-hist-meta"><strong>${e.type===`strike`?`Strike`:`Lockout`}</strong>, ${e.end?`${e.days} day${e.days===1?``:`s`}`:e.days?`day ${e.days} so far`:`begins Dec. 2`} · ${e.games?`${e.games} games lost`:`no games lost`} · ${t(e.issue)} ${f(e.confidence,e.note??``)}</span>
            <span class="hx-hist-out">${t(e.outcome)}${e.note?` <em>${t(e.note)}</em>`:``} <span class="hx-src">${d(e.sources)}</span></span>
          </span>
        </li>`).join(``)}
    </ol>
    <p class="hx-note"><span class="hx-sw hx-hist-bar--strike"></span> Strike (players stop work) <span class="hx-sw hx-hist-bar--lockout"></span> Lockout (owners shut players out)</p>`}function F(e){o(`hxPris`).innerHTML=u.priorities.map(n=>{let r=e.indexOf(n.id);return`<button type="button" class="hx-pri" data-id="${t(n.id)}" aria-pressed="${r>=0}">${r>=0?`<b>${r+1}</b> `:``}${t(n.label)}</button>`}).join(``),e.length?o(`hxView`).innerHTML=e.map((e,n)=>{let r=u.priorities.find(t=>t.id===e);return r?`<article class="hx-pick">
      <h3><b>${n+1}</b> ${t(r.label)}</h3>
      <div class="hb-sides">
        <div class="hb-side hb-side--mlb"><div class="hb-side-name hb-side-name--mark">${a(`mlb`,{size:`md`})}</div><p class="hb-side-position">${t(r.mlb)}</p></div>
        <div class="hb-side hb-side--mlbpa"><div class="hb-side-name hb-side-name--mark">${a(`mlbpa`,{size:`md`})}</div><p class="hb-side-position">${t(r.mlbpa)}</p></div>
      </div>
      <p class="hx-tradeoff"><strong>The tradeoff:</strong> ${t(r.tradeoff)}</p>
    </article>`:``}).join(``)+`<p class="hx-note">Neither plan is final, and each side's offer is a package: many MLB items depend on a cap being accepted. Positions are as of ${t(u.lastUpdated)}; see <a href="/fanbase/hardball/">Hardball</a> for the latest.</p>`:o(`hxView`).innerHTML=`<p class="hx-note">Pick a priority above to compare the two plans on it.</p>`}function I(){let e=(h(s)??[]).filter(e=>u.priorities.some(t=>t.id===e));F(e),o(`hxPris`).addEventListener(`click`,t=>{let n=t.target.closest(`.hx-pri`);if(!n)return;let r=n.dataset.id;e=e.includes(r)?e.filter(e=>e!==r):[...e,r].slice(-3),h(s,e),F(e)}),o(`hxCheck`).innerHTML=u.checkIt.map(e=>`<li>${t(e)}</li>`).join(``)}async function L(){try{u=await fetch(`/fanbase/hardball-data.json`).then(e=>{if(!e.ok)throw Error(e.status);return e.json()})}catch{o(`hxStatus`).innerHTML=`<span class="sidebar-msg">The Explorer is unavailable right now.</span>`;return}r().then(g).catch(()=>{o(`hxStatus`).hidden=!0}),_(),y(),b(),S(),w(),j(),M(),N(),P(),I(),o(`hxFootnote`).innerHTML=`Figures are labeled for how solid they are and link to their sources. MLB.com is published by the league and mlbplayers.com by the union; both are used for positions but not alone for a disputed fact. Data last updated ${t(u.lastUpdated)}.`}L();