/* ================= KOŚCIÓŁ: ofiara w groszach → błogosławieństwo skraca trwającą wyprawę =================
   Na razie tylko w wersji testowej (build.py: TMODS). Kościół na wzgórzu w prawym górnym rogu wsi.
   Ikony: game-icons.net (Lorc, Delapouite i inni), licencja CC BY 3.0. */
var KOS_ICO={"church":"<path fill=\"currentColor\" d=\"m163.5 22.754l-68.178 170.16h136.356zm-73.328 186.16v280.332H131.5v-72c20.034-22.093 41.16-25.61 64 0v72h40V208.914zm33.328 16.332h16v32h-16zm32 0h16v32h-16zm32 0h16v32h-16zm64 47.715v216.286h48V324.264a1197 1197 0 0 0-26.64-29.56c-7.4-7.93-15.062-15.85-21.22-21.622c-.055-.052-.084-.07-.14-.12zm-177.328 1.267c-5.95 5.658-13.084 13.03-20.033 20.476a1201 1201 0 0 0-26.64 29.56v164.983h46.672v-215.02zm89.328 7.35c30.933 0 56.186 24.12 56.186 53.67c0 29.547-25.253 53.67-56.186 53.67s-56.186-24.123-56.186-53.67c0-29.55 25.253-53.67 56.186-53.67m-9 16.614a40.6 40.6 0 0 0-13.172 5.415l13.172 12.957v-18.37zm18 0v19.847l15.14-13.088c-4.407-3.203-9.544-5.536-15.14-6.76zm-42.61 16.605a36.85 36.85 0 0 0-5.53 13.45h19.2zm68.485 2.025l-13.217 11.426h17.48a36.7 36.7 0 0 0-4.263-11.426M315.5 330.246v30h156.27l-30-30zm-190.135 16a37 37 0 0 0 4.176 8.932l10.33-8.932h-14.505zm59.31 0l11.278 11.096a37.1 37.1 0 0 0 5.682-11.096zM154.5 354.75l-13.662 11.813a40.5 40.5 0 0 0 13.662 5.738zm18 1.965V372.3a40.6 40.6 0 0 0 11.414-4.357zm143 21.53v110h169v-110zm25 23h18v32h-18zm32 0h18v32h-18zm32 0h18v32h-18zm32 0h18v32h-18z\"/>","candles":"<path fill=\"currentColor\" d=\"M346.166 120.959c5.287 26.437-22.463 28.126-26.338 49.516c-.783 4.324 2.793 9.69 7.834 13.943c11.03-6.401 21.556-12.801 27.402-25.756c.097 13.073.92 20.39-2.623 31.297c5.333-2.157 10.08-6.19 11.985-11.057c7.383-18.856 1.698-33.54-18.26-57.943m-163.611 2.023c-21.363 13.165-33.867 38.582-26.338 58.645c1.657 4.417 5.718 7.613 10.545 9.605c8.38-11.958 10.617-28.168 13.261-44.097c3.989 14.592 9.184 28.781 7.565 45.242c6.85-2.286 13.368-7.432 15.334-13.91c5.72-18.853-19.685-28.345-20.367-55.485M96.74 135.814c-19.958 24.403-35.38 45.633-27.039 68.829c2.187 6.08 7.948 10.77 14.563 13.507c.122-9.129 4.439-17.323 7.867-25.714c2.359 9.506 9.671 17.402 18.232 24.322c4.23-2.75 7.71-6.663 9.203-11.063c6.99-20.583-28.113-43.444-22.826-69.88zm167.285 8.526c-19.958 24.402-31.972 44.678-27.04 68.83c1.525 7.47 7.162 15.453 14.165 19.236c-1.3-16.011 3.756-29.904 7.659-44.181c2.546 15.337 4.714 30.935 12.351 42.748c7.482-4.333 13.94-11.595 15.692-16.75c6.99-20.583-15.823-42.744-22.827-69.883m169.104 2.228c-19.958 24.403-35.379 40.432-30.902 63.56c1.305 6.744 7.394 13.195 14.138 15.76c-1.621-13.913 3.574-25.908 7.563-38.242c2.487 12.662 4.614 25.533 11.83 35.428c4.74-2.801 8.626-6.759 10.012-10.838c6.99-20.583-17.928-39.23-12.641-65.668m-253.695 53.914c-6.994-.021-14.281.932-22.057 3.518v235.002h48V204c-8.445-1.85-16.952-3.49-25.943-3.518m159.4 3.707c-7.046.064-14.183 1.752-21.477 6.28l-.005-.117s-10.216 20.38-8.508 31.324c.99 6.346 5.824 6.058 8.426 3.16v194.166h52.214v-228.48c-10.166-3.026-20.31-6.426-30.65-6.333M97.572 229.672c-11.386-.081-22.196 2.699-32.836 6.328v16.057c-5.88 9.183-16.389 27.662-13.816 39.033c1.645 7.27 8.429 8.425 13.816 6.453v141.459h60.64V408.92c5.319 1.33 11.807.387 13.411-4.94c2.514-8.348-7.465-21.792-13.41-28.84V236c-9.744-4.47-18.948-6.265-27.805-6.328m328.662 6.02c-6.99-.017-15.63 2.987-26.97 10.943v192.367h48v-15.766c3.686-.033 9.122-8.008 10.986-19.949c3.35-21.465-9.668-46.281-10.986-48.726V246.635c-5.778-5.907-12.041-10.922-21.03-10.944zm-163.525 5.966c-6.944-.01-14.355 1.734-22.244 5.268v123.178c-4.607 8.986-8.612 19.573-6.916 27.068c.968 4.278 3.72 6.432 6.916 7.086v34.744h41.68V246.926c-6.016-3.49-12.492-5.257-19.436-5.268M16.814 456.998l20.002 30.004h438.368l20.002-30.004z\"/>","prayer":"<path fill=\"currentColor\" d=\"M261.78 18.063c-52.004 0-94.686 45.7-94.686 103.156c0 57.455 42.682 103.155 94.687 103.155c52.007 0 94.72-45.7 94.72-103.156s-42.713-103.157-94.72-103.157zM203 159.655c13.276 3.67 26.394 6.046 39.375 7.22v18.75c-14.674-1.21-29.464-3.85-44.375-7.97zm117.375 0l4.906 18.03c-14.452 3.938-29.08 6.583-43.874 7.845v-18.718c13.085-1.223 26.055-3.638 38.97-7.156zM160.22 175.344c-75.308 50.797-110.604 125.208-116.282 220h.218a25 25 0 0 0-.562 5.28c0 13.808 11.19 25 25 25c.22 0 .436-.025.656-.03v.22l179.438-.002V302.406c-25.58 4.82-45.22 28.49-45.22 62.594v9.344H103.096v-18.688h12.718c3.664-35.178 26.522-77.998 45.343-101.344l14.53 11.72c-15.618 19.373-36.603 61.664-40.905 89.624h50.47c4.04-42.08 35.168-72.875 73.22-72.875c34.98 0 68.653 28.958 73.905 72.876h55.75c-5.412-28.305-26.53-70.32-42.094-89.625l14.564-11.717c18.885 23.424 41.643 66.485 46.562 101.343h10.563v18.688H314.593l-.25-9.094c-1.02-35.656-23.57-58.234-46.97-62.875v123.438H448.03v-.22c.22.006.436.032.658.032c13.81 0 25-11.193 25-25c0-2.092-.266-4.12-.75-6.063c-5.566-92.605-39.022-165.662-111.032-216.218c-19.026 38.355-56.592 64.72-100.125 64.72c-44.662 0-83.047-27.74-101.56-67.72zM140.374 444.5l9.188 47.5h220.562l8.47-47.5z\"/>","holy":"<path fill=\"currentColor\" d=\"M257.47 23.406c-66.354 0-120.158 53.415-120.158 119.313c0 18.87 4.427 36.7 12.282 52.56h-.094l1.938 3.564c.212.395.408.795.625 1.187l45.343 84.19l-89.53-47.595v214.5l61.343-32.625l77.405-162.125c-17.123-32.793-48.563-96.2-48.563-119.938c0-32.592 26.59-59 59.407-59s59.436 26.41 59.436 59c0 30.663-51.987 126.665-58.22 138.063L196.97 403.78l.436-.25l-2.906 5.376l-39.875 83.563h210.813l-47.907-88.94l89.564 47.595v-214.5l-61.688 32.78l-96.594 166.658h41.907v18.687h-74.346l8.126-14.03l122.72-211.626l15.874-29.5l2.344-4.313h-.094c7.85-15.86 12.25-33.694 12.25-52.56c0-65.896-53.772-119.314-120.125-119.314zm0 72.78c-22.19 0-39.908 17.658-39.908 39.595c0 21.94 17.717 39.564 39.907 39.564s39.936-17.625 39.936-39.563c0-21.936-17.747-39.593-39.937-39.593z\"/>"};
var KOS_GR_MIN=25,KOS_MIN_PRICE=200,KOS_DAY=3; /* 25 gr za każdą skróconą minutę (Patryk 6.12), najmniej 200 gr, 3 błogosławieństwa dziennie */
var KOS_OFF=[
  {id:'swieca',ico:'candles',name:'Świeca przy ołtarzu',min:15,desc:'Zapalasz świecę za wędrowców. Wyprawa wraca o 15 minut szybciej.'},
  {id:'msza',ico:'prayer',name:'Msza za wędrowców',min:60,desc:'Zakonnik odprawia mszę. Wyprawa wraca o godzinę szybciej.'},
  {id:'pelne',ico:'holy',name:'Pełne błogosławieństwo',min:0,desc:'Zakonnik błogosławi całą drogę. Wyprawa wraca od razu.'}];
