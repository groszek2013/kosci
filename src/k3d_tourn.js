/* ================= TURNIEJ W KARCZMIE + HEROLD =================
   Co niedzielę o 20:00 (czas polski). 16 miejsc, wpisowe 500 gr.
   4 grupy po 4 (każdy z każdym, 3 rundy), zwycięzcy grup -> 2 półfinały -> finał.
   Puste miejsca i nieobecnych zastępują boty. Pula: 1. 60%, 2. 25%, półfinaliści po 7,5%.
   Rundy mają stały harmonogram (po 10 minut), więc wszystkie telefony wiedzą, co i kiedy się dzieje.
   Dane: tourn/{tid}/reg/{uid}, here/{uid}, draw, m/{mid}, live/{mid}. */
window.T_CALL_LIVE=1; // pakiet turniejowy (herold, czekanie, 3000 pkt) włączony w grze od 2.24
const T_LOBBY=window.__tLobby!=null?window.__tLobby:(window.KTEST||window.T_CALL_LIVE?3*60000:0); // poczekalnia: od godziny startu do losowania
var T_FEE=500;const T_BOTFEE=250,T_SEATS=16,T_ROUND=window.__tRound||10*60000,T_TARGET=window.__tTarget||3000;
/* T_FAST (na razie tylko test): runda kończy się, gdy wszystkie jej mecze mają wynik, i po T_GAP rusza następna (najpóźniej po T_ROUND jak dotąd);
   losowanie rozkłada żywych graczy po grupach jak najrówniej (A, C, B, D…), boty dopełniają */
var T_FAST=1;var T_GAP=30000; // 2.27: pakiet turniejowy w grze (Patryk „wrzucaj” 6.12)
const T_R5=[{k:'r1',n:'Grupy, runda 1'},{k:'r2',n:'Grupy, runda 2'},{k:'r3',n:'Grupy, runda 3'},{k:'sf',n:'Półfinały'},{k:'f',n:'Finał'}];
const T_R6=[T_R5[0],T_R5[1],T_R5[2],{k:'qf',n:'Ćwierćfinały'},T_R5[3],T_R5[4]];
const T_ROUNDS=T_R5.slice(); // v2 (T_FAST): z grupy wychodzą 2 osoby, ćwierćfinały na krzyż; format zapisany w draw.v, więc stare turnieje liczą się po staremu
const tIsV2=draw=>!!(draw&&draw.v===2);
function tRoundsFix(){const d=TS_.data&&TS_.data.draw,v2=d&&!d.cancelled?tIsV2(d):T_FAST,want=v2?T_R6:T_R5;if(T_ROUNDS.length!==want.length)T_ROUNDS.splice(0,99,...want)}
const T_BOTS=['Bartek','Kuno','Wacław','Zbyszko','Hanusz','Radek','Jarosz','Bogusz','Ottokar','Mikesz','Wit','Jaszko','Dobek','Sobek','Lutek','Marcin'];
const T_PAIRS=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
const TS_={tid:null,T:0,data:{},ref:null,off:null,beat:0,offset:0,shownRound:null,her:null,herOn:false};

/* ---------- czas (Europa/Warszawa) ---------- */
function tWawParts(t){const f=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Warsaw',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',weekday:'short',hourCycle:'h23'});
  const o={};f.formatToParts(new Date(t)).forEach(p=>o[p.type]=p.value);return {y:+o.year,m:+o.month,d:+o.day,h:+o.hour%24,mi:+o.minute,wd:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(o.weekday)}}
function tWawTs(y,m,d,h,mi){let t=Date.UTC(y,m-1,d,h,mi);for(let i=0;i<2;i++){const p=tWawParts(t);t-=Date.UTC(p.y,p.m-1,p.d,p.h,p.mi)-Date.UTC(y,m-1,d,h,mi)}return t}
const tNow=()=>Date.now()+(TS_.offset||0);
/* przesunięcia startu z powodów technicznych: 'RRRR-MM-DD':[godz,min] */
/* turnieje z łatwiejszymi botami (pierwszy turniej) */
var T_EASY={'2026-12-06':1};
var T_DELAY={'2026-12-06':[20,30]};
function tStartAt(y,m,d){const q=tWawParts(tWawTs(y,m,d,12,0)),k=`${q.y}-${String(q.m).padStart(2,'0')}-${String(q.d).padStart(2,'0')}`,hm=T_DELAY[k]||[20,0];return tWawTs(y,m,d,hm[0],hm[1])}
function tHM(T){const p=tWawParts(T);return `${p.h}:${String(p.mi).padStart(2,'0')}`}
/* turnieje dodatkowe (jednorazowe): T=0 znaczy „czeka na start”; start ustawiam na komendę Patryka */
var T_EXTRA={'szansa-2026-12-06':{T:window.KTEST&&window.__tSzansaT?window.__tSzansaT:tWawTs(2026,12,6,22,15),fee:0,prizes:[1000,500,300],name:'Turniej drugiej szansy',tr:'szansa',art:'hat',trName:'Czapka Mikołaja'},
  /* 2.33: specjalne świąteczne (Patryk): wpisowe 200, pula jak w niedzielę (60/25/15), karczma dokłada 100 za bota, trofeum + limitowana kość dla 1.–3. miejsca; zapisy 3 dni przed startem */
  'wigilia-2026-12-24':{T:window.KTEST&&window.__tExtraT&&window.__tExtraT.k==='wigilia'?window.__tExtraT.T:tWawTs(2026,12,24,18,0),fee:200,botfee:100,name:'Turniej wigilijny',tr:'wig',art:'tree',trName:'Choinka',die:'wigilia',reg:3*86400000},
  'sylwester-2026-12-31':{T:window.KTEST&&window.__tExtraT&&window.__tExtraT.k==='sylwester'?window.__tExtraT.T:tWawTs(2026,12,31,16,0),fee:200,botfee:100,name:'Turniej sylwestrowy',tr:'syl',art:'y2026',trName:'Statuetka „Sylwester 2026”',die:'fajerwerk',reg:3*86400000}};
