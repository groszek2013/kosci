/* ================= EKONOMIA 7.12 – TYLKO TEST (build.py: TMODS) do „wrzucaj” Patryka =================
   1) karczmarz i gracz zaczynają na zmianę, 2) czeladnik za grosze kończy piece i stolarza.
   Korzysta z ekoIco/EKO_ICO z k3d_kupiec.js. */
/* ---------- 1. Karczmarz i gracz zaczynają partię na zmianę ----------
   Przegląd ekonomii 6.12: gdy zawsze zaczyna gracz, na trudnym przy stawce 500 gr wychodzi średnio ok. +128 gr na partię.
   Kolejka zmienia się tylko po partii o grosze (SAVE.kFirst), więc nie da się jej „przewinąć” partią za 0 gr. */
var EKO={pend:0};
function ekoKFirst(){return !!SAVE.kFirst}
$('#prepGo').addEventListener('click',()=>{EKO.pend=1;setTimeout(()=>{EKO.pend=0},0)},true);
{const _ng=newGame;newGame=function(){const prev=S;_ng.apply(this,arguments);
  if(!EKO.pend||S===prev||!S||S.phase!=='start'||MODE!=='ai'||TUT||(typeof TOURN!=='undefined'&&TOURN))return;EKO.pend=0;
  const kf=ekoKFirst();if(S.stake>0){SAVE.kFirst=!kf;saveGame()}
  if(!kf)return;
  const G0=S;S.cur=1;S.busy=true;render();
  setTimeout(()=>{if(S!==G0)return;msg((S.stake?`Gramy o ${fmtGr(S.stake)}. `:'')+`Tę partię zaczyna ${NM(1)}.`)},0);
  setTimeout(()=>{if(S===G0&&S.cur===1&&S.phase==='start')aiTurn()},1400)}}
{const _pr=prepRender;prepRender=function(){_pr.apply(this,arguments);let p=$('#prepWho');
  if(!p){p=document.createElement('p');p.id='prepWho';p.className='acctmsg eko-who';const t=$('#targetP');(t&&t.closest('label')||$('#prepWin')).insertAdjacentElement('afterend',p)}
  const kf=ekoKFirst(),st=Math.floor(+$('#stakeIn').value||0);
  p.innerHTML=`<b>${kf?'Tę partię zaczyna karczmarz.':'Tę partię zaczynasz Ty.'}</b> ${st>0?(kf?'Następną zaczniesz Ty.':'Następną zacznie karczmarz.'):'Po partii o grosze zaczyna druga strona.'}`}}

/* ---------- 2. Czeladnik: za grosze od razu kończy pracę pieca albo stolarza ----------
   Stały wydatek jak świeca w kościele. 10 gr za każdą pozostałą minutę, najmniej 50 gr (Kościół: 25 gr/min za wyprawę). */
var CZ={gr:10,min:50};
function czPrice(t1){const m=Math.ceil(Math.max(0,t1-trNow())/60000);return m<=0?0:Math.max(CZ.min,Math.ceil(m*CZ.gr/5)*5)}
function czCard(t1,what){const p=czPrice(t1);if(!p)return '';const ok=SAVE.gr>=p;
  return `<div class="nw-card eko-cz"><div class="eko-row">${ekoIco('blacksmith',44)}<div><b>Czeladnik</b><small>Za grosze przypilnuje ${what} i skończy robotę od razu. Zostało ${trLeft(t1-trNow())}.</small></div></div>
    <button type="button" class="btn ${ok?'p':''} nw-go" data-cz="1" ${ok?'':'disabled'}>${ok?'Zapłać czeladnikowi '+fmtGr(p):'Za mało groszy ('+fmtGr(p)+')'}</button><p class="eko-note">${CZ.gr} gr za każdą minutę, najmniej ${CZ.min} gr.</p></div>`}
function czPay(j,re){if(!j||!trTimeOk())return;const p=czPrice(j.t1);if(!p||SAVE.gr<p)return;SAVE.gr-=p;stat('grSpent',p);stat('czeladnik');j.t1=trNow();saveGame();
  try{walletRender();coinSfx(4);vibe(30)}catch(e){}toast(`Czeladnik skończył robotę. Zapłacone: ${fmtGr(p)}.`);re()}
/* zlecenia próbne z panelu TEST (czt) liczą prawdziwy czas, mimo że test zwykle kończy wszystko od razu */
function ekoRealT(run,j){if(!(KTEST&&j&&j.czt))return run();const kt=KTEST;KTEST=false;try{return run()}finally{KTEST=kt}}
{const _fs=fgSheet;fgSheet=function(k){const r=ekoRealT(()=>_fs.call(this,k),fgJobs()[k]);
  const j=fgJobs()[k],sh=trOv().querySelector('.sheet');
  if(j&&trNow()<j.t1&&sh){const bk=sh.querySelector('.nw-back');if(bk&&!sh.querySelector('.eko-cz')){bk.insertAdjacentHTML('beforebegin',czCard(j.t1,'pieca'));const b=sh.querySelector('[data-cz]');if(b)b.onclick=()=>czPay(fgJobs()[k],()=>fgSheet(k))}}
  return r}}
{const _ws=wsSheet;wsSheet=function(note){const s=oppS(),r=ekoRealT(()=>_ws.call(this,note),s.ws);
  const j=s.ws,sh=trOv().querySelector('.sheet');
  if(j&&trNow()<j.t1&&sh){const bk=sh.querySelector('.nw-back');if(bk&&!sh.querySelector('.eko-cz')){bk.insertAdjacentHTML('beforebegin',czCard(j.t1,'warsztatu'));const b=sh.querySelector('[data-cz]');if(b)b.onclick=()=>czPay(oppS().ws,()=>wsSheet())}}
  return r}}
/* TEST: zlecenia z prawdziwym czasem (żeby było co skracać czeladnikiem) */
if(KTEST){const bar=document.getElementById('ktestBar');if(bar){
  const b=document.createElement('button');b.type='button';b.textContent='Piec i stolarz 1 h';b.onclick=()=>{const n=trNow(),J=fgJobs(),s=oppS(),out=[];
    if(!J.mielerz){J.mielerz={t0:n-1e5,t1:n+60*60000,n:3,v:2,out:{wegiel:3},czt:1,eks:1};out.push('mielerz')}
    if(!s.ws){const ks=Object.keys(BT),k=ks.find(x=>s.bsch&&s.bsch[x])||ks[0];s.ws={k,q:1,t0:n,t1:n+60*60000,czt:1};out.push('stolarz ('+BT[k].name+')')}
    saveGame();toast(out.length?'Na godzinę pracują: '+out.join(' i ')+'. Wejdź do Kuźni albo Warsztatu i zapłać czeladnikowi.':'Piec i stolarz już pracują.',5000)};bar.appendChild(b);
}}
