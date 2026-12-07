/* ================= MIKOŁAJKI 2026 =================
   6 grudnia: prezent na tablicy (300 gr + wzór kości „Mikołajkowy”, którego nie ma w sklepie).
   5–7 grudnia: śnieg w wiosce i przy tablicy, herold ogłasza prezenty.
   Podgląd tylko pod linkiem z ?mikolaj=podglad: wszystko widać i prezent da się otworzyć, ale nic się nie zapisuje. */
const XMAS={eve:'2026-12-05',eveHour:18,open:['2026-12-06','2026-12-07'],from:'2026-12-05',to:'2026-12-07',gift:300,skin:'xmas',flag:'xmas2026'};
const XPREV=/[?&]mikolaj=podglad\b/.test(location.search);
let XPREV_OPENED=false;
function xmasToday(){const p=tWawParts(tNow());return `${p.y}-${String(p.m).padStart(2,'0')}-${String(p.d).padStart(2,'0')}`}
const xmasSnow=()=>XPREV||(xmasToday()>=XMAS.from&&xmasToday()<=XMAS.to);
const xmasClaimed=()=>!!(SAVE.gifts&&SAVE.gifts[XMAS.flag]);
function xmasPhase(){if(XPREV)return 'open';const d=xmasToday();if(XMAS.open.includes(d))return 'open';if(d===XMAS.eve&&tWawParts(tNow()).h>=XMAS.eveHour)return 'eve';return ''}
function xmasGiftAvail(){if(XPREV)return !XPREV_OPENED;return xmasPhase()==='open'&&!xmasClaimed()}
const xmasEve=()=>!XPREV&&xmasPhase()==='eve'&&!xmasClaimed();

/* --- herold i tablica --- */
const _xHeraldText=heraldText;
{const _hO=heraldText;heraldText=function(){{const t=_hO();if(HER_KEY.startsWith('delay:')||HER_KEY.startsWith('c:'))return t}return _hX()}}
function _hX(){if(!XPREV&&xmasGiftAvail()){const d=xmasToday(),p=tWawParts(tNow());if(d==='2026-12-07'||(d==='2026-12-06'&&(p.h>23||(p.h===23&&p.mi>=40)))){HER_KEY=XMAS.flag+(d==='2026-12-07'?'-dzis':'-jutro');return d==='2026-12-07'?'Ostatni dzień! Prezent od Mikołaja czeka na tablicy ogłoszeń tylko dziś, do północy.':'Nie odebrałeś prezentu od Mikołaja? Czeka na tablicy ogłoszeń jeszcze jutro, 7 grudnia, przez cały dzień!'}}if(xmasEve()){HER_KEY=XMAS.flag+'-wigilia';return 'Wieść z karczmy: tej nocy przybędzie Mikołaj! Jutro prezenty na tablicy, a o 20:00 turniej o dzwonki Mikołaja.'}if(xmasGiftAvail()){HER_KEY=XMAS.flag+(XPREV?'-podglad':'');return 'Mikołaj zostawił prezenty na tablicy ogłoszeń!'+((typeof trophyDay==='function'&&trophyDay(Date.now())===TROPHY_XMAS_DAY)?` A dziś o ${typeof TS_!=='undefined'&&TS_.T?tHM(TS_.T):'20:00'} turniej mikołajkowy: najlepsza trójka dostanie dzwonki Mikołaja.`:' Zajrzyj tam po swój.')}return _xHeraldText()};
const _xBoardNotes=boardNotes;
boardNotes=function(){let a=_xBoardNotes();if(xmasEve()){a=a.filter(n=>n.k!=='her');a.unshift({k:'giftlock',wide:1,t:'Prezent od Mikołaja',b:'Mikołaj już tu był! Prezent otworzysz jutro, 6 grudnia.',seal:'Jutro',tilt:1.2,gift:1})}if(xmasGiftAvail()){a=a.filter(n=>n.k!=='her');a.unshift({k:'gift',wide:1,t:'Prezent od Mikołaja',b:XPREV?'Podgląd: otwórz i zobacz, co dostaną gracze.':'Coś tu na Ciebie czeka. Otwórz!',seal:'Otwórz',tilt:1.2,gift:1})}return a};
const _xBoardTap=boardTap;
boardTap=function(k){if(k==='gift'){giftOpen();return}if(k==='giftlock'){toast('Cierpliwości! Prezent otworzysz 6 grudnia.');const n=document.querySelector('.bd-note[data-k=giftlock]');if(n){n.classList.remove('shake');void n.offsetWidth;n.classList.add('shake')}return}_xBoardTap(k)};

