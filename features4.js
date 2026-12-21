
const eur=n=>(Math.round(n*100)/100).toLocaleString('de-DE',{style:'currency',currency:'EUR'});
const num=s=>{s=String(s==null?'':s).trim();if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');const v=parseFloat(s);return isNaN(v)?NaN:v};
const ml=m=>new Date(m+'-01T12:00:00').toLocaleDateString('de-DE',{month:'long',year:'numeric'});
const sd=d=>new Date(d+'T12:00:00').toLocaleDateString('de-DE',{day:'numeric',month:'numeric'});
const mnow=()=>iso(new Date()).slice(0,7);
let fin=L('fin',null),finM=mnow();
if(!fin||typeof fin!=='object'||!fin.m)fin={m:{},fx:[],goals:[],cats:['Essen','Freizeit','Kleidung','Transport','Sonstiges']};
const save4=()=>localStorage.setItem('fin',JSON.stringify(fin));
const fm=m=>fin.m[m]||(fin.m[m]={a:0,s:0,inc:[],ex:[]});
const rid=()=>Date.now()+Math.floor(Math.random()*1000);
function calc(m){const o=fin.m[m]||{a:0,s:0,inc:[],ex:[]},inc=o.inc.reduce((s,x)=>s+x.a,0),fx=fin.fx.filter(f=>f.from<=m).reduce((s,f)=>s+f.a,0),sp=o.ex.reduce((s,x)=>s+x.a,0),tot=o.a+inc,free=tot-o.s-fx;
 return{o:o,inc:inc,fx:fx,sp:sp,tot:tot,free:free,rest:free-sp,left:tot-fx-sp}}
let gfCb=null,gfDel=null;
function gForm(title,fields,cb,del){$('gfh').textContent=title;
 $('gfb').innerHTML=fields.map(f=>f.note?`<div class="note">${f.note}</div>`:`<label>${f.l}</label>`+(f.o?`<select id="gf_${f.k}">${f.o.map(o=>`<option value="${esc(o)}" ${o===f.v?'selected':''}>${esc(o)}</option>`).join('')}</select>`:`<input id="gf_${f.k}" type="${f.t==='date'?'date':'text'}" ${f.t==='money'?'inputmode="decimal"':''} placeholder="${esc(f.p||'')}" value="${esc(f.v==null?'':f.v)}">`)).join('');
 show('gfx',!!del);gfCb=cb;gfDel=del;$('dgf').showModal()}
function gfSave(){const v={};document.querySelectorAll('#gfb [id^=gf_]').forEach(e=>v[e.id.slice(3)]=e.value);if(gfCb(v)!==false)$('dgf').close()}
function gfDelete(){if(gfDel&&gfDel()!==false)$('dgf').close()}
function finGo(d){const z=new Date(finM+'-01T12:00:00');z.setMonth(z.getMonth()+d);finM=iso(z).slice(0,7);render()}
function openFrame(){const o=fm(finM),k=calc(finM);
 gForm('Monatsrahmen '+ml(finM),[{k:'a',l:'Verf\u00fcgbar im Monat (\u20ac)',t:'money',v:o.a||''},{k:'s',l:'Zur Seite legen (\u20ac)',t:'money',v:o.s||''},{note:'Geld, das sp\u00e4ter im Monat kommt, tr\u00e4gst du mit &bdquo;Geld erhalten&ldquo; nach. Faustregel: etwa 20 % der Einnahmen sparen'+(k.tot>0?' (bei '+eur(k.tot)+' w\u00e4ren das '+eur(k.tot*0.2)+')':'')+'.'}],
 v=>{const a=v.a.trim()===''?0:num(v.a),s=v.s.trim()===''?0:num(v.s);if(isNaN(a)||isNaN(s)||a<0||s<0){alert('Bitte g\u00fcltige Betr\u00e4ge eingeben.');return false}o.a=a;o.s=s;save4();render()})}
function openInc(id){const m=fin.m[finM],x=id&&m?m.inc.find(v=>v.id===id):null,dflt=finM===mnow()?iso(new Date()):finM+'-01';
 gForm(x?'Geld bearbeiten':'Geld erhalten',[{k:'a',l:'Betrag (\u20ac)',t:'money',v:x?x.a:''},{k:'n',l:'Woher? (optional)',p:'z.B. Gehalt, Geschenk',v:x?x.n:''},{k:'d',l:'Datum',t:'date',v:x?x.d:dflt}],
 v=>{const a=num(v.a);if(!(a>0)){alert('Bitte einen Betrag eingeben.');return false}
  if(x)m.inc=m.inc.filter(e=>e.id!==x.id);const r={id:x?x.id:rid(),a:a,n:v.n.trim(),d:v.d||dflt};fm(r.d.slice(0,7)).inc.push(r);save4();render()},
 x?()=>{if(!confirm('Eintrag l\u00f6schen?'))return false;m.inc=m.inc.filter(e=>e.id!==x.id);save4();render()}:null)}
function openExp(id){const m=fin.m[finM],x=id&&m?m.ex.find(v=>v.id===id):null,dflt=finM===mnow()?iso(new Date()):finM+'-01';
 gForm(x?'Ausgabe bearbeiten':'Neue Ausgabe',[{k:'a',l:'Betrag (\u20ac)',t:'money',v:x?x.a:''},{k:'c',l:'Kategorie',o:fin.cats,v:x?x.c:fin.cats[0]},{k:'cn',l:'Oder neue Kategorie',p:'z.B. Haustier'},{k:'d',l:'Datum',t:'date',v:x?x.d:dflt},{k:'n',l:'Notiz (optional)',v:x?x.n:''}],
 v=>{const a=num(v.a);if(!(a>0)){alert('Bitte einen Betrag eingeben.');return false}
  const c=v.cn.trim()||v.c;if(c&&!fin.cats.includes(c))fin.cats.push(c);
  if(x)m.ex=m.ex.filter(e=>e.id!==x.id);const r={id:x?x.id:rid(),a:a,c:c,d:v.d||dflt,n:v.n.trim()};fm(r.d.slice(0,7)).ex.push(r);
  pts=pts.filter(p=>p.ref!=='nsd:'+r.d);save4();put();render()},
 x?()=>{if(!confirm('Ausgabe l\u00f6schen?'))return false;m.ex=m.ex.filter(e=>e.id!==x.id);save4();render()}:null)}
function nsd(){const t=iso(new Date());if((fin.m[t.slice(0,7)]||{ex:[]}).ex.some(e=>e.d===t))return;if(earnQ('nsd:'+t,2)){put();render();toast('+2 Tag ohne Ausgaben')}}
function openFx(id){const x=id?fin.fx.find(v=>v.id===id):null;
 gForm(x?'Feste Kosten bearbeiten':'Feste Kosten',[{k:'n',l:'Name',p:'z.B. Handyvertrag',v:x?x.n:''},{k:'a',l:'Betrag pro Monat (\u20ac)',t:'money',v:x?x.a:''}],
 v=>{const a=num(v.a);if(!v.n.trim()||!(a>0)){alert('Bitte Name und Betrag eingeben.');return false}
  if(x){x.n=v.n.trim();x.a=a}else fin.fx.push({id:rid(),n:v.n.trim(),a:a,from:finM});save4();render()},
 x?()=>{if(!confirm('Feste Kosten l\u00f6schen? Sie fallen ab jetzt in allen Monaten weg.'))return false;fin.fx=fin.fx.filter(f=>f.id!==x.id);save4();render()}:null)}
function openGoal(id){const x=id?fin.goals.find(v=>v.id===id):null;
 gForm(x?'Wunschziel bearbeiten':'Neues Wunschziel',[{k:'n',l:'Wof\u00fcr?',p:'z.B. Laptop',v:x?x.n:''},{k:'t',l:'Zielbetrag (\u20ac)',t:'money',v:x?x.t:''}],
 v=>{const t=num(v.t);if(!v.n.trim()||!(t>0)){alert('Bitte Name und Zielbetrag eingeben.');return false}
  if(x){x.n=v.n.trim();x.t=t}else fin.goals.push({id:rid(),n:v.n.trim(),t:t,s:0});save4();render()},
 x?()=>{if(!confirm('Wunschziel l\u00f6schen?'))return false;fin.goals=fin.goals.filter(g=>g.id!==x.id);save4();render()}:null)}
function gDep(id){const g=fin.goals.find(v=>v.id===id);if(!g)return;
 gForm('Einzahlen: '+g.n,[{k:'a',l:'Betrag (\u20ac, negativ = herausnehmen)',t:'money'}],v=>{const a=num(v.a);if(isNaN(a)||a===0){alert('Bitte einen Betrag eingeben.');return false}
  const was=g.s>=g.t;g.s=Math.max(0,g.s+a);save4();render();if(!was&&g.s>=g.t)toast('Wunschziel erreicht: '+g.n+'!')})}
const PAL=['#e2703a','#f4b942','#5a9a7a','#4a90c2','#b05a9a','#8a6a4b','#c9a24d','#7a8ac4'];
function finHtml(){const cm=mnow(),isCur=finM===cm,k=calc(finM),o=k.o,t=iso(new Date());
 const pct=k.free>0?Math.min(100,Math.round(k.sp/k.free*100)):(k.sp>0?100:0);
 const dim=new Date(+finM.slice(0,4),+finM.slice(5,7),0).getDate(),dl=isCur?dim-new Date().getDate()+1:0,perDay=isCur&&k.rest>0&&dl>0?k.rest/dl:null;
 const row=(l,v,s)=>`<div class="cmp"><span>${l}</span><b style="width:auto">${s}${eur(Math.abs(v))}</b></div>`;
 let h=`<div class="seg" style="margin-top:18px"><button onclick="finGo(-1)">&#8249;</button><button class="on" style="flex:4">${ml(finM)}</button><button onclick="finGo(1)">&#8250;</button></div>`;
 h+=`<div class="goal fsum"><div style="flex:1"><small>Noch frei zum Ausgeben</small><b class="${k.rest<0?'dn':''}">${eur(k.rest)}</b><div class="bar ${pct>=100?'over':pct>=80?'warn':''}"><i style="width:${pct}%"></i></div><small>${eur(k.sp)} von ${eur(Math.max(0,k.free))} ausgegeben (${pct} %)</small>${perDay!==null?`<small>Etwa ${eur(perDay)} pro Tag bis Monatsende.</small>`:''}${k.rest<0?'<small class="dn">Du bist &uuml;ber dem freien Betrag, das Sparziel ist in Gefahr.</small>':pct>=80?'<small class="dn">Achtung: &uuml;ber 80 % verbraucht.</small>':''}</div><span style="font-size:44px">&#128055;</span></div>`;
 h+=`<div class="chart">${row('Verf&uuml;gbar',o.a,'')}${row('Geld erhalten',k.inc,'+')}${row('Feste Kosten',k.fx,'-')}${row('Zur Seite legen',o.s,'-')}${row('Ausgaben',k.sp,'-')}${row('&Uuml;brig am Ende',k.left,k.left<0?'-':'')}<div class="note">${o.s>0?(k.left>=o.s?'Sparziel von '+eur(o.s)+' ist im Plan.':'Sparziel von '+eur(o.s)+' ist gef&auml;hrdet.'):'Noch kein Sparziel gesetzt.'}${isCur?' Am Monatsende gibt es bei erreichtem Sparziel +30 Punkte.':''}</div></div>`;
 h+='<div class="two"><button class="add" onclick="openExp()">+ Ausgabe</button><button class="add" onclick="openInc()">+ Geld erhalten</button></div><button class="add" style="margin-top:8px;background:var(--card);color:var(--tx)" onclick="openFrame()">Monatsrahmen &amp; Sparziel</button>';
 if(isCur){const done=pts.some(x=>x.ref==='nsd:'+t),spent=o.ex.some(e=>e.d===t);h+=done?'<div class="note" style="text-align:center">&#10003; Heute ohne Ausgaben notiert</div>':(spent?'':'<button class="add" style="margin-top:8px;background:var(--card);color:var(--tx)" onclick="nsd()">&#127775; Heute nichts ausgegeben (+2 Punkte)</button>')}
 if(o.inc.length)h+='<h2>Geld erhalten</h2>'+o.inc.slice().sort((a,b)=>b.d.localeCompare(a.d)).map(x=>`<div class="frow" onclick="openInc(${x.id})"><span class="fd">${sd(x.d)}</span><span class="fn">${esc(x.n||'Geld erhalten')}</span><b class="pl">+${eur(x.a)}</b></div>`).join('');
 h+='<h2>Ausgaben</h2>'+(o.ex.length?o.ex.slice().sort((a,b)=>b.d.localeCompare(a.d)||b.id-a.id).map(x=>`<div class="frow" onclick="openExp(${x.id})"><span class="fd">${sd(x.d)}</span><span class="fn">${esc(x.c)}${x.n?' &middot; '+esc(x.n):''}</span><b>-${eur(x.a)}</b></div>`).join(''):empty('Noch keine Ausgaben in diesem Monat.'));
 if(o.ex.length){const by={};o.ex.forEach(e=>by[e.c]=(by[e.c]||0)+e.a);const ks=Object.keys(by).sort((a,b)=>by[b]-by[a]),C=2*Math.PI*40;let cum=0;
  const arcs=ks.map((c,i)=>{const len=by[c]/k.sp*C,s=`<circle cx="60" cy="60" r="40" fill="none" stroke="${PAL[i%PAL.length]}" stroke-width="18" stroke-dasharray="${len.toFixed(2)} ${(C-len).toFixed(2)}" stroke-dashoffset="${(-cum).toFixed(2)}" transform="rotate(-90 60 60)"/>`;cum+=len;return s}).join('');
  h+=`<h2>Wohin das Geld geht</h2><div class="chart donut"><svg viewBox="0 0 120 120" width="120" height="120" style="flex:none">${arcs}</svg><div class="leg">${ks.map((c,i)=>`<div><i style="background:${PAL[i%PAL.length]}"></i><span>${esc(c)}</span><b>${eur(by[c])}</b></div>`).join('')}</div></div>`}
 const ms=[];for(let i=5;i>=0;i--){const z=new Date(finM+'-01T12:00:00');z.setMonth(z.getMonth()-i);ms.push(iso(z).slice(0,7))}
 const vals=ms.map(m=>{const c=calc(m);return{m:m,v:Math.round(c.left),s:c.o.s,has:!!fin.m[m]}}),mx=Math.max(1,...vals.map(x=>Math.max(x.v,x.s))),mn=Math.min(0,...vals.map(x=>x.v)),y=v=>20+(mx-v)/(mx-mn)*100,z0=y(0);
 h+=`<h2>&Uuml;brig am Monatsende</h2><div class="chart"><svg viewBox="0 0 320 150"><line x1="10" x2="310" y1="${z0.toFixed(1)}" y2="${z0.toFixed(1)}" stroke="var(--ink)" stroke-dasharray="3 3" opacity=".5"/>${vals.map((x,i)=>{const bx=14+i*50,yy=y(x.v),col=!x.has?'var(--bd)':x.s>0&&x.v>=x.s?'#5aa469':x.s>0?'#d1495b':'var(--ac2)';return `<rect x="${bx}" y="${Math.min(yy,z0).toFixed(1)}" width="30" height="${Math.max(Math.abs(yy-z0),1.5).toFixed(1)}" rx="4" fill="${col}" stroke="var(--ink)" stroke-width="1.5"/><text x="${bx+15}" y="${(x.v>=0?yy-5:yy+Math.abs(yy-z0)+11).toFixed(1)}" text-anchor="middle" font-size="10" style="fill:var(--tx)">${x.has?x.v:''}</text><text x="${bx+15}" y="144" text-anchor="middle" font-size="10" style="fill:var(--mu)">${new Date(x.m+'-01T12:00:00').toLocaleDateString('de-DE',{month:'short'})}</text>`}).join('')}</svg><div class="legend"><span class="up">&#9632;</span> Sparziel erreicht &nbsp; <span class="dn">&#9632;</span> Sparziel verfehlt (Euro)</div></div>`;
 h+='<h2>Wunschziele</h2>'+(fin.goals.length?fin.goals.map(g=>{const p=Math.min(100,Math.round(g.s/g.t*100));return `<div class="card"><div class="body"><div class="t" onclick="openGoal(${g.id})">&#127919; ${esc(g.n)}</div><div class="bar" style="margin-top:6px"><i style="width:${p}%"></i></div><div class="meta">${eur(g.s)} von ${eur(g.t)} (${p} %)</div></div><div class="side"><button class="und" onclick="gDep(${g.id})">+ Einzahlen</button></div></div>`}).join(''):empty('Noch keine Wunschziele.'))+'<button class="add" style="margin-top:8px;background:var(--card);color:var(--tx)" onclick="openGoal()">+ Wunschziel</button>';
 h+='<h2>Feste Kosten pro Monat</h2>'+(fin.fx.length?fin.fx.map(f=>`<div class="frow" onclick="openFx(${f.id})"><span class="fn">${esc(f.n)}</span><b>-${eur(f.a)}</b></div>`).join(''):'<div class="note">Zum Beispiel Handyvertrag oder Abos. Sie werden jeden Monat automatisch abgezogen.</div>')+'<button class="add" style="margin-top:8px;background:var(--card);color:var(--tx)" onclick="openFx()">+ Feste Kosten</button>';
 return h}
function settleFin(){const cm=mnow();let c=false;Object.keys(fin.m).forEach(m=>{if(m<cm){const k=calc(m);if(k.o.s>0&&k.left>=k.o.s&&earnQ('save:'+m,30)){c=true;setTimeout(()=>toast('Sparziel erreicht ('+ml(m)+'): +30 Punkte'),1500)}}});if(c)put()}
BADGES.push({id:'sv1',i:'&#128055;',n:'Sparfuchs',d:'Sparziel in einem Monat erreicht',v:()=>cnt('save:'),t:1},{id:'sv6',i:'&#128176;',n:'Sparmeister',d:'Sparziel in 6 Monaten erreicht',v:()=>cnt('save:'),t:6},{id:'ns10',i:'&#127775;',n:'Konsequent',d:'10 Tage ohne Ausgaben',v:()=>cnt('nsd:'),t:10});
const _pl=plabel;plabel=function(x){const r=String(x.ref);if(r.startsWith('save:'))return 'Sparziel erreicht ('+r.slice(5)+')';if(r.startsWith('nsd:'))return 'Tag ohne Ausgaben';return _pl(x)};
const _sn=snapData;snapData=function(){const o=JSON.parse(_sn());o.fin=fin;return JSON.stringify(o)};
const _ax=applyExtra;applyExtra=function(o){_ax(o);fin=o.fin&&o.fin.m?o.fin:{m:{},fx:[],goals:[],cats:['Essen','Freizeit','Kleidung','Transport','Sonstiges']};save4()};
const tm={w:30,r:10,n:8,wu:10,st:'idle',i:0,left:0,end:0,iv:null,steps:null,src:'',wl:null,ac:null,plan:null};
function beep(f,d){try{const a=tm.ac||(tm.ac=new(window.AudioContext||window.webkitAudioContext)());if(a.state==='suspended')a.resume();const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.25,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+d);o.start();o.stop(a.currentTime+d)}catch(e){}}
const wake=()=>{try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>tm.wl=l).catch(()=>{})}catch(e){}},rel=()=>{try{if(tm.wl)tm.wl.release();tm.wl=null}catch(e){}};
function tmPlan(){const p=[];if(tm.wu>0)p.push({k:'wu',s:tm.wu,n:'Aufw\u00e4rmen'});const st=tm.steps||Array.from({length:tm.n},(_,i)=>({n:'\u00dcbung '+(i+1),s:tm.w}));
 st.forEach((x,i)=>{p.push({k:'w',s:x.s,n:x.n,r:i+1,t:st.length});if(tm.r>0&&i<st.length-1)p.push({k:'r',s:tm.r,n:'Pause',nx:st[i+1].n})});return p}
