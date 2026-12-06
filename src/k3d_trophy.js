/* ================= TROFEA: półka w skrzyni, dzwonki Mikołaja i puchary za miejsca 1–3 ================= */
const TROPHY_XMAS_DAY='2026-12-06';
const TROPHIES={
  xmas1:{name:'Złoty dzwonek Mikołaja',sub:'1. miejsce w turnieju mikołajkowym, 6 grudnia 2026.',art:'bell',metal:'gold'},
  xmas2:{name:'Srebrny dzwonek Mikołaja',sub:'2. miejsce w turnieju mikołajkowym, 6 grudnia 2026.',art:'bell',metal:'silver'},
  xmas3:{name:'Brązowy dzwonek Mikołaja',sub:'Półfinał turnieju mikołajkowego, 6 grudnia 2026.',art:'bell',metal:'bronze'},
  t1:{name:'Złoty puchar turnieju',sub:'Za 1. miejsce w niedzielnym turnieju.',art:'cup',metal:'gold',count:1},
  t2:{name:'Srebrny puchar turnieju',sub:'Za 2. miejsce w niedzielnym turnieju.',art:'cup',metal:'silver',count:1},
  t3:{name:'Brązowy puchar turnieju',sub:'Za 3. miejsce (dawniej półfinał) w niedzielnym turnieju.',art:'cup',metal:'bronze',count:1}
};
TROPHIES.szansa1={name:'Złota czapka Mikołaja',sub:'1. miejsce w Turnieju drugiej szansy, 6 grudnia 2026.',art:'hat',metal:'gold',hidden:1};
TROPHIES.szansa2={name:'Srebrna czapka Mikołaja',sub:'2. miejsce w Turnieju drugiej szansy, 6 grudnia 2026.',art:'hat',metal:'silver',hidden:1};
TROPHIES.szansa3={name:'Brązowa czapka Mikołaja',sub:'3. miejsce w Turnieju drugiej szansy, 6 grudnia 2026.',art:'hat',metal:'bronze',hidden:1};
for(const [k,n,ev,day] of [['wig',['Złota choinka','Srebrna choinka','Brązowa choinka'],'Turnieju wigilijnym','24 grudnia 2026'],['syl',['Złota statuetka „Sylwester 2026”','Srebrna statuetka „Sylwester 2026”','Brązowa statuetka „Sylwester 2026”'],'Turnieju sylwestrowym','31 grudnia 2026']])
  n.forEach((x,i)=>{TROPHIES[k+(i+1)]={name:x,sub:`${i+1}. miejsce w ${ev}, ${day}.`,art:k==='wig'?'tree':'y2026',metal:['gold','silver','bronze'][i],hidden:1}});
