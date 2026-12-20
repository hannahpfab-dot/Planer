
const LV=[[0,'Samen'],[50,'Setzling'],[150,'Spross'],[300,'G\u00e4rtner'],[500,'Baumh\u00fcter'],[800,'Gartenmeister'],[1200,'Waldk\u00f6nig']];
const SV=s=>`<svg viewBox="0 0 100 100">${s}</svg>`;
PLANTS.push(
{k:'pond',s:2.3,a:0,flat:1,n:'Teich',p:90,h:SV('<ellipse cx="50" cy="72" rx="46" ry="22" fill="#8a6a3b"/><ellipse cx="50" cy="70" rx="42" ry="19" fill="#5fb7e8"/><ellipse class="rip" cx="50" cy="70" rx="14" ry="6" fill="none" stroke="#fff" stroke-width="1.5"/><ellipse cx="34" cy="64" rx="8" ry="2.5" fill="#fff" opacity=".45"/><ellipse cx="68" cy="76" rx="6" ry="2" fill="#fff" opacity=".35"/>')},
{k:'fence',s:1.3,a:0,n:'Zaun',p:25,h:SV('<g fill="#d9b27c" stroke="#8a6a3b" stroke-width="2"><rect x="4" y="62" width="92" height="6"/><rect x="4" y="78" width="92" height="6"/><rect x="6" y="50" width="10" height="42" rx="2"/><rect x="32" y="50" width="10" height="42" rx="2"/><rect x="58" y="50" width="10" height="42" rx="2"/><rect x="84" y="50" width="10" height="42" rx="2"/></g>')},
{k:'bench',s:1.2,a:0,n:'Bank',p:40,h:SV('<g fill="#b9823f" stroke="#6b4423" stroke-width="2"><rect x="14" y="46" width="72" height="8" rx="2"/><rect x="12" y="64" width="76" height="9" rx="2"/><rect x="18" y="73" width="7" height="19"/><rect x="75" y="73" width="7" height="19"/></g>')},
{k:'path',s:1.5,a:0,flat:1,n:'Weg (Steine)',p:15,h:SV('<g fill="#c9c3b6" stroke="#8f897d" stroke-width="2"><ellipse cx="26" cy="86" rx="20" ry="7"/><ellipse cx="58" cy="80" rx="18" ry="6"/><ellipse cx="80" cy="70" rx="13" ry="5"/></g>')},
{k:'lamp',s:1.1,a:0,n:'Gartenlaterne',p:30,h:SV('<circle class="lamp" cx="50" cy="32" r="24" fill="#ffe27a"/><rect x="47" y="40" width="6" height="52" fill="#4a4a4a"/><rect x="40" y="90" width="20" height="5" fill="#4a4a4a"/><rect x="38" y="22" width="24" height="20" rx="4" fill="#ffe27a" stroke="#4a4a4a" stroke-width="3"/><path d="M34 24L50 11L66 24Z" fill="#4a4a4a"/>')},
{k:'leaves',s:0.8,a:0,flat:1,n:'Laubhaufen (Herbst)',p:10,h:em('&#127810;')},
{k:'pumpkin',s:0.8,a:0,n:'K\u00fcrbis (Herbst)',p:18,h:em('&#127875;')},
{k:'umbrella',s:1.2,a:0.8,n:'Sonnenschirm (Sommer)',p:35,h:em('&#9969;&#65039;')},
{k:'snowman',s:1,a:0,n:'Schneemann (Winter)',p:40,h:em('&#9924;')},
{k:'xmas',s:1.5,a:1,n:'Weihnachtsbaum (Winter)',p:60,h:em('&#127876;')},
{k:'grow',s:1,a:2,grow:1,n:'Wunderbaum (w\u00e4chst)',p:50,h:em('&#127793;')});
gitem=function(g){const p=plant(g.k),r=hs(g.id),fl=p.a==='f',amp=fl?0:p.a;let html=p.h,m=p.s||1;
 if(p.grow){const t=/^g(\d{13})/.exec(g.id),days=t?(Date.now()-(+t[1]))/864e5:99,st=days<2?0:days<5?1:days<10?2:3;html=em(['&#127793;','&#127807;','&#127795;','&#127800;'][st]);m=[0.6,0.8,1.3,1.5][st]}
 const sc=(0.62+0.7*(g.y-40)/54)*m;
 return `<div class="gi ${amp===0&&!fl?'still':''} ${p.flat?'flat':''}" id="${g.id}" style="left:${g.x}%;top:${g.y}%;z-index:${p.flat?Math.round(g.y*2):Math.round(g.y*10)};--sc:${sc.toFixed(3)}" onpointerdown="dragStart(event,'gi','${g.id}')"><div class="gsh"></div><div class="gin ${fl?'fl':''}" style="--amp:${amp}deg;--dur:${(3.4+r*2.6).toFixed(2)}s;--del:-${(r*6).toFixed(2)}s">${html}</div></div>`};