function tmStart(){if(tm.st==='run')return;if(tm.st!=='pause'){tm.plan=tmPlan();tm.i=0;tm.left=tm.plan[0].s}
 tm.st='run';tm.end=Date.now()+tm.left*1000;beep(660,.15);wake();clearInterval(tm.iv);tm.iv=setInterval(tmTick,250);tmFull()}
function tmTick(){if(tm.st!=='run')return;let l=Math.ceil((tm.end-Date.now())/1000),ch=false;
 while(l<=0&&tm.st==='run'){tm.i++;ch=true;if(tm.i>=tm.plan.length){tm.st='done';clearInterval(tm.iv);beep(880,.7);rel();tmFull();return}const p=tm.plan[tm.i];tm.end+=p.s*1000;l=Math.ceil((tm.end-Date.now())/1000);beep(p.k==='w'?880:520,.35)}
 if(ch){tm.left=l;tmFull()}else if(l!==tm.left){tm.left=l;if(l<=3&&l>0)beep(700,.1);tmLite()}}
function tmPause(){if(tm.st!=='run')return;tm.left=Math.max(1,Math.ceil((tm.end-Date.now())/1000));tm.st='pause';clearInterval(tm.iv);rel();tmFull()}
function tmReset(){clearInterval(tm.iv);rel();tm.st='idle';tm.plan=null;tmFull()}
function tmAdj(k,d){if(tm.st==='run'||tm.st==='pause')return;const lim={w:[5,600],r:[0,300],n:[1,50],wu:[0,120]}[k];tm[k]=Math.min(lim[1],Math.max(lim[0],tm[k]+d));tm.st='idle';tmFull()}
function tmPreset(w,r,n){tm.w=w;tm.r=r;tm.n=n;tm.steps=null;tm.src='';tm.st='idle';tmFull()}
function tmLoad(v){tm.src=v;const i=v?items.find(x=>String(x.id)===v):null;tm.steps=i&&i.ex?i.ex.map(l=>{const m=l.match(/(\d+)\s*(sek|s|sec)\b/i);return{n:l.replace(/\s*\d+\s*(sek\.?|sec|s)\b.*$/i,'').trim()||l,s:m?+m[1]:tm.w}}):null;tm.st='idle';tmFull()}
function tmLite(){const b=$('tm_big');if(!b)return;b.textContent=tm.left;const p=tm.plan&&tm.plan[tm.i],r=$('tm_ring');if(p&&r){const C=2*Math.PI*54;r.setAttribute('stroke-dasharray',(C*(1-tm.left/p.s)).toFixed(1)+' '+C.toFixed(1))}}
function tmFull(){const e=$('tm');if(e)e.innerHTML=tmView()}
function tmView(){const run=tm.st==='run'||tm.st==='pause',p=tm.plan&&tm.plan[tm.i],C=2*Math.PI*54;let h='';
 if(run||tm.st==='done'){
  if(tm.st==='done')h+=`<div class="tmbox tm-w"><div class="tmbig">&#128170;</div><div class="tmlbl">Geschafft!</div></div><div class="two" style="margin-top:12px"><button class="add" onclick="tmStart()">Nochmal</button><button class="add" onclick="tmReset()">Fertig</button></div>`;
  else{const nx=p.k==='r'?p.nx:(tm.plan[tm.i+1]&&tm.plan[tm.i+1].k==='r'?'Pause':(tm.plan[tm.i+1]?tm.plan[tm.i+1].n:'Ende'));
   h+=`<div class="tmbox tm-${p.k}"><svg viewBox="0 0 120 120" width="150" height="150"><circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-width="8"/><circle id="tm_ring" cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(C*(1-tm.left/p.s)).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)"/><text id="tm_big" x="60" y="72" text-anchor="middle" font-size="40" font-weight="700" fill="currentColor">${tm.left}</text></svg><div class="tmlbl">${esc(p.n)}</div>${p.k==='w'?`<div class="meta" style="color:inherit">Runde ${p.r} von ${p.t}</div>`:''}<div class="meta" style="color:inherit">Als N&auml;chstes: ${esc(nx)}</div></div><div class="two" style="margin-top:12px">${tm.st==='run'?'<button class="add" onclick="tmPause()">Pause</button>':'<button class="add" onclick="tmStart()">Weiter</button>'}<button class="add" onclick="tmReset()">Zur&uuml;cksetzen</button></div>`}
 }else{
  const st=(k,l,v,u,d)=>`<div class="tms"><span>${l}</span><button onclick="tmAdj('${k}',-${d})">&minus;</button><b>${v}${u}</b><button onclick="tmAdj('${k}',${d})">+</button></div>`,own=items.filter(i=>i.custom&&i.ex);
  h+=`<div class="tmbox" style="text-align:left"><div class="chips" style="margin:0 0 8px"><span class="chip" onclick="tmPreset(20,10,8)">Tabata 20/10</span><span class="chip" onclick="tmPreset(30,10,8)">30/10</span><span class="chip" onclick="tmPreset(45,15,6)">45/15</span><span class="chip" onclick="tmPreset(40,20,10)">40/20</span></div>`
   +(own.length?`<label>Aus eigenem Workout</label><select onchange="tmLoad(this.value)"><option value="">Freies Intervall</option>${own.map(i=>`<option value="${i.id}" ${String(i.id)===tm.src?'selected':''}>${esc(i.title)}</option>`).join('')}</select>`:'')
   +st('wu','Aufw&auml;rmen',tm.wu,' s',5)+st('w',tm.steps?'Standard&uuml;bung':'&Uuml;bung',tm.w,' s',5)+st('r','Pause',tm.r,' s',5)+(tm.steps?`<div class="note">${tm.steps.length} &Uuml;bungen aus dem Workout, Zeiten wie &bdquo;45 Sek&ldquo; werden &uuml;bernommen.</div>`:st('n','Runden',tm.n,'',1))+`</div><button class="add" style="margin-top:12px" onclick="tmStart()">&#9654; Start</button><div class="note" style="text-align:center">Ein Ton k&uuml;ndigt jeden Wechsel an. Der Timer l&auml;uft nur, solange die App offen ist.</div>`}
 return h}
