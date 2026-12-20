
const WDN=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'],WDS=['Mo','Di','Mi','Do','Fr','Sa','So'];
const wdx=d=>(new Date(d+'T12:00:00').getDay()+6)%7;
let wplan=L('wplan',null),shl=L('shl',[]),styleK=L('style','retro'),wcs=[],wfav=false,wpDay=0,wpSel=[],cwEdit=null;
if(!Array.isArray(wplan)||wplan.length!==7)wplan=[[],[],[],[],[],[],[]];
const save2=()=>{localStorage.setItem('wplan',JSON.stringify(wplan));localStorage.setItem('shl',JSON.stringify(shl));localStorage.setItem('style',JSON.stringify(styleK))};
if(!localStorage.getItem('cat7')){[['fullbody','Fullbody'],['eigene','Eigene']].forEach(c=>{if(!wcats.some(x=>x.id===c[0]))wcats.push({id:c[0],name:c[1]})});put();save2();localStorage.setItem('cat7','1')}
const STYLES={
retro:{n:'Retro'},
paper:{n:'Papier & Tinte',bg:'#efe3c8',card:'#f8efd9',tx:'#3b2a1a',mu:'#8a7556',ac:'#8a4b2a',ac2:'#d9b36c',ac3:'#6f2f1d',ink:'#4a3320',on:'#f8efd9'},
victorian:{n:'Viktorianisch',bg:'#2d1b24',card:'#3b2430',tx:'#f1e3c4',mu:'#c5a97a',ac:'#8c2f3f',ac2:'#c9a24d',ac3:'#5f1b2b',ink:'#c9a24d',on:'#f6e8c8'},
nouveau:{n:'Art nouveau',bg:'#f3ead7',card:'#fbf5e6',tx:'#2f3b2c',mu:'#7f8a6e',ac:'#7a9a78',ac2:'#e8b98a',ac3:'#a8603f',ink:'#5c6e4f',on:'#fbf5e6'}};
const _at=applyTheme;
applyTheme=function(){_at();const s=STYLES[styleK]||STYLES.retro,r=document.documentElement;r.dataset.style=styleK;
 if(styleK!=='retro'){['bg','card','tx','mu','ac','ac2','ac3','ink','on'].forEach(k=>r.style.setProperty('--'+k,s[k]));r.style.setProperty('--bd',rgba(s.ink,.25))}};
function setStyle(k){styleK=k;save2();applyTheme();fillSt()}
function fillSt(){$('stbox').innerHTML=Object.keys(STYLES).map(k=>{const s=STYLES[k],t=k==='retro'?THEMES[theme]||THEMES[0]:{ac:s.ac,ac2:s.ac2};
 return `<div class="swb stb ${styleK===k?'on':''}" onclick="setStyle('${k}')"><span class="sw" style="background:linear-gradient(135deg,${t.ac} 50%,${t.ac2} 50%)"></span><small>${s.n}</small></div>`}).join('')+(styleK==='retro'?'':'<div class="note">Die Farben unten geh&ouml;ren zum Stil Retro.</div>')}
const _os2=openS;openS=function(){_os2();fillSt()};
const sched=(i,t)=>{if(!i.rep)return true;if(i.date&&i.date>t)return false;if(i.rep==='d')return true;const d=i.days&&i.days.length?i.days:[wdx(i.date||t)];return d.includes(wdx(t))};
const _occ=occurs;occurs=function(i,day){if(i.rep==='w'&&i.days&&i.days.length)return !!i.date&&day>=i.date&&i.days.includes(wdx(day));return _occ(i,day)};
dayGoal=function(){const t=iso(new Date()),td=items.filter(i=>i.type==='todo'),dn=i=>!!i.done[key(i,t)];
 const open=td.filter(i=>!dn(i)&&sched(i,t)&&(!i.date||i.date<=t)).length,done=td.filter(i=>dn(i)&&i.doneAt&&iso(i.doneAt)===t).length;return{open:open,done:done,total:open+done}};