var KOS_TALK={hello:['Szczęść Boże, wędrowcze.','Witaj w domu Bożym. Zostaw troski za progiem.','Pokój z tobą. Kogo dziś mamy polecić opiece?'],
  idle:['Każdy grosz idzie na dach i na świece.','Modlę się za tych, co są w drodze.','Kości to gra losu, ale opatrzność też ma coś do powiedzenia.','Dzwon bije na Anioł Pański. Nie spiesz się.','Ofiara dana z serca skraca każdą drogę.'],
  poke:['Ciszej, dziecko, to święte miejsce.','Nie ciągnij za habit!','Hehe, pobłogosławię i ciebie, ale za ofiarę.']};
function kosS(){const s=trS(),d=dayKey();if(!s.kos||s.kos.d!==d)s.kos={d,n:0};return s.kos}
function kosDur(m){const h=Math.floor(m/60),r=m%60;return h?h+' godz.'+(r?' '+r+' min':''):m+' min'}
function kosLeftN(){return Math.max(0,KOS_DAY-kosS().n)}
function kosIco(k,sz){return `<svg viewBox="0 0 512 512" style="width:${sz||30}px;height:${sz||30}px;color:#e9c873;fill:currentColor" aria-hidden="true">${KOS_ICO[k]||''}</svg>`}
/* ile minut skróci dana ofiara i ile kosztuje (przy obecnej wyprawie) */
/* odpust w niedzielę: wszystkie ofiary taniej */
var KOS_ODPUST=.3;
function kosOdpust(){return new Date(trNow()).getDay()===0}
function kosPrice(g){return kosOdpust()?Math.round(g*(1-KOS_ODPUST)/5)*5:g}
function kosCalc(of){const e=trExp();if(!e)return null;const left=Math.ceil(Math.max(0,e.t1-trNow())/60000);if(left<=0)return null;
  const m=of.min?Math.min(of.min,left):left,base=Math.max(KOS_MIN_PRICE,m*KOS_GR_MIN);return {m,left,full:m>=left,base,price:kosPrice(base)}}