PLANTS.push(
{k:'hedge',s:1,a:0.6,n:'Igel',p:40,h:em('&#129428;')},{k:'squirrel',s:0.9,a:1.5,n:'Eichh\u00f6rnchen',p:45,h:em('&#128063;&#65039;')},{k:'cat',s:1,a:1,n:'Katze',p:50,h:em('&#128008;')},
{k:'bunny',s:0.9,a:1,n:'Hase',p:40,h:em('&#128007;')},{k:'fox',s:1.1,a:1,n:'Fuchs',p:70,h:em('&#129418;')},{k:'deer',s:1.4,a:0.8,n:'Reh',p:90,h:em('&#129420;')},
{k:'piggy',s:1,a:1,n:'Sparschwein',p:60,h:em('&#128055;')},{k:'bird',s:0.7,a:2,n:'Vogel',p:30,h:em('&#128038;')});
const season=()=>{const m=new Date().getMonth()+1;return m>=3&&m<=5?'spring':m>=6&&m<=8?'summer':m>=9&&m<=11?'autumn':'winter'};
const _sc=sceneHtml;sceneHtml=function(){const s=season();let h=_sc().replace('class="scene ','class="scene s-'+s+' ');const P={winter:'&#10052;&#65039;',autumn:'&#127810;',spring:'&#127800;'}[s];let pt='';
 if(P){for(let i=0;i<14;i++)pt+=`<i class="sp" style="left:${(i*7.3+3)%96}%;font-size:${10+(i*5)%9}px;animation-duration:${7+(i*3)%7}s;animation-delay:-${(i*1.7)%9}s;--dx:${((i%5)-2)*14}px">${P}</i>`}
 else pt='<div class="bf" style="animation-delay:-9s;animation-duration:19s"><i>&#128029;</i></div><div class="bf" style="animation-delay:-2s;animation-duration:26s"><i>&#128029;</i></div>';
 return h.replace('<div class="grass">',pt+'<div class="grass">')};
