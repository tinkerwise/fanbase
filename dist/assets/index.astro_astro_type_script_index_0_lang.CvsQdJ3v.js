import{A as e,E as t,c as n,i as r,s as i,w as a,y as o,z as s}from"./utils.DaJInyY3.js";import"./theme.CU5GnKc5.js";import{t as c}from"./feedSources.Bl2t2U43.js";import{i as l,n as u,o as d,r as f,t as p}from"./season.DY4Wtzr2.js";var m={light:`https://www.mlbstatic.com/team-logos/league-on-light/1.svg`,dark:`https://www.mlbstatic.com/team-logos/league-on-dark/1.svg`};function h(e,{size:t=`sm`}={}){return e===`mlb`?`<span class="org-mark org-mark--mlb org-mark--${t}" role="img" aria-label="MLB" title="Major League Baseball"><img class="org-logo org-logo--light" src="${m.light}" alt="" loading="lazy" onerror="this.closest('.org-mark').classList.add('org-mark--fallback')"><img class="org-logo org-logo--dark" src="${m.dark}" alt="" loading="lazy" onerror="this.closest('.org-mark').classList.add('org-mark--fallback')"><span class="org-mark-text">MLB</span></span>`:e===`mlbpa`?`<span class="org-mark org-mark--mlbpa org-mark--${t}" title="MLB Players Association">MLBPA</span>`:``}var g=e=>document.getElementById(e),_={mlb:`MLB`,mlbpa:`MLBPA`,neutral:`Independent`,both:`Both`,agent:`Player agent`},v={confirmed:`Confirmed`,method:`Method varies`,party:`Party source`,disputed:`Disputed`,single:`One source`},y=null;function b(e=[]){return e.map(e=>y.refs[e]).filter(e=>e&&t(e.url)).map(e=>`<a href="${i(t(e.url))}" target="_blank" rel="noopener">${i(e.label)}</a>`).join(` · `)}function x(e,t=``){if(!e)return``;let n=[y.confidence[e]??``,t].filter(Boolean).join(` `);return`<span class="hx-conf hx-conf--${i(e)}" title="${i(n)}" tabindex="0">${i(v[e]??e)}</span>`}var S=e=>e>=1e3?`$${(e/1e3).toFixed(1)}B`:e>=10?`$${e.toFixed(1)}M`:e>=1?`$${e.toFixed(2)}M`:`$${Math.round(e*1e3)}K`;function C(e,t,n){e.addEventListener(`click`,r=>{let i=r.target.closest(`button`);i&&(e.querySelectorAll(`button`).forEach(e=>e.setAttribute(`aria-selected`,String(e===i))),n(i.dataset[t]))})}function ee(){g(`hxLegend`).innerHTML=`<span class="hx-legend-title">How solid is it?</span> `+[`confirmed`,`method`,`party`,`disputed`].map(e=>`<span class="hx-legend-item">${x(e)} <span>${i(y.confidence[e])}</span></span>`).join(``)}var te=e=>y.issues.find(t=>t.id===e)?.title??e,ne=e=>`<a class="hx-issue-link" href="#issue-${i(e)}">${i(te(e))}</a>`;function w(){g(`hxCareer`).innerHTML=y.career.map((e,t)=>`
    <li class="hx-stage">
      <button type="button" class="hx-stage-btn" aria-expanded="${t===1}" aria-controls="hxStage${t}">
        <span class="hx-stage-when">${i(e.when)}</span>
        <span class="hx-stage-name">${i(e.stage)}</span>
      </button>
      <div class="hx-stage-body" id="hxStage${t}"${t===1?``:` hidden`}>
        <p>${i(e.now)}</p>
        ${e.issues?.length?`<p class="hx-stage-links">What each side proposes: ${e.issues.map(ne).join(` · `)}</p>`:``}
      </div>
    </li>`).join(``),g(`hxCareer`).addEventListener(`click`,e=>{let t=e.target.closest(`.hx-stage-btn`);if(!t)return;let n=t.getAttribute(`aria-expanded`)!==`true`;t.setAttribute(`aria-expanded`,String(n)),t.nextElementSibling.hidden=!n})}function T(e){return`<article class="hx-arg hx-arg--${i(e.side)}">
      <span class="hx-arg-side">${!e.speaker&&h(e.side)?h(e.side):i(e.speaker??_[e.side]??e.side)}${e.side===`neutral`?``:` says`}</span>
      <h4 class="hx-arg-claim">${i(e.claim)}</h4>
      <div class="hx-arg-cols">
        <div><h5>Backs it up</h5><ul>${e.support.map(e=>`<li>${i(e)}</li>`).join(``)}</ul></div>
        <div><h5>Complicates it</h5><ul>${e.complicate.map(e=>`<li>${i(e)}</li>`).join(``)}</ul></div>
      </div>
      <p class="hx-arg-reply"><strong>${e.side===`neutral`?`Takeaway`:`The other side`}:</strong> ${i(e.reply)}</p>
      <p class="hx-src">${b(e.sources)}</p>
    </article>`}function re(){document.querySelectorAll(`.hb-issue-args`).forEach(e=>{let t=y.arguments.filter(t=>t.issue===e.dataset.issue);e.innerHTML=t.length?`<details class="hx-args-drawer">
      <summary>The arguments (${t.length}): each side's case and the evidence</summary>
      <div class="hx-args">${t.map(T).join(``)}</div>
    </details>`:``});let e=y.arguments.filter(e=>!e.issue);g(`hxLockoutArg`).innerHTML=e.length?`<details class="hx-args-drawer">
      <summary>Why a lockout now? The argument and the evidence</summary>
      <div class="hx-args">${e.map(T).join(``)}</div>
    </details>`:``}function E(e=`all`){let t=y.voiceTypes,n=[...new Set(y.voices.map(e=>e.type))];g(`hxVoiceFilter`).innerHTML=[[`all`,`Everyone`],...n.map(e=>[e,t[e]?.label??e])].map(([t,n])=>`<button type="button" class="hx-pri" data-type="${i(t)}" aria-pressed="${t===e}">${i(n)}</button>`).join(``);let r=y.voices.filter(t=>e===`all`||t.type===e);g(`hxVoices`).innerHTML=r.map(e=>`
    <article class="hx-voice hx-voice--${i(e.type)}">
      <span class="hx-voice-type" title="${i(t[e.type]?.desc??``)}">${i(t[e.type]?.label??e.type)}${e.org?` ${h(e.org)}`:``}</span>
      <h3 class="hx-voice-who">${i(e.who)} <span>${i(e.role)}</span></h3>
      <p class="hx-voice-stake"><strong>At stake:</strong> ${i(e.stake)}</p>
      <p class="hx-voice-view">${i(e.view)}</p>
      ${e.quote?`<blockquote class="hx-voice-quote">“${i(e.quote)}”</blockquote>`:``}
      <p class="hx-voice-think"><strong>Think about it:</strong> ${i(e.think)}</p>
      <p class="hx-src">${b(e.sources)}</p>
    </article>`).join(``)}function ie(){E(),g(`hxVoiceFilter`).addEventListener(`click`,e=>{let t=e.target.closest(`.hx-pri`);t&&E(t.dataset.type)})}function D(e){let t=y.ripple.stages.find(t=>t.id===e);g(`hxRippleSteps`).querySelectorAll(`button`).forEach(t=>t.setAttribute(`aria-selected`,String(t.dataset.stage===e)));let n=new Date>=new Date(`${t.date}T00:00:00-05:00`);g(`hxRipple`).innerHTML=`
    <h3 class="hx-ripple-title">${i(t.title)} <span class="hx-dim">${n?`Under way`:`If the lockout lasts to ${i(t.label)}`}</span></h3>
    <div class="hx-ripple-grid">
      ${t.who.map(e=>`
        <div class="hx-ripple-card">
          <h4>${i(e.name)} ${x(e.confidence,e.note??``)}</h4>
          <p>${i(e.text)}</p>
          ${e.note?`<p class="hx-note">${i(e.note)}</p>`:``}
          <p class="hx-src">${b(e.sources)}</p>
        </div>`).join(``)}
    </div>
    <p class="hx-ripple-note">${i(t.note)}</p>`}function ae(){let e=y.ripple;g(`hxRippleIntro`).textContent=e.intro,g(`hxRippleSteps`).innerHTML=e.stages.map(e=>`<button type="button" role="tab" data-stage="${i(e.id)}" aria-selected="false">${i(e.label)}<span class="hbs-tick" data-tick="stakes:${i(e.id)}">✓</span></button>`).join(``);let t=new Date,n=[...e.stages].reverse().find(e=>t>=new Date(`${e.date}T00:00:00-05:00`))??e.stages[0];D(n.id),g(`hx-ripple`).dataset.unit=`stakes:${n.id}`,g(`hx-ripple`).toggleAttribute(`data-unit-auto`,!0),g(`hxRippleSteps`).addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(D(t.dataset.stage),t.dispatchEvent(new CustomEvent(`hb:read`,{bubbles:!0,detail:`stakes:${t.dataset.stage}`})))})}var O=`mlb2028`,k=`payroll`;function A(){let e=y.payrolls,t=y.lines[O],n=Math.max(...e.teams.map(e=>e.payroll),t.cap)*1.04,r=e=>`${e/n*100}%`,a=[...e.teams].sort((e,t)=>k===`wins`?t.w-e.w:t.payroll-e.payroll),o=e=>e.payroll>t.cap?`over`:t.floor&&e.payroll<t.floor?`under`:`ok`,c=e.teams.filter(e=>o(e)===`over`),l=e.teams.filter(e=>o(e)===`under`),u=c.reduce((e,n)=>e+n.payroll-t.cap,0),d=l.reduce((e,n)=>e+t.floor-n.payroll,0);g(`hxPayReadout`).innerHTML=t.floor?`<strong>${i(t.label)}:</strong> cap ${S(t.cap)}, floor ${S(t.floor)}. <span class="hx-k hx-k--over">${c.length} teams over</span> would cut about ${S(u)}; <span class="hx-k hx-k--under">${l.length} under</span> would add about ${S(d)}. ${b(t.sources)}`:`<strong>${i(t.label)}:</strong> ${S(t.cap)}. ${c.length} teams are past it and pay a tax on the overage, but there is no limit. ${b(t.sources)}`,g(`hxPayChart`).innerHTML=`
    <div class="hx-bars" role="img" aria-label="${i(`2026 payrolls for 30 teams, ${c.length} above ${S(t.cap)}${t.floor?` and ${l.length} below ${S(t.floor)}`:``}`)}">
      <div class="hx-bar-lines" aria-hidden="true">
        <span class="hx-vline hx-vline--cap" style="left:${r(t.cap)}"><span>${t.floor?`Cap`:`Tax line`} ${S(t.cap)}</span></span>
        ${t.floor?`<span class="hx-vline hx-vline--floor" style="left:${r(t.floor)}"><span>Floor ${S(t.floor)}</span></span>`:``}
      </div>
      ${a.map(e=>`
        <div class="hx-bar-row${e.id===s?` hx-bar-row--mine`:``}">
          <span class="hx-bar-name">${i(e.name)}</span>
          <span class="hx-bar-track"><span class="hx-bar hx-bar--${o(e)}" style="width:${r(e.payroll)}"></span></span>
          <span class="hx-bar-val">${S(e.payroll)} <span class="hx-dim">${e.w}–${e.l}</span></span>
        </div>`).join(``)}
    </div>
    <details class="hx-table"><summary>Show as a table</summary>
      <table><thead><tr><th>Team</th><th>2026 payroll (est.)</th><th>2026 record</th></tr></thead>
      <tbody>${a.map(e=>`<tr><td>${i(e.name)}</td><td>${S(e.payroll)}</td><td>${e.w}–${e.l}</td></tr>`).join(``)}</tbody></table>
    </details>`}function oe(e,t){let n=e.length,r=e.reduce((e,t)=>e+t)/n,i=t.reduce((e,t)=>e+t)/n,a=0,o=0,s=0;for(let c=0;c<n;c++)a+=(e[c]-r)*(t[c]-i),o+=(e[c]-r)**2,s+=(t[c]-i)**2;return a/Math.sqrt(o*s)}function j(){let e=y.payrolls.teams,t=oe(e.map(e=>e.payroll),e.map(e=>e.w)),n=(g(`hxScatter`).clientWidth||640)<520,r=n?400:640,a=n?340:360,o=e=>40+(e-50)/370*(r-40-12),c=e=>a-40-(e-55)/55*(a-14-40),l=new Set([119,121,139,158,115,s]),u=Math.abs(t)<.3?`weak`:Math.abs(t)<.6?`moderate`:`strong`;g(`hxScatterSub`).textContent=`Each dot is a team. In 2026 the link between payroll and wins was ${u} (correlation ${t.toFixed(2)}, where 1 would be a perfect match). One season is a small sample: see MLB's 1998–2025 figure above for the long run.`;let d=n?[100,250,400]:[100,200,300,400],f=[60,70,81,90,100,110];g(`hxScatter`).innerHTML=`
    <svg viewBox="0 0 ${r} ${a}" class="hx-svg" role="img" aria-label="${i(`Scatter of 2026 payroll against wins for 30 teams; correlation ${t.toFixed(2)}`)}">
      ${f.map(e=>`<line x1="40" x2="${r-12}" y1="${c(e)}" y2="${c(e)}" class="hx-grid${e===81?` hx-grid--mid`:``}"/><text x="34" y="${c(e)+4}" class="hx-tick" text-anchor="end">${e}</text>`).join(``)}
      ${d.map(e=>`<text x="${o(e)}" y="${a-40+16}" class="hx-tick" text-anchor="middle">$${e}M</text>`).join(``)}
      <text x="${(r+40)/2}" y="${a-6}" class="hx-axis" text-anchor="middle">2026 payroll (estimated)</text>
      <text x="12" y="${(a-40)/2}" class="hx-axis" text-anchor="middle" transform="rotate(-90 12 ${(a-40)/2})">Wins</text>
      <text x="${r-12}" y="${c(81)-5}" class="hx-tick" text-anchor="end">.500</text>
      ${e.map(e=>`<circle cx="${o(e.payroll)}" cy="${c(e.w)}" r="${e.id===s?7:5}" class="hx-dot${e.id===s?` hx-dot--mine`:``}"><title>${i(`${e.name}: ${S(e.payroll)}, ${e.w}–${e.l}`)}</title></circle>`).join(``)}
      ${e.filter(e=>l.has(e.id)).map(e=>`<text x="${o(e.payroll)+8}" y="${c(e.w)+4}" class="hx-dot-label${e.id===s?` hx-dot-label--mine`:``}">${i(e.name)}</text>`).join(``)}
    </svg>`}function se(){let e=y.payrolls;g(`hxPayFacts`).innerHTML=y.payrollFacts.map(e=>`
    <div class="hx-fact">
      <span class="hx-fact-val">${i(e.value)}</span>
      <span class="hx-fact-label">${i(e.label)} ${x(e.confidence)}</span>
      <span class="hx-fact-detail">${i(e.detail)}</span>
      <span class="hx-src">${b(e.sources)}</span>
    </div>`).join(``),g(`hxPayNote`).innerHTML=`${x(e.confidence)} <strong>About these payrolls:</strong> ${i(e.method)} ${i(e.note)} Records: ${i(e.winsSource)}. ${b(e.sources)}`}function ce(){A(),j(),se(),C(g(`hxLines`),`line`,e=>{O=e,A()});let e=g(`hxScatter`).clientWidth<520;addEventListener(`resize`,()=>{let t=g(`hxScatter`).clientWidth<520;t!==e&&(e=t,j())}),g(`hxSort`).addEventListener(`change`,e=>{k=e.target.value,A()})}function le(){let e=y.salaries,t=Math.log10(Math.max(...e.ladder.map(e=>e.value))*1.3),n=Math.log10(.5),r=e=>(Math.log10(e)-n)/(t-n)*100;g(`hxLadder`).innerHTML=`
    <ol class="hx-ladder">
      ${e.ladder.map(e=>`
        <li class="hx-rung">
          <span class="hx-rung-label">${i(e.label)} ${x(e.confidence,e.note??``)}</span>
          <span class="hx-rung-track"><span class="hx-rung-bar" style="width:${r(e.value)}%"></span><span class="hx-rung-val">${S(e.value)}</span></span>
          ${e.note?`<span class="hx-rung-note">${i(e.note)}</span>`:``}
          <span class="hx-src">${b(e.sources)}</span>
        </li>`).join(``)}
    </ol>
    <p class="hx-note">Bars use a log scale so the minimum and the top salary fit on one chart: equal steps right mean the pay multiplies, not adds.</p>`;let a=e.players;g(`hxConc`).innerHTML=`
    <div class="hx-stack" role="img" aria-label="${i(e.concentrationNote)}">
      ${e.concentration.map((e,t)=>`<span class="hx-stack-seg hx-stack-seg--${t}" style="width:${e.share}%"><b>${e.share}%</b></span>`).join(``)}
    </div>
    <div class="hx-stack hx-stack--people" aria-hidden="true">
      ${e.concentration.map((e,t)=>`<span class="hx-stack-seg hx-stack-seg--${t}" style="width:${e.players/a*100}%"></span>`).join(``)}
    </div>
    <ul class="hx-stack-key">
      ${e.concentration.map((e,t)=>`<li><span class="hx-sw hx-stack-seg--${t}"></span>${i(e.label)}: ${e.share}% of the money, ${e.players} of ${a} players</li>`).join(``)}
    </ul>
    <p class="hx-note">Top bar: share of all salaries. Bottom bar: share of players. ${x(`confirmed`)} ${b(e.concentrationSources)}</p>`,g(`hxSalNote`).innerHTML=`${i(e.method)} ${e.players} players, ${i(e.asOf)}.`}function ue(){let e=y.revenue,t=e=>(e-40)/20*100;g(`hxSplit`).innerHTML=`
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
    <ul class="hx-split-key">${e.markers.map(e=>`<li>${h(e.who)||`<span class="hx-sw hx-sw--${i(e.who)}"></span>`} <b>${e.share}%</b> ${i(e.label)}</li>`).join(``)}</ul>
    <p class="hx-note">${x(e.confidence)} Dollars use MLB's ${e.totalYear} revenue of $${e.total}B (${b(e.totalSources)}) for scale. The sides don't agree on that base either.</p>
    <h3 class="hx-subhead">Why the numbers don't match</h3>
    <ul class="hx-why">${e.why.map(e=>`<li>${i(e)}</li>`).join(``)}</ul>
    <p class="hx-src">${b([...new Set(e.markers.flatMap(e=>e.sources))])}</p>`;let n=g(`hxShareIn`),r=()=>{let t=Number(n.value);g(`hxShare`).textContent=`${t}%`;let r=e.total*t/100,i=e.total*(t-50)/100;g(`hxShareMoney`).textContent=`≈ $${r.toFixed(2)}B to players${t===50?``:`, ${i>0?`$`+i.toFixed(2)+`B more`:`$`+(-i).toFixed(2)+`B less`} than a 50-50 split`}`};n.addEventListener(`input`,r),g(`hxSplit`).addEventListener(`click`,e=>{let t=e.target.closest(`.hx-mark`);t&&(n.value=t.dataset.share,r())}),r()}function de(){let e=new Date,t=y.stoppages.map(t=>{let n=t.days;return n==null&&t.since&&(n=Math.max(0,Math.floor((e-new Date(t.since))/864e5)+ +(e>=new Date(t.since)))),{...t,days:n}}),n=Math.max(...t.map(e=>e.days??0));g(`hxHistory`).innerHTML=`
    <ol class="hx-hist">
      ${t.map(e=>`
        <li class="hx-hist-row${e.end?``:` hx-hist-row--now`}">
          <span class="hx-hist-year">${i(e.years)}</span>
          <span class="hx-hist-main">
            <span class="hx-hist-track"><span class="hx-hist-bar hx-hist-bar--${i(e.type)}" style="width:${Math.max(1.2,e.days/n*100)}%"></span></span>
            <span class="hx-hist-meta"><strong>${e.type===`strike`?`Strike`:`Lockout`}</strong>, ${e.end?`${e.days} day${e.days===1?``:`s`}`:e.days?`day ${e.days} so far`:`begins Dec. 2`} · ${e.games?`${e.games} games lost`:`no games lost`} · ${i(e.issue)} ${x(e.confidence,e.note??``)}</span>
            <span class="hx-hist-out">${i(e.outcome)}${e.note?` <em>${i(e.note)}</em>`:``} <span class="hx-src">${b(e.sources)}</span></span>
          </span>
        </li>`).join(``)}
    </ol>
    <p class="hx-note"><span class="hx-sw hx-hist-bar--strike"></span> Strike (players stop work) <span class="hx-sw hx-hist-bar--lockout"></span> Lockout (owners shut players out)</p>`}function fe(e){y=e;let t=[ee,w,re,ie,ae,ce,le,ue,de];for(let e of t)try{e()}catch(t){console.error(`Hardball:`,e.name,t)}}var M=`fb_hb_read`,N={sides:`issues`,voices:`issues`,costs:`stakes`,how:`basics`,view:`take`,"hx-view":`take`,"hx-career":`basics`};function pe(){try{return new Set(JSON.parse(localStorage.getItem(M)??`[]`))}catch{return new Set}}function P(e){try{localStorage.setItem(M,JSON.stringify([...e]))}catch{}}function F(){let e=[...document.querySelectorAll(`.hbs-ch`)],t=pe(),n=e=>[...new Set([...[...e.querySelectorAll(`[data-tick]`)].map(e=>e.dataset.tick),...[...e.querySelectorAll(`[data-unit][data-unit-auto]`)].map(e=>e.dataset.unit)])],r=()=>{document.querySelectorAll(`[data-tick]`).forEach(e=>e.classList.toggle(`on`,t.has(e.dataset.tick))),e.forEach(e=>{let r=n(e),i=r.filter(e=>t.has(e)).length,a=r.length>0&&i===r.length;document.querySelectorAll(`[data-prog="${e.id}"]`).forEach(e=>{e.textContent=a?`✓`:i&&r.length>1?`${i}/${r.length}`:``,e.classList.toggle(`done`,a),e.setAttribute(`aria-label`,a?`all read`:`${i} of ${r.length} read`)}),document.querySelectorAll(`[data-hp="${e.id}"]`).forEach(e=>{e.textContent=a?`✓`:``}),document.querySelectorAll(`[data-chk="${e.id}"]`).forEach(e=>e.classList.toggle(`on`,a))})},i=e=>{!e||t.has(e)||(t.add(e),P(t)),r()},a=(e,t)=>{e.querySelector(`.hbs-ch-btn`).setAttribute(`aria-expanded`,String(t)),e.querySelector(`.hbs-ch-body`).hidden=!t,t&&e.querySelectorAll(`[data-unit][data-unit-auto]`).forEach(e=>i(e.dataset.unit))};e.forEach(e=>{e.querySelector(`.hbs-ch-btn`).addEventListener(`click`,()=>a(e,e.querySelector(`.hbs-ch-btn`).getAttribute(`aria-expanded`)!==`true`))}),document.getElementById(`hbExpandAll`)?.addEventListener(`click`,()=>e.forEach(e=>a(e,!0))),document.getElementById(`hbCollapseAll`)?.addEventListener(`click`,()=>e.forEach(e=>a(e,!1))),document.getElementById(`hbClearRead`)?.addEventListener(`click`,()=>{t.clear(),P(t),r()}),document.addEventListener(`toggle`,e=>{let t=e.target;t.matches?.(`details[data-unit]`)&&t.open&&i(t.dataset.unit)},!0),document.addEventListener(`hb:read`,e=>i(e.detail));let o=e=>{if(!e||e.length<2)return;let t=decodeURIComponent(e.slice(1));t=N[t]??t;let n=document.getElementById(t),r=n?.closest(`.hbs-ch`);if(r){if(a(r,!0),n.classList.contains(`hbs-issue`)){n.hidden=!1,n.querySelector(`.hbs-issue-btn`)?.setAttribute(`aria-expanded`,`true`);let e=n.querySelector(`.hbs-issue-b`);e&&(e.hidden=!1),i(n.dataset.unit)}n.closest(`details`)?.setAttribute(`open`,``),requestAnimationFrame(()=>n.scrollIntoView({block:`start`}))}};if(document.addEventListener(`click`,e=>{let t=e.target.closest(`a[href^="#"]`);if(!t)return;let n=t.getAttribute(`href`),r=N[n.slice(1)]??n.slice(1);document.getElementById(r)?.closest(`.hbs-ch`)&&(e.preventDefault(),history.replaceState(null,``,`#${r}`),o(`#${r}`))}),addEventListener(`hashchange`,()=>o(location.hash)),`IntersectionObserver`in window){let t=new IntersectionObserver(e=>{e.filter(e=>e.isIntersecting).forEach(e=>{document.querySelectorAll(`[data-ch]`).forEach(t=>t.classList.toggle(`on`,t.dataset.ch===e.target.id))})},{rootMargin:`-30% 0px -60% 0px`});e.forEach(e=>t.observe(e))}return e.filter(e=>e.querySelector(`.hbs-ch-btn`).getAttribute(`aria-expanded`)===`true`).forEach(e=>a(e,!0)),r(),{reveal:o,mark:i}}var I=`fb_hb_take`,L=[[`agree`,`Agree`],[`unsure`,`Not sure`],[`disagree`,`Disagree`]],R=e=>document.getElementById(e);function z(){try{return JSON.parse(localStorage.getItem(I)??`{}`)??{}}catch{return{}}}function B(e){try{localStorage.setItem(I,JSON.stringify(e))}catch{}}function me(e){let n=R(`hbTake`),r=R(`hbTakeResult`),a=e.take??[];if(!n||!a.length)return;let o=t=>e.issues?.find(e=>e.id===t)?.short??`The lockout`,s=z();n.innerHTML=a.map((e,t)=>`
    <li>
      <p class="hbs-tq-q">${t+1}. ${i(e.q)}<span class="hbs-tq-tag">${i(o(e.issue))}</span></p>
      <div class="hbs-group" role="group" aria-label="Your answer to statement ${t+1}">
        ${L.map(([e,n])=>`<button type="button" class="hbs-chip" data-q="${t}" data-a="${e}" aria-pressed="false">${n}</button>`).join(``)}
      </div>
    </li>`).join(``);let c=e=>s[e]===`agree`?a[e].lean:a[e].lean===`mlb`?`mlbpa`:`mlb`,l=e=>(e??[]).filter(e=>t(e.url)).map(e=>`<a href="${i(t(e.url))}" target="_blank" rel="noopener">${i(e.label)}</a>`).join(` · `),u=()=>{n.querySelectorAll(`[data-q]`).forEach(e=>e.setAttribute(`aria-pressed`,String(s[e.dataset.q]===e.dataset.a)));let t=Object.keys(s).filter(e=>a[e]);if(t.length<4){r.innerHTML=`<p class="hb-section-sub">Answer at least four to see where you lean. ${t.length} of ${a.length} so far.</p>`;return}let d=t.filter(e=>s[e]!==`unsure`),f=d.filter(e=>c(e)===`mlb`).length,p=d.length-f,m=Math.abs(p-f)<=1?`In between`:p>f?p-f>=5?`Mostly with the players`:`Leaning toward the players`:f-p>=5?`Mostly with MLB`:`Leaning toward MLB`,h=p>f?`mlbpa`:f>p?`mlb`:null,g=50+(p-f)/a.length*50,_=[...d].sort((e,t)=>(c(t)===h)-(c(e)===h)),v=_.map(e=>{let t=a[e],n=s[e]===`agree`?t.ifAgree:t.ifDisagree;return`<div class="hbs-con hbs-con--${c(e)===`mlb`?`mlbpa`:`mlb`}">
        <p class="hbs-con-w">On "${i(t.q.replace(/\.$/,``))}": ${i(n.who)}</p>
        <p>${i(n.text)}</p>
        <p class="hbs-con-q">${i(t.ask)}</p>
        <p class="hx-src">${l(n.sources)}</p>
      </div>`}),y=t.filter(e=>s[e]===`unsure`).map(e=>a[e]);r.innerHTML=`
      <h3 class="hbs-tres-h">${i(m)}<span class="hbs-tick" data-tick="take:done">✓</span></h3>
      <p class="hb-section-sub">On these ${t.length} statements, ${d.length?`${f} of your firm answers line up with MLB's positions and ${p} with the players'.`:`you were unsure on all of them.`} That's a starting point, not a verdict.</p>
      <div class="hbs-meter" role="img" aria-label="${i(m)}"><i style="left:${g}%"></i></div>
      <div class="hbs-meter-l"><span class="hbs-mlb">MLB</span><span>In between</span><span class="hbs-pa">Players</span></div>
      ${v.length?`<h3 class="hx-subhead">Before you settle: the case you may not have heard</h3>
        <p class="hb-section-sub">For each firm answer, the strongest point from the side you didn't pick, starting with the ones behind your lean.</p>
        <div class="hbs-cons" id="hbCons">${v.slice(0,3).join(``)}</div>
        ${v.length>3?`<button type="button" class="hbs-chip" id="hbConsMore">Show ${v.length-3} more</button>`:``}`:``}
      ${y.length?`<h3 class="hx-subhead">Still deciding?</h3>
        <p class="hb-section-sub">You marked these "Not sure." A question to start with on each:</p>
        ${y.map(e=>`<p class="hbs-think"><b>Ask</b><span>${i(e.ask)}</span></p>`).join(``)}`:``}
      <h3 class="hx-subhead">Before you decide: check it yourself</h3>
      <ul class="hbs-check">${(e.checkIt??[]).map(e=>`<li>${i(e)}</li>`).join(``)}</ul>
      <div class="hbs-tools">
        <button type="button" class="hbs-chip hbs-chip--go" id="hbTakeCopy">Copy my take to share</button>
        <button type="button" class="hbs-chip" id="hbTakeReset">Start over</button>
      </div>
      <div id="hbTakeOut"></div>`,R(`hbConsMore`)?.addEventListener(`click`,e=>{R(`hbCons`).innerHTML=v.join(``),e.target.remove()}),R(`hbTakeReset`).addEventListener(`click`,()=>{s={},B(s),u()}),R(`hbTakeCopy`).addEventListener(`click`,e=>{let t=d.filter(e=>c(e)===`mlb`).map(e=>o(a[e].issue)),n=d.filter(e=>c(e)===`mlbpa`).map(e=>o(a[e].issue)),r=a[_[0]??0].ask,i=`My take on the MLB lockout: ${m.toLowerCase()}.\n`+(t.length?`Where I side with MLB: ${[...new Set(t)].join(`, `)}.\n`:``)+(n.length?`Where I side with the players: ${[...new Set(n)].join(`, `)}.\n`:``)+`A question I'm still thinking about: ${r}\nWhat's yours? ${location.origin}${location.pathname}#take`,s=()=>{R(`hbTakeOut`).innerHTML=`<label class="hb-section-sub" for="hbTakeText">Copy this text:</label><textarea id="hbTakeText" class="hbs-takeText" readonly></textarea>`,R(`hbTakeText`).value=i,R(`hbTakeText`).select()};try{navigator.clipboard.writeText(i).then(()=>{e.target.textContent=`Copied`},s)}catch{s()}}),r.dispatchEvent(new CustomEvent(`hb:read`,{bubbles:!0,detail:`take:done`})),r.dispatchEvent(new CustomEvent(`hb:read`,{bubbles:!0,detail:null}))};n.addEventListener(`click`,e=>{let t=e.target.closest(`[data-q]`);t&&(s[t.dataset.q]=t.dataset.a,B(s),u())}),u()}var he={talks:{label:`Negotiating`,tone:`talks`},expired:{label:`CBA expired`,tone:`warn`},lockout:{label:`Lockout`,tone:`stop`},tentative:{label:`Tentative deal`,tone:`deal`},ratified:{label:`Deal ratified`,tone:`deal`}},ge=/\b(CBA|collective[- ]bargaining|labor (talks|deal|negotiations?|dispute|war|fight|battle)|lockout|work stoppage|MLBPA|players'? (union|association)|salary cap|salary floor|competitive integrity tax|revenue sharing|Bruce Meyer|bargaining)\b/i,_e=12,ve=21,V=e=>document.getElementById(e);function H(e,{year:t=!0}={}){let[n,r,i]=e.split(`-`).map(Number);return new Date(n,r-1,i).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,...t?{year:`numeric`}:{}})}function U(e=[]){return e.filter(e=>t(e.url)).map(e=>`<a href="${i(t(e.url))}" target="_blank" rel="noopener">${i(e.label)}</a>`).join(` · `)}var W=e=>String(e).padStart(2,`0`),ye={"salary-cap":`<path d="M4 4h16M12 20V9M8 13l4-4 4 4"/>`,"revenue-sharing":`<path d="M4 8h14l-3-3M20 16H6l3 3"/>`,"free-agency":`<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>`,"early-career-pay":`<path d="M12 3v18M16.5 7H10a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6H7"/>`,draft:`<path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>`,"luxury-tax":`<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>`,schedule:`<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>`,rosters:`<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>`},G={apart:`Apart`,partial:`Partial`,overlap:`Overlap`,agreed:`Agreed`},K=e=>`<svg class="hbs-iic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ye[e]??`<circle cx="12" cy="12" r="4"/>`}</svg>`,q=e=>e.short??e.title,J=e=>`<span class="hbs-tick" data-tick="${i(e)}">✓</span>`;function be(e){let t=e.status??{},n=he[t.code]??{label:`Status`,tone:`talks`},r=d(e)?null:l(e);V(`hbStatus`).innerHTML=`
    <div class="hb-status-top">
      <span class="hb-badge hb-badge--${n.tone}">${i(n.label)}</span>
      ${r?`<span class="hb-countdown">${i(p(r))}</span>`:``}
    </div>
    <h2 class="hb-status-headline">${i(t.headline??``)}${J(`now:status`)}</h2>
    <p class="hb-status-summary">${i(t.short??t.summary??``)}</p>
    ${t.short?`<details class="hbs-more" data-unit="now:summary"><summary>Read the full summary${J(`now:summary`)}</summary>
      <p class="hb-status-summary">${i(t.summary??``)}</p></details>`:``}
    <p class="hb-status-meta">As of ${i(H(t.asOf??e.lastUpdated))}${t.sources?.length?` · ${U(t.sources)}`:``}</p>`,V(`hbStatus`).dataset.unit=`now:status`,V(`hbStatus`).toggleAttribute(`data-unit-auto`,!0);let a=[`lockout`,`expired`].includes(t.code);V(`hbFrozen`).innerHTML=a?[[`Frozen`,`Signings and trades of major-league players`],[`Still on`,`Minor leagues (their own agreement)`],[`Next session`,t.nextSession??`Not announced`],[`Updated`,H(e.lastUpdated)]].map(([e,t])=>`<div><b>${i(e)}</b>${i(t)}</div>`).join(``):``}function Y(e,t,n){return`<div class="hb-side hb-side--${e}">
    <div class="hb-side-name hb-side-name--mark" title="${i(n?.full??``)}">${h(e,{size:`md`})||i(n?.name??e.toUpperCase())}</div>
    <p class="hbs-side-short">${i(t?.short??t?.position??`No position reported yet.`)}</p>
    ${t?.short?`<details class="hbs-more hbs-more--sm"><summary>Full position</summary>
      <p class="hb-side-position">${i(t.position)}</p>
      ${t?.date?`<p class="hb-side-source">Reported ${i(H(t.date))}${t.sources?.length?` · ${U(t.sources)}`:``}</p>`:``}
    </details>`:``}
  </div>`}function xe(e){let t=e.issues??[];V(`hbIssues`).innerHTML=t.map(t=>`
    <article class="hbs-issue" id="issue-${i(t.id)}" data-gap="${i(t.gap??``)}" data-unit="issues:${i(t.id)}">
      <button type="button" class="hbs-issue-btn" aria-expanded="false" aria-controls="issue-${i(t.id)}-b">
        <span class="hbs-issue-t">${K(t.id)}${i(t.title)}${J(`issues:${t.id}`)}</span>
        ${t.tiedToCap?`<span class="hbs-capflag">MLB: tied to a cap</span>`:`<span></span>`}
        ${t.gap?`<span class="hbs-pill hbs-g-${i(t.gap)}">${i(G[t.gap]??t.gap)}</span>`:`<span></span>`}
        <span class="hbs-issue-s">${i(t.summary??``)}</span>
      </button>
      <div class="hbs-issue-b" id="issue-${i(t.id)}-b" hidden>
        <div class="hb-sides">
          ${Y(`mlb`,t.mlb,e.parties?.mlb)}
          ${Y(`mlbpa`,t.mlbpa,e.parties?.mlbpa)}
        </div>
        <div class="hb-issue-args" data-issue="${i(t.id)}"></div>
      </div>
    </article>`).join(``);let n=[...new Set(t.map(e=>e.gap).filter(Boolean))],r=[`apart`,`partial`,`overlap`,`agreed`];V(`hbIssueFilter`).innerHTML=[[`all`,`All`],...r.filter(e=>n.includes(e)).map(e=>[e,G[e]])].map(([e,t])=>`<button type="button" class="hbs-chip" data-filter="${e}" aria-pressed="${e===`all`}">${i(t)}</button>`).join(``),V(`hbIssueFilter`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-filter]`);t&&(V(`hbIssueFilter`).querySelectorAll(`[data-filter]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===t))),document.querySelectorAll(`.hbs-issue`).forEach(e=>{e.hidden=t.dataset.filter!==`all`&&e.dataset.gap!==t.dataset.filter}))}),document.querySelectorAll(`[data-sort]`).forEach(e=>e.addEventListener(`click`,()=>{document.querySelectorAll(`[data-sort]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e)));let n=t.map(e=>e.id);(e.dataset.sort===`gap`?[...t].sort((e,t)=>r.indexOf(e.gap)-r.indexOf(t.gap)||n.indexOf(e.id)-n.indexOf(t.id)):t).forEach(e=>V(`hbIssues`).appendChild(V(`issue-${e.id}`)))})),V(`hbIssues`).addEventListener(`click`,e=>{let t=e.target.closest(`.hbs-issue-btn`);t&&Se(t.closest(`.hbs-issue`),t.getAttribute(`aria-expanded`)!==`true`)}),V(`hbRailIssues`).innerHTML=t.map(e=>`<li><a href="#issue-${i(e.id)}">${K(e.id)}<span>${i(q(e))}</span></a></li>`).join(``)}function Se(e,t=!0){e&&(e.querySelector(`.hbs-issue-btn`).setAttribute(`aria-expanded`,String(t)),e.querySelector(`.hbs-issue-b`).hidden=!t,t&&e.dispatchEvent(new CustomEvent(`hb:read`,{bubbles:!0,detail:e.dataset.unit})))}function Ce(e){let t=d(e),n=new Date,r=(e.ripple?.stages??[]).filter(e=>new Date(`${e.date}T00:00:00-05:00`)>n),a=(e.timeline??[]).filter(e=>e.key&&!e.off&&new Date(`${e.date}T12:00:00`)>n),o=r.length?r.map(e=>[e.title,e.label]):a.slice(0,3).map(e=>[e.title,H(e.date,{year:!1})]),s=`
    ${t?`<div class="hbs-card hbs-clockcard"><div class="hb-clock" data-clock role="timer"></div></div>`:``}
    ${o.length?`<div class="hbs-card"><h3 class="hbs-card-h">Next pressure points</h3>${o.map(([e,t])=>`<div class="hbs-row"><span>${i(e)}</span><span>${i(t)}</span></div>`).join(``)}</div>`:``}
    <div class="hbs-card"><h3 class="hbs-card-h">Where the issues stand</h3><div class="hbs-ls">${(e.issues??[]).map(e=>`
      <a href="#issue-${i(e.id)}">${K(e.id)}<span>${i(q(e))}</span><em class="hbs-g-${i(e.gap??``)}">${i(G[e.gap]??``)}</em></a>`).join(``)}</div></div>`;V(`hbGlance`).innerHTML=s,V(`hbGlanceTop`).innerHTML=s}var X=null;function we(e){let t=document.querySelectorAll(`[data-clock]`);if(!t.length)return;let n=new Date(e.status.since),r=`${e.status.code===`lockout`?`Lockout`:`CBA expired`} since ${n.toLocaleString(`en-US`,{dateStyle:`medium`,timeStyle:`short`,timeZone:`America/New_York`})} ET`,a=()=>{let n=d(e);if(!n)return;let a=`${n.days}<small>d</small> ${W(n.h)}<small>h</small> ${W(n.m)}<small>m</small> ${W(n.s)}<small>s</small>`,o=n.started?`<span class="hb-clock-label">${i(n.label)}</span><span class="hbs-day">Day ${n.days+1}</span><span class="hb-clock-time">${a}</span>`:`<span class="hb-clock-label">${i(n.label)} begins in</span><span class="hb-clock-time">${a}</span>`;t.forEach(e=>{e.innerHTML=o,e.setAttribute(`aria-label`,r)})};a(),clearInterval(X),X=setInterval(a,1e3)}var Te=[`Jan.`,`Feb.`,`March`,`April`,`May`,`June`,`July`,`Aug.`,`Sept.`,`Oct.`,`Nov.`,`Dec.`],Ee=e=>`${Te[Number(e.slice(5,7))-1]} ${Number(e.slice(8,10))}`,De=e=>{if(e.short??e.banner)return e.short??e.banner;let t=e.title.split(/[;:]/)[0].trim();if(t.length<=26)return t;let n=``;for(let e of t.split(` `)){if(`${n} ${e}`.trim().length>24)break;n=`${n} ${e}`.trim()}return`${n}…`};function Oe(e){let t=V(`hbTimeline`),n=f(),r=[...e.timeline??[]].sort((e,t)=>e.date.localeCompare(t.date)),a=()=>{let e=t.clientWidth;if(!e)return;let a=Math.max(3,Math.floor((e-40)/96)),o=Math.ceil(r.length/a),s=Math.ceil(r.length/o),c=Math.min(130,e/s-10),l=c/2+2,u=s>1?(e-2*l)/(s-1):0,d=``,f=0,p=[];for(let e=0;e<r.length;e+=s)p.push(`<div class="hbs-ht-row">${r.slice(e,e+s).map((e,t)=>{let r=l+t*u,a=e.date.slice(0,4),o=a===d?``:`, ${a}`;return d=a,`<button type="button" class="hbs-dot ${[e.date>n?`up`:``,/lockout/i.test(e.title)?`key`:``,e.off?`off`:``].filter(Boolean).join(` `)}" style="left:${r}px" data-k="${f++}" aria-expanded="false" aria-label="${i(`${H(e.date)}: ${e.title}`)}"><i></i></button>
          <span class="hbs-dl" style="left:${r}px;width:${c}px"><b>${i(Ee(e.date))}${i(o)}</b>${i(De(e))}${e.note?` (${i(e.note.toLowerCase())})`:``}</span>`}).join(``)}</div>`);t.innerHTML=`${p.join(``)}<div class="hbs-pop" hidden role="dialog"></div>`,ke(t,r,e,n)};a(),new ResizeObserver(()=>a()).observe(t)}function ke(e,n,r,a){let o=e.querySelector(`.hbs-pop`),s=[...e.querySelectorAll(`.hbs-dot`)],c=[...e.querySelectorAll(`.hbs-ht-row`)],l=null,u=(e,u)=>{let d=n[Number(e.dataset.k)];s.forEach(t=>t.setAttribute(`aria-expanded`,String(t===e)));let f=d.note?` <span class="hb-event-tag hb-event-tag--note">${i(d.note)}</span>`:d.date>a?` <span class="hb-event-tag">Upcoming</span>`:``;o.innerHTML=`<time>${i(H(d.date))}</time><b>${i(d.title)}${f}</b>${d.detail?`<p>${i(d.detail)}</p>`:``}${d.source&&t(d.source.url)?`<a href="${i(t(d.source.url))}" target="_blank" rel="noopener">${i(d.source.label)}</a>`:``}`,o.hidden=!1;let p=e.parentElement,m=p===c[c.length-1]&&c.length>1;o.style.left=`${Math.min(Math.max(e.offsetLeft-o.offsetWidth/2,0),r-o.offsetWidth)}px`,o.style.top=`${m?p.offsetTop-o.offsetHeight+2:p.offsetTop+92}px`,u&&(l=e)},d=()=>{l||(o.hidden=!0,s.forEach(e=>e.setAttribute(`aria-expanded`,`false`)))};s.forEach((e,t)=>{e.addEventListener(`mouseenter`,()=>{l||u(e)}),e.addEventListener(`mouseleave`,()=>setTimeout(()=>{o.matches(`:hover`)||d()},120)),e.addEventListener(`focus`,()=>u(e)),e.addEventListener(`click`,()=>{l===e?(l=null,d()):(l=null,u(e,!0))}),e.addEventListener(`keydown`,n=>{let r={ArrowRight:1,ArrowLeft:-1}[n.key];r&&(n.preventDefault(),s[(t+r+s.length)%s.length].focus()),n.key===`Escape`&&(l=null,d(),e.blur())})}),o.addEventListener(`mouseleave`,d),e.unpin=()=>{l=null,d()}}document.addEventListener(`click`,e=>{let t=V(`hbTimeline`);t?.unpin&&!t.contains(e.target)&&t.unpin()});function Z(e){let t=e.refs??{};V(`hbExplainer`).innerHTML=(e.explainer??[]).map((e,n)=>{let r=U((e.sources??[]).map(e=>t[e]).filter(Boolean));return`
    <details class="hb-faq" data-unit="basics:faq${n}">
      <summary>${i(e.q)}${J(`basics:faq${n}`)}</summary>
      <p>${i(e.a)}</p>
      ${r?`<p class="hb-faq-src">Source: ${r}</p>`:``}
    </details>`}).join(``),V(`hbFaqFilter`)?.addEventListener(`input`,e=>{let t=e.target.value.trim().toLowerCase();V(`hbExplainer`).querySelectorAll(`.hb-faq`).forEach(e=>{e.hidden=!(!t||e.textContent.toLowerCase().includes(t))})})}function Ae(e){document.querySelectorAll(`[data-think]`).forEach(t=>{let n=e.think?.[t.dataset.think];n&&(t.innerHTML=`<b>Think</b><span>${i(n)}</span>`,t.hidden=!1)});let t=e.issues??[],n=t.filter(e=>e.gap===`apart`).length,r=d(e),a={now:r?.started?`Day ${r.days+1} of the ${r.label===`Lockout`?`lockout`:`stoppage`}. ${e.status?.nextSession?`Next session: ${e.status.nextSession.charAt(0).toLowerCase()+e.status.nextSession.slice(1)}.`:``}`:e.status?.headline??``,issues:`${t.length} issues: ${n} apart, ${t.length-n} with some movement. Plus who's saying what.`,numbers:`Payrolls against the proposed cap and floor, what players make, and the 50-50 question.`,stakes:`When pressure builds, and every work stoppage since 1972.`,basics:`How a player's pay works, and ${e.explainer?.length??0} plain-English answers.`,take:`${e.take?.length??0} statements, where your answers lean, and the case you may not have heard.`,timeline:`${e.timeline?.length??0} moments from the 2021 lockout to what's next.`};document.querySelectorAll(`[data-sub]`).forEach(e=>{e.textContent=a[e.dataset.sub]??``})}var Q=`https://platform.twitter.com/widgets.js`;function $(){if(document.querySelector(`script[src="${Q}"]`))return;let e=document.createElement(`script`);e.src=Q,e.async=!0,e.charset=`utf-8`,document.head.append(e)}function je(e,n){let r=t(e.url);return`
    <h3 class="hx-subhead">Watch: ${i(e.title)}</h3>
    ${e.blurb?`<p class="hb-section-sub">${i(e.blurb)}</p>`:``}
    <div class="hb-video-embed">
      <blockquote class="twitter-tweet" data-dnt="true" data-theme="${n}" data-align="center">
        <p>${i(e.title)}</p>
        &mdash; ${i(e.author)} (@${i(e.handle)})
        <a href="${i(r)}">${i(H(e.date))}</a>
      </blockquote>
    </div>
    <p class="hb-video-credit">Video posted by <a href="${i(r)}" target="_blank" rel="noopener">${i(e.author)} on X</a>${e.length?` (${i(e.length)})`:``}.${e.note?` ${i(e.note)}`:``}</p>`}function Me(e){let n=[`light`,`city-connect`].includes(document.documentElement.dataset.theme)?`light`:`dark`,r=[];if(document.querySelectorAll(`[data-video-section]`).forEach(i=>{let a=(e.videos??[]).filter(e=>e.section===i.dataset.videoSection&&/^\d+$/.test(e.tweetId??``)&&t(e.url));a.length&&(i.innerHTML=a.map(e=>je(e,n)).join(``),i.hidden=!1,r.push(i))}),!r.length)return;if(!(`IntersectionObserver`in window)){$();return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(i.disconnect(),$())},{rootMargin:`600px 0px`});r.forEach(e=>i.observe(e))}function Ne(e){let t=(Date.now()-new Date(`${e.lastUpdated}T12:00:00`))/864e5,n=[`talks`,`expired`,`lockout`,`tentative`].includes(e.status?.code);V(`hbFootnote`).innerHTML=`Positions are summarized as each side stated or proposed them, with sources; Fanbase doesn't take a side. Last updated ${i(H(e.lastUpdated))}.`+(n&&t>ve?` <strong>This summary may be out of date: check the news for the latest.</strong>`:``)}async function Pe(i){let s=V(`hbNews`);try{let l=[...(await fetch(`/fanbase/feeds.json`).then(e=>e.json())).filter(e=>e.teamId===0&&!e.teamFeed),...i.newsSources??[]],u=await Promise.allSettled(l.map(async e=>({source:e,data:await c(e)}))),d=new Set,f=[];for(let i of u)if(i.status===`fulfilled`)for(let a of i.value.data.items??[]){let{title:o,sourceName:s}=e(i.value.source,a.title),c=t(a.link);c&&!d.has(c)&&ge.test(`${o} ${r(a.description??``)}`)&&(d.add(c),f.push({title:o,link:c,pubDate:a.pubDate,sourceName:s,thumbnail:n(a)}))}s.innerHTML=f.length?o(f,_e).map(a).join(``):`<span class="sidebar-msg">No labor stories in the feeds right now.</span>`}catch{s.innerHTML=`<span class="sidebar-msg">News is unavailable right now.</span>`}}async function Fe(){let e;try{e=await u()}catch{V(`hbStatus`).innerHTML=`<span class="sidebar-msg">Hardball is unavailable right now.</span>`,F();return}let t=[be,xe,Ce,Z,Ae,Me,Ne,fe,me];for(let n of t)try{n(e)}catch(e){console.error(`Hardball:`,n.name,e)}d(e)&&we(e);let n=F();try{Oe(e)}catch(e){console.error(`Hardball: timeline`,e)}n.reveal(location.hash),Pe(e)}Fe();