/* darmowe świece za prośby zakonnika */
function kosQ(){const s=trS();s.kosq=s.kosq||{free:0,streak:0,last:'',done:''};return s.kosq}
function kosBless(id,free){const of=KOS_OFF.find(o=>o.id===id),e=trExp(),c=of&&kosCalc(of);if(!c||!trTimeOk())return '';
  if(free){const q=kosQ();if(id!=='swieca'||q.free<=0)return '';q.free--}
  else{if(kosLeftN()<=0)return 'Na dziś wystarczy. Zakonnik błogosławi najwyżej '+KOS_DAY+' razy dziennie.';
    if(SAVE.gr<c.price)return 'Za mało groszy na tę ofiarę.';
    SAVE.gr-=c.price;stat('grSpent',c.price);kosS().n++}
  stat('blessings');e.t1=c.full?trNow():Math.max(trNow(),e.t1-c.m*60000);saveGame();
  try{walletRender();coinSfx(5);vibe(30);trLabels()}catch(x){}return c.full?'ok-full':'ok'}
/* błogosławieństwo szczęścia: przez godzinę jeden darmowy przerzut na partię (karczmarz i przeciwnicy na szlaku; nie turniej, nie online) */
var KOS_LUCK={price:500,min:60};
function kosLuckLeft(){const l=trS().kosl;return l?Math.max(0,l.t1-trNow()):0}
function kosLuckBuy(){if(kosLuckLeft()>0)return 'Błogosławieństwo szczęścia już działa.';const p=kosPrice(KOS_LUCK.price);if(SAVE.gr<p)return 'Za mało groszy na tę ofiarę.';
  SAVE.gr-=p;stat('grSpent',p);stat('blessings');const n=trNow();trS().kosl={t1:n+KOS_LUCK.min*60000};saveGame();try{walletRender();coinSfx(5);vibe(30)}catch(x){}return 'ok'}
function kosLuckOk(){return kosLuckLeft()>0&&MODE==='ai'&&(!TOURN||TOURN.opp)&&S&&S.cur===0&&!S.lkUsed&&!(S.stake>0)} /* bez zakładów: inaczej farma groszy (przegląd ekonomii 6.12) */
{const _td=throwDice;throwDice=async function(act,forced){await _td(act,forced);
  try{if(!forced&&kosLuckOk()&&!options(act.map(d=>d.v)).length){S.lkUsed=1;const G0=S;msg('Pudło… ale błogosławieństwo szczęścia daje Ci drugi rzut!');toast('Błogosławieństwo szczęścia: rzucasz jeszcze raz!',2600);try{vibe(40)}catch(x){}
    await wait(1300);if(S!==G0)return;await _td(act,forced)}}catch(x){}}}
/* prośby zakonnika: raz dziennie przynieś surowce; nagroda: grosze (dużo więcej niż w skupie) i darmowa świeca; 7 dni z rzędu = trofeum */
var KOS_REQ=[
  {m:'miod',n:5,gr:150,t:'Potrzebuję miodu na świece woskowe i dla chorych braci.'},
  {m:'ryba',n:4,gr:120,t:'Jutro post. Przynieś ryb dla ubogich przy furcie.'},
  {m:'kamien',n:10,gr:150,t:'Mur przy dzwonnicy się sypie. Przydałby się kamień.'},
  {m:'drewno',n:8,gr:120,t:'Zimno w kaplicy. Przynieś drewna do pieca.'},
  {m:'kosc',n:4,gr:120,t:'Rzeźbię różańce z kości. Przyniesiesz trochę?'},
  {m:'ruda',n:6,gr:150,t:'Kowal ma wykuć nowe okucia do drzwi kościoła. Brakuje rudy.'},
  {m:'wegiel',n:6,gr:150,t:'W kadzielnicy i w piecu skończył się węgiel.'}];
var KOS_REQ_N={drewno:'Drewno',ruda:'Ruda żelaza',kamien:'Kamień',kosc:'Kość zwierzęca',ryba:'Ryba',miod:'Miód',wegiel:'Węgiel'},KOS_STREAK=7;
function kosReq(){const d=dayKey();let h=0;for(const c of d)h=(h*31+c.charCodeAt(0))>>>0;return KOS_REQ[h%KOS_REQ.length]}
function kosReqDo(){const q=kosQ(),r=kosReq(),d=dayKey();if(q.done===d)return '';if(trHave(r.m)<r.n)return 'Masz za mało: '+KOS_REQ_N[r.m]+'.';
  for(let i=0;i<r.n;i++)trTake(r.m);const y=dayKey(new Date(Date.now()-864e5));q.streak=q.last===y?q.streak+1:1;q.last=d;q.done=d;q.free++;SAVE.gr+=r.gr;stat('monkTasks');
  let tr='';if(q.streak>=KOS_STREAK){SAVE.trophies=SAVE.trophies||{};if(!SAVE.trophies.pielgrzym){SAVE.trophies.pielgrzym=Date.now();tr=1;try{pubT=0;pubPush()}catch(x){}}}
  saveGame();try{walletRender();coinSfx(5);vibe(30);if(typeof kuzInv==='function')kuzInv()}catch(x){}
  if(tr)setTimeout(()=>{toast('Nowe trofeum na półce w skrzyni: '+TROPHIES.pielgrzym.name+'.',5000);try{coinSfx(8)}catch(x){}},1800);return 'ok'}
