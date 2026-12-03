import{A as e,E as t,c as n,i as r,s as i,w as a,y as o,z as s}from"./utils.DaJInyY3.js";import"./theme.CU5GnKc5.js";import{t as c}from"./feedSources.Bl2t2U43.js";import{i as l,n as u,o as d,t as f}from"./season.BwtKwybQ.js";var p={light:`https://www.mlbstatic.com/team-logos/league-on-light/1.svg`,dark:`https://www.mlbstatic.com/team-logos/league-on-dark/1.svg`};function m(e,{size:t=`sm`}={}){return e===`mlb`?`<span class="org-mark org-mark--mlb org-mark--${t}" role="img" aria-label="MLB" title="Major League Baseball"><img class="org-logo org-logo--light" src="${p.light}" alt="" loading="lazy" onerror="this.closest('.org-mark').classList.add('org-mark--fallback')"><img class="org-logo org-logo--dark" src="${p.dark}" alt="" loading="lazy" onerror="this.closest('.org-mark').classList.add('org-mark--fallback')"><span class="org-mark-text">MLB</span></span>`:e===`mlbpa`?`<span class="org-mark org-mark--mlbpa org-mark--${t}" title="MLB Players Association">MLBPA</span>`:``}var h=e=>document.getElementById(e),g=`fb_hx_priorities`,_={mlb:`MLB`,mlbpa:`MLBPA`,neutral:`Independent`,both:`Both`,agent:`Player agent`},ee={confirmed:`Confirmed`,method:`Method varies`,party:`Party source`,disputed:`Disputed`,single:`One source`},v=null;function y(e=[]){return e.map(e=>v.refs[e]).filter(e=>e&&t(e.url)).map(e=>`<a href="${i(t(e.url))}" target="_blank" rel="noopener">${i(e.label)}</a>`).join(` · `)}function b(e,t=``){if(!e)return``;let n=[v.confidence[e]??``,t].filter(Boolean).join(` `);return`<span class="hx-conf hx-conf--${i(e)}" title="${i(n)}" tabindex="0">${i(ee[e]??e)}</span>`}var x=e=>e>=1e3?`$${(e/1e3).toFixed(1)}B`:e>=10?`$${e.toFixed(1)}M`:e>=1?`$${e.toFixed(2)}M`:`$${Math.round(e*1e3)}K`;function te(e,t,n){e.addEventListener(`click`,r=>{let i=r.target.closest(`button`);i&&(e.querySelectorAll(`button`).forEach(e=>e.setAttribute(`aria-selected`,String(e===i))),n(i.dataset[t]))})}function S(e,t){try{if(t===void 0)return JSON.parse(localStorage.getItem(e)??`null`);localStorage.setItem(e,JSON.stringify(t))}catch{}return null}function C(){h(`hxLegend`).innerHTML=`<span class="hx-legend-title">How solid is it?</span> `+[`confirmed`,`method`,`party`,`disputed`].map(e=>`<span class="hx-legend-item">${b(e)} <span>${i(v.confidence[e])}</span></span>`).join(``)}var ne=e=>v.issues.find(t=>t.id===e)?.title??e,w=e=>`<a class="hx-issue-link" href="#issue-${i(e)}">${i(ne(e))}</a>`;function re(){h(`hxCareer`).innerHTML=v.career.map((e,t)=>`
    <li class="hx-stage">
      <button type="button" class="hx-stage-btn" aria-expanded="${t===1}" aria-controls="hxStage${t}">
        <span class="hx-stage-when">${i(e.when)}</span>
        <span class="hx-stage-name">${i(e.stage)}</span>
      </button>
      <div class="hx-stage-body" id="hxStage${t}"${t===1?``:` hidden`}>
        <p>${i(e.now)}</p>
        ${e.issues?.length?`<p class="hx-stage-links">What each side proposes: ${e.issues.map(w).join(` · `)}</p>`:``}
      </div>
    </li>`).join(``),h(`hxCareer`).addEventListener(`click`,e=>{let t=e.target.closest(`.hx-stage-btn`);if(!t)return;let n=t.getAttribute(`aria-expanded`)!==`true`;t.setAttribute(`aria-expanded`,String(n)),t.nextElementSibling.hidden=!n})}function T(e){return`<article class="hx-arg hx-arg--${i(e.side)}">
      <span class="hx-arg-side">${!e.speaker&&m(e.side)?m(e.side):i(e.speaker??_[e.side]??e.side)}${e.side===`neutral`?``:` says`}</span>
      <h4 class="hx-arg-claim">${i(e.claim)}</h4>
      <div class="hx-arg-cols">
        <div><h5>Backs it up</h5><ul>${e.support.map(e=>`<li>${i(e)}</li>`).join(``)}</ul></div>
        <div><h5>Complicates it</h5><ul>${e.complicate.map(e=>`<li>${i(e)}</li>`).join(``)}</ul></div>
      </div>
      <p class="hx-arg-reply"><strong>${e.side===`neutral`?`Takeaway`:`The other side`}:</strong> ${i(e.reply)}</p>
      <p class="hx-src">${y(e.sources)}</p>
    </article>`}function E(){document.querySelectorAll(`.hb-issue-args`).forEach(e=>{let t=v.arguments.filter(t=>t.issue===e.dataset.issue);e.innerHTML=t.length?`<details class="hx-args-drawer">
      <summary>The arguments (${t.length}): each side's case and the evidence</summary>
      <div class="hx-args">${t.map(T).join(``)}</div>
    </details>`:``});let e=v.arguments.filter(e=>!e.issue);h(`hxLockoutArg`).innerHTML=e.length?`<details class="hx-args-drawer">
      <summary>Why a lockout now? The argument and the evidence</summary>
      <div class="hx-args">${e.map(T).join(``)}</div>
    </details>`:``}function D(e=`all`){let t=v.voiceTypes,n=[...new Set(v.voices.map(e=>e.type))];h(`hxVoiceFilter`).innerHTML=[[`all`,`Everyone`],...n.map(e=>[e,t[e]?.label??e])].map(([t,n])=>`<button type="button" class="hx-pri" data-type="${i(t)}" aria-pressed="${t===e}">${i(n)}</button>`).join(``);let r=v.voices.filter(t=>e===`all`||t.type===e);h(`hxVoices`).innerHTML=r.map(e=>`
    <article class="hx-voice hx-voice--${i(e.type)}">
      <span class="hx-voice-type" title="${i(t[e.type]?.desc??``)}">${i(t[e.type]?.label??e.type)}${e.org?` ${m(e.org)}`:``}</span>
      <h3 class="hx-voice-who">${i(e.who)} <span>${i(e.role)}</span></h3>
      <p class="hx-voice-stake"><strong>At stake:</strong> ${i(e.stake)}</p>
      <p class="hx-voice-view">${i(e.view)}</p>
      ${e.quote?`<blockquote class="hx-voice-quote">“${i(e.quote)}”</blockquote>`:``}
      <p class="hx-voice-think"><strong>Think about it:</strong> ${i(e.think)}</p>
      <p class="hx-src">${y(e.sources)}</p>
    </article>`).join(``)}function O(){D(),h(`hxVoiceFilter`).addEventListener(`click`,e=>{let t=e.target.closest(`.hx-pri`);t&&D(t.dataset.type)})}function k(e){let t=v.ripple.stages.find(t=>t.id===e);h(`hxRippleSteps`).querySelectorAll(`button`).forEach(t=>t.setAttribute(`aria-selected`,String(t.dataset.stage===e)));let n=new Date>=new Date(`${t.date}T00:00:00-05:00`);h(`hxRipple`).innerHTML=`
    <h3 class="hx-ripple-title">${i(t.title)} <span class="hx-dim">${n?`Under way`:`If the lockout lasts to ${i(t.label)}`}</span></h3>
    <div class="hx-ripple-grid">
      ${t.who.map(e=>`
        <div class="hx-ripple-card">
          <h4>${i(e.name)} ${b(e.confidence,e.note??``)}</h4>
          <p>${i(e.text)}</p>
          ${e.note?`<p class="hx-note">${i(e.note)}</p>`:``}
          <p class="hx-src">${y(e.sources)}</p>
        </div>`).join(``)}
    </div>
    <p class="hx-ripple-note">${i(t.note)}</p>`}function ie(){let e=v.ripple;h(`hxRippleIntro`).textContent=e.intro,h(`hxRippleSteps`).innerHTML=e.stages.map(e=>`<button type="button" role="tab" data-stage="${i(e.id)}" aria-selected="false">${i(e.label)}</button>`).join(``);let t=new Date;k(([...e.stages].reverse().find(e=>t>=new Date(`${e.date}T00:00:00-05:00`))??e.stages[0]).id),h(`hxRippleSteps`).addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&k(t.dataset.stage)})}var A=`mlb2028`,j=`payroll`;function M(){let e=v.payrolls,t=v.lines[A],n=Math.max(...e.teams.map(e=>e.payroll),t.cap)*1.04,r=e=>`${e/n*100}%`,a=[...e.teams].sort((e,t)=>j===`wins`?t.w-e.w:t.payroll-e.payroll),o=e=>e.payroll>t.cap?`over`:t.floor&&e.payroll<t.floor?`under`:`ok`,c=e.teams.filter(e=>o(e)===`over`),l=e.teams.filter(e=>o(e)===`under`),u=c.reduce((e,n)=>e+n.payroll-t.cap,0),d=l.reduce((e,n)=>e+t.floor-n.payroll,0);h(`hxPayReadout`).innerHTML=t.floor?`<strong>${i(t.label)}:</strong> cap ${x(t.cap)}, floor ${x(t.floor)}. <span class="hx-k hx-k--over">${c.length} teams over</span> would cut about ${x(u)}; <span class="hx-k hx-k--under">${l.length} under</span> would add about ${x(d)}. ${y(t.sources)}`:`<strong>${i(t.label)}:</strong> ${x(t.cap)}. ${c.length} teams are past it and pay a tax on the overage, but there is no limit. ${y(t.sources)}`,h(`hxPayChart`).innerHTML=`
    <div class="hx-bars" role="img" aria-label="${i(`2026 payrolls for 30 teams, ${c.length} above ${x(t.cap)}${t.floor?` and ${l.length} below ${x(t.floor)}`:``}`)}">
      <div class="hx-bar-lines" aria-hidden="true">
        <span class="hx-vline hx-vline--cap" style="left:${r(t.cap)}"><span>${t.floor?`Cap`:`Tax line`} ${x(t.cap)}</span></span>
        ${t.floor?`<span class="hx-vline hx-vline--floor" style="left:${r(t.floor)}"><span>Floor ${x(t.floor)}</span></span>`:``}
      </div>
      ${a.map(e=>`
        <div class="hx-bar-row${e.id===s?` hx-bar-row--mine`:``}">
          <span class="hx-bar-name">${i(e.name)}</span>
          <span class="hx-bar-track"><span class="hx-bar hx-bar--${o(e)}" style="width:${r(e.payroll)}"></span></span>
          <span class="hx-bar-val">${x(e.payroll)} <span class="hx-dim">${e.w}–${e.l}</span></span>
        </div>`).join(``)}
    </div>
    <details class="hx-table"><summary>Show as a table</summary>
      <table><thead><tr><th>Team</th><th>2026 payroll (est.)</th><th>2026 record</th></tr></thead>
      <tbody>${a.map(e=>`<tr><td>${i(e.name)}</td><td>${x(e.payroll)}</td><td>${e.w}–${e.l}</td></tr>`).join(``)}</tbody></table>
    </details>`}function ae(e,t){let n=e.length,r=e.reduce((e,t)=>e+t)/n,i=t.reduce((e,t)=>e+t)/n,a=0,o=0,s=0;for(let c=0;c<n;c++)a+=(e[c]-r)*(t[c]-i),o+=(e[c]-r)**2,s+=(t[c]-i)**2;return a/Math.sqrt(o*s)}function N(){let e=v.payrolls.teams,t=ae(e.map(e=>e.payroll),e.map(e=>e.w)),n=(h(`hxScatter`).clientWidth||640)<520,r=n?400:640,a=n?340:360,o=e=>40+(e-50)/370*(r-40-12),c=e=>a-40-(e-55)/55*(a-14-40),l=new Set([119,121,139,158,115,s]),u=Math.abs(t)<.3?`weak`:Math.abs(t)<.6?`moderate`:`strong`;h(`hxScatterSub`).textContent=`Each dot is a team. In 2026 the link between payroll and wins was ${u} (correlation ${t.toFixed(2)}, where 1 would be a perfect match). One season is a small sample: see MLB's 1998–2025 figure above for the long run.`;let d=n?[100,250,400]:[100,200,300,400],f=[60,70,81,90,100,110];h(`hxScatter`).innerHTML=`
    <svg viewBox="0 0 ${r} ${a}" class="hx-svg" role="img" aria-label="${i(`Scatter of 2026 payroll against wins for 30 teams; correlation ${t.toFixed(2)}`)}">
      ${f.map(e=>`<line x1="40" x2="${r-12}" y1="${c(e)}" y2="${c(e)}" class="hx-grid${e===81?` hx-grid--mid`:``}"/><text x="34" y="${c(e)+4}" class="hx-tick" text-anchor="end">${e}</text>`).join(``)}
      ${d.map(e=>`<text x="${o(e)}" y="${a-40+16}" class="hx-tick" text-anchor="middle">$${e}M</text>`).join(``)}
      <text x="${(r+40)/2}" y="${a-6}" class="hx-axis" text-anchor="middle">2026 payroll (estimated)</text>
      <text x="12" y="${(a-40)/2}" class="hx-axis" text-anchor="middle" transform="rotate(-90 12 ${(a-40)/2})">Wins</text>
      <text x="${r-12}" y="${c(81)-5}" class="hx-tick" text-anchor="end">.500</text>
      ${e.map(e=>`<circle cx="${o(e.payroll)}" cy="${c(e.w)}" r="${e.id===s?7:5}" class="hx-dot${e.id===s?` hx-dot--mine`:``}"><title>${i(`${e.name}: ${x(e.payroll)}, ${e.w}–${e.l}`)}</title></circle>`).join(``)}
      ${e.filter(e=>l.has(e.id)).map(e=>`<text x="${o(e.payroll)+8}" y="${c(e.w)+4}" class="hx-dot-label${e.id===s?` hx-dot-label--mine`:``}">${i(e.name)}</text>`).join(``)}
    </svg>`}function oe(){let e=v.payrolls;h(`hxPayFacts`).innerHTML=v.payrollFacts.map(e=>`
    <div class="hx-fact">
      <span class="hx-fact-val">${i(e.value)}</span>
      <span class="hx-fact-label">${i(e.label)} ${b(e.confidence)}</span>
      <span class="hx-fact-detail">${i(e.detail)}</span>
      <span class="hx-src">${y(e.sources)}</span>
    </div>`).join(``),h(`hxPayNote`).innerHTML=`${b(e.confidence)} <strong>About these payrolls:</strong> ${i(e.method)} ${i(e.note)} Records: ${i(e.winsSource)}. ${y(e.sources)}`}function se(){M(),N(),oe(),te(h(`hxLines`),`line`,e=>{A=e,M()});let e=h(`hxScatter`).clientWidth<520;addEventListener(`resize`,()=>{let t=h(`hxScatter`).clientWidth<520;t!==e&&(e=t,N())}),h(`hxSort`).addEventListener(`change`,e=>{j=e.target.value,M()})}function ce(){let e=v.salaries,t=Math.log10(Math.max(...e.ladder.map(e=>e.value))*1.3),n=Math.log10(.5),r=e=>(Math.log10(e)-n)/(t-n)*100;h(`hxLadder`).innerHTML=`
    <ol class="hx-ladder">
      ${e.ladder.map(e=>`
        <li class="hx-rung">
          <span class="hx-rung-label">${i(e.label)} ${b(e.confidence,e.note??``)}</span>
          <span class="hx-rung-track"><span class="hx-rung-bar" style="width:${r(e.value)}%"></span><span class="hx-rung-val">${x(e.value)}</span></span>
          ${e.note?`<span class="hx-rung-note">${i(e.note)}</span>`:``}
          <span class="hx-src">${y(e.sources)}</span>
        </li>`).join(``)}
    </ol>
    <p class="hx-note">Bars use a log scale so the minimum and the top salary fit on one chart: equal steps right mean the pay multiplies, not adds.</p>`;let a=e.players;h(`hxConc`).innerHTML=`
    <div class="hx-stack" role="img" aria-label="${i(e.concentrationNote)}">
      ${e.concentration.map((e,t)=>`<span class="hx-stack-seg hx-stack-seg--${t}" style="width:${e.share}%"><b>${e.share}%</b></span>`).join(``)}
    </div>
    <div class="hx-stack hx-stack--people" aria-hidden="true">
      ${e.concentration.map((e,t)=>`<span class="hx-stack-seg hx-stack-seg--${t}" style="width:${e.players/a*100}%"></span>`).join(``)}
    </div>
    <ul class="hx-stack-key">
      ${e.concentration.map((e,t)=>`<li><span class="hx-sw hx-stack-seg--${t}"></span>${i(e.label)}: ${e.share}% of the money, ${e.players} of ${a} players</li>`).join(``)}
    </ul>
    <p class="hx-note">Top bar: share of all salaries. Bottom bar: share of players. ${b(`confirmed`)} ${y(e.concentrationSources)}</p>`,h(`hxSalNote`).innerHTML=`${i(e.method)} ${e.players} players, ${i(e.asOf)}.`}function le(){let e=v.revenue,t=e=>(e-40)/20*100;h(`hxSplit`).innerHTML=`
    <div class="hx-split-out" aria-live="polite">
      <span class="hx-split-share" id="hxShare">50%</span>
      <span class="hx-split-money" id="hxShareMoney"></span>
    </div>
    <div class="hx-split-scale">
      <input type="range" id="hxShareIn" min="40" max="60" step="0.5" value="50" aria-label="Players' share of revenue, percent">
      <div class="hx-split-marks">
        ${e.markers.map(e=>`<button type="button" class="hx-mark hx-mark--${i(e.who)}" style="left:${t(e.share)}%" data-share="${e.share}">${e.share}%</button>`).join(``)}
      </div>
    </div>
    <ul class="hx-split-key">${e.markers.map(e=>`<li>${m(e.who)||`<span class="hx-sw hx-sw--${i(e.who)}"></span>`} <b>${e.share}%</b> ${i(e.label)}</li>`).join(``)}</ul>
    <p class="hx-note">${b(e.confidence)} Dollars use MLB's ${e.totalYear} revenue of $${e.total}B (${y(e.totalSources)}) for scale. The sides don't agree on that base either.</p>
    <h3 class="hx-subhead">Why the numbers don't match</h3>
    <ul class="hx-why">${e.why.map(e=>`<li>${i(e)}</li>`).join(``)}</ul>
    <p class="hx-src">${y([...new Set(e.markers.flatMap(e=>e.sources))])}</p>`;let n=h(`hxShareIn`),r=()=>{let t=Number(n.value);h(`hxShare`).textContent=`${t}%`;let r=e.total*t/100,i=e.total*(t-50)/100;h(`hxShareMoney`).textContent=`≈ $${r.toFixed(2)}B to players${t===50?``:`, ${i>0?`$`+i.toFixed(2)+`B more`:`$`+(-i).toFixed(2)+`B less`} than a 50-50 split`}`};n.addEventListener(`input`,r),h(`hxSplit`).addEventListener(`click`,e=>{let t=e.target.closest(`.hx-mark`);t&&(n.value=t.dataset.share,r())}),r()}function P(){let e=new Date,t=v.stoppages.map(t=>{let n=t.days;return n==null&&t.since&&(n=Math.max(0,Math.floor((e-new Date(t.since))/864e5)+ +(e>=new Date(t.since)))),{...t,days:n}}),n=Math.max(...t.map(e=>e.days??0));h(`hxHistory`).innerHTML=`
    <ol class="hx-hist">
      ${t.map(e=>`
        <li class="hx-hist-row${e.end?``:` hx-hist-row--now`}">
          <span class="hx-hist-year">${i(e.years)}</span>
          <span class="hx-hist-main">
            <span class="hx-hist-track"><span class="hx-hist-bar hx-hist-bar--${i(e.type)}" style="width:${Math.max(1.2,e.days/n*100)}%"></span></span>
            <span class="hx-hist-meta"><strong>${e.type===`strike`?`Strike`:`Lockout`}</strong>, ${e.end?`${e.days} day${e.days===1?``:`s`}`:e.days?`day ${e.days} so far`:`begins Dec. 2`} · ${e.games?`${e.games} games lost`:`no games lost`} · ${i(e.issue)} ${b(e.confidence,e.note??``)}</span>
            <span class="hx-hist-out">${i(e.outcome)}${e.note?` <em>${i(e.note)}</em>`:``} <span class="hx-src">${y(e.sources)}</span></span>
          </span>
        </li>`).join(``)}
    </ol>
    <p class="hx-note"><span class="hx-sw hx-hist-bar--strike"></span> Strike (players stop work) <span class="hx-sw hx-hist-bar--lockout"></span> Lockout (owners shut players out)</p>`}function F(e,t){return`<div class="hb-sides">
        <div class="hb-side hb-side--mlb"><div class="hb-side-name hb-side-name--mark">${m(`mlb`,{size:`md`})}</div><p class="hb-side-position">${i(e??`No position reported yet.`)}</p></div>
        <div class="hb-side hb-side--mlbpa"><div class="hb-side-name hb-side-name--mark">${m(`mlbpa`,{size:`md`})}</div><p class="hb-side-position">${i(t??`No position reported yet.`)}</p></div>
      </div>`}function I(e){h(`hxPris`).innerHTML=v.priorities.map(t=>{let n=e.indexOf(t.id);return`<button type="button" class="hx-pri" data-id="${i(t.id)}" aria-pressed="${n>=0}">${n>=0?`<b>${n+1}</b> `:``}${i(t.label)}</button>`}).join(``),e.length?h(`hxView`).innerHTML=e.map((e,t)=>{let n=v.priorities.find(t=>t.id===e);if(!n)return``;let r=(n.issues??[]).map(e=>v.issues.find(t=>t.id===e)).filter(Boolean),a=r.length?r.map(e=>`<div class="hx-pick-issue"><h4>${w(e.id)}</h4>${F(e.mlb?.position,e.mlbpa?.position)}</div>`).join(``):F(n.mlb,n.mlbpa);return`<article class="hx-pick">
      <h3><b>${t+1}</b> ${i(n.label)}</h3>
      ${a}
      <p class="hx-tradeoff"><strong>The tradeoff:</strong> ${i(n.tradeoff)}</p>
    </article>`}).join(``)+`<p class="hx-note">Neither plan is final, and each side's offer is a package: many MLB items depend on a cap being accepted. Positions are the same ones shown under "What each side wants," updated as they change.</p>`:h(`hxView`).innerHTML=`<p class="hx-note">Pick a priority above to compare the two sides on it.</p>`}function L(){let e=(S(g)??[]).filter(e=>v.priorities.some(t=>t.id===e));I(e),h(`hxPris`).addEventListener(`click`,t=>{let n=t.target.closest(`.hx-pri`);if(!n)return;let r=n.dataset.id;e=e.includes(r)?e.filter(e=>e!==r):[...e,r].slice(-3),S(g,e),I(e)}),h(`hxCheck`).innerHTML=v.checkIt.map(e=>`<li>${i(e)}</li>`).join(``)}function R(e){v=e;let t=[C,re,E,O,ie,se,ce,le,P,L];for(let e of t)try{e()}catch(t){console.error(`Hardball:`,e.name,t)}}var z=`fb_hb_collapsed`;function B(){try{return new Set(JSON.parse(localStorage.getItem(z)??`[]`))}catch{return new Set}}function V(e){try{localStorage.setItem(z,JSON.stringify([...e]))}catch{}}function H(){let e=[...document.querySelectorAll(`.hb-sec`)],t=B(),n=document.getElementById(`hbToggleAll`),r=(r,i,a=!0)=>{let o=r.querySelector(`.hb-sec-btn`),s=r.querySelector(`.hb-sec-body`);o.setAttribute(`aria-expanded`,String(i)),s.hidden=!i,r.classList.toggle(`hb-sec--closed`,!i),a&&(i?t.delete(r.id):t.add(r.id),V(t)),n&&(n.textContent=e.every(e=>!e.classList.contains(`hb-sec--closed`))?`Collapse all`:`Expand all`)};e.forEach(e=>{r(e,!t.has(e.id),!1),e.querySelector(`.hb-sec-btn`).addEventListener(`click`,()=>r(e,e.classList.contains(`hb-sec--closed`)))}),n?.addEventListener(`click`,()=>{let t=e.some(e=>e.classList.contains(`hb-sec--closed`));e.forEach(e=>r(e,t))});let i=e=>{if(!e||e.length<2)return;let t=document.getElementById(decodeURIComponent(e.slice(1))),n=t?.closest(`.hb-sec`);n&&(n.classList.contains(`hb-sec--closed`)&&r(n,!0),requestAnimationFrame(()=>t.scrollIntoView({block:`start`})))};return document.addEventListener(`click`,e=>{let t=e.target.closest(`a[href^="#"]`);if(!t)return;let n=t.getAttribute(`href`);document.getElementById(n.slice(1))?.closest(`.hb-sec`)&&(e.preventDefault(),history.replaceState(null,``,n),i(n))}),addEventListener(`hashchange`,()=>i(location.hash)),{reveal:i}}var U={talks:{label:`Negotiating`,tone:`talks`},expired:{label:`CBA expired`,tone:`warn`},lockout:{label:`Lockout`,tone:`stop`},tentative:{label:`Tentative deal`,tone:`deal`},ratified:{label:`Deal ratified`,tone:`deal`}},W=/\b(CBA|collective[- ]bargaining|labor (talks|deal|negotiations?|dispute|war|fight|battle)|lockout|work stoppage|MLBPA|players'? (union|association)|salary cap|salary floor|competitive integrity tax|revenue sharing|Bruce Meyer|bargaining)\b/i,ue=12,de=21,G=e=>document.getElementById(e);function K(e,{year:t=!0}={}){let[n,r,i]=e.split(`-`).map(Number);return new Date(n,r-1,i).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,...t?{year:`numeric`}:{}})}function q(e=[]){return e.filter(e=>t(e.url)).map(e=>`<a href="${i(t(e.url))}" target="_blank" rel="noopener">${i(e.label)}</a>`).join(` · `)}var J=e=>String(e).padStart(2,`0`);function fe(e){let t=`${e.days}<small>d</small> ${J(e.h)}<small>h</small> ${J(e.m)}<small>m</small> ${J(e.s)}<small>s</small>`;return e.started?`<span class="hb-clock-label">${i(e.label)}: day ${e.days+1}</span><span class="hb-clock-time">${t}</span>`:`<span class="hb-clock-label">${i(e.label)} begins in</span><span class="hb-clock-time">${t}</span>`}var Y=null;function pe(e){let t=G(`hbClock`);if(!t)return;let n=new Date(e.status.since);t.setAttribute(`aria-label`,`${e.status.code===`lockout`?`Lockout`:`CBA expired`} since ${n.toLocaleString(`en-US`,{dateStyle:`medium`,timeStyle:`short`,timeZone:`America/New_York`})} ET`);let r=()=>{let n=d(e);n&&(t.innerHTML=fe(n))};r(),clearInterval(Y),Y=setInterval(r,1e3)}function me(e){let t=e.status??{},n=U[t.code]??{label:`Status`,tone:`talks`},r=d(e),a=r?null:l(e);G(`hbStatus`).innerHTML=`
    <div class="hb-status-top">
      <span class="hb-badge hb-badge--${n.tone}">${i(n.label)}</span>
      ${a?`<span class="hb-countdown">${i(f(a))}</span>`:``}
    </div>
    ${r?`<div class="hb-clock" id="hbClock" role="timer"></div>`:``}
    <h2 class="hb-status-headline">${i(t.headline??``)}</h2>
    <p class="hb-status-summary">${i(t.summary??``)}</p>
    <p class="hb-status-meta">As of ${i(K(t.asOf??e.lastUpdated))}${t.sources?.length?` · ${q(t.sources)}`:``}</p>`}function X(e,t,n){return`<div class="hb-side hb-side--${e}">
    <div class="hb-side-name hb-side-name--mark" title="${i(n?.full??``)}">${m(e,{size:`md`})||i(n?.name??e.toUpperCase())}</div>
    <p class="hb-side-position">${i(t?.position??`No position reported yet.`)}</p>
    ${t?.date?`<p class="hb-side-source">Reported ${i(K(t.date))}${t.sources?.length?` · ${q(t.sources)}`:``}</p>`:``}
  </div>`}function he(e){G(`hbIssues`).innerHTML=(e.issues??[]).map(t=>`
    <article class="hb-issue" id="issue-${i(t.id)}">
      <header class="hb-issue-head">
        <h3 class="hb-issue-title">${i(t.title)}</h3>
        ${t.status&&t.status!==`open`?`<span class="hb-issue-status">${i(t.status===`agreed`?`Agreed`:t.status)}</span>`:``}
      </header>
      <p class="hb-issue-summary">${i(t.summary??``)}</p>
      <div class="hb-sides">
        ${X(`mlb`,t.mlb,e.parties?.mlb)}
        ${X(`mlbpa`,t.mlbpa,e.parties?.mlbpa)}
      </div>
      <div class="hb-issue-args" data-issue="${i(t.id)}"></div>
    </article>`).join(``)}var Z=4;function ge(e){let n=new Date,r=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,`0`)}-${String(n.getDate()).padStart(2,`0`)}`,a=[...e.timeline??[]].sort((e,t)=>e.date.localeCompare(t.date)),o=e=>{let n=e.date>r,a=e.note?`<span class="hb-event-tag hb-event-tag--note">${i(e.note)}</span>`:n?`<span class="hb-event-tag">Upcoming</span>`:``;return`<li class="hb-event${n?` hb-event--upcoming`:``}${e.key?` hb-event--key`:``}${e.off?` hb-event--off`:``}">
      <time class="hb-event-date" datetime="${i(e.date)}">${i(K(e.date))}</time>
      <div class="hb-event-body">
        <span class="hb-event-title">${i(e.title)}${a?` ${a}`:``}</span>
        ${e.detail?`<span class="hb-event-detail">${i(e.detail)}</span>`:``}
        ${e.source&&t(e.source.url)?`<a class="hb-event-source" href="${i(t(e.source.url))}" target="_blank" rel="noopener">${i(e.source.label)}</a>`:``}
      </div>
    </li>`},s=a.filter(e=>e.date<=r),c=a.filter(e=>e.date>r).slice(0,3),l=s.slice(0,Math.max(0,s.length-Z)),u=s.slice(-4);G(`hbTimeline`).innerHTML=`
    ${l.length?`<details class="hb-timeline-earlier">
      <summary>Earlier: ${l.length} events since ${i(K(l[0].date))}</summary>
      <ol class="hb-timeline hb-timeline--compact">${l.map(o).join(``)}</ol>
    </details>`:``}
    <ol class="hb-timeline hb-timeline--compact">${u.map(o).join(``)}${c.map(o).join(``)}</ol>`}function _e(e){let n=new Date,r=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,`0`)}-${String(n.getDate()).padStart(2,`0`)}`,a=[...e.timeline??[]].filter(e=>e.date<=r&&!e.key).sort((e,t)=>t.date.localeCompare(e.date)).slice(0,3);G(`hbLatest`).innerHTML=a.map(e=>`
    <li class="hb-event">
      <time class="hb-event-date" datetime="${i(e.date)}">${i(K(e.date))}</time>
      <div class="hb-event-body">
        <span class="hb-event-title">${i(e.title)}</span>
        ${e.detail?`<span class="hb-event-detail">${i(e.detail)}</span>`:``}
        ${e.source&&t(e.source.url)?`<a class="hb-event-source" href="${i(t(e.source.url))}" target="_blank" rel="noopener">${i(e.source.label)}</a>`:``}
      </div>
    </li>`).join(``)+`<li class="hb-latest-more"><a href="#timeline">Full timeline and news →</a></li>`}function ve(e){let t=e.refs??{};G(`hbExplainer`).innerHTML=(e.explainer??[]).map(e=>{let n=q((e.sources??[]).map(e=>t[e]).filter(Boolean));return`
    <details class="hb-faq">
      <summary>${i(e.q)}</summary>
      <p>${i(e.a)}</p>
      ${n?`<p class="hb-faq-src">Source: ${n}</p>`:``}
    </details>`}).join(``)}var Q=`https://platform.twitter.com/widgets.js`;function $(){if(document.querySelector(`script[src="${Q}"]`))return;let e=document.createElement(`script`);e.src=Q,e.async=!0,e.charset=`utf-8`,document.head.append(e)}function ye(e,n){let r=t(e.url);return`
    <h3 class="hx-subhead">Watch: ${i(e.title)}</h3>
    ${e.blurb?`<p class="hb-section-sub">${i(e.blurb)}</p>`:``}
    <div class="hb-video-embed">
      <blockquote class="twitter-tweet" data-dnt="true" data-theme="${n}" data-align="center">
        <p>${i(e.title)}</p>
        &mdash; ${i(e.author)} (@${i(e.handle)})
        <a href="${i(r)}">${i(K(e.date))}</a>
      </blockquote>
    </div>
    <p class="hb-video-credit">Video posted by <a href="${i(r)}" target="_blank" rel="noopener">${i(e.author)} on X</a>${e.length?` (${i(e.length)})`:``}.${e.note?` ${i(e.note)}`:``}</p>`}function be(e){let n=[`light`,`city-connect`].includes(document.documentElement.dataset.theme)?`light`:`dark`,r=[];if(document.querySelectorAll(`[data-video-section]`).forEach(i=>{let a=(e.videos??[]).filter(e=>e.section===i.dataset.videoSection&&/^\d+$/.test(e.tweetId??``)&&t(e.url));a.length&&(i.innerHTML=a.map(e=>ye(e,n)).join(``),i.hidden=!1,r.push(i))}),!r.length)return;if(!(`IntersectionObserver`in window)){$();return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(i.disconnect(),$())},{rootMargin:`600px 0px`});r.forEach(e=>i.observe(e))}function xe(e){let t=(Date.now()-new Date(`${e.lastUpdated}T12:00:00`))/864e5,n=[`talks`,`expired`,`lockout`,`tentative`].includes(e.status?.code);G(`hbFootnote`).innerHTML=`Positions are summarized as each side stated or proposed them, with sources; Fanbase doesn't take a side. Last updated ${i(K(e.lastUpdated))}.`+(n&&t>de?` <strong>This summary may be out of date: check the news for the latest.</strong>`:``)}async function Se(i){let s=G(`hbNews`);try{let l=[...(await fetch(`/fanbase/feeds.json`).then(e=>e.json())).filter(e=>e.teamId===0&&!e.teamFeed),...i.newsSources??[]],u=await Promise.allSettled(l.map(async e=>({source:e,data:await c(e)}))),d=new Set,f=[];for(let i of u)if(i.status===`fulfilled`)for(let a of i.value.data.items??[]){let{title:o,sourceName:s}=e(i.value.source,a.title),c=t(a.link);c&&!d.has(c)&&W.test(`${o} ${r(a.description??``)}`)&&(d.add(c),f.push({title:o,link:c,pubDate:a.pubDate,sourceName:s,thumbnail:n(a)}))}s.innerHTML=f.length?o(f,ue).map(a).join(``):`<span class="sidebar-msg">No labor stories in the feeds right now.</span>`}catch{s.innerHTML=`<span class="sidebar-msg">News is unavailable right now.</span>`}}async function Ce(){let e;try{e=await u()}catch{G(`hbStatus`).innerHTML=`<span class="sidebar-msg">Hardball is unavailable right now.</span>`,H();return}me(e),d(e)&&pe(e),he(e),_e(e),ge(e),be(e),ve(e),xe(e),R(e),H().reveal(location.hash),Se(e)}Ce();