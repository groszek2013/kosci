/* ================= ZAJAZD: malowany ekran z gospodynią, rankingiem i listami ================= */
const INN_SPOTS={
  room:{r:[.24,.57,.77,.82],a:[.5,.585],icon:'dice',name:'Gra ze znajomym',sub:'Online, kod lub link'},
  rank:{r:[.02,.18,.24,.5],a:[.13,.512],icon:'board',name:'Ranking',sub:'',cls:'sm'},
  fr:{r:[.82,.27,.97,.42],a:[.86,.215],icon:'mail',name:'Znajomi',sub:'Listy i zaproszenia'},
  door:{r:[.91,.15,1,1],a:[.83,.9],icon:'door',name:'Wróć do wioski',sub:'Drzwi na trakt'}
};
const INN_ICON={
  dice:'<rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="8" r="1.6" fill="currentColor"/><circle cx="16" cy="16" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
  board:'<path d="M7 3h10v5a5 5 0 0 1-10 0zM7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6" fill="none" stroke="currentColor" stroke-width="2"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="2"/>',
  door:'<path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.4"/>'};
const INN_TALK={
  hello:['Witaj w zajeździe „Pod Wędrowcem”! Mamy gości z całego królestwa.','O, podróżny! Siadaj, stół do kości wolny.','Wejdź, wejdź! Listy dla ciebie mogą czekać w przegródce.'],
  broke:['Bez groszy też zagrasz ze znajomym. Bez zakładu.'],
  rich:['Taka sakiewka? Znajdziesz tu godnych przeciwników.'],
  idle:['Na tablicy wiszą imiona najlepszych graczy. Może i twoje tam zawiśnie?','Ten najemnik przegrał wczoraj konia w kości.','Pielgrzym mówi, że kości to grzech. Ale sam gra co wieczór.','Stół przy drzwiach czeka na dwóch graczy. Zaproś kogoś!','Gołębie przyniosły dziś sporo listów.'],
  poke:['Ojej! Przestraszyłeś mnie, waćpanie.','Szukasz listów? Są w przegródce za mną.','Może kufelek na rozgrzewkę?','Zaproś przyjaciela, stół już nakryty.']
};
var INN={el:null,labels:{},T:{timer:0,hide:0,last:''}};
function innBuild(){
  if(INN.el)return;
  const el=document.createElement('div');el.id='inn';el.hidden=true;
  el.innerHTML=`<div class="vp-bg"></div><div class="tv-img"><img alt="Zajazd"><div class="tv-fx"></div></div><div class="tv-labels"></div>
   <div class="tv-top"><button type="button" class="tv-back" id="innBack">← Wioska</button><span class="tv-purse" id="innPurse"></span></div><div class="tv-name">Zajazd „Pod Wędrowcem”</div>`;
  document.body.appendChild(el);INN.el=el;
  const fx=el.querySelector('.tv-fx');
  [[.35,.205,.06],[.415,.185,.06],[.555,.185,.06],[.63,.205,.06],[.274,.275,.1],[.368,.29,.07],[.8,.345,.08],[.758,.47,.07],[.58,.4,.3]].forEach(([x,y,s],i)=>{const g=document.createElement('i');g.className='tv-glow'+(i===8?' big':'');Object.assign(g.style,{left:x*100+'%',top:y*100+'%',width:s*100+'%'});g.style.animationDuration=(1.6+i%4*.4)+'s';g.style.animationDelay=(-i*.3)+'s';fx.appendChild(g)});
  const img=el.querySelector('.tv-img');
  for(const [k,sp] of Object.entries(INN_SPOTS)){const h=document.createElement('button');h.type='button';h.className='vp-hit';h.dataset.k=k;h.setAttribute('aria-label',sp.name);
    const [x0,y0,x1,y1]=sp.r;Object.assign(h.style,{left:x0*100+'%',top:y0*100+'%',width:(x1-x0)*100+'%',height:(y1-y0)*100+'%'});h.onclick=()=>innTap(k);img.appendChild(h);
    const b=document.createElement('button');b.type='button';b.className='vl pl';b.dataset.k=k;b.innerHTML=`<b><svg viewBox="0 0 24 24" aria-hidden="true">${INN_ICON[sp.icon]}</svg>${sp.name}</b><small>${sp.sub}</small>`;if(sp.cls)b.classList.add(sp.cls);b.onclick=()=>innTap(k);el.querySelector('.tv-labels').appendChild(b);INN.labels[k]=b}
  const poke=document.createElement('button');poke.type='button';poke.className='vp-hit';poke.setAttribute('aria-label','Zagadaj do gospodyni');Object.assign(poke.style,{left:'84%',top:'36.5%',width:'9%',height:'6.5%',zIndex:2});poke.onclick=()=>{innSay(innPick(INN_TALK.poke));innIdle()};img.appendChild(poke);
  $('#innBack').onclick=innHide;
  const im=el.querySelector('img');im.onload=innLayout;im.src='v/zajazd.jpg';addEventListener('resize',()=>setTimeout(innLayout,120));
}
function innLayout(){
  if(!INN.el||INN.el.hidden)return;const W=innerWidth,H=innerHeight,ar=941/1672,box=INN.el.querySelector('.tv-img');
  let w,h;if(W/H<ar){w=W*1.03;h=w/ar;if(h>H*1.15){h=H*1.15;w=h*ar}}else{h=H;w=h*ar}
  const x=(W-w)/2,y=(H-h)*.5;Object.assign(box.style,{width:w+'px',height:h+'px',left:x+'px',top:y+'px'});
  for(const [k,b] of Object.entries(INN.labels)){const [ax,ay]=INN_SPOTS[k].a;let lx=x+ax*w,ly=y+ay*h;const bw=(b.offsetWidth||150)/2+6;lx=Math.max(bw,Math.min(W-bw,lx));ly=Math.max(70,Math.min(H-60,ly));b.style.left=lx+'px';b.style.top=ly+'px'}
  $('#innPurse').textContent=fmtGr(SAVE.gr);innSayPos();
}
function innPick(l){let t;do{t=l[Math.floor(Math.random()*l.length)]}while(l.length>1&&t===INN.T.last);INN.T.last=t;return t}
function innSay(t,ms){if(!INN.el||INN.el.hidden)return;let b=INN.el.querySelector('.tv-say');if(!b){b=document.createElement('div');b.className='tv-say';b.setAttribute('role','status');INN.el.querySelector('.tv-labels').appendChild(b)}
  b.textContent=t;b.classList.remove('show');void b.offsetWidth;b.classList.add('show');innSayPos();try{if(sfxOk()){const t0=ac.currentTime;[0,.07,.14].forEach((d,i)=>pluck(65+[0,4,-1][i],t0+d,.12,1700,sfxG))}}catch(e){}
  clearTimeout(INN.T.hide);INN.T.hide=setTimeout(()=>b.classList.remove('show'),ms||4200)}