TROPHIES.pielgrzym={name:'Różaniec pielgrzyma',sub:'Za '+KOS_STREAK+' dni z rzędu próśb zakonnika.',art:'rosary',metal:'gold',hidden:1};
{const _ta=trophyArt;trophyArt=function(a,dim,metal){if(a!=='rosary')return _ta(a,dim,metal);const m=TR_METAL[metal||'gold'],gid='trGr'+(metal||'gold'),g=dim?'#6a5a44':`url(#${gid})`,d=dim?'#4a3e2e':m[3];
  const defs=dim?'':`<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".45" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient></defs>`;
  let b='';for(let i=0;i<16;i++){const a2=(i/16)*Math.PI*2-Math.PI/2,x=32+15*Math.cos(a2),y=22+13*Math.sin(a2);if(i===4||i===12)continue;b+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${g}" stroke="${d}" stroke-width=".8"/>`}
  return `<svg viewBox="0 0 64 64" aria-hidden="true">${defs}<path d="M18 61h28l-3-5H21z" fill="${d}" opacity=".6"/>${b}<circle cx="32" cy="38" r="2.6" fill="${g}" stroke="${d}" stroke-width=".8"/><circle cx="32" cy="43" r="2.6" fill="${g}" stroke="${d}" stroke-width=".8"/><path d="M29.5 46h5v4h4v4h-4v4h-5v-4h-4v-4h4z" fill="${g}" stroke="${d}" stroke-width="1"/></svg>`}}
/* wolniejsze odnawianie Sił (Patryk 6.12: ładują się za szybko); jedzenie z karczmy dalej stawia od razu */
/* Patryk 6.12 wybrał 4/5/6 na godzinę (bez ulepszeń / Siennik / Kominek) */
SIL_RG=[4,5,5,6];
UPG.chata.lv[0].desc='Lepiej śpisz. Siły wracają 5 na godzinę zamiast 4.';UPG.chata.lv[2].desc='Ciepło i sucho. Siły wracają 6 na godzinę.';
{const st=document.createElement('style');st.textContent=`
.kos-exp{display:grid;grid-template-columns:52px 1fr;gap:10px;align-items:center}.kos-exp .mi,.kos-exp svg{width:48px;height:48px}
.kos-exp b{font:800 17px/1.15 "Alegreya Sans";color:#f6ead0}.kos-exp small{display:block;font:600 13.5px/1.3 "Alegreya Sans";color:#cdbb98;margin-top:3px}
.kos-exp .kos-left{font:800 22px/1 "Alegreya Sans";color:#e9c873;margin-top:4px}
.kos-bar{height:8px;border-radius:4px;background:#2a1a0c;margin:10px 0 2px;overflow:hidden}.kos-bar i{display:block;height:100%;background:linear-gradient(90deg,#8a6a3a,#e9c873)}
.kos-of{display:flex;flex-direction:column;gap:8px}.kos-it{display:grid;grid-template-columns:44px 1fr;gap:10px;padding:10px;border-radius:12px;background:#00000040;border:1px solid #8a6a3a44}
.kos-it.best{border-color:#e9c87399;background:#e9c87314}.kos-it.off{opacity:.55}.kos-it>svg{width:40px!important;height:40px!important}
.kos-it b{font:800 16px/1.15 "Alegreya Sans";color:#f6ead0}.kos-it p{margin:3px 0 4px;font:500 13.5px/1.3 "Alegreya Sans";color:#e2d2b0}
.kos-it small{display:block;font:600 13px/1.3 "Alegreya Sans";color:#cdbb98;margin:0 0 6px}.kos-it .btn{margin:0;min-height:42px;width:100%}
.kos-pr{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;margin:8px 0;background:#00000030;border:1px dashed #e9c87344;font:italic 600 14.5px/1.35 "Alegreya Sans";color:#efe2c4}
.kos-odp{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;margin:8px 0;background:linear-gradient(120deg,#6a4a12cc,#3a2408cc);border:1px solid #f0cf7a;font:700 15px/1.3 "Alegreya Sans";color:#fff2c8;box-shadow:0 0 14px #e9c87344}
.kos-odp b{color:#ffe08a}.kos-old{text-decoration:line-through;opacity:.6;font-weight:600;margin-left:4px}
.kos-req{display:grid;grid-template-columns:52px 1fr;gap:10px;align-items:center}.kos-req .mi{width:48px;height:48px}.kos-req b{font:800 16px/1.15 "Alegreya Sans";color:#f6ead0}.kos-req p{margin:3px 0 0;font:italic 500 14px/1.3 "Alegreya Sans";color:#e2d2b0}
.kos-rw{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.kos-rw span{padding:3px 9px;border-radius:10px;background:#e9c87322;border:1px solid #e9c87355;font:700 13px "Alegreya Sans";color:#f3dc9a}
.kos-stk{display:flex;gap:4px;align-items:center;margin:6px 0 8px;font:600 13px "Alegreya Sans";color:#cdbb98}.kos-stk i{width:14px;height:14px;border-radius:4px;background:#3a2a18;border:1px solid #8a6a3a}.kos-stk i.on{background:#e9c873;border-color:#f0cf7a}
.kos-card .btn{margin:0;min-height:42px;width:100%}.kos-luck{color:#9fe0b8;font:800 18px "Alegreya Sans"}
.kos-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px;margin:8px 0 4px;border-radius:14px;background:#00000050;border:1px solid #e9c87333}.kos-tabs button{min-height:40px;border:0;border-radius:10px;background:none;color:#e2d2b0;font:800 15px "Alegreya Sans";cursor:pointer}.kos-tabs button.on{background:linear-gradient(#e9c873,#c9a24a);color:#2a170a}
.kos-pr svg{flex:0 0 auto}.kos-day{display:flex;gap:6px;align-items:center;font:600 13px "Alegreya Sans";color:#cdbb98;margin:2px 0 0}.kos-day i{width:12px;height:12px;border-radius:50%;background:#e9c873;box-shadow:0 0 6px #e9c87388}.kos-day i.u{background:#3a2a18;box-shadow:none;border:1px solid #8a6a3a}
#kos{position:fixed;inset:0;z-index:3;overflow:hidden;background:#0c0705}#kos .vp-bg{position:absolute;inset:-40px;background:#1a0e07 url(v/kosciol.jpg) center/cover;filter:blur(26px) brightness(.4)}body.inkos #herald{display:none}`;document.head.appendChild(st)}
var KOS_TAB='exp';
function kosSheet(note,tab){if(tab)KOS_TAB=tab;const o=trOv(),sh=o.querySelector('.sheet'),e=trExp(),n=kosLeftN(),q=kosQ(),odp=kosOdpust();
  const pr=t=>`<div class="kos-pr">${kosIco('holy',26)}<span>Zakonnik: „${t}”</span></div>`;
  const pp=(base)=>odp&&kosPrice(base)!==base?`${fmtGr(kosPrice(base))}<span class="kos-old">${fmtGr(base)}</span>`:fmtGr(base);
  let h=nwHd(kosIco('church',34),'Kościół','Ofiara i błogosławieństwo. Wybierz, z czym przychodzisz do zakonnika.');
  if(odp)h+=`<div class="kos-odp">${kosIco('candles',30)}<span><b>Niedziela: odpust!</b> Wszystkie ofiary ${Math.round(KOS_ODPUST*100)}% taniej.</span></div>`;
  if(note)h+=nwSt(note,/^Za mało|^Na dziś|^Masz za mało|^Nie |już działa/.test(note)?'bad':'good');
  const req=kosReq(),rq=q.done===dayKey();
  h+=`<div class="kos-tabs" role="tablist">${[['exp','Wyprawa'],['luck','Szczęście'],['req','Prośba'+(rq?'':' •')]].map(([k,t])=>`<button type="button" role="tab" data-tab="${k}" class="${KOS_TAB===k?'on':''}">${t}</button>`).join('')}</div>`;
  if(KOS_TAB==='exp'){
    if(!e){h+=pr('Nikogo z twoich nie ma teraz w drodze. Wróć, gdy wyruszysz na wyprawę.');
      h+=`<div class="nw-card"><h4>Jak to działa</h4><p style="margin:0;font:500 14px/1.4 'Alegreya Sans';color:#e2d2b0">Wyślij wyprawę na Szlaku. Potem przyjdź tutaj: za każdą skróconą minutę płacisz ${KOS_GR_MIN} gr, najmniej ${KOS_MIN_PRICE} gr. Najwyżej ${KOS_DAY} błogosławieństwa dziennie.${q.free?` Masz też ${q.free} ${q.free===1?'darmową świecę':'darmowe świece'} od zakonnika.`:''}</p></div>
        <button type="button" class="btn p nw-go" data-a="trail">Idź na Szlak</button>`}
    else{const p=TR_PLACES[e.p]||{name:'Wyprawa'},left=e.t1-trNow(),done=left<=0,pc=Math.min(100,Math.max(0,(trNow()-e.t0)/Math.max(1,e.t1-e.t0)*100));
      h+=`<div class="nw-card"><h4>Twoja wyprawa</h4><div class="kos-exp">${NW_TIME}<div><b>${p.name}</b>${done?'<small>Już na miejscu! Idź na Szlak.</small>':`<small>Wraca za</small><div class="kos-left" data-kl>${trClock(left)}</div>`}</div></div><div class="kos-bar"><i data-kb style="width:${pc}%"></i></div></div>`;
      if(done)h+=pr('Droga pobłogosławiona. Twoi już są u celu.')+'<button type="button" class="btn p nw-go" data-a="trail">Idź na Szlak</button>';
      else{h+=pr(n?'Za każdą minutę krótszej drogi: '+KOS_GR_MIN+' groszy na kościół.':'Na dziś dość ofiar. Przyjdź jutro, dziecko.');
        h+=`<div class="nw-card"><h4>Ofiara</h4><div class="kos-day">Dziś jeszcze: ${Array.from({length:KOS_DAY},(_,i)=>`<i class="${i<n?'':'u'}"></i>`).join('')} <span>${n} z ${KOS_DAY}</span></div><div class="kos-of" style="margin-top:8px">`;
        if(q.free){const c=kosCalc(KOS_OFF[0]);if(c)h+=`<div class="kos-it best">${kosIco('candles',40)}<div><b>Darmowa świeca</b><p>Od zakonnika za prośbę. Nie liczy się do dziennego limitu.</p><small>Skraca o ${kosDur(c.m)} · masz ${q.free}</small><button type="button" class="btn p" data-free="1">Zapal za darmo</button></div></div>`}
        const seen=new Set();for(const of of KOS_OFF){const c=kosCalc(of);if(!c)continue;if(c.full&&of.min&&of.id!=='pelne')continue;if(seen.has(c.m))continue;seen.add(c.m);
          const can=n>0&&SAVE.gr>=c.price,best=of.id==='pelne'&&!q.free;
          h+=`<div class="kos-it${best?' best':''}${can?'':' off'}">${kosIco(of.ico,40)}<div><b>${of.name}</b><p>${of.desc}</p><small>Skraca o ${kosDur(c.m)}${c.full?' (do końca)':''}${c.m*KOS_GR_MIN<KOS_MIN_PRICE?' · najmniejsza ofiara':''}</small>
            <button type="button" class="btn ${can?'p':''}" data-of="${of.id}" ${can?'':'disabled'}>${n?(SAVE.gr>=c.price?'Ofiaruj ':'Brakuje groszy: ')+pp(c.base):'Jutro znowu'}</button></div></div>`}
        h+=`</div></div>`}}}
  else if(KOS_TAB==='luck'){const l=kosLuckLeft();
    h+=pr(l?'Opatrzność nad tobą czuwa. Graj śmiało.':'Kości to gra losu. Ale los można trochę prosić o łaskę.');
    h+=`<div class="nw-card kos-card"><h4>Błogosławieństwo szczęścia</h4><div class="kos-it best" style="margin-bottom:8px">${kosIco('prayer',40)}<div><b>Darmowy przerzut</b><p>Przez ${KOS_LUCK.min} minut: gdy w partii wypadnie Ci pudło, raz na partię rzucasz jeszcze raz za darmo.</p><small>Działa z przeciwnikami na Szlaku i z karczmarzem w grze bez zakładu. Nie działa przy zakładach, w turnieju ani online.</small></div></div>
      ${l?`<div class="kos-luck">Działa jeszcze: <span data-ll>${trClock(l)}</span></div>`:`<button type="button" class="btn ${SAVE.gr>=kosPrice(KOS_LUCK.price)?'p':''}" data-luck="1" ${SAVE.gr>=kosPrice(KOS_LUCK.price)?'':'disabled'}>${SAVE.gr>=kosPrice(KOS_LUCK.price)?'Ofiaruj ':'Brakuje groszy: '}${pp(KOS_LUCK.price)}</button>`}</div>`}
  else{const have=trHave(req.m),ok=have>=req.n;
    h+=pr(rq?'Bóg zapłać za dzisiejszą pomoc. Jutro będę miał nową prośbę.':req.t);
    h+=`<div class="nw-card kos-card"><h4>Prośba na dziś</h4><div class="kos-req">${matIco(req.m)||kosIco('holy',44)}<div><b>Przynieś: ${req.n} × ${KOS_REQ_N[req.m]}</b><p>Masz ${have}.</p></div></div>
      <div class="kos-rw"><span>Nagroda: ${fmtGr(req.gr)}</span><span>+ darmowa świeca (−15 min wyprawy)</span></div>
      <div class="kos-stk">Dni z rzędu: ${Array.from({length:KOS_STREAK},(_,i)=>`<i class="${i<Math.min(KOS_STREAK,q.last===dayKey()||q.last===dayKey(new Date(Date.now()-864e5))?q.streak:0)?'on':''}"></i>`).join('')}</div>
      <p style="margin:0 0 8px;font:500 13px/1.3 'Alegreya Sans';color:#cdbb98">${SAVE.trophies&&SAVE.trophies.pielgrzym?'Masz już trofeum: '+TROPHIES.pielgrzym.name+'.':'Za '+KOS_STREAK+' dni z rzędu dostaniesz trofeum: '+TROPHIES.pielgrzym.name+'.'}</p>
      ${rq?'<button type="button" class="btn" disabled>Zrobione na dziś ✓</button>':`<button type="button" class="btn ${ok?'p':''}" data-req="1" ${ok?'':'disabled'}>${ok?'Oddaj zakonnikowi':'Brakuje: '+(req.n-have)+' × '+KOS_REQ_N[req.m]}</button>`}</div>`}
  h+=`<button type="button" class="btn nw-back" data-a="close">Wróć</button>`;
  sh.innerHTML=`<div class="nw">${h}</div>`;
  sh.querySelector('[data-a=close]').onclick=()=>o.classList.remove('show');
  sh.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{try{sfxUI()}catch(x){}kosSheet('',b.dataset.tab)});
  const tg=sh.querySelector('[data-a=trail]');if(tg)tg.onclick=()=>{o.classList.remove('show');try{kosHide();hideScenes()}catch(x){}trOpen()};
  const res=r=>{if(r==='ok-full'){kosSheet('Błogosławieństwo udzielone! Wyprawa już jest u celu.');kosSay('Idź z Bogiem. Twoi już są na miejscu.')}else if(r==='ok'){kosSheet('Błogosławieństwo udzielone! Wyprawa wróci szybciej.');kosSay('Bóg zapłać. Droga będzie krótsza.')}else if(r)kosSheet(r)};
  sh.querySelectorAll('[data-of]').forEach(b=>b.onclick=()=>res(kosBless(b.dataset.of)));
  const fr=sh.querySelector('[data-free]');if(fr)fr.onclick=()=>res(kosBless('swieca',1));
  const lk=sh.querySelector('[data-luck]');if(lk)lk.onclick=()=>{const r=kosLuckBuy();if(r==='ok'){kosSheet('Błogosławieństwo szczęścia działa przez '+KOS_LUCK.min+' minut.');kosSay('Niech ci kości sprzyjają.')}else kosSheet(r)};
  const rb=sh.querySelector('[data-req]');if(rb)rb.onclick=()=>{const r=kosReqDo();if(r==='ok'){kosSheet('Dziękuję! Dostajesz '+fmtGr(req.gr)+' i darmową świecę.');kosSay('Bóg zapłać, dobry człowieku.')}else if(r)kosSheet(r)};
  o.classList.add('show')}
