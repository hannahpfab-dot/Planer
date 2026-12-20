const $=id=>document.getElementById(id);
const d=$('d'),dc=$('dc'),dr=$('dr'),ds=$('ds'),dsh=$('dsh');
function iso0(){const z=new Date();z.setMinutes(z.getMinutes()-z.getTimezoneOffset());return z.toISOString().slice(0,10)}
const L=(k,v)=>{try{const x=JSON.parse(localStorage.getItem(k));return x==null?v:x}catch(e){return v}};
const DEF=[{id:'lernen',name:'Lernen',color:'#3b82f6'},{id:'sport',name:'Sport',color:'#22c55e'},{id:'termin',name:'Termin',color:'#ef4444'},{id:'sonstiges',name:'Sonstiges',color:'#f59e0b'}];
const WDEF=[{id:'cardio',name:'Cardio'},{id:'bauch',name:'Bauch'},{id:'beine',name:'Beine'},{id:'dehnen',name:'Dehnen'}];
const THEMES=[['#7c5cff','#ff7eb6'],['#2563eb','#22d3ee'],['#10b981','#a3e635'],['#f97316','#f43f5e'],['#ec4899','#8b5cf6']];
const em=c=>`<span class="em">${c}</span>`;
const bon=(a,b,c)=>`<svg viewBox="0 0 100 100"><path d="M26 76h48l-6 16H32z" fill="#9a5b3a"/><path d="M50 76c-3-12 7-18 0-30" stroke="#6b4423" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="34" rx="24" ry="15" fill="${a}"/><ellipse cx="32" cy="50" rx="15" ry="10" fill="${b}"/><ellipse cx="69" cy="48" rx="16" ry="10" fill="${c}"/></svg>`;
const PLANTS=[
{k:'stone',n:'Stein',p:8,h:em('&#129704;')},{k:'sprout',n:'Setzling',p:5,h:em('&#127793;')},{k:'daisy',n:'G\u00e4nsebl\u00fcmchen',p:10,h:em('&#127804;')},
{k:'mush',n:'Pilz',p:12,h:em('&#127812;')},{k:'tulip',n:'Tulpe',p:15,h:em('&#127799;')},{k:'sun',n:'Sonnenblume',p:20,h:em('&#127803;')},
{k:'cactus',n:'Kaktus',p:20,h:em('&#127797;')},{k:'fly',n:'Schmetterling',p:25,h:em('&#129419;')},{k:'rose',n:'Rose',p:30,h:em('&#127801;')},
{k:'bamboo',n:'Bambus',p:35,h:em('&#127885;')},{k:'lantern',n:'Steinlaterne',p:45,h:em('&#127982;')},{k:'palm',n:'Palme',p:45,h:em('&#127796;')},
{k:'lotus',n:'Lotus',p:50,h:em('&#129719;')},{k:'bonsai',n:'Bonsai',p:60,h:bon('#4caf50','#43a047','#66bb6a')},{k:'sakura',n:'Kirschbl\u00fcte',p:70,h:em('&#127800;')},
{k:'tree',n:'Laubbaum',p:80,h:em('&#127795;')},{k:'pine',n:'Tanne',p:80,h:em('&#127794;')},{k:'bonsaiK',n:'Kirsch-Bonsai',p:100,h:bon('#f8a5c2','#f48fb1','#fbb6d0')},
{k:'bonsaiM',n:'Ahorn-Bonsai',p:120,h:bon('#e53935','#ef6c00','#f4511e')},{k:'torii',n:'Torii-Tor',p:200,h:em('&#9961;')}];
const plant=k=>PLANTS.find(x=>x.k===k)||PLANTS[0];
let cats=L('cats',DEF),wcats=L('wcats',WDEF),items=L('items',[]),routines=L('routines',[]),log=L('log',[]),goal=L('goal',3),theme=L('theme',0);
const PEN=10;
let pts=L('pts',[]),garden=L('garden',Array(12).fill(null)),pills=L('pills',{}),pillT=L('pillT','20:00'),pillMax=L('pillMax',20),pillStep=L('pillStep',5),pillStart=L('pillStart',iso0());
const OLD={lernen:'lernen',workout:'sport',termin:'termin'};
items.forEach(i=>{if(!i.type)i.type=(i.cat==='Workout'||i.link)?'workout':(i.time?'plan':'todo');
 if(!i.cat||['Lernen','Workout','Termin','Sonstiges'].includes(i.cat))i.cat=OLD[String(i.cat||'').toLowerCase()]||'sonstiges';
 i.notes=i.notes||'';i.len=i.len||'';i.done=i.done||{};i.wcat=i.wcat||'';i.fav=!!i.fav;i.end=i.end||''});