function innSayPos(){const b=INN.el&&INN.el.querySelector('.tv-say'),box=INN.el&&INN.el.querySelector('.tv-img');if(!b||!box)return;b.classList.add('small');const r=box.getBoundingClientRect(),W=innerWidth,x=r.left+r.width*.88,y=r.top+r.height*.365,bw=Math.min(150,W-24);b.style.maxWidth=bw+'px';const half=(b.offsetWidth||bw)/2,cx=Math.max(half+8,Math.min(W-half-8,x));b.style.left=cx+'px';b.style.top=y+'px';b.style.setProperty('--tail',(x-cx)+'px')}
function innIdle(){clearTimeout(INN.T.timer);INN.T.timer=setTimeout(()=>{if(INN.el&&!INN.el.hidden&&!document.querySelector('.ov.show'))innSay(innPick(INN_TALK.idle));if(INN.el&&!INN.el.hidden)innIdle()},8000+Math.random()*6000)}
function innOpen(){innBuild();INN.el.hidden=false;document.body.classList.add('ininn');innLayout();requestAnimationFrame(innLayout);try{sfxUI()}catch(e){}
  const l=SAVE.gr<20&&Math.random()<.5?INN_TALK.broke:SAVE.gr>=1500&&Math.random()<.5?INN_TALK.rich:INN_TALK.hello;setTimeout(()=>innSay(innPick(l)),700);innIdle()}
