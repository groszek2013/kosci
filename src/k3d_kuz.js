/* ================= KUŹNIA: malowane wnętrze z kowalem ================= */
const KUZ_SPOTS={
  kowadlo:{r:[.37,.60,.62,.78],a:[.5,.845],icon:'anvil',name:'Kowadło',sub:'Kucie kości i narzędzi'},
  palenisko:{r:[0,.43,.24,.58],a:[.13,.665],icon:'fire',name:'Palenisko',sub:'Żelazo na stal'},
  mielerz:{r:[.41,.40,.63,.50],a:[.52,.555],icon:'mound',name:'Mielerz',sub:'Drewno na węgiel'},
  dymarka:{r:[.70,.43,.86,.52],a:[.77,.43],icon:'kiln',name:'Dymarka',sub:'Ruda na żelazo'},
  schematy:{r:[.06,.22,.34,.32],a:[.21,.24],icon:'scroll',name:'Schematy',sub:'Przepisy na kości'},
  stojak:{r:[.82,.31,1,.63],a:[.85,.79],icon:'tools',name:'Stojak',sub:'Lepsze narzędzia'},
  door:{r:[0,.85,.3,1],a:[.2,.93],icon:'door',name:'Wróć do wioski',sub:'Wyjście na plac'}
};
const KUZ_ICON={
  anvil:'<path d="M3 8h13c0 3 2 4 5 4v2h-7v2h2v3H8v-3h2v-2H8C5 14 3 11 3 8z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>',
  fire:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 0 2 1 3 2 3 0-3 0-5 1-8z" fill="none" stroke="currentColor" stroke-width="2"/>',
  mound:'<path d="M2 20c2-8 6-12 10-12s8 4 10 12zM11 8c0-2 1-3 0-5M14 8c1-2 2-2 1-4" fill="none" stroke="currentColor" stroke-width="2"/>',
  kiln:'<path d="M6 21V11a6 6 0 0 1 12 0v10zM9 21v-4a3 3 0 0 1 6 0v4M12 5V2" fill="none" stroke="currentColor" stroke-width="2"/>',
  scroll:'<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M9 9h7M9 13h7" fill="none" stroke="currentColor" stroke-width="2"/>',
  tools:'<path d="M14 4l6 6-3 3-6-6zM12 8L4 20M5 4l4 4M4 9l5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  door:'<path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.4"/>'};
const KUZ_TALK={
  hello:['Witaj w kuźni! Uważaj na iskry.','O, jesteś! Mielerz dymi, palenisko gorące.','Przynieś drewno i rudę, a zrobimy z nich coś porządnego.'],
  broke:['Pusta sakiewka? W kuźni płaci się pracą, nie groszami.'],
  rich:['Grosze grosze, a stal trzeba wykuć własnymi rękami.'],
  idle:['Drewno do mielerza, ruda do dymarki. Tak to idzie od wieków.','Z żelaza zrobię proste kości. Na lepsze trzeba stali.','Węgiel drzewny pali się goręcej niż zwykłe drewno.','Dymarka lubi cierpliwych.','Toporek tępy? Wkrótce wykujemy lepsze.'],
  poke:['Hej! Nie pod młot!','Kowadło nie gryzie, ale młot owszem.','Chcesz spróbować? Kucie już niedługo.','Ostrożnie, żelazo jeszcze gorące.']
};
var KUZ={el:null,labels:{},T:{timer:0,hide:0,last:''}};
function kuzBuild(){
  if(KUZ.el)return;
  const el=document.createElement('div');el.id='kuz';el.hidden=true;
  el.innerHTML=`<div class="vp-bg"></div><div class="tv-img"><img alt="Kuźnia"><div class="tv-fx"></div></div><div class="tv-labels"></div>
   <div class="tv-top"><button type="button" class="tv-back" id="kuzBack">← Wioska</button><span class="tv-purse" id="kuzPurse"></span></div><div class="kz-inv" id="kuzInv"></div><div class="tv-name">Kuźnia</div>`;
  document.body.appendChild(el);KUZ.el=el;
  const fx=el.querySelector('.tv-fx');
  [[.10,.50,.14],[.14,.55,.1],[.38,.27,.05],[.76,.49,.07],[.5,.605,.06],[.06,.53,.08],[.2,.56,.06],[.12,.5,.3],[.6,.46,.04]].forEach(([x,y,s],i)=>{const g=document.createElement('i');g.className='tv-glow'+(i===8?' big':'');Object.assign(g.style,{left:x*100+'%',top:y*100+'%',width:s*100+'%'});g.style.animationDuration=(1.6+i%4*.4)+'s';g.style.animationDelay=(-i*.3)+'s';fx.appendChild(g)});
  const img=el.querySelector('.tv-img');
  for(const [k,sp] of Object.entries(KUZ_SPOTS)){const h=document.createElement('button');h.type='button';h.className='vp-hit';h.dataset.k=k;h.setAttribute('aria-label',sp.name);
    const [x0,y0,x1,y1]=sp.r;Object.assign(h.style,{left:x0*100+'%',top:y0*100+'%',width:(x1-x0)*100+'%',height:(y1-y0)*100+'%'});h.onclick=()=>kuzTap(k);img.appendChild(h);
    const b=document.createElement('button');b.type='button';b.className='vl pl';b.dataset.k=k;b.innerHTML=`<b><svg viewBox="0 0 24 24" aria-hidden="true">${KUZ_ICON[sp.icon]}</svg>${sp.name}</b><small>${sp.sub}</small>`;if(sp.cls)b.classList.add(sp.cls);b.onclick=()=>kuzTap(k);el.querySelector('.tv-labels').appendChild(b);KUZ.labels[k]=b}
  const poke=document.createElement('button');poke.type='button';poke.className='vp-hit';poke.setAttribute('aria-label','Zagadaj do kowala');Object.assign(poke.style,{left:'24%',top:'38%',width:'13%',height:'30%',zIndex:2});poke.onclick=()=>{kuzSay(kuzPick(KUZ_TALK.poke));kuzIdle()};img.appendChild(poke);
  $('#kuzBack').onclick=kuzHide;
  const im=el.querySelector('img');im.onload=kuzLayout;addEventListener('resize',()=>setTimeout(kuzLayout,120));
}
function kuzLayout(){
  if(!KUZ.el||KUZ.el.hidden)return;const W=innerWidth,H=innerHeight,ar=941/1672,box=KUZ.el.querySelector('.tv-img');
  let w,h;if(W/H<ar){w=W*1.03;h=w/ar;if(h>H*1.15){h=H*1.15;w=h*ar}}else{h=H;w=h*ar}
  const x=(W-w)/2,y=(H-h)*.5;Object.assign(box.style,{width:w+'px',height:h+'px',left:x+'px',top:y+'px'});
  for(const [k,b] of Object.entries(KUZ.labels)){const [ax,ay]=KUZ_SPOTS[k].a;let lx=x+ax*w,ly=y+ay*h;const bw=(b.offsetWidth||150)/2+6;lx=Math.max(bw,Math.min(W-bw,lx));ly=Math.max(70,Math.min(H-60,ly));b.style.left=lx+'px';b.style.top=ly+'px'}
  $('#kuzPurse').textContent=fmtGr(SAVE.gr);kuzInv();kuzSayPos();
}
function kuzInv(){const e=document.getElementById('kuzInv');if(e&&typeof fgStock==='function')e.innerHTML=fgStock()}
function kuzPick(l){let t;do{t=l[Math.floor(Math.random()*l.length)]}while(l.length>1&&t===KUZ.T.last);KUZ.T.last=t;return t}
function kuzSay(t,ms){if(!KUZ.el||KUZ.el.hidden)return;let b=KUZ.el.querySelector('.tv-say');if(!b){b=document.createElement('div');b.className='tv-say';b.setAttribute('role','status');KUZ.el.querySelector('.tv-labels').appendChild(b)}
  b.textContent=t;b.classList.remove('show');void b.offsetWidth;b.classList.add('show');kuzSayPos();try{if(sfxOk()){const t0=ac.currentTime;[0,.07,.14].forEach((d,i)=>pluck(65+[0,4,-1][i],t0+d,.12,1700,sfxG))}}catch(e){}
  clearTimeout(KUZ.T.hide);KUZ.T.hide=setTimeout(()=>b.classList.remove('show'),ms||4200)}
function kuzSayPos(){const b=KUZ.el&&KUZ.el.querySelector('.tv-say'),box=KUZ.el&&KUZ.el.querySelector('.tv-img');if(!b||!box)return;b.classList.add('small');const r=box.getBoundingClientRect(),W=innerWidth,x=r.left+r.width*.31,y=r.top+r.height*.392,bw=Math.min(150,W-24);b.style.maxWidth=bw+'px';const half=(b.offsetWidth||bw)/2,cx=Math.max(half+8,Math.min(W-half-8,x));b.style.left=cx+'px';b.style.top=y+'px';b.style.setProperty('--tail',(x-cx)+'px')}
function kuzIdle(){clearTimeout(KUZ.T.timer);KUZ.T.timer=setTimeout(()=>{if(KUZ.el&&!KUZ.el.hidden&&!document.querySelector('.ov.show'))kuzSay(kuzPick(KUZ_TALK.idle));if(KUZ.el&&!KUZ.el.hidden)kuzIdle()},8000+Math.random()*6000)}
function kuzOpen(){kuzBuild();{const n=typeof trNight==='function'&&trNight(),src=n?'v/kuznia-noc.jpg':'v/kuznia.jpg',im=KUZ.el.querySelector('img');if(!im.src.endsWith(src))im.src=src;KUZ.el.querySelector('.vp-bg').style.backgroundImage=`url(${src})`}KUZ.el.hidden=false;document.body.classList.add('inkuz');kuzLayout();requestAnimationFrame(kuzLayout);try{sfxUI()}catch(e){}
  const l=SAVE.gr<50&&Math.random()<.5?KUZ_TALK.broke:SAVE.gr>=1500&&Math.random()<.5?KUZ_TALK.rich:KUZ_TALK.hello;setTimeout(()=>kuzSay(kuzPick(l)),700);kuzIdle()}
function kuzHide(){if(!KUZ||!KUZ.el)return;clearTimeout(KUZ.T.timer);KUZ.el.hidden=true;document.body.classList.remove('inkuz')}
function kuzTap(k){try{sfxUI()}catch(e){}if(k==='door'){kuzHide();return}if(typeof forgeTap==='function')forgeTap(k)}
setInterval(()=>{if(KUZ.el&&!KUZ.el.hidden){$('#kuzPurse').textContent=fmtGr(SAVE.gr);kuzInv()}},1000);


