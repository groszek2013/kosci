/* ================= TARG: malowany ekran ze straganem i kupcem ================= */
const MKT_SPOTS={
  skin:{r:[.17,.43,.54,.58],a:[.27,.612],icon:'dice',name:'Wzory kości',sub:'Szkatułki z kośćmi'},
  spec:{r:[.53,.455,.69,.575],a:[.66,.612],icon:'ask',name:'Kości specjalne',sub:'Rarytasy spod klosza'},
  board:{r:[0,.47,.27,.79],a:[.14,.785],icon:'two',name:'Plansze',sub:'Rzeźbione i okute'},
  table:{r:[.70,.51,1,.76],a:[.86,.70],icon:'coin',name:'Stoły',sub:'Do gry w kości'},
  tool:{r:[0,.33,.3,.43],a:[.17,.405],icon:'tool',name:'Narzędzia',sub:'Kramik w głębi targu'},
  door:{r:[.2,.80,.8,1],a:[.5,.875],icon:'door',name:'Wróć do wioski',sub:'Droga przez plac'}
};
const MKT_ICON=Object.assign({},TAV_ICON,{
  tool:'<path d="M14 4l6 6-3 3-6-6zM12 8L4 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  dice:TAV_ICON.dice,
  ask:'<path d="M5 20h14M8 20c-2-2-3-5-3-8a7 7 0 0 1 14 0c0 3-1 6-3 8" fill="none" stroke="currentColor" stroke-width="2"/><rect x="9.5" y="10" width="5" height="5" rx="1" fill="currentColor"/>',
  two:'<rect x="4" y="3" width="16" height="18" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 7l2 4 2-4 2 4 2-4M8 17l2-4 2 4 2-4 2 4" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  coin:'<path d="M3 9h18v3H3zM5 12v8M19 12v8M7 9V6h10v3" fill="none" stroke="currentColor" stroke-width="2"/>',
  door:'<path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.4"/>'});
const MKT_TALK={
  hello:['Witaj na targu! Takich kości nie znajdziesz nigdzie indziej.','Podejdź, podejdź! Dziś towar prosto z Pragi.','Oho, klient! Czym mogę służyć?','Kości, plansze, stoły! Wszystko dla gracza!'],
  broke:['Pusta sakiewka? Wróć, jak wygrasz w karczmie.','Oglądać można za darmo, waćpanie.'],
  rich:['Ho, ho, z taką sakiewką kupisz pół straganu!','Dla zamożnego gościa mam coś spod klosza…'],
  idle:['Te spod klosza to prawdziwe rarytasy. Ale drogie!','Złote kości przynoszą szczęście. Albo przynajmniej ładnie błyszczą.','Plansze rzeźbił mój szwagier. Najlepszy stolarz w okolicy!','Karczmarz kupuje u mnie od lat. Ale ciii…','Targujesz się? Nie targuję się. No, prawie nigdy.','Ten stół z zielonym suknem widział niejedną fortunę.'],
  poke:['Nie dotykaj, chyba że kupujesz!','Hehe, szukasz okazji? Wszystko tu jest okazją!','Spokojnie, nie uciekam. Wybieraj śmiało.','Co, za drogo? Jakość kosztuje, waćpanie!','Mów, czego szukasz, a znajdę.']
};
var MKT={el:null,labels:{},T:{timer:0,hide:0,last:''}};
function mktBuild(){
  if(MKT.el)return;
  const el=document.createElement('div');el.id='market';el.hidden=true;
  el.innerHTML=`<div class="vp-bg"></div><div class="tv-img"><img alt="Targ"><div class="tv-fx"></div></div><div class="tv-labels"></div>
   <div class="tv-top"><button type="button" class="tv-back" id="mktBack">← Wioska</button><span class="tv-purse" id="mktPurse"></span></div><div class="tv-name">Targ</div>`;
  document.body.appendChild(el);MKT.el=el;
  const fx=el.querySelector('.tv-fx');
  [[.575,.515,1],[.60,.49,1.6],[.555,.505,2.2],[.25,.52,1.3],[.37,.52,2.6],[.31,.505,1.9],[.43,.515,2.9],[.80,.53,2.1]].forEach(([x,y,d],i)=>{const g=document.createElement('i');g.className='mk-glint';g.style.left=x*100+'%';g.style.top=y*100+'%';g.style.animationDelay=(-d)+'s';g.style.animationDuration=(2.4+i%3*.7)+'s';fx.appendChild(g)});
  for(let k=0;k<14;k++){const m=document.createElement('i');m.className='mk-mote';m.style.left=(10+((k*53)%80))+'%';m.style.top=(30+((k*37)%40))+'%';m.style.animationDelay=(-k*1.3)+'s';m.style.animationDuration=(9+k%5*2)+'s';fx.appendChild(m)}
  const img=el.querySelector('.tv-img');
  for(const [k,sp] of Object.entries(MKT_SPOTS)){const h=document.createElement('button');h.type='button';h.className='vp-hit';h.dataset.k=k;h.setAttribute('aria-label',sp.name);
    const [x0,y0,x1,y1]=sp.r;Object.assign(h.style,{left:x0*100+'%',top:y0*100+'%',width:(x1-x0)*100+'%',height:(y1-y0)*100+'%'});h.onclick=()=>mktTap(k);img.appendChild(h);
    const b=document.createElement('button');b.type='button';b.className='vl pl';b.dataset.k=k;b.innerHTML=`<b><svg viewBox="0 0 24 24" aria-hidden="true">${MKT_ICON[sp.icon]}</svg>${sp.name}</b><small>${sp.sub}</small>`;b.onclick=()=>mktTap(k);el.querySelector('.tv-labels').appendChild(b);MKT.labels[k]=b}
  const poke=document.createElement('button');poke.type='button';poke.className='vp-hit';poke.setAttribute('aria-label','Zagadaj do kupca');Object.assign(poke.style,{left:'40%',top:'34%',width:'18%',height:'10.5%',zIndex:2});poke.onclick=()=>{mktSay(mktPick(MKT_TALK.poke));mktIdle()};img.appendChild(poke);
  $('#mktBack').onclick=mktHide;
  const im=el.querySelector('img');im.onload=mktLayout;im.src='v/targ.jpg';addEventListener('resize',()=>setTimeout(mktLayout,120));
}
function mktLayout(){
  if(!MKT.el||MKT.el.hidden)return;const W=innerWidth,H=innerHeight,ar=941/1672,box=MKT.el.querySelector('.tv-img');
  let w,h;if(W/H<ar*1.35){h=Math.max(H,W/ar);w=h*ar;if(w<W){w=W;h=w/ar}}else{h=H;w=h*ar}
  const x=(W-w)/2,y=Math.min(0,(H-h)*.5);Object.assign(box.style,{width:w+'px',height:h+'px',left:x+'px',top:y+'px'});
  for(const [k,b] of Object.entries(MKT.labels)){const [ax,ay]=MKT_SPOTS[k].a;let lx=x+ax*w,ly=y+ay*h;const bw=(b.offsetWidth||150)/2+6;lx=Math.max(bw,Math.min(W-bw,lx));ly=Math.max(70,Math.min(H-60,ly));b.style.left=lx+'px';b.style.top=ly+'px'}
  $('#mktPurse').textContent=fmtGr(SAVE.gr);mktSayPos();
}
function mktPick(l){let t;do{t=l[Math.floor(Math.random()*l.length)]}while(l.length>1&&t===MKT.T.last);MKT.T.last=t;return t}
function mktSay(t,ms){if(!MKT.el||MKT.el.hidden)return;let b=MKT.el.querySelector('.tv-say');if(!b){b=document.createElement('div');b.className='tv-say';b.setAttribute('role','status');MKT.el.querySelector('.tv-labels').appendChild(b)}
  b.textContent=t;b.classList.remove('show');void b.offsetWidth;b.classList.add('show');mktSayPos();try{if(sfxOk()){const t0=ac.currentTime;[0,.07,.14].forEach((d,i)=>pluck(65+[0,4,-1][i],t0+d,.12,1700,sfxG))}}catch(e){}
  clearTimeout(MKT.T.hide);MKT.T.hide=setTimeout(()=>b.classList.remove('show'),ms||4200)}
