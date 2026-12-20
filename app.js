const $=id=>document.getElementById(id);
const d=$('d'),dc=$('dc'),dr=$('dr'),ds=$('ds'),dsh=$('dsh');
function iso0(){const z=new Date();z.setMinutes(z.getMinutes()-z.getTimezoneOffset());return z.toISOString().slice(0,10)}
const L=(k,v)=>{try{const x=JSON.parse(localStorage.getItem(k));return x==null?v:x}catch(e){return v}};
const DEF=[{id:'lernen',name:'Lernen',color:'#3b82f6'},{id:'sport',name:'Sport',color:'#22c55e'},{id:'termin',name:'Termin',color:'#ef4444'},{id:'sonstiges',name:'Sonstiges',color:'#f59e0b'}];
const WDEF=[{id:'cardio',name:'Cardio'},{id:'bauch',name:'Bauch'},{id:'beine',name:'Beine'},{id:'dehnen',name:'Dehnen'}];
const THEMES=[
{n:'Sunset',bg:'#f7ecd6',card:'#fffaf0',tx:'#3a2a1f',mu:'#8b7765',ac:'#e2703a',ac2:'#f4b942',ac3:'#b5483a',ink:'#3a2a1f',on:'#fff8ea'},
{n:'Salbei',bg:'#eef0df',card:'#fbfcf2',tx:'#2f3a2b',mu:'#7a8672',ac:'#7d9a6a',ac2:'#e9b872',ac3:'#c9735f',ink:'#2f3a2b',on:'#ffffff'},
{n:'Ros\u00e9',bg:'#f9e8e4',card:'#fff6f3',tx:'#4a2430',mu:'#94707a',ac:'#d9687b',ac2:'#f2b8a2',ac3:'#8e3b52',ink:'#4a2430',on:'#ffffff'},
{n:'Petrol',bg:'#e6f0ea',card:'#f7fbf6',tx:'#1f3a3d',mu:'#6b8785',ac:'#2a8c8c',ac2:'#f2a65a',ac3:'#d1495b',ink:'#1f3a3d',on:'#ffffff'},
{n:'Kirsche',bg:'#f6e9dc',card:'#fffaf3',tx:'#2b2a4c',mu:'#75708f',ac:'#c8352f',ac2:'#f0b429',ac3:'#2b2a4c',ink:'#2b2a4c',on:'#fff6ec'},
{n:'Lavendel',bg:'#efe9f6',card:'#fbf8ff',tx:'#35294f',mu:'#85799f',ac:'#8a6fc4',ac2:'#f4b6c2',ac3:'#5a4a8a',ink:'#35294f',on:'#ffffff'},
{n:'Senf',bg:'#f5e9c0',card:'#fff9e0',tx:'#3d3318',mu:'#8a7d4f',ac:'#d4a017',ac2:'#a9c46c',ac3:'#a8501e',ink:'#3d3318',on:'#3d3318'},
{n:'Pool',bg:'#e4f0f7',card:'#f8fcff',tx:'#1f3550',mu:'#6b87a0',ac:'#4a90c2',ac2:'#f7c6a3',ac3:'#e2706b',ink:'#1f3550',on:'#ffffff'},
{n:'Mitternacht',bg:'#1d2038',card:'#2a2d4d',tx:'#f4ead5',mu:'#a5a2c0',ac:'#ff8a5c',ac2:'#ffd166',ac3:'#ef476f',ink:'#0e1022',on:'#1d2038'},
{n:'Kakao',bg:'#2b211c',card:'#3a2d26',tx:'#f3e6d3',mu:'#b59f8b',ac:'#d98b4f',ac2:'#e9c46a',ac3:'#c4705a',ink:'#17110e',on:'#2b211c'}];
const em=c=>`<span class="em">${c}</span>`;
const bon=(a,b,c)=>`<svg viewBox="0 0 100 100"><path d="M26 76h48l-6 16H32z" fill="#9a5b3a"/><path d="M50 76c-3-12 7-18 0-30" stroke="#6b4423" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse class="can" cx="50" cy="34" rx="24" ry="15" fill="${a}"/><ellipse class="can" cx="32" cy="50" rx="15" ry="10" fill="${b}"/><ellipse class="can" cx="69" cy="48" rx="16" ry="10" fill="${c}"/></svg>`;
const PLANTS=[
{k:'stone',s:0.7,a:0,n:'Stein',p:8,h:em('&#129704;')},{k:'sprout',s:0.7,a:4,n:'Setzling',p:5,h:em('&#127793;')},{k:'daisy',s:0.8,a:4,n:'G\u00e4nsebl\u00fcmchen',p:10,h:em('&#127804;')},
{k:'mush',s:0.6,a:0.6,n:'Pilz',p:12,h:em('&#127812;')},{k:'tulip',s:0.9,a:4,n:'Tulpe',p:15,h:em('&#127799;')},{k:'sun',s:1.1,a:3,n:'Sonnenblume',p:20,h:em('&#127803;')},
{k:'cactus',s:0.9,a:0.8,n:'Kaktus',p:20,h:em('&#127797;')},{k:'fly',s:0.6,a:'f',n:'Schmetterling',p:25,h:em('&#129419;')},{k:'rose',s:0.9,a:3,n:'Rose',p:30,h:em('&#127801;')},
{k:'bamboo',s:1.3,a:3.5,n:'Bambus',p:35,h:em('&#127885;')},{k:'lantern',s:0.9,a:0,n:'Steinlaterne',p:45,h:em('&#127982;')},{k:'palm',s:1.4,a:2.5,n:'Palme',p:45,h:em('&#127796;')},
{k:'lotus',s:0.9,a:1.5,n:'Lotus',p:50,h:em('&#129719;')},{k:'bonsai',s:1,a:1.2,n:'Bonsai',p:60,h:bon('#4caf50','#43a047','#66bb6a')},{k:'sakura',s:1.4,a:1.5,n:'Kirschbl\u00fcte',p:70,h:em('&#127800;')},
{k:'tree',s:1.6,a:1.4,n:'Laubbaum',p:80,h:em('&#127795;')},{k:'pine',s:1.5,a:1.2,n:'Tanne',p:80,h:em('&#127794;')},{k:'bonsaiK',s:1,a:1.2,n:'Kirsch-Bonsai',p:100,h:bon('#f8a5c2','#f48fb1','#fbb6d0')},
{k:'bonsaiM',s:1,a:1.2,n:'Ahorn-Bonsai',p:120,h:bon('#e53935','#ef6c00','#f4511e')},{k:'torii',s:1.4,a:0,n:'Torii-Tor',p:200,h:em('&#9961;')}];
const plant=k=>PLANTS.find(x=>x.k===k)||PLANTS[0];
let cats=L('cats',DEF),wcats=L('wcats',WDEF),items=L('items',[]),routines=L('routines',[]),log=L('log',[]),goal=L('goal',3),theme=L('theme',0);
const PEN=10;
let pts=L('pts',[]),garden=L('garden',[]),inv=L('inv',[]),pills=L('pills',{}),pillT=L('pillT','20:00'),pillMax=L('pillMax',20),pillStep=L('pillStep',5),pillStart=L('pillStart',iso0());
function migrate(){if(garden.some(x=>x===null||typeof x==='string')){const ng=[];garden.forEach((k,i)=>{if(k){const c=i%4,r=Math.floor(i/4);ng.push({id:'g'+i+'m',k:k,x:14+c*24+(r%2?7:0),y:Math.min(92,48+r*12)})}});garden=ng}}
const OLD={lernen:'lernen',workout:'sport',termin:'termin'};
items.forEach(i=>{if(!i.type)i.type=(i.cat==='Workout'||i.link)?'workout':(i.time?'plan':'todo');
 if(!i.cat||['Lernen','Workout','Termin','Sonstiges'].includes(i.cat))i.cat=OLD[String(i.cat||'').toLowerCase()]||'sonstiges';
 i.notes=i.notes||'';i.len=i.len||'';i.done=i.done||{};i.wcat=i.wcat||'';i.fav=!!i.fav;i.end=i.end||''});
