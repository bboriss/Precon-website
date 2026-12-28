// @ts-nocheck
/* Serverski render sadržaja stranice. Funkcije su izvučene iz engine.js bez izmena,
   pa server i pregledač prave isti HTML. Pokreće se pri buildu (linkedom). */
export function renderContent(document, T, L){
  const window={};const RM=true;
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  let tab=0,gi=0,ftab='work';
  function bindDynamic(){} function plotMain(){} function odoBuild(){}
const LANGS=[['sr','Srpski'],['en','English'],['de','Deutsch'],['nl','Nederlands']];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(o,p)=>p.split('.').reduce((a,k)=>a&&a[k],o);
const IMG={expertise:['precast','concrete','steel','code'],services:['precast','concrete','steel']};
const PARTNERS=[['c-p-jecon.png','Jecon',68],['c-p-metricop.png','Metricop',34],['c-p-united.png','United Green Energy',30],['c-p-dambo.png','Dambo',28],['gasoil','Gasoil',36]];
const SOFTH={autocad:34,bimcollab:34,dlubal:46,finec:40,matrix:38,radimpexsoftware:36,revit:38,rootsoft:50,sketchup:34};
const SECS=['hero','about','expertise','services','process','partners','contact'];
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
const EXP=['scroll','panels','cards','list'];
const PROPS=[['sheet','Oznake listova (A-01…) i uglovi'],['cur','Naziv sekcije u headeru'],['words','Rečenica koja se pali reč po reč'],['explode','Model se rastavlja pri skrolu'],['follow','Model prati miš'],['glow','Mreža reaguje na miš'],['intro','Uvodna animacija logotipa'],['odo','Brojke kao brojčanik'],['plot','Crteži se „štampaju“ kao na ploteru'],['smooth','Mekši skrol sa inercijom']];
const P={};PROPS.forEach(([k])=>P[k]=1);P.cur=0;
const O={font:1,anim:10,exp:1,proc:0,nav:0,bg:2,glowA:3,glowR:1,glowG:1,pal:7};
const SOFT=['autocad','bimcollab','dlubal','finec','matrix','radimpexsoftware','revit','rootsoft','sketchup'];
const STATS=[[60,''],[120000,'m²'],[10,'']];
const ARROW='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ');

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
  [[$('#lg-p'),PARTNERS,30],[$('#lg-s'),softList(),22]].forEach(([el,list,d])=>{el.className='lgm';const li=list.map(logoLI).join('');el.innerHTML=`<div class="mq" style="--d:${d}s"><ul>${li}</ul><ul aria-hidden="true">${li}</ul></div>`});
}
function renderRail(){const t=T[L];$('#rail2').innerHTML=SECS.slice(1,6).map(id=>`<a href="#${id}" data-sec="${id}"><span>${esc(id==='partners'?t.partners:t.nav[id])}</span><i></i></a>`).join('')}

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
function setFormTab(f){
  ftab=f;const t=T[L].form;
  $$('#ftabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.f===f));
  $$('.fw').forEach(e=>e.hidden=f!=='work');$$('.fc').forEach(e=>e.hidden=f!=='career');
  const g=t[f];$('[name=name]').placeholder=g.fullNamePh;$('[name=email]').placeholder=g.emailPh;
}
function render(){
  const t=T[L];
  document.documentElement.lang=L;
  $$('[data-i]').forEach(el=>{const v=get(t,el.dataset.i);if(typeof v==='string')el.textContent=v});
  $$('[data-ia]').forEach(el=>{const v=get(t,el.dataset.ia);if(v)el.setAttribute('aria-label',v)});
  $$('[data-ph]').forEach(el=>el.placeholder=get(t,el.dataset.ph)||'');
  $('#lang-cur').textContent=L.toUpperCase();
  $('#lang-btn').setAttribute('aria-label',t.ui.language);
  $('#lang-list').innerHTML=LANGS.map(([c,n])=>`<li><a href="/${c}" hreflang="${c}" lang="${c}" aria-current="${c===L}">${n}<span>${c.toUpperCase()}</span></a></li>`).join('');
  $('#h1').innerHTML=t.hero.title.split(' ').map((w,i)=>`<span class="w"><span style="animation-delay:${.08*i+.1}s">${esc(w)}</span></span>`).join(' ');
  $('#ft-langs').innerHTML=LANGS.map(([c,n])=>`<li><a href="/${c}" hreflang="${c}" lang="${c}">${n}</a></li>`).join('');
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

  render();
}