/* limitowane kości z turniejów świątecznych (gift: nie ma ich w sklepie, w skrzyni widać tylko zdobyte) */
if(typeof SPECIAL!=='undefined')Object.assign(SPECIAL,{
  wigilia:{name:'Kość wigilijna',desc:'Limitowana, z Turnieju wigilijnego 2026. Jedynka i piątka wypadają częściej, trójka trochę częściej.',w:W6([1.45,1,1.2,1,1.45,1]),price:0,gift:1,c:['#4f9a5a','#1f5f2c','#0b2c14'],p:['#fff0a8','#c8962e'],
    paint:(g,v,R)=>{for(let i=0;i<26;i++){const x=R()*128,y=R()*128,r=.6+R()*1.6;g.fillStyle=`rgba(255,250,235,${.35+R()*.45})`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
      const sprig=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.strokeStyle='#0c3a18';g.lineWidth=2.4;g.beginPath();g.moveTo(0,0);g.lineTo(26,0);g.stroke();g.strokeStyle='#2f7a3c';g.lineWidth=1.4;for(let k=3;k<26;k+=3){g.beginPath();g.moveTo(k,0);g.lineTo(k+5,-5);g.moveTo(k,0);g.lineTo(k+5,5);g.stroke()}g.fillStyle='#c8202a';g.beginPath();g.arc(4,3,2.6,0,7);g.arc(8,-2,2.2,0,7);g.fill();g.restore()};
      sprig(8,8,Math.PI/4);sprig(120,120,-3*Math.PI/4);g.strokeStyle='#d8b04a';g.lineWidth=2;g.strokeRect(5,5,118,118)}},
  fajerwerk:{name:'Kość fajerwerkowa',desc:'Limitowana, z Turnieju sylwestrowego 2026. Szóstka i piątka wypadają dużo częściej, jedynka trochę częściej.',w:W6([1.2,1,1,1,1.5,1.75]),price:0,gift:1,c:['#2d3478','#151a4c','#050720'],p:['#fff6c8','#f0a020'],
    paint:(g,v,R)=>{for(let i=0;i<40;i++){g.fillStyle=`rgba(255,255,255,${.2+R()*.5})`;g.fillRect(R()*128,R()*128,1,1)}
      const cols=['#ff5a6a','#5ad0ff','#ffd04a','#9aff7a','#d27aff'];
      for(let b=0;b<3;b++){const cx=[22,106,30][b]+(R()-.5)*8,cy=[24,30,104][b]+(R()-.5)*8,c=cols[(v+b)%5],n=12,r=11+R()*5;g.strokeStyle=c;g.lineWidth=1.3;
        for(let k=0;k<n;k++){const a=k/n*6.283;g.globalAlpha=.85;g.beginPath();g.moveTo(cx+Math.cos(a)*3,cy+Math.sin(a)*3);g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.stroke();g.fillStyle=c;g.fillRect(cx+Math.cos(a)*(r+2)-1,cy+Math.sin(a)*(r+2)-1,2,2)}g.globalAlpha=1}}}
});
/* kalendarz niedziel (20 tygodni) – nazwy; trofea zwykłe (puchary), wyjątki w TROPHY_DAYS */
var T_NAMES={'2026-12-13':'Turniej śnieżynek','2026-12-20':'Turniej przedświąteczny','2026-12-27':'Turniej poświąteczny','2027-01-03':'Turniej noworoczny','2027-01-10':'Turniej zimowy','2027-01-17':'Turniej karczmarza',
  '2027-01-24':'Turniej kowali','2027-01-31':'Turniej górników','2027-02-07':'Turniej zapustny','2027-02-14':'Turniej walentynkowy','2027-02-21':'Turniej drwali','2027-02-28':'Turniej rybaków','2027-03-07':'Turniej pszczelarzy',
  '2027-03-14':'Turniej kupców','2027-03-21':'Turniej wiosenny','2027-03-28':'Turniej wielkanocny','2027-04-04':'Turniej rycerski','2027-04-11':'Turniej zbójników','2027-04-18':'Turniej mnichów','2027-04-25':'Wielki turniej karczmy'};
const tExPr=(e,D)=>{if(e.prizes)return `1. miejsce ${fmtGr(e.prizes[0])}, 2. miejsce ${fmtGr(e.prizes[1])}, 3. miejsce ${fmtGr(e.prizes[2])}`;const p=tPot(D||{},Object.keys(T_EXTRA).find(k=>T_EXTRA[k]===e));return `pula ${fmtGr(p)}: 1. miejsce ${fmtGr(Math.round(p*.6))}, 2. miejsce ${fmtGr(Math.round(p*.25))}, 3. miejsce ${fmtGr(Math.round(p*.15))}`};
const tExFee=e=>e.fee?`Wpisowe ${fmtGr(e.fee)}`:'Wpisowe za darmo';
const tExDie=e=>e.die&&typeof SPECIAL!=='undefined'&&SPECIAL[e.die]?SPECIAL[e.die].name:'';
const tDay=T=>{const q=tWawParts(T);return `${q.y}-${String(q.m).padStart(2,'0')}-${String(q.d).padStart(2,'0')}`};
const tDayTxt=T=>{const n=tNow();if(tDay(T)===tDay(n))return 'dziś';if(tDay(T)===tDay(n+86400000))return 'jutro';return new Date(T).toLocaleDateString('pl-PL',{timeZone:'Europe/Warsaw',weekday:'long',day:'numeric',month:'numeric'})};
function tCalendar(){const now=tNow(),L=[];for(const [d,n] of Object.entries(T_NAMES)){const [y,m,dd]=d.split('-').map(Number),T=tStartAt(y,m,dd);L.push({T,n,fee:500})}
  for(const [tid,e] of Object.entries(T_EXTRA))if(e.fee)L.push({T:e.T,n:e.name,fee:e.fee,ex:e});return L.filter(x=>x.T>now-3*3600000).sort((a,b)=>a.T-b.T)}