/* --- śnieg --- */
function xmasSnowBuild(){
  if(!xmasSnow()||document.getElementById('snow'))return;
  const s=document.createElement('div');s.id='snow';s.setAttribute('aria-hidden','true');const n=SAVE.lowgfx?28:60;
  for(let i=0;i<n;i++){const f=document.createElement('i');const z=Math.random();f.style.left=(Math.random()*100)+'%';f.style.setProperty('--d',(7+Math.random()*9)+'s');f.style.setProperty('--x',((Math.random()-.5)*80)+'px');
    f.style.setProperty('--s',(2+z*4)+'px');f.style.opacity=(.35+z*.6).toFixed(2);f.style.animationDelay=(-Math.random()*16)+'s';s.appendChild(f)}
  document.body.appendChild(s);
}

/* --- prezent --- */
function giftOpen(){
  if(!xmasGiftAvail())return;
  let ov=document.getElementById('giftOv');if(ov)ov.remove();
  ov=document.createElement('div');ov.id='giftOv';
  ov.innerHTML=`<div class="gf-stage"><button type="button" class="gf-box" aria-label="Otwórz prezent"><span class="gf-glow"></span><span class="gf-body"></span><span class="gf-lid"><i class="gf-bow l"></i><i class="gf-bow r"></i><i class="gf-knot"></i></span></button>
    <p class="gf-hint">Stuknij prezent, żeby go otworzyć</p></div>
    <div class="gf-fx"></div>
    <div class="gf-card" hidden><h2>Wesołych Mikołajek!</h2><p class="gf-sub">Mikołaj zostawił dla Ciebie:</p>
      <div class="gf-item"><span class="gf-coin"></span><b>+${fmtGr(XMAS.gift)}</b></div>
      <div class="gf-item"><span class="gf-dice">${[5,3,1].map(v=>`<i class="gf-die" data-v="${v}">${Array.from({length:v},()=>'<u></u>').join('')}</i>`).join('')}</span><b>Wzór kości „Mikołajkowy”</b></div>
      <p class="gf-note">${XPREV?'To tylko podgląd: nic nie zostało zapisane. Prawdziwy prezent gracze odbiorą 6 grudnia.':'Tego wzoru nie kupisz w sklepie. Założysz go w Skrzyni w swojej chacie.'}</p>
      <div class="gf-btns">${XPREV?'<button type="button" class="btn s gf-try">Wypróbuj kości w grze</button>':'<button type="button" class="btn s gf-wear">Załóż od razu</button>'}<button type="button" class="btn p gf-close">Dzięki, Mikołaju!</button></div></div>`;
  document.body.appendChild(ov);
  const box=ov.querySelector('.gf-box');let opened=false;
  box.onclick=()=>{if(opened)return;opened=true;box.classList.add('open');ov.querySelector('.gf-hint').hidden=true;try{sfxHot()}catch(e){}try{vibe(40)}catch(e){}
    giftBurst(ov.querySelector('.gf-fx'));setTimeout(()=>{try{coinSfx(10)}catch(e){}},350);
    if(!XPREV){SAVE.gifts=SAVE.gifts||{};SAVE.gifts[XMAS.flag]=1;SAVE.gr+=XMAS.gift;SAVE.owned.skin=SAVE.owned.skin||{};SAVE.owned.skin[XMAS.skin]=1;saveGame();try{checkAch()}catch(e){}walletRender()}
    else XPREV_OPENED=true;
    setTimeout(()=>{ov.querySelector('.gf-stage').classList.add('done');ov.querySelector('.gf-card').hidden=false;try{sfxWin()}catch(e){}},1100)};
  const close=()=>{ov.remove();try{boardRender();vBadges()}catch(e){}};
  ov.querySelector('.gf-close').onclick=close;
  const tr=ov.querySelector('.gf-try');if(tr)tr.onclick=()=>{XSKIN_TRY=XMAS.skin;ov.remove();try{boardClose()}catch(e){}PENDING.stake=0;startMode('ai');toast('Podgląd: grasz kośćmi „Mikołajkowymi”. Nic nie zostaje zapisane.')};
  const w=ov.querySelector('.gf-wear');if(w)w.onclick=()=>{SAVE.skin=XMAS.skin;saveGame();try{applySetFor(0)}catch(e){}toast('Założono wzór „Mikołajkowy”.');close()};
}
function giftBurst(fx){
  for(let i=0;i<26;i++){const c=document.createElement('i');c.className=i%3?'gf-spark':'gf-flycoin';const a=-Math.PI/2+(Math.random()-.5)*2.2,r=120+Math.random()*170;
    c.style.setProperty('--tx',Math.cos(a)*r+'px');c.style.setProperty('--ty',Math.sin(a)*r+'px');c.style.setProperty('--rot',(Math.random()*720-360)+'deg');c.style.animationDelay=(Math.random()*.25)+'s';fx.appendChild(c)}
}
xmasSnowBuild();
if(XPREV)setTimeout(()=>toast('Tryb podglądu Mikołajek: widzisz to tylko Ty.'),2500);
/* 2.33: stały pasek we wsi dla tych, którzy nie odebrali prezentu (sam herold znikał po 7 s) */
(function(){const b=document.createElement('button');b.type='button';b.id='xgBan';b.hidden=true;
  b.innerHTML='<i class="xg-box"></i><span><b>Prezent od Mikołaja czeka!</b><small></small></span>';b.onclick=()=>{try{giftOpen()}catch(e){}};document.body.appendChild(b);
  const st=document.createElement('style');st.textContent=`#xgBan{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 150px);white-space:nowrap;z-index:6;display:flex;align-items:center;gap:10px;max-width:92vw;padding:8px 14px 8px 10px;border-radius:14px;border:2px solid #ffd77a;background:linear-gradient(160deg,#b81f22,#5e0b0e);color:#fff6e0;text-align:left;box-shadow:0 4px 14px #000a,0 0 18px #ffd77a55;cursor:pointer;animation:xgPulse 2s ease-in-out infinite}
   #xgBan[hidden],body:not(.vil) #xgBan,body.intav #xgBan,body.inboard #xgBan{display:none}#xgBan b{display:block;font:800 15px "Alegreya Sans"}#xgBan small{display:block;font:600 12px "Alegreya Sans";color:#ffe3b0}
   #xgBan .xg-box{position:relative;flex:none;width:30px;height:26px;margin-top:4px;border-radius:4px;background:linear-gradient(90deg,#c8202a 0 40%,#ffd77a 40% 60%,#c8202a 60%);box-shadow:inset 0 -3px 0 #0003}#xgBan .xg-box::before{content:"";position:absolute;left:-3px;right:-3px;top:-7px;height:8px;border-radius:3px;background:linear-gradient(90deg,#e5473f 0 40%,#ffd77a 40% 60%,#e5473f 60%)}
   @keyframes xgPulse{50%{box-shadow:0 4px 14px #000a,0 0 28px #ffd77aaa}}`;document.head.appendChild(st);
  const up=()=>{try{const on=xmasGiftAvail()&&!XPREV&&!document.querySelector('.ov.show');b.hidden=!on;if(on)b.querySelector('small').textContent=xmasToday()===XMAS.open[XMAS.open.length-1]?'Ostatni dzień! Odbierz do północy.':'Stuknij, żeby otworzyć.'}catch(e){}};
  setInterval(up,1500);setTimeout(up,500)})();