/* żywy licznik w oknie */
setInterval(()=>{const sh=document.querySelector('#trOv.show .sheet');if(!sh)return;const ll=sh.querySelector('[data-ll]');if(ll){const l=kosLuckLeft();if(l<=0)return kosSheet();ll.textContent=trClock(l)}const kl=sh.querySelector('[data-kl]');if(!kl)return;const e=trExp();if(!e||e.t1<=trNow())return kosSheet();
  kl.textContent=trClock(e.t1-trNow());const b=sh.querySelector('[data-kb]');if(b)b.style.width=Math.min(100,(trNow()-e.t0)/Math.max(1,e.t1-e.t0)*100)+'%'},1000);

/* ---------- budynek we wsi: kościół na wzgórzu (prawa góra) ---------- */
BLD_INFO.kosciol={name:'Kościół',sub:'Błogosławieństwo na drogę'};
PICON.church='<path d="M12 1v4M10 3h4M12 5l-4 5v3H4v9h16v-9h-4v-3zM10 22v-4a2 2 0 0 1 4 0v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>';
PSPOTS.kosciol={r:[.75,.165,.96,.30],a:[.86,.205],icon:'church'};
(function kosSpot(){const V=VIL,img=document.querySelector('#vPaint .vp-img');if(!V||!V.paint||!img)return;if(img.querySelector('.vp-hit[data-k=kosciol]'))return;
  const h=document.createElement('button');h.type='button';h.className='vp-hit';h.dataset.k='kosciol';h.setAttribute('aria-label','Kościół');const [x0,y0,x1,y1]=PSPOTS.kosciol.r;
  Object.assign(h.style,{left:x0*100+'%',top:y0*100+'%',width:(x1-x0)*100+'%',height:(y1-y0)*100+'%'});h.onclick=()=>vTap('kosciol');img.appendChild(h);V.bld.kosciol={anchor:null};
  if(V.loaded){vPaintLabels();vPaintLayout();try{vBadges()}catch(e){}}})();
