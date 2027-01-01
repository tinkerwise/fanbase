import{A as e,B as t,E as n,c as r,i,s as a,w as o,y as s}from"./utils.Bji6K3Hc.js";import"./theme.CvWjAJmp.js";import{t as c}from"./feedSources.BJJ4vT7j.js";import{a as l,i as u,r as d,s as f,t as p}from"./season.BFVhyAE4.js";var m={light:`https://www.mlbstatic.com/team-logos/league-on-light/1.svg`,dark:`https://www.mlbstatic.com/team-logos/league-on-dark/1.svg`};function h(e,{size:t=`sm`}={}){return e===`mlb`?`<span class="org-mark org-mark--mlb org-mark--${t}" role="img" aria-label="MLB" title="Major League Baseball"><img class="org-logo org-logo--light" src="${m.light}" alt="" loading="lazy" onerror="this.closest('.org-mark').classList.add('org-mark--fallback')"><img class="org-logo org-logo--dark" src="${m.dark}" alt="" loading="lazy" onerror="this.closest('.org-mark').classList.add('org-mark--fallback')"><span class="org-mark-text">MLB</span></span>`:e===`mlbpa`?`<span class="org-mark org-mark--mlbpa org-mark--${t}" title="MLB Players Association">MLBPA</span>`:``}var g=e=>document.getElementById(e),_={mlb:`MLB`,mlbpa:`MLBPA`,neutral:`Independent`,both:`Both`,agent:`Player agent`},v={confirmed:`Confirmed`,method:`Method varies`,party:`Party source`,disputed:`Disputed`,single:`One source`},y=null;function b(e=[]){return e.map(e=>y.refs[e]).filter(e=>e&&n(e.url)).map(e=>`<a href="${a(n(e.url))}" target="_blank" rel="noopener">${a(e.label)}</a>`).join(` · `)}function x(e,t=``){if(!e)return``;let n=[y.confidence[e]??``,t].filter(Boolean).join(` `);return`<span class="hx-conf hx-conf--${a(e)}" title="${a(n)}" tabindex="0">${a(v[e]??e)}</span>`}var S=e=>e>=1e3?`$${(e/1e3).toFixed(1)}B`:e>=10?`$${e.toFixed(1)}M`:e>=1?`$${e.toFixed(2)}M`:`$${Math.round(e*1e3)}K`;function ee(e,t,n){e.addEventListener(`click`,r=>{let i=r.target.closest(`button`);i&&(e.querySelectorAll(`button`).forEach(e=>e.setAttribute(`aria-selected`,String(e===i))),n(i.dataset[t]))})}function te(){g(`hxLegend`).innerHTML=`<span class="hx-legend-title">How solid is it?</span> `+[`confirmed`,`method`,`party`,`disputed`].map(e=>`<span class="hx-legend-item">${x(e)} <span>${a(y.confidence[e])}</span></span>`).join(``)}var ne=e=>y.issues.find(t=>t.id===e)?.title??e,re=e=>`<a class="hx-issue-link" href="#issue-${a(e)}">${a(ne(e))}</a>`;function ie(){g(`hxCareer`).innerHTML=y.career.map((e,t)=>`
    <li class="hx-stage">
      <button type="button" class="hx-stage-btn" aria-expanded="${t===1}" aria-controls="hxStage${t}">
        <span class="hx-stage-when">${a(e.when)}</span>
        <span class="hx-stage-name">${a(e.stage)}</span>
      </button>
      <div class="hx-stage-body" id="hxStage${t}"${t===1?``:` hidden`}>
        <p>${a(e.now)}</p>
        ${e.issues?.length?`<p class="hx-stage-links">What each side proposes: ${e.issues.map(re).join(` · `)}</p>`:``}
      </div>
    </li>`).join(``),g(`hxCareer`).addEventListener(`click`,e=>{let t=e.target.closest(`.hx-stage-btn`);if(!t)return;let n=t.getAttribute(`aria-expanded`)!==`true`;t.setAttribute(`aria-expanded`,String(n)),t.nextElementSibling.hidden=!n})}function C(e){return`<article class="hx-arg hx-arg--${a(e.side)}">
      <span class="hx-arg-side">${!e.speaker&&h(e.side)?h(e.side):a(e.speaker??_[e.side]??e.side)}${e.side===`neutral`?``:` says`}</span>
      <h4 class="hx-arg-claim">${a(e.claim)}</h4>
      <div class="hx-arg-cols">
        <div><h5>Backs it up</h5><ul>${e.support.map(e=>`<li>${a(e)}</li>`).join(``)}</ul></div>
        <div><h5>Complicates it</h5><ul>${e.complicate.map(e=>`<li>${a(e)}</li>`).join(``)}</ul></div>
      </div>
      <p class="hx-arg-reply"><strong>${e.side===`neutral`?`Takeaway`:`The other side`}:</strong> ${a(e.reply)}</p>
      <p class="hx-src">${b(e.sources)}</p>
    </article>`}function ae(){document.querySelectorAll(`.hb-issue-args`).forEach(e=>{let t=y.arguments.filter(t=>t.issue===e.dataset.issue);e.innerHTML=t.length?`<details class="hx-args-drawer">
      <summary>The arguments (${t.length}): each side's case and the evidence</summary>
      <div class="hx-args">${t.map(C).join(``)}</div>
    </details>`:``});let e=y.arguments.filter(e=>!e.issue);g(`hxLockoutArg`).innerHTML=e.length?`<details class="hx-args-drawer">
      <summary>Why a lockout now? The argument and the evidence</summary>
      <div class="hx-args">${e.map(C).join(``)}</div>
    </details>`:``}function w(e=`all`){let t=y.voiceTypes,n=[...new Set(y.voices.map(e=>e.type))];g(`hxVoiceFilter`).innerHTML=[[`all`,`Everyone`],...n.map(e=>[e,t[e]?.label??e])].map(([t,n])=>`<button type="button" class="hx-pri" data-type="${a(t)}" aria-pressed="${t===e}">${a(n)}</button>`).join(``);let r=y.voices.filter(t=>e===`all`||t.type===e);g(`hxVoices`).innerHTML=r.map(e=>`
    <article class="hx-voice hx-voice--${a(e.type)}">
      <span class="hx-voice-type" title="${a(t[e.type]?.desc??``)}">${a(t[e.type]?.label??e.type)}${e.org?` ${h(e.org)}`:``}</span>
      <h3 class="hx-voice-who">${a(e.who)} <span>${a(e.role)}</span></h3>
      <p class="hx-voice-stake"><strong>At stake:</strong> ${a(e.stake)}</p>
      <p class="hx-voice-view">${a(e.view)}</p>
      ${e.quote?`<blockquote class="hx-voice-quote">“${a(e.quote)}”</blockquote>`:``}
      <p class="hx-voice-think"><strong>Consider this:</strong> ${a(e.think)}</p>
      <p class="hx-src">${b(e.sources)}</p>
    </article>`).join(``)}function oe(){w(),g(`hxVoiceFilter`).addEventListener(`click`,e=>{let t=e.target.closest(`.hx-pri`);t&&w(t.dataset.type)})}var se={change:`<path d="M4 20l4-1L19 8l-3-3L5 16zM13 20h7"/>`,ask:`<path d="M4 5h16v11H10l-5 4v-4H4z"/>`,limit:`<path d="M8 12l3 3 5-6"/><circle cx="12" cy="12" r="9"/>`},ce={players:`<path d="M16 56 46 20a5 5 0 0 1 8 7L22 60zM12 60l6 6"/><circle cx="62" cy="58" r="9"/>`,cap:`<path d="M14 50a26 26 0 0 1 52 0zM66 50h12c0 7-12 8-20 6M40 24v-4"/>`,antitrust:`<path d="M40 14v50M24 66h32M16 24h48M16 24 6 46h20zM64 24 54 46h20z"/>`,answers:`<path d="M10 16h60v38H38L22 68V54H10zM24 30h32M24 41h20"/>`,stayout:`<circle cx="40" cy="40" r="27"/><path d="M21 21l38 38"/>`,local:`<path d="M8 66V38l16-12 16 12v28M40 66V30l16-14 16 14v36M4 66h72M20 66V52h8v14M52 66V46h8v20"/>`},le=`fb_hb_cards`;function ue(){try{return new Set(JSON.parse(localStorage.getItem(le)??`[]`))}catch{return new Set}}var de=e=>`<blockquote class="hx-voice-quote">“${a(e.quote)}”${e.quoteBy?` <cite>${a(e.quoteBy)}</cite>`:``}</blockquote>`;function fe(e,t,n){let r=y.lawmakers.tags;return`<article class="hx-tc hx-tc--${a(e.tags[0])}" data-card="${a(e.id)}">
    <div class="hx-tc-in">
      <div class="hx-tc-face hx-tc-front">
        <div class="hx-tc-art" aria-hidden="true">
          <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${ce[e.tags[0]]??``}</svg>
          <span class="hx-tc-no">${t} of ${n}</span>
          <span class="hx-tc-marks">${e.marks.map(e=>`<i>${a(e)}</i>`).join(``)}</span>
        </div>
        <p class="hx-tc-tags">${e.tags.map(e=>`<span>${a(r[e]??e)}</span>`).join(``)}</p>
        <h3 class="hx-voice-who">${a(e.who)} <span>${a(e.role)}</span></h3>
        ${e.short?`<p class="hx-law-line">${a(e.short)}</p>`:de(e)}
        <button type="button" class="hx-tc-flip" aria-label="${a(`Flip the card for ${e.who}`)}">Flip ↻</button>
      </div>
      <div class="hx-tc-face hx-tc-back" inert>
        <h3 class="hx-voice-who">${a(e.who)}</h3>
        <dl><dt>Wants</dt><dd>${a(e.wants)}</dd><dt>Can use</dt><dd>${a(e.power)}</dd></dl>
        <p class="hx-voice-think"><strong>Consider this:</strong> ${a(e.think)}</p>
        <details class="hbs-more hbs-more--sm">
          <summary>Full story and sources</summary>
          <p class="hx-voice-view">${a(e.view)}</p>
          ${e.short&&e.quote?de(e):``}
          <p class="hx-voice-stake"><strong>Their part in it:</strong> ${a(e.stake)}</p>
          <p class="hx-src">${b(e.sources)}</p>
        </details>
        <button type="button" class="hx-tc-flip" aria-label="${a(`Flip back the card for ${e.who}`)}">Flip back ↻</button>
      </div>
    </div>
  </article>`}function pe(e=`all`){let t=y.lawmakers,n=Object.keys(t.tags).filter(e=>t.items.some(t=>t.tags.includes(e)));g(`hxLawFilter`).innerHTML=[[`all`,`Everyone`],...n.map(e=>[e,t.tags[e]])].map(([t,n])=>`<button type="button" class="hx-pri" data-tag="${a(t)}" aria-pressed="${t===e}">${a(n)}</button>`).join(``),g(`hxLawmakers`).innerHTML=t.items.map((n,r)=>e===`all`||n.tags.includes(e)?fe(n,r+1,t.items.length):``).join(``)}function T(){let e=y.lawmakers.items,t=e.filter(e=>ue().has(e.id)).length;g(`hxLawCount`).textContent=t===e.length?`Full set: all ${t} cards flipped ✓`:`${t} of ${e.length} cards flipped`}function me(e,t){let n=e.classList.toggle(`is-flipped`),[r,i]=e.querySelectorAll(`.hx-tc-face`);if(r.inert=n,i.inert=!n,t&&(n?i:r).querySelector(`.hx-tc-flip`).focus({preventScroll:!0}),!n)return;let a=ue().add(e.dataset.card);try{localStorage.setItem(le,JSON.stringify([...a]))}catch{}T()}function he(){let e=y.lawmakers;if(!e)return;g(`hxLawIntro`).textContent=e.intro,g(`hxLawPowers`).innerHTML=e.powers.map(e=>`
    <div class="hx-power">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${se[e.id]??``}</svg>
      <div><h3>${a(e.title)}</h3><p>${a(e.text)}</p><p class="hx-src">${b(e.sources)}</p></div>
    </div>`).join(``);let t=new Date(`${e.asOf}T12:00:00`).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`});g(`hxLawNote`).innerHTML=`${a(e.note)} As of ${a(t)}.`,pe(),T(),g(`hxLawmakers`).addEventListener(`click`,e=>{let t=e.target.closest(`.hx-tc`);!t||e.target.closest(`a, details`)||String(getSelection())||me(t,!!e.target.closest(`.hx-tc-flip`))}),g(`hxLawFilter`).addEventListener(`click`,e=>{let t=e.target.closest(`.hx-pri`);t&&(pe(t.dataset.tag),g(`hxLawmakers`).scrollLeft=0,g(`hxLawFilter`).querySelector(`[aria-pressed="true"]`)?.focus())})}function E(e){let t=y.ripple.stages.find(t=>t.id===e);g(`hxRippleSteps`).querySelectorAll(`button`).forEach(t=>t.setAttribute(`aria-selected`,String(t.dataset.stage===e)));let n=new Date>=new Date(`${t.date}T00:00:00-05:00`);g(`hxRipple`).innerHTML=`
    <h3 class="hx-ripple-title">${a(t.title)} <span class="hx-dim">${n?`Under way`:`If the lockout lasts to ${a(t.label)}`}</span></h3>
    <div class="hx-ripple-grid">
      ${t.who.map(e=>`
        <div class="hx-ripple-card">
          <h4>${a(e.name)} ${x(e.confidence,e.note??``)}</h4>
          <p>${a(e.text)}</p>
          ${e.note?`<p class="hx-note">${a(e.note)}</p>`:``}
          <p class="hx-src">${b(e.sources)}</p>
        </div>`).join(``)}
    </div>
    <p class="hx-ripple-note">${a(t.note)}</p>`}function ge(){let e=y.ripple;g(`hxRippleIntro`).textContent=e.intro,g(`hxRippleSteps`).innerHTML=e.stages.map(e=>`<button type="button" role="tab" data-stage="${a(e.id)}" aria-selected="false">${a(e.label)}<span class="hbs-tick" data-tick="stakes:${a(e.id)}">✓</span></button>`).join(``);let t=new Date,n=[...e.stages].reverse().find(e=>t>=new Date(`${e.date}T00:00:00-05:00`))??e.stages[0];E(n.id),g(`hx-ripple`).dataset.unit=`stakes:${n.id}`,g(`hx-ripple`).toggleAttribute(`data-unit-auto`,!0),g(`hxRippleSteps`).addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(E(t.dataset.stage),t.dispatchEvent(new CustomEvent(`hb:read`,{bubbles:!0,detail:`stakes:${t.dataset.stage}`})))})}var D=`mlb2028`,O=`payroll`;function k(){let e=y.payrolls,n=y.lines[D],r=Math.max(...e.teams.map(e=>e.payroll),n.cap)*1.04,i=e=>`${e/r*100}%`,o=[...e.teams].sort((e,t)=>O===`wins`?t.w-e.w:t.payroll-e.payroll),s=e=>e.payroll>n.cap?`over`:n.floor&&e.payroll<n.floor?`under`:`ok`,c=e.teams.filter(e=>s(e)===`over`),l=e.teams.filter(e=>s(e)===`under`),u=c.reduce((e,t)=>e+t.payroll-n.cap,0),d=l.reduce((e,t)=>e+n.floor-t.payroll,0);g(`hxPayReadout`).innerHTML=n.floor?`<strong>${a(n.label)}:</strong> cap ${S(n.cap)}, floor ${S(n.floor)}. <span class="hx-k hx-k--over">${c.length} teams over</span> would cut about ${S(u)}; <span class="hx-k hx-k--under">${l.length} under</span> would add about ${S(d)}. ${b(n.sources)}`:`<strong>${a(n.label)}:</strong> ${S(n.cap)}. ${c.length} teams are past it and pay a tax on the overage, but there is no limit. ${b(n.sources)}`,g(`hxPayChart`).innerHTML=`
    <div class="hx-bars" role="img" aria-label="${a(`2026 payrolls for 30 teams, ${c.length} above ${S(n.cap)}${n.floor?` and ${l.length} below ${S(n.floor)}`:``}`)}">
      <div class="hx-bar-lines" aria-hidden="true">
        <span class="hx-vline hx-vline--cap" style="left:${i(n.cap)}"><span>${n.floor?`Cap`:`Tax line`} ${S(n.cap)}</span></span>
        ${n.floor?`<span class="hx-vline hx-vline--floor" style="left:${i(n.floor)}"><span>Floor ${S(n.floor)}</span></span>`:``}
      </div>
      ${o.map(e=>`
        <div class="hx-bar-row${e.id===t?` hx-bar-row--mine`:``}">
          <span class="hx-bar-name">${a(e.name)}</span>
          <span class="hx-bar-track"><span class="hx-bar hx-bar--${s(e)}" style="width:${i(e.payroll)}"></span></span>
          <span class="hx-bar-val">${S(e.payroll)} <span class="hx-dim">${e.w}–${e.l}</span></span>
        </div>`).join(``)}
    </div>
    <details class="hx-table"><summary>Show as a table</summary>
      <table><thead><tr><th>Team</th><th>2026 payroll (est.)</th><th>2026 record</th></tr></thead>
      <tbody>${o.map(e=>`<tr><td>${a(e.name)}</td><td>${S(e.payroll)}</td><td>${e.w}–${e.l}</td></tr>`).join(``)}</tbody></table>
    </details>`}function _e(e,t){let n=e.length,r=e.reduce((e,t)=>e+t)/n,i=t.reduce((e,t)=>e+t)/n,a=0,o=0,s=0;for(let c=0;c<n;c++)a+=(e[c]-r)*(t[c]-i),o+=(e[c]-r)**2,s+=(t[c]-i)**2;return a/Math.sqrt(o*s)}function A(){let e=y.payrolls.teams,n=_e(e.map(e=>e.payroll),e.map(e=>e.w)),r=(g(`hxScatter`).clientWidth||640)<520,i=r?400:640,o=r?340:360,s=e=>40+(e-50)/370*(i-40-12),c=e=>o-40-(e-55)/55*(o-14-40),l=new Set([119,121,139,158,115,t]),u=Math.abs(n)<.3?`weak`:Math.abs(n)<.6?`moderate`:`strong`;g(`hxScatterSub`).textContent=`Each dot is a team. In 2026 the link between payroll and wins was ${u} (correlation ${n.toFixed(2)}, where 1 would be a perfect match). One season is a small sample: see MLB's 1998–2025 figure above for the long run.`;let d=r?[100,250,400]:[100,200,300,400],f=[60,70,81,90,100,110];g(`hxScatter`).innerHTML=`
    <svg viewBox="0 0 ${i} ${o}" class="hx-svg" role="img" aria-label="${a(`Scatter of 2026 payroll against wins for 30 teams; correlation ${n.toFixed(2)}`)}">
      ${f.map(e=>`<line x1="40" x2="${i-12}" y1="${c(e)}" y2="${c(e)}" class="hx-grid${e===81?` hx-grid--mid`:``}"/><text x="34" y="${c(e)+4}" class="hx-tick" text-anchor="end">${e}</text>`).join(``)}
      ${d.map(e=>`<text x="${s(e)}" y="${o-40+16}" class="hx-tick" text-anchor="middle">$${e}M</text>`).join(``)}
      <text x="${(i+40)/2}" y="${o-6}" class="hx-axis" text-anchor="middle">2026 payroll (estimated)</text>
      <text x="12" y="${(o-40)/2}" class="hx-axis" text-anchor="middle" transform="rotate(-90 12 ${(o-40)/2})">Wins</text>
      <text x="${i-12}" y="${c(81)-5}" class="hx-tick" text-anchor="end">.500</text>
      ${e.map(e=>`<circle cx="${s(e.payroll)}" cy="${c(e.w)}" r="${e.id===t?7:5}" class="hx-dot${e.id===t?` hx-dot--mine`:``}"><title>${a(`${e.name}: ${S(e.payroll)}, ${e.w}–${e.l}`)}</title></circle>`).join(``)}
      ${e.filter(e=>l.has(e.id)).map(e=>`<text x="${s(e.payroll)+8}" y="${c(e.w)+4}" class="hx-dot-label${e.id===t?` hx-dot-label--mine`:``}">${a(e.name)}</text>`).join(``)}
    </svg>`}function ve(){let e=y.payrolls;g(`hxPayFacts`).innerHTML=y.payrollFacts.map(e=>`
    <div class="hx-fact">
      <span class="hx-fact-val">${a(e.value)}</span>
      <span class="hx-fact-label">${a(e.label)} ${x(e.confidence)}</span>
      <span class="hx-fact-detail">${a(e.detail)}</span>
      <span class="hx-src">${b(e.sources)}</span>
    </div>`).join(``),g(`hxPayNote`).innerHTML=`${x(e.confidence)} <strong>About these payrolls:</strong> ${a(e.method)} ${a(e.note)} Records: ${a(e.winsSource)}. ${b(e.sources)}`}function ye(){k(),A(),ve(),ee(g(`hxLines`),`line`,e=>{D=e,k()});let e=g(`hxScatter`).clientWidth<520;addEventListener(`resize`,()=>{let t=g(`hxScatter`).clientWidth<520;t!==e&&(e=t,A())}),g(`hxSort`).addEventListener(`change`,e=>{O=e.target.value,k()})}function be(){let e=y.salaries,t=Math.log10(Math.max(...e.ladder.map(e=>e.value))*1.3),n=Math.log10(.5),r=e=>(Math.log10(e)-n)/(t-n)*100;g(`hxLadder`).innerHTML=`
    <ol class="hx-ladder">
      ${e.ladder.map(e=>`
        <li class="hx-rung">
          <span class="hx-rung-label">${a(e.label)} ${x(e.confidence,e.note??``)}</span>
          <span class="hx-rung-track"><span class="hx-rung-bar" style="width:${r(e.value)}%"></span><span class="hx-rung-val">${S(e.value)}</span></span>
          ${e.note?`<span class="hx-rung-note">${a(e.note)}</span>`:``}
          <span class="hx-src">${b(e.sources)}</span>
        </li>`).join(``)}
    </ol>
    <p class="hx-note">Bars use a log scale so the minimum and the top salary fit on one chart: equal steps right mean the pay multiplies, not adds.</p>`;let i=e.players;g(`hxConc`).innerHTML=`
    <div class="hx-stack" role="img" aria-label="${a(e.concentrationNote)}">
      ${e.concentration.map((e,t)=>`<span class="hx-stack-seg hx-stack-seg--${t}" style="width:${e.share}%"><b>${e.share}%</b></span>`).join(``)}
    </div>
    <div class="hx-stack hx-stack--people" aria-hidden="true">
      ${e.concentration.map((e,t)=>`<span class="hx-stack-seg hx-stack-seg--${t}" style="width:${e.players/i*100}%"></span>`).join(``)}
    </div>
    <ul class="hx-stack-key">
      ${e.concentration.map((e,t)=>`<li><span class="hx-sw hx-stack-seg--${t}"></span>${a(e.label)}: ${e.share}% of the money, ${e.players} of ${i} players</li>`).join(``)}
    </ul>
    <p class="hx-note">Top bar: share of all salaries. Bottom bar: share of players. ${x(`confirmed`)} ${b(e.concentrationSources)}</p>`,g(`hxSalNote`).innerHTML=`${a(e.method)} ${e.players} players, ${a(e.asOf)}.`}function xe(){let e=y.revenue,t=e=>(e-40)/20*100;g(`hxSplit`).innerHTML=`
    <div class="hx-split-out" aria-live="polite">
      <span class="hx-split-share" id="hxShare">50%</span>
      <span class="hx-split-money" id="hxShareMoney"></span>
    </div>
    <div class="hx-split-scale">
      <input type="range" id="hxShareIn" min="40" max="60" step="0.5" value="50" aria-label="Players' share of revenue, percent">
      <div class="hx-split-marks">
        ${e.markers.map(e=>`<button type="button" class="hx-mark hx-mark--${a(e.who)}" style="left:${t(e.share)}%" data-share="${e.share}">${e.share}%</button>`).join(``)}
      </div>
    </div>
    <ul class="hx-split-key">${e.markers.map(e=>`<li>${h(e.who)||`<span class="hx-sw hx-sw--${a(e.who)}"></span>`} <b>${e.share}%</b> ${a(e.label)}</li>`).join(``)}</ul>
    <p class="hx-note">${x(e.confidence)} Dollars use MLB's ${e.totalYear} revenue of $${e.total}B (${b(e.totalSources)}) for scale. The sides don't agree on that base either.</p>
    <h3 class="hx-subhead">Why the numbers don't match</h3>
    <ul class="hx-why">${e.why.map(e=>`<li>${a(e)}</li>`).join(``)}</ul>
    <p class="hx-src">${b([...new Set(e.markers.flatMap(e=>e.sources))])}</p>`;let n=g(`hxShareIn`),r=()=>{let t=Number(n.value);g(`hxShare`).textContent=`${t}%`;let r=e.total*t/100,i=e.total*(t-50)/100;g(`hxShareMoney`).textContent=`≈ $${r.toFixed(2)}B to players${t===50?``:`, ${i>0?`$`+i.toFixed(2)+`B more`:`$`+(-i).toFixed(2)+`B less`} than a 50-50 split`}`};n.addEventListener(`input`,r),g(`hxSplit`).addEventListener(`click`,e=>{let t=e.target.closest(`.hx-mark`);t&&(n.value=t.dataset.share,r())}),r()}function Se(){let e=new Date,t=y.stoppages.map(t=>{let n=t.days;return n==null&&t.since&&(n=Math.max(0,Math.floor((e-new Date(t.since))/864e5)+ +(e>=new Date(t.since)))),{...t,days:n}}),n=Math.max(...t.map(e=>e.days??0));g(`hxHistory`).innerHTML=`
    <ol class="hx-hist">
      ${t.map(e=>`
        <li class="hx-hist-row${e.end?``:` hx-hist-row--now`}">
          <span class="hx-hist-year">${a(e.years)}</span>
          <span class="hx-hist-main">
            <span class="hx-hist-track"><span class="hx-hist-bar hx-hist-bar--${a(e.type)}" style="width:${Math.max(1.2,e.days/n*100)}%"></span></span>
            <span class="hx-hist-meta"><strong>${e.type===`strike`?`Strike`:`Lockout`}</strong>, ${e.end?`${e.days} day${e.days===1?``:`s`}`:e.days?`day ${e.days} so far`:`begins Dec. 2`} · ${e.games?`${e.games} games lost`:`no games lost`} · ${a(e.issue)} ${x(e.confidence,e.note??``)}</span>
            <span class="hx-hist-out">${a(e.outcome)}${e.note?` <em>${a(e.note)}</em>`:``} <span class="hx-src">${b(e.sources)}</span></span>
          </span>
        </li>`).join(``)}
    </ol>
    <p class="hx-note"><span class="hx-sw hx-hist-bar--strike"></span> Strike (players stop work) <span class="hx-sw hx-hist-bar--lockout"></span> Lockout (owners shut players out)</p>`}function Ce(e){y=e;let t=[te,ie,ae,oe,he,ge,ye,be,xe,Se];for(let e of t)try{e()}catch(t){console.error(`Hardball:`,e.name,t)}}var j=`fb_hb_read`,M={sides:`issues`,voices:`issues`,costs:`stakes`,how:`basics`,view:`take`,"hx-view":`take`,"hx-career":`basics`};function we(){try{return new Set(JSON.parse(localStorage.getItem(j)??`[]`))}catch{return new Set}}function N(e){try{localStorage.setItem(j,JSON.stringify([...e]))}catch{}}function P(){let e=[...document.querySelectorAll(`.hbs-ch`)],t=we(),n=e=>[...new Set([...[...e.querySelectorAll(`[data-tick]`)].map(e=>e.dataset.tick),...[...e.querySelectorAll(`[data-unit][data-unit-auto]`)].map(e=>e.dataset.unit)])],r=()=>{document.querySelectorAll(`[data-tick]`).forEach(e=>e.classList.toggle(`on`,t.has(e.dataset.tick))),e.forEach(e=>{let r=n(e),i=r.filter(e=>t.has(e)).length,a=r.length>0&&i===r.length;document.querySelectorAll(`[data-prog="${e.id}"]`).forEach(e=>{e.textContent=a?`✓`:i&&r.length>1?`${i}/${r.length}`:``,e.classList.toggle(`done`,a),e.setAttribute(`aria-label`,a?`all read`:`${i} of ${r.length} read`)}),document.querySelectorAll(`[data-hp="${e.id}"]`).forEach(e=>{e.textContent=a?`✓`:``}),document.querySelectorAll(`[data-chk="${e.id}"]`).forEach(e=>e.classList.toggle(`on`,a))})},i=e=>{!e||t.has(e)||(t.add(e),N(t)),r()},a=(e,t)=>{e.querySelector(`.hbs-ch-btn`).setAttribute(`aria-expanded`,String(t)),e.querySelector(`.hbs-ch-body`).hidden=!t,t&&e.querySelectorAll(`[data-unit][data-unit-auto]`).forEach(e=>i(e.dataset.unit))};e.forEach(e=>{e.querySelector(`.hbs-ch-btn`).addEventListener(`click`,()=>a(e,e.querySelector(`.hbs-ch-btn`).getAttribute(`aria-expanded`)!==`true`))}),document.getElementById(`hbExpandAll`)?.addEventListener(`click`,()=>e.forEach(e=>a(e,!0))),document.getElementById(`hbCollapseAll`)?.addEventListener(`click`,()=>e.forEach(e=>a(e,!1))),document.getElementById(`hbClearRead`)?.addEventListener(`click`,()=>{t.clear(),N(t),r()}),document.addEventListener(`toggle`,e=>{let t=e.target;t.matches?.(`details[data-unit]`)&&t.open&&i(t.dataset.unit)},!0),document.addEventListener(`hb:read`,e=>i(e.detail));let o=e=>{if(!e||e.length<2)return;let t=decodeURIComponent(e.slice(1));t=M[t]??t;let n=document.getElementById(t),r=n?.closest(`.hbs-ch`);if(r){if(a(r,!0),n.classList.contains(`hbs-issue`)){n.hidden=!1,n.querySelector(`.hbs-issue-btn`)?.setAttribute(`aria-expanded`,`true`);let e=n.querySelector(`.hbs-issue-b`);e&&(e.hidden=!1),i(n.dataset.unit)}n.closest(`details`)?.setAttribute(`open`,``),requestAnimationFrame(()=>n.scrollIntoView({block:`start`}))}};if(document.addEventListener(`click`,e=>{let t=e.target.closest(`a[href^="#"]`);if(!t)return;let n=t.getAttribute(`href`),r=M[n.slice(1)]??n.slice(1);document.getElementById(r)?.closest(`.hbs-ch`)&&(e.preventDefault(),history.replaceState(null,``,`#${r}`),o(`#${r}`))}),addEventListener(`hashchange`,()=>o(location.hash)),`IntersectionObserver`in window){let t=new IntersectionObserver(e=>{e.filter(e=>e.isIntersecting).forEach(e=>{document.querySelectorAll(`[data-ch]`).forEach(t=>t.classList.toggle(`on`,t.dataset.ch===e.target.id))})},{rootMargin:`-30% 0px -60% 0px`});e.forEach(e=>t.observe(e))}return e.filter(e=>e.querySelector(`.hbs-ch-btn`).getAttribute(`aria-expanded`)===`true`).forEach(e=>a(e,!0)),r(),{reveal:o,mark:i}}var F=`fb_hb_take`,Te=[[`agree`,`Agree`],[`unsure`,`Not sure`],[`disagree`,`Disagree`]],I=e=>document.getElementById(e);function Ee(){try{return JSON.parse(localStorage.getItem(F)??`{}`)??{}}catch{return{}}}function L(e){try{localStorage.setItem(F,JSON.stringify(e))}catch{}}function De(e){let t=I(`hbTake`),r=I(`hbTakeResult`),i=e.take??[];if(!t||!i.length)return;let o=t=>e.issues?.find(e=>e.id===t)?.short??`The lockout`,s=e=>e.tag??o(e.issue),c=Ee();t.innerHTML=i.map((e,t)=>`
    <li>
      <p class="hbs-tq-q">${t+1}. ${a(e.q)}<span class="hbs-tq-tag">${a(s(e))}</span></p>
      <div class="hbs-group" role="group" aria-label="Your answer to statement ${t+1}">
        ${Te.map(([e,n])=>`<button type="button" class="hbs-chip" data-q="${t}" data-a="${e}" aria-pressed="false">${n}</button>`).join(``)}
      </div>
    </li>`).join(``);let l=e=>c[e]===`agree`?i[e].lean:i[e].lean===`mlb`?`mlbpa`:`mlb`,u=e=>(e??[]).filter(e=>n(e.url)).map(e=>`<a href="${a(n(e.url))}" target="_blank" rel="noopener">${a(e.label)}</a>`).join(` · `),d=()=>{t.querySelectorAll(`[data-q]`).forEach(e=>e.setAttribute(`aria-pressed`,String(c[e.dataset.q]===e.dataset.a)));let n=Object.keys(c).filter(e=>i[e]);if(n.length<4){r.innerHTML=`<p class="hb-section-sub">Answer at least four to see where you lean. ${n.length} of ${i.length} so far.</p>`;return}let o=n.filter(e=>c[e]!==`unsure`),f=o.filter(e=>l(e)===`mlb`).length,p=o.length-f,m=Math.ceil(i.length*.6),h=Math.abs(p-f)<=1?`In between`:p>f?p-f>=m?`Mostly with the players`:`Leaning toward the players`:f-p>=m?`Mostly with MLB`:`Leaning toward MLB`,g=p>f?`mlbpa`:f>p?`mlb`:null,_=50+(p-f)/i.length*50,v=[...o].sort((e,t)=>(l(t)===g)-(l(e)===g)),y=v.map(e=>{let t=i[e],n=c[e]===`agree`?t.ifAgree:t.ifDisagree;return`<div class="hbs-con hbs-con--${l(e)===`mlb`?`mlbpa`:`mlb`}">
        <p class="hbs-con-w">On "${a(t.q.replace(/\.$/,``))}": ${a(n.who)}</p>
        <p>${a(n.text)}</p>
        ${t.lawmakers?`<details class="hbs-more hbs-more--sm"><summary>What lawmakers say</summary><p class="hbs-con-law">${a(t.lawmakers.text)} <a href="#lawmakers">More takes</a></p><p class="hx-src">${u(t.lawmakers.sources)}</p></details>`:``}
        <p class="hbs-con-q">${a(t.ask)}</p>
        <p class="hx-src">${u(n.sources)}</p>
      </div>`}),b=n.filter(e=>c[e]===`unsure`).map(e=>i[e]);r.innerHTML=`
      <h3 class="hbs-tres-h">${a(h)}<span class="hbs-tick" data-tick="take:done">✓</span></h3>
      <p class="hb-section-sub">On these ${n.length} statements, ${o.length?`${f} of your firm answers line up with MLB's positions and ${p} with the players'.`:`you were unsure on all of them.`} That's a starting point, not a verdict.</p>
      <div class="hbs-meter" role="img" aria-label="${a(h)}"><i style="left:${_}%"></i></div>
      <div class="hbs-meter-l"><span class="hbs-mlb">MLB</span><span>In between</span><span class="hbs-pa">Players</span></div>
      ${y.length?`<h3 class="hx-subhead">Before you settle: the case you may not have heard</h3>
        <p class="hb-section-sub">For each firm answer, the strongest point from the side you didn't pick, starting with the ones behind your lean.</p>
        <div class="hbs-cons" id="hbCons">${y.slice(0,3).join(``)}</div>
        ${y.length>3?`<button type="button" class="hbs-chip" id="hbConsMore">Show ${y.length-3} more</button>`:``}`:``}
      ${b.length?`<h3 class="hx-subhead">Still deciding?</h3>
        <p class="hb-section-sub">You marked these "Not sure." A question to start with on each:</p>
        ${b.map(e=>`<p class="hbs-think"><b>Ask</b><span>${a(e.ask)}</span></p>`).join(``)}`:``}
      <h3 class="hx-subhead">Before you decide: check it yourself</h3>
      <ul class="hbs-check">${(e.checkIt??[]).map(e=>`<li>${a(e)}</li>`).join(``)}</ul>
      <div class="hbs-tools">
        <button type="button" class="hbs-chip hbs-chip--go" id="hbTakeCopy">Copy my take to share</button>
        <button type="button" class="hbs-chip" id="hbTakeReset">Start over</button>
      </div>
      <div id="hbTakeOut"></div>`,I(`hbConsMore`)?.addEventListener(`click`,e=>{I(`hbCons`).innerHTML=y.join(``),e.target.remove()}),I(`hbTakeReset`).addEventListener(`click`,()=>{c={},L(c),d()}),I(`hbTakeCopy`).addEventListener(`click`,e=>{let t=o.filter(e=>l(e)===`mlb`).map(e=>s(i[e])),n=o.filter(e=>l(e)===`mlbpa`).map(e=>s(i[e])),r=i[v[0]??0].ask,a=`My take on the MLB lockout: ${h.toLowerCase()}.\n`+(t.length?`Where I side with MLB: ${[...new Set(t)].join(`, `)}.\n`:``)+(n.length?`Where I side with the players: ${[...new Set(n)].join(`, `)}.\n`:``)+`A question I'm still thinking about: ${r}\nWhat's yours? ${location.origin}${location.pathname}#take`,c=()=>{I(`hbTakeOut`).innerHTML=`<label class="hb-section-sub" for="hbTakeText">Copy this text:</label><textarea id="hbTakeText" class="hbs-takeText" readonly></textarea>`,I(`hbTakeText`).value=a,I(`hbTakeText`).select()};try{navigator.clipboard.writeText(a).then(()=>{e.target.textContent=`Copied`},c)}catch{c()}}),r.dispatchEvent(new CustomEvent(`hb:read`,{bubbles:!0,detail:`take:done`})),r.dispatchEvent(new CustomEvent(`hb:read`,{bubbles:!0,detail:null}))};t.addEventListener(`click`,e=>{let t=e.target.closest(`[data-q]`);t&&(c[t.dataset.q]=t.dataset.a,L(c),d())}),d()}var R=e=>document.getElementById(e),z=`fb_hb_seen`,Oe={confirmed:`Confirmed`,method:`Method varies`,party:`Party source`,disputed:`Disputed`,single:`One source`},ke=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,B=null;function V(e=[]){return e.map(e=>B.refs?.[e]).filter(e=>e&&n(e.url)).map(e=>`<a href="${a(n(e.url))}" target="_blank" rel="noopener">${a(e.label)}</a>`).join(` · `)}function H(e){return e?`<span class="hx-conf hx-conf--${a(e)}" title="${a(B.confidence?.[e]??``)}" tabindex="0">${a(Oe[e]??e)}</span>`:``}var Ae=[`Jan.`,`Feb.`,`March`,`April`,`May`,`June`,`July`,`Aug.`,`Sept.`,`Oct.`,`Nov.`,`Dec.`],U=e=>`${Ae[Number(e.slice(5,7))-1]} ${Number(e.slice(8,10))}`;function je(){let e=R(`hbSince`);if(!e||!B.lastUpdated)return;let t=null;try{t=localStorage.getItem(z),localStorage.setItem(z,B.lastUpdated)}catch{return}if(!t||t>=B.lastUpdated)return;let n=new Date().toISOString().slice(0,10),r=(B.timeline??[]).filter(e=>e.date>t&&e.date<=n);e.innerHTML=`<p class="hbs-since" role="status">
    <span class="hbs-since-dot" aria-hidden="true"></span>
    <span><b>Welcome back.</b> Since your last visit (${a(U(t))}), Hardball has been updated${r.length?` with ${r.length} new moment${r.length===1?``:`s`} on the timeline`:``}.</span>
    ${r.length?`<a href="#timeline">See what's new</a>`:``}
    <button type="button" class="hbs-since-x" aria-label="Dismiss">×</button></p>`,e.querySelector(`.hbs-since-x`).addEventListener(`click`,()=>{e.innerHTML=``})}function W(e,t){let n=e.decimals?t.toFixed(e.decimals):Math.round(t).toLocaleString(`en-US`);return`${e.prefix??``}${n}${e.suffix??``}`}function Me(e,t){let n=[...e.querySelectorAll(`[data-stat]`)],r=e=>{let n=t[Number(e.dataset.stat)];if(ke()){e.textContent=W(n,n.value);return}let r=performance.now(),i=t=>{let a=Math.min(1,(t-r)/900);e.textContent=W(n,n.value*(1-(1-a)**3)),a<1&&requestAnimationFrame(i)};requestAnimationFrame(i)};if(!(`IntersectionObserver`in window)){n.forEach(r);return}let i=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(r(e.target),i.unobserve(e.target))}),{threshold:.6});n.forEach(e=>i.observe(e))}function Ne(){let e=B.spotlight,t=R(`hbSpot`);if(!e||!t)return;let r=e.claims??[],i=e.stats??[];if(t.innerHTML=`
    <div class="hbs-spot-card">
      <div class="hbs-spot-top">
        <p class="hbs-spot-kick"><span class="hbs-live" aria-hidden="true"></span>${a(e.kicker??`Latest`)} · ${a(U(e.date))}</p>
        <h2 class="hbs-spot-title">${a(e.title)}</h2>
        <p class="hbs-spot-dek">${a(e.dek??``)}</p>
      </div>
      ${i.length?`<div class="hbs-spot-stats">${i.map((e,t)=>`
        <div class="hbs-stat">
          <span class="hbs-stat-n" data-stat="${t}">${a(W(e,e.value))}</span>
          <span class="hbs-stat-l">${a(e.label)}</span>
          <span class="hbs-stat-c">${H(e.conf)}</span>
        </div>`).join(``)}</div>`:``}
      ${r.length?`
      <div class="hbs-deck" id="hbDeck">
        <div class="hbs-deck-head">
          <h3 class="hbs-deck-h">Claim check</h3>
          <p class="hbs-deck-sub">Read MLB's claim, decide what you think, then see the pushback.</p>
        </div>
        <div class="hbs-deck-tags" role="tablist" aria-label="Claims">
          ${r.map((e,t)=>`<button type="button" role="tab" class="hbs-chip" data-claim="${t}" aria-selected="${t===0}" aria-controls="hbClaim">${a(e.tag)}</button>`).join(``)}
        </div>
        <div class="hbs-claim" id="hbClaim" role="tabpanel" aria-live="polite"></div>
        <div class="hbs-deck-nav">
          <button type="button" class="hbs-chip" data-step="-1" aria-label="Previous claim">‹ Prev</button>
          <span class="hbs-deck-count" id="hbDeckCount"></span>
          <button type="button" class="hbs-chip" data-step="1" aria-label="Next claim">Next ›</button>
        </div>
      </div>`:``}
      <p class="hbs-spot-src">${B.refs?.[`mlb-letter`]?`<a class="hbs-spot-read" href="${a(n(B.refs[`mlb-letter`].url))}" target="_blank" rel="noopener">Read the full letter (PDF)</a> · `:``}${V((e.sources??[]).filter(e=>e!==`mlb-letter`))}</p>
    </div>`,Me(t,i),!r.length)return;let o=0,s=new Set,c=()=>{let e=r[o],n=s.has(o);R(`hbClaim`).innerHTML=`
      <div class="hbs-claim-side hbs-claim-side--mlb">
        <p class="hbs-claim-who">${h(`mlb`)||`MLB`} <span>says</span></p>
        <p class="hbs-claim-text">${a(e.mlb)}</p>
      </div>
      <div class="hbs-claim-side hbs-claim-side--push${n?` is-open`:``}">
        ${n?`
          <p class="hbs-claim-who"><span>The pushback</span></p>
          <p class="hbs-claim-text">${a(e.push)}</p>
          <p class="hbs-claim-src">${H(e.conf)} ${V(e.sources)}</p>`:`<button type="button" class="hbs-reveal" id="hbReveal">See the pushback</button>`}
      </div>`,R(`hbDeckCount`).textContent=`${o+1} of ${r.length}${s.size?` · ${s.size} checked`:``}`,t.querySelectorAll(`[data-claim]`).forEach(e=>{e.setAttribute(`aria-selected`,String(Number(e.dataset.claim)===o)),e.classList.toggle(`is-done`,s.has(Number(e.dataset.claim)))}),R(`hbReveal`)?.addEventListener(`click`,()=>{s.add(o),c()})},l=e=>{o=(e+r.length)%r.length,c()};t.querySelector(`.hbs-deck-tags`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-claim]`);t&&l(Number(t.dataset.claim))}),t.querySelector(`.hbs-deck-nav`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-step]`);t&&l(o+Number(t.dataset.step))}),R(`hbDeck`).addEventListener(`keydown`,e=>{e.target.closest(`input, textarea`)||(e.key===`ArrowRight`&&(l(o+1),e.preventDefault()),e.key===`ArrowLeft`&&(l(o-1),e.preventDefault()))});let u=null;R(`hbClaim`).addEventListener(`touchstart`,e=>{u=e.touches[0].clientX},{passive:!0}),R(`hbClaim`).addEventListener(`touchend`,e=>{if(u==null)return;let t=e.changedTouches[0].clientX-u;Math.abs(t)>50&&l(o+(t<0?1:-1)),u=null}),c()}function Pe(){let e=B.hope,t=R(`hxHope`);if(!e||!t)return;let n=[{key:`top`,label:`15 biggest markets`,p:e.annual.top/100},{key:`eq`,label:`If every team had an equal shot`,p:1/(e.teams??30)},{key:`bottom`,label:`15 smallest markets`,p:e.annual.bottom/100}],r=(e,t)=>1-(1-e)**t,i=e=>Math.ceil(Math.log(.5)/Math.log(1-e));t.innerHTML=`
    <div class="hx-hope">
      <label class="hx-hope-age">If you're a fan from birth, by age <output id="hxHopeAgeOut">12</output>
        <input type="range" id="hxHopeAge" min="5" max="80" step="1" value="12" aria-describedby="hxHopeRead">
      </label>
      <div class="hx-hope-bars">${n.map(e=>`
        <div class="hx-hope-row hx-hope-row--${e.key}">
          <span class="hx-hope-l">${a(e.label)}</span>
          <span class="hx-hope-track"><span class="hx-hope-fill" data-g="${e.key}"></span></span>
          <span class="hx-hope-v" data-v="${e.key}"></span>
        </div>`).join(``)}</div>
      <p class="hx-readout" id="hxHopeRead" aria-live="polite"></p>
      <p class="hx-note">${H(e.conf)} ${a(e.note??``)} ${V(e.sources)}</p>
    </div>`;let o=R(`hxHopeAge`),s=()=>{let e=Number(o.value);R(`hxHopeAgeOut`).textContent=String(e),n.forEach(n=>{let i=r(n.p,e);t.querySelector(`[data-g="${n.key}"]`).style.width=`${(i*100).toFixed(1)}%`,t.querySelector(`[data-v="${n.key}"]`).textContent=`${Math.round(i*100)}%`});let[a,,s]=n;R(`hxHopeRead`).innerHTML=`By age ${e}, a big-market fan has about a <b>${Math.round(r(a.p,e)*100)}%</b> chance of having seen a title, and a small-market fan about <b>${Math.round(r(s.p,e)*100)}%</b>. Coin-flip odds come at about age ${i(a.p)} in a big market and ${i(s.p)} in a small one.`};o.addEventListener(`input`,s),s()}function Fe(){let e=B.shareTrend,t=R(`hxShareTrend`);if(!e||!t)return;let n=e=>(e-40)/20*100;t.innerHTML=`
    <h3 class="hx-subhead">MLB's count, over time</h3>
    <div class="hx-trend" role="img" aria-label="${a(`Players' share of revenue by MLB's count: ${e.points.map(([e,t])=>`${e} ${t}%`).join(`, `)}. The union says more than ${e.union.value}%.`)}">
      <span class="hx-trend-line" style="bottom:${n(50)}%"><em>50-50</em></span>
      <span class="hx-trend-line hx-trend-line--pa" style="bottom:${n(e.union.value)}%"><em>${a(e.union.label)}</em></span>
      ${e.points.map(([e,t])=>`
        <span class="hx-trend-col">
          <span class="hx-trend-bar" style="height:${n(t)}%"><b>${t}%</b></span>
          <span class="hx-trend-x">${a(e)}</span>
        </span>`).join(``)}
    </div>
    <p class="hx-note">${H(e.conf)} ${a(e.note??``)} ${V(e.sources)} · Union: ${V(e.union.sources)}</p>`}function Ie(){let e=B.thenNow,t=R(`hxThenNow`);if(!e||!t)return;let n=e.eras??[],r=B.stoppages??[],i=r.find(e=>!e.end),o=i?.since?Math.max(1,Math.floor((Date.now()-new Date(i.since))/864e5)+1):null,s=e=>r.find(t=>t.years.replace(`–`,`-`)===e);t.innerHTML=`
    <p class="hx-tn-intro">${a(e.intro)}</p>
    <ul class="hx-tn-pat">${(e.patterns??[]).map(e=>`<li>${a(e)}</li>`).join(``)}</ul>
    <div class="hx-seg hx-tn-tabs" role="tablist" aria-label="Pick a past stoppage">
      ${n.map((e,t)=>`<button type="button" role="tab" data-era="${t}" aria-selected="${t===n.length-2}">${a(e.years.replace(`-`,`–`))}</button>`).join(``)}
    </div>
    <div class="hx-tn" id="hxTn" aria-live="polite"></div>`;let c=r=>{let i=n[r],c=s(i.years),l=[[`Who stopped work`,i.who,e.now.who],[`When it started`,i.when,e.now.when],[`How long`,c?.days?`${c.days} days`:``,o?`${o} days so far`:`Ongoing`],[`Games lost`,c?c.games?c.games.toLocaleString(`en-US`):`None`:``,`None yet`],[`Salary cap on the table?`,i.cap,e.now.cap],[`How it ended`,i.ended,e.now.ended]];R(`hxTn`).innerHTML=`
      <div class="hx-tn-story">
        <p class="hx-tn-eli"><span class="hx-tn-badge">Explain it simply</span></p>
        <p>${a(i.eli12)}</p>
      </div>
      <div class="hx-tn-cols">
        <div class="hx-tn-col hx-tn-col--same"><h4>Sounds familiar</h4><ul>${i.same.map(e=>`<li>${a(e)}</li>`).join(``)}</ul></div>
        <div class="hx-tn-col hx-tn-col--diff"><h4>What's different</h4><ul>${i.diff.map(e=>`<li>${a(e)}</li>`).join(``)}</ul></div>
      </div>
      <table class="hx-tn-table">
        <caption class="hbs-sr">${a(i.years)} compared with the current lockout</caption>
        <thead><tr><th scope="col"></th><th scope="col">${a(i.years.replace(`-`,`–`))}</th><th scope="col">Now (2026–)</th></tr></thead>
        <tbody>${l.map(([e,t,n])=>`<tr><th scope="row">${a(e)}</th><td>${a(t)}</td><td>${a(n)}</td></tr>`).join(``)}</tbody>
      </table>
      <p class="hx-src">${V(i.sources)}</p>`,t.querySelectorAll(`[data-era]`).forEach(e=>e.setAttribute(`aria-selected`,String(Number(e.dataset.era)===r)))};t.querySelector(`.hx-tn-tabs`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-era]`);t&&c(Number(t.dataset.era))}),c(Math.max(0,n.length-2))}function Le(e){B=e;for(let e of[je,Ne,Pe,Fe,Ie])try{e()}catch(t){console.error(`Hardball:`,e.name,t)}}var Re={talks:{label:`Negotiating`,tone:`talks`},expired:{label:`CBA expired`,tone:`warn`},lockout:{label:`Lockout`,tone:`stop`},tentative:{label:`Tentative deal`,tone:`deal`},ratified:{label:`Deal ratified`,tone:`deal`}},ze=/\b(CBA|collective[- ]bargaining|labor (talks|deal|negotiations?|dispute|war|fight|battle)|lockout|work stoppage|MLBPA|players'? (union|association)|salary cap|salary floor|competitive integrity tax|revenue sharing|Bruce Meyer|bargaining)\b/i,Be=12,Ve=21,G=e=>document.getElementById(e);function K(e,{year:t=!0}={}){let[n,r,i]=e.split(`-`).map(Number);return new Date(n,r-1,i).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,...t?{year:`numeric`}:{}})}function q(e=[]){return e.filter(e=>n(e.url)).map(e=>`<a href="${a(n(e.url))}" target="_blank" rel="noopener">${a(e.label)}</a>`).join(` · `)}var J=e=>String(e).padStart(2,`0`),He={"salary-cap":`<path d="M4 4h16M12 20V9M8 13l4-4 4 4"/>`,"revenue-sharing":`<path d="M4 8h14l-3-3M20 16H6l3 3"/>`,"free-agency":`<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>`,"early-career-pay":`<path d="M12 3v18M16.5 7H10a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6H7"/>`,draft:`<path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>`,"luxury-tax":`<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>`,schedule:`<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>`,rosters:`<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>`},Y={apart:`Apart`,partial:`Partial`,overlap:`Overlap`,agreed:`Agreed`},X=e=>`<svg class="hbs-iic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${He[e]??`<circle cx="12" cy="12" r="4"/>`}</svg>`,Ue=e=>e.short??e.title,Z=e=>`<span class="hbs-tick" data-tick="${a(e)}">✓</span>`;function We(e){let t=e.status??{},n=Re[t.code]??{label:`Status`,tone:`talks`},r=f(e)?null:l(e);G(`hbStatus`).innerHTML=`
    <div class="hb-status-top">
      <span class="hb-badge hb-badge--${n.tone}">${a(n.label)}</span>
      ${r?`<span class="hb-countdown">${a(p(r))}</span>`:``}
    </div>
    <h2 class="hb-status-headline">${a(t.headline??``)}${Z(`now:status`)}</h2>
    <p class="hb-status-summary">${a(t.short??t.summary??``)}</p>
    ${t.short?`<details class="hbs-more" data-unit="now:summary"><summary>Read the full summary${Z(`now:summary`)}</summary>
      <p class="hb-status-summary">${a(t.summary??``)}</p></details>`:``}
    <p class="hb-status-meta">As of ${a(K(t.asOf??e.lastUpdated))}${t.sources?.length?` · ${q(t.sources)}`:``}</p>`,G(`hbStatus`).dataset.unit=`now:status`,G(`hbStatus`).toggleAttribute(`data-unit-auto`,!0);let i=[`lockout`,`expired`].includes(t.code);G(`hbFrozen`).innerHTML=i?[[`Frozen`,`Signings and trades of major-league players`],[`Still on`,`Minor leagues (their own agreement)`],[`Next session`,t.nextSession??`Not announced`],[`Updated`,K(e.lastUpdated)]].map(([e,t])=>`<div><b>${a(e)}</b>${a(t)}</div>`).join(``):``}function Ge(e,t,n){return`<div class="hb-side hb-side--${e}">
    <div class="hb-side-name hb-side-name--mark" title="${a(n?.full??``)}">${h(e,{size:`md`})||a(n?.name??e.toUpperCase())}</div>
    <p class="hbs-side-short">${a(t?.short??t?.position??`No position reported yet.`)}</p>
    ${t?.short?`<details class="hbs-more hbs-more--sm"><summary>Full position</summary>
      <p class="hb-side-position">${a(t.position)}</p>
      ${t?.date?`<p class="hb-side-source">Reported ${a(K(t.date))}${t.sources?.length?` · ${q(t.sources)}`:``}</p>`:``}
    </details>`:``}
  </div>`}function Ke(e){let t=e.issues??[];G(`hbIssues`).innerHTML=t.map(t=>`
    <article class="hbs-issue" id="issue-${a(t.id)}" data-gap="${a(t.gap??``)}" data-unit="issues:${a(t.id)}">
      <button type="button" class="hbs-issue-btn" aria-expanded="false" aria-controls="issue-${a(t.id)}-b">
        <span class="hbs-issue-t">${X(t.id)}${a(t.title)}${Z(`issues:${t.id}`)}</span>
        ${t.tiedToCap?`<span class="hbs-capflag">MLB: tied to a cap</span>`:`<span></span>`}
        ${t.gap?`<span class="hbs-pill hbs-g-${a(t.gap)}">${a(Y[t.gap]??t.gap)}</span>`:`<span></span>`}
        <span class="hbs-issue-s">${a(t.summary??``)}</span>
      </button>
      <div class="hbs-issue-b" id="issue-${a(t.id)}-b" hidden>
        <div class="hb-sides">
          ${Ge(`mlb`,t.mlb,e.parties?.mlb)}
          ${Ge(`mlbpa`,t.mlbpa,e.parties?.mlbpa)}
        </div>
        <div class="hb-issue-args" data-issue="${a(t.id)}"></div>
      </div>
    </article>`).join(``);let n=[...new Set(t.map(e=>e.gap).filter(Boolean))],r=[`apart`,`partial`,`overlap`,`agreed`];G(`hbIssueFilter`).innerHTML=[[`all`,`All`],...r.filter(e=>n.includes(e)).map(e=>[e,Y[e]])].map(([e,t])=>`<button type="button" class="hbs-chip" data-filter="${e}" aria-pressed="${e===`all`}">${a(t)}</button>`).join(``),G(`hbIssueFilter`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-filter]`);t&&(G(`hbIssueFilter`).querySelectorAll(`[data-filter]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===t))),document.querySelectorAll(`.hbs-issue`).forEach(e=>{e.hidden=t.dataset.filter!==`all`&&e.dataset.gap!==t.dataset.filter}))}),document.querySelectorAll(`[data-sort]`).forEach(e=>e.addEventListener(`click`,()=>{document.querySelectorAll(`[data-sort]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e)));let n=t.map(e=>e.id);(e.dataset.sort===`gap`?[...t].sort((e,t)=>r.indexOf(e.gap)-r.indexOf(t.gap)||n.indexOf(e.id)-n.indexOf(t.id)):t).forEach(e=>G(`hbIssues`).appendChild(G(`issue-${e.id}`)))})),G(`hbIssues`).addEventListener(`click`,e=>{let t=e.target.closest(`.hbs-issue-btn`);t&&qe(t.closest(`.hbs-issue`),t.getAttribute(`aria-expanded`)!==`true`)}),G(`hbRailIssues`).innerHTML=t.map(e=>`<li><a href="#issue-${a(e.id)}">${X(e.id)}<span>${a(Ue(e))}</span></a></li>`).join(``)}function qe(e,t=!0){e&&(e.querySelector(`.hbs-issue-btn`).setAttribute(`aria-expanded`,String(t)),e.querySelector(`.hbs-issue-b`).hidden=!t,t&&e.dispatchEvent(new CustomEvent(`hb:read`,{bubbles:!0,detail:e.dataset.unit})))}function Je(e){let t=f(e),n=new Date,r=(e.ripple?.stages??[]).filter(e=>new Date(`${e.date}T00:00:00-05:00`)>n),i=(e.timeline??[]).filter(e=>e.key&&!e.off&&new Date(`${e.date}T12:00:00`)>n),o=r.length?r.map(e=>[e.title,e.label]):i.slice(0,3).map(e=>[e.title,K(e.date,{year:!1})]),s=`
    ${t?`<div class="hbs-card hbs-clockcard"><div class="hb-clock" data-clock role="timer"></div></div>`:``}
    ${o.length?`<div class="hbs-card"><h3 class="hbs-card-h">Next pressure points</h3>${o.map(([e,t])=>`<div class="hbs-row"><span>${a(e)}</span><span>${a(t)}</span></div>`).join(``)}</div>`:``}
    <div class="hbs-card"><h3 class="hbs-card-h">Where the issues stand</h3><div class="hbs-ls">${(e.issues??[]).map(e=>`
      <a href="#issue-${a(e.id)}">${X(e.id)}<span>${a(Ue(e))}</span><em class="hbs-g-${a(e.gap??``)}">${a(Y[e.gap]??``)}</em></a>`).join(``)}</div></div>`;G(`hbGlance`).innerHTML=s,G(`hbGlanceTop`).innerHTML=s}var Ye=null;function Xe(e){let t=document.querySelectorAll(`[data-clock]`);if(!t.length)return;let n=new Date(e.status.since),r=`${e.status.code===`lockout`?`Lockout`:`CBA expired`} since ${n.toLocaleString(`en-US`,{dateStyle:`medium`,timeStyle:`short`,timeZone:`America/New_York`})} ET`,i=()=>{let n=f(e);if(!n)return;let i=`${n.days}<small>d</small> ${J(n.h)}<small>h</small> ${J(n.m)}<small>m</small> ${J(n.s)}<small>s</small>`,o=n.started?`<span class="hb-clock-label">${a(n.label)}</span><span class="hbs-day">Day ${n.days+1}</span><span class="hb-clock-time">${i}</span>`:`<span class="hb-clock-label">${a(n.label)} begins in</span><span class="hb-clock-time">${i}</span>`;t.forEach(e=>{e.innerHTML=o,e.setAttribute(`aria-label`,r)})};i(),clearInterval(Ye),Ye=setInterval(i,1e3)}var Ze=[`Jan.`,`Feb.`,`March`,`April`,`May`,`June`,`July`,`Aug.`,`Sept.`,`Oct.`,`Nov.`,`Dec.`],Qe=e=>`${Ze[Number(e.slice(5,7))-1]} ${Number(e.slice(8,10))}`,$e=e=>{if(e.short??e.banner)return e.short??e.banner;let t=e.title.split(/[;:]/)[0].trim();if(t.length<=26)return t;let n=``;for(let e of t.split(` `)){if(`${n} ${e}`.trim().length>24)break;n=`${n} ${e}`.trim()}return`${n}…`},Q=104,et=60;function tt(e){let t=G(`hbTimeline`),r=u(),i=[...e.timeline??[]].sort((e,t)=>e.date.localeCompare(t.date));if(!i.length)return;let o=``,s=i.map((e,t)=>{let n=et+t*Q,i=e.date.slice(0,4),s=i===o?``:`<span class="hbs-ty" style="left:${n}px">${a(i)}</span>`;return o=i,`${s}<button type="button" class="hbs-dot ${[e.date>r?`up`:``,/lockout/i.test(e.title)?`key`:``,e.off?`off`:``].filter(Boolean).join(` `)}" style="left:${n}px" data-k="${t}" aria-pressed="false" aria-label="${a(`${K(e.date)}: ${e.title}`)}"><i></i></button>
      <span class="hbs-dl" style="left:${n}px"><b>${a(Qe(e.date))}</b>${a($e(e))}${e.note?` (${a(e.note.toLowerCase())})`:``}</span>`}).join(``),c=i.reduce((e,t,n)=>t.date<=r?n:e,0),l=et+(c+.5)*Q;t.innerHTML=`
    <div class="hbs-tl">
      <button type="button" class="hbs-tl-arrow" data-dir="-1" aria-label="Scroll timeline back">‹</button>
      <div class="hbs-tl-scroll">
        <div class="hbs-tl-track" style="width:${120+(i.length-1)*Q}px">
          ${c<i.length-1?`<span class="hbs-tl-now" style="left:${l}px">Today</span>`:``}
          ${s}
        </div>
      </div>
      <button type="button" class="hbs-tl-arrow" data-dir="1" aria-label="Scroll timeline forward">›</button>
    </div>
    <div class="hbs-tl-detail" aria-live="polite"></div>`;let d=t.querySelector(`.hbs-tl-scroll`),f=t.querySelector(`.hbs-tl-detail`),p=[...t.querySelectorAll(`.hbs-dot`)],m=[...t.querySelectorAll(`.hbs-tl-arrow`)],h=(e,t)=>{let n=e.offsetLeft-d.clientWidth/2;d.scrollTo({left:n,behavior:t&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches?`smooth`:`auto`})},g=(e,{smooth:t=!0,focus:o=!1}={})=>{let s=i[e];p.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(n===e)));let c=s.note?` <span class="hb-event-tag hb-event-tag--note">${a(s.note)}</span>`:s.date>r?` <span class="hb-event-tag">Upcoming</span>`:``;f.innerHTML=`<div class="hbs-tl-dnav"><time>${a(K(s.date))}</time><span>${e+1} of ${i.length}</span></div>
      <b>${a(s.title)}${c}</b>${s.detail?`<p>${a(s.detail)}</p>`:``}${s.source&&n(s.source.url)?`<a href="${a(n(s.source.url))}" target="_blank" rel="noopener">${a(s.source.label)}</a>`:``}`,h(p[e],t),o&&p[e].focus({preventScroll:!0})},_=()=>{let e=d.scrollWidth-d.clientWidth;m[0].disabled=d.scrollLeft<=2,m[1].disabled=d.scrollLeft>=e-2,t.querySelector(`.hbs-tl`).classList.toggle(`at-start`,m[0].disabled),t.querySelector(`.hbs-tl`).classList.toggle(`at-end`,m[1].disabled)};p.forEach((e,t)=>{e.addEventListener(`click`,()=>g(t)),e.addEventListener(`keydown`,e=>{let n={ArrowRight:1,ArrowLeft:-1,Home:-i.length,End:i.length}[e.key];n!=null&&(e.preventDefault(),g(Math.min(i.length-1,Math.max(0,t+n)),{focus:!0}))})}),m.forEach(e=>e.addEventListener(`click`,()=>{d.scrollBy({left:Number(e.dataset.dir)*d.clientWidth*.8,behavior:`smooth`})})),d.addEventListener(`scroll`,_,{passive:!0}),new ResizeObserver(_).observe(d);let v=!1,y=()=>{!v&&d.clientWidth&&(v=!0,g(c,{smooth:!1}),_())};y(),new ResizeObserver(y).observe(d)}function nt(e){let t=e.refs??{};G(`hbExplainer`).innerHTML=(e.explainer??[]).map((e,n)=>{let r=q((e.sources??[]).map(e=>t[e]).filter(Boolean));return`
    <details class="hb-faq" data-unit="basics:faq${n}">
      <summary>${a(e.q)}${Z(`basics:faq${n}`)}</summary>
      <p>${a(e.a)}</p>
      ${r?`<p class="hb-faq-src">Source: ${r}</p>`:``}
    </details>`}).join(``),G(`hbFaqFilter`)?.addEventListener(`input`,e=>{let t=e.target.value.trim().toLowerCase();G(`hbExplainer`).querySelectorAll(`.hb-faq`).forEach(e=>{e.hidden=!(!t||e.textContent.toLowerCase().includes(t))})})}function rt(e){document.querySelectorAll(`[data-think]`).forEach(t=>{let n=e.think?.[t.dataset.think];n&&(t.innerHTML=`<b>Consider This:</b><span>${a(n)}</span>`,t.hidden=!1)});let t=e.issues??[],n=t.filter(e=>e.gap===`apart`).length,r=f(e),i={now:r?.started?`Day ${r.days+1} of the ${r.label===`Lockout`?`lockout`:`stoppage`}. ${e.status?.nextSession?`Next session: ${e.status.nextSession.charAt(0).toLowerCase()+e.status.nextSession.slice(1)}.`:``}`:e.status?.headline??``,issues:`${t.length} issues: ${n} apart, ${t.length-n} with some movement. Plus who's saying what.`,numbers:`Payrolls against the proposed cap and floor, when fans can expect a title, what players make, and the 50-50 question.`,stakes:`When pressure builds, every work stoppage since 1972, and how past fights compare with this one.`,basics:`How a player's pay works, and ${e.explainer?.length??0} plain-English answers.`,lawmakers:`What elected officials are saying, and what they could actually do about it.`,take:`${e.take?.length??0} statements, where your answers lean, and the case you may not have heard.`,timeline:`${e.timeline?.length??0} moments from the 2021 lockout to what's next.`};document.querySelectorAll(`[data-sub]`).forEach(e=>{e.textContent=i[e.dataset.sub]??``})}var it=`https://platform.twitter.com/widgets.js`;function $(){if(document.querySelector(`script[src="${it}"]`))return;let e=document.createElement(`script`);e.src=it,e.async=!0,e.charset=`utf-8`,document.head.append(e)}function at(e,t){let r=n(e.url);return`
    <h3 class="hx-subhead">Watch: ${a(e.title)}</h3>
    ${e.blurb?`<p class="hb-section-sub">${a(e.blurb)}</p>`:``}
    <div class="hb-video-embed">
      <blockquote class="twitter-tweet" data-dnt="true" data-theme="${t}" data-align="center">
        <p>${a(e.title)}</p>
        &mdash; ${a(e.author)} (@${a(e.handle)})
        <a href="${a(r)}">${a(K(e.date))}</a>
      </blockquote>
    </div>
    <p class="hb-video-credit">Video posted by <a href="${a(r)}" target="_blank" rel="noopener">${a(e.author)} on X</a>${e.length?` (${a(e.length)})`:``}.${e.note?` ${a(e.note)}`:``}</p>`}function ot(e){let t=[`light`,`city-connect`].includes(document.documentElement.dataset.theme)?`light`:`dark`,r=[];if(document.querySelectorAll(`[data-video-section]`).forEach(i=>{let a=(e.videos??[]).filter(e=>e.section===i.dataset.videoSection&&/^\d+$/.test(e.tweetId??``)&&n(e.url));a.length&&(i.innerHTML=a.map(e=>at(e,t)).join(``),i.hidden=!1,r.push(i))}),!r.length)return;if(!(`IntersectionObserver`in window)){$();return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(i.disconnect(),$())},{rootMargin:`600px 0px`});r.forEach(e=>i.observe(e))}function st(e){let t=(Date.now()-new Date(`${e.lastUpdated}T12:00:00`))/864e5,n=[`talks`,`expired`,`lockout`,`tentative`].includes(e.status?.code);G(`hbFootnote`).innerHTML=`Positions are summarized as each side stated or proposed them, with sources; Fanbase doesn't take a side. Last updated ${a(K(e.lastUpdated))}.`+(n&&t>Ve?` <strong>This summary may be out of date: check the news for the latest.</strong>`:``)}async function ct(t){let a=G(`hbNews`);try{let l=[...(await fetch(`/fanbase/feeds.json`).then(e=>e.json())).filter(e=>e.teamId===0&&!e.teamFeed),...t.newsSources??[]],u=await Promise.allSettled(l.map(async e=>({source:e,data:await c(e)}))),d=new Set,f=[];for(let t of u)if(t.status===`fulfilled`)for(let a of t.value.data.items??[]){let{title:o,sourceName:s}=e(t.value.source,a.title),c=n(a.link);c&&!d.has(c)&&ze.test(`${o} ${i(a.description??``)}`)&&(d.add(c),f.push({title:o,link:c,pubDate:a.pubDate,sourceName:s,thumbnail:r(a)}))}a.innerHTML=f.length?s(f,Be).map(o).join(``):`<span class="sidebar-msg">No labor stories in the feeds right now.</span>`}catch{a.innerHTML=`<span class="sidebar-msg">News is unavailable right now.</span>`}}async function lt(){let e;try{e=await d()}catch{G(`hbStatus`).innerHTML=`<span class="sidebar-msg">Hardball is unavailable right now.</span>`,P();return}let t=[We,Ke,Je,nt,rt,ot,st,Ce,De,Le];for(let n of t)try{n(e)}catch(e){console.error(`Hardball:`,n.name,e)}f(e)&&Xe(e);let n=P();try{tt(e)}catch(e){console.error(`Hardball: timeline`,e)}n.reveal(location.hash),ct(e)}lt();