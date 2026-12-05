/* ================= WIOSKA MALOWANA: ilustracja + strefy dotyku + żywe efekty ================= */
var PAINT=true;
const PIMG={w:941,h:1672};
const PSPOTS={
  karczma:{r:[.30,.365,.62,.50],a:[.46,.378],icon:'mug'},
  kronika:{r:[.55,.235,.83,.44],a:[.69,.30],icon:'hall'},
  chata:{r:[.80,.425,1,.515],a:[.895,.468],icon:'house'},
  poczta:{r:[.69,.592,1,.78],a:[.84,.605],icon:'bed'},
  bazar:{r:[0,.545,.42,.72],a:[.21,.568],icon:'scales'},
  tablica:{r:[.445,.497,.59,.598],a:[.52,.525],icon:'scroll'},
  kuznia:{r:[0,.37,.25,.48],a:[.13,.405],icon:'anvil'}
};
const PICON={anvil:'<path d="M3 8h13c0 3 2 4 5 4v2h-7v2h2v3H8v-3h2v-2H8C5 14 3 11 3 8z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>',hall:'<path d="M10 2h4v4h-4zM12 6v2M3 12l9-4 9 4v9H3zM8 21v-5h3v5M13 21v-5h3v5" fill="none" stroke="currentColor" stroke-width="2"/>',mug:'<path d="M5 6h10v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM15 9h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 6c0-2 2-3 5-3s5 1 5 3" fill="currentColor"/>',
  cross:'<path d="M10 2h4v6h6v4h-6v10h-4V12H4V8h6z" fill="currentColor"/>',
  house:'<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z" fill="currentColor"/>',
  bed:'<path d="M2 18V6M2 14h20v4M22 18v-5a3 3 0 0 0-3-3h-8v4M6 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" fill="none" stroke="currentColor" stroke-width="2"/>',
  scales:'<path d="M12 3v18M7 21h10M4 7h16M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z" fill="none" stroke="currentColor" stroke-width="2"/>',
  scroll:'<path d="M6 3h11a2 2 0 0 1 2 2v13a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6h3zM8 8h8M8 12h8M8 16h5" fill="none" stroke="currentColor" stroke-width="2"/>'};
function vPaintInit(){
  const V=VIL;V.paint=true;V.ready=true;V.bld={};
  const box=document.getElementById('village');document.body.classList.add('painted');
  const wrap=document.createElement('div');wrap.id='vPaint';wrap.innerHTML=`<div class="vp-bg"></div><div class="vp-img"><img alt="Wioska"><div class="vp-tint"></div><div class="vp-fx"></div></div>`;box.insertBefore(wrap,box.firstChild);
  const img=wrap.querySelector('img'),fx=wrap.querySelector('.vp-fx');
  // efekty: dym, ogień, latarnie
  const smoke=[[.154,.383],[.462,.362],[.893,.377]],fire=[[.17,.458,1]],lamps=[[.629,.538],[.685,.538]];
  smoke.forEach(([x,y],i)=>{for(let k=0;k<6;k++){const s=document.createElement('i');s.className='vp-smoke';s.style.left=x*100+'%';s.style.top=y*100+'%';s.style.animationDelay=(-k*1.15-i*.5)+'s';fx.appendChild(s)}});
  fire.forEach(([x,y,s])=>{const f=document.createElement('i');f.className='vp-fire';f.style.left=x*100+'%';f.style.top=y*100+'%';f.style.setProperty('--s',s);fx.appendChild(f)});
  const hr=new Date().getHours(),qt=(location.search.match(/tod=(\w+)/)||[])[1],tod=qt||(hr>=19||hr<6?'night':(hr>=17||hr<7)?'dusk':'day');wrap.dataset.tod=tod;V.tod=tod;
  img.src=tod==='night'?'v/wioska-noc.jpg':'v/wioska-ratusz.jpg';
  if(tod==='dusk')lamps.forEach(([x,y])=>{const l=document.createElement('i');l.className='vp-lamp';l.style.left=x*100+'%';l.style.top=y*100+'%';fx.appendChild(l)});
  // strefy dotyku
  for(const [k,sp] of Object.entries(PSPOTS)){const h=document.createElement('button');h.type='button';h.className='vp-hit';h.setAttribute('aria-label',(sp.name||BLD_INFO[k].name));const [x0,y0,x1,y1]=sp.r;Object.assign(h.style,{left:x0*100+'%',top:y0*100+'%',width:(x1-x0)*100+'%',height:(y1-y0)*100+'%'});h.onclick=()=>vTap(k);wrap.querySelector('.vp-img').appendChild(h);V.bld[k]={anchor:null,meshes:[]}}
  const done=()=>{V.loaded=true;vPaintLabels();vPaintLayout();vBadges()};
  if(img.complete&&img.naturalWidth)done();else{img.onload=done;img.onerror=done}
  addEventListener('resize',()=>setTimeout(vPaintLayout,120));
}
function vPaintLabels(){
  const box=$('#vLabels');box.innerHTML='';VIL.labels={};
  for(const [k,sp] of Object.entries(PSPOTS)){const I=BLD_INFO[k],b=document.createElement('button');b.type='button';b.className='vl pl';
    b.innerHTML=`<b><svg viewBox="0 0 24 24" aria-hidden="true">${PICON[sp.icon]}</svg>${sp.name||I.name}<i hidden></i></b><small>${sp.sub||I.sub}</small>`;b.onclick=()=>vTap(k);box.appendChild(b);VIL.labels[k]=b}
}
function vPaintLayout(){
  const W=innerWidth,H=innerHeight,ar=PIMG.w/PIMG.h,el=document.querySelector('#vPaint .vp-img');if(!el)return;
  let w,h;if(W/H<ar*1.35){h=Math.max(H,W/ar);w=h*ar;if(w<W){w=W;h=w/ar}}else{h=H;w=h*ar}
  const x=(W-w)/2,y=Math.min(0,(H-h)*.5);Object.assign(el.style,{width:w+'px',height:h+'px',left:x+'px',top:y+'px'});VIL.pr={x,y,w,h};
  if(VIL.labels)for(const [k,b] of Object.entries(VIL.labels)){const [ax,ay]=PSPOTS[k].a;let lx=x+ax*w,ly=y+ay*h;const bw=(b.offsetWidth||140)/2+6;lx=Math.max(bw,Math.min(W-bw,lx));b.style.left=lx+'px';b.style.top=ly+'px'}
}