/* wnętrze: pionowy obrazek v/kosciol.jpg (941×1672) od Patryka; Patryk 6.12: kaplica z zakonnikiem i misą ofiarną; dopóki obrazka nie ma, okno ofiary otwiera się prosto z wioski */
var KOS_SPOTS={
  oltarz:{r:[.50,.46,.84,.80],a:[.66,.81],icon:'church',name:'Misa ofiarna',sub:'Ofiara i błogosławieństwo'},
  door:{r:[.3,.88,.7,1],a:[.42,.93],icon:'door',name:'Wróć do wioski',sub:'Wyjście na plac'}};
var KOS={el:null,labels:{},img:null,T:{timer:0,hide:0,last:''}};
(function(){const im=new Image();im.onload=()=>{KOS.img=true};im.onerror=()=>{KOS.img=false};im.src='v/kosciol.jpg?v='+VERSION})();
function kosBuild(){if(KOS.el)return;const el=document.createElement('div');el.id='kos';el.hidden=true;
  el.innerHTML=`<div class="vp-bg"></div><div class="tv-img"><img alt="Kościół"></div><div class="tv-labels"></div><div class="tv-top"><button type="button" class="tv-back" id="kosBack">← Wioska</button><span class="tv-purse" id="kosPurse"></span></div><div class="tv-name">Kościół</div>`;
  document.body.appendChild(el);KOS.el=el;const img=el.querySelector('.tv-img');
  for(const [k,sp] of Object.entries(KOS_SPOTS)){const h=document.createElement('button');h.type='button';h.className='vp-hit';h.setAttribute('aria-label',sp.name);const [x0,y0,x1,y1]=sp.r;Object.assign(h.style,{left:x0*100+'%',top:y0*100+'%',width:(x1-x0)*100+'%',height:(y1-y0)*100+'%'});h.onclick=()=>kosTap(k);img.appendChild(h);
    const b=document.createElement('button');b.type='button';b.className='vl pl';b.innerHTML=`<b><svg viewBox="0 0 24 24" aria-hidden="true">${sp.icon==='door'?KUZ_ICON.door:PICON.church}</svg>${sp.name}</b><small>${sp.sub}</small>`;b.onclick=()=>kosTap(k);el.querySelector('.tv-labels').appendChild(b);KOS.labels[k]=b}
  const p=document.createElement('button');p.type='button';p.className='vp-hit';p.setAttribute('aria-label','Zagadaj do zakonnika');Object.assign(p.style,{left:'56%',top:'35%',width:'22%',height:'11%',zIndex:2});p.onclick=()=>{kosSay(kosPick(KOS_TALK.poke));kosIdle()};img.appendChild(p);
  $('#kosBack').onclick=kosHide;const im=el.querySelector('img');im.onload=kosLayout;im.src='v/kosciol.jpg?v='+VERSION;addEventListener('resize',()=>setTimeout(kosLayout,120))}
