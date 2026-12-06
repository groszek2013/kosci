/* ================= RATUSZ: malowany ekran z drabinką turniejową i pisarzem ================= */
const HAL_SPOTS={
  tourn:{r:[.34,.28,.68,.53],a:[.51,.292],icon:'board',name:'Turniej',sub:'Drabinka i zapisy'},
  ach:{r:[0,.41,.33,.61],a:[.16,.6],icon:'book',name:'Osiągnięcia',sub:'Księga chwały'},
  stat:{r:[.68,.47,.96,.62],a:[.83,.745],icon:'quill',name:'Statystyki',sub:'Pisarz liczy wszystko'},
  prof:{r:[.43,.5,.59,.61],a:[.44,.725],icon:'cup',name:'Twój profil',sub:'Wyniki i medale'},
  door:{r:[.9,.3,1,1],a:[.83,.88],icon:'door',name:'Wróć do wioski',sub:'Drzwi na plac'}
};
const HAL_ICON={
  board:'<rect x="4" y="3" width="16" height="18" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 7h8M8 11h8M8 15h8" stroke="currentColor" stroke-width="2"/>',
  book:'<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z M12 6v14" fill="none" stroke="currentColor" stroke-width="2"/>',
  quill:'<path d="M20 3C12 4 7 10 5 19l2 1c1-3 3-6 5-8 3-1 6-4 8-9z M5 21h8" fill="none" stroke="currentColor" stroke-width="2"/>',
  cup:'<path d="M7 3h10v5a5 5 0 0 1-10 0zM7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6" fill="none" stroke="currentColor" stroke-width="2"/>',
  door:'<path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.4"/>'};