let tab=localStorage.getItem('tab')||'plan',cur=new Date(),cm=new Date(),cw=new Date(),editId=null,fType='plan',wf='all',cMode='cal',scrollNow=true,wmode='vid',cmode='month',rEdit=null,rSel=[],plotSel=0,tt=0,tmode='open';cm.setDate(1);
const catOf=id=>cats.find(c=>c.id===id)||{name:'Ohne',color:'#9ca3af'};
const wcatOf=id=>wcats.find(c=>c.id===id);
const iso=x=>{const z=new Date(x);z.setMinutes(z.getMinutes()-z.getTimezoneOffset());return z.toISOString().slice(0,10)};
const put=()=>{[['items',items],['cats',cats],['wcats',wcats],['routines',routines],['log',log],['goal',goal],['theme',theme],['pts',pts],['garden',garden],['pills',pills],['pillT',pillT],['pillMax',pillMax],['pillStep',pillStep],['pillStart',pillStart]].forEach(([k,v])=>localStorage.setItem(k,JSON.stringify(v)))};
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ICON={todo:'&#9989;',workout:'&#128170;',plan:'&#128197;'};
const NAME={todo:'To-do',workout:'Workout',plan:'Termin'};
const DN=['Mo','Di','Mi','Do','Fr','Sa','So'];
const bal=()=>pts.reduce((s,x)=>s+x.p,0);
const fmt=n=>(n>0?'+':n<0?'-':'')+Math.abs(n);
if(localStorage.getItem('pillStart')==null)put();
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2400)}
function earn(ref,p,l){if(pts.some(x=>x.ref===ref))return;pts.push({d:iso(new Date()),ref:ref,p:p});toast('+'+p+' Punkte: '+l)}
function applyTheme(){const t=THEMES[theme]||THEMES[0];document.documentElement.style.setProperty('--ac',t[0]);document.documentElement.style.setProperty('--ac2',t[1]);setIcon(t)}
function setIcon(t){try{const c=document.createElement('canvas');c.width=c.height=180;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,180,180);g.addColorStop(0,t[0]);g.addColorStop(1,t[1]);x.fillStyle=g;x.fillRect(0,0,180,180);x.strokeStyle='#fff';x.lineCap='round';x.lineJoin='round';x.lineWidth=9;x.beginPath();x.arc(90,90,58,0,7);x.stroke();x.lineWidth=15;x.beginPath();x.moveTo(60,92);x.lineTo(82,114);x.lineTo(122,66);x.stroke();let l=document.querySelector('link[rel=apple-touch-icon]');if(!l){l=document.createElement('link');l.rel='apple-touch-icon';document.head.appendChild(l)}l.href=c.toDataURL('image/png')}catch(e){}}
function monday(x){const z=new Date(x);z.setHours(12,0,0,0);z.setDate(z.getDate()-(z.getDay()+6)%7);return z}
function ytId(u){const m=u.match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/);return m?m[1]:null}
function go(t){tab=t;scrollNow=true;localStorage.setItem('tab',t);render();window.scrollTo(0,0)}
function shift(n){if(tab==='cal'){if(cmode==='month')cm.setMonth(cm.getMonth()+n);else cw.setDate(cw.getDate()+7*n)}else{cur.setDate(cur.getDate()+n)}scrollNow=true;render()}
function today(){cur=new Date();cw=new Date();cm=new Date();cm.setDate(1);scrollNow=true;render()}
function occurs(i,day){if(!i.date)return false;if(i.date===day)return true;if(day<i.date)return false;
 const diff=Math.round((new Date(day)-new Date(i.date))/864e5);
 return i.rep==='d'||(i.rep==='w'&&diff%7===0)}