let tab=localStorage.getItem('tab')||'plan',cur=new Date(),cm=new Date(),cw=new Date(),editId=null,fType='plan',wf='all',cMode='cal',scrollNow=true,wmode='vid',cmode='month',rEdit=null,rSel=[],tt=0,tmode='open',dg=null,lastPlaced=null;cm.setDate(1);
const catOf=id=>cats.find(c=>c.id===id)||{name:'Ohne',color:'#9ca3af'};
const wcatOf=id=>wcats.find(c=>c.id===id);
const iso=x=>{const z=new Date(x);z.setMinutes(z.getMinutes()-z.getTimezoneOffset());return z.toISOString().slice(0,10)};
const put=()=>{[['items',items],['cats',cats],['wcats',wcats],['routines',routines],['log',log],['goal',goal],['theme',theme],['pts',pts],['garden',garden],['inv',inv],['pills',pills],['pillT',pillT],['pillMax',pillMax],['pillStep',pillStep],['pillStart',pillStart]].forEach(([k,v])=>localStorage.setItem(k,JSON.stringify(v)))};
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ICON={todo:'&#9989;',workout:'&#128170;',plan:'&#128197;'};
const NAME={todo:'To-do',workout:'Workout',plan:'Termin'};
const DN=['Mo','Di','Mi','Do','Fr','Sa','So'];
const bal=()=>pts.reduce((s,x)=>s+x.p,0);
const fmt=n=>(n>0?'+':n<0?'-':'')+Math.abs(n);
migrate();
if(localStorage.getItem('pillStart')==null||localStorage.getItem('inv')==null)put();
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2400)}
function earn(ref,p,l){if(pts.some(x=>x.ref===ref))return;pts.push({d:iso(new Date()),ref:ref,p:p});toast('+'+p+' Punkte: '+l)}
const rgba=(h,al)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${(n>>8)&255},${n&255},${al})`};
function applyTheme(){const t=THEMES[theme]||THEMES[0],s=document.documentElement.style;
 [['bg',t.bg],['card',t.card],['tx',t.tx],['mu',t.mu],['ac',t.ac],['ac2',t.ac2],['ac3',t.ac3],['ink',t.ink],['on',t.on],['bd',rgba(t.ink,.18)]].forEach(([k,v])=>s.setProperty('--'+k,v));setIcon(t)}
function setIcon(t){try{const c=document.createElement('canvas');c.width=c.height=180;const x=c.getContext('2d');x.fillStyle=t.ac;x.fillRect(0,0,180,180);x.fillStyle=t.ac2;x.beginPath();x.arc(90,90,62,0,7);x.fill();x.strokeStyle=t.ink;x.lineCap='round';x.lineJoin='round';x.lineWidth=9;x.stroke();x.lineWidth=15;x.beginPath();x.moveTo(60,92);x.lineTo(82,114);x.lineTo(122,66);x.stroke();let l=document.querySelector('link[rel=apple-touch-icon]');if(!l){l=document.createElement('link');l.rel='apple-touch-icon';document.head.appendChild(l)}l.href=c.toDataURL('image/png')}catch(e){}}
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
 show('r_l',w);show('r_len',w);show('r_hh',fType!=='todo');show('r_r',fType!=='todo');show('r_c',w||p);show('f_del',!!it);
 $('c_lab').textContent=w?'Workout-Kategorie':'Kategorie (Farbe im Kalender)';
 $('f_c').innerHTML=w?'<option value="">Keine</option>'+wcats.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join(''):cats.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('');
 $('f_c').value=it?(w?it.wcat:it.cat):(w?'':(cats.some(c=>c.id==='termin')?'termin':(cats[0]?cats[0].id:'')));
 $('f_t').value=it?it.title:'';$('f_l').value=it?(it.link||''):'';$('f_len').value=it?(it.len||''):'';
 $('f_d').value=it?(it.date||''):(p?iso(cur):'');
 $('f_h').value=it?(it.time||''):(time||'');$('f_e').value=it?(it.end||''):'';$('f_n').value=it?(it.notes||''):'';$('f_r').value=it?(it.rep||''):'';d.showModal()}
function delCur(){if(editId&&confirm('L\u00f6schen?')){items=items.filter(x=>x.id!==editId);put();d.close();render()}}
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
function swHtml(){$('sws').innerHTML=THEMES.map((t,k)=>`<div class="swb ${k===theme?'on':''}" onclick="setTheme(${k})"><span class="sw" style="background:linear-gradient(135deg,${t.ac} 50%,${t.ac2} 50%)"></span><small>${t.n}</small></div>`).join('')}
function openS(){swHtml();$('s_t').value=pillT;$('s_m').value=pillMax;$('s_s').value=pillStep;ds.showModal()}
function setTheme(k){theme=k;put();applyTheme();swHtml()}
function openShop(){shopHtml();dsh.showModal()}
function shopHtml(){$('shopbal').textContent='Dein Guthaben: '+bal()+' Punkte';
 $('shop').innerHTML=PLANTS.slice().sort((a,b)=>a.p-b.p).map(x=>`<div class="shop"><span class="ic">${x.h}</span><b>${x.n}</b><button ${bal()<x.p?'disabled':''} onclick="buy('${x.k}')">${x.p} &#129689;</button></div>`).join('')}