const tExtra=tid=>T_EXTRA[tid===undefined?TS_.tid:tid]||null;
const tFeeOf=tid=>{const e=T_EXTRA[tid];return e?e.fee:500};
function tDelayed(T){if(Object.values(T_EXTRA).some(e=>e.T===T))return false;const p=tWawParts(T);return p.h!==20||p.mi!==0}
function tCurrent(){
  if(window.__tOverride)return window.__tOverride;
  {const now=tNow();for(const [tid,e] of Object.entries(T_EXTRA).sort((a,b)=>(window.__tExtraT&&b[0].startsWith(window.__tExtraT.k+'-')?1:0)-(window.__tExtraT&&a[0].startsWith(window.__tExtraT.k+'-')?1:0)))if(e.T&&now<e.T+3*3600000&&e.T-now<(e.reg||12*3600000))return {tid,T:e.T}}
  const now=tNow(),p=tWawParts(now);let add=(7-p.wd)%7;
  let T=tStartAt(p.y,p.m,p.d+add);if(now>T+60*60000)T=tStartAt(p.y,p.m,p.d+add+7);
  const q=tWawParts(T);return {tid:`${q.y}-${String(q.m).padStart(2,'0')}-${String(q.d).padStart(2,'0')}`,T};
}
const tWhen=T=>new Date(T).toLocaleString('pl-PL',{weekday:'long',day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'});
const tLeft=ms=>{ms=Math.max(0,ms);const h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000);return h>=24?`${Math.floor(h/24)} d ${h%24} godz.`:h?`${h} godz. ${m} min`:`${m}:${String(s).padStart(2,'0')}`};

/* ---------- losowanie deterministyczne ---------- */
function tRng(seed){let h=SHA(seed),p=0;return ()=>{if(p>=56){h=SHA(h);p=0}const v=parseInt(h.substr(p,8),16)/4294967296;p+=8;return v}}
function tSim(seed){ // partia bot kontra bot, ta sama na każdym telefonie
  const r=tRng('sim:'+seed),sc=[0,0];let cur=0,guard=0;
  while(sc[0]<T_TARGET&&sc[1]<T_TARGET&&guard++<400){let turn=0,n=6;
    for(;;){const vals=Array.from({length:n},()=>1+Math.floor(r()*6)),op=options(vals);if(!op.length){turn=0;break}
      let best=op[0];for(const o of op){const lf=n-o.idx.length;if(o.score+(lf||6)*40>best.score+((n-best.idx.length)||6)*40)best=o}
      turn+=best.score;n-=best.idx.length;if(!n)n=6;if(sc[cur]+turn>=T_TARGET||turn>=350||(n<=2&&turn>=250))break}
    sc[cur]+=turn;cur=1-cur}
  return {w:sc[0]>=sc[1]?0:1,s:sc};
}
function tRoomCode(tid,mid){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',h=SHA('room:'+tid+':'+mid);let s='';for(let i=0;i<5;i++)s+=A[parseInt(h.substr(i*2,2),16)%32];return s}

/* ---------- struktura turnieju ---------- */
function tMatches(draw,M){ // lista meczów z graczami (sloty), o ile znani
  const out=[];
  for(let g=0;g<4;g++)T_PAIRS.forEach((pr,ri)=>pr.forEach(([a,b],j)=>out.push({mid:`g${g}r${ri+1}${'ab'[j]}`,round:ri,g,a:g*4+a,b:g*4+b})));
  const w=mid=>{const r=M[mid];if(!r)return null;const m=out.find(x=>x.mid===mid);return r.w===0?m.a:m.b};
  if(tIsV2(draw)){const t2=[0,1,2,3].map(g=>tGroupTop(draw,M,g)),X=(g,i)=>t2[g]?t2[g][i]:null;
    out.push({mid:'qf0',round:3,a:X(0,0),b:X(1,1)},{mid:'qf1',round:3,a:X(2,0),b:X(3,1)},{mid:'qf2',round:3,a:X(1,0),b:X(0,1)},{mid:'qf3',round:3,a:X(3,0),b:X(2,1)});
    out.push({mid:'sf0',round:4,a:w('qf0'),b:w('qf1')},{mid:'sf1',round:4,a:w('qf2'),b:w('qf3')});
    const l=mid=>{const r=M[mid];if(!r)return null;const m=out.find(x=>x.mid===mid);return r.w===0?m.b:m.a};
    out.push({mid:'f',round:5,a:w('sf0'),b:w('sf1')},{mid:'t3',round:5,a:l('sf0'),b:l('sf1')});return out}
  const gw=[0,1,2,3].map(g=>tGroupWinner(draw,M,g));
  out.push({mid:'sf0',round:3,a:gw[0],b:gw[1]},{mid:'sf1',round:3,a:gw[2],b:gw[3]});
  out.push({mid:'f',round:4,a:w('sf0'),b:w('sf1')});
  return out;
}
function tTable(draw,M,g){
  const rows=[0,1,2,3].map(i=>({slot:g*4+i,w:0,d:0,p:0}));
  T_PAIRS.forEach((pr,ri)=>pr.forEach(([a,b],j)=>{const r=M[`g${g}r${ri+1}${'ab'[j]}`];if(!r)return;const A=rows[a],B=rows[b];A.p++;B.p++;
    if(r.w===0)A.w++;else B.w++;const s=r.s||[0,0];A.d+=s[0]-s[1];B.d+=s[1]-s[0]}));
  return rows.sort((x,y)=>y.w-x.w||y.d-x.d||(SHA(draw.seed+x.slot)<SHA(draw.seed+y.slot)?-1:1));
}
function tGroupTop(draw,M,g){for(let ri=1;ri<=3;ri++)for(const j of 'ab')if(!M[`g${g}r${ri}${j}`])return null;const t=tTable(draw,M,g);return [t[0].slot,t[1].slot]}
function tGroupWinner(draw,M,g){for(let ri=1;ri<=3;ri++)for(const j of 'ab')if(!M[`g${g}r${ri}${j}`])return null;return tTable(draw,M,g)[0].slot}
const tSlot=(draw,i)=>i==null?null:draw.slots[i];
const tName=(draw,i)=>{const s=tSlot(draw,i);return !s?'?':s.bot?s.bot+' (bot)':s.nick};
const tIsBot=(draw,i)=>{const s=tSlot(draw,i);return !s||!!s.bot||!!s.fake}; // fake: gość próbnego turnieju (test), gra jak bot
const tMySlot=draw=>USER&&draw?draw.slots.findIndex(s=>s&&s.uid===USER.uid):-1;
/* pula: 500 gr od każdego zapisanego gracza + 250 gr od każdego bota (przed losowaniem zakładamy, że wolne miejsca zajmą boty) */
function tPot(D,tid){const ex=tExtra(tid);if(ex&&ex.prizes)return ex.prizes.reduce((a,b)=>a+b,0);const T_FEE=ex?ex.fee:500,T_BOTFEE=ex&&ex.botfee!=null?ex.botfee:250;const n=Object.keys(D.reg||{}).length,bots=D.draw&&D.draw.slots?D.draw.slots.filter(x=>x&&x.bot).length:Math.max(0,T_SEATS-n);return T_FEE*n+T_BOTFEE*bots}
/* początki rund 0..4 i koniec finału (indeks 5); w trybie T_FAST liczone z czasów wyników, więc każdy telefon wylicza to samo */
function tRS(T){const st=[T+T_LOBBY];const D=TS_.data||{},draw=D.draw;
  if(!T_FAST||!draw||draw.cancelled||T!==TS_.T){for(let i=1;i<=T_ROUNDS.length;i++)st.push(T+T_LOBBY+i*T_ROUND);return st}
  const M=D.m||{},ms=tMatches(draw,M);
  const NR=tIsV2(draw)?6:5;
  for(let ri=0;ri<NR;ri++){const dl=st[ri]+T_ROUND,rm=ms.filter(m=>m.round===ri);
    if(rm.length&&rm.every(m=>M[m.mid])){const t=Math.max(st[ri],...rm.map(m=>+M[m.mid].t||dl));st.push(Math.min(dl,t+T_GAP))}
    else st.push(dl)}
  return st}
function tRoundWin(T,ri){const st=tRS(T),L=st.length-1;return ri>=L?[st[L],st[L]]:[st[ri],st[ri]+T_ROUND]}
function tRoundDone(ri){const D=TS_.data||{},draw=D.draw;if(!draw||draw.cancelled)return false;const M=D.m||{},rm=tMatches(draw,M).filter(m=>m.round===ri);return rm.length>0&&rm.every(m=>M[m.mid])}
const tDone=D=>!!(D.m&&D.m.f&&(!tIsV2(D.draw)||D.m.t3)); // v2: koniec dopiero po finale i meczu o 3. miejsce
function tPhase(){const {T}=TS_,now=tNow(),D=TS_.data;if(D.draw&&D.draw.cancelled)return 'cancelled';if(!D.draw)return now<T+T_LOBBY?'reg':'lock';
  if(tDone(D))return 'over';const st=tRS(T),L=st.length-1;let ri=0;while(ri<L&&now>=st[ri+1])ri++;if(ri>=L)return 'over';return 'r'+ri}

/* ---------- Firebase ---------- */
function tWatch(){
  const c=tCurrent();if(!fbDb)return;
  if(TS_.tid===c.tid&&TS_.ref)return;
  if(TS_.off)TS_.off();TS_.tid=c.tid;TS_.T=c.T;T_FEE=tFeeOf(c.tid);TS_.data={};TS_.ref=fbDb.ref('tourn/'+c.tid);
  const on=s=>{TS_.data=s.val()||{};tAfterData()};TS_.ref.on('value',on);TS_.off=()=>TS_.ref.off('value',on);
  try{fbDb.ref('.info/serverTimeOffset').on('value',s=>{TS_.offset=+s.val()||0})}catch(e){}
  if(!TS_.herOn){TS_.herOn=true;try{fbDb.ref('herald').on('value',s=>{TS_.her=s.val();heraldRender()},()=>{})}catch(e){}}
}
const tReg=()=>USER&&TS_.data.reg&&TS_.data.reg[USER.uid];
async function tRegister(){
  if(!USER||!NICK){toast('Zaloguj się i wybierz nick, żeby zapisać się do turnieju.');return}
  if(tNow()>=TS_.T+T_LOBBY)return;const n=Object.keys(TS_.data.reg||{}).length;
  if(SAVE.gr<T_FEE){toast(`Wpisowe to ${fmtGr(T_FEE)}, a masz ${fmtGr(SAVE.gr)}.`);return}
  try{await TS_.ref.child('reg/'+USER.uid).set({nick:NICK,t:TS()});SAVE.gr-=T_FEE;SAVE.tourn=SAVE.tourn||{};SAVE.tourn[TS_.tid]={paid:1};stat('grBet',T_FEE);saveGame();walletRender();toast(T_FEE?`Zapisano do turnieju. Pobrano wpisowe ${fmtGr(T_FEE)}.`:'Zapisano do turnieju. Wpisowe za darmo.');if(n>=T_SEATS)toast('Chętnych jest więcej niż miejsc. Liczy się kolejność zapisów spośród obecnych o 20:00.')}
  catch(e){toast('Nie udało się zapisać: '+errTxt(e))}
}
async function tUnregister(){
  if(!tReg()||tNow()>=TS_.T+T_LOBBY)return;
  try{await TS_.ref.child('reg/'+USER.uid).remove();const st=SAVE.tourn&&SAVE.tourn[TS_.tid];if(st&&st.paid&&!st.back){SAVE.gr+=T_FEE;st.back=1;st.paid=0;saveGame();walletRender()}toast('Wypisano z turnieju. Wpisowe wróciło do sakiewki.')}
  catch(e){toast('Nie udało się: '+errTxt(e))}
}
function tBeat(){ // obecność: od 15 min przed startem do końca turnieju
  if(!tReg()||!TS_.ref)return;const now=tNow();if(now<TS_.T-15*60000||now>TS_.T+T_LOBBY+(T_ROUNDS.length+.5)*T_ROUND)return;
  if(now-TS_.beat<20000)return;TS_.beat=now;TS_.ref.child('here/'+USER.uid).set(TS()).catch(()=>{});
}
async function tLock(){
  const D=TS_.data,T=TS_.T;if(D.draw||tNow()<T+T_LOBBY)return;
  const reg=Object.entries(D.reg||{}).sort((a,b)=>(a[1].t||0)-(b[1].t||0)),here=D.here||{};
  const present=reg.filter(([u])=>(here[u]||0)>=T-15*60000);
  await TS_.ref.child('draw').transaction(cur=>{if(cur)return cur;
    if(!present.length)return {cancelled:true};
    const seats=present.slice(0,T_SEATS).map(([uid,v])=>window.KTEST&&/^proba-g/.test(uid)?{uid,nick:v.nick,fake:1}:{uid,nick:v.nick}),extra=present.slice(T_SEATS).map(([u])=>u);
    let b=0;while(seats.length<T_SEATS)seats.push({bot:T_BOTS[b++]});
    const r=tRng('draw:'+TS_.tid);
    if(T_FAST&&!(window.__tOverride&&window.__tOverride.noShuffle)){ // żywi gracze po równo w grupach, każda z żywym graczem, jeśli starczy
      const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
      const hum=sh(seats.filter(x=>!x.bot)),bots=sh(seats.filter(x=>x.bot)),G=[[],[],[],[]],ord=[0,2,1,3];
      hum.forEach((x,i)=>{for(let k=0;k<4;k++){const g=ord[(i+k)%4];if(G[g].length<4){G[g].push(x);break}}});
      for(const g of G)while(g.length<4)g.push(bots.pop());
      const slots=[].concat(...G.map(sh));
      return {slots,seed:SHA('seed:'+TS_.tid),humans:present.length,extra,v:2}}
    if(!(window.__tOverride&&window.__tOverride.noShuffle))for(let i=seats.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[seats[i],seats[j]]=[seats[j],seats[i]]}
    return {slots:seats,seed:SHA('seed:'+TS_.tid),humans:present.length,extra}},undefined,false).catch(e=>console.warn(e));
}
function tReport(mid,res){if(!TS_.ref)return;TS_.ref.child('m/'+mid).transaction(cur=>cur||Object.assign({t:TS()},res),undefined,false).catch(()=>{})}
function tLive(mid,s){if(TS_.ref)TS_.ref.child('live/'+mid).set({s,t:TS()}).catch(()=>{})}
function tResolve(){ // sędzia: każdy telefon rozstrzyga to samo, zapisuje pierwszy
  const D=TS_.data,draw=D.draw;if(!draw||draw.cancelled)return;const M=D.m||{},now=tNow(),here=D.here||{};
  for(const m of tMatches(draw,M)){
    if(M[m.mid]||m.a==null||m.b==null)continue;const [s0,e0]=tRoundWin(TS_.T,m.round);if(now<s0)continue;
    const ba=tIsBot(draw,m.a),bb=tIsBot(draw,m.b);
    if(ba&&bb){tReport(m.mid,tSim(TS_.tid+m.mid));continue}
    if(now<e0+5000)continue; // czas rundy jeszcze trwa
    if(ba||bb){const r=tSim(TS_.tid+m.mid);tReport(m.mid,{w:ba?0:1,s:ba?[Math.max(r.s[0],r.s[1]),Math.min(r.s[0],r.s[1])]:[Math.min(r.s[0],r.s[1]),Math.max(r.s[0],r.s[1])],auto:1});continue}
    const L=(D.live||{})[m.mid];
    if(L&&L.s&&L.s[0]!==L.s[1]){tReport(m.mid,{w:L.s[0]>L.s[1]?0:1,s:L.s,auto:1});continue}
    const ha=(here[draw.slots[m.a].uid]||0)>=s0,hb=(here[draw.slots[m.b].uid]||0)>=s0;
    tReport(m.mid,{w:ha!==hb?(ha?0:1):(parseInt(SHA(TS_.tid+m.mid).substr(0,2),16)&1),s:[0,0],auto:1});
  }
}
function tPayout(){ // nagrody i zwroty wypłaca sobie każdy telefon sam, raz
  if(!USER)return;const D=TS_.data,st=SAVE.tourn&&SAVE.tourn[TS_.tid];if(!st||!st.paid||st.done)return;
  if(D.draw&&D.draw.cancelled){SAVE.gr+=T_FEE;st.done=1;saveGame();walletRender();toast(`Turniej się nie odbył. Wpisowe ${fmtGr(T_FEE)} wróciło do sakiewki.`);return}
  const draw=D.draw;if(!draw||draw.cancelled)return;const me=tMySlot(draw);
  if(me<0){if((draw.extra||[]).includes(USER.uid)){SAVE.gr+=T_FEE;st.done=1;saveGame();walletRender();toast(`Zabrakło miejsc w turnieju. Wpisowe ${fmtGr(T_FEE)} wróciło do sakiewki.`)}return}
  const M=D.m||{};if(!M.f)return;
  const ms=tMatches(draw,M),pot=tPot(D),f=ms.find(x=>x.mid==='f'),win=M.f.w===0?f.a:f.b,second=M.f.w===0?f.b:f.a;
  const sfl=['sf0','sf1'].map(k=>{const m=ms.find(x=>x.mid===k);return M[k].w===0?m.b:m.a});
  const prize=me===win?Math.round(pot*.6):me===second?Math.round(pot*.25):sfl.includes(me)?Math.round(pot*.075):0;
  st.done=1;st.prize=prize;if(prize){SAVE.gr+=prize;setTimeout(()=>coinSfx(8),300)}if(me===win)stat('tournWins');if(typeof trophyAward==='function')trophyAward(TS_.T,me===win?1:me===second?2:sfl.includes(me)?3:0);saveGame();walletRender();
  toast(me===win?`Wygrałeś turniej! Nagroda: ${fmtGr(prize)}.`:prize?`Turniej zakończony. Twoja nagroda: ${fmtGr(prize)}.`:'Turniej zakończony. Tym razem bez nagrody.');
}
/* T_FAST (test): wypłata pewniejsza. Zapis w puli (reg) to dowód wpłaty, nawet gdy na tym urządzeniu nie ma SAVE.tourn
   (zapis na innym telefonie / nadpisany zapis). Sprawdzamy też turnieje z ostatnich 8 dni, więc zaległa nagroda wpada przy następnym wejściu do gry. */
function tPayoutFor(tid,D,T,past){
  if(!USER||!tid||!D)return;const T_FEE=tFeeOf(tid),EX=T_EXTRA[tid]||null;SAVE.tourn=SAVE.tourn||{};let st=SAVE.tourn[tid];
  tDbg('payoutFor',{past:!!past,reg:!!(D.reg&&D.reg[USER.uid]),draw:!!D.draw,f:!!(D.m&&D.m.f),st:st?JSON.stringify(st):'brak'});
  if(!st&&D.reg&&D.reg[USER.uid])st=SAVE.tourn[tid]={paid:1,auto:1};
  // 2.29: lokalna (optymistyczna) próba losowania mogła na chwilę pokazać „turniej odwołany” i oznaczyć wypłatę jako zrobioną (zwrot wpisowego, bez nagrody). Naprawa: liczymy jeszcze raz.
  if(st&&st.done&&st.prize>0&&!st.tr&&D.draw&&!D.draw.cancelled&&D.m&&D.m.f){st.tr=1;try{const ms=tMatches(D.draw,D.m),f=ms.find(x=>x.mid==='f'),me=D.draw.slots.findIndex(x=>x&&x.uid===USER.uid),w=D.m.f.w===0?f.a:f.b,s2=D.m.f.w===0?f.b:f.a,pl=me===w?1:me===s2?2:3,tr=SAVE.trophies||{};
    if(EX){if(!tr[EX.tr+pl])tTrophyExtra(EX,pl)}else if(tid==='2026-12-06'){if(!tr['xmas'+pl])trophyAward(T,pl)}}catch(e){}saveGame()}
  if(st&&st.done&&!('prize' in st)&&!st.fix&&D.draw&&!D.draw.cancelled&&D.draw.slots&&D.draw.slots.some(x=>x&&x.uid===USER.uid)&&D.m&&D.m.f){st.done=0;st.fix=1;st.paid=1}if(!st||!st.paid||st.done)return;
  if(D.draw&&D.draw.cancelled&&!T_FEE){st.done=1;saveGame();return}
  if(D.draw&&D.draw.cancelled){SAVE.gr+=T_FEE;st.done=1;saveGame();walletRender();toast(`Turniej się nie odbył. Wpisowe ${fmtGr(T_FEE)} wróciło do sakiewki.`);return}
  const draw=D.draw;if(!draw)return;const me=draw.slots.findIndex(x=>x&&x.uid===USER.uid);
  if(me<0){if((draw.extra||[]).includes(USER.uid)){SAVE.gr+=T_FEE;st.done=1;saveGame();walletRender();toast(`Zabrakło miejsc w turnieju. Wpisowe ${fmtGr(T_FEE)} wróciło do sakiewki.`)}return}
  const M=D.m||{};if(!tDone(D))return;
  const ms=tMatches(draw,M),pot=tPot(D,tid),f=ms.find(x=>x.mid==='f'),win=M.f.w===0?f.a:f.b,second=M.f.w===0?f.b:f.a;
  let pl,prize;
  if(tIsV2(draw)){const t3=ms.find(x=>x.mid==='t3'),th=M.t3.w===0?t3.a:t3.b,fo=M.t3.w===0?t3.b:t3.a;pl=me===win?1:me===second?2:me===th?3:me===fo?4:0;prize=pl?Math.round(pot*[0,.6,.25,.15,0][pl]):0}
  else{const sfl=['sf0','sf1'].map(k=>{const m=ms.find(x=>x.mid===k);return M[k]?(M[k].w===0?m.b:m.a):null});pl=me===win?1:me===second?2:sfl.includes(me)?3:0;prize=pl?Math.round(pot*[0,.6,.25,.075][pl]):0}
  if(EX&&EX.prizes)prize=pl&&pl<=3?EX.prizes[pl-1]:0;
  st.done=1;st.prize=prize;st.pl=pl;st.tr=1;if(prize)SAVE.gr+=prize;if(pl===1)stat('tournWins');saveGame();walletRender();
  const give=()=>{try{if(EX)tTrophyExtra(EX,pl);else if(typeof trophyAward==='function')trophyAward(T,pl)}catch(e){console.warn(e)}};
  if(prize&&pl<=3&&typeof tPrizeScreen==='function'){give();try{tPrizeScreen(pl,prize,null,EX);try{coinSfx(8)}catch(e){}return}catch(e){console.warn(e)}}
  if(!prize&&(past||st.auto))return;give();toast(prize?`Turniej zakończony${pl===4?', 4. miejsce':''}. Twoja nagroda: ${fmtGr(prize)}.`:'Turniej zakończony. Tym razem bez nagrody.');
}
var T_PAST={},T_DBG={};
/* diagnostyka wypłaty 6.12 (tymczasowo): stan telefonu zwyciężczyni zapisywany w tle co 15 s, gdy się zmieni (tourn/2026-12-06/live/dbg_<uid>) */
var T_DBG_LAST='';
function tDbg(step,x){try{if(!USER||!fbDb||USER.uid!=='qiqPoAnqXwQyeX2SS2Mefitbzaz1')return;const st=SAVE.tourn&&SAVE.tourn['2026-12-06'];
  const o=Object.assign({step,ver:VERSION,cloud:typeof cloudReady!=='undefined'?cloudReady:null,cloudErr:typeof cloudErr!=='undefined'?String(cloudErr).slice(0,120):'',nick:NICK||'',cur:TS_.tid||'',save:st?JSON.stringify(st):'brak',gr:SAVE.gr,
    ios:/iP(hone|ad|od)/.test(navigator.userAgent)?1:0,pwa:((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone)?1:0,merge:!!(document.getElementById('merge')&&document.getElementById('merge').classList.contains('show'))},x||{});
  const k=JSON.stringify(o);if(k===T_DBG_LAST)return;T_DBG_LAST=k;o.t=TS();fbDb.ref('tourn/2026-12-06/live/dbg_'+USER.uid).set(o).catch(()=>{})}catch(e){}}
function tTrophyExtra(e,pl){if(!(pl>=1&&pl<=3))return;SAVE.trophies=SAVE.trophies||{};const id=e.tr+pl;if(!SAVE.trophies[id])SAVE.trophies[id]=Date.now();if(e.die&&typeof SPECIAL!=='undefined'&&SPECIAL[e.die]){SAVE.owned.spec=SAVE.owned.spec||{};SAVE.owned.spec[e.die]=1}saveGame();try{pubT=0;pubPush()}catch(x){}
  setTimeout(()=>{toast(`Nowe trofeum na półce w skrzyni: ${TROPHIES[id]?TROPHIES[id].name:id}.`);try{coinSfx(8)}catch(x){}},2500)}
function tPayoutPast(){tDbg('tick');if(!USER||!fbDb||(typeof cloudReady!=='undefined'&&!cloudReady))return;const now=tNow();
  for(const [tid,e] of Object.entries(T_EXTRA)){if(!e.T||tid===TS_.tid||T_PAST[tid]||now<e.T+15*60000||now-e.T>8*86400000)continue;const st=SAVE.tourn&&SAVE.tourn[tid];T_PAST[tid]=1;if(st&&st.done)continue;
    fbDb.ref('tourn/'+tid).once('value').then(s=>{const D=s.val();if(D)tPayoutFor(tid,D,e.T,true)}).catch(()=>{T_PAST[tid]=0})}
  for(let w=0;w<=1;w++){const p=tWawParts(now-w*7*86400000),back=p.wd,T=tStartAt(p.y,p.m,p.d-back);if(T>now-15*60000||now-T>8*86400000)continue;
    const q=tWawParts(T),tid=`${q.y}-${String(q.m).padStart(2,'0')}-${String(q.d).padStart(2,'0')}`;if(tid===TS_.tid||T_PAST[tid]||tid<'2026-12-06')continue;
    const st=SAVE.tourn&&SAVE.tourn[tid];if(st&&st.done&&('prize' in st||st.fix)&&(st.tr||!st.prize)){T_PAST[tid]=1;continue}T_PAST[tid]=1;
    fbDb.ref('tourn/'+tid).once('value').then(s=>{const D=s.val();if(D)tPayoutFor(tid,D,T,true)}).catch(()=>{T_PAST[tid]=0})}}
tPayout=function(){if(USER&&!/^proba-/.test(USER.uid)&&typeof cloudReady!=='undefined'&&!cloudReady)return;tPayoutFor(TS_.tid,TS_.data,TS_.T)};setInterval(()=>{try{tPayoutPast();if(TS_.ref)tPayout()}catch(e){}},15000); // 2.26: także w grze (zaległa nagroda 6.12)
function tAfterData(){tRoundsFix();heraldRender();if($('#tournOv').classList.contains('show'))tRender();tPayout()}
function tTick(){
  tWatch();tRoundsFix();if(!TS_.ref)return;tBeat();const now=tNow();
  if(!TS_.data.draw&&now>=TS_.T+T_LOBBY&&now<TS_.T+T_LOBBY+T_ROUNDS.length*T_ROUND)tLock();
  tResolve();heraldRender();if($('#tournOv').classList.contains('show'))tRender();
  // przypomnienie, gdy zaczyna się runda z moim meczem
  const ph=tPhase();if(ph[0]==='r'&&TS_.shownRound!==ph){TS_.shownRound=ph;const m=tMyMatch();if(m&&!m.res&&!inGameNow())toast(`${T_ROUNDS[m.round].n}: Twój mecz z ${m.opp}. Wejdź do Ratusza i zagraj!`)}
}
const inGameNow=()=>S&&S.phase&&S.phase!=='over'&&!document.body.classList.contains('vil');
function tMyMatch(){const D=TS_.data,draw=D.draw;if(!draw||draw.cancelled)return null;const me=tMySlot(draw);if(me<0)return null;const M=D.m||{},ph=tPhase();if(ph[0]!=='r')return null;const ri=+ph[1];
  const m=tMatches(draw,M).find(x=>x.round===ri&&(x.a===me||x.b===me));if(!m)return null;const opp=m.a===me?m.b:m.a;
  return {mid:m.mid,round:ri,meA:m.a===me,oppSlot:opp,opp:opp==null?'?':tName(draw,opp),bot:opp!=null&&tIsBot(draw,opp),res:M[m.mid],me,a:m.a,b:m.b}}

/* ---------- granie meczu ---------- */
function tPlay(){
  const m=tMyMatch();if(!m||m.res||m.oppSlot==null)return;const draw=TS_.data.draw;
  $('#tournOv').classList.remove('show');$('#start').classList.remove('show');
  if(m.bot){TOURN={tid:TS_.tid,mid:m.mid,bot:draw.slots[m.oppSlot].bot||draw.slots[m.oppSlot].nick,meA:m.meA};PENDING.stake=0;startMode('ai');
    if(S&&(T_EASY[TS_.tid]||/^proba-/.test(TS_.tid))){S.diff='easy';try{$('#d1').textContent=DIFF.easy.name.toLowerCase()}catch(e){}}
    msg(`${T_ROUNDS[m.round].n}. Grasz z: ${TOURN.bot}. Gra do ${T_TARGET} pkt. Rzuć kośćmi.`);return}
  const code=tRoomCode(TS_.tid,m.mid),host=m.me<m.oppSlot;
  tRoom(code,host,m).catch(e=>toast('Nie udało się wejść do meczu: '+(e.message||errTxt(e))));
}
async function tRoomOld(code,host,m){
  if(!USER||!NICK)throw new Error('Zaloguj się i wybierz nick, żeby grać online.');
  const ref=roomRef(code),me={uid:USER.uid,nick:NICK,skin:SAVE.skin||'ivory',slots:slotsMine(),ver:VERSION};
  $('#roomOv').classList.add('show');roomView('rmWait');$('#rmWaitT').textContent=`Mecz turniejowy z ${m.opp}. Czekam na przeciwnika…`;
  if(host){await ref.transaction(cur=>cur&&cur.players?cur:{created:TS(),status:'waiting',stake:0,target:T_TARGET,tourn:{tid:TS_.tid,mid:m.mid},players:{0:me}});await ref.child('players/0').update({ver:VERSION,slots:slotsMine()}).catch(()=>{});enterRoom(code,0)}
  else{for(let i=0;i<40;i++){const s=await ref.once('value');const v=s.val();if(v&&v.players){const P=v.players,p1=P[1]||P['1'];if(p1&&p1.uid!==USER.uid)throw new Error('Ten pokój jest już pełny.');if(!p1)await ref.child('players/1').set(me);else await ref.child('players/1').update({ver:VERSION,slots:slotsMine()}).catch(()=>{});enterRoom(code,1);break}await wait(1500)}
    if(!ON)throw new Error('Przeciwnik jeszcze nie otworzył meczu. Spróbuj za chwilę.')}
  ON.tourn={tid:TS_.tid,mid:m.mid,slots:host?[m.me,m.oppSlot]:[m.oppSlot,m.me],meA:m.meA};
  $('#rmWaitT').textContent=`Mecz turniejowy z ${m.opp}. Gra ruszy, gdy obaj będziecie w pokoju.`;
}
async function tRoom(code,host,m){if(!T_FAST)return tRoomOld(code,host,m); // mecz z żywym graczem: kto wejdzie pierwszy, zakłada pokój; bez kodów i zaproszeń
  if(!USER||!NICK)throw new Error('Zaloguj się i wybierz nick, żeby grać online.');
  const ref=roomRef(code),me={uid:USER.uid,nick:NICK,skin:SAVE.skin||'ivory',slots:slotsMine(),ver:VERSION},my=host?0:1;
  $('#roomOv').classList.add('show');roomView('rmWait');tRoomUI(true);$('#rmWaitT').textContent=`Mecz turniejowy z ${m.opp}. Wchodzę do meczu…`;
  const r=await ref.transaction(cur=>{cur=cur||{created:TS(),status:'waiting',stake:0,target:T_TARGET,tourn:{tid:TS_.tid,mid:m.mid},players:{}};cur.players=cur.players||{};
    const p=cur.players[my];if(p&&p.uid&&p.uid!==USER.uid)return;cur.players[my]=Object.assign({},p||{},me);return cur});
  if(!r||!r.committed)throw new Error('Ten pokój jest już zajęty.');
  enterRoom(code,my);tRoomUI(true);
  ON.tourn={tid:TS_.tid,mid:m.mid,slots:host?[m.me,m.oppSlot]:[m.oppSlot,m.me],meA:m.meA};
  $('#rmWaitT').textContent=`Mecz turniejowy z ${m.opp}. Czekam, aż ${m.opp} kliknie „Graj”. Gra ruszy sama, gdy obaj będziecie w meczu.`;
}
function tRoomUI(t){['rmCodeBig','rmLink','rmInviteFr','rmShare'].forEach(id=>{const e=$('#'+id);if(e)e.style.display=t?'none':''})}
function tGameOver(p){ // p: indeks gracza, który wygrał (0/1)
  let mid=null,res=null;
  if(MODE==='ai'&&TOURN){mid=TOURN.mid;const meWon=p===0;res={w:(meWon===TOURN.meA)?0:1,s:TOURN.meA?[S.scores[0],S.scores[1]]:[S.scores[1],S.scores[0]]}}
  else if(MODE==='online'&&ON&&ON.tourn){mid=ON.tourn.mid;const ws=ON.tourn.slots[p],m=tMatches(TS_.data.draw||{slots:[]},TS_.data.m||{}).find(x=>x.mid===mid);
    const aIsP0=m?m.a===ON.tourn.slots[0]:true;res={w:m&&ws===m.a?0:1,s:aIsP0?[S.scores[0],S.scores[1]]:[S.scores[1],S.scores[0]]}}
  if(!mid)return false;tReport(mid,res);
  const b=$('#again');b.disabled=false;b.textContent='Wróć do turnieju';$('#endMenu').textContent='Wioska';rmStatus('');return true;
}
function tLiveBank(){if(MODE==='online'&&ON&&ON.tourn&&S){const m=tMatches(TS_.data.draw||{slots:[]},TS_.data.m||{}).find(x=>x.mid===ON.tourn.mid);const aIsP0=m?m.a===ON.tourn.slots[0]:true;tLive(ON.tourn.mid,aIsP0?[S.scores[0],S.scores[1]]:[S.scores[1],S.scores[0]])}}
function tBackToTourn(){if(MODE==='online')onlineLeave();showStart();tOpen()}

/* ---------- widok ---------- */
function tOpen(){tWatch();$('#start').classList.remove('show');$('#tournOv').classList.add('show');tRender()}
function tRender(){
  const D=TS_.data,T=TS_.T,now=tNow(),ph=tPhase(),regs=Object.entries(D.reg||{}).sort((a,b)=>(a[1].t||0)-(b[1].t||0)),pot=tPot(D),mine=!!tReg();
  $('#tWhen').textContent=tWhen(T);
  {const x=$('#tDelay');if(x){const d=tDelayed(T)&&['reg','lock'].includes(tPhase());x.hidden=!d;if(d)x.textContent=`Z powodów technicznych turniej rozpocznie się o ${tHM(T)}.`}}
  {const x=$('#tXmas'),e=tExtra();if(x){if(!x.dataset.orig)x.dataset.orig=x.innerHTML;if(e){x.innerHTML=`<b>${e.name}!</b> ${tExFee(e)}. ${e.prizes?`Nagrody: ${tExPr(e,D)}. `:''}Najlepsza trójka dostaje trofeum <b>${e.trName}</b>${tExDie(e)?` oraz limitowaną kość: <b>${tExDie(e)}</b>`:''}.`;x.hidden=false}else if(T_NAMES[tDay(T)]&&!(typeof trophySpecial==='function'&&trophySpecial(T))){x.innerHTML=`<b>${T_NAMES[tDay(T)]}</b> · niedziela o ${tHM(T)}.`;x.hidden=false}else{const sp=typeof trophySpecial==='function'?trophySpecial(T):null;if(sp){x.innerHTML=`<b>${sp.title}!</b> Najlepsza trójka dostanie wyjątkowe trofea: <b>${sp.names.join(', ').toLowerCase()}</b>.`;x.hidden=false}else{x.innerHTML=x.dataset.orig;x.hidden=!(typeof trophyDay==='function'&&trophyDay(T)===TROPHY_XMAS_DAY)}}}}
  if(tExtra()&&tExtra().prizes){const e=tExtra();$('#tPot').innerHTML=`Nagrody: 1. miejsce <b>${fmtGr(e.prizes[0])}</b> · 2. miejsce ${fmtGr(e.prizes[1])} · 3. miejsce ${fmtGr(e.prizes[2])}`}else
  $('#tPot').innerHTML=`Pula: <b>${fmtGr(pot)}</b> · 1. miejsce ${fmtGr(Math.round(pot*.6))} · 2. miejsce ${fmtGr(Math.round(pot*.25))} · `+(T_FAST?`3. miejsce ${fmtGr(Math.round(pot*.15))}`:`półfinały po ${fmtGr(Math.round(pot*.075))}`);
  const body=$('#tBody'),act=$('#tAct');let h='',a='';
  if(ph==='reg'||ph==='lock'){
    h+=`<p class="tstat">${ph!=='reg'?'Losowanie grup…':now<T?'Zapisy trwają. Start za <b>'+tLeft(T-now)+'</b>':'Czekamy na graczy. Można się jeszcze zapisać. Losowanie grup za <b>'+tLeft(T+T_LOBBY-now)+'</b>'}</p>`;
    if(mine&&now>=T-15*60000)h+='<p class="acctmsg ok">Jesteś na miejscu. Nie zamykaj gry, start o czasie.</p>';
    h+=`<p class="lbl">Zapisani (${regs.length}/${T_SEATS})</p><div class="tlist">${regs.length?regs.map(([u,v],i)=>`<span class="${USER&&u===USER.uid?'me':''}">${i+1}. ${esc(v.nick)}</span>`).join(''):'<em>Na razie nikt. Bądź pierwszy!</em>'}</div>`;
    if(ph==='reg')a=mine?`<button type="button" class="btn p" id="tUnreg">Wypisz się${T_FEE?` (zwrot ${fmtGr(T_FEE)})`:''}</button>`:`<button type="button" class="btn s" id="tReg">Zapisz się (${T_FEE?fmtGr(T_FEE):'za darmo'})</button>`;
  }else if(ph==='cancelled'){h+='<p class="tstat">Nikt nie pojawił się na starcie, więc turniej się nie odbył. Wpisowe wróciło do zapisanych.</p>'}
  else{
    const draw=D.draw,M=D.m||{},ms=tMatches(draw,M),me=tMySlot(draw);
    if(ph==='over'&&tDone(D)){const f=ms.find(x=>x.mid==='f'),w=M.f.w===0?f.a:f.b;h+=`<p class="tstat">Zwycięzca turnieju: <b>${esc(tName(draw,w))}</b></p>`}
    else if(ph[0]==='r'){const ri=+ph[1],[,e]=tRoundWin(T,ri);h+=T_FAST&&ri<T_ROUNDS.length-1&&tRoundDone(ri)?`<p class="tstat">${T_ROUNDS[ri].n} · wszystkie mecze skończone. ${T_ROUNDS[ri+1].n} za <b>${tLeft(tRoundWin(T,ri+1)[0]-now)}</b></p>`:`<p class="tstat">${T_ROUNDS[ri].n} · do końca <b>${tLeft(e-now)}</b></p>`;
      const m=tMyMatch();if(m){if(m.res)h+=`<p class="acctmsg">${m.res.w===(m.meA?0:1)?'Wygrałeś ten mecz.':'Ten mecz przegrałeś.'} Czekaj na następną rundę.</p>`;
        else if(m.oppSlot==null)h+='<p class="acctmsg">Czekasz na rywala z drugiej grupy.</p>';
        else a=`<button type="button" class="btn s" id="tPlay">Graj: ${esc(m.opp)}</button>`}}
    // faza pucharowa
    const ko=k=>{const m=ms.find(x=>x.mid===k),r=M[k];const n=i=>i==null?'?':esc(tName(draw,i));const cls=i=>(r&&((r.w===0?m.a:m.b)===i)?'w':'')+(i===me?' me':'');
      return `<div class="tko"><span class="${cls(m.a)}">${n(m.a)}</span><i>${r?r.s[0]+' : '+r.s[1]:'vs'}</i><span class="${cls(m.b)}">${n(m.b)}</span></div>`};
    if(tIsV2(draw))h+=`<p class="lbl">Finał</p><div class="tfin">${ko('f')}</div><p class="lbl">Mecz o 3. miejsce</p>${ko('t3')}<p class="lbl">Półfinały</p>${ko('sf0')}${ko('sf1')}<p class="lbl">Ćwierćfinały</p>${ko('qf0')}${ko('qf1')}${ko('qf2')}${ko('qf3')}`;
    else h+=`<p class="lbl">Półfinały i finał</p>${ko('sf0')}${ko('sf1')}<div class="tfin">${ko('f')}</div>`;
    h+='<p class="lbl">Grupy</p><div class="tgroups">';
    for(let g=0;g<4;g++){h+=`<div class="tg"><b>Grupa ${'ABCD'[g]}</b>`+tTable(draw,M,g).map((r,i)=>`<div class="${r.slot===me?'me':''}${(i===0||(i===1&&tIsV2(draw)))&&tGroupWinner(draw,M,g)!=null?' w':''}"><span>${esc(tName(draw,r.slot))}</span><em>${r.w}/${r.p}</em></div>`).join('')+'</div>'}
    h+='</div>';
  }
  if(tExtra())h+=`<details class="trules"><summary>Zasady turnieju</summary><p>${tExtra().name}: jednorazowy turniej, ${tDayTxt(T)} o ${tHM(T)}. ${tExFee(tExtra())}. Gra 16 graczy w 4 grupach po 4: każdy z każdym, partie do ${T_TARGET} pkt. Z każdej grupy awansują 2 osoby do ćwierćfinałów, potem półfinały, finał i mecz o 3. miejsce. Gdy wszystkie mecze rundy się skończą, następna rusza po 30 sekundach.</p><p>Nagrody: ${tExPr(tExtra(),D)} oraz trofeum ${tExtra().trName} (złote, srebrne, brązowe)${tExDie(tExtra())?` oraz limitowana kość (${tExDie(tExtra())}), której nie da się kupić ani wykuć`:''}. Puste miejsca zajmują boty${tExtra().fee?`, a karczma dokłada do puli ${fmtGr(tExtra().botfee)} za każdego bota`:''}.</p></details>`;else
  h+=`<details class="trules"><summary>Zasady turnieju</summary><p>Turniej odbywa się co niedzielę o 20:00 (czas polski)${tDelayed(T)?`, dziś wyjątkowo o ${tHM(T)}`:''}. Wpisowe ${fmtGr(T_FEE)}. Gra 16 graczy w 4 grupach po 4: każdy z każdym, partie do ${T_TARGET} pkt. ${T_FAST?'Z każdej grupy awansują 2 osoby do ćwierćfinałów, potem półfinały i finał.':'Zwycięzcy grup grają półfinały, a potem finał.'} ${T_FAST?'Runda trwa najwyżej 10 minut. Gdy wszystkie mecze rundy się skończą, następna rusza po 30 sekundach.':'Każda runda trwa 10 minut.'} Nierozegrany mecz rozstrzyga wynik w chwili końca rundy, a mecz z botem bez gry wygrywa bot.</p><p>Bądź w grze o 20:00. Kto się nie pojawi, tego zastąpi bot, a wpisowe przepada. Wolne miejsca też zajmują boty. Do puli trafia wpisowe graczy, a karczma dokłada ${fmtGr(T_BOTFEE)} za każdego bota. Podział puli: 1. miejsce 60%, 2. miejsce 25%, ${T_FAST?'3. miejsce 15%. Przegrani półfinałów grają o 3. miejsce równolegle z finałem, 4. miejsce jest bez nagrody.':'przegrani półfinaliści po 7,5%.'}</p></details>`;
  {const L=tCalendar();if(L.length)h+=`<details class="trules"><summary>Kalendarz turniejów</summary><div class="tcal">${L.map(x=>`<div${x.ex?' class="ex"':''}><span>${new Date(x.T).toLocaleDateString('pl-PL',{timeZone:'Europe/Warsaw',weekday:'short',day:'numeric',month:'numeric'})} · ${tHM(x.T)}</span><b>${x.n}</b><em>${fmtGr(x.fee)}</em></div>`).join('')}</div><p>Niedziele: wpisowe ${fmtGr(500)}, pula dla 1.–3. miejsca i puchary. Turnieje świąteczne: wpisowe ${fmtGr(200)}, specjalne trofea i limitowane kości.</p></details>`;
    if(!document.getElementById('tcalCss')){const st=document.createElement('style');st.id='tcalCss';st.textContent='.tcal{display:grid;gap:4px;margin:6px 0}.tcal div{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;padding:5px 8px;border-radius:8px;background:#0003;font-size:13px}.tcal div span{color:#cdbb98;white-space:nowrap}.tcal div em{font-style:normal;color:#e9c873;white-space:nowrap}.tcal div.ex{background:#5a1e1e55;outline:1px solid #e9c87366}.tcal div.ex b{color:#ffd77a}';document.head.appendChild(st)}}
  {const op=[...body.querySelectorAll('details[open]>summary')].map(x=>x.textContent);body.innerHTML=h;if(op.length)body.querySelectorAll('details>summary').forEach(x=>{if(op.includes(x.textContent))x.parentNode.open=true})}act.innerHTML=a;
  const rb=$('#tReg'),ub=$('#tUnreg'),pb=$('#tPlay');if(rb)rb.onclick=tRegister;if(ub)ub.onclick=tUnregister;if(pb)pb.onclick=tPlay;
}

/* ---------- herold ---------- */
let HER_KEY='';
function heraldText(){
  const D=TS_.data,T=TS_.T,now=tNow(),ph=TS_.ref?tPhase():null,n=Object.keys(D.reg||{}).length,id=TS_.tid||'';HER_KEY='';
  const HG=TS_.her;if(HG&&HG.t&&(!HG.until||now<HG.until)){HER_KEY='c:'+HG.t;return HG.t}
  if(!ph)return '';
  if((ph==='reg'||ph==='lock')&&tDelayed(T)&&T-now<=2*86400000&&T-now>15*60000){HER_KEY='delay:'+id;return `Z powodów technicznych turniej dziś o ${tHM(T)}!`}
  if(ph==='reg'){if(now>=T){HER_KEY='lobby:'+id;return `Turniej się zaczyna! Czekamy na graczy, losowanie grup za ${tLeft(T+T_LOBBY-now)}. Zapisani: ${n}/${T_SEATS}.`}
    if(T-now<=15*60000){HER_KEY='soon:'+id;return `Turniej za ${tLeft(T-now)}! Zapisani: ${n}/${T_SEATS}. Bądź w grze o ${tHM(T)}.`}
    if(tExtra()){HER_KEY='reg2:'+id;const e=tExtra();return `${e.name} ${tDayTxt(T)} o ${tHM(T)}! ${tExFee(e)}, nagrody dla najlepszej trójki: grosze, trofeum ${e.trName}${tExDie(e)?' i '+tExDie(e):''}. Zapisy w Ratuszu!`}
    if(T-now<=2*86400000){HER_KEY='reg2:'+id;return `Turniej w niedzielę o ${tHM(T)}. Wpisowe ${fmtGr(T_FEE)}, pula ${fmtGr(tPot(D))}. Zapisy w Ratuszu!`}
    HER_KEY='reg:'+id;return `Zapisy na niedzielny turniej otwarte! Pula ${fmtGr(tPot(D))}. Szczegóły w Ratuszu.`}
  if(ph==='lock'){HER_KEY='lock:'+id;return 'Losowanie grup turniejowych…'}
  if(ph[0]==='r'){const m=tMyMatch();if(m&&!m.res&&m.oppSlot!=null){HER_KEY='m:'+id+ph;return `${T_ROUNDS[+ph[1]].n}: czas na Twój mecz z ${m.opp}!`}HER_KEY='r:'+id+ph;return `Trwa turniej: ${T_ROUNDS[+ph[1]].n}.`}
  if(ph==='over'&&D.draw&&tDone(D)){const f=tMatches(D.draw,D.m).find(x=>x.mid==='f');HER_KEY='over:'+id;return `Zwycięzcą turnieju został ${tName(D.draw,D.m.f.w===0?f.a:f.b)}! Chwała mistrzowi!`}
  return '';
}
const herLS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch(e){return ''}};
function heraldUnread(){try{heraldText()}catch(e){}return !!HER_KEY&&HER_KEY!==herLS('herRead')}
function heraldMarkRead(){try{heraldText()}catch(e){}if(HER_KEY)herLS('herRead',HER_KEY)}
let HER_TIMER=0;
function heraldRender(){const el=$('#herald');if(!el)return;const t=heraldText();
  if(el.classList.contains('show'))$('#heraldT').textContent=t||$('#heraldT').textContent;
  try{vBadges()}catch(e){}
  if(!t||!HER_KEY||HER_KEY===herLS('herToast'))return;
  const b=document.body.classList;const vl=document.getElementById('vLoad');if(!b.contains('vil')||b.contains('intav')||b.contains('inboard')||document.querySelector('.ov.show')||(vl&&vl.offsetParent!==null))return;
  herLS('herToast',HER_KEY);$('#heraldT').textContent=t;el.hidden=false;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');try{sfxBank(true)}catch(e){}
  clearTimeout(HER_TIMER);HER_TIMER=setTimeout(()=>{el.classList.remove('show');setTimeout(()=>{if(!el.classList.contains('show'))el.hidden=true},600)},HER_KEY.startsWith('delay:')?5000:7000);
}

/* ---------- start ---------- */
$('#tournBtn').addEventListener('click',tOpen);
$('#closeTourn').addEventListener('click',()=>$('#tournOv').classList.remove('show'));
$('#herald').addEventListener('click',()=>{const el=$('#herald');el.classList.remove('show');el.hidden=true;if(typeof boardOpen==='function')boardOpen();else tOpen()});
setInterval(()=>{try{tTick()}catch(e){console.warn(e)}},1000);