const HAL_TALK={
  hello:['Witaj w ratuszu. Każda wygrana trafia do mojej księgi.','Ach, gość! Zapisać cię na turniej?','Pióro gotowe, atrament świeży. Czym mogę służyć?'],
  broke:['Na wpisowe trzeba mieć 500 groszy. Najpierw wygraj coś w karczmie.'],
  rich:['Z taką sakiewką wpisowe to drobnostka. Zapisujesz się?'],
  idle:['W niedzielę o ósmej wieczorem turniej. Kto wygra, dostanie najwięcej.','Ten puchar czeka na mistrza. Może na ciebie?','Spisałem już tyle partii, że ręka mi drętwieje.','Księga chwały pamięta każdego mistrza.','Karczmarz twierdzi, że nigdy nie przegrywa. Moje zapiski mówią co innego.'],
  poke:['Ostrożnie, rozlejesz atrament!','Nie przeszkadzaj, liczę punkty.','Hm? Chcesz zobaczyć swoje wyniki? Stuknij w moje zwoje.','Cierpliwości, wszystko zapiszę.']
};
var HAL={el:null,labels:{},T:{timer:0,hide:0,last:''}};
function halBuild(){
  if(HAL.el)return;
  const el=document.createElement('div');el.id='hall';el.hidden=true;
  el.innerHTML=`<div class="vp-bg"></div><div class="tv-img"><img alt="Ratusz"><div class="tv-fx"></div></div><div class="tv-labels"></div>
   <div class="tv-top"><button type="button" class="tv-back" id="halBack">← Wioska</button><span class="tv-purse" id="halPurse"></span></div><div class="tv-name">Ratusz</div>`;
  document.body.appendChild(el);HAL.el=el;
  const fx=el.querySelector('.tv-fx');
  [[.364,.555,.07],[.627,.555,.07],[.743,.498,.06],[.19,.335,.08],[.226,.335,.08],[.871,.29,.06],[.897,.29,.06],[.512,.115,.06],[.36,.13,.06],[.63,.13,.06]].forEach(([x,y,s],i)=>{const g=document.createElement('i');g.className='tv-glow';Object.assign(g.style,{left:x*100+'%',top:y*100+'%',width:s*100+'%'});g.style.animationDuration=(1.6+i%4*.4)+'s';g.style.animationDelay=(-i*.3)+'s';fx.appendChild(g)});
  [[.505,.525,1],[.47,.515,2.1],[.535,.53,3.3]].forEach(([x,y,d],i)=>{const g=document.createElement('i');g.className='mk-glint';g.style.left=x*100+'%';g.style.top=y*100+'%';g.style.animationDelay=(-d)+'s';fx.appendChild(g)});
  const img=el.querySelector('.tv-img');
  for(const [k,sp] of Object.entries(HAL_SPOTS)){const h=document.createElement('button');h.type='button';h.className='vp-hit';h.dataset.k=k;h.setAttribute('aria-label',sp.name);
    const [x0,y0,x1,y1]=sp.r;Object.assign(h.style,{left:x0*100+'%',top:y0*100+'%',width:(x1-x0)*100+'%',height:(y1-y0)*100+'%'});h.onclick=()=>halTap(k);img.appendChild(h);
    const b=document.createElement('button');b.type='button';b.className='vl pl';b.dataset.k=k;b.innerHTML=`<b><svg viewBox="0 0 24 24" aria-hidden="true">${HAL_ICON[sp.icon]}</svg>${sp.name}</b><small>${sp.sub}</small>`;b.onclick=()=>halTap(k);el.querySelector('.tv-labels').appendChild(b);HAL.labels[k]=b}
  const poke=document.createElement('button');poke.type='button';poke.className='vp-hit';poke.setAttribute('aria-label','Zagadaj do pisarza');Object.assign(poke.style,{left:'77%',top:'42%',width:'10%',height:'6%',zIndex:2});poke.onclick=()=>{halSay(halPick(HAL_TALK.poke));halIdle()};img.appendChild(poke);
  const pg=document.createElement('div');pg.className='hl-sheets';pg.innerHTML=[0,1,2,3,4].map(i=>`<span class="hl-p" style="top:${[31.85,35.05,38.35,41.45,44.75][i]}%"></span>`).join('');img.appendChild(pg);
  $('#halBack').onclick=halHide;
  const im=el.querySelector('img');im.onload=halLayout;im.src='v/ratusz.jpg';addEventListener('resize',()=>setTimeout(halLayout,120));
}
function halLayout(){
  if(!HAL.el||HAL.el.hidden)return;const W=innerWidth,H=innerHeight,ar=941/1672,box=HAL.el.querySelector('.tv-img');
  let w,h;if(W/H<ar*1.35){h=Math.max(H,W/ar);w=h*ar;if(w<W){w=W;h=w/ar}}else{h=H;w=h*ar}
  const x=(W-w)/2,y=Math.min(0,(H-h)*.5);Object.assign(box.style,{width:w+'px',height:h+'px',left:x+'px',top:y+'px'});
  for(const [k,b] of Object.entries(HAL.labels)){const [ax,ay]=HAL_SPOTS[k].a;let lx=x+ax*w,ly=y+ay*h;const bw=(b.offsetWidth||150)/2+6;lx=Math.max(bw,Math.min(W-bw,lx));ly=Math.max(70,Math.min(H-60,ly));b.style.left=lx+'px';b.style.top=ly+'px'}
  $('#halPurse').textContent=fmtGr(SAVE.gr);halSayPos();
}
function halPick(l){let t;do{t=l[Math.floor(Math.random()*l.length)]}while(l.length>1&&t===HAL.T.last);HAL.T.last=t;return t}
function halSay(t,ms){if(!HAL.el||HAL.el.hidden)return;let b=HAL.el.querySelector('.tv-say');if(!b){b=document.createElement('div');b.className='tv-say';b.setAttribute('role','status');HAL.el.querySelector('.tv-labels').appendChild(b)}
  b.textContent=t;b.classList.remove('show');void b.offsetWidth;b.classList.add('show');halSayPos();try{if(sfxOk()){const t0=ac.currentTime;[0,.07,.14].forEach((d,i)=>pluck(65+[0,4,-1][i],t0+d,.12,1700,sfxG))}}catch(e){}
  clearTimeout(HAL.T.hide);HAL.T.hide=setTimeout(()=>b.classList.remove('show'),ms||4200)}
