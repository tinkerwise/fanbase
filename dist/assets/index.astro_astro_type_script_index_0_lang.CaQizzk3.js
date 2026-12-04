import{F as e,L as t,N as n,_ as r,et as i,s as a,t as o,tt as s}from"./utils.DaJInyY3.js";import"./theme.CU5GnKc5.js";import"./teamPicker.DtDYhMcX.js";import{a as c,l,n as u,o as d,r as f,s as p}from"./frontOfficeData.mslbW3uQ.js";import{t as m}from"./collapsibleSections.xsU3q8ja.js";var h=[`AL East`,`AL Central`,`AL West`,`NL East`,`NL Central`,`NL West`],g=[[`Top exec`,e=>e.president],[`GM`,e=>e.gm],[`Manager`,e=>e.manager]];function _(e){return e?e.vacant?`<span class="fo-dir-vacant">Vacant</span>`:a(e.name):`<span class="fo-dir-empty">—</span>`}function v(e,t){return e?`<li class="fo-lead">
    <span class="fo-lead-title">${a(e.title||t)}</span>
    <span class="fo-lead-name${e.vacant?` fo-dir-vacant`:``}">${e.vacant?`Vacant`:a(e.name)}</span>
    ${e.since?`<span class="fo-lead-since">since ${a(e.since)}</span>`:``}
  </li>`:``}function y(e,t,n){return`<div class="fo-tier">
    <span class="fo-tier-num" aria-hidden="true">${e}</span>
    <div class="fo-tier-body">
      <span class="fo-tier-label">${t}</span>
      <ul class="fo-tier-list">${n}</ul>
    </div>
  </div>`}function b(e,t){let n=u(t),r=[n.president,n.combined?null:n.gm].filter(Boolean),o=new Set([n.president,n.gm,n.manager]),s=(t?.brass??[]).filter(e=>!o.has(e));return`${y(1,`Ownership`,n.owner?v(n.owner,`Owner`):`<li class="fo-lead fo-dir-empty">Not listed</li>`)}
    ${y(2,`Baseball operations`,r.length||s.length?[...r,...s].map(e=>v(e)).join(``):`<li class="fo-lead fo-dir-empty">Not listed</li>`)}
    ${y(3,`Manager &amp; coaching staff`,`${v(n.manager,`Manager`)}<li class="fo-lead-coaches" data-coaches="${e.id}"><span class="sidebar-msg">Loading coaches…</span></li>`)}
    <a class="fo-club-link" href="${a(i(e.id,`front-office/`))}">Full ${a(e.name)} front office →</a>`}async function x(e){let t=e.querySelector(`[data-coaches]`);if(!t||t.dataset.filled)return;t.dataset.filled=`1`;let n=(await d(Number(t.dataset.coaches))).slice(0,6);t.innerHTML=n.length?`<ul class="fo-coach-list">${n.map(e=>`<li><span class="fo-lead-title">${a(e.job)}</span> ${a(e.name)}</li>`).join(``)}</ul>`:`<span class="sidebar-msg">Coaching staff not listed.</span>`}async function S(){let e=o(`foDirectory`),r=await c();e.innerHTML=`<div class="fo-directory">${h.map(e=>`<div class="fo-dir-div">
      <h3 class="fo-dir-div-title">${e}</h3>
      ${Object.values(s).filter(t=>t.div===e).sort((e,t)=>e.name.localeCompare(t.name)).map(e=>{let i=u(r[e.id]);return`<details class="fo-club${e.id===t?` fo-dir-row--mine`:``}">
          <summary class="fo-dir-row">
            <img class="fo-dir-logo" src="${n(e.id,24)}" alt="" width="24" height="24" loading="lazy">
            <span class="fo-dir-team">${a(e.name)}</span>
            <span class="fo-dir-people">${g.map(([e,t])=>`<span class="fo-dir-person"><span class="fo-dir-role">${e}</span> ${_(t(i))}</span>`).join(``)}</span>
            <svg class="fo-club-chevron" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </summary>
          <div class="fo-club-body">${b(e,r[e.id])}</div>
        </details>`}).join(``)}
    </div>`).join(``)}</div>`,e.querySelectorAll(`details.fo-club`).forEach(e=>e.addEventListener(`toggle`,()=>{e.open&&x(e)}))}var C=[];function w(e){return[e.toTeam,e.fromTeam].map(e=>s[e?.id]).filter(Boolean)}function T(){let e=o(`foLeagueTx`),t=o(`foTxFilter`).value,r=(t?C.filter(e=>w(e).some(e=>String(e.id)===t)):C).slice(0,50);e.innerHTML=r.length?`<div class="txn-list fo-league-tx">${r.map(e=>{let t=w(e)[0],r=f(e),i=new Date(e.date||e.effectiveDate).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`});return`<div class="txn-item">
      <span class="txn-date">${a(i)}</span>
      ${t?`<img class="fo-tx-logo" src="${n(t.id,18)}" alt="${a(t.abbr)}" title="${a(t.name)}" width="18" height="18" loading="lazy">`:``}
      <span class="fo-tx-type fo-tx-type--${r.cls}">${r.label}</span>
      <span class="txn-desc">${a(e.description??`Transaction`)}</span>
    </div>`}).join(``)}</div>`:`<span class="sidebar-msg">No transactions in the last 14 days.</span>`}async function E(){let t=new Date;t.setDate(t.getDate()-14);try{let n=await fetch(`${e}/transactions?sportId=1&startDate=${t.toISOString().slice(0,10)}&endDate=${r(0)}`).then(e=>e.json()),i=new Set;C=l((n.transactions??[]).filter(e=>{let t=`${e.date}|${e.description}`;return!w(e).length||i.has(t)?!1:(i.add(t),!0)})),T()}catch{o(`foLeagueTx`).innerHTML=`<span class="sidebar-msg">Transactions unavailable. Try refreshing.</span>`}}m({key:`fb_fo_league_collapsed`,toggleId:`foLeagueToggleAll`}),o(`foTxFilter`).addEventListener(`change`,T),S(),E(),p(o(`foExecNews`),`MLB "general manager" OR "president of baseball operations" hired OR fired OR named`,12);