buy=function(k){const x=plant(k);if(bal()<x.p){toast('Zu wenig Punkte');return}
 inv.push({id:'i'+Date.now()+Math.floor(Math.random()*1000),k:k});pts.push({d:iso(new Date()),ref:'buy:'+Date.now()+Math.random(),p:-x.p,l:x.n});put();shopHtml();render();toast(x.n+' liegt im Inventar. Zieh es in den Garten!')};
const earnQ=(ref,p)=>{if(pts.some(x=>x.ref===ref))return false;pts.push({d:iso(new Date()),ref:ref,p:p});return true};
function dayGoal(){const t=iso(new Date()),td=items.filter(i=>i.type==='todo'),dn=i=>!!i.done[key(i,t)];
 const open=td.filter(i=>!dn(i)&&(!i.date||i.date<=t)).length,done=td.filter(i=>dn(i)&&i.doneAt&&iso(i.doneAt)===t).length;return{open:open,done:done,total:open+done}}
tog=function(id,day){const i=items.find(x=>x.id===id),k=key(i,day);i.done[k]=!i.done[k];let msg='';
 if(i.type==='todo'){if(i.done[k]){i.doneAt=Date.now();const a=earnQ('t:'+id+':'+k,5),g=dayGoal(),b=g.open===0&&g.done>0&&earnQ('daygoal:'+iso(new Date()),3);msg=(a?'+5 To-do':'')+(a&&b?' \u00b7 ':'')+(b?'+3 Tagesziel geschafft!':'')}else delete i.doneAt}
 put();render();if(msg)toast(msg)};
togLog=function(id,day){let msg='';
 if(hasLog(id,day)){log=log.filter(l=>!(l.d===day&&l.id===id))}
 else{log.push({d:day,id:id});const r=typeof id==='string',a=earnQ('w:'+id+':'+day,r?15:10);msg=a?'+'+(r?15:10)+(r?' Routine':' Workout'):'';
  if(weekCount()>=goal&&earnQ('wgoal:'+iso(monday(new Date())),25))msg+=(msg?' \u00b7 ':'')+'+25 Wochenziel erreicht!'}
 put();render();if(msg)toast(msg)};
