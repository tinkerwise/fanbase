import{G as e,N as t,rt as n,s as r,t as i}from"./utils.0y7frSlL.js";import"./theme.COGrAV7o.js";import{t as a}from"./teamPicker.BvjRmdWK.js";import{c as o}from"./frontOfficeData.D16V5Vpn.js";import{t as s}from"./collapsibleSections.xsU3q8ja.js";import{n as c,r as l,t as u}from"./franchiseHistory.Dxy60hgI.js";var d=new Date().getFullYear();function f(e,n){let r=i(`hiLogo`);r&&(r.src=t(e.id,56),r.alt=`${e.name} logo`);let a=[e.div,n?.ballpark].filter(Boolean).join(` · `);a&&(i(`hiMeta`).textContent=a)}function p(e){let t=i(`hiGlance`),n=u[e.id];if(!n){t.innerHTML=`<span class="sidebar-msg">Franchise history isn't available yet.</span>`;return}let a=n.homes[0][0],o=n.homes[n.homes.length-1],s=d+1-a,c=n.titles[n.titles.length-1],l=[[n.titles.length,n.titles.length===1?`World Series title`:`World Series titles`],[a,`First season`],[d+1-o[0],`Seasons as the ${o[1].replace(/ \(.+\)$/,``)}`],[c??`—`,c?`Last title`:`Still chasing the first title`]],f=n.homes.map(([e,t],r)=>{let i=n.homes[r+1]?.[0]??d+1;return{year:e,name:t,end:i,pct:(i-e)/s*100}});t.innerHTML=`
    <div class="hi-stats">${l.map(([e,t])=>`<div class="hi-stat"><span class="hi-stat-num">${r(e)}</span><span class="hi-stat-label">${r(t)}</span></div>`).join(``)}</div>
    <h3 class="hi-subhead">Every home</h3>
    <div class="hi-homes" role="img" aria-label="${r(f.map(e=>`${e.name}, ${e.year}–${e.end===d+1?`today`:e.end-1}`).join(`; `))}">
      ${f.map((e,t)=>`<span class="hi-home hi-home--${t===f.length-1?`now`:`past`}" style="flex-basis:${e.pct.toFixed(2)}%" title="${r(e.name)}"></span>`).join(``)}
    </div>
    <ol class="hi-home-list">${f.map(e=>`<li><span class="hi-home-years">${e.year}–${e.end===d+1?`today`:e.end-1}</span> ${r(e.name)}</li>`).join(``)}</ol>
    ${n.titles.length?`<h3 class="hi-subhead">Championship years</h3>
    <ul class="hi-titles">${[...n.titles].reverse().map(e=>`<li class="hi-title">${e}</li>`).join(``)}</ul>`:``}`}function m(e){let t=i(`foRecord`),n=e?.eraRecord??[];if(!n.length){t.innerHTML=`<span class="sidebar-msg">Season records aren't available yet.</span>`;return}i(`hiSeasonsNote`).textContent=`last ${n.length} seasons`;let a=e=>e.w+e.l?e.w/(e.w+e.l):0;t.innerHTML=`<div class="hi-bars" role="img" aria-label="Wins by season">${n.map(e=>{let t=Math.max(4,Math.round((a(e)-.25)/.5*100)),n=!/missed/i.test(e.note??``);return`<div class="hi-bar-col" title="${r(`${e.year}: ${e.w}–${e.l}, ${e.finish}`)}">
      <span class="hi-bar-val">${r(e.w)}</span>
      <span class="hi-bar${a(e)>=.5?` hi-bar--win`:``}${n?` hi-bar--october`:``}" style="height:${Math.min(100,t)}%"></span>
      <span class="hi-bar-year">'${String(e.year).slice(2)}</span>
    </div>`}).join(``)}<span class="hi-bars-500" aria-hidden="true">.500</span></div>
    <p class="hi-legend"><span class="hi-key hi-key--win"></span> Winning season <span class="hi-key hi-key--october"></span> Made the postseason</p>
    <div class="fo-table-wrap"><table class="fo-record">
      <thead><tr><th scope="col">Year</th><th scope="col" class="fo-num">W</th><th scope="col" class="fo-num">L</th><th scope="col" class="fo-num">Pct</th><th scope="col">Finish</th><th scope="col">Postseason</th></tr></thead>
      <tbody>${[...n].reverse().map(e=>`<tr>
      <th scope="row">${r(e.year)}</th>
      <td class="fo-num${e.w>e.l?` fo-win`:``}">${r(e.w)}</td>
      <td class="fo-num">${r(e.l)}</td>
      <td class="fo-num">${r(e.pct)}</td>
      <td>${r(e.finish)}</td>
      <td class="fo-record-note">${r(e.note)}</td>
    </tr>`).join(``)}</tbody>
    </table></div>`}function h(e){let a=i(`hiOctober`),o=e=>`<div class="event-history-item">
    <span class="event-history-year">${e.year}</span>
    <div class="event-history-body">
      <div class="event-history-result">${r(e.result)}</div>
      ${e.mvp?`<div class="event-history-meta">WS MVP: ${r(e.mvp)}</div>`:``}
    </div>
  </div>`,s=i=>`<div class="event-history-item${i.winner===e.id||i.loser===e.id?` hi-ws--mine`:``}">
      <span class="event-history-year">${i.year}</span>
      ${n[i.winner]?`<img class="hi-ws-logo" src="${t(i.winner,22)}" alt="" width="22" height="22" loading="lazy">`:``}
      <div class="event-history-body">
        <div class="event-history-result">${r(i.result)}</div>
        <div class="event-history-meta">WS MVP: ${r(i.mvp)}</div>
      </div>
    </div>`,u=c[e.id];a.innerHTML=`${u?`<div class="roster-group-label">${r(e.name)} in October</div>${u.map(o).join(``)}`:``}
    <div class="roster-group-label">Recent World Series</div>
    ${l.map(s).join(``)}`}function g(e){let t=i(`foDrafts`),n=(e?.recentDraftClasses??[]).filter(e=>e.picks?.length);t.innerHTML=n.length?`<div class="fo-drafts">${[...n].reverse().map(e=>`
    <div class="fo-draft-class">
      <span class="fo-draft-year">${r(e.year)}</span>
      ${e.picks.map(e=>`<div class="fo-draft-pick">
        <span class="fo-draft-slot">Rd ${r(e.round)} · #${r(e.overall)}</span>
        <span class="fo-draft-name">${r(e.name)} <span class="fo-draft-pos">${r(e.pos)}</span></span>
        <span class="fo-draft-status">${r(e.status)}</span>
      </div>`).join(``)}
    </div>`).join(``)}</div>`:`<span class="sidebar-msg">Draft history isn't available yet.</span>`}var _=s({key:`fb_hi_collapsed`,toggleId:`hiToggleAll`});a()&&(p(e),h(e),o(e.id).then(t=>{f(e,t),m(t),g(t),location.hash.startsWith(`#hi-`)&&_.reveal(location.hash)}));