tog=function(id,day){const i=items.find(x=>x.id===id),k=key(i,day),was=!!i.done[k];i.done[k]=!was;let msg='';
 if(i.type==='todo'){if(!was){i.doneAt=Date.now();const pt=i.rep?3:5,a=earnQ('t:'+id+':'+k+(i.rs?':r'+i.rs:''),pt),g=dayGoal(),b=g.open===0&&g.done>0&&earnQ('daygoal:'+iso(new Date()),3);
  msg=(a?'+'+pt+(i.rep?' Wiederkehrend':' To-do'):'')+(a&&b?' \u00b7 ':'')+(b?'+3 Tagesziel geschafft!':'')}else{delete i.doneAt;i.rs=(i.rs||0)+1}}
 put();render();if(msg)toast(msg)};
const _card=card;card=function(i,day){let h=_card(i,day);
 if(i.type==='todo'&&i.rep&&(i.rep==='d'||(i.days&&i.days.length))){const lab=i.rep==='w'?i.days.map(d=>WDS[d]).join(', '):'t&auml;glich';h=h.replace(/&#128257; (t&auml;glich|w&ouml;chentlich)/,'&#128257; '+lab+' &middot; 3 Pkt')}
 if(i.type==='workout'&&i.ex&&i.ex.length)h=h.replace('</div><div class="side">','<ul class="exl">'+i.ex.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div><div class="side">');
 return h};
const _edit=edit;edit=function(id){const i=items.find(x=>x.id===id);if(i&&i.custom)openCW(i);else _edit(id)};
const _openD=openD;openD=function(type,it,time){_openD(type,it,time);
 const t=fType==='todo',o=$('f_r').options;o[1].text='T\u00e4glich';o[2].text=t?'An bestimmten Wochentagen':'W\u00f6chentlich';if(t)show('r_r',true);
 const dd=it&&it.days?it.days:[];$('wd_chips').innerHTML=WDS.map((n,k)=>`<span class="chip ${dd.includes(k)?'on':''}" data-k="${k}" onclick="this.classList.toggle('on')">${n}</span>`).join('');wdShow()};
function wdShow(){show('r_days',fType==='todo'&&$('f_r').value==='w')}
const _save=save;save=function(){const n=items.length,eid=editId,isT=fType==='todo',rv=$('f_r').value,dsel=[...document.querySelectorAll('#wd_chips .chip.on')].map(e=>+e.dataset.k),dv=$('f_d').value;
 _save();
 if(isT&&!d.open){const it=eid?items.find(x=>x.id===eid):(items.length>n?items[items.length-1]:null);
  if(it){it.rep=(rv==='d'||rv==='w')?rv:'';if(it.rep==='w'){it.days=dsel.length?dsel:[wdx(dv||iso(new Date()))];if(!it.date)it.date=iso(new Date())}else delete it.days;put();render()}}};
function openCW(it){cwEdit=it?it.id:null;$('cw_c').innerHTML=wcats.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('');
 $('cw_n').value=it?it.title:'';$('cw_c').value=it?(it.wcat||''):(wcats.some(c=>c.id==='eigene')?'eigene':'');$('cw_m').value=it?(it.len||''):'';$('cw_x').value=it?(it.ex||[]).join('\n'):'';show('cw_del',!!it);$('dcw').showModal()}
function saveCW(){const n=$('cw_n').value.trim(),ex=$('cw_x').value.split('\n').map(s=>s.trim()).filter(Boolean);if(!n||!ex.length){alert('Bitte Name und mindestens eine \u00dcbung eingeben.');return}
 const o={title:n,type:'workout',custom:true,ex:ex,wcat:$('cw_c').value,len:$('cw_m').value,link:''};
 if(cwEdit)Object.assign(items.find(x=>x.id===cwEdit),o);else items.push(Object.assign({id:Date.now(),date:'',time:'',end:'',cat:'',notes:'',rep:'',done:{},fav:false},o));
 put();$('dcw').close();render()}
function delCW(){if(cwEdit&&confirm('L\u00f6schen?')){items=items.filter(x=>x.id!==cwEdit);wplan=wplan.map(a=>a.filter(v=>v!==cwEdit));put();save2();$('dcw').close();render()}}
const idArg=id=>typeof id==='string'?`'${id}'`:id;
function wpName(id){const r=routines.find(v=>v.id===id);if(r)return '&#128260; '+esc(r.name);const i=items.find(v=>v.id===id);return i?(i.custom?'&#9997;&#65039; ':'&#128170; ')+esc(i.title)+(i.len?' ('+esc(i.len)+' Min)':''):null}
function plannerHtml(){const tod=iso(new Date()),wd=wdx(tod),td=wplan[wd].filter(wpName),dn=td.filter(id=>hasLog(id,tod)).length;
 let h=`<div class="goal"><div><b>${dn}/${td.length}</b><small>heute geplant</small></div><div style="flex:1;font-size:13px">${td.length?(dn===td.length?'Alles f&uuml;r heute erledigt!':'Noch '+(td.length-dn)+' Workout'+(td.length-dn>1?'s':'')+' offen'):'F&uuml;r heute ist nichts geplant.'}</div></div><div class="note" style="text-align:center">Der Planer erscheint nicht im Tagesplan oder Kalender.</div>`;
 for(let d=0;d<7;d++){const l=wplan[d].filter(wpName);
  h+=`<div class="pday ${d===wd?'today':''}"><div class="pdh"><b>${WDN[d]}</b>${d===wd?'<span class="tag" style="background:var(--ac)">heute</span>':''}<button class="und" onclick="openWP(${d})">+ Hinzuf&uuml;gen</button></div>`
   +(l.length?l.map(id=>`<div class="prow">${d===wd?`<input type="checkbox" ${hasLog(id,tod)?'checked':''} onchange="togLog(${idArg(id)},'${tod}')">`:''}<span>${wpName(id)}</span><button class="del" onclick="wpRem(${d},${idArg(id)})">&times;</button></div>`).join(''):'<div class="meta">&ndash;</div>')+'</div>'}
 return h}
function openWP(d){wpDay=d;wpSel=wplan[d].filter(wpName);$('wp_t').textContent='Workouts f\u00fcr '+WDN[d];wpHtml();$('dwp').showModal()}
function wpHtml(){const v=items.filter(i=>i.type==='workout').sort((a,b)=>b.id-a.id),all=routines.map(r=>({id:r.id,t:'&#128260; '+esc(r.name)})).concat(v.map(i=>({id:i.id,t:(i.custom?'&#9997;&#65039; ':'&#128170; ')+esc(i.title)+(i.len?' ('+esc(i.len)+' Min)':'')})));
 $('wp_pick').innerHTML=all.length?all.map(x=>{const k=wpSel.indexOf(x.id);return `<div class="pick ${k>=0?'on':''}" onclick="wpPick(${idArg(x.id)})"><span class="n">${k>=0?k+1:''}</span><span>${x.t}</span></div>`}).join(''):'<div class="note">Lege zuerst Workouts oder Routinen an.</div>'}
function wpPick(id){const k=wpSel.indexOf(id);if(k>=0)wpSel.splice(k,1);else wpSel.push(id);wpHtml()}
function saveWP(){wplan[wpDay]=wpSel.slice();save2();$('dwp').close();render()}
function wpRem(d,id){wplan[d]=wplan[d].filter(v=>v!==id);save2();render()}
function addShop(){const t=$('sh_t').value.trim();if(!t)return;shl.push({id:Date.now()+Math.floor(Math.random()*1000),t:t,q:$('sh_q').value.trim(),d:false});save2();render();const e=$('sh_t');if(e)e.focus()}
function togShop(id){const x=shl.find(v=>v.id===id);if(x){x.d=!x.d;save2();render()}}
function delShop(id){shl=shl.filter(v=>v.id!==id);save2();render()}
function clrShop(){if(shl.some(x=>x.d)&&confirm('Alle abgehakten Artikel l\u00f6schen?')){shl=shl.filter(x=>!x.d);save2();render()}}
function shopTab(){const row=x=>`<div class="shr ${x.d?'done':''}"><input type="checkbox" ${x.d?'checked':''} onchange="togShop(${x.id})"><span>${esc(x.t)}</span><em>${esc(x.q)}</em><button class="del" onclick="delShop(${x.id})">&times;</button></div>`;
 const o=shl.filter(x=>!x.d),d=shl.filter(x=>x.d);
 return `<div class="row" style="margin:12px 0 8px"><input id="sh_t" placeholder="Artikel" style="flex:2" onkeydown="if(event.key==='Enter')addShop()"><input id="sh_q" placeholder="Menge" style="flex:1" onkeydown="if(event.key==='Enter')addShop()"></div><button class="add" onclick="addShop()">+ Hinzuf&uuml;gen</button>`
  +(o.length?o.map(row).join(''):empty('Die Einkaufsliste ist leer.'))+(d.length?`<h2>Abgehakt</h2>${d.map(row).join('')}<button class="add" style="margin-top:12px;background:var(--card);color:var(--tx)" onclick="clrShop()">Abgehakte l&ouml;schen</button>`:'')}
function todoHtml(){const tod=iso(new Date()),l=items.filter(i=>i.type==='todo').sort((a,b)=>(a.date||'9').localeCompare(b.date||'9')),dn=i=>!!i.done[key(i,tod)];
 const op=l.filter(i=>!dn(i)&&sched(i,tod)),dd=l.filter(dn).sort((a,b)=>(b.doneAt||0)-(a.doneAt||0)),so=shl.filter(x=>!x.d).length;
 let h=`<div class="seg"><button class="${tmode==='open'?'on':''}" onclick="setT('open')">Offen (${op.length})</button><button class="${tmode==='done'?'on':''}" onclick="setT('done')">Erledigt (${dd.length})</button><button class="${tmode==='shop'?'on':''}" onclick="setT('shop')">Einkauf (${so})</button></div>`;
 if(tmode==='open')h+=ringHtml()+'<button class="add" style="margin:8px 0" onclick="openD(\'todo\')">+ Neues To-do</button>'+(op.length?op.map(i=>card(i,tod)).join(''):empty('Alles erledigt. Gut gemacht!'));
 else if(tmode==='done')h+=dd.length?dd.slice(0,30).map(dcard).join('')+(dd.length>30?'<div class="note" style="text-align:center">Es werden die letzten 30 angezeigt.</div>':''):empty('Noch nichts erledigt.');
 else h+=shopTab();
 return h}
const _snap=snapData;snapData=function(){const o=JSON.parse(_snap());o.wplan=wplan;o.shl=shl;o.style=styleK;return JSON.stringify(o)};
function applyExtra(o){wplan=Array.isArray(o.wplan)&&o.wplan.length===7?o.wplan:[[],[],[],[],[],[],[]];shl=o.shl||[];styleK=o.style||'retro';save2()}
bkRestore=function(){const a=L('autoBk',[]);if(!a.length)return;const s=a[a.length-1];if(!confirm('Die aktuellen Daten durch die Sicherung vom '+fd(s.d)+' ersetzen?'))return;
 try{const o=JSON.parse(s.s);items=o.items;cats=o.cats||DEF;wcats=o.wcats||WDEF;routines=o.routines||[];log=o.log||[];goal=o.goal||3;theme=o.theme||0;pts=o.pts||[];garden=o.garden||[];inv=o.inv||[];migrate();pills=o.pills||{};pillT=o.pillT||'20:00';pillMax=o.pillMax||20;pillStep=o.pillStep==null?5:o.pillStep;pillStart=o.pillStart||iso(new Date());applyExtra(o);put();location.reload()}catch(e){alert('Die Sicherung konnte nicht gelesen werden.')}};
exportData=async function(){const data=snapData(),name='planer-backup-'+iso(new Date())+'.json';
 try{const f=new File([data],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Planer Backup'});localStorage.setItem('lastExport',iso(new Date()));fillBk();return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=name;document.body.appendChild(a);a.click();a.remove();localStorage.setItem('lastExport',iso(new Date()));fillBk()};
importData=function(inp){const f=inp.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{try{const o=JSON.parse(r.result);if(!Array.isArray(o.items))throw 0;if(!confirm('Aktuelle Daten durch das Backup ersetzen?'))return;
  items=o.items;cats=o.cats||DEF;wcats=o.wcats||WDEF;routines=o.routines||[];log=o.log||[];goal=o.goal||3;theme=o.theme||0;pts=o.pts||[];garden=o.garden||[];inv=o.inv||[];migrate();pills=o.pills||{};pillT=o.pillT||'20:00';pillMax=o.pillMax||20;pillStep=o.pillStep==null?5:o.pillStep;pillStart=o.pillStart||iso(new Date());applyExtra(o);put();location.reload()}catch(e){alert('Diese Datei ist kein g\u00fcltiges Backup.')}};
 r.readAsText(f);inp.value=''};
fillW=function(){const box=$('wlist');if(!box)return;let l=items.filter(i=>i.type==='workout');
 if(wfav)l=l.filter(i=>i.fav);if(wcs.length)l=l.filter(i=>wcs.includes(i.wcat));
 const q=wq.trim().toLowerCase();if(q)l=l.filter(i=>(i.title+' '+(i.notes||'')+' '+(i.ex||[]).join(' ')).toLowerCase().includes(q));
 l=l.filter(durOk).sort((a,b)=>b.id-a.id);box.innerHTML=l.length?l.map(i=>card(i,iso(new Date()))).join(''):empty('Keine passenden Workouts.')};
function tWc(id){const k=wcs.indexOf(id);if(k>=0)wcs.splice(k,1);else wcs.push(id);render()}
const _r2=render;
render=function(){_r2();try{x2Render()}catch(e){console.error(e)}};
function x2Render(){const list=$('list');
 if(tab==='todo'){list.innerHTML=todoHtml()}
 else if(tab==='workout'){const sg=list.querySelector('.seg');if(!sg)return;
  sg.insertAdjacentHTML('beforeend',`<button class="${wmode==='plan'?'on':''}" onclick="setW('plan')">Planer</button>`);
  if(wmode==='plan'){let n=sg.nextElementSibling;while(n){const nx=n.nextElementSibling;n.remove();n=nx}sg.insertAdjacentHTML('afterend',plannerHtml())}
  else if(wmode==='vid'){const two=list.querySelector('.two'),oc=list.querySelector('.chips'),fb=list.querySelector('.fbar');
   if(two)two.insertAdjacentHTML('afterend','<button class="add" style="margin-top:8px;background:var(--card);color:var(--tx)" onclick="openCW()">&#9997;&#65039; Eigenes Workout erstellen</button>');
   if(oc&&!oc.closest('.fbar'))oc.remove();
   if(fb){fb.innerHTML=`<input id="wq" type="search" placeholder="Workouts suchen..." value="${esc(wq)}" oninput="wq=this.value;fillW()"><div class="chips"><span class="chip ${wfav?'on':''}" onclick="wfav=!wfav;render()">&#10084; Favoriten</span>${wcats.map(c=>`<span class="chip ${wcs.includes(c.id)?'on':''}" onclick="tWc('${c.id}')">${esc(c.name)}</span>`).join('')}</div><div class="chips">${DURS.map(d=>`<span class="chip ${wdur===d[0]?'on':''}" onclick="wdur='${d[0]}';render()">${d[1]}</span>`).join('')}</div>`;fillW()}}}}
applyTheme();render();
