
let gw=parseInt(localStorage.getItem('gw'))||0,gScroll=0,lastPX=0;
if(!gw){gw=2;garden.forEach(g=>{g.x=g.x/2});localStorage.setItem('gw',gw);put()}
const GC={2:60,3:120,4:200};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const bgCache={};
function bgSvg(W){if(bgCache[W])return bgCache[W];const R=rng(11),X=400*W,H=480,f=n=>n.toFixed(1);let o='';
 o+='<defs><linearGradient id="gsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient><linearGradient id="gdp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient><linearGradient id="gwt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ee"/><stop offset="1" stop-color="#3d8fbd"/></linearGradient><radialGradient id="gvg" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient></defs>';
 o+=`<rect width="${X}" height="176" fill="url(#gsk)"/>`;
 o+='<g class="stars">'+Array.from({length:22*W},(_,i)=>`<circle class="star" cx="${f(R()*X)}" cy="${f(4+R()*120)}" r="${f(.8+R()*.9)}" style="animation-delay:-${f(R()*3)}s"/>`).join('')+'</g>';
 o+='<g class="rays"><polygon points="335,40 120,176 260,176" fill="#fff"/><polygon points="335,40 270,176 360,176" fill="#fff"/><polygon points="335,40 60,176 110,176" fill="#fff"/></g>';
 o+='<circle class="glow" cx="335" cy="40" r="34" style="fill:var(--sun)"/><circle class="sun" cx="335" cy="40" r="20" style="fill:var(--sun)"/>';
 for(let i=0;i<2*W+2;i++){const x=R()*X,y=12+R()*70,s=.7+R()*.7;o+=`<g class="${i%2?'c1':'c2'}" style="fill:var(--cloud)"><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(30*s)}" ry="${f(9*s)}"/><ellipse cx="${f(x+18*s)}" cy="${f(y-6*s)}" rx="${f(18*s)}" ry="${f(9*s)}"/><ellipse cx="${f(x-16*s)}" cy="${f(y-3*s)}" rx="${f(14*s)}" ry="${f(7*s)}"/></g>`}
 const mt=(b,a,f1,f2,ph)=>{let d='M0 176';for(let x=0;x<=X;x+=14)d+=`L${x} ${f(b-a*Math.sin(x/f1+ph)-a*.5*Math.sin(x/f2+ph*2)-R()*2)}`;return d+`L${X} 176Z`};
 o+=`<path d="${mt(116,24,62,23,.4)}" style="fill:var(--hill1)" opacity=".42"/><path d="${mt(138,12,88,31,1.7)}" style="fill:var(--hill1)" opacity=".9"/>`;
 for(let x=3;x<X;x+=6+R()*9){const r=5+R()*5,k=1+Math.floor(R()*3),y=150+R()*8;o+=R()<.22?`<path class="tr${k}" d="M${f(x)} ${f(y-18)}L${f(x+6)} ${f(y+4)}L${f(x-6)} ${f(y+4)}Z"/>`:`<circle class="tr${k}" cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`}
 o+=`<rect y="162" width="${X}" height="${H-162}" fill="url(#gdp)"/>`;
 let y=172,t=6,k=0;while(y<H){if(k++%2)o+=`<rect y="${f(y)}" width="${X}" height="${f(t)}" fill="#fff" opacity=".05"/>`;y+=t;t*=1.16}
 for(let x=4;x<X;x+=24)o+=`<path class="wood2" d="M${x} 168l3-4 3 4v24h-6z"/>`;
 o+=`<rect class="wood" y="173" width="${X}" height="3"/><rect class="wood" y="182" width="${X}" height="3"/>`;
 for(let i=0;i<W*7;i++){const x=R()*X,y=190+R()*8,s=.8+R()*.6;o+=`<g><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(16*s)}" ry="${f(9*s)}" fill="#3c7f45"/><ellipse cx="${f(x-7*s)}" cy="${f(y-3*s)}" rx="${f(10*s)}" ry="${f(7*s)}" fill="#4b9553"/><ellipse cx="${f(x+8*s)}" cy="${f(y-4*s)}" rx="${f(9*s)}" ry="${f(6*s)}" fill="#58a35f"/></g>`}
 for(let i=0;i<W*85;i++){const x=R()*X,y=200+R()*270,s=.5+(y-190)/280;o+=`<path class="tf" d="M${f(x)} ${f(y)}q${f(-2*s)} ${f(-7*s)} ${f(-1*s)} ${f(-11*s)}q${f(3*s)} ${f(4*s)} ${f(1*s)} ${f(11*s)}q${f(2*s)} ${f(-6*s)} ${f(5*s)} ${f(-9*s)}q${f(-1*s)} ${f(5*s)} ${f(-3*s)} ${f(9*s)}z" opacity=".7"/>`}
 const cl=['#fff','#ffe066','#ff9ec4','#c9a6ff','#ff8a6b'];
 for(let i=0;i<W*34;i++){const x=R()*X,y=195+R()*270,s=.5+(y-190)/300,c=cl[Math.floor(R()*cl.length)];o+=`<g class="fw"><circle cx="${f(x)}" cy="${f(y)}" r="${f(1.7*s)}" fill="${c}"/><circle cx="${f(x+3*s)}" cy="${f(y+1.5*s)}" r="${f(1.3*s)}" fill="${c}"/><circle cx="${f(x-2.5*s)}" cy="${f(y+2*s)}" r="${f(1.2*s)}" fill="${c}"/></g>`}
 for(let i=0;i<W*3;i++){const x=R()*X,y=230+R()*220,s=.7+R()*.8;o+=`<g><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(11*s)}" ry="${f(6*s)}" fill="#8f949b"/><ellipse cx="${f(x-2*s)}" cy="${f(y-1.6*s)}" rx="${f(8*s)}" ry="${f(4*s)}" fill="#b1b6bd"/><ellipse cx="${f(x+10*s)}" cy="${f(y+2*s)}" rx="${f(6*s)}" ry="${f(3.5*s)}" fill="#7e838a"/></g>`}
 for(let i=0;i<W;i++){const cx=400*i+(i%2?300:110),sw=(i%2?-16:16),P=[[cx,480],[cx-25,400],[cx-10,330],[cx+sw,186]];
  o+=`<path class="pth" d="M${cx-58} 480C${cx-75} 400 ${cx+8} 330 ${cx+sw-8} 186L${cx+sw+8} 186C${cx+44} 330 ${cx-42} 400 ${cx+58} 480Z"/>`;
  for(let t=.05;t<.97;t+=.1){const u=1-t,px=u*u*u*P[0][0]+3*u*u*t*P[1][0]+3*u*t*t*P[2][0]+t*t*t*P[3][0],py=u*u*u*P[0][1]+3*u*u*t*P[1][1]+3*u*t*t*P[2][1]+t*t*t*P[3][1],w=44*(1-t)+5;o+=`<ellipse class="st" cx="${f(px)}" cy="${f(py)}" rx="${f(w/2)}" ry="${f(w*.18)}"/>`}}
 if(W>=2){const cx=400+130,cy=372;
  o+=`<ellipse cx="${cx}" cy="${cy+4}" rx="106" ry="43" fill="#7b6a4a" opacity=".75"/><ellipse class="wt" cx="${cx}" cy="${cy}" rx="96" ry="37" fill="url(#gwt)"/><ellipse cx="${cx-24}" cy="${cy-12}" rx="42" ry="9" fill="#fff" opacity=".28"/><ellipse cx="${cx+34}" cy="${cy+10}" rx="26" ry="5" fill="#fff" opacity=".16"/>`;
  [[cx-30,cy+4,0],[cx+22,cy-8,.9],[cx+46,cy+12,1.7]].forEach(p=>{o+=`<circle class="rip" cx="${p[0]}" cy="${p[1]}" r="12" fill="none" stroke="#fff" stroke-width="1.2" style="animation-delay:-${p[2]}s"/>`});
  for(let a=0;a<360;a+=24){const r=a*Math.PI/180,sx=cx+Math.cos(r)*104,sy=cy+Math.sin(r)*41+3;o+=`<ellipse cx="${f(sx)}" cy="${f(sy)}" rx="${f(6+R()*5)}" ry="${f(3+R()*2)}" fill="${R()<.5?'#9a9fa6':'#868b92'}"/>`}
  [[cx-52,cy-2],[cx+10,cy+14],[cx+58,cy-6]].forEach((p,i)=>{o+=`<ellipse cx="${p[0]}" cy="${p[1]}" rx="11" ry="4.5" fill="${i%2?'#4f9d57':'#5cac63'}"/><path d="M${p[0]} ${p[1]}l8-3" stroke="#2f6b3a" stroke-width=".8"/>${i===1?`<circle cx="${p[0]-2}" cy="${p[1]-3}" r="3" fill="#ff9ec4"/>`:''}`});
  for(let i=0;i<6;i++){const rx=cx-96+i*5+R()*4,ry=cy+2+R()*8;o+=`<path d="M${f(rx)} ${f(ry)}q${f(R()*6-3)} -20 ${f(R()*6-3)} -34" stroke="#3f8a46" stroke-width="1.6" fill="none"/>${i%2?`<ellipse cx="${f(rx)}" cy="${f(ry-33)}" rx="1.8" ry="5" fill="#7a4a2b"/>`:''}`}}
 o+=`<rect class="nightov" width="${X}" height="${H}"/><rect class="duskov" width="${X}" height="${H}"/><rect width="${X}" height="${H}" fill="url(#gvg)"/>`;
 return bgCache[W]=`<svg class="gbg" viewBox="0 0 ${X} ${H}" preserveAspectRatio="none">${o}</svg>`}