function innHide(){if(!INN||!INN.el)return;clearTimeout(INN.T.timer);INN.el.hidden=true;document.body.classList.remove('ininn')}
function innTap(k){try{sfxUI()}catch(e){}if(k==='door'){innHide();return}if(k==='room'){const b=$('#playRoom');if(b.disabled){toast('Zaloguj się i wybierz nick, żeby grać online.');return}b.click();return}$(k==='rank'?'#rankBtn':'#friendsBtn').click()}
setInterval(()=>{if(INN.el&&!INN.el.hidden)$('#innPurse').textContent=fmtGr(SAVE.gr)},1000);


setInterval(()=>{if(!INN.el||INN.el.hidden)return;const fb=$('#frBadge'),b=INN.labels.fr;if(b)b.classList.toggle('hot',!!(fb&&!fb.hidden))},1500);

/* pięć pergaminów na tablicy: najlepsi gracze online */
function innShort(n){n=String(n).trim();if(n.length<=9)return n;const w=n.split(/\s+/)[0];return w.length<=9?w:w.slice(0,7)+'.'}
var INN_TOP={t:0,rows:null};
async function innTopLoad(){
  if(Date.now()-INN_TOP.t<60000&&INN_TOP.rows)return;INN_TOP.t=Date.now();
  try{if(typeof fbDb==='undefined'||!fbDb)throw 0;
    const v=(await fbDb.ref('pub').orderByChild('onWins').limitToLast(30).once('value')).val()||{};
    if(USER&&NICK&&typeof pubData==='function')v[USER.uid]=Object.assign({},v[USER.uid]||{},pubData());
    INN_TOP.rows=Object.entries(v).map(([u,d])=>({u,nick:d.nick||'?',w:d.onWins||0,g:d.onGames||0})).filter(r=>r.g>0).sort((a,b)=>b.w-a.w||a.g-b.g).slice(0,5);
  }catch(e){INN_TOP.rows=INN_TOP.rows||[]}
  innTopDraw()}
function innFit(e){const b=e.querySelector('b');if(!b)return;let f=3.3;b.style.setProperty('--fs',f);while(f>1.5&&(b.scrollWidth>e.clientWidth+.5||e.scrollHeight>e.clientHeight+.5)){f-=.1;b.style.setProperty('--fs',f.toFixed(2))}}
try{document.fonts&&document.fonts.ready.then(()=>{if(INN.el)INN.el.querySelectorAll('.in-p').forEach(innFit)})}catch(e){}
function innTopDraw(){
  if(!INN.el)return;const R=INN_TOP.rows||[],me=USER&&USER.uid;
  INN.el.querySelectorAll('.in-p').forEach((e,i)=>{const r=R[i];e.classList.toggle('me',!!(r&&r.u===me));
    e.innerHTML=r?`<b>${i+1}. ${esc(innShort(r.nick))}</b><i>${r.w} wygr.</i>`:`<b>${i+1}. ${INN_TOP.rows?'—':'…'}</b>`;innFit(e)})}
(function(){const _b=innBuild,_o=innOpen,_l=innLayout;
  innBuild=function(){const had=INN.el;_b();if(!had&&INN.el){const pg=document.createElement('div');pg.className='hl-sheets';
    pg.innerHTML=[[.1291,.2949,8.5],[.1297,.3331,4.5],[.1302,.3696,1.5],[.1334,.4055,-1.5],[.1344,.4426,-4.5]].map(([x,y,r])=>`<span class="in-p" style="left:${x*100}%;top:${y*100}%;transform:translate(-50%,-50%) rotate(${r}deg)"></span>`).join('');INN.el.querySelector('.tv-img').appendChild(pg);innTopDraw()}};
  innOpen=function(){_o();innTopLoad()};
  innLayout=function(){_l();const box=INN.el&&INN.el.querySelector('.tv-img');if(box){box.style.setProperty('--u',(box.offsetWidth/100)+'px');INN.el.querySelectorAll('.in-p').forEach(innFit)}}})();
setInterval(()=>{if(INN.el&&!INN.el.hidden)innTopLoad()},20000);