function halSayPos(){const b=HAL.el&&HAL.el.querySelector('.tv-say'),box=HAL.el&&HAL.el.querySelector('.tv-img');if(!b||!box)return;b.classList.add('small');const r=box.getBoundingClientRect(),W=innerWidth,x=r.left+r.width*.805,y=r.top+r.height*.43,bw=Math.min(150,W-24);b.style.maxWidth=bw+'px';const half=(b.offsetWidth||bw)/2,cx=Math.max(half+8,Math.min(W-half-8,x));b.style.left=cx+'px';b.style.top=y+'px';b.style.setProperty('--tail',(x-cx)+'px')}
function halIdle(){clearTimeout(HAL.T.timer);HAL.T.timer=setTimeout(()=>{if(HAL.el&&!HAL.el.hidden&&!document.querySelector('.ov.show'))halSay(halPick(HAL_TALK.idle));if(HAL.el&&!HAL.el.hidden)halIdle()},8000+Math.random()*6000)}
function halOpen(){halBuild();HAL.el.hidden=false;document.body.classList.add('inhall');halLayout();requestAnimationFrame(halLayout);try{sfxUI()}catch(e){}
  const l=SAVE.gr<500&&Math.random()<.5?HAL_TALK.broke:SAVE.gr>=1500&&Math.random()<.5?HAL_TALK.rich:HAL_TALK.hello;setTimeout(()=>halSay(halPick(l)),700);halIdle()}
function halHide(){if(!HAL||!HAL.el)return;clearTimeout(HAL.T.timer);HAL.el.hidden=true;document.body.classList.remove('inhall')}
function halTap(k){try{sfxUI()}catch(e){}if(k==='door'){halHide();return}({tourn:'#tournBtn',ach:'#achBtn',stat:'#statBtn',prof:'#kronProf'})[k]&&$(({tourn:'#tournBtn',ach:'#achBtn',stat:'#statBtn',prof:'#kronProf'})[k]).click()}
setInterval(()=>{if(HAL.el&&!HAL.el.hidden)$('#halPurse').textContent=fmtGr(SAVE.gr)},1000);

/* napisy na pergaminach tablicy turniejowej */
function halSheetLines(){
  try{tWatch()}catch(e){}
  if(typeof TS_==='undefined'||!TS_.T)return ['Turniej','co niedzielę','o 20:00','','Zapisy u pisarza'];
  const D=TS_.data||{},ph=tPhase(),n=Object.keys(D.reg||{}).length,day=new Date(TS_.T).toLocaleDateString('pl-PL',{day:'numeric',month:'numeric'});
  const nm=i=>i==null?'?':String(tName(D.draw,i)).replace(' (bot)','');
  if(ph==='reg'||ph==='lock')return ['Turniej '+day,'godz. '+tHM(TS_.T),'Pula '+fmtGr(tPot(D)),'Zapisani '+n+'/'+T_SEATS,ph==='lock'?'Losowanie…':tReg()?'Jesteś zapisany':'Zapisy otwarte'];
  if(ph==='cancelled')return ['Turniej '+day,'odwołany','','Brak graczy','na starcie'];
  const M=D.m||{},ms=tMatches(D.draw,M),f=ms.find(x=>x.mid==='f'),s0=ms.find(x=>x.mid==='sf0'),s1=ms.find(x=>x.mid==='sf1');
  if(ph==='over'&&M.f){const w=M.f.w===0?f.a:f.b,sec=M.f.w===0?f.b:f.a;return ['Mistrz turnieju',nm(w),'2. miejsce',nm(sec),'Chwała zwycięzcy!']}
  const ri=+ph.slice(1);return [T_ROUNDS[ri]?T_ROUNDS[ri].n:'Turniej',nm(s0.a)+' – '+nm(s0.b),nm(s1.a)+' – '+nm(s1.b),'Finał',nm(f.a)+' – '+nm(f.b)];
}
function halSheets(){if(!HAL.el||HAL.el.hidden)return;const L=halSheetLines();HAL.el.querySelectorAll('.hl-p').forEach((e,i)=>{e.textContent=L[i]||''})}
setInterval(halSheets,3000);
(function(){const _o=halOpen,_l=halLayout;halOpen=function(){_o();halSheets()};halLayout=function(){_l();const box=HAL.el&&HAL.el.querySelector('.tv-img');if(box)box.style.setProperty('--u',(box.offsetWidth/100)+'px')}})();
