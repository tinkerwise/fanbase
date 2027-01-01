import{I as e,N as t,P as n,R as r,_ as i,nt as a,rt as o,s,t as c}from"./utils.Bji6K3Hc.js";import"./theme.CvWjAJmp.js";import"./teamPicker.BgdAv_rC.js";import{a as l,l as u,n as d,o as f,r as p,s as m}from"./frontOfficeData.Dy00NfVy.js";import{t as h}from"./collapsibleSections.xsU3q8ja.js";var g=[`AL East`,`AL Central`,`AL West`,`NL East`,`NL Central`,`NL West`],_=[[`Top exec`,e=>e.president],[`GM`,e=>e.gm],[`Manager`,e=>e.manager]];function v(e){return e?e.vacant?`<span class="fo-dir-vacant">Vacant</span>`:s(e.name):`<span class="fo-dir-empty">—</span>`}function y(e,t){return e?`<li class="fo-lead">
    <span class="fo-lead-title">${s(e.title||t)}</span>
    <span class="fo-lead-name${e.vacant?` fo-dir-vacant`:``}">${e.vacant?`Vacant`:s(e.name)}</span>
    ${e.since?`<span class="fo-lead-since">since ${s(e.since)}</span>`:``}
  </li>`:``}function b(e,t,n){return`<div class="fo-tier">
    <span class="fo-tier-num" aria-hidden="true">${e}</span>
    <div class="fo-tier-body">
      <span class="fo-tier-label">${t}</span>
      <ul class="fo-tier-list">${n}</ul>
    </div>
  </div>`}function x(e,t){let n=d(t),r=[n.president,n.combined?null:n.gm].filter(Boolean),i=new Set([n.president,n.gm,n.manager]),o=(t?.brass??[]).filter(e=>!i.has(e));return`${b(1,`Ownership`,n.owner?y(n.owner,`Owner`):`<li class="fo-lead fo-dir-empty">Not listed</li>`)}
    ${b(2,`Baseball operations`,r.length||o.length?[...r,...o].map(e=>y(e)).join(``):`<li class="fo-lead fo-dir-empty">Not listed</li>`)}
    ${b(3,`Manager &amp; coaching staff`,`${y(n.manager,`Manager`)}<li class="fo-lead-coaches" data-coaches="${e.id}"><span class="sidebar-msg">Loading coaches…</span></li>`)}
    <a class="fo-club-link" href="${s(a(e.id,`front-office/`))}">Full ${s(e.name)} front office →</a>`}async function S(e){let t=e.querySelector(`[data-coaches]`);if(!t||t.dataset.filled)return;t.dataset.filled=`1`;let n=(await f(Number(t.dataset.coaches))).slice(0,6);t.innerHTML=n.length?`<ul class="fo-coach-list">${n.map(e=>`<li><span class="fo-lead-title">${s(e.job)}</span> ${s(e.name)}</li>`).join(``)}</ul>`:`<span class="sidebar-msg">Coaching staff not listed.</span>`}async function C(){let e=c(`foDirectory`),n=await l();e.innerHTML=`<div class="fo-directory">${g.map(e=>`<div class="fo-dir-div">
      <h3 class="fo-dir-div-title">${e}</h3>
      ${Object.values(o).filter(t=>t.div===e).sort((e,t)=>e.name.localeCompare(t.name)).map(e=>{let i=d(n[e.id]);return`<details class="fo-club${e.id===r?` fo-dir-row--mine`:``}">
          <summary class="fo-dir-row">
            <img class="fo-dir-logo" src="${t(e.id,24)}" alt="" width="24" height="24" loading="lazy">
            <span class="fo-dir-team">${s(e.name)}</span>
            <span class="fo-dir-people">${_.map(([e,t])=>`<span class="fo-dir-person"><span class="fo-dir-role">${e}</span> ${v(t(i))}</span>`).join(``)}</span>
            <svg class="fo-club-chevron" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </summary>
          <div class="fo-club-body">${x(e,n[e.id])}</div>
        </details>`}).join(``)}
    </div>`).join(``)}</div>`,e.querySelectorAll(`details.fo-club`).forEach(e=>e.addEventListener(`toggle`,()=>{e.open&&S(e)}))}var w=[];function T(e){return[e.toTeam,e.fromTeam].map(e=>o[e?.id]).filter(Boolean)}function E(){let e=c(`foLeagueTx`),n=c(`foTxFilter`).value,r=(n?w.filter(e=>T(e).some(e=>String(e.id)===n)):w).slice(0,50);e.innerHTML=r.length?`<div class="txn-list fo-league-tx">${r.map(e=>{let n=T(e)[0],r=p(e),i=new Date(e.date||e.effectiveDate).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`});return`<div class="txn-item">
      <span class="txn-date">${s(i)}</span>
      ${n?`<img class="fo-tx-logo" src="${t(n.id,18)}" alt="${s(n.abbr)}" title="${s(n.name)}" width="18" height="18" loading="lazy">`:``}
      <span class="fo-tx-type fo-tx-type--${r.cls}">${r.label}</span>
      <span class="txn-desc">${s(e.description??`Transaction`)}</span>
    </div>`}).join(``)}</div>`:`<span class="sidebar-msg">No transactions in the last 14 days.</span>`}async function D(){let t=new Date;t.setDate(t.getDate()-14);try{let r=await n(`${e}/transactions?sportId=1&startDate=${t.toISOString().slice(0,10)}&endDate=${i(0)}`).then(e=>e.json()),a=new Set;w=u((r.transactions??[]).filter(e=>{let t=`${e.date}|${e.description}`;return!T(e).length||a.has(t)?!1:(a.add(t),!0)})),E()}catch{c(`foLeagueTx`).innerHTML=`<span class="sidebar-msg">Transactions unavailable. Try refreshing.</span>`}}h({key:`fb_fo_league_collapsed`,toggleId:`foLeagueToggleAll`}),c(`foTxFilter`).addEventListener(`change`,E),C(),D(),m(c(`foExecNews`),`MLB "general manager" OR "president of baseball operations" hired OR fired OR named`,12);