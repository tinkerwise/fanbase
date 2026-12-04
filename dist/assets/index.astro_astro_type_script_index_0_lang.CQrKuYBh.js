import{N as e,U as t,s as n,t as r,tt as i}from"./utils.DaJInyY3.js";import"./theme.CU5GnKc5.js";import{t as a}from"./teamPicker.DtDYhMcX.js";import{c as o}from"./frontOfficeData.mslbW3uQ.js";import{t as s}from"./collapsibleSections.xsU3q8ja.js";import{n as c,r as l,t as u}from"./franchiseHistory.Dxy60hgI.js";var d=new Date().getFullYear();function f(t,n){let i=r(`hiLogo`);i&&(i.src=e(t.id,56),i.alt=`${t.name} logo`);let a=[t.div,n?.ballpark].filter(Boolean).join(` · `);a&&(r(`hiMeta`).textContent=a)}function p(e){let t=r(`hiGlance`),i=u[e.id];if(!i){t.innerHTML=`<span class="sidebar-msg">Franchise history isn't available yet.</span>`;return}let a=i.homes[0][0],o=i.homes[i.homes.length-1],s=d+1-a,c=i.titles[i.titles.length-1],l=[[i.titles.length,i.titles.length===1?`World Series title`:`World Series titles`],[a,`First season`],[d+1-o[0],`Seasons as the ${o[1].replace(/ \(.+\)$/,``)}`],[c??`—`,c?`Last title`:`Still chasing the first title`]],f=i.homes.map(([e,t],n)=>{let r=i.homes[n+1]?.[0]??d+1;return{year:e,name:t,end:r,pct:(r-e)/s*100}});t.innerHTML=`
    <div class="hi-stats">${l.map(([e,t])=>`<div class="hi-stat"><span class="hi-stat-num">${n(e)}</span><span class="hi-stat-label">${n(t)}</span></div>`).join(``)}</div>
    <h3 class="hi-subhead">Every home</h3>
    <div class="hi-homes" role="img" aria-label="${n(f.map(e=>`${e.name}, ${e.year}–${e.end===d+1?`today`:e.end-1}`).join(`; `))}">
      ${f.map((e,t)=>`<span class="hi-home hi-home--${t===f.length-1?`now`:`past`}" style="flex-basis:${e.pct.toFixed(2)}%" title="${n(e.name)}"></span>`).join(``)}
    </div>
    <ol class="hi-home-list">${f.map(e=>`<li><span class="hi-home-years">${e.year}–${e.end===d+1?`today`:e.end-1}</span> ${n(e.name)}</li>`).join(``)}</ol>
    ${i.titles.length?`<h3 class="hi-subhead">Championship years</h3>
    <ul class="hi-titles">${[...i.titles].reverse().map(e=>`<li class="hi-title">${e}</li>`).join(``)}</ul>`:``}`}function m(e){let t=r(`foRecord`),i=e?.eraRecord??[];if(!i.length){t.innerHTML=`<span class="sidebar-msg">Season records aren't available yet.</span>`;return}r(`hiSeasonsNote`).textContent=`last ${i.length} seasons`;let a=e=>e.w+e.l?e.w/(e.w+e.l):0;t.innerHTML=`<div class="hi-bars" role="img" aria-label="Wins by season">${i.map(e=>{let t=Math.max(4,Math.round((a(e)-.25)/.5*100)),r=!/missed/i.test(e.note??``);return`<div class="hi-bar-col" title="${n(`${e.year}: ${e.w}–${e.l}, ${e.finish}`)}">
      <span class="hi-bar-val">${n(e.w)}</span>
      <span class="hi-bar${a(e)>=.5?` hi-bar--win`:``}${r?` hi-bar--october`:``}" style="height:${Math.min(100,t)}%"></span>
      <span class="hi-bar-year">'${String(e.year).slice(2)}</span>
    </div>`}).join(``)}<span class="hi-bars-500" aria-hidden="true">.500</span></div>
    <p class="hi-legend"><span class="hi-key hi-key--win"></span> Winning season <span class="hi-key hi-key--october"></span> Made the postseason</p>
    <div class="fo-table-wrap"><table class="fo-record">
      <thead><tr><th scope="col">Year</th><th scope="col" class="fo-num">W</th><th scope="col" class="fo-num">L</th><th scope="col" class="fo-num">Pct</th><th scope="col">Finish</th><th scope="col">Postseason</th></tr></thead>
      <tbody>${[...i].reverse().map(e=>`<tr>
      <th scope="row">${n(e.year)}</th>
      <td class="fo-num${e.w>e.l?` fo-win`:``}">${n(e.w)}</td>
      <td class="fo-num">${n(e.l)}</td>
      <td class="fo-num">${n(e.pct)}</td>
      <td>${n(e.finish)}</td>
      <td class="fo-record-note">${n(e.note)}</td>
    </tr>`).join(``)}</tbody>
    </table></div>`}function h(t){let a=r(`hiOctober`),o=e=>`<div class="event-history-item">
    <span class="event-history-year">${e.year}</span>
    <div class="event-history-body">
      <div class="event-history-result">${n(e.result)}</div>
      ${e.mvp?`<div class="event-history-meta">WS MVP: ${n(e.mvp)}</div>`:``}
    </div>
  </div>`,s=r=>`<div class="event-history-item${r.winner===t.id||r.loser===t.id?` hi-ws--mine`:``}">
      <span class="event-history-year">${r.year}</span>
      ${i[r.winner]?`<img class="hi-ws-logo" src="${e(r.winner,22)}" alt="" width="22" height="22" loading="lazy">`:``}
      <div class="event-history-body">
        <div class="event-history-result">${n(r.result)}</div>
        <div class="event-history-meta">WS MVP: ${n(r.mvp)}</div>
      </div>
    </div>`,u=c[t.id];a.innerHTML=`${u?`<div class="roster-group-label">${n(t.name)} in October</div>${u.map(o).join(``)}`:``}
    <div class="roster-group-label">Recent World Series</div>
    ${l.map(s).join(``)}`}function g(e){let t=r(`foDrafts`),i=(e?.recentDraftClasses??[]).filter(e=>e.picks?.length);t.innerHTML=i.length?`<div class="fo-drafts">${[...i].reverse().map(e=>`
    <div class="fo-draft-class">
      <span class="fo-draft-year">${n(e.year)}</span>
      ${e.picks.map(e=>`<div class="fo-draft-pick">
        <span class="fo-draft-slot">Rd ${n(e.round)} · #${n(e.overall)}</span>
        <span class="fo-draft-name">${n(e.name)} <span class="fo-draft-pos">${n(e.pos)}</span></span>
        <span class="fo-draft-status">${n(e.status)}</span>
      </div>`).join(``)}
    </div>`).join(``)}</div>`:`<span class="sidebar-msg">Draft history isn't available yet.</span>`}var _=s({key:`fb_hi_collapsed`,toggleId:`hiToggleAll`});a()&&(p(t),h(t),o(t.id).then(e=>{f(t,e),m(e),g(e),location.hash.startsWith(`#hi-`)&&_.reveal(location.hash)}));