const xp=()=>pts.reduce((s,x)=>s+(x.p>0?x.p:0),0);
function lvl(){const x=xp();let i=0;LV.forEach((l,k)=>{if(x>=l[0])i=k});const nx=LV[i+1];return{n:i+1,name:LV[i][1],xp:x,from:LV[i][0],to:nx?nx[0]:null}}
const cnt=p=>pts.filter(x=>String(x.ref).startsWith(p)).length;
function bestRun(days){let best=0,run=0,prev=null;days.slice().sort().forEach(ds=>{run=(prev&&Math.round((new Date(ds)-new Date(prev))/864e5)===1)?run+1:1;if(run>best)best=run;prev=ds});return best}
const BADGES=[
{id:'p1',i:'&#127793;',n:'Erste Pflanze',d:'Kaufe etwas im Laden',v:()=>cnt('buy:'),t:1},
{id:'p10',i:'&#127795;',n:'Gr\u00fcner Daumen',d:'10 K\u00e4ufe im Laden',v:()=>cnt('buy:'),t:10},
{id:'t1',i:'&#9989;',n:'Erster Haken',d:'1 To-do erledigt',v:()=>cnt('t:'),t:1},
{id:'t25',i:'&#128221;',n:'Aufgaben-Profi',d:'25 To-dos erledigt',v:()=>cnt('t:'),t:25},
{id:'t100',i:'&#127942;',n:'Aufgaben-Meister',d:'100 To-dos erledigt',v:()=>cnt('t:'),t:100},
{id:'w1',i:'&#128170;',n:'Erster Schwei\u00df',d:'1 Workout',v:()=>cnt('w:'),t:1},
{id:'w10',i:'&#127939;',n:'Fit in Form',d:'10 Workouts',v:()=>cnt('w:'),t:10},
{id:'w25',i:'&#129351;',n:'Sportskanone',d:'25 Workouts',v:()=>cnt('w:'),t:25},
{id:'g1',i:'&#127919;',n:'Wochenziel',d:'Workout-Wochenziel erreicht',v:()=>cnt('wgoal:'),t:1},
{id:'g4',i:'&#128293;',n:'Ziel-Serie',d:'4x Wochenziel erreicht',v:()=>cnt('wgoal:'),t:4},
{id:'pl7',i:'&#128138;',n:'P\u00fcnktlich',d:'7 Tage in Folge Pille p\u00fcnktlich',v:()=>bestRun(Object.keys(pills).filter(d=>pills[d].p>=pillMax)),t:7},
{id:'ws7',i:'&#9889;',n:'Serienstark',d:'7 Tage in Folge Workout',v:()=>bestRun([...new Set(log.map(l=>l.d))]),t:7},
{id:'d5',i:'&#11088;',n:'Tagesziel-Held',d:'5x alle To-dos an einem Tag',v:()=>cnt('daygoal:'),t:5},
{id:'l5',i:'&#127794;',n:'Baumh\u00fcter',d:'Level 5 erreichen',v:()=>lvl().n,t:5}];
function plabel(x){const r=String(x.ref),id=r.split(':')[1];
 if(r.startsWith('t:')){const i=items.find(v=>String(v.id)===id);return 'To-do: '+(i?i.title:'erledigt')}
 if(r.startsWith('w:')){const rt=routines.find(v=>v.id===id),i=items.find(v=>String(v.id)===id);return rt?'Routine: '+rt.name:i?'Workout: '+i.title:'Workout'}
 if(r.startsWith('pillmiss:'))return 'Pille nicht eingetragen';
 if(r.startsWith('pill:'))return 'Pille'+(x.p<pillMax?' (zu sp\u00e4t)':' (p\u00fcnktlich)');
 if(r.startsWith('buy:'))return 'Kauf: '+(x.l||'im Laden');
 if(r.startsWith('daygoal:'))return 'Tagesziel geschafft';
 if(r.startsWith('wgoal:'))return 'Wochenziel erreicht';
 return 'Punkte'}
function openPts(){const t=iso(new Date()),l=pts.filter(x=>x.d===t);let up=0,dn=0;
 const rows=l.map(x=>{if(x.p>0&&!String(x.ref).startsWith('buy:'))up+=x.p;else dn+=x.p;return `<div class="prow"><span>${esc(plabel(x))}</span><b class="${x.p>=0?'pos':'neg'}">${fmt(x.p)}</b></div>`}).join('');
 $('ptbody').innerHTML=(rows||'<div class="empty" style="margin:16px 0">Heute noch keine Punkte.</div>')+`<div class="note" style="margin-top:12px">Erhalten ${fmt(up)} &middot; Abz&uuml;ge und K&auml;ufe ${dn?fmt(dn):'0'} &middot; Kontostand ${bal()}</div>`;
 $('dpt').showModal()}
function lvlHtml(){const v=lvl(),pc=v.to?Math.round((v.xp-v.from)/(v.to-v.from)*100):100;
 return `<div class="goal lvl"><div><b>Lv ${v.n}</b><small>${v.name}</small></div><div style="flex:1"><div class="bar"><i style="width:${pc}%"></i></div><small>${v.to?v.xp+' / '+v.to+' EP':v.xp+' EP (h\u00f6chstes Level)'}</small></div></div>`}