function mktSayPos(){const b=MKT.el&&MKT.el.querySelector('.tv-say'),box=MKT.el&&MKT.el.querySelector('.tv-img');if(!b||!box)return;const r=box.getBoundingClientRect(),W=innerWidth,x=r.left+r.width*.49,y=r.top+r.height*.345,bw=Math.min(260,W-24);b.style.maxWidth=bw+'px';const half=(b.offsetWidth||bw)/2,cx=Math.max(half+10,Math.min(W-half-10,x));b.style.left=cx+'px';b.style.top=y+'px';b.style.setProperty('--tail',(x-cx)+'px')}
function mktIdle(){clearTimeout(MKT.T.timer);MKT.T.timer=setTimeout(()=>{if(MKT.el&&!MKT.el.hidden&&!document.querySelector('.ov.show'))mktSay(mktPick(MKT_TALK.idle));if(MKT.el&&!MKT.el.hidden)mktIdle()},8000+Math.random()*6000)}
function mktOpen(){mktBuild();MKT.el.hidden=false;document.body.classList.add('inmkt');mktLayout();requestAnimationFrame(mktLayout);try{sfxUI()}catch(e){}
  const l=SAVE.gr<60?MKT_TALK.broke:SAVE.gr>=1500&&Math.random()<.5?MKT_TALK.rich:MKT_TALK.hello;setTimeout(()=>mktSay(mktPick(l)),700);mktIdle()}
function mktHide(){if(!MKT||!MKT.el)return;clearTimeout(MKT.T.timer);MKT.el.hidden=true;document.body.classList.remove('inmkt')}
function mktTap(k){try{sfxUI()}catch(e){}if(k==='door'){mktHide();return}shopTab=k;shopMode='buy';shopRender();$('#shop').classList.add('show')}
setInterval(()=>{if(MKT.el&&!MKT.el.hidden)$('#mktPurse').textContent=fmtGr(SAVE.gr)},1000);