function buy(k){const x=plant(k);if(bal()<x.p){toast('Zu wenig Punkte');return}
 inv.push({id:'i'+Date.now()+Math.floor(Math.random()*1000),k:k});pts.push({d:iso(new Date()),ref:'buy:'+Date.now()+Math.random(),p:-x.p});put();shopHtml();render();toast(x.n+' liegt im Inventar. Zieh es in den Garten!')}
const hs=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))%997;return h/997};
function gitem(g){const p=plant(g.k),sc=(0.62+0.7*(g.y-40)/54)*(p.s||1),r=hs(g.id),fl=p.a==='f',amp=fl?0:p.a;
 return `<div class="gi ${amp===0&&!fl?'still':''}" id="${g.id}" style="left:${g.x}%;top:${g.y}%;z-index:${Math.round(g.y*10)};--sc:${sc.toFixed(3)}" onpointerdown="dragStart(event,'gi','${g.id}')"><div class="gsh"></div><div class="gin ${fl?'fl':''}" style="--amp:${amp}deg;--dur:${(3.4+r*2.6).toFixed(2)}s;--del:-${(r*6).toFixed(2)}s">${p.h}</div></div>`}
function skyMode(){const h=new Date().getHours();return(h<6||h>=21)?'night':(h<8||h>=19)?'dusk':'day'}
function sceneHtml(){const m=skyMode();
 const stars=[[30,20],[70,12],[120,30],[170,16],[215,8],[260,26],[300,14],[355,22],[390,10],[100,8]].map((s,i)=>`<circle class="star" cx="${s[0]}" cy="${s[1]}" r="1.3" style="animation-delay:-${(i*0.7).toFixed(1)}s"/>`).join('');
 const ff=[[12,52],[30,70],[52,60],[70,80],[85,55],[22,88],[60,92]].map((p,i)=>`<i class="ff" style="left:${p[0]}%;top:${p[1]}%;animation-delay:-${(i*1.3).toFixed(1)}s"></i>`).join('');
 return `<div class="scene ${m}" id="scene"><svg class="sky" viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice"><g class="stars">${stars}</g><circle class="glow" cx="335" cy="40" r="34" style="fill:var(--sun)"/><circle class="sun" cx="335" cy="40" r="20" style="fill:var(--sun)"/><g style="fill:var(--cloud)"><g class="c1"><ellipse cx="70" cy="36" rx="30" ry="10"/><ellipse cx="94" cy="30" rx="20" ry="9"/></g><g class="c2"><ellipse cx="215" cy="22" rx="26" ry="8"/><ellipse cx="236" cy="18" rx="14" ry="6"/></g></g><path d="M0 102Q60 58 140 92T280 88T400 82V130H0Z" style="fill:var(--hill1)"/><path d="M0 118Q90 86 190 110T400 102V130H0Z" style="fill:var(--g1)"/></svg><div class="lawnbg"></div>${ff}<div class="bird">&#128038;</div><div class="bf" style="animation-delay:-4s"><i>&#129419;</i></div><div class="bf" style="animation-delay:-14s;animation-duration:31s"><i>&#129419;</i></div>${garden.map(gitem).join('')}<div class="grass"></div></div>`}