function ringHtml(){const g=dayGoal();if(!g.total)return '';const C=2*Math.PI*20,f=g.done/g.total;
 return `<div class="goal"><svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="20" fill="none" stroke="var(--bd)" stroke-width="7"/><circle cx="28" cy="28" r="20" fill="none" style="stroke:var(--ac)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 28 28)"/><text x="28" y="32" text-anchor="middle" font-size="11" style="fill:var(--tx);font-weight:700">${g.done}/${g.total}</text></svg><div style="flex:1"><b style="font-size:16px">Tagesziel</b><small>${g.open?'Noch '+g.open+(g.open>1?' To-dos':' To-do')+' offen (+3 Punkte, wenn alle erledigt)':'Alles geschafft! +3 Punkte'}</small></div></div>`}
function weekStats(k){const s=monday(new Date());s.setDate(s.getDate()-7*k);const a=iso(s),e=new Date(s);e.setDate(e.getDate()+6);const b=iso(e),P=pts.filter(x=>x.d>=a&&x.d<=b),sw=r=>P.filter(x=>String(x.ref).startsWith(r)).length;
 return{label:s.toLocaleDateString('de-DE',{day:'numeric',month:'numeric'}),todos:sw('t:'),work:sw('w:'),pill:Object.keys(pills).filter(d=>d>=a&&d<=b&&pills[d].p>=pillMax).length,pnet:P.filter(x=>!String(x.ref).startsWith('buy:')).reduce((s,x)=>s+x.p,0)}}
function statsHtml(){const W=[];for(let k=7;k>=0;k--)W.push(weekStats(k));const c=W[7],pv=W[6],vals=W.map(w=>w.pnet);
 const mx=Math.max(1,...vals),mn=Math.min(0,...vals),top=24,bot=140,y=v=>top+(mx-v)/(mx-mn)*(bot-top),z=y(0),step=300/8,bw=24;
 const bars=W.map((w,i)=>{const x=10+i*step+(step-bw)/2,v=w.pnet,yy=y(v),h=Math.max(Math.abs(yy-z),1.5),col=i===0||v===vals[i-1]?'var(--ac2)':v>vals[i-1]?'#5aa469':'#d1495b';
  return `<rect x="${x.toFixed(1)}" y="${Math.min(yy,z).toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" rx="4" fill="${col}" stroke="var(--ink)" stroke-width="1.5"/><text x="${(x+bw/2).toFixed(1)}" y="${(v>=0?yy-5:yy+h+11).toFixed(1)}" text-anchor="middle" font-size="10" style="fill:var(--tx)">${v}</text><text x="${(x+bw/2).toFixed(1)}" y="160" text-anchor="middle" font-size="9" style="fill:var(--mu)">${w.label}</text>`}).join('');
 const cmp=(n,a,b)=>{const d=a-b;return `<div class="cmp"><span>${n}</span><b>${a}</b><em class="${d>0?'up':d<0?'dn':''}">${d>0?'&#9650; +'+d:d<0?'&#9660; '+d:'&#8211;'}</em></div>`};
 const dp=c.pnet-pv.pnet,wc=weekCount();
 const bd=BADGES.map(b=>{const v=Math.min(b.v(),b.t),ok=v>=b.t;return `<div class="bdg ${ok?'':'lock'}"><i>${b.i}</i><b>${b.n}</b><small>${b.d}</small><small>${ok?'geschafft':v+' / '+b.t}</small></div>`}).join('');
 return `${lvlHtml()}<h2>Punkte pro Woche</h2><div class="chart"><svg viewBox="0 0 320 168"><line x1="10" x2="310" y1="${z.toFixed(1)}" y2="${z.toFixed(1)}" stroke="var(--ink)" stroke-dasharray="3 3" opacity=".5"/>${bars}</svg><div class="legend"><span class="up">&#9632;</span> besser als Vorwoche &nbsp; <span class="dn">&#9632;</span> schlechter &nbsp; Punkte ohne K&auml;ufe</div></div>
<div class="note" style="text-align:center">${dp>0?'Diese Woche '+dp+' Punkte mehr als letzte Woche.':dp<0?'Diese Woche '+(-dp)+' Punkte weniger als letzte Woche.':'Gleich viele Punkte wie letzte Woche.'}</div>
<h2>Diese Woche und letzte Woche</h2><div class="chart">${cmp('To-dos',c.todos,pv.todos)}${cmp('Workouts',c.work,pv.work)}${cmp('Pille p\u00fcnktlich',c.pill,pv.pill)}${cmp('Punkte',c.pnet,pv.pnet)}<div class="note">Workout-Wochenziel: ${wc} / ${goal}. Bonus bei Erreichen: +25 Punkte.</div></div>
<h2>Abzeichen</h2><div class="badges">${bd}</div>`}
function checkProgress(){const n=lvl().n,sl=localStorage.getItem('lvlSeen'),ids=BADGES.filter(b=>b.v()>=b.t).map(b=>b.id),sb=L('bdSeen',null);
 if(sl===null||sb===null){localStorage.setItem('lvlSeen',n);localStorage.setItem('bdSeen',JSON.stringify(ids));return}
 const nb=BADGES.filter(b=>ids.includes(b.id)&&!sb.includes(b.id));let msg='';
 if(n>+sl)msg='Level '+n+': '+lvl().name+'!';
 if(nb.length)msg+=(msg?' \u00b7 ':'')+'Abzeichen: '+nb.map(b=>b.n).join(', ');
 localStorage.setItem('lvlSeen',n);localStorage.setItem('bdSeen',JSON.stringify(ids));
 if(msg)setTimeout(()=>toast(msg),2500)}