const _gi=gitem;gitem=function(g){let h=_gi(g);if(['tree','pine','grow','sakura','palm'].includes(g.k))h=h.replace('class="gi ','class="gi leaf ');return h};
STYLES.paper.orn='#8a4b2a';STYLES.paper.ohd='#f8efd9';STYLES.victorian.orn='#c9a24d';STYLES.victorian.ohd='#c9a24d';STYLES.nouveau.orn='#5c6e4f';STYLES.nouveau.ohd='#fbf5e6';
function tabsFix(){const t=$('tabs'),b=t.querySelector('.on');if(b&&t.scrollTo)t.scrollTo({left:Math.max(0,b.offsetLeft-(t.clientWidth-b.offsetWidth)/2),behavior:'smooth'})}
const _r4=render;
render=function(){_r4();try{x4Render()}catch(e){console.error(e)}};
function x4Render(){settleFin();const list=$('list');
 if(tab==='geld'){$('title').textContent='Geld';$('sub').textContent=ml(finM);list.innerHTML=finHtml()}
 else if(tab==='workout'){const sg=list.querySelector('.seg');if(sg){sg.insertAdjacentHTML('beforeend',`<button class="${wmode==='timer'?'on':''}" onclick="setW('timer')">Timer</button>`);
  if(wmode==='timer'){let n=sg.nextElementSibling;while(n){const nx=n.nextElementSibling;n.remove();n=nx}sg.insertAdjacentHTML('afterend','<div id="tm"></div>');tmFull()}}}
 tabsFix()}
applyTheme();render();