const _s5=sceneHtml;
sceneHtml=function(){let h=_s5();h=h.replace(/<svg class="sky"[\s\S]*?<\/svg>/,bgSvg(gw)).replace('<div class="lawnbg"></div>','').replace('id="scene"','id="scene" style="--gw:'+gw+';aspect-ratio:'+(5*gw)+'/6"');
 let ff='';for(let i=0;i<7*(gw-1);i++)ff+=`<i class="ff" style="left:${(12+(i*37)%86)}%;top:${48+(i*29)%42}%;animation-delay:-${(i*1.1).toFixed(1)}s"></i>`;
 return '<div class="gwrap" id="gwrap">'+h.replace('<div class="grass">',ff+'<div class="grass">')+'</div>'};
function growGarden(){const n=gw+1,c=GC[n];if(!c)return;if(bal()<c){toast('Zu wenig Punkte ('+c+' n\u00f6tig)');return}if(!confirm('Garten f\u00fcr '+c+' Punkte erweitern?'))return;
 garden.forEach(g=>{g.x=g.x*gw/n});gw=n;localStorage.setItem('gw',gw);pts.push({d:iso(new Date()),ref:'grow:'+n,p:-c});put();render();toast('Dein Garten ist jetzt gr\u00f6\u00dfer!')}
