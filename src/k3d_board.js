/* ================= TABLICA OGŁOSZEŃ: drewniana tablica z przypiętymi kartkami =================
   Kartki: wieści herolda, nagroda dnia, pojedynek dnia, zadania, turniej. Każdą da się stuknąć osobno.
   Herold nie wisi już na górze wioski: nowa wieść pokazuje się na chwilę i ląduje na tablicy. */
var BOARD={el:null};
const BD_IMG={w:941,h:1672};
function boardBuild(){
  if(BOARD.el)return;
  const el=document.createElement('div');el.id='boardOv';el.hidden=true;
  el.innerHTML=`<div class="bd-bg"></div><div class="bd-img"><img alt="Tablica ogłoszeń" src="v/tablica.jpg"><div class="bd-sign">Tablica ogłoszeń</div><div class="bd-notes" id="bdNotes"></div></div>
    <button type="button" class="btn bd-back" id="bdBack">Wróć do wioski</button>`;
  document.body.appendChild(el);BOARD.el=el;
  $('#bdBack').onclick=boardClose;el.querySelector('img').onload=boardLayout;addEventListener('resize',()=>setTimeout(boardLayout,120));
}
function boardLayout(){
  if(!BOARD.el||BOARD.el.hidden)return;const W=innerWidth,H=innerHeight,ar=BD_IMG.w/BD_IMG.h,box=BOARD.el.querySelector('.bd-img');
  let w,h;if(W/H<ar){h=H;w=h*ar;if(w*.8>W){w=W/.8;h=w/ar}}else{h=H;w=h*ar}
  const x=(W-w)/2,y=Math.min(0,(H-h)*.5);Object.assign(box.style,{width:w+'px',height:h+'px',left:x+'px',top:y+'px'});box.style.setProperty('--u',(w/100)+'px');
}
const bdEsc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function boardNotes(){
  const out=[];
  // wieści herolda
  let her='';try{her=heraldText()}catch(e){}
  out.push({k:'her',wide:1,pin:'r',t:'Wieści herolda',b:her||'Herold nie ma dziś nowych wieści.',seal:heraldUnread()?'Nowe':'',tilt:-1});
  // nagroda dnia
  const ds=dailyState();out.push({k:'rew',pin:'g',t:'Nagroda dnia',b:ds.can?`Dzień ${ds.next}: czeka ${fmtGr(DAILY_REW[ds.next-1])}. Odbierz!`:'Odebrana. Wróć jutro po kolejną.',seal:ds.can?'Odbierz':'',tilt:2});
  // pojedynek dnia
  const dd=duelDone();out.push({k:'duel',pin:'b',t:'Pojedynek dnia',b:dd?`Twój wynik: ${SAVE.duel.score} pkt. Sprawdź innych.`:'Te same rzuty dla wszystkich. Kto zdobędzie najwięcej?',seal:dd?'':'Zagraj',tilt:-2});
  // zadania
  const Q=questFresh(),all=[...Q.tasks,...Q.wtasks],ready=all.filter(q=>q.p>=q.g&&!q.c).length,left=all.filter(q=>q.p<q.g).length;
  out.push({k:'q',pin:'r',t:'Zadania',b:ready?`Nagrody do odebrania: ${ready}.`:left?`Do zrobienia: ${left}. Za każde są grosze.`:'Wszystko zrobione. Nowe jutro.',seal:ready?String(ready):'',tilt:1.5});
  // turniej
  let tb='Co niedzielę o 20:00. Wpisowe 500 gr.';try{tWatch();if(TS_.T){tb=`${tWhen(TS_.T)}. Pula ${fmtGr(tPot(TS_.data))}.`+(tReg()?' Jesteś zapisany.':'')}}catch(e){}
  out.push({k:'tourn',pin:'g',t:'Turniej w karczmie',b:tb,seal:'',tilt:-.8});
  return out;
}
function boardRender(){
  const box=$('#bdNotes');if(!box)return;
  box.innerHTML=boardNotes().map(n=>`<div role="button" tabindex="0" class="bd-note${n.wide?' wide':''}${n.gift?' gift':''}" data-k="${n.k}" style="--r:${n.tilt}deg"><i class="bd-pin ${n.pin}"></i><b>${bdEsc(n.t)}</b><span>${bdEsc(n.b)}</span>${n.seal?`<em class="bd-seal">${bdEsc(n.seal)}</em>`:''}</div>`).join('');
  box.querySelectorAll('.bd-note').forEach(b=>{b.onclick=()=>boardTap(b.dataset.k);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();boardTap(b.dataset.k)}}});
}
function boardOpen(){boardBuild();BOARD.el.hidden=false;document.body.classList.add('inboard');boardLayout();boardRender();heraldMarkRead();try{sfxUI()}catch(e){}try{vBadges()}catch(e){}}
function boardClose(){if(typeof BOARD==='undefined'||!BOARD||!BOARD.el)return;BOARD.el.hidden=true;document.body.classList.remove('inboard');try{vBadges()}catch(e){}}
function questSection(sec){questRender();try{duelCard()}catch(e){}const o=$('#questOv');o.dataset.sec=sec;o.classList.add('show');o.querySelector('.sheet').scrollTop=0}
function boardTap(k){
  try{sfxUI()}catch(e){}
  if(k==='rew')questSection('rew');
  else if(k==='duel')questSection('duel');
  else if(k==='q')questSection('q');
  else if(k==='tourn'||k==='her')tOpen();
}
/* sekcje okna zadań, żeby kartka otwierała tylko swoją część */
(function(){const sh=$('#questOv .sheet');if(!sh)return;let cur='qs-duel';
  [...sh.children].forEach(c=>{if(c.id==='closeQuest'||c.classList.contains('xbar'))return;if(c.tagName==='H2')cur='qs-rew';if(c.classList.contains('qh'))cur='qs-q';if(c.classList.contains('duel'))cur='qs-duel';c.classList.add(cur)})})();
$('#questBtn').addEventListener('click',()=>{delete $('#questOv').dataset.sec});
$('#closeQuest').addEventListener('click',()=>{if(BOARD.el&&!BOARD.el.hidden)setTimeout(boardRender,50)});
setInterval(()=>{if(BOARD.el&&!BOARD.el.hidden)boardRender()},5000);
