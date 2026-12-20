
STYLES.rokoko={n:'Rokoko',orn:'#c9a24d',ohd:'#fff8f3',bg:'#f7e6e8',card:'#fff8f3',tx:'#5a3a40',mu:'#a8828a',ac:'#d98ca0',ac2:'#e8c27a',ac3:'#9c4f66',ink:'#9c4f66',on:'#fff8f3'};
STYLES.barock={n:'Barock',orn:'#c9a24d',ohd:'#c9a24d',bg:'#1b1a1f',card:'#26242b',tx:'#efe0b8',mu:'#b8a57a',ac:'#6b1f2a',ac2:'#c9a24d',ac3:'#3f0f17',ink:'#c9a24d',on:'#efe0b8'};
STYLES.jugend={n:'Jugendstil',orn:'#5f8a5a',ohd:'#f6f5e4',bg:'#e9ecd6',card:'#f6f5e4',tx:'#2f4030',mu:'#7b8a63',ac:'#5f8a5a',ac2:'#d6b45a',ac3:'#8a4b2a',ink:'#3e5a3c',on:'#f6f5e4'};
STYLES.damast={n:'Damast',orn:'#23413f',ohd:'#f4efe2',bg:'#cfdcd6',card:'#f4efe2',tx:'#23413f',mu:'#5f7a76',ac:'#2f6f6d',ac2:'#e0b86a',ac3:'#8c3b3b',ink:'#23413f',on:'#f4efe2'};
let wkind='all';
const _at3=applyTheme;applyTheme=function(){_at3();const s=STYLES[styleK]||{},r=document.documentElement;r.dataset.fam=s.orn?'ornate':'';if(s.orn){r.style.setProperty('--orn',s.orn);r.style.setProperty('--ohd',s.ohd)}};
tog=function(id,day){const i=items.find(x=>x.id===id),k=key(i,day),was=!!i.done[k];i.done[k]=!was;let msg='';
 if(i.type==='todo'){
  if(!was){i.doneAt=Date.now();const pt=i.rep?3:5,a=earnQ('t:'+id+':'+k,pt),g=dayGoal(),b=g.open===0&&g.done>0&&earnQ('daygoal:'+iso(new Date()),3);
   msg=(a?'+'+pt+(i.rep?' Wiederkehrend':' To-do'):'')+(a&&b?' \u00b7 ':'')+(b?'+3 Tagesziel geschafft!':'')}
  else{const t=iso(new Date()),wasToday=!!i.doneAt&&iso(i.doneAt)===t;delete i.doneAt;
   const pre='t:'+id+':'+k;pts=pts.filter(x=>!String(x.ref).startsWith(pre));
   if(wasToday&&dayGoal().open>0)pts=pts.filter(x=>x.ref!=='daygoal:'+t);
   msg='Punkte f\u00fcr dieses To-do wurden zur\u00fcckgenommen'}}
 put();render();if(msg)toast(msg)};
fillW=function(){const box=$('wlist');if(!box)return;let l=items.filter(i=>i.type==='workout');
 if(wkind==='vid')l=l.filter(i=>!i.custom);else if(wkind==='own')l=l.filter(i=>i.custom);
 if(wfav)l=l.filter(i=>i.fav);if(wcs.length)l=l.filter(i=>wcs.includes(i.wcat));
 const q=wq.trim().toLowerCase();if(q)l=l.filter(i=>(i.title+' '+(i.notes||'')+' '+(i.ex||[]).join(' ')).toLowerCase().includes(q));
 l=l.filter(durOk).sort((a,b)=>b.id-a.id);box.innerHTML=l.length?l.map(i=>card(i,iso(new Date()))).join(''):empty('Keine passenden Workouts.')};
const KINDS=[['all','Alle'],['vid','Videos'],['own','Eigene Workouts']];
function flN(){return(wkind!=='all'?1:0)+(wfav?1:0)+wcs.length+(wdur!=='all'?1:0)}
function flHtml(){const chip=(on,fn,t)=>`<span class="chip ${on?'on':''}" onclick="${fn}">${t}</span>`;
 $('fl_body').innerHTML=`<label>Art</label><div class="chips">${KINDS.map(k=>chip(wkind===k[0],`flSet('kind','${k[0]}')`,k[1])).join('')}</div>
<label>Kategorie (mehrere m&ouml;glich)</label><div class="chips">${chip(wfav,"flSet('fav')",'&#10084; Favoriten')}${wcats.map(c=>chip(wcs.includes(c.id),`flSet('cat','${c.id}')`,esc(c.name))).join('')}</div>
<label>Dauer</label><div class="chips">${DURS.map(d=>chip(wdur===d[0],`flSet('dur','${d[0]}')`,d[1])).join('')}</div>`}
function flSet(t,v){if(t==='kind')wkind=v;else if(t==='fav')wfav=!wfav;else if(t==='cat'){const k=wcs.indexOf(v);if(k>=0)wcs.splice(k,1);else wcs.push(v)}else if(t==='dur')wdur=v;else if(t==='reset'){wkind='all';wfav=false;wcs=[];wdur='all'}
 flHtml();render()}
function openFl(){flHtml();$('dfl').showModal()}
const _r3=render;
render=function(){_r3();try{x3Render()}catch(e){console.error(e)}};
function x3Render(){const list=$('list');
 document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
 if(tab==='workout'&&wmode==='vid'){const fb=list.querySelector('.fbar');if(!fb)return;const n=flN(),ch=[];
  if(wkind!=='all')ch.push([KINDS.find(k=>k[0]===wkind)[1],"flSet('kind','all')"]);
  if(wfav)ch.push(['&#10084; Favoriten',"flSet('fav')"]);
  wcats.filter(c=>wcs.includes(c.id)).forEach(c=>ch.push([esc(c.name),`flSet('cat','${c.id}')`]));
  if(wdur!=='all')ch.push([DURS.find(d=>d[0]===wdur)[1],"flSet('dur','all')"]);
  fb.innerHTML=`<div class="row"><input id="wq" type="search" placeholder="Workouts suchen..." value="${esc(wq)}" oninput="wq=this.value;fillW()"><button class="sbtn flb" onclick="openFl()">&#9881; Filter${n?' ('+n+')':''}</button></div>`+(ch.length?`<div class="chips">${ch.map(c=>`<span class="chip on" onclick="${c[1]}">${c[0]} &times;</span>`).join('')}</div>`:'');fillW()}}
applyTheme();render();