function kosLayout(){if(!KOS.el||KOS.el.hidden)return;const W=innerWidth,H=innerHeight,ar=941/1672,box=KOS.el.querySelector('.tv-img');let w,h;if(W/H<ar){w=W*1.03;h=w/ar;if(h>H*1.15){h=H*1.15;w=h*ar}}else{h=H;w=h*ar}
  const x=(W-w)/2,y=(H-h)*.5;Object.assign(box.style,{width:w+'px',height:h+'px',left:x+'px',top:y+'px'});
  for(const [k,b] of Object.entries(KOS.labels)){const [ax,ay]=KOS_SPOTS[k].a;let lx=x+ax*w,ly=y+ay*h;const bw=(b.offsetWidth||150)/2+6;lx=Math.max(bw,Math.min(W-bw,lx));ly=Math.max(70,Math.min(H-60,ly));b.style.left=lx+'px';b.style.top=ly+'px'}
  $('#kosPurse').textContent=fmtGr(SAVE.gr)}
function kosPick(l){let t;do{t=l[Math.floor(Math.random()*l.length)]}while(l.length>1&&t===KOS.T.last);KOS.T.last=t;return t}
function kosSay(t){if(!KOS.el||KOS.el.hidden)return;let b=KOS.el.querySelector('.tv-say');if(!b){b=document.createElement('div');b.className='tv-say small';b.setAttribute('role','status');KOS.el.querySelector('.tv-labels').appendChild(b)}
  b.textContent=t;b.classList.remove('show');void b.offsetWidth;b.classList.add('show');
  const r=KOS.el.querySelector('.tv-img').getBoundingClientRect(),W=innerWidth,bw=Math.min(170,W-24);b.style.maxWidth=bw+'px';const half=(b.offsetWidth||bw)/2,x=r.left+r.width*.67,cx=Math.max(half+8,Math.min(W-half-8,x));
  b.style.left=cx+'px';b.style.top=Math.max(70,r.top+r.height*.27)+'px';b.style.setProperty('--tail',(x-cx)+'px');clearTimeout(KOS.T.hide);KOS.T.hide=setTimeout(()=>b.classList.remove('show'),4200)}