function dragStart(e,kind,id){if(dg||e.button>0)return;e.preventDefault();
 const g=(kind==='gi'?garden:inv).find(x=>x.id===id);if(!g)return;
 const gh=document.createElement('div');gh.className='ghost';gh.innerHTML=plant(g.k).h;document.body.appendChild(gh);
 const src=e.currentTarget;if(kind==='gi')src.style.opacity='.3';
 dg={kind:kind,id:id,g:g,gh:gh,src:src,sx:e.clientX,sy:e.clientY,moved:false};moveGhost(e);
 window.addEventListener('pointermove',dragMove);window.addEventListener('pointerup',dragEnd);window.addEventListener('pointercancel',dragCancel)}
function inRect(el,x,y){if(!el)return false;const r=el.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom}
function moveGhost(e){dg.gh.style.left=e.clientX+'px';dg.gh.style.top=e.clientY+'px';if(Math.abs(e.clientX-dg.sx)+Math.abs(e.clientY-dg.sy)>8)dg.moved=true;
 const t=$('tray');if(t)t.classList.toggle('hot',dg.kind==='gi'&&inRect(t,e.clientX,e.clientY))}
function dragMove(e){if(dg)moveGhost(e)}
function dragClean(){if(!dg)return;dg.gh.remove();if(dg.src)dg.src.style.opacity='';const t=$('tray');if(t)t.classList.remove('hot');window.removeEventListener('pointermove',dragMove);window.removeEventListener('pointerup',dragEnd);window.removeEventListener('pointercancel',dragCancel);const o=dg;dg=null;return o}
function dragCancel(){dragClean()}
function dragEnd(e){const o=dragClean();if(!o)return;
 if(!o.moved&&o.kind==='gi'){const el=$(o.id);if(el){el.classList.remove('tap');void el.offsetWidth;el.classList.add('tap');setTimeout(()=>el.classList.remove('tap'),700)}return}
 const sc=$('scene'),r=sc.getBoundingClientRect();
 if(inRect(sc,e.clientX,e.clientY)){const x=Math.max(6,Math.min(94,(e.clientX-r.left)/r.width*100)),y=Math.max(40,Math.min(94,(e.clientY+6-r.top)/r.height*100));
  if(o.kind==='inv'){inv=inv.filter(v=>v.id!==o.id);const ng={id:'g'+Date.now()+Math.floor(Math.random()*1000),k:o.g.k,x:x,y:y};garden.push(ng);lastPlaced=ng.id}
  else{o.g.x=x;o.g.y=y;lastPlaced=o.g.id}
  put();render()}
 else if(o.kind==='gi'&&inRect($('tray'),e.clientX,e.clientY)){garden=garden.filter(v=>v.id!==o.id);inv.push({id:'i'+Date.now()+Math.floor(Math.random()*1000),k:o.g.k});put();render()}}