let wq='',wdur='all';
const DURS=[['all','Alle Zeiten'],['0-10','bis 10 Min'],['10-20','10-20 Min'],['20-30','20-30 Min'],['30-999','&uuml;ber 30 Min']];
function durOk(i){if(wdur==='all')return true;const m=parseInt(i.len,10);if(!m)return false;const r=wdur.split('-').map(Number);return m>r[0]&&m<=r[1]}
function fillW(){const box=$('wlist');if(!box)return;let l=items.filter(i=>i.type==='workout');
 if(wf==='fav')l=l.filter(i=>i.fav);else if(wf!=='all')l=l.filter(i=>i.wcat===wf);
 const q=wq.trim().toLowerCase();if(q)l=l.filter(i=>(i.title+' '+(i.notes||'')).toLowerCase().includes(q));
 l=l.filter(durOk).sort((a,b)=>b.id-a.id);
 box.innerHTML=l.length?l.map(i=>card(i,iso(new Date()))).join(''):empty('Keine passenden Videos.')}
function snapData(){return JSON.stringify({v:3,items,cats,wcats,routines,log,goal,theme,pts,garden,inv,pills,pillT,pillMax,pillStep,pillStart})}
function snap(force){const t=iso(new Date());let a=L('autoBk',[]);if(!Array.isArray(a))a=[];const last=a.length?a[a.length-1].d:null;
 if(!force&&last&&(new Date(t)-new Date(last))/864e5<7)return;
 a=a.filter(x=>x.d!==t);a.push({d:t,s:snapData()});a=a.slice(-3);try{localStorage.setItem('autoBk',JSON.stringify(a))}catch(e){}}
const fd=d=>new Date(d).toLocaleDateString('de-DE');
function fillBk(){const a=L('autoBk',[]),last=a.length?a[a.length-1]:null,le=localStorage.getItem('lastExport');
 $('bkbox').innerHTML=`<div class="note">Automatische Sicherung im Safari-Speicher (alle 7 Tage): ${last?'zuletzt am '+fd(last.d):'noch keine'}. Letzter Export als Datei: ${le?fd(le):'noch nie'}. Die interne Sicherung geht verloren, wenn Safari-Daten gel&ouml;scht werden. Exportiere deshalb regelm&auml;&szlig;ig.</div><div class="row" style="margin-top:8px"><button class="sbtn" onclick="bkNow()">Jetzt sichern</button><button class="sbtn" onclick="bkRestore()" ${last?'':'disabled'}>Zur&uuml;ckholen</button></div>`}
