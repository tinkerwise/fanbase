import{C as e,E as t,F as n,H as r,I as i,N as a,P as o,U as s,W as c,Z as l,_ as u,et as d,i as f,it as p,p as m,q as h,rt as g,s as _,t as v,tt as y,x as b}from"./utils.Bji6K3Hc.js";import{r as x}from"./frontOfficeData.Dy00NfVy.js";import{t as S}from"./state.CFArhtEa.js";import{a as C,i as w,o as T,s as E,t as D}from"./scores.BBC5a3LB.js";import{n as ee,t as O}from"./weather.BSBh8pN_.js";import{r as k}from"./scheduleGames.DjOffK15.js";async function A(){try{let e=await o(`${i}/standings?leagueId=103,104&season=${c}&standingsTypes=regularSeason`).then(e=>e.json());S.standings=e.records.map(e=>({divisionId:e.division.id,division:n[e.division.id]??e.division.name??String(e.division.id),teams:e.teamRecords.map(e=>({id:e.team.id,abbrev:h[e.team.id]??e.team.abbreviation??e.team.name.slice(0,3).toUpperCase(),wins:e.wins,losses:e.losses,gb:e.gamesBack===`0`?`-`:e.gamesBack,streak:e.streak?.streakCode??`-`,isOrioles:e.team.id===d()}))}));let t=S.standings.find(e=>e.teams.some(e=>e.isOrioles));S.activeDiv=t?.divisionId??S.standings[0]?.divisionId??null,j(),M()}catch{v(`standingsWrap`).innerHTML=`<span class="sidebar-msg">Standings unavailable</span>`}}function j(){let e=v(`divTabs`);e.innerHTML=S.standings.map(e=>{let t=e.division.replace(`American League `,`AL `).replace(`National League `,`NL `);return`<button class="div-tab${e.divisionId===S.activeDiv?` active`:``}"
      data-div="${e.divisionId}">${_(t)}</button>`}).join(``),e.querySelectorAll(`.div-tab`).forEach(e=>{e.addEventListener(`click`,()=>{S.activeDiv=Number(e.dataset.div),j(),M()})})}function M(){let e=S.standings.find(e=>e.divisionId===S.activeDiv);e&&(v(`standingsWrap`).innerHTML=`
    <table class="standings-table">
      <thead><tr>
        <th>Team</th><th>W</th><th>L</th><th>GB</th><th>Str</th>
      </tr></thead>
      <tbody>${e.teams.map(e=>{let t=l[e.id]?`https://www.mlb.com/${l[e.id]}`:`#`;return`<tr class="${e.isOrioles?`orioles-row`:``}">
          <td class="team-abbrev"><a href="${t}" target="_blank" rel="noopener"><img class="standings-team-logo" src="${a(e.id,14)}" alt="" width="14" height="14" loading="lazy" decoding="async">${_(e.abbrev)}</a></td>
          <td>${e.wins}</td><td>${e.losses}</td>
          <td>${_(e.gb)}</td><td>${_(e.streak)}</td>
        </tr>`}).join(``)}
      </tbody>
    </table>`)}async function N(){let e=v(`onDeckWrap`);if(y())e&&(e.innerHTML=`
      <div class="on-deck-no-team">
        <div class="on-deck-no-team-icon">⚾</div>
        <div class="on-deck-no-team-msg">Pick your team to see their schedule and upcoming games.</div>
      </div>`);else try{let t=u(0),n=u(1),r=u(14),i=d(),s=((await o(`https://statsapi.mlb.com/api/v1/schedule?sportId=1&teamId=${i}&startDate=${t}&endDate=${r}&hydrate=probablePitcher,venue`).then(e=>e.json())).dates??[]).flatMap(e=>e.games),c=t,l=s.find(e=>e.gameDate.startsWith(c)),f=l?.status?.abstractGameState===`Live`,g=e=>{let t=k(e).state;return t===`scheduled`||t===`live`},v=f?s.find(e=>!e.gameDate.startsWith(c)&&g(e)):s.find(g);if(!v){e.innerHTML=`<span class="sidebar-msg">No upcoming games</span>`;return}let y=v.teams.away,b=v.teams.home,x=b.team.id===i,S=x?y:b,C=h[S.team.id]??S.team.name.slice(0,3),w=x?C:S.team.name,T=new Date(v.gameDate),E=T.toLocaleDateString(`en-US`,{weekday:`short`,month:`short`,day:`numeric`}),D=k(v),A=D.afterGame1?`After game 1`:D.timeTBD?`Time TBD`:T.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`}),j=v.venue?.name??``;await m(v.venue?.id);let M=v.gameDate.startsWith(c),N=v.gameDate.startsWith(n),P=``;if(M||N){await O([v]);let e=ee(v);P=e?`<div class="on-deck-weather" aria-label="${_(e.condition)} ${e.temp} degrees">
            <span class="on-deck-weather-icon">${e.emoji}</span>
            <span class="on-deck-weather-temp">${e.temp}°F</span>
          </div>`:``}let F=`https://www.mlb.com/gameday/${p[y.team.id]??``}-vs-${p[b.team.id]??``}/${v.gameDate.slice(0,10).replace(/-/g,`/`)}/${v.gamePk}/preview`,I=s.filter(g).slice(0,5).map(e=>{let t=e.teams.away,n=e.teams.home,r=n.team.id===i,o=r?t:n,s=h[o.team.id]??o.team.name.slice(0,3),c=new Date(e.gameDate).toLocaleDateString(`en-US`,{weekday:`short`}),l=`https://www.mlb.com/gameday/${p[t.team.id]??``}-vs-${p[n.team.id]??``}/${e.gameDate.slice(0,10).replace(/-/g,`/`)}/${e.gamePk}/preview`;return`<a class="sched-box${e.status?.abstractGameState===`Live`?` sched-box--live`:``}" href="${l}" target="_blank" rel="noopener">
        <span class="sched-box-day">${_(c)}</span>
        <div class="sched-box-logo-wrap">
          <span class="sched-box-at">${r?`vs`:`@`}</span>
          <img class="sched-box-logo" src="${a(o.team.id,22)}" alt="${_(s)}" width="22" height="22">
        </div>
      </a>`}).join(``),L=I?`<div class="sched-row-wrap">${I}</div>`:``,R=l&&l.status?.abstractGameState!==`Final`,z=``;if(R){let e=l.teams.away,t=l.teams.home,n=p[e.team.id]??``,r=p[t.team.id]??``,i=l.gameDate.slice(0,10).replace(/-/g,`/`),a=l.status?.abstractGameState===`Live`?`live`:`preview`,o=`https://www.mlb.com/gameday/${n}-vs-${r}/${i}/${l.gamePk}/${a}`;z=`
      <div class="gameday-media-strip">
        <a class="gameday-media-link" href="${o}" target="_blank" rel="noopener" aria-label="Watch on MLB.com">
          <svg class="gameday-media-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
          <span class="gameday-media-label">Watch</span>
          <span class="gameday-media-network">MLB.tv</span>
        </a>
        <a class="gameday-media-link" href="${o}" target="_blank" rel="noopener" aria-label="Listen on MLB.com">
          <svg class="gameday-media-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
          <span class="gameday-media-label">Listen</span>
          <span class="gameday-media-network">MLB Audio</span>
        </a>
      </div>`}e.innerHTML=`
      <div class="on-deck-card-wrap">
        <a class="on-deck-card" href="${F}" target="_blank" rel="noopener">
          ${P}
          <div class="on-deck-matchup">
            <img class="on-deck-logo" src="${a(S.team.id,28)}" alt="" width="28" height="28">
            <span class="on-deck-opp">${_(w)}</span>
          </div>
          <div class="on-deck-details">
            <span class="on-deck-date">${_(E)} · ${_(A)}</span>
            <span class="on-deck-venue">${_(j)}</span>
          </div>
        </a>
        ${z}
      </div>
      ${L}`}catch{e.innerHTML=`<span class="sidebar-msg">Unavailable</span>`}}function P(e){return`https://baseballsavant.mlb.com/savant-player/${e}`}var F={D10:`10-Day IL`,D15:`15-Day IL`,D60:`60-Day IL`};async function I(){let e=v(`rosterWrap`);if(y())e&&(e.innerHTML=`<div class="sidebar-no-team-msg">Select a team to see their roster.</div>`);else try{let t=d(),n=l[t]??`orioles`,i=w(r,n),a=(await o(`https://statsapi.mlb.com/api/v1/teams/${t}/roster?rosterType=40Man&season=${s}`).then(e=>e.json())).roster??[];if(!a.length){e.innerHTML=`<span class="sidebar-msg">Roster unavailable</span>`;return}let c=a.filter(e=>e.status?.code===`A`),u=a.filter(e=>[`D10`,`D15`,`D60`].includes(e.status?.code)),f=a.filter(e=>e.status?.code===`RM`),p={C:0,"1B":1,"2B":2,"3B":3,SS:4,LF:5,CF:5,RF:5,OF:5,DH:6},m=e=>e.slice().sort((e,t)=>{let n=e.position?.abbreviation??``,r=t.position?.abbreviation??``,i=!Object.prototype.hasOwnProperty.call(p,n);return i===!Object.prototype.hasOwnProperty.call(p,r)?(p[n]??9)-(p[r]??9)||e.person.fullName.localeCompare(t.person.fullName):i?1:-1}),h=(e,t={})=>{let r=P(e.person.id),i=e.position?.abbreviation??``,a=t.badge?`<span class="roster-badge roster-badge--${t.badgeType??`il`}">${_(t.badge)}</span>`:``,o=e.person.fullName,s=C(e.person.id,o,n),c=_(o),l;if(s.length>0)l=s.map(e=>`<a class="walkup-song-link" href="${_(e)}" data-song-url="${_(e)}" data-player-name="${c}" target="_blank" rel="noopener" title="Play walk-up song" aria-label="Play walk-up song for ${c}">${D}</a>`).join(``);else{let e=`https://open.spotify.com/search/${encodeURIComponent(o+` walk up song`)}`;l=`<a class="walkup-song-link walkup-song-link--search" href="${_(e)}" data-player-name="${c}" target="_blank" rel="noopener" title="Search walk-up song for ${c}" aria-label="Search walk-up song for ${c}">${D}</a>`}return`<div class="roster-item${t.muted?` roster-item--muted`:``}">
        <span class="roster-num">${_(e.jerseyNumber??``)}</span>
        <a class="roster-name" href="${r}" target="_blank" rel="noopener">${_(o)}</a>${l}
        <span class="roster-pos">${_(i)}</span>
        ${a}
      </div>`},g=m(c.filter(e=>![`SP`,`RP`,`P`].includes(e.position?.abbreviation??``))),v=m(c.filter(e=>[`SP`,`RP`,`P`].includes(e.position?.abbreviation??``))),y=()=>{let e=``;return g.length&&(e+=`<div class="roster-group-label">Position Players</div>`,e+=g.map(e=>h(e)).join(``)),v.length&&(e+=`<div class="roster-group-label">Pitchers</div>`,e+=v.map(e=>h(e)).join(``)),u.length&&(e+=`<div class="roster-group-label">Injured List</div>`,e+=m(u).map(e=>h(e,{badge:F[e.status?.code]??`IL`,badgeType:`il`})).join(``)),f.length&&(e+=`<div class="roster-group-label">Minors</div>`,e+=m(f).map(e=>h(e,{muted:!0})).join(``)),`<div class="roster-list">${e}</div>
        <a class="widget-link" href="https://www.mlb.com/${n}/roster/40-man" target="_blank" rel="noopener">Full 40-man roster ↗</a>`};e.innerHTML=y(),i.then(()=>{e.innerHTML=y()}).catch(()=>{})}catch{e.innerHTML=`<span class="sidebar-msg">Unavailable</span>`}}async function L({days:e=14,limit:t=12,badges:n=!1}={}){let r=v(`transactionsWrap`);if(y())r&&(r.innerHTML=`<div class="sidebar-no-team-msg">Select a team to see their transactions.</div>`);else try{let i=u(0),a=new Date;a.setDate(a.getDate()-e);let s=a.toISOString().slice(0,10),c=d(),f=l[c]??`orioles`,p=((await o(`https://statsapi.mlb.com/api/v1/transactions?teamId=${c}&startDate=${s}&endDate=${i}`).then(e=>e.json())).transactions??[]).sort((e,t)=>new Date(t.date||t.effectiveDate)-new Date(e.date||e.effectiveDate)).slice(0,t);if(!p.length){r.innerHTML=`<span class="sidebar-msg">No transactions in the last ${e} days</span>`;return}r.innerHTML=`<div class="txn-list">${p.map(e=>{let t=new Date(e.date||e.effectiveDate).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`}),r=e.person?.id,i=r?`https://www.mlb.com/player/${r}`:``,a=e.person?.fullName??`Unknown`,o=e.description||`${a} - ${e.typeDesc??e.typeCode}`,s=i?o.replace(a,`<a class="txn-player" href="${i}" target="_blank" rel="noopener">${_(a)}</a>`):_(o),c=n?x(e):null;return`<div class="txn-item">
        <span class="txn-date">${_(t)}</span>
        ${c?`<span class="fo-tx-type fo-tx-type--${c.cls}">${c.label}</span>`:``}
        <span class="txn-desc">${s}</span>
      </div>`}).join(``)}</div>
      <a class="widget-link" href="https://www.mlb.com/${f}/roster/transactions" target="_blank" rel="noopener">View all transactions ↗</a>`}catch{r.innerHTML=`<span class="sidebar-msg">Unavailable</span>`}}async function R(){let e=v(`ilWrap`);if(y())e&&(e.innerHTML=`<div class="sidebar-no-team-msg">Select a team to see their injury report.</div>`);else try{let[t,n]=await Promise.all([o(`${i}/teams/${d()}/roster?rosterType=40Man`).then(e=>e.json()),o(`${i}/transactions?teamId=${d()}&startDate=${c}-01-01&endDate=${u(0)}`).then(e=>e.json()).catch(()=>({transactions:[]}))]),r=(t.roster??[]).filter(e=>e.status?.description?.toLowerCase().includes(`injured`));if(!r.length){e.innerHTML=`<span class="sidebar-msg">No players on IL</span>`;return}let a=e=>{let t=e.status.description.match(/(\d+)-day/i);return t?parseInt(t[1]):99},s=n.transactions??[],l=e=>{if(!e)return null;let t=new Date(e);return Number.isNaN(t.getTime())?null:t},f=e=>{let t=l(e);return t?t.toLocaleDateString(`en-US`,{month:`short`,day:`numeric`}):``},p=e=>{let t=e.person?.id,n=a(e),r=s.filter(e=>e.person?.id===t).filter(e=>/injured list/i.test(e.description||``)||/status change/i.test(e.typeDesc||``)).sort((e,t)=>new Date(e.date)-new Date(t.date)),i=r.filter(e=>/placed .*injured list/i.test(e.description||``)),o=i.length?i[i.length-1]:null,c=i.length?i[0]:null,u=o||c||r[r.length-1]||null;if(!u)return{startedLabel:``,expectedLabel:``,sortTime:2**53-1};let d=(u.description||``).match(/retroactive to ([A-Za-z]+ \d{1,2}, \d{4})/i),p=l(d?.[1]||u.date),m=!!d,h=p?`Started ${f(p)}${m?` (retro)`:``}`:``,g=``,_=2**53-1;if(p&&Number.isFinite(n)&&n<60){let e=new Date(p);e.setDate(e.getDate()+n),g=`Earliest ${f(e)}`,_=e.getTime()}else p&&(_=p.getTime()+n*864e5);return{startedLabel:h,expectedLabel:g,sortTime:_}},m=r.map(e=>({player:e,timeline:p(e)}));m.sort((e,t)=>e.timeline.sortTime-t.timeline.sortTime||a(e.player)-a(t.player)||e.player.person.fullName.localeCompare(t.player.person.fullName));let h={};for(let e of m){let t=a(e.player),n=[10,15,60].includes(t)?`${t}-Day IL`:`IL`;(h[n]??=[]).push(e)}e.innerHTML=`<div class="il-list">${[`10-Day IL`,`15-Day IL`,`60-Day IL`,`IL`].filter(e=>h[e]?.length).map(e=>{let t=h[e].map(({player:e,timeline:t})=>{let n=`https://www.mlb.com/player/${e.person.id}`,r=b(e.note||``),i=e.position?.abbreviation??``,a=t.expectedLabel.replace(`Earliest `,``)||t.startedLabel||``;return`<div class="il-item">
          <div class="il-topline">
            <a class="il-name" href="${n}" target="_blank" rel="noopener">${_(e.person.fullName)}</a>
            ${i?`<span class="il-pos">${_(i)}</span>`:``}
            ${a?`<span class="il-eta">${_(a)}</span>`:``}
          </div>
          ${r?`<div class="il-note">${_(r)}</div>`:``}
        </div>`}).join(``);return`<div class="il-group"><div class="il-group-label">${_(e)}</div>${t}</div>`}).join(``)}</div>`}catch{e.innerHTML=`<span class="sidebar-msg">Unavailable</span>`}}var z=[{id:`PLL-lmlkrmJakABrOT6FmV0mU-5oIF8nGu`,label:`MLB Fastcast`},{id:`PLL-lmlkrmJalPg-EgiZ92Eyg9YodLbQsE`,label:`MLB Top Plays`}],te={id:`PLoeYQM_iUEVwNa9HwsFfS0aWvshxoYnhy`,label:`Orioles Moments`,random:!0},ne=`PLoeYQM_iUEVyoMu-AIZFXs9ja6GMzF1Ce`;async function re(e){let t=`${r}?url=${encodeURIComponent(`https://www.youtube.com/feeds/videos.xml?playlist_id=${e.id}`)}`,n=(await fetch(t).then(e=>e.json())).items??[];if(!n.length)return null;let i=e.random?n[Math.floor(Math.random()*n.length)]:n[0];if(!i)return null;let a=i.link||``,o=E(a);return{title:f(i.title),label:e.label,thumb:i.thumbnail||(o?`https://i.ytimg.com/vi/${o}/mqdefault.jpg`:``),url:a,videoId:o}}function ie(e){let t=new Date(`${e}T12:00:00`);if(isNaN(t))return``;let n=String(t.getFullYear()).slice(-2);return`${t.getMonth()+1}/${t.getDate()}/${n}`}function ae(e){let t=(e?.content?.media?.epgAlternate??[]).flatMap(e=>e.items??[]);return t.find(e=>e.keywordsAll?.some(e=>e.value===`mlb_recap`||e.value===`game-recap`))||t.find(e=>e.keywordsAll?.some(e=>e.value===`condensed_game`||e.value===`condensed-game`))||null}function oe(e){let t=e?.image?.cuts??[];return t.find(e=>e.width===640)?.src||t.find(e=>e.aspectRatio===`16:9`)?.src||``}async function se(){let e=d(),t=u(0),n=u(-4),[a,s]=await Promise.all([e===110?fetch(`${r}?url=${encodeURIComponent(`https://www.youtube.com/feeds/videos.xml?playlist_id=${ne}`)}`).then(e=>e.json()):Promise.resolve({items:[]}),o(`${i}/schedule?sportId=1&teamId=${e}&startDate=${n}&endDate=${t}&hydrate=game(content(media(epg)))`).then(e=>e.json())]),c=a.items??[],l=(s.dates??[]).flatMap(e=>e.games??[]).filter(e=>e.status?.abstractGameState===`Final`).sort((e,t)=>new Date(t.gameDate)-new Date(e.gameDate))[0]??null,p=l?.officialDate?ie(l.officialDate):``,m=p?c.find(e=>(e.title||``).includes(`(${p})`)):c[0];if(m){let e=m.link||``,t=E(e);return{title:f(m.title),label:`${h[d()]??`Orioles`} Game Recaps`,thumb:m.thumbnail||(t?`https://i.ytimg.com/vi/${t}/mqdefault.jpg`:``),url:e,videoId:t}}let g=l?ae(l):null;return g?{title:f(g.headline||g.title||g.blurb||`${h[d()]??`Game`} Recap`),label:`${h[d()]??`Orioles`} Recap`,thumb:oe(g),url:`https://www.mlb.com/video/${g.slug||g.id}`,videoId:``}:null}async function ce(){let e=v(`videoWrap`);try{let t=(await Promise.allSettled([se(),...[...z,...d()===110?[te]:[]].map(re)])).filter(e=>e.status===`fulfilled`&&e.value).map(e=>e.value);if(!t.length){e.innerHTML=`<span class="sidebar-msg">No videos available</span>`;return}e.innerHTML=`<div class="video-list">${t.map(e=>`<div class="video-item" data-video-id="${_(e.videoId)}" data-video-url="${_(e.url)}">
        <div class="video-thumb-wrap">
          <img class="video-thumb" src="${_(e.thumb)}" alt="" loading="lazy">
          <svg class="video-play-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </div>
        <div class="video-info">
          <span class="video-channel">${_(e.label)}</span>
          <span class="video-title">${_(e.title)}</span>
        </div>
      </div>`).join(``)}</div>`,T(e,`.video-item`)}catch{e.innerHTML=`<span class="sidebar-msg">Unavailable</span>`}}var le=`https://feeds.megaphone.fm/ESP1723897648`,B=`https://www.espn.com/espnradio/podcast/archive?id=2386164`;function V(e){if(!e)return;let t=e.querySelector(`.podcast-hover-panel`);if(!t)return;document.querySelectorAll(`.podcast-hover-panel--floating`).forEach(e=>e.remove()),t.classList.add(`podcast-hover-panel--floating`),document.body.appendChild(t);let n=!1,r=()=>{let n=e.getBoundingClientRect();t.style.left=`${Math.min(n.right+12,window.innerWidth-t.offsetWidth-12)}px`,t.style.top=`${Math.max(12,n.top)}px`},i=()=>{n=!0,r(),t.classList.add(`is-visible`)},a=()=>{n=!1,t.classList.remove(`is-visible`)},o=()=>{n&&r()};e.addEventListener(`mouseenter`,i),e.addEventListener(`mouseleave`,a),e.addEventListener(`focusin`,i),e.addEventListener(`focusout`,a),window.addEventListener(`scroll`,o,{passive:!0}),window.addEventListener(`resize`,o)}async function H(){let n=v(`podcastWrap`);try{let r=await fetch(le).then(e=>e.text()),i=new DOMParser().parseFromString(r,`application/xml`),a=Array.from(i.querySelectorAll(`channel > item`)),o=a.findIndex(e=>{let t=e.querySelector(`enclosure`);return t&&t.getAttribute(`type`)?.startsWith(`audio/`)}),s=o>=0?a[o]:null;if(!s){n.innerHTML=`<div class="podcast-card">
        <span class="podcast-kicker">Baseball Tonight</span>
        <div class="podcast-title">Podcast feed is temporarily unavailable.</div>
        <div class="podcast-links">
          <a class="podcast-link" href="${B}" target="_blank" rel="noopener">Open show page ↗</a>
        </div>
      </div>`;return}let c=s.querySelector(`enclosure`),l=c?.getAttribute(`url`)||``,u=c?.getAttribute(`type`)||`audio/mpeg`,d=s.querySelector(`title`)?.textContent||`Latest episode`,p=s.querySelector(`description`)?.textContent||``,m=s.querySelector(`pubDate`)?.textContent||``,h=s.querySelector(`link`)?.textContent||B,g=f(d),v=f(p),y=e(m),b=o>0?`<span class="podcast-fallback-note">Showing a recent playable episode</span>`:``,x=g.length>62?`podcast-title podcast-title--scroll`:`podcast-title`,S=v?`<div class="podcast-hover-panel" aria-hidden="true">
          <div class="podcast-hover-title">${_(g)}</div>
          <div class="podcast-hover-desc">${_(v)}</div>
        </div>`:``;n.innerHTML=`<div class="podcast-card podcast-card--hoverable">
      <span class="podcast-kicker">Baseball Tonight</span>
      ${b}
      <div class="${x}"><span class="podcast-title-track">${_(g)}</span></div>
      <div class="podcast-meta">
        <span>${_(y||`Latest episode`)}</span>
        <span>Buster Olney</span>
      </div>
      <audio class="podcast-player" controls preload="metadata">
        <source src="${_(t(l))}" type="${_(u)}">
        Your browser does not support the audio element.
      </audio>
      <div class="podcast-links">
        <a class="podcast-link" href="${_(t(h)||B)}" target="_blank" rel="noopener">Episode details ↗</a>
        <a class="podcast-link" href="${B}" target="_blank" rel="noopener">Show archive ↗</a>
      </div>
      ${S}
    </div>`,V(n.querySelector(`.podcast-card--hoverable`))}catch{n.innerHTML=`<div class="podcast-card">
      <span class="podcast-kicker">Baseball Tonight</span>
      <div class="podcast-title">Podcast feed is temporarily unavailable.</div>
      <div class="podcast-links">
        <a class="podcast-link" href="${B}" target="_blank" rel="noopener">Open show page ↗</a>
      </div>
    </div>`}}var U={},W=`orioles`,ue=[`onBasePlusSlugging`,`sluggingPercentage`,`onBasePercentage`,`battingAverage`,`homeRuns`,`runsBattedIn`,`hits`,`baseOnBalls`,`walks`],de=[`earnedRunAverage`,`walksAndHitsPerInningPitched`,`strikeoutsPer9Inn`,`strikeouts`,`walksPer9Inn`,`qualityStarts`,`wins`],fe=`onBasePlusSlugging,sluggingPercentage,onBasePercentage,battingAverage,homeRuns,runsBattedIn,hits,baseOnBalls,earnedRunAverage,walksAndHitsPerInningPitched,strikeoutsPer9Inn,strikeouts,walksPer9Inn,qualityStarts,wins`,pe=`onBasePlusSlugging,sluggingPercentage,onBasePercentage,battingAverage,homeRuns,runsBattedIn,hits,walks,earnedRunAverage,walksAndHitsPerInningPitched,strikeoutsPer9Inn,strikeouts,walksPer9Inn,wins`,G={battingAverage:`AVG`,onBasePercentage:`OBP`,onBasePlusSlugging:`OPS`,homeRuns:`HR`,hits:`H`,baseOnBalls:`BB`,walks:`BB`,sluggingPercentage:`SLG`,runsBattedIn:`RBI`},K={earnedRunAverage:`ERA`,strikeouts:`SO`,qualityStarts:`QS`,walksAndHitsPerInningPitched:`WHIP`,wins:`W`,strikeoutsPer9Inn:`K/9`,walksPer9Inn:`BB/9`},me={onBasePlusSlugging:{stat:`on_base_plus_slg`,type:`batter`,sortDir:`desc`},sluggingPercentage:{stat:`slg_percent`,type:`batter`,sortDir:`desc`},onBasePercentage:{stat:`on_base_percent`,type:`batter`,sortDir:`desc`},battingAverage:{stat:`batting_avg`,type:`batter`,sortDir:`desc`},homeRuns:{stat:`home_run`,type:`batter`,sortDir:`desc`},runsBattedIn:{stat:`rbi`,type:`batter`,sortDir:`desc`},hits:{stat:`h`,type:`batter`,sortDir:`desc`},baseOnBalls:{stat:`bb`,type:`batter`,sortDir:`desc`},walks:{stat:`bb`,type:`batter`,sortDir:`desc`},earnedRunAverage:{stat:`p_era`,type:`pitcher`,sortDir:`asc`},walksAndHitsPerInningPitched:{type:`pitcher`,sort:`p_walk`,sortDir:`asc`,selections:[`p_walk`,`p_total_hits`,`p_formatted_ip`],x:`p_walk`,y:`p_walk`},strikeoutsPer9Inn:{type:`pitcher`,sort:`p_strikeout`,sortDir:`desc`,selections:[`p_strikeout`,`p_formatted_ip`],x:`p_strikeout`,y:`p_strikeout`},strikeouts:{stat:`p_strikeout`,type:`pitcher`,sortDir:`desc`},walksPer9Inn:{type:`pitcher`,sort:`p_walk`,sortDir:`asc`,selections:[`p_walk`,`p_formatted_ip`],x:`p_walk`,y:`p_walk`},qualityStarts:{stat:`p_quality_start`,type:`pitcher`,sortDir:`desc`},wins:{stat:`p_win`,type:`pitcher`,sortDir:`desc`}};function he(e){let t=me[e];if(!t)return`#`;let n=t.selections??[t.stat],r=t.sort??t.stat,i=t.x??r,a=t.y??r,o=new URL(`https://baseballsavant.mlb.com/leaderboard/custom`);return o.searchParams.set(`year`,String(c)),o.searchParams.set(`type`,t.type),o.searchParams.set(`min`,`q`),o.searchParams.set(`selections`,n.join(`,`)),o.searchParams.set(`sort`,r),o.searchParams.set(`sortDir`,t.sortDir),o.searchParams.set(`chart`,`false`),o.searchParams.set(`chartType`,`beeswarm`),o.searchParams.set(`filter`,``),o.searchParams.set(`r`,`no`),o.searchParams.set(`x`,i),o.searchParams.set(`y`,a),o.toString()}var q=`onBasePlusSlugging,homeRuns,battingAverage,earnedRunAverage,strikeouts,walksAndHitsPerInningPitched`,J=[`onBasePlusSlugging`,`homeRuns`,`battingAverage`],Y=[`earnedRunAverage`,`strikeouts`,`walksAndHitsPerInningPitched`];function ge(e){return e===`orioles`?`${i}/teams/${d()}/leaders?leaderCategories=${fe}&season=${c}&leaderGameTypes=R&playerPool=Qualified`:`${i}/stats/leaders?leaderCategories=${pe}&season=${c}&leaderGameTypes=R${e===`al`?`&leagueId=103`:e===`nl`?`&leagueId=104`:``}&playerPool=Qualified&limit=1`}function X(e,t=ue,n=de){let r=(e,t)=>e.sort((e,n)=>(t.indexOf(e.key)===-1?99:t.indexOf(e.key))-(t.indexOf(n.key)===-1?99:t.indexOf(n.key)));return{batting:r(e.filter(e=>G[e.leaderCategory]&&e.statGroup===`hitting`&&t.includes(e.leaderCategory)).map(e=>({key:e.leaderCategory,label:G[e.leaderCategory],leaders:e.leaders})),t),pitching:r(e.filter(e=>K[e.leaderCategory]&&e.statGroup===`pitching`&&n.includes(e.leaderCategory)).map(e=>({key:e.leaderCategory,label:K[e.leaderCategory],leaders:e.leaders})),n)}}async function Z(){let e=v(`leadersWrap`);try{if(W===`roy`){if(!U.roy){let[e,t]=await Promise.all([o(`${i}/stats/leaders?leaderCategories=${q}&season=${c}&leaderGameTypes=R&leagueId=103&playerPool=Rookies&limit=1`).then(e=>e.json()),o(`${i}/stats/leaders?leaderCategories=${q}&season=${c}&leaderGameTypes=R&leagueId=104&playerPool=Rookies&limit=1`).then(e=>e.json())]);U.roy={al:X(e.leagueLeaders??[],J,Y),nl:X(t.leagueLeaders??[],J,Y)}}$();return}let e=ge(W);if(!U[W]){let t=await o(e).then(e=>e.json()),n=W===`orioles`?t.teamLeaders??[]:t.leagueLeaders??[];U[W]=X(n)}$()}catch{e.innerHTML=`<span class="sidebar-msg">Unavailable</span>`}}function Q(e){let t=e.leaders?.[0];if(!t)return``;let n=(t.person?.fullName??``).split(` `).pop()??``,r=t.person?.id;return`<div class="leader-item">
    <a class="leader-cat" href="${he(e.key)}" target="_blank" rel="noopener">${_(e.label)}</a>
    <a class="leader-name" href="${r?P(r):`#`}" target="_blank" rel="noopener">${_(n)}</a>
    <span class="leader-val">${_(t.value)}</span>
  </div>`}function $(){let e=v(`leadersWrap`),t=U[W];if(!t){e.innerHTML=`<span class="sidebar-msg">Loading…</span>`;return}let n=`<div class="leaders-scope">
    <button class="leaders-scope-btn${W===`orioles`?` active`:``}" data-scope="orioles"><img class="leaders-scope-logo" src="${a(d(),12)}" alt="" width="12" height="12" loading="eager" decoding="async">${h[d()]??`O's`}</button>
    <button class="leaders-scope-btn${W===`al`?` active`:``}" data-scope="al"><img class="leaders-scope-logo leaders-scope-logo--league" src="https://midfield.mlbstatic.com/v1/team/american-league/logo" alt="" width="12" height="12" loading="eager" decoding="async">AL</button>
    <button class="leaders-scope-btn${W===`nl`?` active`:``}" data-scope="nl"><img class="leaders-scope-logo leaders-scope-logo--league" src="https://midfield.mlbstatic.com/v1/team/national-league/logo" alt="" width="12" height="12" loading="eager" decoding="async">NL</button>
    <button class="leaders-scope-btn${W===`mlb`?` active`:``}" data-scope="mlb"><img class="leaders-scope-logo leaders-scope-logo--league" src="https://www.mlbstatic.com/team-logos/apple-touch-icons-180x180/mlb.png" alt="" width="12" height="12" loading="eager" decoding="async">MLB</button>
    <button class="leaders-scope-btn${W===`roy`?` active`:``}" data-scope="roy">ROY</button>
  </div>`,r;if(W===`roy`){let e=(e,t)=>`
      <div class="leaders-roy-league">${_(e)} ROY Watch</div>
      <div class="leaders-group">
        <div class="leaders-group-title">Batting</div>
        <div class="leaders-list">${t.batting.map(Q).join(``)}</div>
      </div>
      <div class="leaders-group">
        <div class="leaders-group-title">Pitching</div>
        <div class="leaders-list">${t.pitching.map(Q).join(``)}</div>
      </div>`;r=e(`AL`,t.al)+e(`NL`,t.nl)}else r=`
      <div class="leaders-group">
        <div class="leaders-group-title">Batting</div>
        <div class="leaders-list">${t.batting.map(Q).join(``)}</div>
      </div>
      <div class="leaders-group">
        <div class="leaders-group-title">Pitching</div>
        <div class="leaders-list">${t.pitching.map(Q).join(``)}</div>
      </div>`;e.innerHTML=`
    <div class="leaders-controls"><div class="leaders-controls-row">${n}</div></div>
    <div class="leaders-stack">${r}</div>`,e.querySelectorAll(`.leaders-scope-btn`).forEach(e=>{e.addEventListener(`click`,()=>{W=e.dataset.scope,Z()})})}var _e={109:`diamondbacks`};function ve(){let e=v(`contractsWrap`);if(!e)return;let t=d(),n=g[t]??g[110],r=_e[n.id]??p[n.id],i=n.fullName.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``);e.innerHTML=`
    <p class="contracts-blurb">Salaries, contracts and luxury-tax payroll for the ${new Date().getFullYear()} ${_(n.name)}.</p>
    <a class="widget-link-card" href="https://www.fangraphs.com/roster-resource/payroll/${encodeURIComponent(r)}" target="_blank" rel="noopener">
      <span class="widget-link-card-label">Contracts &amp; Payroll</span>
      <span class="widget-link-card-sub">FanGraphs RosterResource ↗</span>
    </a>
    <a class="widget-link-card" href="https://www.spotrac.com/mlb/${i}/payroll/" target="_blank" rel="noopener">
      <span class="widget-link-card-label">Payroll</span>
      <span class="widget-link-card-sub">Spotrac: salaries, options &amp; totals ↗</span>
    </a>
    <a class="widget-link-card" href="https://www.spotrac.com/mlb/${i}/tax/" target="_blank" rel="noopener">
      <span class="widget-link-card-label">Luxury Tax</span>
      <span class="widget-link-card-sub">Spotrac: competitive balance tax payroll ↗</span>
    </a>
    <a class="widget-link-card" href="https://www.baseballprospectus.com/compensation/cots/" target="_blank" rel="noopener">
      <span class="widget-link-card-label">Contract Details</span>
      <span class="widget-link-card-sub">Cot's Baseball Contracts ↗</span>
    </a>`}export{H as a,L as c,N as i,ce as l,R as n,I as o,Z as r,A as s,ve as t};