async function exportData(){const data=JSON.stringify({v:3,items,cats,wcats,routines,log,goal,theme,pts,garden,inv,pills,pillT,pillMax,pillStep,pillStart});
 const name='planer-backup-'+iso(new Date())+'.json';
 try{const f=new File([data],name,{type:'application/json'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Planer Backup'});return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=name;document.body.appendChild(a);a.click();a.remove()}
function importData(inp){const f=inp.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{try{const o=JSON.parse(r.result);if(!Array.isArray(o.items))throw 0;
  if(!confirm('Aktuelle Daten durch das Backup ersetzen?'))return;
  items=o.items;cats=o.cats||DEF;wcats=o.wcats||WDEF;routines=o.routines||[];log=o.log||[];goal=o.goal||3;theme=o.theme||0;
  pts=o.pts||[];garden=o.garden||[];inv=o.inv||[];migrate();pills=o.pills||{};pillT=o.pillT||'20:00';pillMax=o.pillMax||20;pillStep=o.pillStep==null?5:o.pillStep;pillStart=o.pillStart||iso(new Date());
  put();location.reload()}catch(e){alert('Diese Datei ist kein g\u00fcltiges Backup.')}};
 r.readAsText(f);inp.value=''}
const okOf=(i,day)=>i.type==='workout'?hasLog(i.id,day):!!i.done[key(i,day)];
const trange=i=>i.time?i.time+(i.end?'&ndash;'+i.end:''):'';
function card(i,day){const wo=i.type==='workout',ok=okOf(i,day),pl=i.type==='plan',c=pl?catOf(i.cat):null;let m='',tag='';
 if(pl)tag=`<span class="tag" style="background:${c.color}">${esc(c.name)}</span>`;
 if(wo){const wc=wcatOf(i.wcat);if(wc)tag=`<span class="tag" style="background:#6b7280">${esc(wc.name)}</span>`;
  if(i.link){const id=ytId(i.link);
   if(id&&tab!=='plan')m=`<a class="vid" href="${esc(i.link)}" target="_blank" rel="noopener"><img loading="lazy" src="https://img.youtube.com/vi/${id}/mqdefault.jpg" alt="Video"><span>&#9654;</span>${i.len?`<em>${esc(i.len)} Min</em>`:''}</a>`;
   else m=`<a class="link" href="${esc(i.link)}" target="_blank" rel="noopener">&#9654; Video &ouml;ffnen</a>`}}
 const meta=[i.time?'&#128338; '+trange(i):'',(i.date&&tab!=='plan')?new Date(i.date).toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short'}):'',(i.len&&wo)?'&#9201; '+esc(i.len)+' Min':'',i.rep?'&#128257; '+(i.rep==='d'?'t&auml;glich':'w&ouml;chentlich'):''].filter(Boolean).join(' &middot; ');
 const like=wo?`<button class="like ${i.fav?'on':''}" onclick="fav(${i.id})">${i.fav?'&#10084;':'&#9825;'}</button>`:'';
 const chg=wo?`togLog(${i.id},'${day}')`:`tog(${i.id},'${day}')`;
 return `<div class="card ${ok?'done':''}" style="${c?'border-left:8px solid '+c.color:''}"><input type="checkbox" ${ok?'checked':''} onchange="${chg}"><div class="body"><div class="t" onclick="edit(${i.id})">${ICON[i.type]} ${esc(i.title)}</div><div class="meta">${tag}${meta}</div>${i.notes?`<div class="meta">${esc(i.notes)}</div>`:''}${m}</div><div class="side">${like}<button class="del" onclick="del(${i.id})">&#128465;</button></div></div>`}
function rcard(r,day){const vs=r.vids.map(id=>items.find(i=>i.id===id)).filter(Boolean),tot=vs.reduce((s,i)=>s+(parseInt(i.len,10)||0),0),ok=hasLog(r.id,day);
 const rows=vs.map((i,k)=>{const id=i.link?ytId(i.link):null;return `<a class="rv" href="${esc(i.link||'#')}" target="_blank" rel="noopener">${id?`<img loading="lazy" src="https://img.youtube.com/vi/${id}/mqdefault.jpg" alt="">`:'<span class="ph">&#9654;</span>'}<div><b>${k+1}. ${esc(i.title)}</b><small>${i.len?esc(i.len)+' Min':''}</small></div></a>`}).join('');
 return `<div class="card ${ok?'done':''}"><input type="checkbox" ${ok?'checked':''} onchange="togLog('${r.id}','${day}')"><div class="body"><div class="t" onclick="openR('${r.id}')">&#128260; ${esc(r.name)}</div><div class="meta">${vs.length} Videos${tot?' &middot; '+tot+' Min':''}</div>${rows}</div><div class="side"><button class="del" onclick="delR('${r.id}')">&#128465;</button></div></div>`}
const empty=t=>`<div class="empty">&#127807;<br>${t}</div>`;
const when=t=>t?new Date(t).toLocaleString('de-DE',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';
function dcard(i){return `<div class="card done"><div class="body"><div class="t">${esc(i.title)}</div><div class="meta">${i.doneAt?'erledigt '+when(i.doneAt):'erledigt'}</div></div><div class="side"><button class="und" onclick="tog(${i.id},'${iso(new Date())}')">&#8617; Zur&uuml;ckholen</button><button class="del" onclick="del(${i.id})">&#128465;</button></div></div>`}
const toMin=t=>parseInt(t.slice(0,2),10)*60+parseInt(t.slice(3,5),10);
const HH=64;
function layout(evs){evs.sort((x,y)=>x.s-y.s||y.e-x.e);let cols=[],cl=[],ce=0;const fl=()=>{cl.forEach(x=>{x.n=cols.length});cl=[];cols=[];ce=0};
 evs.forEach(x=>{if(cl.length&&x.s>=ce)fl();let c=0;while(cols[c]!==undefined&&cols[c]>x.s)c++;cols[c]=x.e;x.c=c;cl.push(x);ce=Math.max(ce,x.e)});fl();return evs}
function blk(x,day){const i=x.i,c=i.type==='plan'?catOf(i.cat).color:'#6b7280',ok=okOf(i,day),hgt=Math.max((x.e-x.s)/60*HH-3,26),w=100/x.n,chg=i.type==='workout'?`togLog(${i.id},'${day}')`:`tog(${i.id},'${day}')`;
 return `<div class="ev ${ok?'done':''}" style="top:${(x.s/60*HH+1).toFixed(1)}px;height:${hgt.toFixed(1)}px;left:${(x.c*w).toFixed(2)}%;width:calc(${w.toFixed(2)}% - 4px);background:${c}2e;border-color:${c}" onclick="edit(${i.id})"><input type="checkbox" ${ok?'checked':''} onclick="event.stopPropagation()" onchange="${chg}"><div class="et"><b>${hgt<44?'<small>'+i.time+'</small> ':''}${esc(i.title)}</b>${hgt>=44?`<small>${trange(i)}</small>`:''}</div></div>`}
function tlHtml(tm,day,tod){const evs=layout(tm.map(i=>{const s=toMin(i.time);let e=i.end?toMin(i.end):s+60;if(e<=s)e=s+60;return{i:i,s:s,e:e}}));
 let h=`<div class="tl" style="height:${24*HH}px"><div class="tgrid" onclick="tlTap(event)">`;
 for(let k=0;k<24;k++)h+=`<div class="tl-h" id="h${k}" style="top:${k*HH}px"><span>${String(k).padStart(2,'0')}:00</span></div>`;
 h+='</div><div class="tev">'+evs.map(x=>blk(x,day)).join('')+'</div>';
 if(day===tod){const n=new Date();h+=`<div class="nowl" style="top:${((n.getHours()*60+n.getMinutes())/60*HH).toFixed(1)}px"></div>`}
 return h+'</div>'}
function tlTap(e){const r=e.currentTarget.getBoundingClientRect();addAt(Math.max(0,Math.min(23,Math.floor((e.clientY-r.top)/HH))))}
function render(){
 document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
 const nav=tab==='plan'||tab==='cal';
 $('prev').style.visibility=$('next').style.visibility=$('tdy').style.visibility=nav?'visible':'hidden';
 settlePills();$('bal').textContent=bal();
 const tod=iso(new Date());let h='';
 if(tab==='plan'){const day=iso(cur);
  $('title').textContent=cur.toLocaleDateString('de-DE',{weekday:'long'});
  $('sub').textContent=cur.toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'});
  const l=items.filter(i=>occurs(i,day)),un=l.filter(i=>!i.time),tm=l.filter(i=>i.time);
  h='<button class="add" onclick="openD(\'plan\')">+ Neuer Termin</button>';
  if(day===tod)h+=pillCard(tod);
  if(un.length)h+='<h2>Ohne Uhrzeit</h2>'+un.map(i=>card(i,day)).join('');
  h+='<h2>Zeitleiste &ndash; tippe auf eine Stelle</h2>'+tlHtml(tm,day,tod)}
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
  h+=pillCard(tod)+sceneHtml();
  h+=`<div class="note" style="text-align:center">Zieh Sachen aus dem Inventar in den Garten. Verschieben geht auch per Ziehen, Antippen l&auml;sst sie wackeln.</div><div class="tray" id="tray"><div class="trh">&#127873; Inventar</div>${inv.length?inv.map(x=>`<div class="ti" onpointerdown="dragStart(event,'inv','${x.id}')">${plant(x.k).h}<small>${plant(x.k).n}</small></div>`).join(''):'<div class="note">Noch leer. Im Laden kannst du Pflanzen kaufen.</div>'}</div><button class="add" style="margin-top:12px" onclick="openShop()">&#128722; Zum Laden</button>`}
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
 if(lastPlaced){const e=$(lastPlaced);if(e){e.classList.add('plop');setTimeout(()=>e.classList.remove('plop'),700)}lastPlaced=null}
 if(tab==='plan'&&scrollNow){scrollNow=false;const k=iso(cur)===tod?Math.max(0,new Date().getHours()-1):6;const e=$('h'+k);if(e)e.scrollIntoView({block:'start'})}}
function goDay(y,m,k){cur=new Date(y,m,k);go('plan')}
let sx=0,sy=0;
document.addEventListener('touchstart',e=>{sx=e.changedTouches[0].clientX;sy=e.changedTouches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{if(d.open||dc.open||dr.open||ds.open||dsh.open||(tab!=='plan'&&tab!=='cal'))return;
 const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
 if(Math.abs(dx)>70&&Math.abs(dy)<40)shift(dx<0?1:-1)},{passive:true});
applyTheme();render();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));