function kosIdle(){clearTimeout(KOS.T.timer);KOS.T.timer=setTimeout(()=>{if(KOS.el&&!KOS.el.hidden&&!document.querySelector('.ov.show'))kosSay(kosPick(KOS_TALK.idle));if(KOS.el&&!KOS.el.hidden)kosIdle()},9000+Math.random()*6000)}
function kosOpen(){try{sfxUI()}catch(e){}if(KOS.img!==true)return kosSheet();kosBuild();KOS.el.hidden=false;document.body.classList.add('inkos');kosLayout();requestAnimationFrame(kosLayout);setTimeout(()=>kosSay(kosPick(KOS_TALK.hello)),700);kosIdle()}
function kosHide(){if(!KOS.el)return;clearTimeout(KOS.T.timer);KOS.el.hidden=true;document.body.classList.remove('inkos')}
function kosTap(k){try{sfxUI()}catch(e){}if(k==='door')return kosHide();if(k==='oltarz')return kosSheet()}
{const _ob=openBuilding;openBuilding=function(b){if(b==='kosciol')return kosOpen();return _ob(b)}}
{const _hs=hideScenes;hideScenes=function(){try{kosHide()}catch(e){}return _hs()}}
/* TEST: wyprawa z prawdziwym czasem, żeby było co skracać (w teście wyprawy wracają od razu) */
if(KTEST){const bar=document.getElementById('ktestBar');if(bar){const b=document.createElement('button');b.type='button';b.textContent='Kościół';b.onclick=()=>{document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));kosOpen()};bar.appendChild(b);
  const b2=document.createElement('button');b2.type='button';b2.textContent='Wyprawa 2 h';b2.onclick=()=>{const s=trS();if(s.exp){toast('Już trwa wyprawa. Odbierz ją albo pobłogosław.');return}const n=trNow();s.exp={p:'kamien',t0:n,t1:n+120*60000};saveGame();try{trLabels()}catch(e){}toast('Próbna wyprawa do Kamieniołomu na 2 godziny. Idź do Kościoła, żeby ją skrócić.',4500)};bar.appendChild(b2)}}
/* ---------- strawa: uczta z błogosławieństwem szczęścia, ostrzeżenie przed przejedzeniem ponad 100 Sił ---------- */
{const _tf=trFood;trFood=function(){_tf();const sh=trOv().querySelector('.sheet'),sil=trSily(),s=trS();
  const u=sh.querySelector('[data-f=uczta]');if(u){const sm=u.parentElement.querySelector('.plus');if(sm&&!sm.dataset.k){sm.dataset.k=1;sm.insertAdjacentHTML('afterend','<small class="plus">+ godzina błogosławieństwa szczęścia</small>')}}
  sh.querySelectorAll('[data-f]').forEach(b=>{const f=TR_FOOD.find(x=>x.k===b.dataset.f);if(!f||b.disabled)return;const lost=f.daily?0:Math.max(0,sil+f.sily-TR_MAX);const orig=b.onclick;
    b.onclick=e=>{if(lost>0&&!b.dataset.ok){b.dataset.ok=1;b.classList.remove('p');b.innerHTML=`Na pewno? Przepadnie ${lost} Sił`;setTimeout(()=>{if(b.isConnected&&b.dataset.ok){delete b.dataset.ok;b.classList.add('p');b.textContent=fmtGr(f.price)}},3500);return}
      const before=s.feast;orig&&orig.call(b,e);if(f.daily&&s.feast!==before){const n=trNow(),l=s.kosl&&s.kosl.t1>n?s.kosl.t1:n;s.kosl={t1:l+KOS_LUCK.min*60000};saveGame();toast('Uczta! Siły pełne i godzina błogosławieństwa szczęścia: raz na partię darmowy przerzut po pudle.',5000)}}})}}
/* TEST: przełącznik „prawdziwe Siły” */
if(KTEST){const bar=document.getElementById('ktestBar');if(bar){const b=document.createElement('button');b.type='button';const lab=()=>{b.textContent=window.__realSily?'Siły: prawdziwe':'Siły: pełne'};lab();
  b.onclick=()=>{window.__realSily=!window.__realSily;try{localStorage.setItem('kosci-test-realsily',window.__realSily?'1':'0')}catch(e){}lab();toast(window.__realSily?'Siły jak w grze: wracają '+silRg()+' na godzinę, wyprawy je zużywają. Do skracania czasu użyj __trShift albo Kościoła.':'Siły znowu zawsze pełne (test).',4500);try{trLabels()}catch(e){}};bar.appendChild(b)}}
/* ---------- 3. Kościół: osobne duże przyciski zamiast małych zakładek (Patryk 7.12, w grze od 2.35) ---------- */
{const _ks=kosSheet;kosSheet=function(note,tab){const r=_ks.apply(this,arguments);const sh=trOv().querySelector('.sheet'),box=sh&&sh.querySelector('.kos-tabs');if(!box)return r;
  const e=trExp(),l=kosLuckLeft(),q=kosQ(),rq=q.done===dayKey(),req=kosReq();
  const sub={exp:e?(e.t1>trNow()?'Wraca za '+trLeft(e.t1-trNow()):'Już na miejscu'):'Skróć drogę wyprawy',luck:l?'Działa: '+trLeft(l):'Darmowy przerzut',req:rq?'Na dziś zrobione':req.n+' × '+KOS_REQ_N[req.m]};
  const ico={exp:'candles',luck:'prayer',req:'holy'},nm={exp:'Wyprawa',luck:'Szczęście',req:'Prośba'};
  box.classList.add('kos-big');box.querySelectorAll('[data-tab]').forEach(b=>{const k=b.dataset.tab;b.setAttribute('aria-pressed',KOS_TAB===k);
    b.innerHTML=`${kosIco(ico[k],30)}<b>${nm[k]}</b><small>${sub[k]}</small>${k==='req'&&!rq?'<i class="kos-dot" aria-label="nowa prośba"></i>':''}`});
  return r}}
{const st=document.createElement('style');st.textContent=`
.kos-tabs.kos-big{gap:8px;padding:0;background:none;border:0;margin:6px 0 10px}
.kos-tabs.kos-big button{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;min-height:96px;padding:10px 4px;border-radius:14px;background:#00000045;border:1.5px solid #8a6a3a66;color:#e2d2b0}
.kos-tabs.kos-big button.on{border-color:#e9c873;background:linear-gradient(160deg,#6a4a1888,#2a1a0c88);box-shadow:0 0 12px #e9c87333}
.kos-tabs.kos-big b{font:800 15px/1.1 "Alegreya Sans";color:#f6ead0}.kos-tabs.kos-big small{font:600 12px/1.2 "Alegreya Sans";color:#cdbb98;text-align:center}
.kos-tabs.kos-big .kos-dot{position:absolute;top:7px;right:9px;width:10px;height:10px;border-radius:50%;background:#e9c873;box-shadow:0 0 8px #e9c873}`;document.head.appendChild(st)}