/* specjalne trofea niedzielnych turniejów: dzień (czas polski) → zestaw 1–3 miejsca */
const TROPHY_DAYS={'2026-12-13':{id:'snow',art:'flake',title:'Turniej śnieżynek',names:['Złota śnieżynka','Srebrna śnieżynka','Brązowa śnieżynka']}};
for(const [day,sp] of Object.entries(TROPHY_DAYS))sp.names.forEach((n,i)=>{TROPHIES[sp.id+(i+1)]={name:n,sub:`${i+1}. miejsce: ${sp.title}, ${new Date(day+'T12:00').toLocaleDateString('pl-PL',{day:'numeric',month:'long',year:'numeric'})}.`,art:sp.art,metal:['gold','silver','bronze'][i],hidden:1}});
const trophySpecial=T=>TROPHY_DAYS[trophyDay(T)]||null;
const TR_METAL={gold:['#fff2b0','#e3b23c','#8a5a12','#7a5414'],silver:['#ffffff','#c9ced6','#6d7480','#4e545e'],bronze:['#ffd9b0','#c07a3a','#6a3a14','#5a3010']};
function trophyArt(a,dim,metal){
  const m=TR_METAL[metal||'gold'],gid='trG'+(metal||'gold'),g=dim?'#6a5a44':`url(#${gid})`,d=dim?'#4a3e2e':m[3];
  const defs=dim?'':`<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".45" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient></defs>`;
  if(a==='vip')return `<svg viewBox="0 0 64 64" aria-hidden="true">${defs}<path d="M32 4l2.6 5.3 5.8.8-4.2 4.1 1 5.8L32 17.3 26.8 20l1-5.8-4.2-4.1 5.8-.8z" fill="${g}" stroke="${d}" stroke-width="1"/><circle cx="32" cy="25" r="4.2" fill="${g}" stroke="${d}" stroke-width="1.2"/><path d="M25 44c0-8 2-13 7-13s7 5 7 13z" fill="${g}" stroke="${d}" stroke-width="1.2"/><path d="M25.5 34l-5-6M38.5 34l5-6" stroke="${d}" stroke-width="3.2" stroke-linecap="round"/><path d="M25.5 34l-5-6M38.5 34l5-6" stroke="${g}" stroke-width="2" stroke-linecap="round"/><path d="M20 44h24v4H20z" fill="${g}" stroke="${d}" stroke-width="1.2"/><path d="M15 48h34v11H15z" fill="${dim?'#3e3426':'#2a1a0c'}" stroke="${d}" stroke-width="1.5"/><rect x="18" y="50.5" width="28" height="6" rx="1" fill="${g}"/><text x="32" y="55.6" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="5.6" fill="${dim?'#3e3426':'#3a2208'}" letter-spacing=".4">V.I.P.</text></svg>`;
  if(a==='flake'){const arm=r=>`<g transform="rotate(${r} 32 30)"><path d="M32 30V6M32 12l-5-5M32 12l5-5M32 20l-7-6M32 20l7-6" fill="none" stroke="${d}" stroke-width="6.4" stroke-linecap="round"/><path d="M32 30V6M32 12l-5-5M32 12l5-5M32 20l-7-6M32 20l7-6" fill="none" stroke="${g}" stroke-width="3.6" stroke-linecap="round"/></g>`;
    return `<svg viewBox="0 0 64 64" aria-hidden="true">${defs}<path d="M20 61h24l-3-5H23z" fill="${d}" opacity=".6"/><path d="M30 53h4v4h-4z" fill="${d}"/>${[0,60,120,180,240,300].map(arm).join('')}<circle cx="32" cy="30" r="5.5" fill="${g}" stroke="${d}" stroke-width="1.6"/><circle cx="30.5" cy="28.5" r="1.6" fill="#fff" opacity=".6"/></svg>`}
  if(a==='hat')return `<svg viewBox="0 0 64 64" aria-hidden="true">${defs}<path d="M16 58h32l-3-5H19z" fill="${d}" opacity=".6"/><path d="M13 45C14 28 22 13 36 10C44 8 52 13 52 21C52 25 49 27 46 26C45 23 43 21 40 21C45 28 48 36 50 45Z" fill="${g}" stroke="${d}" stroke-width="1.6" stroke-linejoin="round"/><path d="M11 44c0-3 3-5 6-5h30c3 0 6 2 6 5v3c0 3-3 5-6 5H17c-3 0-6-2-6-5z" fill="#fbf4e4" stroke="${dim?'#4a3e2e':'#b9a884'}" stroke-width="1.4"/>${[17,24,31,38,45].map(x=>`<circle cx="${x}" cy="45.5" r="1.3" fill="${dim?'#4a3e2e':'#d9ccae'}"/>`).join('')}<circle cx="47" cy="29" r="5.5" fill="#fbf4e4" stroke="${dim?'#4a3e2e':'#b9a884'}" stroke-width="1.4"/><path d="M26 20c3-5 8-8 13-8" fill="none" stroke="#fff" stroke-width="1.6" opacity=".45" stroke-linecap="round"/></svg>`;
  if(a==='tree')return `<svg viewBox="0 0 64 64" aria-hidden="true">${defs}<path d="M18 61h28l-3-5H21z" fill="${d}" opacity=".6"/><path d="M28 47h8v9h-8z" fill="${d}"/><path d="M32 9L20 25h6L15 38h7L10 50h44L42 38h7L38 25h6z" fill="${g}" stroke="${d}" stroke-width="1.6" stroke-linejoin="round"/><path d="M32 3l1.8 3.7 4 .6-2.9 2.8.7 4L32 12.2 28.4 14l.7-4-2.9-2.8 4-.6z" fill="${dim?'#6a5a44':'#ffe46a'}" stroke="${d}" stroke-width=".8"/>${dim?'':[[27,22,'#c8202a'],[37,30,'#2f6fd0'],[24,35,'#ffe46a'],[40,44,'#c8202a'],[22,46,'#2f6fd0'],[32,40,'#fff']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="2.3" fill="${c}" stroke="#0006" stroke-width=".5"/>`).join('')+'<path d="M25 20c2-3 4-6 6-8" stroke="#fff8d8" stroke-width="1.8" fill="none" opacity=".7"/>'}</svg>`;
  if(a==='y2026')return `<svg viewBox="0 0 64 64" aria-hidden="true">${defs}<path d="M14 61h36l-3-5H17z" fill="${d}" opacity=".6"/><path d="M16 46h32v10H16z" fill="${g}" stroke="${d}" stroke-width="1.5"/><text x="32" y="54" text-anchor="middle" font-family="Georgia,serif" font-weight="800" font-size="8.5" fill="${d}">2026</text><path d="M29 38h6v8h-6z" fill="${g}" stroke="${d}" stroke-width="1.2"/><circle cx="32" cy="24" r="12" fill="${g}" stroke="${d}" stroke-width="1.6"/><circle cx="32" cy="24" r="8.5" fill="none" stroke="${d}" stroke-width="1"/><path d="M32 24V17M32 24l5 3" stroke="${d}" stroke-width="2" stroke-linecap="round"/>${dim?'':`<g stroke-linecap="round" stroke-width="1.8">${[[10,8,'#ff5a6a'],[54,9,'#5ad0ff'],[8,30,'#ffd04a'],[56,32,'#9aff7a']].map(([x,y,c])=>[0,1,2,3,4,5,6,7].map(k=>{const a=k*.785;return `<path d="M${x+Math.cos(a)*2} ${y+Math.sin(a)*2}L${(x+Math.cos(a)*5.5).toFixed(1)} ${(y+Math.sin(a)*5.5).toFixed(1)}" stroke="${c}"/>`}).join('')).join('')}</g><path d="M25 17c2-3 5-4 7-4" stroke="#fff8d8" stroke-width="2" fill="none" opacity=".7"/>`}</svg>`;
  if(a==='bell')return `<svg viewBox="0 0 64 64" aria-hidden="true">${defs}<path d="M32 9c-10 0-15 8-15 18v9l-5 8h40l-5-8v-9c0-10-5-18-15-18z" fill="${g}" stroke="${d}" stroke-width="1.5"/><circle cx="32" cy="49" r="4.5" fill="${g}" stroke="${d}" stroke-width="1.5"/><path d="M26 7c2-3 10-3 12 0" fill="none" stroke="#b3121b" stroke-width="3" stroke-linecap="round"/><path d="M38 7l7-3-2 7zM26 7l-7-3 2 7z" fill="#c8202a"/><path d="M22 22c2-6 6-9 10-9" stroke="#fff8d8" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/><circle cx="18" cy="14" r="1.6" fill="#fff"/><circle cx="48" cy="19" r="1.2" fill="#fff"/><circle cx="51" cy="40" r="1.4" fill="#fff"/></svg>`;
  return `<svg viewBox="0 0 64 64" aria-hidden="true">${defs}<path d="M18 10h28v8c0 10-6 17-14 17s-14-7-14-17z" fill="${g}" stroke="${d}" stroke-width="1.5"/><path d="M18 14h-6c0 8 4 12 9 12M46 14h6c0 8-4 12-9 12" fill="none" stroke="${d}" stroke-width="2.5"/><path d="M29 35h6v9h-6z" fill="${g}" stroke="${d}" stroke-width="1.2"/><path d="M21 44h22v5H21zM18 49h28v6H18z" fill="${g}" stroke="${d}" stroke-width="1.5"/>${dim?'':'<path d="M23 15c0 6 2 10 5 13" stroke="#fff8d8" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>'}</svg>`;
}
function trophyHave(id){const T=SAVE.trophies||{};if(id==='t1')return Math.max((SAVE.stats&&SAVE.stats.tournWins)||0,T.t1||0);return T[id]?(TROPHIES[id].count?T[id]:1):0}
function trophyDay(T){try{return new Date(T).toLocaleDateString('sv-SE',{timeZone:'Europe/Warsaw'})}catch(e){return ''}}
function trophyAward(T,place){
  if(!(place>=1&&place<=3))return;SAVE.trophies=SAVE.trophies||{};const tr=SAVE.trophies;
  tr['t'+place]=(place===1?Math.max(tr.t1||0,((SAVE.stats&&SAVE.stats.tournWins)||1)-1):(tr['t'+place]||0))+1;
  let x='';if(trophyDay(T)===TROPHY_XMAS_DAY&&!tr['xmas'+place]){tr['xmas'+place]=Date.now();x=TROPHIES['xmas'+place].name}
  {const sp=trophySpecial(T);if(sp&&!tr[sp.id+place]){tr[sp.id+place]=Date.now();x=TROPHIES[sp.id+place].name}}
  saveGame();try{pubT=0;pubPush()}catch(e){}
  const c=TROPHIES['t'+place].name;
  setTimeout(()=>{toast(x?`Nowe trofea na półce w skrzyni: ${x}, ${c}.`:`Nowe trofeum na półce w skrzyni: ${c}.`);try{coinSfx(8)}catch(e){}},2500);
}
(function(){
  SHOP_TABS.trophy={label:'Trofea',list:()=>({}),chestOnly:1};
  const _r=shopRender;
  shopRender=function(note){_r(note);if(shopMode!=='chest'||shopTab!=='trophy')return;
    $('#shopHint').textContent='Trofea dostaje najlepsza trójka turnieju. Widać je też w Twoim profilu.';
    /* tylko zdobyte trofea, bez pustych miejsc; nowe dopisują się na końcu (kolejność wg czasu zdobycia) */
    const ST=SAVE.trophies||{},when=id=>{const v=+ST[id]||0;return v>1e12?v:0};
    const got=Object.keys(TROPHIES).filter(id=>trophyHave(id)).sort((a,b)=>when(a)-when(b));
    $('#shopList').innerHTML=got.length?'<div class="tr-shelf">'+got.map(id=>{const t=TROPHIES[id],n=trophyHave(id);
      return `<div class="tr-slot">${trophyArt(t.art,0,t.metal)}<b>${t.name}</b><small>${t.sub}</small>${t.count?`<em>× ${n}</em>`:''}</div>`}).join('')+'</div>'
      :`<div class="tr-shelf"><div class="tr-slot empty" style="grid-column:1/-1">${trophyArt('cup',1)}<b>Półka czeka na pierwsze trofeum</b></div></div>`};
  const _p=pubData;
  pubData=function(){const d=_p();d.troph=Object.keys(TROPHIES).map(id=>{const n=trophyHave(id);return n?(TROPHIES[id].count?id+':'+n:id):''}).filter(Boolean).join(',');return d};
})();
function trophyProfile(d){
  const el=$('#profTroph'),lb=$('#profTrL');if(!el)return;
  const h=String(d&&d.troph||'').split(',').map(x=>x.split(':')).filter(([id])=>TROPHIES[id]).map(([id,n])=>{const t=TROPHIES[id];
    return `<span class="tr-mini" title="${esc(t.name)}">${trophyArt(t.art,0,t.metal)}<small>${t.name}${n>1?' × '+n:''}</small></span>`}).join('');
  el.innerHTML=h;el.hidden=lb.hidden=!h;
}

/* ================= PREZENT VIP od Siemowita (wybrane nicki) ================= */
const VIP={flag:'vip2026',nicks:['Piotrek','Staszko'],gr:1000,skin:'vip',troph:'vip'};
const VPREV=/[?&]vip=podglad\b/.test(location.search);
SKINS.vip={name:'Przyjaciel karczmy',c:['#3e342d','#1c1612','#070504'],p:['#ff6b7a','#8a0a1a'],price:0,gift:1,frame:1};
TROPHIES.vip={name:'Statuetka V.I.P.',sub:'Prezent od Siemowita, właściciela karczmy, dla wyjątkowego gościa.',art:'vip',metal:'gold',hidden:1};
function vipMine(){const n=String(NICK||'').trim().toLowerCase();return VIP.nicks.some(x=>x.toLowerCase()===n)}
function vipAvail(){if(VPREV)return true;return !!(typeof USER!=='undefined'&&USER&&vipMine()&&!(SAVE.gifts&&SAVE.gifts[VIP.flag]))}
{const _bn=boardNotes;boardNotes=function(){const a=_bn();if(vipAvail())a.unshift({k:'vipgift',wide:1,t:'Prezent od Siemowita',b:VPREV?'Podgląd: otwórz i zobacz, co dostaną gracze.':'Właściciel karczmy zostawił coś specjalnie dla Ciebie.',seal:'VIP',tilt:-1,gift:1});return a};
 const _bt=boardTap;boardTap=function(k){if(k==='vipgift'){vipOpen();return}_bt(k)}}
function vipOpen(){
  if(!vipAvail())return;let ov=document.getElementById('giftOv');if(ov)ov.remove();
  ov=document.createElement('div');ov.id='giftOv';
  ov.innerHTML=`<div class="gf-stage"><button type="button" class="gf-box vip" aria-label="Otwórz prezent"><span class="gf-glow"></span><span class="gf-body"></span><span class="gf-lid"><i class="gf-bow l"></i><i class="gf-bow r"></i><i class="gf-knot"></i></span></button>
    <p class="gf-hint">Stuknij prezent, żeby go otworzyć</p></div><div class="gf-fx"></div>
    <div class="gf-card" hidden><h2>Prezent od Siemowita</h2><p class="gf-sub">Dla wyjątkowego gościa karczmy:</p>
      <div class="gf-item"><span class="gf-coin"></span><b>+${fmtGr(VIP.gr)}</b></div>
      <div class="gf-item"><img class="gf-skin" src="${preview('skin',VIP.skin)}" alt=""><b>Wzór kości „Przyjaciel karczmy”</b></div>
      <div class="gf-item"><span class="gf-tr">${trophyArt('vip',0,'gold')}</span><b>Trofeum „Statuetka V.I.P.”</b></div>
      <p class="gf-note">${VPREV?'To tylko podgląd: nic nie zostało zapisane.':'Tych rzeczy nie kupisz na Targu. Wzór założysz w Skrzyni, a statuetka stoi już na półce z trofeami.'}</p>
      <div class="gf-btns">${VPREV?'':'<button type="button" class="btn s gf-wear">Załóż wzór od razu</button>'}<button type="button" class="btn p gf-close">Dzięki, Siemowicie!</button></div></div>`;
  document.body.appendChild(ov);
  const box=ov.querySelector('.gf-box');let opened=false;
  box.onclick=()=>{if(opened)return;opened=true;box.classList.add('open');ov.querySelector('.gf-hint').hidden=true;try{sfxHot()}catch(e){}try{vibe(40)}catch(e){}
    giftBurst(ov.querySelector('.gf-fx'));setTimeout(()=>{try{coinSfx(10)}catch(e){}},350);
    if(!VPREV){SAVE.gifts=SAVE.gifts||{};SAVE.gifts[VIP.flag]=1;SAVE.gr+=VIP.gr;SAVE.owned.skin=SAVE.owned.skin||{};SAVE.owned.skin[VIP.skin]=1;SAVE.trophies=SAVE.trophies||{};SAVE.trophies[VIP.troph]=Date.now();saveGame();try{pubT=0;pubPush()}catch(e){}try{checkAch()}catch(e){}try{walletRender()}catch(e){}}
    setTimeout(()=>{ov.querySelector('.gf-stage').classList.add('done');ov.querySelector('.gf-card').hidden=false;try{sfxWin()}catch(e){}},1100)};
  const close=()=>{ov.remove();try{boardRender();vBadges()}catch(e){}};
  ov.querySelector('.gf-close').onclick=close;
  const w=ov.querySelector('.gf-wear');if(w)w.onclick=()=>{SAVE.skin=VIP.skin;saveGame();try{applySetFor(0)}catch(e){}toast('Założono wzór „Przyjaciel karczmy”.');close()};
}
