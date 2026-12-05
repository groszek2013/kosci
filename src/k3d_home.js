/* ================= TWOJA CHATA: malowane wnętrze z kotem ================= */
const HOM_SPOTS={
  chest:{r:[.12,.59,.77,.87],a:[.3,.962],icon:'chest',name:'Skrzynia',sub:'Kości, plansze i stoły'},
  desk:{r:[.04,.47,.40,.6],a:[.2,.6],icon:'quill',name:'Konto',sub:'Logowanie i nick'},
  shelf:{r:[.62,.22,.97,.36],a:[.8,.2],icon:'gear',name:'Ustawienia',sub:'Dźwięk, język, gra'},
  door:{r:[.93,.12,1,1],a:[.8,.962],icon:'door',name:'Wróć do wioski',sub:'Drzwi na podwórze'}
};
const HOM_ICON={
  chest:'<path d="M3 10h18v10H3zM3 10a9 4 0 0 1 18 0M3 14h18M11 13h2v3h-2z" fill="none" stroke="currentColor" stroke-width="2"/>',
  quill:'<path d="M20 3C12 4 7 9 5 19l2 1c1-3 3-5 6-6l-2-2c3 0 6-2 7-4l-2-1c2-1 3-2 4-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  gear:'<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="2"/>',
  door:'<path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.4"/>'};
const HOM_TALK={
  hello:['Mrrr… Wróciłeś! Miska pusta, tak tylko mówię.','Miau! Pilnowałem skrzyni cały dzień.','Mrau. Ogień się pali, kości czekają.'],
  broke:['Pusta sakiewka? Mrr… Karczmarz zagra i bez zakładu.'],
  rich:['Tyle groszy… Może kupisz mi rybę na Targu?'],
  idle:['Mrrr… W skrzyni są twoje kości. Nie ruszałem. Prawie.','Miau. Ktoś stukał w nocy do drzwi. To był wiatr.','Mrau… Kociołek pachnie kapustą. Znowu.','Zajrzyj do skrzyni, może założysz nowe kości.','Mrrr… Klepsydra na półce zawsze się spieszy.'],
  poke:['Mrrau! Nie drap za uchem… dobra, drap.','Miau? Śniłem o szóstkach.','Mrrr… Ciepło tu przy ogniu.','Prrr… Jeszcze pięć minut drzemki.']
};
var HOM={el:null,labels:{},T:{timer:0,hide:0,last:''}};
function homBuild(){
  if(HOM.el)return;
  const el=document.createElement('div');el.id='home';el.hidden=true;
  el.innerHTML=`<div class="vp-bg"></div><div class="tv-img"><img alt="Twoja chata"><div class="tv-fx"></div></div><div class="tv-labels"></div>
   <div class="tv-top"><button type="button" class="tv-back" id="homBack">← Wioska</button><span class="tv-purse" id="homPurse"></span></div><div class="tv-name">Twoja chata</div>`;
  document.body.appendChild(el);HOM.el=el;
  const fx=el.querySelector('.tv-fx');
  [[.165,.2,.08],[.22,.42,.06],[.835,.27,.05],[.43,.425,.12],[.47,.4,.08],[.385,.43,.08],[.27,.39,.05],[.5,.37,.07],[.42,.41,.3]].forEach(([x,y,s],i)=>{const g=document.createElement('i');g.className='tv-glow'+(i===8?' big':'');Object.assign(g.style,{left:x*100+'%',top:y*100+'%',width:s*100+'%'});g.style.animationDuration=(1.6+i%4*.4)+'s';g.style.animationDelay=(-i*.3)+'s';fx.appendChild(g)});
  const img=el.querySelector('.tv-img');
  for(const [k,sp] of Object.entries(HOM_SPOTS)){const h=document.createElement('button');h.type='button';h.className='vp-hit';h.dataset.k=k;h.setAttribute('aria-label',sp.name);
    const [x0,y0,x1,y1]=sp.r;Object.assign(h.style,{left:x0*100+'%',top:y0*100+'%',width:(x1-x0)*100+'%',height:(y1-y0)*100+'%'});h.onclick=()=>homTap(k);img.appendChild(h);
    const b=document.createElement('button');b.type='button';b.className='vl pl';b.dataset.k=k;b.innerHTML=`<b><svg viewBox="0 0 24 24" aria-hidden="true">${HOM_ICON[sp.icon]}</svg>${sp.name}</b><small>${sp.sub}</small>`;if(sp.cls)b.classList.add(sp.cls);b.onclick=()=>homTap(k);el.querySelector('.tv-labels').appendChild(b);HOM.labels[k]=b}
  const poke=document.createElement('button');poke.type='button';poke.className='vp-hit';poke.setAttribute('aria-label','Pogłaszcz kota');Object.assign(poke.style,{left:'73%',top:'41%',width:'17%',height:'7%',zIndex:2});poke.onclick=()=>{homSay(homPick(HOM_TALK.poke));homIdle()};img.appendChild(poke);
  $('#homBack').onclick=homHide;
  const im=el.querySelector('img');im.onload=homLayout;im.src='v/chata.jpg';addEventListener('resize',()=>setTimeout(homLayout,120));
}
function homLayout(){
  if(!HOM.el||HOM.el.hidden)return;const W=innerWidth,H=innerHeight,ar=941/1672,box=HOM.el.querySelector('.tv-img');
  let w,h;if(W/H<ar){w=W*1.03;h=w/ar;if(h>H*1.15){h=H*1.15;w=h*ar}}else{h=H;w=h*ar}
  const x=(W-w)/2,y=(H-h)*.5;Object.assign(box.style,{width:w+'px',height:h+'px',left:x+'px',top:y+'px'});
  for(const [k,b] of Object.entries(HOM.labels)){const [ax,ay]=HOM_SPOTS[k].a;let lx=x+ax*w,ly=y+ay*h;const bw=(b.offsetWidth||150)/2+6;lx=Math.max(bw,Math.min(W-bw,lx));ly=Math.max(70,Math.min(H-60,ly));b.style.left=lx+'px';b.style.top=ly+'px'}
  $('#homPurse').textContent=fmtGr(SAVE.gr);homSayPos();
}
function homPick(l){let t;do{t=l[Math.floor(Math.random()*l.length)]}while(l.length>1&&t===HOM.T.last);HOM.T.last=t;return t}
function homSay(t,ms){if(!HOM.el||HOM.el.hidden)return;let b=HOM.el.querySelector('.tv-say');if(!b){b=document.createElement('div');b.className='tv-say';b.setAttribute('role','status');HOM.el.querySelector('.tv-labels').appendChild(b)}
  b.textContent=t;b.classList.remove('show');void b.offsetWidth;b.classList.add('show');homSayPos();try{if(sfxOk()){const t0=ac.currentTime;[0,.07,.14].forEach((d,i)=>pluck(65+[0,4,-1][i],t0+d,.12,1700,sfxG))}}catch(e){}
  clearTimeout(HOM.T.hide);HOM.T.hide=setTimeout(()=>b.classList.remove('show'),ms||4200)}
