// @ts-nocheck
/* Ponašanje stranice u pregledaču: 3D animacija, skrol animacije, meni, forma...
   Izvor: odobreni prototip. Pokreće se jednom, posle učitavanja stranice. */
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export function start(T, L){
  if (window.__preconStarted) return; window.__preconStarted = true;
  gsap.registerPlugin(ScrollTrigger);
  window.THREE=THREE; window.gsap=gsap; window.ScrollTrigger=ScrollTrigger; window.Lenis=Lenis;
{
const LANGS=[['sr','Srpski'],['en','English'],['de','Deutsch'],['nl','Nederlands']];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s)||document.createElement('div'), $$=s=>[...document.querySelectorAll(s)];
const has=s=>!!document.querySelector(s);
const PATHS=(()=>{try{return JSON.parse(document.getElementById('op').dataset.paths||'{}')}catch(e){return{}}})();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(o,p)=>p.split('.').reduce((a,k)=>a&&a[k],o);
const IMG={expertise:['precast','concrete','steel','code'],services:['precast','concrete','steel']};
const PARTNERS=[['c-p-jecon.png','Jecon',68],['c-p-metricop.png','Metricop',34],['c-p-united.png','United Green Energy',30],['c-p-dambo.png','Dambo',28],['gasoil','Gasoil',36]];
const SOFTH={autocad:34,bimcollab:34,dlubal:46,finec:40,matrix:38,radimpexsoftware:36,revit:38,rootsoft:50,sketchup:34};
const SECS=['hero','about','expertise','services','process','partners','contact'];
// varijante koje se biraju u panelu Dizajn
const OPTS={
  font:{label:'Font',items:['Geist','Inter Tight','Manrope','Plus Jakarta Sans','DM Sans','IBM Plex Sans','Space Grotesk','Sora']},
  anim:{label:'Animacija na vrhu',items:['Konstrukcija','Armatura','Montaža','Nacrt','Proračun ploče (MKE)','Ram pod opterećenjem','Savijanje armature u koš','Oblak tačaka u BIM model','Presek kroz zgradu','Tok sila kroz gredu','Proračun, pa armatura (MKE + konstrukcija)']},
  exp:{label:'Ekspertiza',items:['Lista na skrol','Paneli','Kartice sa 3D nagibom','Velika lista']},
  proc:{label:'Kako radimo',items:['Vertikalna linija','Horizontalni koraci']},
  nav:{label:'Navigacija',items:['Samo header','Header + bočni meni pri skrolu']},
  bg:{label:'Pozadina pri skrolu',items:['Osnova sa armaturom','Presek grede sa armaturom','Samo mreža','Bez mreže (čista pozadina)']},
  glowA:{label:'Oblak oko kursora',items:['Bez oblaka','Jedva vidljiv','Suptilan','Izražen']},
  glowR:{label:'Veličina oblaka',items:['Mala','Srednja','Velika']},
  glowG:{label:'Mreža oko kursora',items:['Isključena','Jedva vidljiva','Suptilna','Izražena']},
  pal:{label:'Paleta boja',items:[]}
};
const O={font:1,anim:10,exp:1,proc:0,nav:0,bg:2,glowA:3,glowR:1,glowG:1,pal:7};
// palete: osnovna tamna, tamnija, kartica, najtamnija (meniji), akcenat, svetliji akcenat
const PALS=[
  {n:'Svetla: beli nacrt i plava',lt:1,ink:'#f5f7fa',deep:'#e8edf4',card:'#ffffff',pop:'#ffffff',fg:'#10294a',acc:'#1f6feb',acc2:'#4b8df0',onacc:'#ffffff'},
  {n:'Svetla: papir i kobalt',lt:1,ink:'#f7f8fa',deep:'#eceff4',card:'#ffffff',pop:'#ffffff',fg:'#14213d',acc:'#2451c9',acc2:'#3d6be0',onacc:'#ffffff'},
  {n:'Svetla: magla i petrolej plava',lt:1,ink:'#eef2f5',deep:'#e2e8ed',card:'#fbfcfd',pop:'#ffffff',fg:'#13293d',acc:'#0f6c8f',acc2:'#1b87ad',onacc:'#ffffff'},
  {n:'Svetla: plavi papir',lt:1,ink:'#e9f0f8',deep:'#dde7f2',card:'#f6f9fc',pop:'#ffffff',fg:'#0d2a4d',acc:'#1f6feb',acc2:'#4b8df0',onacc:'#ffffff'},
  {n:'Svetla: beli nacrt i narandžasta',lt:1,ink:'#f5f7fa',deep:'#e8edf4',card:'#ffffff',pop:'#ffffff',fg:'#10294a',acc:'#e8900c',acc2:'#f5a623',onacc:'#10294a'},
  {n:'Svetla: hladno siva i narandžasta',lt:1,ink:'#eef0f3',deep:'#e3e6eb',card:'#ffffff',pop:'#ffffff',fg:'#1e2430',acc:'#e8900c',acc2:'#f5a623',onacc:'#1e2430'},
  {n:'Svetla: beton i zagoreli oranž',lt:1,ink:'#e7e6e2',deep:'#dcdbd6',card:'#f3f2ef',pop:'#fbfaf8',fg:'#232427',acc:'#c2410c',acc2:'#dc5a1f',onacc:'#ffffff'},
  {n:'Original, topliji grafit',ink:'#2a2d33',head:'#22252b',deep:'#1f2227',card:'#33373e',pop:'#17191d',acc:'#f59e1b',acc2:'#ffb547'}
];
const rgbOf=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(',');
OPTS.pal.items=PALS.map(p=>p.n);
let ACCH='#f5a623',ACCRGB='245,166,35',FGH='#ffffff',FGRGB='255,255,255';
const EXP=['scroll','panels','cards','list'];
// novi predlozi, svaki se može uključiti/isključiti
const PROPS=[['sheet','Oznake listova (A-01…) i uglovi'],['cur','Naziv sekcije u headeru'],['words','Rečenica koja se pali reč po reč'],['explode','Model se rastavlja pri skrolu'],['follow','Model prati miš'],['glow','Mreža reaguje na miš'],['intro','Uvodna animacija logotipa'],['odo','Brojke kao brojčanik'],['plot','Crteži se „štampaju“ kao na ploteru'],['smooth','Mekši skrol sa inercijom']];
const P={};PROPS.forEach(([k])=>P[k]=1);P.cur=0;
delete P.cad;
function applyP(){PROPS.forEach(([k])=>document.documentElement.classList.toggle('p-'+k,!!P[k]))}
applyP();
delete O.logos;
if(!(O.pal>=0&&O.pal<PALS.length))O.pal=0;
function initMenu(){const b=$('#mbtn'),m=$('#mmenu');if(!b)return;
  const set=o=>{b.setAttribute('aria-expanded',o);m.classList.toggle('open',o);m.setAttribute('aria-hidden',!o);document.documentElement.style.overflow=o?'hidden':'';document.documentElement.classList.toggle('mm-open',o);try{const l=window.__lenis;if(l)o?l.stop():l.start()}catch(e){}};
  window.__closeMenu=()=>set(false);
  b.addEventListener('click',()=>set(b.getAttribute('aria-expanded')!=='true'));
  m.addEventListener('click',e=>{if(e.target.closest('a,button'))set(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open')){set(false);b.focus()}});
  matchMedia('(min-width: 1061px)').addEventListener('change',e=>{if(e.matches)set(false)})}
if(matchMedia('(hover: none)').matches)document.querySelectorAll('[data-i="map.hint"]').forEach(e=>e.dataset.i='map.hintTouch');
function applyPal(){const c=PALS[O.pal],de=document.documentElement,st=de.style;ACCH=c.acc;ACCRGB=rgbOf(c.acc);FGH=c.fg||'#ffffff';FGRGB=rgbOf(FGH);
  for(const k of ['ink','deep','card','pop','acc','acc2'])st.setProperty('--'+k,c[k]);
  st.setProperty('--head',c.head||c.ink);
  st.setProperty('--fg',FGH);st.setProperty('--fg-rgb',FGRGB);st.setProperty('--on-acc',c.onacc||c.ink);st.colorScheme=c.lt?'light':'dark';
  de.classList.toggle('thlt',!!c.lt);try{if(ready)renderLogos()}catch(e){}
  st.setProperty('--acc-rgb',ACCRGB);st.setProperty('--ink-rgb',rgbOf(c.ink));st.setProperty('--deep-rgb',rgbOf(c.deep));st.setProperty('--pop-rgb',rgbOf(c.pop));
  const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=c.ink}
applyPal();
initMenu();
const SOFT=['autocad','bimcollab','dlubal','finec','matrix','radimpexsoftware','revit','rootsoft','sketchup'];
const STATS=[[60,''],[120000,'m²'],[10,'']];
const ARROW='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
let tab=0, gi=0, lbI=0, ftab='work', ready=false, dyn=[];
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ');

function render(){
  const t=T[L];
  document.documentElement.lang=L;
  $$('[data-i]').forEach(el=>{const v=get(t,el.dataset.i);if(typeof v==='string')el.textContent=v});
  $$('[data-ia]').forEach(el=>{const v=get(t,el.dataset.ia);if(v)el.setAttribute('aria-label',v)});
  $$('[data-ph]').forEach(el=>el.placeholder=get(t,el.dataset.ph)||'');
  $('#lang-cur').textContent=L.toUpperCase();
  $('#lang-btn').setAttribute('aria-label',t.ui.language);
  $('#lang-list').innerHTML=LANGS.map(([c,n])=>`<li><a href="${PATHS[c]||'/'+c}" hreflang="${c}" data-l="${c}" lang="${c}" aria-current="${c===L}">${n}</a></li>`).join('');
  $('#h1').innerHTML=t.hero.title.split(' ').map((w,i)=>`<span class="w"><span style="animation-delay:${.08*i+.1}s">${esc(w)}</span></span>`).join(' ');
  $('#ft-langs').innerHTML=LANGS.map(([c,n])=>`<li><a href="${PATHS[c]||'/'+c}" hreflang="${c}" data-l="${c}" lang="${c}">${n}</a></li>`).join('');
  $('#stats').innerHTML=STATS.map((s,i)=>`<div><b><em class="cnt" data-v="${s[0]}" style="font-style:normal">${fmt(s[0])}</em>+${s[1]?`<small>${s[1]}</small>`:''}</b><span>${esc(t.stats[i])}</span></div>`).join('');
  renderExp();
  $('#tabs').innerHTML=t.services.items.map((it,i)=>`<button role="tab" id="tab${i}" aria-selected="${i===tab}" aria-controls="sheet" data-tab="${i}">${esc(it.title)}</button>`).join('');
  renderSheet(false);
  renderProc();
  renderLogos();
  renderRail();
  const st=$('#stm'),tx=t.footer.tagline,cut=tx.indexOf('—');
  st.innerHTML=tx.split(' ').map((w,i,arr)=>{const pos=arr.slice(0,i).join(' ').length;return `<span${cut>-1&&pos>=cut?' class="a"':''}>${esc(w)}</span>`}).join(' ');
  const d=new Date(),ds=`${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}.${d.getFullYear()}.`;
  if(P.odo)odoBuild();
  $('#lb-p').setAttribute('aria-label',t.ui.prev);$('#lb-nn').setAttribute('aria-label',t.ui.next);
  $$('.fab button').forEach(b=>b.setAttribute('aria-label',t.ui.fab));
  setFormTab(ftab);
  bindDynamic();
}

const LTL=f=>PALS[O.pal].lt?f.replace('c-p-jecon.png','p-jecon.webp').replace(/^c-/,''):f;
function logoLI(p){return p[0]==='gasoil'?`<li><span class="lgo"><img src="/redesign/${LTL('c-p-gasoil.png')}" alt="">GASOIL</span></li>`:`<li><img src="/redesign/${LTL(p[0])}" alt="${p[1]}" style="--h:${p[2]}px"${/dambo|bimcollab/.test(p[0])?' data-w':''}></li>`}
const softList=()=>SOFT.map(k=>[`c-s-${k}.png`,k,SOFTH[k]]);
function renderExp(){
  const t=T[L],tr=$('#track'),items=t.expertise.items;
  const link=i=>i<3?`<a class="go" href="#services" data-tab="${i}">${esc(t.ui.more)} ${ARROW}</a>`:'';
  const v=EXP[O.exp]||'scroll';
  if(v!=='scroll')$('#expertise').classList.remove('pinmode');
  if(v==='panels'){tr.className='acc';tr.innerHTML=items.map((it,i)=>`<article class="pn${i===0?' on':''}" tabindex="0" aria-expanded="${i===0}" data-pn="${i}"><img src="/redesign/${IMG.expertise[i]}.webp" alt=""><div class="pn-v" aria-hidden="true"><i>+</i><b>${esc(it.title)}</b></div><div class="pn-c"><h3>${esc(it.title)}</h3><p>${esc(it.body)}</p>${link(i)}</div></article>`).join('')}
  if(v==='cards'){tr.className='ecg';tr.innerHTML=items.map((it,i)=>`<article class="ec"><div class="im"><img src="/redesign/${IMG.expertise[i]}.webp" alt="${esc(it.title)}"></div><div class="tx"><h3>${esc(it.title)}</h3><p>${esc(it.body)}</p>${link(i)}</div><span class="glare" aria-hidden="true"></span></article>`).join('')}
  if(v==='list'||v==='scroll'){tr.className=v==='scroll'?'el elx':'el';tr.innerHTML=items.map((it,i)=>`<div class="el-row${i===0?' on':''}" data-k="${i}" data-img="/redesign/${IMG.expertise[i]}.webp"><button type="button" class="el-h" aria-expanded="${i===0}"><span class="el-t"><span>${esc(it.title)}</span></span><span class="el-i" aria-hidden="true">+</span></button><div class="el-b"><div><div class="in"><img src="/redesign/${IMG.expertise[i]}.webp" alt="${esc(it.title)}"><div><p>${esc(it.body)}</p>${link(i)}</div></div></div></div></div>`).join('')}
}
function renderProc(){
  const t=T[L],w=$('#steps-wrap'),items=t.process.items;
  $('#proc').className='wrap '+(O.proc===0?'proc':'proc-h');
  if(O.proc===0)w.innerHTML='<ol class="steps" id="steps"><span class="rail" aria-hidden="true"></span><span class="fill" aria-hidden="true"></span>'+items.map((it,i)=>`<li><span class="d">${i+1}</span><div><h3>${esc(it.title)}</h3><p>${esc(it.body)}</p></div></li>`).join('')+'</ol>';
  else w.innerHTML='<ol class="hsteps" id="steps"><span class="hl" aria-hidden="true"></span><span class="hf" aria-hidden="true"></span>'+items.map((it,i)=>`<li><span class="d">${i+1}</span><h3>${esc(it.title)}</h3><p>${esc(it.body)}</p></li>`).join('')+'</ol>';
}
function renderLogos(){
  [[$('#lg-p'),PARTNERS,30],[$('#lg-s'),softList(),30]].forEach(([el,list,d])=>{el.className='lgm';const li=list.map(logoLI).join('');el.innerHTML=`<div class="mq" style="--d:${d}s"><ul>${li}</ul><ul aria-hidden="true">${li}</ul></div>`});
}
function renderRail(){const t=T[L];$('#rail2').innerHTML=SECS.slice(1,6).filter(id=>has('#'+id)).map(id=>`<a href="#${id}" data-sec="${id}"><span>${esc(id==='partners'?t.partners:t.nav[id])}</span><i></i></a>`).join('')}

// ---------- panel Dizajn ----------
const FONT_CSS={'Geist':'Geist:wght@300..700','Inter Tight':'Inter+Tight:wght@300..700','Manrope':'Manrope:wght@300..800','Plus Jakarta Sans':'Plus+Jakarta+Sans:wght@300..800','DM Sans':'DM+Sans:wght@300..700','IBM Plex Sans':'IBM+Plex+Sans:wght@300;400;500;600;700','Space Grotesk':'Space+Grotesk:wght@300..700','Sora':'Sora:wght@300..700'};
function applyFont(){}
function renderPanel(){
  $('#dz-p').innerHTML='<b>Opcije dizajna</b><small>Privremeno, za testiranje. Izbor se pamti u ovom pregledaču.</small>'+Object.entries(OPTS).map(([k,o])=>`<label>${o.label}<select data-opt="${k}">${o.items.map((n,i)=>`<option value="${i}"${O[k]===i?' selected':''}>${n}</option>`).join('')}</select></label>`).join('')+'<h5>Novi predlozi</h5>'+PROPS.map(([k,n])=>`<label class="ck"><input type="checkbox" data-p="${k}"${P[k]?' checked':''}>${n}</label>`).join('')+'<div class="row"><button type="button" id="dz-reset">Vrati početno</button><button type="button" class="a" id="dz-copy">Kopiraj izbor</button></div>';
}
function saveOpts(){try{localStorage.setItem('precon-opts2',JSON.stringify(O))}catch(e){}}
function setOpt(k,v){
  O[k]=v;saveOpts();
  if(k==='font'){applyFont();setTimeout(()=>window.ScrollTrigger&&ScrollTrigger.refresh(),400)}
  if(k==='anim'&&V.set)V.set(v);
  if(k==='exp')renderExp();
  if(k==='proc')renderProc();
  if(k==='nav')navMode();
  if(k==='bg')drawBg();
  if(k==='glowA'||k==='glowR'||k==='glowG'||k==='bg')gDraw();
  if(k==='pal'){applyPal();drawBg();if(V.set)V.set(V.cur);if(typeof gDraw==='function')gDraw()}
  if(['exp','proc'].includes(k)){bindDynamic();if(window.ScrollTrigger){ScrollTrigger.sort();ScrollTrigger.refresh()}}
}
$('#dz-b').addEventListener('click',()=>{const o=$('#dz').classList.toggle('open');$('#dz-b').setAttribute('aria-expanded',o)});
$('#dz-p').addEventListener('change',e=>{const sel=e.target.closest('[data-opt]');if(sel)setOpt(sel.dataset.opt,+sel.value);const cb=e.target.closest('[data-p]');if(cb){P[cb.dataset.p]=cb.checked?1:0;try{localStorage.setItem('precon-p7',JSON.stringify(P))}catch(err){}applyP();onProp(cb.dataset.p)}});
$('#dz-p').addEventListener('click',async e=>{
  if(e.target.id==='dz-reset'){Object.keys(O).forEach(k=>O[k]=0);saveOpts();renderPanel();applyFont();V.set&&V.set(0);renderExp();renderProc();navMode();drawBg();bindDynamic();if(window.ScrollTrigger){ScrollTrigger.sort();ScrollTrigger.refresh()}}
  if(e.target.id==='dz-copy'){const txt=Object.entries(OPTS).map(([k,o])=>`${o.label}: ${o.items[O[k]]}`).join(' | ')+' || Uključeno: '+PROPS.filter(([k])=>P[k]).map(([,n])=>n).join(', ');try{await navigator.clipboard.writeText(txt);e.target.textContent='Kopirano'}catch(err){e.target.textContent='Kopiranje nije uspelo';$('#dz-p').insertAdjacentHTML('beforeend',`<p style="margin-top:10px;font-size:12px;user-select:all">${esc(txt)}</p>`)}setTimeout(()=>e.target.textContent='Kopiraj izbor',1800)}
});

// ---------- crtež u pozadini: osnova ili presek, iscrtava se sa skrolom ----------
let BG=[];
function drawBg(){
  const svg=$('#bgdraw');svg.innerHTML='';BG=[];
  document.documentElement.classList.toggle('nogrid',O.bg===3);
  if(O.bg>=2)return;
  const groups=[];const G=(name,color,op,w,a,b)=>{const g={d:'',color,op,w,a,b};groups.push(g);return g};
  const L=(g,x1,y1,x2,y2)=>g.d+=`M${x1} ${y1}L${x2} ${y2}`;
  const R=(g,x,y,w,h)=>g.d+=`M${x} ${y}h${w}v${h}h${-w}z`;
  const C=(g,cx,cy,r)=>g.d+=`M${cx-r} ${cy}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
  if(O.bg===0){
    svg.setAttribute('viewBox','0 0 1600 1000');
    const xs=[200,560,920,1280],ys=[160,500,840];
    const ax=G('ax',FGH,.08,1,0,.12),bb=G('bb',FGH,.12,1,.04,.14),co=G('co',FGH,.16,1.2,.1,.24),be=G('be',FGH,.12,1,.2,.38),sl=G('sl',FGH,.14,1.2,.34,.46),rb=G('rb',ACCH,.16,1,.44,.68),ub=G('ub',ACCH,.22,1.2,.62,.8),dm=G('dm',FGH,.11,1,.76,.92),ad=G('ad',ACCH,.14,1,.86,1);
    xs.forEach(x=>{L(ax,x,60,x,940);C(bb,x,36,18)});ys.forEach(y=>{L(ax,90,y,1400,y);C(bb,66,y,18)});
    xs.forEach(x=>ys.forEach(y=>{R(co,x-14,y-14,28,28);L(co,x-14,y-14,x+14,y+14);L(co,x+14,y-14,x-14,y+14)}));
    ys.forEach(y=>{for(let i=0;i<3;i++){L(be,xs[i]+14,y-9,xs[i+1]-14,y-9);L(be,xs[i]+14,y+9,xs[i+1]-14,y+9)}});
    xs.forEach(x=>{for(let i=0;i<2;i++){L(be,x-9,ys[i]+14,x-9,ys[i+1]-14);L(be,x+9,ys[i]+14,x+9,ys[i+1]-14)}});
    R(sl,176,136,1128,728);R(sl,980,560,120,90);L(sl,980,560,1100,650);L(sl,1100,560,980,650);
    for(let y=190;y<470;y+=18)L(rb,230,y,530,y);for(let x=230;x<530;x+=18)L(rb,x,190,x,470);
    for(let y=530;y<810;y+=18)L(rb,950,y,1250,y);for(let x=950;x<1250;x+=18)L(rb,x,530,x,810);
    for(let x=600;x<1240;x+=18)L(ub,x,140,x,190);for(let y=200;y<820;y+=18)if(y<470||y>530)L(ub,1300,y,1250,y);
    L(dm,200,900,1280,900);xs.forEach(x=>{L(dm,x,880,x,915);L(dm,x-8,908,x+8,892)});L(dm,1350,160,1350,840);ys.forEach(y=>{L(dm,1335,y,1370,y);L(dm,1342,y+8,1358,y-8)});
    L(ad,560,500,920,500);L(ad,560,494,560,506);L(ad,920,494,920,506);
  }else{
    svg.setAttribute('viewBox','0 0 1600 1000');
    const cc=G('cc',FGH,.15,1.2,0,.16),lb=G('lb',ACCH,.2,1.3,.12,.34),st=G('st',ACCH,.15,1,.3,.7),sc=G('sc',FGH,.13,1,.62,.8),sr=G('sr',ACCH,.22,1.2,.74,.88),dm=G('dm',FGH,.1,1,.84,1);
    R(cc,120,380,1360,160);R(cc,120,540,90,330);R(cc,1390,540,90,330);R(cc,120,90,90,290);R(cc,1390,90,90,290);
    [400,410,510,520].forEach(y=>L(lb,100,y,1500,y));[140,160,190].forEach(x=>{L(lb,x,80,x,880);L(lb,x+1250,80,x+1250,880)});
    const xsT=[];for(let x=230;x<1380;x+=(x<420||x>1180)?16:34)xsT.push(x);xsT.forEach(x=>R(st,x-3,394,6,132));
    for(let y=120;y<870;y+=(Math.abs(y-460)<120)?16:32){if(y<380||y>540){R(st,132,y-3,66,6);R(st,1402,y-3,66,6)}}
    R(sc,640,640,320,320);[[662,662],[938,662],[662,938],[938,938],[800,662],[800,938],[662,800],[938,800]].forEach(([x,y])=>C(sr,x,y,8));R(sr,652,652,296,296);
    L(dm,120,960,1480,960);[120,210,1390,1480].forEach(x=>L(dm,x,945,x,975));L(dm,40,380,40,540);L(dm,28,380,52,380);L(dm,28,540,52,540);
  }
  groups.forEach(g=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',g.d);p.setAttribute('stroke',g.color);p.setAttribute('stroke-opacity',g.op);p.setAttribute('stroke-width',g.w);svg.appendChild(p);const len=p.getTotalLength();p.style.strokeDasharray=len;p.style.strokeDashoffset=len;BG.push({p,len,a:g.a,b:g.b})});
  bgUpdate();
}
function bgUpdate(){
  if(!BG.length)return;
  const max=document.documentElement.scrollHeight-innerHeight,pr=RM?1:Math.min(1,Math.max(0,scrollY/Math.max(1,max)));
  BG.forEach(o=>{const t=Math.min(1,Math.max(0,(pr-o.a)/(o.b-o.a)));o.p.style.strokeDashoffset=o.len*(1-t)});
}
addEventListener('scroll',()=>requestAnimationFrame(bgUpdate),{passive:true});
addEventListener('resize',()=>requestAnimationFrame(bgUpdate));

// ---------- NOVI PREDLOZI ----------
const CUR={hero:'PRECON',statement:'PRECON',about:'nav.about',expertise:'nav.expertise',services:'nav.services',software:'software.title',process:'nav.process',partners:'nav.partners',contact:'nav.contact'};
let curId='hero';
function setCur(id){curId=id;const el=$('#cur');if(!el)return;const k=CUR[id]||'PRECON',lab=k.includes('.')?get(T[L],k):k,code={about:'A-01',expertise:'A-02',services:'A-03',software:'A-04',process:'A-05',partners:'A-06',contact:'A-07'}[id];
  const txt=(code&&P.sheet?code+'  ':'')+lab;if(el.textContent===txt)return;const w=el.parentElement;w.classList.add('swap');setTimeout(()=>{el.textContent=txt;w.classList.remove('swap')},220)}
// brojčanik
function odoBuild(){$$('.cnt').forEach(el=>{const txt=fmt(+el.dataset.v);el.innerHTML=[...txt].map(ch=>/\d/.test(ch)?`<span class="od"><span data-d="${ch}">${'0123456789'.split('').map(n=>`<span>${n}</span>`).join('')}</span></span>`:ch).join('')})}
function odoRun(){$$('.od>span').forEach((c,i)=>{c.style.transitionDelay=(i*.08)+'s';c.style.transform=`translateY(-${+c.dataset.d*1.1}em)`})}
// mreža koja reaguje na miš
const gc=$('#glow'),gx=gc.getContext('2d');let gm=null,graf=0;
function gSize(){gc.width=innerWidth*Math.min(2,devicePixelRatio);gc.height=innerHeight*Math.min(2,devicePixelRatio);gx.setTransform(Math.min(2,devicePixelRatio),0,0,Math.min(2,devicePixelRatio),0,0)}
function gDraw(){graf=0;gx.clearRect(0,0,innerWidth,innerHeight);if(!gm||!P.glow)return;const R=[150,210,280][O.glowR??1],GA=[0,.012,.022,.04][O.glowA??1],GG=[0,.14,.22,.32][O.glowG??1],S=96,[mx,my]=gm;
  const g=gx.createRadialGradient(mx,my,0,mx,my,R);if(GA){g.addColorStop(0,`rgba(${ACCRGB},${GA})`);g.addColorStop(1,`rgba(${ACCRGB},0)`);gx.fillStyle=g;gx.fillRect(mx-R,my-R,2*R,2*R)}
  if(O.bg!==3&&GG)for(let x=Math.floor((mx-R)/S)*S;x<=mx+R;x+=S)for(let y=Math.floor((my-R)/S)*S;y<=my+R;y+=S){const d=Math.hypot(x-mx,y-my);if(d>R)continue;const a=(1-d/R);gx.strokeStyle=`rgba(${FGRGB},${GG*a})`;gx.lineWidth=1;gx.beginPath();gx.moveTo(x-5,y);gx.lineTo(x+5,y);gx.moveTo(x,y-5);gx.lineTo(x,y+5);gx.stroke();if(a>.75){gx.fillStyle=`rgba(${ACCRGB},${(a-.6)*GG/.3})`;gx.fillRect(x-1.5,y-1.5,3,3)}}}
gSize();addEventListener('resize',()=>{gSize();gDraw()});
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;gm=[e.clientX,e.clientY];if(!graf)graf=requestAnimationFrame(gDraw)},{passive:true});
document.addEventListener('pointerleave',()=>{gm=null;gDraw()});
// CAD nišan
const xh=$('#xh');let xq=null;
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!P.cad||RM){xh.classList.remove('on');return}
  if(!xq&&window.gsap)xq=[gsap.quickTo(xh,'x',{duration:.25,ease:'power3'}),gsap.quickTo(xh,'y',{duration:.25,ease:'power3'})];
  if(xq){xq[0](e.clientX);xq[1](e.clientY)}else{xh.style.transform=`translate(${e.clientX}px,${e.clientY}px)`}
  $('#xh-t').textContent=`X ${String(Math.round(e.clientX)).padStart(4,'0')}  Y ${String(Math.round(e.clientY+scrollY)).padStart(5,'0')}`;xh.classList.add('on')},{passive:true});
document.addEventListener('pointerleave',()=>xh.classList.remove('on'));
// ploter: crtež se "štampa"
function plotMain(){if(!P.plot||RM)return;const m=$('#main');if(!m)return;m.classList.remove('plot');void m.offsetWidth;m.classList.add('plot')}
// mekši skrol
let lenis=null;
function smoothOn(){if(lenis||!window.Lenis||RM||!P.smooth)return;lenis=new Lenis({lerp:.09,smoothWheel:true});window.__lenis=lenis;if(window.ScrollTrigger){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(lenisRaf);gsap.ticker.lagSmoothing(0)}else{const f=t=>{lenis&&lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}}
function lenisRaf(t){lenis&&lenis.raf(t*1000)}
function smoothOff(){if(!lenis)return;lenis.destroy();lenis=null;window.__lenis=null;window.gsap&&gsap.ticker.remove(lenisRaf)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"],a[data-sec]');if(a&&window.__closeMenu&&document.documentElement.classList.contains('mm-open'))window.__closeMenu();if(!a)return;const id=a.dataset.sec?'#'+a.dataset.sec:a.getAttribute('href');if(id.length<2)return;const el=document.querySelector(id);if(!el)return;e.preventDefault();if(id==='#hero'){lenis?lenis.scrollTo(0,{duration:1.4}):scrollTo({top:0,behavior:'smooth'});return}lenis?lenis.scrollTo(el,{offset:-70,duration:1.4}):el.scrollIntoView({behavior:'smooth'})},true);
function onProp(k){
  if(k==='smooth'){P.smooth?smoothOn():smoothOff()}
  if(k==='glow')gDraw();
  if(k==='odo'){render();if(window.ScrollTrigger)ScrollTrigger.refresh();if(P.odo)setTimeout(odoRun,50);else countUp()}
  if(['words','stamp','sheet'].includes(k)&&window.ScrollTrigger)ScrollTrigger.refresh();
}

// ---------- navigacija: header, bočni meni, na vrh ----------
let lastY=scrollY,navHidden=false;
const MQM=matchMedia('(max-width: 1060px)');
function navMode(){if(O.nav===0){$('.nav').classList.remove('up');$('#rail2').classList.remove('on');navHidden=false}}
function onScroll(){
  const y=scrollY,down=y>lastY+2,up=y<lastY-2;
  if(O.nav===1){
    if(down&&y>innerHeight*.6&&!navHidden){navHidden=true;$('.nav').classList.add('up');$('#rail2').classList.add('on');$('#lang').classList.remove('open')}
    if((up||y<innerHeight*.4)&&navHidden){navHidden=false;$('.nav').classList.remove('up');$('#rail2').classList.remove('on')}
  }
  // telefon i tablet: header se skloni pri skrolu na dole, vrati se pri skrolu na gore
  if(O.nav!==1&&MQM.matches&&!document.documentElement.classList.contains('mm-open')){
    if(down&&y>140&&!navHidden){navHidden=true;$('.nav').classList.add('up');$('#lang').classList.remove('open')}
    if((up||y<80)&&navHidden){navHidden=false;$('.nav').classList.remove('up')}
  }else if(O.nav!==1&&navHidden){navHidden=false;$('.nav').classList.remove('up')}
  $('#totop').classList.toggle('on',y>innerHeight*1.2);
  if(y!==lastY)lastY=y;
}
addEventListener('scroll',onScroll,{passive:true});
$('#totop').addEventListener('click',()=>{if(lenis)lenis.scrollTo(0,{duration:1.6});else scrollTo({top:0,behavior:RM?'auto':'smooth'})});

// ---------- Ekspertiza: nagib kartica i pregled slike uz kursor ----------
$('#track').addEventListener('pointermove',e=>{
  if(RM)return;
  if(EXP[O.exp]==='cards'){const c=e.target.closest('.ec');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform=`rotateY(${(x-.5)*10}deg) rotateX(${(.5-y)*8}deg) translateZ(0)`;c.style.setProperty('--gx',x*100+'%');c.style.setProperty('--gy',y*100+'%')}
  if(EXP[O.exp]==='list'){const row=e.target.closest('.el-row');const pv=$('#el-prev');if(!row||row.classList.contains('on')||!matchMedia('(hover: hover)').matches){pv.classList.remove('on');return}if(pv.dataset.src!==row.dataset.img){pv.dataset.src=row.dataset.img;pv.innerHTML=`<img src="${row.dataset.img}" alt="">`}pv.style.left=e.clientX+24+'px';pv.style.top=e.clientY+'px';pv.classList.add('on')}
});
$('#track').addEventListener('pointerout',e=>{const c=e.target.closest('.ec');if(c&&!c.contains(e.relatedTarget))c.style.transform='';if(EXP[O.exp]==='list'&&!$('#track').contains(e.relatedTarget))$('#el-prev').classList.remove('on')});
let EXPIN=null;
function openRow(row,on){row.classList.toggle('on',on);row.querySelector('.el-h').setAttribute('aria-expanded',on)}
$('#track').addEventListener('click',e=>{const h=e.target.closest('.el-h');if(!h)return;const row=h.parentElement,open=!row.classList.contains('on');
  if(EXP[O.exp]==='scroll'){if(EXPIN&&EXPIN.go){EXPIN.go(+row.dataset.k);return}row.dataset.m=open?'1':'';row.dataset.x=open?'':'1';openRow(row,open);return}
  $$('.el-row').forEach(r=>openRow(r,false));if(open)openRow(row,true);$('#el-prev').classList.remove('on')});

function gallery(i){return Array.from({length:6},(_,k)=>`/redesign/g-${IMG.services[i]}-${k+1}.webp`)}
function renderSheet(animate){
  const t=T[L], it=t.services.items[tab], g=gallery(tab);
  $('#sheet').setAttribute('aria-labelledby','tab'+tab);
  $('#sheet').innerHTML=`<div><h3>${esc(it.title)}</h3><p class="sl">${esc(it.lead)}</p><p class="sp">${esc(it.p1)}</p><p class="sp">${esc(it.p2)}</p></div>
  <div class="viewer"><button class="main" id="main" aria-label="${esc(t.ui.open)}"><img src="${g[gi]}" alt="${esc(it.title)} ${gi+1}"><span class="n">${gi+1} / ${g.length}</span></button>
  <div class="thumbs">${g.map((s,k)=>`<button data-g="${k}" aria-label="${esc(it.title)} ${k+1}" aria-current="${k===gi}"><img src="${s}" alt="" loading="lazy"></button>`).join('')}</div></div>`;
  if(animate)plotMain();
  if(animate&&window.gsap&&!RM)gsap.fromTo('#sheet>*',{opacity:0,y:16},{opacity:1,y:0,duration:.6,stagger:.08,ease:'power3.out'});
}
function selectTab(i){tab=i;gi=0;$$('#tabs button').forEach((b,k)=>b.setAttribute('aria-selected',k===tab));renderSheet(true)}

// ---------- kontakt forma ----------
function setFormTab(f){
  ftab=f;const t=T[L].form;
  $$('#ftabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.f===f));
  $$('.fw').forEach(e=>e.hidden=f!=='work');$$('.fc').forEach(e=>e.hidden=f!=='career');
  const g=t[f];$('[name=name]').placeholder=g.fullNamePh;$('[name=email]').placeholder=g.emailPh;
}
let lastFocus=null;
function openForm(){lenis&&lenis.stop();lastFocus=document.activeElement;$('#md').classList.add('open');document.body.style.overflow='hidden';setTimeout(()=>$('[name=name]').focus(),50)}
function closeForm(){lenis&&lenis.start();$('#md').classList.remove('open');document.body.style.overflow='';$('#msg').classList.remove('on');lastFocus&&lastFocus.focus()}
$('#md-x').addEventListener('click',closeForm);
$('#md').addEventListener('click',e=>{if(e.target.id==='md')closeForm()});
$('#ftabs').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b)setFormTab(b.dataset.f)});
$('[name=cv]').addEventListener('change',e=>{const f=e.target.files[0];$('#cv-name').textContent=f?f.name:T[L].form.career.noFile});
$('#form').addEventListener('submit',e=>{
  e.preventDefault();const t=T[L].form,f=e.target,er={};
  const v=n=>(f.elements[n].value||'').trim();
  if(v('name').split(/\s+/).length<2)er.name=t.errors.fullName;
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')))er.email=t.errors.email;
  if(ftab==='work'&&v('message').length<10)er.message=t.errors.message;
  if(ftab==='career'){if(v('letter').length<30)er.letter=t.errors.letter;if(!f.elements.cv.files.length)er.cv=t.errors.cv}
  $$('[data-e]').forEach(s=>s.textContent=er[s.dataset.e]||'');
  const m=$('#msg');
  if(Object.keys(er).length){m.classList.remove('on');return}
  sendForm(f,m);
});
async function sendForm(f,m){
  const t=T[L].form,btn=f.querySelector('[type=submit]'),v=n=>(f.elements[n].value||'').trim();
  const career=ftab==='career';
  const payload={name:v('name'),email:v('email'),message:career?v('letter'):v('message'),cv:null,type:career?'career':'work'};
  if(career&&f.elements.cv.files[0])payload.cv=await new Promise(res=>{const r=new FileReader();r.onloadend=()=>res(r.result);r.readAsDataURL(f.elements.cv.files[0])});
  m.classList.remove('err');m.textContent=t.states.sending;m.classList.add('on');if(btn)btn.disabled=true;
  try{
    const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json','accept-language':L},body:JSON.stringify(payload)});
    if(!res.ok){let msg=t.states.errorDefault;try{const d=await res.json();if(typeof d.error==='string')msg=d.error}catch(e){}throw new Error(msg)}
    f.reset();$('#cv-name').textContent=t.career.noFile;m.textContent=career?t.success.career:t.success.work;
    setTimeout(()=>{if($('#md').classList.contains('open'))closeForm()},3500);
  }catch(err){m.classList.add('err');m.textContent=(err&&err.message)||t.states.errorDefault}
  finally{if(btn)btn.disabled=false}
}

// ---------- događaji ----------
document.addEventListener('click',e=>{
  if(e.target.closest('[data-open-form]')){openForm();return}
  const an=e.target.closest('[data-anim]');if(an){V.set&&V.set(+an.dataset.anim);return}
  const pn=e.target.closest('.pn');if(pn&&!e.target.closest('a'))setPanel(+pn.dataset.pn);
  const lb=e.target.closest('#lang-btn');
  if(lb){const o=$('#lang').classList.toggle('open');lb.setAttribute('aria-expanded',o);return}
  if(!e.target.closest('#lang')){$('#lang').classList.remove('open');$('#lang-btn').setAttribute('aria-expanded',false)}
  const tb=e.target.closest('[data-tab]');
  if(tb){selectTab(+tb.dataset.tab);return}
  const th=e.target.closest('[data-g]');
  if(th){gi=+th.dataset.g;renderSheet(false);return}
  if(e.target.closest('#main')){openLb(gi);return}
});
$('#tabs').addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const n=T[L].services.items.length;selectTab((tab+(e.key==='ArrowRight'?1:n-1))%n);$('#tab'+tab).focus()});
addEventListener('keydown',e=>{
  if(e.key==='Escape'){$('#lang').classList.remove('open');if($('#md').classList.contains('open'))closeForm()}
  if(!$('#lb').classList.contains('open'))return;
  if(e.key==='Escape')closeLb();if(e.key==='ArrowRight'){lbI=(lbI+1)%6;showLb()}if(e.key==='ArrowLeft'){lbI=(lbI+5)%6;showLb()}
});

function setPanel(i){$$('.pn').forEach((p,k)=>{p.classList.toggle('on',k===i);p.setAttribute('aria-expanded',k===i)})}
$('#track').addEventListener('mouseover',e=>{const p=e.target.closest('.pn');if(p&&matchMedia('(hover: hover) and (min-width: 821px)').matches)setPanel(+p.dataset.pn)});
$('#track').addEventListener('focusin',e=>{const p=e.target.closest('.pn');if(p)setPanel(+p.dataset.pn)});
$('#track').addEventListener('keydown',e=>{const p=e.target.closest('.pn');if(!p)return;const n=$$('.pn').length,i=+p.dataset.pn;if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();$$('.pn')[(i+1)%n].focus()}if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();$$('.pn')[(i+n-1)%n].focus()}});

// ---------- lightbox ----------
function showLb(){const g=gallery(tab),it=T[L].services.items[tab];$('#lb-img').src=g[lbI];$('#lb-img').alt=it.title+' '+(lbI+1);$('#lb-t').textContent=it.title;$('#lb-n').textContent=(lbI+1)+' / '+g.length}
function openLb(i){lenis&&lenis.stop();lbI=i;showLb();$('#lb').classList.add('open');document.body.style.overflow='hidden';$('#lb-x').focus()}
function closeLb(){lenis&&lenis.start();$('#lb').classList.remove('open');document.body.style.overflow='';$('#main')&&$('#main').focus()}
$('#lb-x').addEventListener('click',closeLb);
$('#lb-p').addEventListener('click',()=>{lbI=(lbI+5)%6;showLb()});
$('#lb-nn').addEventListener('click',()=>{lbI=(lbI+1)%6;showLb()});
$('#lb').addEventListener('click',e=>{if(e.target.id==='lb')closeLb()});

function countUp(){if(P.odo){odoRun();return}if(!window.gsap||RM)return;$$('.cnt').forEach(el=>{const v=+el.dataset.v,o={n:0};gsap.to(o,{n:v,duration:2,ease:'power3.out',delay:.4,onUpdate:()=>el.textContent=fmt(o.n)})})}

// ---------- interaktivna mapa: udaljenost od Niša do glavnog grada ----------
const NIS=[43.32,21.90];
const CAP={AL:[41.33,19.82],AD:[42.51,1.52],AT:[48.21,16.37],BY:[53.9,27.57],BE:[50.85,4.35],BA:[43.86,18.41],BG:[42.7,23.32],HR:[45.81,15.98],CY:[35.17,33.36],CZ:[50.08,14.44],DK:[55.68,12.57],EE:[59.44,24.75],FI:[60.17,24.94],FR:[48.86,2.35],DE:[52.52,13.4],GR:[37.98,23.73],HU:[47.5,19.04],IS:[64.15,-21.94],IE:[53.35,-6.26],IT:[41.9,12.5],XK:[42.66,21.17],LV:[56.95,24.11],LT:[54.69,25.28],LU:[49.61,6.13],MT:[35.9,14.51],MD:[47.01,28.86],ME:[42.44,19.26],NL:[52.37,4.9],MK:[42,21.43],NO:[59.91,10.75],PL:[52.23,21.01],PT:[38.72,-9.14],RO:[44.43,26.1],SK:[48.15,17.11],SI:[46.06,14.51],ES:[40.42,-3.7],SE:[59.33,18.07],CH:[46.95,7.45],UA:[50.45,30.52],GB:[51.51,-.13],TR:[39.93,32.86],RU:[55.76,37.62],LI:[47.14,9.52],GE:[41.72,44.79],AM:[40.18,44.51],AZ:[40.41,49.87]};
const km=(a,b)=>{const r=Math.PI/180,d1=(b[0]-a[0])*r,d2=(b[1]-a[1])*r,x=Math.sin(d1/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(d2/2)**2;return 6371*2*Math.asin(Math.sqrt(x))};
function initMap(){
  const svg=$('#map svg'),tip=$('#tip');if(!svg)return;
  const pin=svg.querySelector('.st1');if(!pin)return;
  const pb=pin.getBBox(),o=[pb.x+pb.width/2,pb.y+pb.height];
  const ns='http://www.w3.org/2000/svg';
  [[14,'cc'],[24,'cc'],[7,'ring'],[7,'ring r2'],[7,'ring r3']].forEach(([r,c])=>{const e=document.createElementNS(ns,'circle');e.setAttribute('cx',o[0]);e.setAttribute('cy',o[1]-1);e.setAttribute('r',r);e.setAttribute('class',c);pin.parentNode.insertBefore(e,pin)});
  const link=document.createElementNS(ns,'path');link.setAttribute('class','link');pin.parentNode.insertBefore(link,pin);
  let names=null;try{names=new Intl.DisplayNames([L==='sr'?'sr-Latn':L],{type:'region'})}catch(e){}
  let cur=null;
  const show=(el,ev)=>{
    const id=el.id;if(!/^[A-Z]{2}$/.test(id)||id==='RS'||id==='XK'){hide();return}
    if(cur!==el){cur&&cur.classList.remove('hot');cur=el;el.classList.add('hot');
      try{names=new Intl.DisplayNames([L==='sr'?'sr-Latn':L],{type:'region'})}catch(e){}
      let nm=id;try{nm=names?names.of(id):id}catch(e){}
      const b=el.getBBox(),e=[b.x+b.width/2,b.y+b.height/2],d=Math.hypot(e[0]-o[0],e[1]-o[1]);
      link.setAttribute('d',`M${o[0]},${o[1]-22} Q${(o[0]+e[0])/2},${(o[1]+e[1])/2-d*.3} ${e[0]},${e[1]}`);link.classList.add('on');
      tip.innerHTML=`<b>${esc(nm)}</b>`+(CAP[id]?`<span>≈ ${fmt(Math.round(km(NIS,CAP[id])/10)*10)} km</span> <small>${esc(T[L].map.fromNis)}</small>`:'');
      tip.classList.add('on');}
    const r=$('#map').getBoundingClientRect();tip.style.left=(ev.clientX-r.left)+'px';tip.style.top=(ev.clientY-r.top)+'px';
  };
  const hide=()=>{cur&&cur.classList.remove('hot');cur=null;tip.classList.remove('on');link.classList.remove('on')};
  svg.addEventListener('pointermove',ev=>{const el=ev.target.closest('path[id]');if(el)show(el,ev);else hide()});
  svg.addEventListener('pointerleave',hide);
  svg.addEventListener('pointerdown',ev=>{if(ev.pointerType==='mouse')return;const el=ev.target.closest('path[id]');if(el)show(el,ev);else hide()});
}

// ---------- 3D animacije: Konstrukcija, Armatura, Montaža, Nacrt ----------
const V={cur:O.anim||0,set:null};
const MX={x:0,y:0,tx:0,ty:0};let EXs=0;
addEventListener('pointermove',e=>{MX.tx=e.clientX/innerWidth-.5;MX.ty=e.clientY/innerHeight-.5},{passive:true});
function initModel(){
  if(!window.THREE)return;
  const cv=$('#model');let r;
  try{r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){cv.remove();return}
  r.setPixelRatio(Math.min(2,devicePixelRatio));
  const scene=new THREE.Scene();
  const iso=new THREE.OrthographicCamera(-1,1,1,-1,.1,200);iso.position.set(14,9.5,14);iso.lookAt(0,0,0);
  const top=new THREE.OrthographicCamera(-1,1,1,-1,.1,200);top.position.set(0,40,0);top.up.set(0,0,-1);top.lookAt(0,0,0);
  let W=0xffffff,A=0xf5a623,A2=0xffc35c;
  const seg=(a,p,q)=>a.push(p[0],p[1],p[2],q[0],q[1],q[2]);
  const poly=(a,pts,close)=>{for(let i=0;i<pts.length-(close?0:1);i++)seg(a,pts[i],pts[(i+1)%pts.length])};
  const box=(a,x0,y0,z0,x1,y1,z1)=>{const P=[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]];[[0,1],[1,2],[2,3],[3,0],[0,4],[1,5],[2,6],[3,7],[4,5],[5,6],[6,7],[7,4]].forEach(([i,j])=>seg(a,P[i],P[j]))};
  const circle=(a,cx,y,cz,rad,n)=>{const pts=[];for(let i=0;i<n;i++){const t=i/n*Math.PI*2;pts.push([cx+Math.cos(t)*rad,y,cz+Math.sin(t)*rad])}poly(a,pts,true)};
  const lines=(grp,arr,color,op,off)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));const m=new THREE.LineBasicMaterial({color,transparent:true,opacity:op});const l=new THREE.LineSegments(g,m);if(off)l.position.set(...off);grp.add(l);return{l,m,n:arr.length/3,op}};
  const solid=(grp,b,mat,off)=>{const[x0,y0,z0,x1,y1,z1]=b;const m=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0),mat);m.position.set((x0+x1)/2+(off?off[0]:0),(y0+y1)/2+(off?off[1]:0),(z0+z1)/2+(off?off[2]:0));grp.add(m);return m};
  const sm=(t,a,b)=>{const x=Math.min(1,Math.max(0,(t-a)/(b-a)));return x*x*(3-2*x)};
  const draw=(o,f,fade)=>{o.l.geometry.setDrawRange(0,Math.floor(o.n*f/2)*2);o.l.visible=f>0;o.m.opacity=o.op*fade};
  const faceMat=()=>new THREE.MeshBasicMaterial({color:0x5b6578,transparent:true,opacity:0,depthWrite:false});

  // 1) KONSTRUKCIJA: temelji, stubovi, grede, ploča sa armaturom i peovkama
  function sBuild(){
    const grp=new THREE.Group(),G={},faces=[],add=k=>G[k]||(G[k]=[]);
    const cols=[[0,0],[6,0],[0,5],[6,5]],F1=.55,Y0=F1,B0=3.15,B1=3.6,S0=3.6,S1=3.86,c=.2;
    cols.forEach(([x,z])=>{box(add('fc'),x-.75,0,z-.75,x+.75,F1,z+.75);faces.push([x-.75,0,z-.75,x+.75,F1,z+.75])});
    [0,5].forEach(z=>{box(add('fc'),.75,.15,z-.15,5.25,F1,z+.15);faces.push([.75,.15,z-.15,5.25,F1,z+.15])});
    [0,6].forEach(x=>{box(add('fc'),x-.15,.15,.75,x+.15,F1,4.25);faces.push([x-.15,.15,.75,x+.15,F1,4.25])});
    cols.forEach(([x,z])=>{for(let d=-.65;d<=.66;d+=.13){seg(add('fr'),[x-.68,.08,z+d],[x+.68,.08,z+d]);seg(add('fr'),[x+d,.1,z-.68],[x+d,.1,z+.68])}
      [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>poly(add('fr'),[[x+a*.42,.12,z+b*.14],[x+a*.14,.12,z+b*.14],[x+a*.14,F1+.9,z+b*.14]]))});
    [0,5].forEach(z=>[[.22,-.09],[.22,.09],[.48,-.09],[.48,.09]].forEach(([y,d])=>seg(add('fr'),[.6,y,z+d],[5.4,y,z+d])));
    [0,6].forEach(x=>[[.22,-.09],[.22,.09],[.48,-.09],[.48,.09]].forEach(([y,d])=>seg(add('fr'),[x+d,y,.6],[x+d,y,4.4])));
    cols.forEach(([x,z])=>{box(add('cc'),x-c,Y0,z-c,x+c,B1,z+c);faces.push([x-c,Y0,z-c,x+c,B1,z+c])});
    cols.forEach(([x,z])=>[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]].forEach(([a,b])=>seg(add('cr'),[x+a*.14,Y0,z+b*.14],[x+a*.14,B1+.2,z+b*.14])));
    for(let y=Y0+.08;y<B1;y+=(y<Y0+.6||y>B0-.4)?.1:.2)cols.forEach(([x,z])=>poly(add('cr'),[[x-.15,y,z-.15],[x+.15,y,z-.15],[x+.15,y,z+.15],[x-.15,y,z+.15]],true));
    [0,5].forEach(z=>{box(add('bc'),c,B0,z-.15,6-c,B1,z+.15);faces.push([c,B0,z-.15,6-c,B1,z+.15])});
    [0,6].forEach(x=>{box(add('bc'),x-.15,B0,c,x+.15,B1,5-c);faces.push([x-.15,B0,c,x+.15,B1,5-c])});
    [0,5].forEach(z=>[[B0+.05,-.09],[B0+.05,.09],[B1-.05,-.09],[B1-.05,.09]].forEach(([y,d])=>seg(add('br'),[0,y,z+d],[6,y,z+d])));
    [0,6].forEach(x=>[[B0+.05,-.09],[B0+.05,.09],[B1-.05,-.09],[B1-.05,.09]].forEach(([y,d])=>seg(add('br'),[x+d,y,0],[x+d,y,5])));
    for(let s=.3;s<5.75;s+=.2){[0,5].forEach(z=>poly(add('br'),[[s,B0+.03,z-.11],[s,B1-.03,z-.11],[s,B1-.03,z+.11],[s,B0+.03,z+.11]],true));if(s<4.75)[0,6].forEach(x=>poly(add('br'),[[x-.11,B0+.03,s],[x-.11,B1-.03,s],[x+.11,B1-.03,s],[x+.11,B0+.03,s]],true))}
    const X0=-.45,X1=6.45,Z0=-.45,Z1=5.45;
    box(add('sc'),X0,S0,Z0,X1,S1,Z1);faces.push([X0,S0,Z0,X1,S1,Z1]);
    for(let z=Z0+.1;z<Z1;z+=.25)seg(add('sr'),[X0+.05,S0+.05,z],[X1-.05,S0+.05,z]);
    for(let x=X0+.1;x<X1;x+=.25)seg(add('sr'),[x,S0+.07,Z0+.05],[x,S0+.07,Z1-.05]);
    for(let z=Z0+.1;z<Z1;z+=.25)seg(add('st'),[X0+.05,S1-.05,z],[X1-.05,S1-.05,z]);
    for(let x=X0+.1;x<X1;x+=.25)seg(add('st'),[x,S1-.07,Z0+.05],[x,S1-.07,Z1-.05]);
    const yb=S0+.04,yt=S1-.04,e=.04,l=.55;
    for(let x=X0+.15;x<X1-.1;x+=.25){poly(add('su'),[[x,yt,Z0+l],[x,yt,Z0+e],[x,yb,Z0+e],[x,yb,Z0+l]]);poly(add('su'),[[x,yt,Z1-l],[x,yt,Z1-e],[x,yb,Z1-e],[x,yb,Z1-l]])}
    for(let z=Z0+.15;z<Z1-.1;z+=.25){poly(add('su'),[[X0+l,yt,z],[X0+e,yt,z],[X0+e,yb,z],[X0+l,yb,z]]);poly(add('su'),[[X1-l,yt,z],[X1-e,yt,z],[X1-e,yb,z],[X1-l,yb,z]])}
    const D=add('dm'),tick=(x,y,z)=>seg(D,[x-.12,y,z+.12],[x+.12,y,z-.12]);
    seg(D,[0,0,-1.5],[6,0,-1.5]);tick(0,0,-1.5);tick(6,0,-1.5);seg(D,[0,0,-.85],[0,0,-1.65]);seg(D,[6,0,-.85],[6,0,-1.65]);
    seg(D,[7.5,0,0],[7.5,0,5]);tick(7.5,0,0);tick(7.5,0,5);seg(D,[6.85,0,0],[7.65,0,0]);seg(D,[6.85,0,5],[7.65,0,5]);
    seg(D,[-1.4,0,5.45],[-1.4,S1,5.45]);seg(D,[-1.52,0,5.45],[-1.28,0,5.45]);seg(D,[-1.52,S1,5.45],[-1.28,S1,5.45]);
    const OFF=[-3,-1.95,-2.5],spec={fc:[W,.7],fr:[A,.85],cc:[W,.75],cr:[A,.9],bc:[W,.75],br:[A,.85],sc:[W,.8],sr:[A,.55],st:[A,.4],su:[A2,1],dm:[W,.45]},L={};
    for(const k in G)L[k]=lines(grp,G[k],spec[k][0],spec[k][1],OFF);
    const fm=faceMat(),meshes=faces.map(b=>solid(grp,b,fm,OFF));
    const layerOf=k=>({fc:0,fr:0,cc:1,cr:1,bc:2,br:2,sc:3,sr:3,st:3,su:3})[k];
    const DY=[0,.9,2,3.2],faceLayer=i=>i<8?0:i<12?1:i<16?2:3;
    const explode=e=>{for(const k in L){const ly=layerOf(k);if(ly===undefined)continue;L[k].l.position.y=OFF[1]+DY[ly]*e-1.6*e}meshes.forEach((m,i)=>{m.position.y=m.userData.y0+DY[faceLayer(i)]*e-1.6*e});L.dm.l.position.y=OFF[1]-1.6*e};
    meshes.forEach(m=>m.userData.y0=m.position.y);
    const PLAN=[['fc',0,1.2],['fr',.7,2.2],['cc',2,3.1],['cr',2.6,4.2],['bc',3.8,4.9],['br',4.4,5.9],['sc',5.5,6.4],['sr',6,7.4],['st',6.8,8],['su',7.6,9],['dm',8.8,9.8]];
    const B=9.8,H=4.2,F=1.2;
    return{grp,cam:iso,size:10.8,cycle:B+H+F,rot:true,explode,update(t){const fade=1-sm(t,B+H,B+H+F);PLAN.forEach(([k,a,b])=>draw(L[k],sm(t,a,b),fade));fm.opacity=sm(t,9,B+.8)*.42*fade}};
  }

  // 2) ARMATURA: čvor stub-greda, uzengije "kliznu" na šipke
  function sCage(){
    const grp=new THREE.Group(),off=[-1.6,-.4,-1.6];
    const bars=[],ghost=[],faces=[];
    const cb=.16;[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]].forEach(([a,b])=>seg(bars,[a*cb,-2.6,b*cb],[a*cb,3.2,b*cb]));
    [[1.62,-.1],[1.62,.1],[2.08,-.1],[2.08,.1],[2.08,0]].forEach(([y,d])=>{seg(bars,[-.1,y,d],[4.6,y,d]);seg(bars,[d,y,-.1],[d,y,4.6])});
    box(ghost,-.22,-2.7,-.22,.22,3.3,.22);faces.push([-.22,-2.7,-.22,.22,3.3,.22]);
    box(ghost,.22,1.55,-.16,4.7,2.15,.16);faces.push([.22,1.55,-.16,4.7,2.15,.16]);
    box(ghost,-.16,1.55,.22,.16,2.15,4.7);faces.push([-.16,1.55,.22,.16,2.15,4.7]);
    const B=lines(grp,bars,A,.95,off),Gh=lines(grp,ghost,W,.6,off);
    const fm=faceMat();faces.forEach(b=>solid(grp,b,fm,off));
    const st=[];
    const mk=(pts,axis,dir,delay)=>{const a=[];poly(a,pts,true);const o=lines(grp,a,A2,1,off);o.axis=axis;o.dir=dir;o.delay=delay;st.push(o)};
    let k=0;
    for(let y=-2.45;y<3.05;y+=(Math.abs(y-1.85)<.9?.12:.24))mk([[-.19,y,-.19],[.19,y,-.19],[.19,y,.19],[-.19,y,.19]],'y',1,1.4+(k++)*.05);
    k=0;for(let x=.35;x<4.5;x+=(x<1.2?.12:.22)){mk([[x,1.59,-.13],[x,2.11,-.13],[x,2.11,.13],[x,1.59,.13]],'x',1,2.6+k*.06);mk([[-.13,1.59,x],[-.13,2.11,x],[.13,2.11,x],[.13,1.59,x]],'z',1,2.6+k*.06);k++}
    const Bd=1.5,end=6.2,H=3.6,F=1.2;
    return{grp,cam:iso,size:10.4,cycle:end+H+F,rot:true,update(t){
      const fade=1-sm(t,end+H,end+H+F);draw(B,sm(t,0,Bd),fade);
      st.forEach(o=>{const p=sm(t,o.delay,o.delay+.55);o.l.visible=p>0;o.m.opacity=p*fade;const d=(1-p)*1.6;o.l.position.set(off[0]+(o.axis==='x'?d:0),off[1]+(o.axis==='y'?d:0),off[2]+(o.axis==='z'?d:0))});
      draw(Gh,sm(t,end-.6,end+.6),fade);fm.opacity=sm(t,end,end+1)*.38*fade}};
  }

  // 3) MONTAŽA: prefabrikovani elementi se spuštaju na mesto
  function sPrecast(){
    const grp=new THREE.Group(),OFF=[-3,-1.9,-2.5],els=[];
    const mat=()=>new THREE.MeshBasicMaterial({color:0x5b6578,transparent:true,opacity:0,depthWrite:false});
    const el=(b,extra,delay,drop)=>{const g=new THREE.Group();const a=[];box(a,...b);if(extra)extra(a);const o=lines(g,a,W,.8);const m=mat();solid(g,b,m);const cab=[];const cx=(b[0]+b[3])/2,cz=(b[2]+b[5])/2;seg(cab,[cx,b[4],cz],[cx,b[4]+14,cz]);const c=lines(g,cab,A,.7);g.position.set(...OFF);grp.add(g);els.push({g,o,m,c,delay,drop})};
    const cols=[[0,0],[6,0],[0,5],[6,5]];let d=0;
    cols.forEach(([x,z])=>el([x-.7,0,z-.7,x+.7,.6,z+.7],a=>box(a,x-.3,.25,z-.3,x+.3,.6,z+.3),d+=.25,false));
    d=1.4;cols.forEach(([x,z])=>el([x-.2,.25,z-.2,x+.2,3.6,z+.2],a=>{box(a,x-.2,2.95,z-.38,x+.2,3.15,z+.38)},d+=.45,true));
    d+=.3;[0,5].forEach(z=>el([-.2,3.15,z-.2,6.2,3.6,z+.2],null,d+=.5,true));
    d+=.3;const pw=6.8/6;for(let i=0;i<6;i++){const x0=-.4+i*pw,x1=x0+pw-.03;el([x0,3.6,-.35,x1,3.86,5.35],a=>{for(let k=1;k<5;k++){const xx=x0+k*(x1-x0)/5;circle(a,xx,3.73,-.35,.07,10)}},d+=.4,true)}
    const end=d+1.2,H=3.4,F=1.2;
    return{grp,cam:iso,size:10.6,cycle:end+H+F,rot:true,update(t){
      const fade=1-sm(t,end+H,end+H+F);
      els.forEach(e=>{const p=sm(t,e.delay,e.delay+.9);if(e.drop){const q=1-Math.pow(1-p,3);e.g.position.y=OFF[1]+(1-q)*6;e.o.l.geometry.setDrawRange(0,e.o.n);e.o.l.visible=p>0;e.o.m.opacity=.8*Math.min(1,p*3)*fade;e.c.l.visible=p>0&&p<1;e.c.m.opacity=.7*fade}else{draw(e.o,p,fade);e.c.l.visible=false}
        e.m.opacity=sm(t,e.delay+.9,e.delay+1.6)*.32*fade})}};
  }

  // 4) NACRT: osnova sa osama, stubovima, gredama, kotama i armaturom ploče
  function sPlan(){
    const grp=new THREE.Group(),G={},add=k=>G[k]||(G[k]=[]),off=[-5.6,0,-5.1];
    const xs=[0,4,8,12],zs=[0,4.5,9];
    xs.forEach(x=>{seg(add('ax'),[x,0,-1.6],[x,0,10.6]);circle(add('bb'),x,0,-2.1,.45,24)});
    zs.forEach(z=>{seg(add('ax'),[-1.6,0,z],[13.6,0,z]);circle(add('bb'),-2.1,0,z,.45,24)});
    xs.forEach(x=>zs.forEach(z=>{poly(add('co'),[[x-.25,0,z-.25],[x+.25,0,z-.25],[x+.25,0,z+.25],[x-.25,0,z+.25]],true);seg(add('co'),[x-.25,0,z-.25],[x+.25,0,z+.25]);seg(add('co'),[x+.25,0,z-.25],[x-.25,0,z+.25])}));
    zs.forEach(z=>{for(let i=0;i<3;i++){seg(add('be'),[xs[i]+.25,0,z-.15],[xs[i+1]-.25,0,z-.15]);seg(add('be'),[xs[i]+.25,0,z+.15],[xs[i+1]-.25,0,z+.15])}});
    xs.forEach(x=>{for(let i=0;i<2;i++){seg(add('be'),[x-.15,0,zs[i]+.25],[x-.15,0,zs[i+1]-.25]);seg(add('be'),[x+.15,0,zs[i]+.25],[x+.15,0,zs[i+1]-.25])}});
    poly(add('sl'),[[-.4,0,-.4],[12.4,0,-.4],[12.4,0,9.4],[-.4,0,9.4]],true);
    poly(add('sl'),[[8.8,0,5.2],[10.4,0,5.2],[10.4,0,6.8],[8.8,0,6.8]],true);seg(add('sl'),[8.8,0,5.2],[10.4,0,6.8]);seg(add('sl'),[10.4,0,5.2],[8.8,0,6.8]);
    const dz=10.4;seg(add('dm'),[0,0,dz],[12,0,dz]);xs.forEach(x=>{seg(add('dm'),[x,0,dz-.5],[x,0,dz+.3]);seg(add('dm'),[x-.15,0,dz+.15],[x+.15,0,dz-.15])});
    const dx=13.4;seg(add('dm'),[dx,0,0],[dx,0,9]);zs.forEach(z=>{seg(add('dm'),[dx-.5,0,z],[dx+.3,0,z]);seg(add('dm'),[dx-.15,0,z+.15],[dx+.15,0,z-.15])});
    for(let z=.6;z<4.2;z+=.3)seg(add('rb'),[.4,0,z],[3.6,0,z]);for(let x=.6;x<3.6;x+=.3)seg(add('rb'),[x,0,.4],[x,0,4.1]);
    for(let x=4.6;x<11.6;x+=.3){seg(add('pv'),[x,0,-.25],[x,0,.6])}
    for(let z=.4;z<9;z+=.3){if(z<4.2||z>4.8)seg(add('pv'),[12.25,0,z],[11.4,0,z])}
    const spec={ax:[W,.25],bb:[W,.6],co:[W,.9],be:[W,.7],sl:[W,.85],dm:[W,.5],rb:[A,.7],pv:[A2,.95]},L={};
    for(const k in G)L[k]=lines(grp,G[k],spec[k][0],spec[k][1],off);
    const PLAN=[['ax',0,1.4],['bb',1,1.8],['co',1.6,2.8],['be',2.6,4],['sl',3.8,4.8],['dm',4.6,5.8],['rb',5.6,7],['pv',6.6,8]];
    const end=8,H=4,F=1.2;
    return{grp,cam:top,size:19,cycle:end+H+F,rot:false,update(t){const fade=1-sm(t,end+H,end+H+F);PLAN.forEach(([k,a,b])=>draw(L[k],sm(t,a,b),fade))}};
  }


  // dinamičke linije: pozicije (i boje) se računaju u svakom kadru
  const dynL=(grp,n,color,op,off,vc)=>{const g=new THREE.BufferGeometry(),arr=new Float32Array(n*3);g.setAttribute('position',new THREE.BufferAttribute(arr,3));let col=null;if(vc){col=new Float32Array(n*3);g.setAttribute('color',new THREE.BufferAttribute(col,3))}
    const m=new THREE.LineBasicMaterial({color:vc?0xffffff:color,vertexColors:!!vc,transparent:true,opacity:op});const l=new THREE.LineSegments(g,m);l.frustumCulled=false;if(off)l.position.set(...off);grp.add(l);return{l,m,g,arr,col,n,op}};
  const upd=o=>{o.g.attributes.position.needsUpdate=true;if(o.col)o.g.attributes.color.needsUpdate=true};
  // skala boja za rezultate: tamno siva -> akcenat -> svetli akcenat
  const ramp=()=>{const c0=new THREE.Color(0x56607a),c1=new THREE.Color(A),c2=PALS[O.pal].lt?new THREE.Color(A).multiplyScalar(.72):new THREE.Color(A2).lerp(new THREE.Color(0xffffff),.45);return v=>{v=Math.min(1,Math.max(0,v));return v<.55?c0.clone().lerp(c1,v/.55):c1.clone().lerp(c2,(v-.55)/.45)}};
  const legend=(name,val,unit,steps)=>`<div class="hud-l"><span>${name}</span><i style="background:linear-gradient(90deg,#56607a,${PALS[O.pal].acc} 55%,${PALS[O.pal].acc2})"></i><span class="hud-s"><em>0</em><em>${val}</em></span><small>${unit}</small></div>${steps||''}`;

  // 5) PRORAČUN PLOČE (MKE): mreža, opterećenje, ugib sa bojama rezultata
  function sSlab(){
    const grp=new THREE.Group(),off=[-4,-1.7,-3.5];
    const xs=[0,4,8],zs=[0,3.5,7],Ys=3.2,th=.24,Lx=4,Lz=3.5;
    const st=[],sp=[];
    xs.forEach(x=>zs.forEach(z=>{box(st,x-.18,0,z-.18,x+.18,Ys-th,z+.18);
      poly(sp,[[x-.5,0,z-.5],[x+.5,0,z-.5],[x+.5,0,z+.5],[x-.5,0,z+.5]],true);
      for(let d=-.5;d<=.51;d+=.166){seg(sp,[x+d,0,z+.5],[x+d-.16,-.2,z+.5]);seg(sp,[x+.5,0,z+d],[x+.5,-.2,z+d-.16])}}));
    const Cl=lines(grp,st,W,.7,off),Sp=lines(grp,sp,W,.4,off);
    const X0=-.5,X1=8.5,Z0=-.5,Z1=7.5,NX=36,NZ=32;
    const nx=i=>X0+(X1-X0)*i/NX,nz=j=>Z0+(Z1-Z0)*j/NZ;
    const sx=x=>Math.sin(Math.PI*x/Lx)**2,sz=z=>Math.sin(Math.PI*z/Lz)**2;
    const wf=(x,z)=>{const a=sx(x),b=sz(z),o=(Math.max(0,-x,x-8)+Math.max(0,-z,z-7))*.35;return Math.min(1,(.5*(a+b)+a*b)/2+o)};
    const W0=[];for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++)W0.push(wf(nx(i),nz(j)));
    const E=[];for(let j=0;j<=NZ;j++)for(let i=0;i<NX;i++)E.push([i,j,i+1,j]);for(let i=0;i<=NX;i++)for(let j=0;j<NZ;j++)E.push([i,j,i,j+1]);
    const M=dynL(grp,E.length*2,W,.5,off,true);
    // površina sa bojama (kontura)
    const sg=new THREE.BufferGeometry(),sP=new Float32Array((NX+1)*(NZ+1)*3),sC=new Float32Array(sP.length),ix=[];
    for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+1,c=a+NX+1,d=c+1;ix.push(a,c,b,b,c,d)}
    sg.setAttribute('position',new THREE.BufferAttribute(sP,3));sg.setAttribute('color',new THREE.BufferAttribute(sC,3));sg.setIndex(ix);
    const sm2=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false});const sf=new THREE.Mesh(sg,sm2);sf.position.set(...off);sf.frustumCulled=false;grp.add(sf);
    // obod ploče (gornja i donja ivica) prati ugib
    const per=[];for(let i=0;i<NX;i++){per.push([i,0,i+1,0],[i,NZ,i+1,NZ])}for(let j=0;j<NZ;j++){per.push([0,j,0,j+1],[NX,j,NX,j+1])}
    const Ed=dynL(grp,per.length*4+16,W,.85,off);
    const gh=[];poly(gh,[[X0,Ys,Z0],[X1,Ys,Z0],[X1,Ys,Z1],[X0,Ys,Z1]],true);const Gh=lines(grp,gh,W,.22,off);
    // opterećenje: strelice + linija nanosa
    const ar=[];for(let z=.45;z<7;z+=1.5)for(let x=.4;x<8;x+=1.5)ar.push([x,z]);
    const rowsZ=[...new Set(ar.map(a=>a[1]))];
    const Ld=dynL(grp,ar.length*6+rowsZ.length*2,A,.95,off);
    const mk=dynL(grp,10,A2,1,off);
    const umax=9.6,DEF=.55;
    const T1=1.4,T2=2.8,T3=4.0,T4=5.2,T5=6.6,end=11,F=1.2,cyc=end+F;
    const kOf=t=>{if(t<T4)return 0;const u=t-T4;const base=sm(t,T4,T5);return base*(1+.12*Math.exp(-2.2*Math.max(0,u-1.2))*Math.sin(7*Math.max(0,u-1.2)))};
    let hudV=-1;
    return{grp,cam:iso,size:14.6,cycle:cyc,rot:true,
      hud(t){if(t<T3+.3||t>end+F*.5)return '';const v=(umax*Math.min(1,kOf(t))).toFixed(1);return legend('Ugib u<sub>z</sub>',v,'mm','<p>LC1 · g + q = 8,5 kN/m²</p>')},
      update(t){
        const fade=1-sm(t,end,end+F);
        draw(Sp,sm(t,0,.8),fade);draw(Cl,sm(t,.2,T1),fade);
        const k=kOf(t)*DEF,front=X0+(X1-X0+1)*sm(t,T3,T4),R=ramp();
        const meshF=sm(t,T1-.2,T2);
        // čvorovi
        const Y=(i,j)=>Ys-k*W0[j*(NX+1)+i];
        let p=0,c=0;const wc=new THREE.Color(W);
        E.forEach(([i0,j0,i1,j1])=>{[[i0,j0],[i1,j1]].forEach(([i,j])=>{const x=nx(i),z=nz(j);M.arr[p++]=x;M.arr[p++]=Y(i,j);M.arr[p++]=z;
          const on=1-sm(x,front-.8,front),col=wc.clone().multiplyScalar(.7).lerp(R(W0[j*(NX+1)+i]),on);M.col[c++]=col.r;M.col[c++]=col.g;M.col[c++]=col.b})});
        upd(M);M.l.geometry.setDrawRange(0,Math.floor(M.n*meshF/2)*2);M.l.visible=meshF>0;M.m.opacity=(.32+.25*sm(t,T3,T4))*fade;
        p=0;for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){const x=nx(i),z=nz(j),q=j*(NX+1)+i;sP[p]=x;sP[p+1]=Y(i,j)-.02;sP[p+2]=z;const on=1-sm(x,front-.8,front),col=R(W0[q]);sC[p]=col.r*on;sC[p+1]=col.g*on;sC[p+2]=col.b*on;p+=3}
        sg.attributes.position.needsUpdate=true;sg.attributes.color.needsUpdate=true;sm2.opacity=.38*sm(t,T3,T4+.4)*fade;
        p=0;per.forEach(([i0,j0,i1,j1])=>{for(const dy of [0,-th]){Ed.arr[p++]=nx(i0);Ed.arr[p++]=Y(i0,j0)+dy;Ed.arr[p++]=nz(j0);Ed.arr[p++]=nx(i1);Ed.arr[p++]=Y(i1,j1)+dy;Ed.arr[p++]=nz(j1)}});
        [[0,0],[NX,0],[0,NZ],[NX,NZ]].forEach(([i,j])=>{const y=Y(i,j);Ed.arr[p++]=nx(i);Ed.arr[p++]=y;Ed.arr[p++]=nz(j);Ed.arr[p++]=nx(i);Ed.arr[p++]=y-th;Ed.arr[p++]=nz(j)});
        upd(Ed);draw(Ed,sm(t,T1,T2),fade);
        Gh.l.visible=k>.01;Gh.m.opacity=.22*Math.min(1,k*3)*fade;
        // strelice padaju i prate ugib
        p=0;const fall=sm(t,T2,T3);const ws=(x,z)=>Ys-k*wf(x,z)+.04;
        ar.forEach(([x,z],n)=>{const d=(1-Math.min(1,fall*1.6-(n%6)*.08))*3,y0=ws(x,z)+Math.max(0,d),L=.95;
          Ld.arr.set([x,y0+L,z,x,y0,z, x-.12,y0+.22,z,x,y0,z, x+.12,y0+.22,z,x,y0,z],p);p+=18});
        rowsZ.forEach(z=>{const xa=.4,xb=.4+1.5*Math.floor((7.8-.4)/1.5),d=(1-Math.min(1,fall*1.6-.5))*3;Ld.arr.set([xa,ws(xa,z)+.95+Math.max(0,d),z,xb,ws(xb,z)+.95+Math.max(0,d),z],p);p+=6});
        upd(Ld);Ld.l.visible=fall>0;Ld.m.opacity=.9*Math.min(1,fall*2)*fade;
        // kota najvećeg ugiba
        const mx=6,mz=5.25,yA=Ys,yB=Ys-k*wf(mx,mz),e=.18;
        mk.arr.set([mx+.9,yA,mz,mx+.9,yB,mz, mx+.75,yA,mz,mx+1.05,yA,mz, mx+.75,yB,mz,mx+1.05,yB,mz, mx,yB,mz,mx+.9,yB,mz, mx+.9-e,yB+e,mz,mx+.9+e,yB-e,mz]);upd(mk);
        mk.l.visible=k>.3;mk.m.opacity=sm(t,T5-.4,T5+.4)*fade;
      }};
  }

  // 6) RAM POD OPTEREĆENJEM: sile, pomeranje i dijagram momenata
  function sFrame(){
    const grp=new THREE.Group(),off=[-5,-3.3,-2];
    const xs=[0,5,10],ys=[0,3.4,6.8],zs=[0,4],ZF=4,NS=14;
    const mem=[];
    zs.forEach(z=>{xs.forEach(x=>{for(let s=0;s<2;s++)mem.push({t:'c',x,z,s})});for(let l=1;l<3;l++)for(let i=0;i<2;i++)mem.push({t:'b',x0:xs[i],x1:xs[i+1],l,z})});
    xs.forEach(x=>{for(let l=1;l<3;l++)mem.push({t:'tb',x,l})});
    const base=[],sup=[];
    mem.forEach(m=>{if(m.t==='c')seg(base,[m.x,ys[m.s],m.z],[m.x,ys[m.s+1],m.z]);if(m.t==='b')seg(base,[m.x0,ys[m.l],m.z],[m.x1,ys[m.l],m.z]);if(m.t==='tb')seg(base,[m.x,ys[m.l],0],[m.x,ys[m.l],ZF])});
    xs.forEach(x=>zs.forEach(z=>{seg(sup,[x-.55,0,z],[x+.55,0,z]);for(let d=-.5;d<=.51;d+=.2)seg(sup,[x+d,0,z],[x+d-.18,-.22,z])}));
    const Bs=lines(grp,base,W,.75,off),Su=lines(grp,sup,W,.5,off);
    const Df=dynL(grp,mem.length*NS*2,W,.95,off);
    // pomeranja: horizontalni pomak sprata + ugib greda
    let ku=0,kv=0;const U=[0,.34,.78];
    const herm=t=>3*t*t-2*t*t*t,bow=t=>16*t*t*(1-t)*(1-t);
    const P3=(m,t)=>{if(m.t==='c'){const y=ys[m.s]+(ys[m.s+1]-ys[m.s])*t,ux=(U[m.s]+(U[m.s+1]-U[m.s])*herm(t))*ku;return[m.x+ux,y,m.z]}
      if(m.t==='b'){const x=m.x0+(m.x1-m.x0)*t;return[x+U[m.l]*ku,ys[m.l]-.42*kv*bow(t)*(m.z===ZF?1:.8),m.z]}
      return[m.x+U[m.l]*ku,ys[m.l]-.2*kv*bow(t),ZF*t]};
    // opterećenje
    const front=mem.filter(m=>m.t==='b'&&m.z===ZF),AR=7;
    const Lv=dynL(grp,front.length*(AR*6+2),A,.95,off);
    const Lh=dynL(grp,2*2*6,A,.95,off);
    // dijagram momenata (prednji ram)
    const Mb=front,Mc=mem.filter(m=>m.t==='c'&&m.z===ZF),HB=12;
    const Md=dynL(grp,(Mb.length+Mc.length)*(HB*2+4)*2,A2,1,off);
    const T1=2.2,T2=3.4,T3=5,T4=6.6,end=10.6,F=1.2;
    return{grp,cam:iso,size:16.2,cycle:end+F,rot:true,
      hud(t){if(t<T2+.2||t>end+F*.5)return '';const a=Math.min(1,sm(t,T2,T3)),b=sm(t,T4-1.2,T4);return `<div class="hud-r"><span>Pomeranje vrha</span><b>${(18.4*a).toFixed(1)} mm</b></div><div class="hud-r${b>0?'':' off'}"><span>M<sub>max</sub></span><b>${Math.round(212*b)} kNm</b></div><p>Kombinacija: 1,35 G + 1,5 Q + vetar</p>`},
      update(t){
        const fade=1-sm(t,end,end+F),tt=Math.max(0,t-T2);
        draw(Su,sm(t,0,.8),fade);draw(Bs,sm(t,.3,T1),fade);
        const g=sm(t,T2,T3);ku=g*(1+.18*Math.exp(-1.6*tt)*Math.sin(6*tt));kv=g;
        const on=t>T2;Bs.m.opacity=(on?.75-.55*g:.75)*fade;
        let p=0;mem.forEach(m=>{for(let i=0;i<NS;i++){const a=P3(m,i/NS),b=P3(m,(i+1)/NS);Df.arr[p++]=a[0];Df.arr[p++]=a[1];Df.arr[p++]=a[2];Df.arr[p++]=b[0];Df.arr[p++]=b[1];Df.arr[p++]=b[2]}});
        upd(Df);Df.l.visible=on;Df.m.opacity=.95*g*fade;
        // vertikalno opterećenje na gredama
        const li=sm(t,T1,T2);p=0;
        front.forEach(m=>{const d=(1-li)*2.4,h=.85;let first,last;for(let k=0;k<AR;k++){const q=(k+.5)/AR,b=P3(m,q);b[1]+=.05+d;Lv.arr.set([b[0],b[1]+h,b[2],b[0],b[1],b[2], b[0]-.11,b[1]+.2,b[2],b[0],b[1],b[2], b[0]+.11,b[1]+.2,b[2],b[0],b[1],b[2]],p);p+=18;if(!k)first=[b[0],b[1]+h,b[2]];last=[b[0],b[1]+h,b[2]]}
          Lv.arr.set([...first,...last],p);p+=6});
        upd(Lv);Lv.l.visible=li>0;Lv.m.opacity=.9*li*(1-.6*sm(t,T3,T4))*fade;
        // horizontalne sile na spratovima (vetar/seizmika)
        p=0;const hi=sm(t,T1+.3,T2+.2);[1,2].forEach(l=>zs.forEach(z=>{const a=P3({t:'c',x:0,z,s:l-1},1),Lh2=l===2?1.9:1.4,x0=a[0]-.12-Lh2-(1-hi)*2;
          Lh.arr.set([x0,a[1],z,a[0]-.12,a[1],z, a[0]-.36,a[1]+.12,z,a[0]-.12,a[1],z, a[0]-.36,a[1]-.12,z,a[0]-.12,a[1],z],p);p+=18}));
        upd(Lh);Lh.l.visible=hi>0;Lh.m.opacity=.9*hi*(1-.5*sm(t,T3,T4))*fade;
        // dijagram momenata na zategnutoj strani + šrafura
        p=0;const sc=.62;
        const emit=(pts,base)=>{for(let i=0;i<pts.length-1;i++){Md.arr.set([...pts[i],...pts[i+1]],p);p+=6}
          Md.arr.set([...base[0],...pts[0]],p);p+=6;Md.arr.set([...base[base.length-1],...pts[pts.length-1]],p);p+=6;
          for(let i=1;i<pts.length-1;i++){Md.arr.set([...base[i],...pts[i]],p);p+=6}};
        Mb.forEach(m=>{const pts=[],bs=[];for(let i=0;i<=HB;i++){const q=i/HB,b=P3(m,q),M=(6*q*(1-q)-1)*(m.l===2?.85:1);bs.push(b);pts.push([b[0],b[1]-sc*M*.75,b[2]])}emit(pts,bs)});
        Mc.forEach(m=>{const pts=[],bs=[],Mm=(m.s===0?.75:.5)*(m.x===10?1.15:m.x===5?1.3:1);for(let i=0;i<=HB;i++){const q=i/HB,b=P3(m,q),M=Mm*(1-2*q);bs.push(b);pts.push([b[0]+sc*M,b[1],b[2]])}emit(pts,bs)});
        upd(Md);const mf=sm(t,T3+.2,T4);Md.l.geometry.setDrawRange(0,Math.floor(Math.min(p/3,Md.n)*mf/2)*2);Md.l.visible=mf>0;Md.m.opacity=.95*fade;
      }};
  }

  // 7) SAVIJANJE: šipka se savija u uzengiju, zatim nastaje koš grede
  function sBend(){
    const grp=new THREE.Group(),off=[-3.2,-1.9,-.6];
    const a=1.15,b=2.1,h=.42,R=.08,SPAN=6.4,NS=11;
    const L=[h,b,a,b,a,h],TH=[135,90,90,90,135].map(d=>d*Math.PI/180);
    const shape=f=>{const pts=[[0,0]];let u=0,v=0,dir=-Math.PI/4;
      for(let i=0;i<L.length;i++){for(let k=1;k<=6;k++){u+=Math.cos(dir)*L[i]/6;v+=Math.sin(dir)*L[i]/6;pts.push([u,v])}
        if(i<TH.length){const an=TH[i]*f[i];for(let k=0;k<5;k++){dir+=an/5;u+=Math.cos(dir)*R*an/5;v+=Math.sin(dir)*R*an/5;pts.push([u,v])}}}
      return pts};
    const fin=shape([1,1,1,1,1]);let mu=1e9,Mu=-1e9,mv=1e9,Mv=-1e9;fin.forEach(([u,v])=>{mu=Math.min(mu,u);Mu=Math.max(Mu,u);mv=Math.min(mv,v);Mv=Math.max(Mv,v)});
    const cu=(mu+Mu)/2,cv=mv;
    const toW=(u,v,x)=>[x,v-cv,u-cu];
    const N=fin.length;const Bar=dynL(grp,(N-1)*2,A2,1,off);
    // valjci savijačice
    const mach=[];circle(mach,0,0,0,.001,4);const Mc=dynL(grp,48,W,.55,off);
    // kopije uzengija
    const cop=[];for(let i=1;i<NS;i++){const arr=[];for(let k=0;k<N-1;k++){const p=toW(...fin[k],0),q=toW(...fin[k+1],0);seg(arr,p,q)}const o=lines(grp,arr,A2,1,[off[0]+i*SPAN/(NS-1),off[1],off[2]]);o.l.visible=false;cop.push(o)}
    // podužne šipke
    const lg=[];const corner=[[mu+R*2,mv+R*2],[Mu-R*2,mv+R*2],[Mu-R*2,Mv-R*2],[mu+R*2,Mv-R*2],[(mu+Mu)/2,mv+R*2],[(mu+Mu)/2,Mv-R*2]];
    corner.forEach(([u,v])=>seg(lg,toW(u,v,-.4),toW(u,v,SPAN+.4)));const Lg=lines(grp,lg,A,.95,off);
    // beton (obris grede) na kraju
    const gb=[];box(gb,-.5,-.08-0,mu-cu-.12,SPAN+.5,Mv-cv+.1,Mu-cu+.12);const Gb=lines(grp,gb,W,.5,off);
    const B0=[.9,1.6,2.3,3.0,3.7],BD=.55,T1=4.4,T2=6.2,T3=7.6,end=10.8,F=1.2;
    return{grp,cam:iso,size:10,cycle:end+F,rot:true,
      hud(t){if(t<.6||t>end+F*.5)return '';const r=(k,on,txt,b2)=>`<div class="hud-r${on?'':' off'}"><span>${txt}</span><b>${b2}</b></div>`;
        return '<div class="hud-l"><span>Spisak armature</span></div>'+r(0,t>.6,'Poz. 1 · uzengija Ø10',t>T1?NS+' kom':'1 kom')+r(1,t>T2,'Poz. 2 · podužna Ø20','4 kom')+r(2,t>T2+.3,'Poz. 3 · podužna Ø14','2 kom')+'<p>Savijanje po šemi, oblik 51</p>'},
      update(t){
        const fade=1-sm(t,end,end+F);
        const f=B0.map(s=>sm(t,s,s+BD));const feed=sm(t,0,.8);
        const pts=shape(f);let p=0;
        for(let k=0;k<N-1;k++){const P=toW(...pts[k],0),Q=toW(...pts[k+1],0);Bar.arr.set([...P,...Q],p);p+=6}
        upd(Bar);Bar.l.position.x=off[0]+SPAN/2*(1-sm(t,B0[4]+BD+.2,T1-.1))-(1-feed)*4;Bar.l.visible=feed>0;Bar.m.opacity=fade;
        // savijačica: dva kruga na trenutnom pregibu
        const act=f.findIndex(x=>x<1);p=0;
        if(act>=0&&t>B0[0]-.3){let idx=7+act*11;const c=pts[Math.min(N-1,idx)],w=toW(c[0],c[1],SPAN/2);
          for(let k=0;k<12;k++){const a1=k/12*Math.PI*2,a2=(k+1)/12*Math.PI*2;Mc.arr.set([w[0],w[1]+Math.cos(a1)*.16,w[2]+Math.sin(a1)*.16,w[0],w[1]+Math.cos(a2)*.16,w[2]+Math.sin(a2)*.16],p);p+=6}
          Mc.l.visible=true;Mc.l.geometry.setDrawRange(0,p/3)}else Mc.l.visible=false;
        upd(Mc);Mc.m.opacity=.55*fade;
        cop.forEach((o,i)=>{const q=sm(t,T1+i*.14,T1+i*.14+.5);o.l.visible=q>0;o.m.opacity=q*fade;o.l.position.y=off[1]+(1-q)*1.4});
        draw(Lg,sm(t,T2,T3),fade);draw(Gb,sm(t,T3+.2,T3+1.6),fade);
      }};
  }

  // 8) OBLAK TAČAKA: skener prikuplja tačke, od njih nastaje BIM model
  function sCloud(){
    const grp=new THREE.Group(),off=[-4.5,-2.9,-3];
    const ed=[],faces=[];const xs=[0,3,6,9],zs=[0,3,6],Hf=1.9,NF=3;
    for(let f=0;f<NF;f++){const y0=f*Hf;xs.forEach(x=>zs.forEach(z=>{if(!(x>=6&&z>=3))box(ed,x-.14,y0,z-.14,x+.14,y0+Hf-.2,z+.14)}));box(ed,-.3,y0+Hf-.2,-.3,9.3,y0+Hf,6.3);faces.push([-.3,y0+Hf-.2,-.3,9.3,y0+Hf,6.3])}
    box(ed,6.2,0,3.2,8.8,NF*Hf+.7,5.8);faces.push([6.2,0,3.2,8.8,NF*Hf+.7,5.8]);
    box(ed,-.5,-.35,-.5,9.5,0,6.5);
    const Ed=lines(grp,ed,W,.8,off);const fm=faceMat();faces.forEach(b=>solid(grp,b,fm,off));
    // tačke uzorkovane na ivicama i pločama
    const tg=[];for(let i=0;i<ed.length;i+=6){const a=[ed[i],ed[i+1],ed[i+2]],b=[ed[i+3],ed[i+4],ed[i+5]],l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),n=Math.max(1,Math.round(l/.16));for(let k=0;k<n;k++){const q=Math.random();tg.push([a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q])}}
    faces.forEach(([x0,y0,z0,x1,y1,z1])=>{const n=Math.round((x1-x0)*(z1-z0)*7);for(let k=0;k<n;k++)tg.push([x0+Math.random()*(x1-x0),y1,z0+Math.random()*(z1-z0)])});
    const NP=tg.length,maxY=NF*Hf+.7;
    const st=tg.map(()=>{const r=6+Math.random()*5,th=Math.random()*Math.PI*2,ph=Math.random()*Math.PI;return[4.5+r*Math.cos(th)*Math.sin(ph),3+r*Math.cos(ph)*.6,3+r*Math.sin(th)*Math.sin(ph)]});
    const dl=tg.map(p=>.5+p[1]/maxY*2.6+Math.random()*.35);
    const pg=new THREE.BufferGeometry(),pa=new Float32Array(NP*3);pg.setAttribute('position',new THREE.BufferAttribute(pa,3));
    const pm=new THREE.PointsMaterial({color:A2,size:2,sizeAttenuation:false,transparent:true,opacity:0,depthWrite:false});const pts=new THREE.Points(pg,pm);pts.position.set(...off);pts.frustumCulled=false;grp.add(pts);
    const Sc=dynL(grp,8+40,A,.9,off);
    const T1=3.8,T2=5.6,end=10.4,F=1.2;
    return{grp,cam:iso,size:12.4,cycle:end+F,rot:true,
      hud(t){if(t<.5||t>end+F*.5)return '';const n=Math.round(NP*sm(t,.5,3.6)*84);return `<div class="hud-r"><span>Skenirano tačaka</span><b>${fmt(n)}</b></div><div class="hud-r${t>T1?'':' off'}"><span>Model</span><b>${t>T2?'LOD 300':'u izradi'}</b></div><p>Snimak postojećeg stanja u BIM model</p>`},
      update(t){
        const fade=1-sm(t,end,end+F),sy=-.3+(maxY+.6)*sm(t,.4,3.6);
        for(let i=0;i<NP;i++){const e=sm(t,dl[i],dl[i]+.7),q=1-Math.pow(1-e,3),j=i*3,w=(1-q)*.15*Math.sin(t*2+i);pa[j]=st[i][0]+(tg[i][0]-st[i][0])*q+w;pa[j+1]=st[i][1]+(tg[i][1]-st[i][1])*q;pa[j+2]=st[i][2]+(tg[i][2]-st[i][2])*q+w}
        pg.attributes.position.needsUpdate=true;pm.opacity=(.25+.65*sm(t,.3,1.2))*(1-.75*sm(t,T1+.6,T2+.4))*fade;
        // ravan skenera
        const y=sy;let p=0;const r=[[-1,y,-1],[10,y,-1],[10,y,7],[-1,y,7]];for(let k=0;k<4;k++){Sc.arr.set([...r[k],...r[(k+1)%4]],p);p+=6}
        for(let k=1;k<10;k++){const x=-1+k*1.1;Sc.arr.set([x,y,-1,x,y,-.6],p);p+=6;Sc.arr.set([x,y,7,x,y,6.6],p);p+=6}
        upd(Sc);Sc.l.geometry.setDrawRange(0,p/3);Sc.l.visible=t>.4&&t<3.9;Sc.m.opacity=.6*(1-sm(t,3.3,3.8))*fade;
        draw(Ed,sm(t,T1,T2),fade);fm.opacity=sm(t,T2-.3,T2+.8)*.32*fade;
      }};
  }

  // 9) PRESEK: ravan preseka prolazi kroz zgradu i otkriva armaturu
  function sSection(){
    const grp=new THREE.Group(),off=[-8,-4.6,-5];
    const xs=[0,4,8,12,16],zs=[0,5,10],NF=3,Hf=3.1,BX=[];
    BX.push({b:[-.6,-.55,-.6,16.6,0,10.6],k:'f'});
    for(let f=0;f<NF;f++){const y0=f*Hf,y1=y0+Hf;
      xs.forEach(x=>zs.forEach(z=>BX.push({b:[x-.2,y0,z-.2,x+.2,y1-.25,z+.2],k:'c'})));
      BX.push({b:[-.3,y1-.25,-.3,16.3,y1,10.3],k:'s'});
      zs.forEach(z=>BX.push({b:[0,y1-.75,z-.17,16,y1-.25,z+.17],k:'b'}));}
    const segs=[];BX.forEach(o=>box(segs,...o.b));
    const NSg=segs.length/6;
    const Nr=dynL(grp,NSg*2,W,.85,off),Fr=dynL(grp,NSg*2,W,.13,off);
    const Cu=dynL(grp,16000,A,.95,off),Ha=dynL(grp,24000,A,.38,off),Rb=dynL(grp,24000,A2,1,off),Pl=dynL(grp,64,A,.4,off);
    const T0=1.8,T1=6.8,end=10.6,F=1.2;let XC=17;
    const hatch=(o,x,y0,y1,z0,z1,sp)=>{let n=0;for(let c=z0-(y1-y0);c<z1;c+=sp){let za=Math.max(z0,c),zb=Math.min(z1,c+(y1-y0));if(zb<=za)continue;o.push(x,y0+(za-c),za,x,y0+(zb-c),zb)}};
    const ring=(o,x,y,z,r)=>{for(let k=0;k<8;k++){const a1=k/8*Math.PI*2,a2=(k+1)/8*Math.PI*2;o.push(x,y+Math.cos(a1)*r,z+Math.sin(a1)*r,x,y+Math.cos(a2)*r,z+Math.sin(a2)*r)}};
    const rect=(o,x,y0,y1,z0,z1)=>{o.push(x,y0,z0,x,y0,z1, x,y0,z1,x,y1,z1, x,y1,z1,x,y1,z0, x,y1,z0,x,y0,z0)};
    return{grp,cam:iso,size:23,cycle:end+F,rot:true,
      hud(t){if(t<T0||t>end+F*.5)return '';return `<div class="hud-r"><span>Presek</span><b>A–A</b></div><div class="hud-r"><span>Položaj</span><b>x = ${Math.max(0,XC).toFixed(2).replace('.',',')} m</b></div><p>Ploča d = 25 cm, greda 35/75</p>`},
      update(t){
        const fade=1-sm(t,end,end+F),draw0=sm(t,0,T0-.2);
        XC=17-11*sm(t,T0,T1);const xc=XC;
        // linije modela: deo ispred ravni je providan
        let pn=0,pf=0;const lim=Math.floor(NSg*draw0);
        for(let i=0;i<NSg;i++){if(i>lim)break;const j=i*6,a=[segs[j],segs[j+1],segs[j+2]],b=[segs[j+3],segs[j+4],segs[j+5]];
          const lo=a[0]<=b[0]?a:b,hi=a[0]<=b[0]?b:a;
          if(hi[0]<=xc){Nr.arr.set([...lo,...hi],pn);pn+=6}else if(lo[0]>=xc){Fr.arr.set([...lo,...hi],pf);pf+=6}
          else{const q=(xc-lo[0])/(hi[0]-lo[0]),m=[xc,lo[1]+(hi[1]-lo[1])*q,lo[2]+(hi[2]-lo[2])*q];Nr.arr.set([...lo,...m],pn);pn+=6;Fr.arr.set([...m,...hi],pf);pf+=6}}
        upd(Nr);upd(Fr);Nr.l.geometry.setDrawRange(0,pn/3);Fr.l.geometry.setDrawRange(0,pf/3);Nr.m.opacity=.85*fade;Fr.m.opacity=(t<T0?.85:.13+.72*(1-sm(t,T0,T0+.6)))*fade;
        // presek
        const cu=[],ha=[],rb=[];const on=t>T0+.1&&xc<16.7;
        if(on)BX.forEach(({b,k})=>{if(!(b[0]<xc&&xc<b[3]))return;const[,y0,z0,,y1,z1]=b;const x=xc+.002;rect(cu,x,y0,y1,z0,z1);hatch(ha,x,y0,y1,z0,z1,k==='s'?.3:.22);
          if(k==='s'||k==='f'){for(let z=z0+.18;z<z1-.1;z+=.3){ring(rb,x,y0+.07,z,.035);ring(rb,x,y1-.07,z,.035)}}
          else{const e=.07;rect(rb,x,y0+e,y1-e,z0+e,z1-e);[[y0+e+.05,z0+e+.05],[y0+e+.05,z1-e-.05],[y1-e-.05,z0+e+.05],[y1-e-.05,z1-e-.05]].forEach(([y,z])=>ring(rb,x,y,z,.04));if(k==='b'){ring(rb,x,y0+e+.05,(z0+z1)/2,.04)}}});
        Cu.arr.set(cu.slice(0,Cu.arr.length));Ha.arr.set(ha.slice(0,Ha.arr.length));Rb.arr.set(rb.slice(0,Rb.arr.length));[Cu,Ha,Rb].forEach((o,i)=>{upd(o);o.l.geometry.setDrawRange(0,Math.min(o.n,[cu,ha,rb][i].length/3));o.l.visible=on;o.m.opacity=o.op*fade});
        let p=0;const pr=[[xc,-1.2,-1.4],[xc,10.4,-1.4],[xc,10.4,11.4],[xc,-1.2,11.4]];for(let k=0;k<4;k++){Pl.arr.set([...pr[k],...pr[(k+1)%4]],p);p+=6}upd(Pl);Pl.l.geometry.setDrawRange(0,p/3);Pl.l.visible=on;Pl.m.opacity=.45*fade;
      }};
  }

  // 10) TOK SILA: trajektorije napona, model pritisak-zatega i prsline
  function sFlow(){
    const grp=new THREE.Group(),Lb=12,hb=2.6,dz=.35,off=[-6,-.4,0];
    const ol=[];box(ol,0,-hb/2,-dz,Lb,hb/2,dz);
    [[.6,0],[Lb-.6,0]].forEach(([x])=>{poly(ol,[[x,-hb/2,0],[x-.45,-hb/2-.7,0],[x+.45,-hb/2-.7,0]],true);for(let k=-.5;k<=.51;k+=.2)seg(ol,[x+k,-hb/2-.7,0],[x+k-.18,-hb/2-.92,0])});
    const Ol=lines(grp,ol,W,.8,off);
    const LP=[Lb/3,2*Lb/3];const ld=[];LP.forEach(x=>{seg(ld,[x,hb/2+1.5,0],[x,hb/2+.05,0]);seg(ld,[x-.18,hb/2+.4,0],[x,hb/2+.05,0]);seg(ld,[x+.18,hb/2+.4,0],[x,hb/2+.05,0])});const Ld=lines(grp,ld,A,.95,off);
    // trajektorije (pritisak luk, zatezanje lanac)
    const S=72,cur=[];for(let k=1;k<=5;k++){const s=.2+k*.15,c=[];for(let i=0;i<=S;i++){const x=.6+(Lb-1.2)*i/S,sn=Math.pow(Math.sin(Math.PI*(x-.6)/(Lb-1.2)),.75);c.push([x,-hb/2+.18+(hb-.36)*s*sn,.02])}cur.push({p:c,col:'c'})}
    for(let k=1;k<=3;k++){const s=k*.17,te=[];for(let i=0;i<=S;i++){const x=.6+(Lb-1.2)*i/S,sn=Math.pow(Math.sin(Math.PI*(x-.6)/(Lb-1.2)),.75);te.push([x,-hb/2+.18+(hb-.36)*(1-s)*(1-sn)+(hb-.36)*0,.02])}cur.push({p:te,col:'t'})}
    const Cc=dynL(grp,cur.length*S*2,A,.9,off),Ct=dynL(grp,cur.length*S*2,W,.6,off);
    // model pritisak-zatega
    const n=[[.6,-hb/2+.3],[LP[0],hb/2-.3],[LP[1],hb/2-.3],[Lb-.6,-hb/2+.3]];
    const band=(o,a,b,w)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=-dy/l*w,ny=dx/l*w;seg(o,[a[0]+nx,a[1]+ny,.01],[b[0]+nx,b[1]+ny,.01]);seg(o,[a[0]-nx,a[1]-ny,.01],[b[0]-nx,b[1]-ny,.01])};
    const stt=[];band(stt,n[0],n[1],.16);band(stt,n[1],n[2],.16);band(stt,n[2],n[3],.16);const St=lines(grp,stt,A,1,off);
    const tie=[];seg(tie,[n[0][0],n[0][1],.01],[n[3][0],n[3][1],.01]);seg(tie,[n[0][0],n[0][1]-.06,.01],[n[3][0],n[3][1]-.06,.01]);const Ti=lines(grp,tie,W,.95,off);
    const nd=[];n.forEach(([x,y])=>circle(nd,x,0,0,0,1));const Nd=[];n.forEach(([x,y])=>{const a=[];for(let k=0;k<14;k++){const a1=k/14*Math.PI*2,a2=(k+1)/14*Math.PI*2;seg(a,[x+Math.cos(a1)*.22,y+Math.sin(a1)*.22,.02],[x+Math.cos(a2)*.22,y+Math.sin(a2)*.22,.02])}Nd.push(lines(grp,a,A2,1,off))});
    // prsline
    const cr=[];for(let i=0;i<7;i++){const x=Lb/2-1.8+i*.6+(i%2)*.1;let y=-hb/2,xx=x;const h=.6+.35*Math.sin(i*1.7+1)**2;for(let k=0;k<5;k++){const nx=xx+(Math.random()-.5)*.08,ny=y+h/5;seg(cr,[xx,y,dz+.01],[nx,ny,dz+.01]);xx=nx;y=ny}}
    [[1.6,1],[Lb-1.6,-1]].forEach(([x0,sg])=>{for(let i=0;i<3;i++){let x=x0+sg*i*.5,y=-hb/2+.2;for(let k=0;k<6;k++){const nx=x+sg*.17+(Math.random()-.5)*.05,ny=y+.2;seg(cr,[x,y,dz+.01],[nx,ny,dz+.01]);x=nx;y=ny}}});
    const Cr=lines(grp,cr,W,.7,off);
    const front=new THREE.OrthographicCamera(-1,1,1,-1,.1,200);front.position.set(2.5,3,30);front.lookAt(0,0,0);
    const T1=1.2,T2=2,T3=4.4,T4=6.2,T5=7.6,end=10.8,F=1.2;
    return{grp,cam:front,size:15.5,cycle:end+F,rot:false,
      hud(t){if(t<T2||t>end+F*.5)return '';const a=sm(t,T3,T4);return `<div class="hud-r"><span>Pritisnuta dijagonala C</span><b>${Math.round(590*a)} kN</b></div><div class="hud-r"><span>Zatega T</span><b>${Math.round(420*a)} kN</b></div><div class="hud-r${t>T4+.3?'':' off'}"><span>Prsline w<sub>k</sub></span><b>0,2 mm</b></div><p>${t<T3?'Trajektorije glavnih napona':'Model pritisak–zatega'}</p>`},
      update(t){
        const fade=1-sm(t,end,end+F);
        draw(Ol,sm(t,0,T1),fade);
        const li=sm(t,T1,T2);Ld.l.visible=li>0;Ld.m.opacity=.95*li*fade;Ld.l.position.y=off[1]+(1-li)*1.2;
        // tok: pomične crtice duž krivih
        const fl=sm(t,T2,T2+.8)*(1-.75*sm(t,T3,T4)),ph=t*1.6;let pc=0,pt=0;
        cur.forEach((c,ci)=>{for(let i=0;i<S;i++){const u=(i/S*4-ph+ci*.21)%1,ok=(u+1)%1<(c.col==='c'?.72:.4);if(!ok)continue;const a=c.p[i],b=c.p[i+1];if(c.col==='c'){Cc.arr.set([...a,...b],pc);pc+=6}else{Ct.arr.set([...a,...b],pt);pt+=6}}});
        upd(Cc);upd(Ct);Cc.l.geometry.setDrawRange(0,pc/3);Ct.l.geometry.setDrawRange(0,pt/3);Cc.l.visible=Ct.l.visible=fl>0;Cc.m.opacity=.9*fl*fade;Ct.m.opacity=.6*fl*fade;
        draw(St,sm(t,T3,T4),fade);draw(Ti,sm(t,T3+.4,T4),fade);Nd.forEach((o,i)=>draw(o,sm(t,T3+.3+i*.25,T3+.9+i*.25),fade));
        draw(Cr,sm(t,T4+.2,T5),fade);
      }};
  }

  // 11) PRORAČUN PA ARMATURA: MKE proračun ploče, zatim armatura iz rezultata
  function sCalcRebar(){
    const grp=new THREE.Group(),off=[-4,-1.5,-3.5];
    const xs=[0,4,8],zs=[0,3.5,7],Ys=3.2,th=.24,Lx=4,Lz=3.5,cs=.18;
    const cols=[];xs.forEach(x=>zs.forEach(z=>cols.push([x,z])));
    const LY=[[],[],[]],reg=(o,ly)=>{LY[ly].push(o);return o};
    // temelji i stubovi
    const pd=[],pr=[],cl=[],cr=[],faces=[[],[],[]];
    cols.forEach(([x,z])=>{box(pd,x-.6,-.55,z-.6,x+.6,0,z+.6);faces[0].push([x-.6,-.55,z-.6,x+.6,0,z+.6]);
      for(let d=-.5;d<=.51;d+=.125){seg(pr,[x-.53,-.47,z+d],[x+.53,-.47,z+d]);seg(pr,[x+d,-.45,z-.53],[x+d,-.45,z+.53])}
      box(cl,x-cs,0,z-cs,x+cs,Ys-th,z+cs);faces[1].push([x-cs,0,z-cs,x+cs,Ys-th,z+cs]);
      [[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]].forEach(([a,b])=>{seg(cr,[x+a*.12,-.45,z+b*.12],[x+a*.12,Ys-.06,z+b*.12]);if(!(a&&b))return;seg(cr,[x+a*.12,-.45,z+b*.12],[x+a*.38,-.45,z+b*.38])});
      for(let y=.08;y<Ys-th;y+=(y<.6||y>Ys-th-.6)?.1:.2)poly(cr,[[x-.14,y,z-.14],[x+.14,y,z-.14],[x+.14,y,z+.14],[x-.14,y,z+.14]],true)});
    const Pd=reg(lines(grp,pd,W,.7,off),0),Pr=reg(lines(grp,pr,A,.75,off),0),Cl=reg(lines(grp,cl,W,.7,off),1),Cr=reg(lines(grp,cr,A,.85,off),1);
    // mreža konačnih elemenata
    const X0=-.5,X1=8.5,Z0=-.5,Z1=7.5,NX=36,NZ=32;
    const nx=i=>X0+(X1-X0)*i/NX,nz=j=>Z0+(Z1-Z0)*j/NZ;
    const sx=x=>Math.sin(Math.PI*x/Lx)**2,sz=z=>Math.sin(Math.PI*z/Lz)**2;
    const wf=(x,z)=>{const a=sx(x),b=sz(z),o=(Math.max(0,-x,x-8)+Math.max(0,-z,z-7))*.35;return Math.min(1,(.5*(a+b)+a*b)/2+o)};
    const W0=[];for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++)W0.push(wf(nx(i),nz(j)));
    const E=[];for(let j=0;j<=NZ;j++)for(let i=0;i<NX;i++)E.push([i,j,i+1,j]);for(let i=0;i<=NX;i++)for(let j=0;j<NZ;j++)E.push([i,j,i,j+1]);
    const M=reg(dynL(grp,E.length*2,W,.5,off,true),2);
    const sg=new THREE.BufferGeometry(),sP=new Float32Array((NX+1)*(NZ+1)*3),sC=new Float32Array(sP.length),ix=[];
    for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+1,c=a+NX+1,d=c+1;ix.push(a,c,b,b,c,d)}
    sg.setAttribute('position',new THREE.BufferAttribute(sP,3));sg.setAttribute('color',new THREE.BufferAttribute(sC,3));sg.setIndex(ix);
    const sm2=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false});const sf=new THREE.Mesh(sg,sm2);sf.position.set(...off);sf.frustumCulled=false;grp.add(sf);reg({l:sf},2);
    const per=[];for(let i=0;i<NX;i++){per.push([i,0,i+1,0],[i,NZ,i+1,NZ])}for(let j=0;j<NZ;j++){per.push([0,j,0,j+1],[NX,j,NX,j+1])}
    const Ed=reg(dynL(grp,per.length*4+16,W,.85,off),2);
    const ar=[];for(let z=.45;z<7;z+=1.5)for(let x=.4;x<8;x+=1.5)ar.push([x,z]);const rowsZ=[...new Set(ar.map(a=>a[1]))];
    const Ld=reg(dynL(grp,ar.length*6+rowsZ.length*2,A,.95,off),2);
    // armatura ploče iz rezultata
    const yb=Ys-th+.05,yt=Ys-.05,bm=[],fa=[],tp=[];
    for(let z=Z0+.12;z<Z1;z+=.3)seg(bm,[X0+.06,yb,z],[X1-.06,yb,z]);for(let x=X0+.12;x<X1;x+=.3)seg(bm,[x,yb+.02,Z0+.06],[x,yb+.02,Z1-.06]);
    const runs=(fix,dir,lo,hi,thr,y)=>{let a=null;for(let s=lo;s<=hi+1e-6;s+=.05){const v=dir?wf(s,fix):wf(fix,s),on=v>thr&&s<hi;if(on&&a===null)a=s;if(!on&&a!==null){if(s-a>.3)seg(fa,dir?[a,y,fix]:[fix,y,a],dir?[s,y,fix]:[fix,y,s]);a=null}}};
    for(let z=0;z<=7;z+=.15)runs(z,1,0,8,.6,yb+.04);for(let x=0;x<=8;x+=.15)runs(x,0,0,7,.6,yb+.06);
    cols.forEach(([x,z])=>{for(let d=-.84;d<=.85;d+=.12){const l=1.15;if(z+d>Z0+.08&&z+d<Z1-.08)seg(tp,[Math.max(X0+.06,x-l),yt,z+d],[Math.min(X1-.06,x+l),yt,z+d]);if(x+d>X0+.08&&x+d<X1-.08)seg(tp,[x+d,yt-.02,Math.max(Z0+.06,z-l)],[x+d,yt-.02,Math.min(Z1-.06,z+l)])}});
    // peovke: U-šipke koje zatvaraju ivicu ploče
    const pe=[],pl=.55,pc=.05,py0=Ys-th+.05,py1=Ys-.05;
    const U=(o,dir,a)=>{const P=[[a+dir*pl,py1],[a,py1],[a,py0],[a+dir*pl,py0]];return P};
    for(let z=Z0+.15;z<Z1-.1;z+=.25){[[X0+pc,1],[X1-pc,-1]].forEach(([x,d])=>{const P=U(0,d,x);for(let k=0;k<3;k++)seg(pe,[P[k][0],P[k][1],z],[P[k+1][0],P[k+1][1],z])})}
    for(let x=X0+.15;x<X1-.1;x+=.25){[[Z0+pc,1],[Z1-pc,-1]].forEach(([z,d])=>{const P=U(0,d,z);for(let k=0;k<3;k++)seg(pe,[x,P[k][1],P[k][0]],[x,P[k+1][1],P[k+1][0]])})}
    const Bm=reg(lines(grp,bm,A,.4,off),2),Fa=reg(lines(grp,fa,A,.95,off),2),Tp=reg(lines(grp,tp,A2,.95,off),2);
    const Pe=reg(lines(grp,pe,A2,.95,off),2);
    faces[2].push([X0,Ys-th,Z0,X1,Ys,Z1]);
    const fm=faceMat(),FM=faces.map((fs,ly)=>fs.map(b=>reg({l:solid(grp,b,fm,off)},ly)));
    LY.forEach(a=>a.forEach(o=>o.y0=o.l.position.y));
    const DY=[0,1.1,2.5];
    const explode=e=>LY.forEach((a,ly)=>a.forEach(o=>o.l.position.y=o.y0+DY[ly]*e-1.2*e));
    const umax=9.6,DEF=.55;
    const T1=1.2,T2=2.6,T3=3.6,T4=4.6,T5=5.9,U0=7,U1=7.8,R0=7.7,end=14.4,F=1.2;
    const kOf=t=>{if(t<T4)return 0;const u=t-T4,b=sm(t,T4,T5)*(1+.12*Math.exp(-2.2*Math.max(0,u-1.2))*Math.sin(7*Math.max(0,u-1.2)));return b*(1-sm(t,U0,U1))};
    return{grp,cam:iso,size:15.4,cycle:end+F,rot:true,explode,
      update(t){
        const fade=1-sm(t,end,end+F);
        draw(Pd,sm(t,0,.7),fade);draw(Cl,sm(t,.2,T1),fade);
        const k=kOf(t)*DEF,front=X0+(X1-X0+1)*sm(t,T3,T4),Rr=ramp(),meshF=sm(t,T1-.2,T2),after=sm(t,U0,U1+.4);
        const Y=(i,j)=>Ys-k*W0[j*(NX+1)+i];
        let p=0,c=0;const wc=new THREE.Color(W);
        E.forEach(([i0,j0,i1,j1])=>{[[i0,j0],[i1,j1]].forEach(([i,j])=>{const x=nx(i),z=nz(j);M.arr[p++]=x;M.arr[p++]=Y(i,j);M.arr[p++]=z;
          const on=1-sm(x,front-.8,front),col=wc.clone().multiplyScalar(.7).lerp(Rr(W0[j*(NX+1)+i]),on);M.col[c++]=col.r;M.col[c++]=col.g;M.col[c++]=col.b})});
        upd(M);M.l.geometry.setDrawRange(0,Math.floor(M.n*meshF/2)*2);M.l.visible=meshF>0;M.m.opacity=(.32+.25*sm(t,T3,T4))*(1-.85*after)*fade;
        p=0;for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){const x=nx(i),z=nz(j),q=j*(NX+1)+i;sP[p]=x;sP[p+1]=Y(i,j)-.02;sP[p+2]=z;const on=1-sm(x,front-.8,front),col=Rr(W0[q]);sC[p]=col.r*on;sC[p+1]=col.g*on;sC[p+2]=col.b*on;p+=3}
        sg.attributes.position.needsUpdate=true;sg.attributes.color.needsUpdate=true;sm2.opacity=.38*sm(t,T3,T4+.4)*(1-.45*after)*(1-sm(t,R0+1.6,R0+3.2))*fade;
        p=0;per.forEach(([i0,j0,i1,j1])=>{for(const dy of [0,-th]){Ed.arr[p++]=nx(i0);Ed.arr[p++]=Y(i0,j0)+dy;Ed.arr[p++]=nz(j0);Ed.arr[p++]=nx(i1);Ed.arr[p++]=Y(i1,j1)+dy;Ed.arr[p++]=nz(j1)}});
        [[0,0],[NX,0],[0,NZ],[NX,NZ]].forEach(([i,j])=>{const y=Y(i,j);Ed.arr[p++]=nx(i);Ed.arr[p++]=y;Ed.arr[p++]=nz(j);Ed.arr[p++]=nx(i);Ed.arr[p++]=y-th;Ed.arr[p++]=nz(j)});
        upd(Ed);draw(Ed,sm(t,T1,T2),fade);
        p=0;const fall=sm(t,T2,T3),lift=sm(t,U0-.3,U0+.5);const ws=(x,z)=>Ys-k*wf(x,z)+.04;
        ar.forEach(([x,z],n)=>{const d=(1-Math.min(1,fall*1.6-(n%6)*.08))*3+lift*2.5,y0=ws(x,z)+Math.max(0,d),L=.95;
          Ld.arr.set([x,y0+L,z,x,y0,z, x-.12,y0+.22,z,x,y0,z, x+.12,y0+.22,z,x,y0,z],p);p+=18});
        rowsZ.forEach(z=>{const xa=.4,xb=.4+1.5*Math.floor((7.8-.4)/1.5),d=(1-Math.min(1,fall*1.6-.5))*3+lift*2.5;Ld.arr.set([xa,ws(xa,z)+.95+Math.max(0,d),z,xb,ws(xb,z)+.95+Math.max(0,d),z],p);p+=6});
        upd(Ld);Ld.l.visible=fall>0&&lift<1;Ld.m.opacity=.9*Math.min(1,fall*2)*(1-lift)*fade;
        // armatura posle proračuna
        draw(Bm,sm(t,R0,R0+1),fade);draw(Fa,sm(t,R0+.8,R0+1.8),fade);draw(Tp,sm(t,R0+1.6,R0+2.6),fade);draw(Pe,sm(t,R0+2.2,R0+3.1),fade);
        draw(Cr,sm(t,R0+2.1,R0+3.3),fade);draw(Pr,sm(t,R0+2.6,R0+3.6),fade);
        fm.opacity=sm(t,R0+3.4,R0+4.4)*.3*fade;
      }};
  }

  const MAKERS=[sBuild,sCage,sPrecast,sPlan,sSlab,sFrame,sBend,sCloud,sSection,sFlow,sCalcRebar];
  let S=null,t0=performance.now();
  function size(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h||!S)return;r.setSize(w,h,false);const a=w/h,s=S.size*(a<1?1.25:1);[S.cam].forEach(c=>{c.left=-s*a/2;c.right=s*a/2;c.top=s/2;c.bottom=-s/2;c.updateProjectionMatrix()})}
  function dispose(g){g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()})}
  const hud=$('#hud');let hudS='';
  V.set=i=>{if(S){scene.remove(S.grp);dispose(S.grp)}if(!MAKERS[i])i=0;V.cur=i;A=parseInt(PALS[O.pal].acc.slice(1),16);W=parseInt(FGH.slice(1),16);A2=parseInt(PALS[O.pal].acc2.slice(1),16);S=MAKERS[i]();hudS='';hud.innerHTML='';hud.classList.remove('on');scene.add(S.grp);t0=performance.now();size();if(RM)frame(performance.now())};
  new ResizeObserver(size).observe(cv);
  let vis=true;new IntersectionObserver(([en])=>{vis=en.isIntersecting}).observe(cv);
  function frame(now){
    if(S){const t=RM?S.cycle-5.5:((now-t0)/1000)%S.cycle;S.update(t);
      const hs=S.hud?S.hud(t):'';if(hs!==hudS){if(!hs)hud.classList.remove('on');else{hud.innerHTML=hs;hud.classList.add('on')}hudS=hs}
      MX.x+=(MX.tx-MX.x)*.06;MX.y+=(MX.ty-MX.y)*.06;
      const fx=P.follow&&!RM?MX.x:0,fy=P.follow&&!RM?MX.y:0;
      S.grp.rotation.y=(S.rot?(RM?-.3:-.6+(now-t0)*.00006):0)+fx*.35;S.grp.rotation.x=fy*.08;
      if(S.explode){EXs+=((P.explode&&!RM?Math.min(1,Math.max(0,scrollY/(innerHeight*.75))):0)-EXs)*.12;S.explode(EXs)}
      r.render(scene,S.cam)}
    if(RM)return;
    if(vis)requestAnimationFrame(frame);else setTimeout(()=>requestAnimationFrame(frame),300);
  }
  V.set(V.cur);
  if(!RM)requestAnimationFrame(frame);
}

// ---------- skrol animacije ----------
function bindDynamic(){
  if(!ready||!window.ScrollTrigger)return;
  dyn.forEach(t=>t&&t.kill());dyn=[];
  const lis=$$('#steps li');
  if(RM){lis.forEach(li=>li.classList.add('on'));return}
  if(O.proc===0){
    lis.forEach(li=>dyn.push(ScrollTrigger.create({trigger:li,start:'top 62%',onEnter:()=>li.classList.add('on'),onLeaveBack:()=>li.classList.remove('on')})));
    dyn.push(gsap.fromTo('.fill',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'#steps',start:'top 60%',end:'bottom 60%',scrub:true}}).scrollTrigger);
  }else{
    dyn.push(gsap.fromTo('.hf',{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{trigger:'#steps',start:'top 80%',end:'top 35%',scrub:true}}).scrollTrigger);
    dyn.push(gsap.from('.hsteps li',{y:40,opacity:0,duration:.8,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'#steps',start:'top 80%'}}).scrollTrigger);
  }
  const ev=EXP[O.exp]||'scroll';
  if(ev==='panels')dyn.push(gsap.fromTo('.pn',{y:70,opacity:0,clipPath:'inset(30% 0 0 0 round 22px)'},{y:0,opacity:1,clipPath:'inset(0% 0 0 0 round 22px)',duration:1.1,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'#track',start:'top 80%'}}).scrollTrigger);
  if(ev==='cards')dyn.push(gsap.from('.ec',{y:90,rotateX:-22,opacity:0,transformPerspective:1000,transformOrigin:'50% 100%',duration:1.1,stagger:.12,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:'#track',start:'top 82%'}}).scrollTrigger);
  if(ev==='scroll'){
    const rows=$$('.el-row'),n=rows.length;let auto=-1;
    const setAuto=idx=>{if(idx===auto)return;auto=idx;rows.forEach((r,k)=>{if(k!==idx)r.dataset.x='';if(r.dataset.m==='1')return;openRow(r,k===idx&&r.dataset.x!=='1')})};
    EXPIN=null;
    let pinOK=matchMedia('(min-width: 821px) and (min-height: 680px)').matches;$('#expertise').classList.toggle('pinmode',pinOK);
    const box=$('#track');let H=0,h=0,B=0;
    const measure=()=>{rows.forEach(r=>{r.style.transform='';r.style.clipPath=''});H=box.clientHeight;h=rows[0].querySelector('.el-h').offsetHeight;B=Math.max(0,H-n*h);box.style.setProperty('--B',B+'px')};
    if(pinOK){measure();if(B<200){pinOK=false;$('#expertise').classList.remove('pinmode')}}
    if(pinOK){
      // svaka stavka je otvorena onoliko koliko je skrol odmakao; prelaz prati točkić bez kašnjenja
      let target=0,cur=0,last=-1;
      const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
      const layout=f=>{const i=Math.min(n-1,Math.floor(f)),s2=ease((f-i-.18)/.64);let y=0;
        rows.forEach((r,k)=>{const o=k===i?1-s2:k===i+1?s2:0;r.style.transform=`translate3d(0,${y.toFixed(2)}px,0)`;r.style.clipPath=`inset(0 0 ${((1-o)*B).toFixed(2)}px 0)`;
          const b=r.querySelector('.el-b .in');b.style.opacity=Math.min(1,o*1.6).toFixed(3);const im=b.querySelector('img');if(im)im.style.transform=`scale(${(1.06-.06*o).toFixed(4)})`;
          const on=o>.5;if(r.classList.contains('on')!==on)openRow(r,on);y+=h+o*B})};
      const tick=()=>{const d=target-cur;if(Math.abs(d)<.0005&&last===cur)return;cur=Math.abs(d)<.0005?target:cur+d*.22;last=cur;layout(cur)};
      layout(0);gsap.ticker.add(tick);dyn.push({kill:()=>{gsap.ticker.remove(tick);rows.forEach(r=>{r.style.transform='';r.style.clipPath='';const b=r.querySelector('.el-b .in');b.style.opacity='';const im=b.querySelector('img');if(im)im.style.transform=''})}});
      const st=ScrollTrigger.create({trigger:'#expertise',start:'top top',end:()=>'+='+Math.round((n-1)*innerHeight*.32),pin:true,refreshPriority:1,
        onRefreshInit:()=>{},onRefresh:()=>{measure();layout(cur)},onUpdate:self=>{target=self.progress*(n-1)}});
      dyn.push(st);
      EXPIN={go:k=>{const y=st.start+(st.end-st.start)*k/(n-1);if(lenis)lenis.scrollTo(y,{duration:1});else scrollTo({top:y,behavior:'smooth'})}};
    }else{
      rows.forEach((r,k)=>dyn.push(ScrollTrigger.create({trigger:r,start:'top 55%',end:'bottom 45%',onToggle:self=>{if(self.isActive)setAuto(k)}})));
    }
  }
  if(ev==='list'||ev==='scroll'){
    // naslovi "izranjaju" kad lista uđe u ekran
    const spans=$$('.el-t span');gsap.set(spans,{yPercent:110});
    const io=new IntersectionObserver(([en])=>{if(en.isIntersecting){io.disconnect();gsap.to(spans,{yPercent:0,duration:1,stagger:.1,ease:'power4.out'})}},{threshold:.15});
    io.observe($('#track'));dyn.push({kill:()=>io.disconnect()});
  }
  ['#lg-p','#lg-s'].forEach(id=>dyn.push(gsap.from(id,{opacity:0,y:30,duration:1,ease:'power3.out',scrollTrigger:{trigger:id,start:'top 90%'}}).scrollTrigger));
}

renderPanel();applyFont();
render();
drawBg();
$('#yr').textContent=new Date().getFullYear();
const hasGsap=!!(window.gsap&&window.ScrollTrigger);
if(hasGsap&&!RM)document.documentElement.classList.add('anim');
if(has('#model'))initModel();if(has('#map'))initMap();

const introEl=$('#intro');
if(P.intro&&!RM){document.documentElement.classList.add('intro-on');setTimeout(()=>{introEl.classList.add('out');document.documentElement.classList.remove('intro-on');setTimeout(()=>introEl.remove(),950)},1500)}else introEl.remove();
if(hasGsap){
  gsap.registerPlugin(ScrollTrigger);
  smoothOn();
  if(!RM){
    if(has('#statement'))gsap.to('#stm span',{opacity:1,stagger:.06,ease:'none',scrollTrigger:{trigger:'#statement',start:'top 78%',end:'bottom 42%',scrub:true}});
    if(has('#services'))ScrollTrigger.create({trigger:'#services',start:'top 70%',once:true,onEnter:plotMain});
  }else{$$('#stm span').forEach(s=>s.style.opacity=1)}
  ready=true;bindDynamic();
  if(!RM){
    ScrollTrigger.batch('.rv',{start:'top 88%',onEnter:els=>gsap.to(els,{opacity:1,y:0,duration:.9,stagger:.08,ease:'power3.out',overwrite:true})});
    gsap.to('.bar',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}});
  }
  $$('section[id]').forEach(sec=>ScrollTrigger.create({trigger:sec,start:'top 45%',end:'bottom 45%',onToggle:self=>{if(self.isActive){setCur(sec.id);$$('.links a').forEach(a=>a.classList.toggle('on',(a.dataset.sec||a.getAttribute('href').slice(1))===sec.id));$$('#rail2 a').forEach(a=>a.classList.toggle('on',a.dataset.sec===sec.id))}}}));
  setTimeout(countUp,P.intro&&!RM?1500:0);
  if(location.hash.length>1){const h=document.getElementById(location.hash.slice(1));if(h)setTimeout(()=>{lenis?lenis.scrollTo(h,{offset:-70,immediate:true}):h.scrollIntoView();ScrollTrigger.refresh()},P.intro&&!RM?1600:120)}
}else{
  $$('#steps li').forEach(li=>li.classList.add('on'));
}
const fabUpd=()=>$('#fab').classList.toggle('hide',scrollY<300);
addEventListener('scroll',fabUpd,{passive:true});fabUpd();
}

}