const key=(i,day)=>i.rep?day:(i.date||'x');
const show=(id,b)=>{$(id).style.display=b?'':'none'};
const hasLog=(id,day)=>log.some(l=>l.d===day&&l.id===id);
function togLog(id,day){if(hasLog(id,day)){log=log.filter(l=>!(l.d===day&&l.id===id))}else{log.push({d:day,id:id});earn('w:'+id+':'+day,typeof id==='string'?15:10,typeof id==='string'?'Routine':'Workout')}put();render()}
function weekCount(){const a=monday(new Date()),s=iso(a);a.setDate(a.getDate()+6);const e=iso(a);return log.filter(l=>l.d>=s&&l.d<=e).length}
function streak(){const s=new Set(log.map(l=>l.d));const z=new Date();if(!s.has(iso(z)))z.setDate(z.getDate()-1);let n=0;while(s.has(iso(z))){n++;z.setDate(z.getDate()-1)}return n}
function setGoal(){const v=parseInt(prompt('Wie viele Workouts pro Woche?',goal),10);if(v>0&&v<=14){goal=v;put();render()}}
function pillNow(){const n=new Date(),a=(pillT||'20:00').split(':').map(Number),pl=new Date(n);pl.setHours(a[0],a[1],0,0);const late=Math.max(0,Math.floor((n-pl)/36e5));return{late:late,p:Math.max(-PEN,pillMax-pillStep*late)}}
function takePill(){const t=iso(new Date()),r=pillNow(),n=new Date();if(pills[t])return;
 pills[t]={t:String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0'),p:r.p};
 pts.push({d:t,ref:'pill:'+t,p:r.p});put();render();toast(r.p>0?fmt(r.p)+' Punkte: Pille':(r.p===0?'Notiert. Besser sp\u00e4t als gar nicht!':fmt(r.p)+' Punkte. Besser sp\u00e4t als gar nicht!'))}
function pillUndo(){const t=iso(new Date());delete pills[t];pts=pts.filter(x=>x.ref!=='pill:'+t);put();render()}
function yday(){const z=new Date();z.setDate(z.getDate()-1);return iso(z)}
function pillFix(){const y=yday();pts=pts.filter(x=>x.ref!=='pillmiss:'+y);pills[y]={t:'nachgetragen',p:0};put();render()}
function settlePills(){const t=iso(new Date());let z=new Date(pillStart+'T12:00:00'),n=0,c=false;
 while(iso(z)<t&&n++<90){const k=iso(z);if(!pills[k]&&!pts.some(x=>x.ref==='pillmiss:'+k)){pts.push({d:k,ref:'pillmiss:'+k,p:-PEN});c=true;toast('Pille nicht eingetragen: -'+PEN+' Punkte')}z.setDate(z.getDate()+1)}
 if(c)put()}
function pillCard(tod){const p=pills[tod],y=yday(),miss=pts.some(x=>x.ref==='pillmiss:'+y);
 const fix=miss?`<div class="note" style="margin:0 6px 8px">Gestern fehlt die Pille (-${PEN}). <button class="und" onclick="pillFix()">Nachtragen (0 Punkte)</button></div>`:'';
 if(p)return `<div class="pill ok"><div>&#128138; <b>Pille genommen</b><small>um ${esc(p.t)} Uhr &middot; ${fmt(p.p)} Punkte</small></div><button class="und" onclick="pillUndo()">R&uuml;ckg&auml;ngig</button></div>${fix}`;
 const r=pillNow();return `<div class="pill"><div>&#128138; <b>Pille</b><small>geplant ${esc(pillT)} Uhr &middot; jetzt ${fmt(r.p)} Punkte</small></div><button class="add" onclick="takePill()">Genommen</button></div>${fix}`}
function savePill(){const t=$('s_t').value,m=parseInt($('s_m').value,10),s=parseInt($('s_s').value,10);if(t)pillT=t;if(m>0)pillMax=m;if(s>=0)pillStep=s;put();render()}
function openD(type,it,time){editId=it?it.id:null;fType=it?it.type:type;
 const w=fType==='workout',p=fType==='plan';
 $('dt').textContent=(it?'Bearbeiten: ':'Neu: ')+NAME[fType];
 show('r_l',w);show('r_len',w);show('r_hh',fType!=='todo');show('r_r',fType!=='todo');show('r_c',w||p);
 $('c_lab').textContent=w?'Workout-Kategorie':'Kategorie (Farbe im Kalender)';
 $('f_c').innerHTML=w?'<option value="">Keine</option>'+wcats.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join(''):cats.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('');
 $('f_c').value=it?(w?it.wcat:it.cat):(w?'':(cats.some(c=>c.id==='termin')?'termin':(cats[0]?cats[0].id:'')));
 $('f_t').value=it?it.title:'';$('f_l').value=it?(it.link||''):'';$('f_len').value=it?(it.len||''):'';
 $('f_d').value=it?(it.date||''):(p?iso(cur):'');
 $('f_h').value=it?(it.time||''):(time||'');$('f_e').value=it?(it.end||''):'';$('f_n').value=it?(it.notes||''):'';$('f_r').value=it?(it.rep||''):'';d.showModal()}
function addAt(h){openD('plan',null,String(h).padStart(2,'0')+':00')}
function edit(id){openD(null,items.find(x=>x.id===id))}
function save(){const t=$('f_t').value.trim();if(!t)return;
 const w=fType==='workout',p=fType==='plan',nt=fType!=='todo';
 const o={title:t,type:fType,date:$('f_d').value,time:nt?$('f_h').value:'',end:nt?$('f_e').value:'',link:w?$('f_l').value.trim():'',len:w?$('f_len').value:'',cat:p?$('f_c').value:'',wcat:w?$('f_c').value:'',notes:$('f_n').value.trim(),rep:nt?$('f_r').value:''};
 if(!o.time||o.end<=o.time)o.end='';
 if(p&&!o.date)o.date=iso(cur);
 if(editId){Object.assign(items.find(x=>x.id===editId),o)}else{items.push(Object.assign({id:Date.now(),done:{},fav:false},o))}
 put();d.close();render()}
function openC(mode){cMode=mode;$('c_n').value='';show('c_col',mode==='cal');$('c_h').textContent=mode==='cal'?'Neue Kalender-Kategorie':'Neue Workout-Kategorie';dc.showModal()}
function saveC(){const n=$('c_n').value.trim();if(!n)return;
 if(cMode==='cal')cats.push({id:'c'+Date.now(),name:n,color:$('c_c').value});else wcats.push({id:'w'+Date.now(),name:n});
 put();dc.close();render()}
function delC(id){if(confirm('Kategorie l\u00f6schen?')){cats=cats.filter(c=>c.id!==id);put();render()}}
function delW(id){if(confirm('Kategorie l\u00f6schen?')){wcats=wcats.filter(c=>c.id!==id);if(wf===id)wf='all';put();render()}}
function setWf(x){wf=x;render()}
function fav(id){const i=items.find(x=>x.id===id);i.fav=!i.fav;put();render()}
function tog(id,day){const i=items.find(x=>x.id===id),k=key(i,day);i.done[k]=!i.done[k];if(i.type==='todo'){if(i.done[k]){i.doneAt=Date.now();earn('t:'+id+':'+k,5,'To-do')}else delete i.doneAt}put();render()}
function setT(m){tmode=m;render()}
function del(id){if(confirm('L\u00f6schen?')){items=items.filter(x=>x.id!==id);put();render()}}
function openR(id){rEdit=id||null;const r=routines.find(x=>x.id===id);rSel=r?r.vids.slice():[];$('r_n').value=r?r.name:'';pickHtml();dr.showModal()}
function pickHtml(){const v=items.filter(i=>i.type==='workout').sort((a,b)=>b.id-a.id);
 $('r_pick').innerHTML=v.length?v.map(i=>{const k=rSel.indexOf(i.id);return `<div class="pick ${k>=0?'on':''}" onclick="pickR(${i.id})"><span class="n">${k>=0?k+1:''}</span><span>${esc(i.title)}${i.len?' ('+esc(i.len)+' Min)':''}</span></div>`}).join(''):'<div class="note">Lege zuerst Workout-Videos an.</div>'}
function pickR(id){const k=rSel.indexOf(id);if(k>=0)rSel.splice(k,1);else rSel.push(id);pickHtml()}
function saveR(){const n=$('r_n').value.trim();if(!n||!rSel.length){alert('Bitte Name und mindestens ein Video w\u00e4hlen.');return}
 if(rEdit){const r=routines.find(x=>x.id===rEdit);r.name=n;r.vids=rSel.slice()}else routines.push({id:'r'+Date.now(),name:n,vids:rSel.slice()});
 put();dr.close();render()}
function delR(id){if(confirm('Routine l\u00f6schen?')){routines=routines.filter(r=>r.id!==id);put();render()}}
function setW(m){wmode=m;render()}
function setCal(m){cmode=m;render()}
function swHtml(){$('sws').innerHTML=THEMES.map((t,k)=>`<span class="sw ${k===theme?'on':''}" style="background:linear-gradient(135deg,${t[0]},${t[1]})" onclick="setTheme(${k})"></span>`).join('')}
function openS(){swHtml();$('s_t').value=pillT;$('s_m').value=pillMax;$('s_s').value=pillStep;ds.showModal()}
function setTheme(k){theme=k;put();applyTheme();swHtml()}
function openPlot(i){plotSel=i;if(garden[i]){const p=plant(garden[i]);if(confirm(p.n+' entfernen? Die Punkte bekommst du nicht zur\u00fcck.')){garden[i]=null;put();render()}return}
 $('shopbal').textContent='Dein Guthaben: '+bal()+' Punkte';
 $('shop').innerHTML=PLANTS.slice().sort((a,b)=>a.p-b.p).map(x=>`<div class="shop"><span class="ic">${x.h}</span><b>${x.n}</b><button ${bal()<x.p?'disabled':''} onclick="buy('${x.k}')">${x.p} &#129689;</button></div>`).join('');
 dsh.showModal()}
function buy(k){const x=plant(k);if(bal()<x.p){toast('Zu wenig Punkte');return}
 garden[plotSel]=k;pts.push({d:iso(new Date()),ref:'buy:'+Date.now(),p:-x.p});put();dsh.close();render();toast(x.n+' gepflanzt!')}
function expandCost(){return 40+20*(garden.length/4-3)}
function expand(){const c=expandCost();if(bal()<c){toast('Zu wenig Punkte');return}
 for(let k=0;k<4;k++)garden.push(null);pts.push({d:iso(new Date()),ref:'buy:'+Date.now(),p:-c});put();render();toast('Neues Beet!')}
async function exportData(){const data=JSON.stringify({v:3,items,cats,wcats,routines,log,goal,theme,pts,garden,pills,pillT,pillMax,pillStep,pillStart});
 const name='planer-backup-'+iso(new Date())+'.json';
 try{const f=new File([data],name,{type:'application/json'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Planer Backup'});return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=name;document.body.appendChild(a);a.click();a.remove()}
function importData(inp){const f=inp.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{try{const o=JSON.parse(r.result);if(!Array.isArray(o.items))throw 0;
  if(!confirm('Aktuelle Daten durch das Backup ersetzen?'))return;
  items=o.items;cats=o.cats||DEF;wcats=o.wcats||WDEF;routines=o.routines||[];log=o.log||[];goal=o.goal||3;theme=o.theme||0;
  pts=o.pts||[];garden=o.garden||Array(12).fill(null);pills=o.pills||{};pillT=o.pillT||'20:00';pillMax=o.pillMax||20;pillStep=o.pillStep==null?5:o.pillStep;pillStart=o.pillStart||iso(new Date());
  put();location.reload()}catch(e){alert('Diese Datei ist kein g\u00fcltiges Backup.')}};
 r.readAsText(f);inp.value=''}
const trange=i=>i.time?i.time+(i.end?'&ndash;'+i.end:''):'';
function card(i,day){const wo=i.type==='workout',ok=wo?hasLog(i.id,day):!!i.done[key(i,day)],pl=i.type==='plan',c=pl?catOf(i.cat):null;let m='',tag='';
 if(pl)tag=`<span class="tag" style="background:${c.color}">${esc(c.name)}</span>`;
 if(wo){const wc=wcatOf(i.wcat);if(wc)tag=`<span class="tag" style="background:#6b7280">${esc(wc.name)}</span>`;
  if(i.link){const id=ytId(i.link);
   if(id&&tab!=='plan')m=`<a class="vid" href="${esc(i.link)}" target="_blank" rel="noopener"><img loading="lazy" src="https://img.youtube.com/vi/${id}/mqdefault.jpg" alt="Video"><span>&#9654;</span>${i.len?`<em>${esc(i.len)} Min</em>`:''}</a>`;
   else m=`<a class="link" href="${esc(i.link)}" target="_blank" rel="noopener">&#9654; Video &ouml;ffnen</a>`}}
 const meta=[i.time?'&#128338; '+trange(i):'',(i.date&&tab!=='plan')?new Date(i.date).toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short'}):'',(i.len&&wo)?'&#9201; '+esc(i.len)+' Min':'',i.rep?'&#128257; '+(i.rep==='d'?'t&auml;glich':'w&ouml;chentlich'):''].filter(Boolean).join(' &middot; ');
 const like=wo?`<button class="like ${i.fav?'on':''}" onclick="fav(${i.id})">${i.fav?'&#10084;':'&#9825;'}</button>`:'';
 const chg=wo?`togLog(${i.id},'${day}')`:`tog(${i.id},'${day}')`;
 return `<div class="card ${ok?'done':''}" onclick="event.stopPropagation()" style="${c?'border-left-color:'+c.color:''}"><input type="checkbox" ${ok?'checked':''} onchange="${chg}"><div class="body"><div class="t" onclick="edit(${i.id})">${ICON[i.type]} ${esc(i.title)}</div><div class="meta">${tag}${meta}</div>${i.notes?`<div class="meta">${esc(i.notes)}</div>`:''}${m}</div><div class="side">${like}<button class="del" onclick="del(${i.id})">&#128465;</button></div></div>`}
function rcard(r,day){const vs=r.vids.map(id=>items.find(i=>i.id===id)).filter(Boolean),tot=vs.reduce((s,i)=>s+(parseInt(i.len,10)||0),0),ok=hasLog(r.id,day);
 const rows=vs.map((i,k)=>{const id=i.link?ytId(i.link):null;return `<a class="rv" href="${esc(i.link||'#')}" target="_blank" rel="noopener">${id?`<img loading="lazy" src="https://img.youtube.com/vi/${id}/mqdefault.jpg" alt="">`:'<span class="ph">&#9654;</span>'}<div><b>${k+1}. ${esc(i.title)}</b><small>${i.len?esc(i.len)+' Min':''}</small></div></a>`}).join('');
 return `<div class="card ${ok?'done':''}"><input type="checkbox" ${ok?'checked':''} onchange="togLog('${r.id}','${day}')"><div class="body"><div class="t" onclick="openR('${r.id}')">&#128260; ${esc(r.name)}</div><div class="meta">${vs.length} Videos${tot?' &middot; '+tot+' Min':''}</div>${rows}</div><div class="side"><button class="del" onclick="delR('${r.id}')">&#128465;</button></div></div>`}
const empty=t=>`<div class="empty">&#127807;<br>${t}</div>`;
const when=t=>t?new Date(t).toLocaleString('de-DE',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';
function dcard(i){return `<div class="card done"><div class="body"><div class="t">${esc(i.title)}</div><div class="meta">${i.doneAt?'erledigt '+when(i.doneAt):'erledigt'}</div></div><div class="side"><button class="und" onclick="tog(${i.id},'${iso(new Date())}')">&#8617; Zur&uuml;ckholen</button><button class="del" onclick="del(${i.id})">&#128465;</button></div></div>`}
const sh=i=>parseInt(i.time.slice(0,2),10);
const eh=i=>i.end?parseInt(i.end.slice(0,2),10)-(i.end.slice(3)==='00'?1:0):sh(i);
function render(){
 document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
 const nav=tab==='plan'||tab==='cal';
 $('prev').style.visibility=$('next').style.visibility=$('tdy').style.visibility=nav?'visible':'hidden';
 settlePills();$('bal').textContent=bal();
 const tod=iso(new Date());let h='';
 if(tab==='plan'){const day=iso(cur);
  $('title').textContent=cur.toLocaleDateString('de-DE',{weekday:'long'});
  $('sub').textContent=cur.toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'});
  const l=items.filter(i=>occurs(i,day)),un=l.filter(i=>!i.time),tm=l.filter(i=>i.time).sort((a,b)=>a.time.localeCompare(b.time));
  const nh=new Date().getHours();
  h='<button class="add" onclick="openD(\'plan\')">+ Neuer Termin</button>';
  if(day===tod)h+=pillCard(tod);
  if(un.length)h+='<h2>Ohne Uhrzeit</h2>'+un.map(i=>card(i,day)).join('');
  h+='<h2>Zeitleiste &ndash; tippe auf eine Stunde</h2><div class="tl">';
  for(let k=0;k<24;k++){const st=tm.filter(i=>sh(i)===k),co=tm.filter(i=>i.end&&sh(i)<k&&k<=eh(i));
   h+=`<div class="hr ${(day===tod&&k===nh)?'now':''}" id="h${k}" onclick="addAt(${k})"><div class="hl">${String(k).padStart(2,'0')}:00</div><div class="hc">${st.map(i=>card(i,day)).join('')}${co.map(i=>`<div class="cont" style="border-left-color:${i.type==='plan'?catOf(i.cat).color:'#9ca3af'}" onclick="event.stopPropagation();edit(${i.id})">&#8627; ${esc(i.title)} <small>bis ${i.end}</small></div>`).join('')}</div></div>`}
  h+='</div>'}
 else if(tab==='todo'){$('title').textContent='To-dos';$('sub').textContent='Jedes erledigte To-do bringt 5 Punkte';
  const l=items.filter(i=>i.type==='todo').sort((a,b)=>(a.date||'9').localeCompare(b.date||'9'));
  const op=l.filter(i=>!i.done[key(i,tod)]),dn=l.filter(i=>i.done[key(i,tod)]).sort((a,b)=>(b.doneAt||0)-(a.doneAt||0));
  h=`<div class="seg"><button class="${tmode==='open'?'on':''}" onclick="setT('open')">Offen (${op.length})</button><button class="${tmode==='done'?'on':''}" onclick="setT('done')">Erledigt (${dn.length})</button></div>`;
  if(tmode==='open')h+='<button class="add" style="margin:8px 0" onclick="openD(\'todo\')">+ Neues To-do</button>'+(op.length?op.map(i=>card(i,tod)).join(''):empty('Alles erledigt. Gut gemacht!'));
  else h+=(dn.length?dn.slice(0,30).map(dcard).join('')+(dn.length>30?'<div class="note" style="text-align:center">Es werden die letzten 30 angezeigt.</div>':''):empty('Noch nichts erledigt.'))}
 else if(tab==='workout'){$('title').textContent='Workouts';$('sub').textContent='Videos, Routinen und Wochenziel';
  const n=weekCount(),dots=Array.from({length:Math.min(goal,14)},(_,k)=>`<i class="${k<n?'on':''}"></i>`).join('');
  h=`<div class="goal" style="margin-top:18px" onclick="setGoal()"><div><b>${n}/${goal}</b><small>diese Woche</small></div><div class="pr">${dots}</div><div class="streak">&#128293; ${streak()}</div></div>`;
  h+=`<div class="seg"><button class="${wmode==='vid'?'on':''}" onclick="setW('vid')">Videos</button><button class="${wmode==='rt'?'on':''}" onclick="setW('rt')">Routinen</button></div>`;
  if(wmode==='vid'){
   let l=items.filter(i=>i.type==='workout');
   if(wf==='fav')l=l.filter(i=>i.fav);else if(wf!=='all')l=l.filter(i=>i.wcat===wf);
   l.sort((a,b)=>b.id-a.id);
   const chip=(x,t)=>`<span class="chip ${wf===x?'on':''}" onclick="setWf('${x}')">${t}</span>`;
   h+='<div class="two"><button class="add" onclick="openD(\'workout\')">+ Neues Video</button><button class="add" onclick="openC(\'workout\')">+ Kategorie</button></div>';
   h+='<div class="chips">'+chip('all','Alle')+chip('fav','&#10084; Favoriten')+wcats.map(c=>chip(c.id,esc(c.name))).join('')+'</div>';
   h+=l.length?l.map(i=>card(i,tod)).join(''):empty('Keine Videos in dieser Auswahl.');
   h+='<h2>Kategorien verwalten</h2><div class="chips">'+wcats.map(c=>`<span class="chip">${esc(c.name)}<b onclick="delW('${c.id}')">&times;</b></span>`).join('')+'</div>'}
  else{h+='<button class="add" onclick="openR()">+ Neue Routine</button>'+(routines.length?routines.map(r=>rcard(r,tod)).join(''):empty('Noch keine Routinen. Kombiniere mehrere Videos zu einem Ablauf.'))}}
 else if(tab==='garden'){$('title').textContent='Garten';$('sub').textContent='Sammle Punkte und gestalte deinen Garten';
  const earned=pts.filter(x=>x.d===tod&&x.p>0).reduce((s,x)=>s+x.p,0);
  h=`<div class="goal" style="margin-top:18px"><div><b>&#129689; ${bal()}</b><small>Punkte</small></div><div style="flex:1;font-size:12px;color:var(--mu)">Heute +${earned}<br>To-do +5 &middot; Workout +10 &middot; Routine +15<br>Pille +${pillMax} bis -${PEN}</div></div>`;
  h+=pillCard(tod);
  h+=`<div class="scene"><svg class="sky" viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice"><circle cx="335" cy="40" r="20" style="fill:var(--sun)"/><g style="fill:var(--cloud)"><ellipse cx="70" cy="36" rx="30" ry="10"/><ellipse cx="94" cy="30" rx="20" ry="9"/><ellipse cx="215" cy="22" rx="26" ry="8"/><ellipse cx="236" cy="18" rx="14" ry="6"/></g><path d="M0 102Q60 58 140 92T280 88T400 82V130H0Z" style="fill:var(--hill1)"/><path d="M0 118Q90 86 190 110T400 102V130H0Z" style="fill:var(--g1)"/></svg><div class="fence"></div><div class="butter">&#129419;</div><div class="lawn">`+garden.map((k,i)=>`<div class="slot ${Math.floor(i/4)%2?'off':''} ${k?'':'free'}" onclick="openPlot(${i})">${k?plant(k).h:'<div class="mound">+</div>'}</div>`).join('')+`</div><div class="edge">&#127807; &#127804; &#127811; &#127807; &#127804; &#127811; &#127807;</div></div>`;
  h+=`<button class="add" style="margin-top:14px" onclick="expand()">+ Beet erweitern (${expandCost()} Punkte)</button>`}
 else{const seg=`<div class="seg"><button class="${cmode==='month'?'on':''}" onclick="setCal('month')">Monat</button><button class="${cmode==='week'?'on':''}" onclick="setCal('week')">Woche</button></div>`;
  const btn='<div class="two"><button class="add" onclick="openD(\'plan\')">+ Termin</button><button class="add" onclick="openC(\'cal\')">+ Kategorie</button></div>';
  const inCal=ds=>items.filter(i=>i.type!=='workout'&&occurs(i,ds));
  if(cmode==='month'){const y=cm.getFullYear(),m=cm.getMonth();
   $('title').textContent=cm.toLocaleDateString('de-DE',{month:'long',year:'numeric'});$('sub').textContent='Tippe auf einen Tag';
   const off=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate();
   h=seg+btn+'<div class="cal">'+DN.map(x=>`<div class="h">${x}</div>`).join('');
   for(let k=0;k<off;k++)h+='<button class="x"></button>';
   for(let k=1;k<=n;k++){const ds=`${y}-${String(m+1).padStart(2,'0')}-${String(k).padStart(2,'0')}`;
    const on=inCal(ds),cs=[...new Set(on.filter(i=>i.type==='plan').map(i=>catOf(i.cat).color))];
    if(on.some(i=>i.type!=='plan'))cs.push('#9ca3af');
    h+=`<button class="${ds===tod?'today':''}" onclick="goDay(${y},${m},${k})">${k}<span class="dots">${cs.slice(0,4).map(c=>`<i style="background:${c}"></i>`).join('')}</span></button>`}
   h+='</div>'}
  else{const ws=monday(cw),we=new Date(ws);we.setDate(we.getDate()+6);const f=x=>x.toLocaleDateString('de-DE',{day:'numeric',month:'short'});
   $('title').textContent=f(ws)+' - '+f(we);$('sub').textContent='Wochenansicht';
   h=seg+btn;
   for(let k=0;k<7;k++){const z=new Date(ws);z.setDate(z.getDate()+k);const ds=iso(z);
    const on=inCal(ds).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
    h+=`<div class="wd ${ds===tod?'today':''}" onclick="goDay(${z.getFullYear()},${z.getMonth()},${z.getDate()})"><div class="wh"><b>${DN[k]}</b><span>${z.getDate()}</span></div><div class="wc">${on.length?on.map(i=>`<div class="wi" style="border-left-color:${i.type==='plan'?catOf(i.cat).color:'#9ca3af'}">${i.time?'<small>'+trange(i)+'</small> ':''}${esc(i.title)}</div>`).join(''):'<div class="meta">&ndash;</div>'}</div></div>`}}
  h+='<h2>Kategorien f&uuml;r Termine</h2><div class="chips">'+cats.map(c=>`<span class="chip"><i style="background:${c.color}"></i>${esc(c.name)}<b onclick="delC('${c.id}')">&times;</b></span>`).join('')+'</div>'}
 $('list').innerHTML=h;
 if(tab==='plan'&&scrollNow){scrollNow=false;const k=iso(cur)===tod?new Date().getHours():7;const e=$('h'+k);if(e)e.scrollIntoView({block:'start'})}}
function goDay(y,m,k){cur=new Date(y,m,k);go('plan')}
let sx=0,sy=0;
document.addEventListener('touchstart',e=>{sx=e.changedTouches[0].clientX;sy=e.changedTouches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{if(d.open||dc.open||dr.open||ds.open||dsh.open||(tab!=='plan'&&tab!=='cal'))return;
 const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
 if(Math.abs(dx)>70&&Math.abs(dy)<40)shift(dx<0?1:-1)},{passive:true});
applyTheme();render();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