function homSayPos(){const b=HOM.el&&HOM.el.querySelector('.tv-say'),box=HOM.el&&HOM.el.querySelector('.tv-img');if(!b||!box)return;b.classList.add('small');const r=box.getBoundingClientRect(),W=innerWidth,x=r.left+r.width*.82,y=r.top+r.height*.415,bw=Math.min(150,W-24);b.style.maxWidth=bw+'px';const half=(b.offsetWidth||bw)/2,cx=Math.max(half+8,Math.min(W-half-8,x));b.style.left=cx+'px';b.style.top=y+'px';b.style.setProperty('--tail',(x-cx)+'px')}
function homIdle(){clearTimeout(HOM.T.timer);HOM.T.timer=setTimeout(()=>{if(HOM.el&&!HOM.el.hidden&&!document.querySelector('.ov.show'))homSay(homPick(HOM_TALK.idle));if(HOM.el&&!HOM.el.hidden)homIdle()},8000+Math.random()*6000)}
function homOpen(){homBuild();HOM.el.hidden=false;document.body.classList.add('inhome');homLayout();requestAnimationFrame(homLayout);try{sfxUI()}catch(e){}
  const l=SAVE.gr<50&&Math.random()<.5?HOM_TALK.broke:SAVE.gr>=1500&&Math.random()<.5?HOM_TALK.rich:HOM_TALK.hello;setTimeout(()=>homSay(homPick(l)),700);homIdle()}
function homHide(){if(!HOM||!HOM.el)return;clearTimeout(HOM.T.timer);HOM.el.hidden=true;document.body.classList.remove('inhome')}
function homTap(k){try{sfxUI()}catch(e){}if(k==='door'){homHide();return}if(k==='desk'){homHide();openBuildingSheet('chata');return}$(k==='chest'?'#chestBtn':'#setBtnStart').click()}
setInterval(()=>{if(HOM.el&&!HOM.el.hidden)$('#homPurse').textContent=fmtGr(SAVE.gr)},1000);