const _pl5=plabel;plabel=function(x){return String(x.ref).startsWith('grow:')?'Garten erweitert':_pl5(x)};
const _sn5=snapData;snapData=function(){const o=JSON.parse(_sn5());o.gw=gw;return JSON.stringify(o)};
const _ax5=applyExtra;applyExtra=function(o){_ax5(o);gw=o.gw||1;localStorage.setItem('gw',gw)};
document.addEventListener('scroll',e=>{if(e.target&&e.target.id==='gwrap')gScroll=e.target.scrollLeft},true);
window.addEventListener('pointermove',e=>{lastPX=e.clientX},true);
setInterval(()=>{if(!dg)return;const w=$('gwrap');if(!w)return;const r=w.getBoundingClientRect();if(lastPX<r.left+44)w.scrollLeft-=10;else if(lastPX>r.right-44)w.scrollLeft+=10},30);
const _r5=render;
render=function(){_r5();try{x5Render()}catch(e){console.error(e)}};
function x5Render(){if(tab!=='garden')return;const w=$('gwrap');if(!w)return;
 w.insertAdjacentHTML('afterend',`<div class="note" style="text-align:center">Wische seitlich, um den ganzen Garten zu sehen (${gw} von 4 Bildschirmen breit).</div>`+(gw<4?`<button class="add" style="margin-top:10px;background:var(--card);color:var(--tx)" onclick="growGarden()">&#127806; Garten erweitern (${GC[gw+1]} Punkte)</button>`:''));
 w.scrollLeft=gScroll}
render();