function bkNow(){snap(true);fillBk();toast('Sicherung gespeichert')}
function bkRestore(){const a=L('autoBk',[]);if(!a.length)return;const s=a[a.length-1];if(!confirm('Die aktuellen Daten durch die Sicherung vom '+fd(s.d)+' ersetzen?'))return;
 try{const o=JSON.parse(s.s);items=o.items;cats=o.cats||DEF;wcats=o.wcats||WDEF;routines=o.routines||[];log=o.log||[];goal=o.goal||3;theme=o.theme||0;pts=o.pts||[];garden=o.garden||[];inv=o.inv||[];migrate();pills=o.pills||{};pillT=o.pillT||'20:00';pillMax=o.pillMax||20;pillStep=o.pillStep==null?5:o.pillStep;pillStart=o.pillStart||iso(new Date());put();location.reload()}catch(e){alert('Die Sicherung konnte nicht gelesen werden.')}}
function bkDue(){const r=localStorage.getItem('lastExport')||localStorage.getItem('firstUse');return !!r&&(new Date(iso(new Date()))-new Date(r))/864e5>=30}
let _py=0,_iv=null;
const _mg=moveGhost;moveGhost=function(e){_mg(e);_py=e.clientY};
const _ds=dragStart;dragStart=function(e,k,i){_ds(e,k,i);if(dg&&!_iv)_iv=setInterval(()=>{if(!dg){clearInterval(_iv);_iv=null;return}if(_py>innerHeight-130)scrollBy(0,14);else if(_py<110)scrollBy(0,-14)},30)};
const _openS=openS;openS=function(){_openS();fillBk()};
const _exp=exportData;exportData=async function(){await _exp();localStorage.setItem('lastExport',iso(new Date()));fillBk()};
const _render=render;
render=function(){_render();try{xRender()}catch(e){console.error(e)}};
function xRender(){const list=$('list'),tod=iso(new Date());
 if(tab==='stats'){$('title').textContent='R\u00fcckblick';$('sub').textContent='Deine letzten 8 Wochen';list.innerHTML=statsHtml();
  document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t==='garden'))}
 else if(tab==='plan'&&iso(cur)===tod){const f=list.querySelector('.add');
  if(f)f.insertAdjacentHTML('afterend',(bkDue()?'<div class="pill"><div>&#128190; <b>Backup f&auml;llig</b><small>Dein letzter Export ist &uuml;ber 30 Tage her.</small></div><button class="add" onclick="openS()">Sichern</button></div>':'')+ringHtml())}
 else if(tab==='todo'){const s=list.querySelector('.seg');if(s)s.insertAdjacentHTML('afterend',ringHtml())}
 else if(tab==='garden'){const sc=list.querySelector('.scene');if(sc)list.querySelector('.add[onclick="openShop()"]').insertAdjacentHTML('afterend',lvlHtml());
  const tr=$('tray');if(sc&&tr){const nt=tr.previousElementSibling;if(nt)sc.before(nt);sc.before(tr)}
  list.insertAdjacentHTML('beforeend','<button class="add" style="margin-top:12px;background:var(--card);color:var(--tx)" onclick="go(\'stats\')">&#128202; Wochenr&uuml;ckblick &amp; Erfolge</button>')}
 else if(tab==='workout'&&wmode==='vid'){const ch=list.querySelector('.chips');
  if(ch){let n=ch.nextElementSibling;while(n&&n.tagName!=='H2'){const nx=n.nextElementSibling;n.remove();n=nx}
   ch.insertAdjacentHTML('afterend',`<div class="fbar"><input id="wq" type="search" placeholder="Workouts suchen..." value="${esc(wq)}" oninput="wq=this.value;fillW()"><div class="chips">${DURS.map(d=>`<span class="chip ${wdur===d[0]?'on':''}" onclick="wdur='${d[0]}';render()">${d[1]}</span>`).join('')}</div></div><div id="wlist"></div>`);fillW()}}
 checkProgress()}
if(!localStorage.getItem('firstUse'))localStorage.setItem('firstUse',iso(new Date()));
snap(false);
render();
