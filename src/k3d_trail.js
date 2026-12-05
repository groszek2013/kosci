/* ================= SZLAK: mapa, wyprawy, siły, narzędzia, zapasy, strawa w karczmie ================= */
const TR_PLACES={
  wioska:{r:[.25,.63,.75,.77],a:[.47,.655],name:'Wioska',home:1},
  las:{r:[.02,.70,.32,.93],a:[.16,.83],name:'Las',min:30,sily:20,tool:'toporek',loot:{drewno:[4,6],kosc:[1,2]},desc:'Zbierasz drewno na węgiel do Kuźni i znajdujesz zwierzęce kości.'},
  kopalnia:{r:[.72,.76,.99,.92],a:[.84,.785],name:'Kopalnia',min:60,sily:20,tool:'kilof',loot:{ruda:[3,5]},desc:'Wydobywasz rudę żelaza.'},
  kamien:{r:[.52,.50,.98,.63],a:[.74,.515],name:'Kamieniołom',min:120,sily:30,tool:'kilof',loot:{kamien:[4,6]},desc:'Łupiesz kamień.'},
  jezioro:{r:[.02,.42,.50,.56],a:[.22,.455],name:'Jezioro',min:60,sily:20,tool:'wedka',loot:{ryba:[2,4]},desc:'Łowisz ryby. Karczmarz przyrządzi je taniej.'},
  pasieka:{r:[.56,.38,.98,.48],a:[.78,.395],name:'Pasieka',min:120,sily:30,tool:'dymiarka',loot:{miod:[2,3]},desc:'Podbierasz miód. Karczmarz zrobi z niego miód pitny.'},
  puszcza:{r:[.02,.20,.33,.40],a:[.16,.30],name:'Puszcza',soon:1},
  sztolnia:{r:[.70,.17,.99,.31],a:[.84,.22],name:'Sztolnia',soon:1},
  pole:{r:[.36,.27,.82,.38],a:[.58,.32],name:'Pole bitwy',soon:1},
  oboz:{r:[.40,.15,.66,.24],a:[.52,.19],name:'Obóz zbójców',soon:1},
  klasztor:{r:[.03,.08,.38,.20],a:[.19,.12],name:'Klasztor',soon:1},
  ruiny:{r:[.64,.01,.92,.11],a:[.78,.075],name:'Ruiny zamku',soon:1}
};
const TR_MAT={drewno:'Drewno',ruda:'Ruda żelaza',kamien:'Kamień',kosc:'Kość zwierzęca',ryba:'Surowa ryba',miod:'Miód'};
const TR_RAW=['ryba','miod'],TR_SPOIL=48*3600e3;
const TR_TOOLS={
  toporek:{name:'Toporek',price:150,dur:10,desc:'Do lasu.'},
  kilof:{name:'Kilof',price:150,dur:10,desc:'Do kopalni i kamieniołomu.'},
  wedka:{name:'Wędka',price:120,dur:10,desc:'Nad jezioro.'},
  dymiarka:{name:'Dymiarka pszczelarska',price:120,dur:10,desc:'Do pasieki.'}
};
const TR_FOOD=[
  {k:'piwo',name:'Kufel piwa',price:40,sily:20},
  {k:'kapusta',name:'Miska kapuśniaku',price:70,sily:35},
  {k:'piecz',name:'Pieczeń z chlebem',price:110,sily:60},
  {k:'ryba',name:'Smażona ryba z twojego połowu',price:30,sily:35,need:'ryba'},
  {k:'miod',name:'Miód pitny z twojego miodu',price:20,sily:25,need:'miod'},
  {k:'uczta',name:'Uczta, raz dziennie',price:250,sily:100,daily:1}
];
const TR_MAX=100,TR_REGEN=10; // punktów na godzinę
var TRL={el:null,labels:{},timer:0};
function trNow(){return (window.__trShift||0)+(typeof tNow==='function'?tNow():Date.now())}
function trS(){const s=SAVE.trail=SAVE.trail||{};s.inv=s.inv||{};s.tools=s.tools||{};s.raw=s.raw||{};if(!s.sil)s.sil={v:TR_MAX,t:trNow()};return s}
function trSily(){const s=trS(),n=trNow(),v=Math.min(TR_MAX,s.sil.v+Math.max(0,n-s.sil.t)/3600e3*TR_REGEN);return Math.floor(v)}
function trSetSily(v){const s=trS();s.sil={v:Math.max(0,Math.min(TR_MAX,v)),t:trNow()}}
function trSpoil(){const s=trS(),n=trNow();let lost=0;for(const k of TR_RAW){const a=(s.raw[k]||[]).filter(t=>n-t<TR_SPOIL);lost+=(s.raw[k]||[]).length-a.length;s.raw[k]=a}return lost}
function trHave(k){if(TR_RAW.includes(k)){trSpoil();return (trS().raw[k]||[]).length}return trS().inv[k]||0}
function trAdd(k,n){const s=trS();if(TR_RAW.includes(k)){s.raw[k]=s.raw[k]||[];for(let i=0;i<n;i++)s.raw[k].push(trNow())}else s.inv[k]=(s.inv[k]||0)+n}
function trTake(k){const s=trS();if(TR_RAW.includes(k)){trSpoil();(s.raw[k]||[]).sort((a,b)=>a-b).shift()}else s.inv[k]=Math.max(0,(s.inv[k]||0)-1)}
function trLeft(ms){ms=Math.max(0,ms);const m=Math.ceil(ms/60000);return m>=60?`${Math.floor(m/60)} godz. ${m%60} min`:`${m} min`}
function trDur(min){return min>=60?(min%60?`${Math.floor(min/60)} godz. ${min%60} min`:`${min/60} godz.`):`${min} min`}
function trExp(){return trS().exp||null}
function trDone(){const e=trExp();return !!(e&&trNow()>=e.t1)}
function trBar(){const v=trSily();return `<span class="tr-bar" role="img" aria-label="Siły ${v} na ${TR_MAX}"><i style="width:${v/TR_MAX*100}%"></i><em>Siły ${v}/${TR_MAX}</em></span>`}
function trClock(ms){ms=Math.max(0,ms);const t=Math.ceil(ms/1000),h=Math.floor(t/3600),m=Math.floor(t%3600/60),x=t%60,p=n=>String(n).padStart(2,'0');return h?`${h}:${p(m)}:${p(x)}`:`${m}:${p(x)}`}
function trTimer(){const e=trExp(),out=[];const J=(SAVE.trail&&SAVE.trail.jobs)||{};for(const [k,j] of Object.entries(J)){const left=j.t1-trNow();out.push(`<span class="tr-timer${left<=0?' done':''}">${FORGE[k].name}: ${left>0?trClock(left):'gotowe!'}</span>`)}if(!e)return out.length?`<span class="tr-timers">${out.join('')}</span>`:'';const p=TR_PLACES[e.p],left=e.t1-trNow();
  return `<span class="tr-timers">`+out.join('')+`<span class="tr-timer${left<=0?' done':''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10M7 21h10M8 3c0 5 8 6 8 9s-8 4-8 9M16 3c0 5-8 6-8 9s8 4 8 9" fill="none" stroke="currentColor" stroke-width="2"/></svg>${p.name}: ${left>0?trClock(left):'łup czeka!'}</span></span>`}
function trNight(){const h=new Date().getHours();return h>=19||h<6}
/* ---------- mapa ---------- */
function trBuild(){
  if(TRL.el)return;
  const el=document.createElement('div');el.id='trail';el.hidden=true;
  el.innerHTML=`<div class="vp-bg"></div><div class="tv-img"><img alt="Mapa okolicy"><div class="tr-fog"></div></div><div class="tv-labels"></div>
   <div class="tv-top"><button type="button" class="tv-back" id="trBack">← Wioska</button></div><span class="tr-sil tr-sil-bot" id="trSil"></span><div class="tr-tm" id="trTm"></div><div class="tv-name">Szlak</div>`;
  document.body.appendChild(el);TRL.el=el;
  const img=el.querySelector('.tv-img'),fog=el.querySelector('.tr-fog');
  for(const [k,p] of Object.entries(TR_PLACES)){
    if(p.soon){const f=document.createElement('i');const [x0,y0,x1,y1]=p.r;Object.assign(f.style,{left:x0*100+'%',top:y0*100+'%',width:(x1-x0)*100+'%',height:(y1-y0)*100+'%'});fog.appendChild(f)}
    const h=document.createElement('button');h.type='button';h.className='vp-hit';h.dataset.k=k;h.setAttribute('aria-label',p.name);
    const [x0,y0,x1,y1]=p.r;Object.assign(h.style,{left:x0*100+'%',top:y0*100+'%',width:(x1-x0)*100+'%',height:(y1-y0)*100+'%'});h.onclick=()=>trTap(k);img.appendChild(h);
    const b=document.createElement('button');b.type='button';b.className='vl pl sm'+(p.soon?' soon':'');b.dataset.k=k;b.onclick=()=>trTap(k);el.querySelector('.tv-labels').appendChild(b);TRL.labels[k]=b}
  $('#trBack').onclick=trHide;
  const im=el.querySelector('img');im.onload=trLayout;addEventListener('resize',()=>setTimeout(trLayout,120));
}
function trLabels(){
  const e=trExp();
  for(const [k,p] of Object.entries(TR_PLACES)){const b=TRL.labels[k];if(!b)continue;
    let st='';if(p.soon)st='Wkrótce';else if(e&&e.p===k)st=trNow()>=e.t1?'Odbierz łup!':'Wraca za '+trLeft(e.t1-trNow());else if(p.min)st=`${trDur(p.min)} · ${p.sily} sił`;
    b.classList.toggle('hot',!!(e&&e.p===k&&trNow()>=e.t1));
    b.innerHTML=`<b>${p.name}</b>${st?`<small>${st}</small>`:''}`}
  const s=$('#trSil');if(s)s.innerHTML=trBar();const tm=$('#trTm');if(tm)tm.innerHTML=trTimer();
}
function trLayout(){
  if(!TRL.el||TRL.el.hidden)return;const W=innerWidth,H=innerHeight,ar=941/1672,box=TRL.el.querySelector('.tv-img');
  let w,h;if(W/H<ar){w=W*1.03;h=w/ar;if(h>H*1.15){h=H*1.15;w=h*ar}}else{h=H;w=h*ar}
  const x=(W-w)/2,y=(H-h)*.5;Object.assign(box.style,{width:w+'px',height:h+'px',left:x+'px',top:y+'px'});
  trLabels();
  for(const [k,b] of Object.entries(TRL.labels)){const [ax,ay]=TR_PLACES[k].a;let lx=x+ax*w,ly=y+ay*h;const bw=(b.offsetWidth||110)/2+6;lx=Math.max(bw,Math.min(W-bw,lx));ly=Math.max(88,Math.min(H-50,ly));b.style.left=lx+'px';b.style.top=ly+'px'}
}
function trOpen(){
  trBuild();const im=TRL.el.querySelector('img'),src=trNight()?'v/mapa-noc.jpg':'v/mapa.jpg';
  TRL.el.classList.toggle('night',trNight());TRL.el.querySelector('.vp-bg').style.backgroundImage=`url(${src})`;
  if(!im.src.endsWith(src))im.src=src;TRL.el.hidden=false;document.body.classList.add('intrail');trLayout();requestAnimationFrame(trLayout);try{sfxUI()}catch(e){}
  const lost=trSpoil();if(lost){saveGame();toast(`Zepsuło się ${lost} szt. surowego jedzenia. Ryby i miód trzymają się 2 dni.`)}
  clearInterval(TRL.timer);TRL.timer=setInterval(()=>{if(TRL.el&&!TRL.el.hidden){const tm=$('#trTm');if(tm)tm.innerHTML=trTimer();if(Date.now()%5000<1000)trLabels()}},1000);
}
function trHide(){if(!TRL||!TRL.el)return;clearInterval(TRL.timer);TRL.el.hidden=true;document.body.classList.remove('intrail');try{vBadges()}catch(e){}}
function trTap(k){try{sfxUI()}catch(e){}const p=TR_PLACES[k];if(p.home){trHide();return}
  if(p.soon){toast(`${p.name}: to miejsce otworzy się w jednej z kolejnych aktualizacji.`);return}trSheet(k)}
/* ---------- okno miejsca ---------- */
function trOv(){let o=$('#trOv');if(!o){o=document.createElement('div');o.className='ov';o.id='trOv';o.style.zIndex=7;o.innerHTML='<div class="sheet tr-sheet"></div>';document.body.appendChild(o);o.addEventListener('click',e=>{if(e.target===o)o.classList.remove('show')})}return o}
function trSheet(k){
  const o=trOv(),sh=o.querySelector('.sheet'),p=TR_PLACES[k],e=trExp(),s=trS(),sil=trSily(),tl=TR_TOOLS[p.tool],dur=s.tools[p.tool]||0;
  const loot=Object.entries(p.loot).map(([m,[a,b]])=>`${TR_MAT[m]} ${a}–${b}`).join(', ');
  let body=`<h2>${p.name}</h2><p class="acctmsg">${p.desc}</p><table class="stats"><tr><td>Czas</td><td>${trDur(p.min)}</td></tr><tr><td>Łup</td><td>${loot}</td></tr><tr><td>Siły</td><td>${p.sily} (masz ${sil})</td></tr><tr><td>Narzędzie</td><td>${dur?`${tl.name}, zostało ${dur} ${dur===1?'wyprawa':dur<5?'wyprawy':'wypraw'}`:`brak, kupisz na Targu`}</td></tr></table>`;
  let act='';
  if(e&&e.p===k){if(trNow()>=e.t1)act=`<p class="tr-st">Wyprawa wróciła!</p><button type="button" class="btn p" data-a="claim">Odbierz łup</button>`;
    else act=`<p class="tr-st">Wyprawa trwa. Wraca za <b>${trLeft(e.t1-trNow())}</b>. Możesz wyjść z gry.</p><button type="button" class="btn" data-a="stop">Przerwij (bez łupu)</button>`}
  else if(e){const q=TR_PLACES[e.p];act=`<p class="tr-st">Trwa już wyprawa: ${q.name}. Naraz może trwać tylko jedna.</p>`}
  else if(sil<p.sily)act=`<p class="tr-st">Za mało sił. Odpoczywasz 10 punktów na godzinę albo posil się w karczmie.</p><button type="button" class="btn p" data-a="food">Idź do karczmarza</button>`;
  else act=`${dur?'':'<p class="tr-st">Bez narzędzia pójdziesz gołymi rękami i przyniesiesz połowę łupu.</p>'}<button type="button" class="btn p" data-a="go">Wyrusz</button>`;
  sh.innerHTML=body+act+'<button type="button" class="btn" data-a="close">Wróć do mapy</button>';
  sh.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;
    if(a==='close'){o.classList.remove('show');return}
    if(a==='go')return trGo(k);if(a==='claim')return trClaim();if(a==='stop')return trStop();
    if(a==='food'){o.classList.remove('show');return trFood()}
    
  });
  o.classList.add('show');
}
function trGo(k){const p=TR_PLACES[k],s=trS();if(trExp()||trSily()<p.sily||!trTimeOk())return;
  trSetSily(trSily()-p.sily);const n=trNow(),bare=!(s.tools[p.tool]>0);
  if(!bare){s.tools[p.tool]--;if(s.tools[p.tool]<=0){delete s.tools[p.tool];setTimeout(()=>toast(`${TR_TOOLS[p.tool].name} się złamał. Nowy kupisz na Targu.`),900)}else if(s.tools[p.tool]===2)setTimeout(()=>toast(`${TR_TOOLS[p.tool].name}: zostały 2 wyprawy.`),900)}
  s.exp={p:k,t0:n,t1:n+p.min*60000,bare:bare?1:0};saveGame();try{vibe(20)}catch(e){}
  trSheet(k);trLabels();toast(`Wyruszyłeś: ${p.name}. Wrócisz za ${trDur(p.min).replace(/\.$/,'')}.`)}
function trStop(){const s=trS();if(!s.exp)return;const k=s.exp.p;delete s.exp;saveGame();trSheet(k);trLabels()}
function trClaim(){const s=trS(),e=s.exp;if(!e||!trTimeOk()||trNow()<e.t1)return;const p=TR_PLACES[e.p];
  const rnd=parseInt(SHA(String(e.t0)+e.p).slice(0,8),16);let i=0;const got=[];
  for(const [m,[a,b]] of Object.entries(p.loot)){let n=a+((rnd>>>(i++*4))%(b-a+1));if(e.bare)n=Math.max(1,Math.floor(n/2));trAdd(m,n);got.push(`${TR_MAT[m]} ×${n}`)}
  const sk=schDrop(e);delete s.exp;stat('trips');saveGame();try{coinSfx(4);vibe(30)}catch(e){}
  trSheet(e.p);trLabels();toast(`Łup z wyprawy: ${got.join(', ')}. Leży w zapasach w chacie.`);if(sk)setTimeout(()=>{toast(`Rarytas! Znalazłeś schemat: ${SCHEM[sk].name}. Wykujesz ją przy kowadle w Kuźni.`,6000);try{vibe([40,30,40])}catch(e){}},2600)}
/* ---------- strawa u karczmarza ---------- */
function trFood(){
  const o=trOv(),sh=o.querySelector('.sheet'),sil=trSily(),today=new Date().toISOString().slice(0,10),s=trS();
  sh.innerHTML=`<h2>Strawa u karczmarza</h2>${trBar()}<p class="acctmsg">Siły wracają same, 10 na godzinę, ale strawa stawia na nogi od razu.</p><div class="tr-food">${TR_FOOD.map(f=>{
    const lack=f.need&&!trHave(f.need),used=f.daily&&s.feast===today,dis=lack||used||SAVE.gr<f.price||sil>=TR_MAX;
    return `<div class="tr-fi"><div><b>${f.name}</b><small>+${f.sily>=100?'do pełna':f.sily+' sił'}${f.need?` · masz: ${trHave(f.need)}`:''}${used?' · dziś już była':''}</small></div><button type="button" class="btn s" data-f="${f.k}" ${dis?'disabled':''}>${fmtGr(f.price)}</button></div>`}).join('')}</div><button type="button" class="btn" data-a="close">Wróć</button>`;
  sh.querySelector('[data-a="close"]').onclick=()=>o.classList.remove('show');
  sh.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const f=TR_FOOD.find(x=>x.k===b.dataset.f);if(SAVE.gr<f.price)return;if(f.need){if(!trHave(f.need))return;trTake(f.need)}
    SAVE.gr-=f.price;stat('grSpent',f.price);if(f.daily)s.feast=today;trSetSily(trSily()+f.sily);saveGame();try{walletRender();coinSfx(2)}catch(e){}
    trFood();if(TRL.el&&!TRL.el.hidden)trLabels()});
  o.classList.add('show');
}
/* ---------- Targ: narzędzia, Skrzynia: zapasy ---------- */
(function(){
  SHOP_TABS.tool={label:'Narzędzia',list:()=>({}),buyOnly:1};
  SHOP_TABS.inv={label:'Zapasy',list:()=>({}),chestOnly:1};
  const _r=shopRender;
  shopRender=function(note){_r(note);const chest=shopMode==='chest',s=trS();
    if(!chest&&shopTab==='tool'){
      $('#shopHint').textContent='Narzędzia zużywają się na wyprawach. Nowe kupisz tutaj, gdy stare się złamie.';
      $('#shopList').innerHTML=Object.entries(TR_TOOLS).map(([k,t])=>{const d=s.tools[k]||0;
        return `<div class="item"><div class="tr-ico">${trToolIco(k)}</div><div class="info"><b>${t.name}</b><small>${t.desc} Wystarcza na ${t.dur} wypraw.${d?` Masz: zostało ${d}.`:''}</small><button type="button" class="btn s" data-tool="${k}" ${d||SAVE.gr<t.price?'disabled':''}>${d?'Masz w zapasach':'Kup za '+fmtGr(t.price)}</button></div></div>`}).join('');
      $('#shopList').querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{const k=b.dataset.tool,t=TR_TOOLS[k];if(s.tools[k]||SAVE.gr<t.price)return;
        SAVE.gr-=t.price;s.tools[k]=t.dur;stat('grSpent',t.price);saveGame();try{coinSfx(3)}catch(e){}shopRender(`Kupione: ${t.name}. Leży w zapasach w chacie.`)})}
    if(chest&&shopTab==='inv'){trSpoil();
      $('#shopHint').textContent='Materiały i narzędzia z wypraw. Ryby i miód psują się po 2 dniach.';
      const mats=Object.keys(TR_MAT).map(k=>`<div class="tr-mat"><b>${trHave(k)}</b><small>${TR_MAT[k]}</small></div>`).join('');
      const tools=Object.entries(TR_TOOLS).map(([k,t])=>{const d=s.tools[k]||0;return `<div class="tr-tool${d?'':' none'}">${trToolIco(k)}<small>${t.name}</small><i style="--p:${d/t.dur*100}%"></i><em>${d?d+'/'+t.dur:'brak'}</em></div>`}).join('');
      $('#shopList').innerHTML=`<p class="lbl">Materiały</p><div class="tr-mats">${mats}</div><p class="lbl">Narzędzia</p><div class="tr-tools">${tools}</div>`}
  };
})();
function trToolIco(k){const P={
  toporek:'<path d="M14 4l6 6-3 3-6-6zM12 8L4 20" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M14 4c-3 0-5 2-5 5l3 1 4-4z" fill="currentColor"/>',
  kilof:'<path d="M4 8c5-4 11-4 16 0M12 6v15" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
  wedka:'<path d="M4 21L19 4M19 4v10" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M19 14c0 2-2 3-3 2" stroke="currentColor" stroke-width="1.6" fill="none"/>',
  dymiarka:'<path d="M8 10h8v10H8zM10 10V7h4v3M14 6c2-2 4-1 5-3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'};
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`}
/* ---------- przycisk Szlak w wiosce i odznaka ---------- */
(function(){
  const b=document.createElement('button');b.type='button';b.id='trailBtn';b.className='vl pl tr-go';
  const ico='<b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>Szlak</b>';const draw=()=>{try{b.innerHTML=ico+trBar()+trTimer()}catch(e){b.innerHTML=ico}};b.innerHTML=ico;
  b.onclick=()=>{try{sfxUI()}catch(e){}trOpen()};($('#village')||document.body).appendChild(b);setTimeout(draw,0);
  setInterval(()=>{try{b.classList.toggle('hot',trDone()||(typeof fgDone==='function'&&fgDone()))}catch(e){}if(!$('#village').hidden)draw()},1000);
})();
/* ================= KUŹNIA: mielerz, dymarka, palenisko (przerabianie) ================= */
Object.assign(TR_MAT,{wegiel:'Węgiel drzewny',zelazo:'Żelazo',stal:'Stal'});
var FORGE={
  mielerz:{name:'Mielerz',in:{drewno:1},out:{wegiel:1},base:15,per:10,desc:'Drewno wolno tli się pod ziemią i zamienia w węgiel drzewny.'},
  dymarka:{name:'Dymarka',in:{ruda:1,wegiel:1},out:{zelazo:1},base:15,per:10,desc:'Ruda topi się w żarze węgla. Wychodzi żelazo gotowe do kucia.'},
  palenisko:{name:'Palenisko',in:{zelazo:1,wegiel:1},out:{stal:1},base:20,per:15,desc:'Nawęglanie: żelazo długo wygrzewa się w węglu i twardnieje w stal.'}
};
/* stare zlecenia (sprzed zmiany na sztuki) liczone po starych partiach */
var FORGE_OLD={mielerz:{wegiel:3},dymarka:{zelazo:2},palenisko:{stal:1}};
var FG_MAX=50;
/* czas tylko według serwera */
var TR_TIME={ok:false};
(function(){let n=0;const go=()=>{try{if(typeof fbDb!=='undefined'&&fbDb){fbDb.ref('.info/serverTimeOffset').on('value',s=>{TS_.offset=+s.val()||0;TR_TIME.ok=true});return}}catch(e){}if(++n<60)setTimeout(go,1000)};setTimeout(go,500)})();
function trTimeOk(){if(TR_TIME.ok||window.__trShift!==undefined)return true;toast('Wyprawy i Kuźnia liczą czas według serwera. Połącz się z internetem i spróbuj za chwilę.');return false}
function fgJobs(){const s=trS();s.jobs=s.jobs||{};return s.jobs}
function fgCan(k){const r=FORGE[k];return Object.entries(r.in).every(([m,n])=>trHave(m)>=n)}
var FG_N={};
function fgMax(k){const r=FORGE[k];return Math.max(0,Math.min(FG_MAX,...Object.entries(r.in).map(([m,n])=>Math.floor(trHave(m)/n))))}
function fgMin(k,n){const r=FORGE[k];return r.base+r.per*n}
function fgOut(k,j){if(j.out)return j.out;const o={};for(const [m,c] of Object.entries(j.v?FORGE[k].out:FORGE_OLD[k]))o[m]=c*(j.n||1);return o}
function fgStock(){const S={drewno:'Drewno',wegiel:'Węgiel',ruda:'Ruda',zelazo:'Żelazo',stal:'Stal'};return Object.keys(S).map(m=>`<span class="fg-st"><b>${trHave(m)}</b>${S[m]}</span>`).join('')}
function fgSheet(k){
  const o=trOv(),sh=o.querySelector('.sheet'),r=FORGE[k],j=fgJobs()[k];
  const list=(o,n)=>Object.entries(o).map(([m,c])=>`${c*(n||1)} × ${TR_MAT[m]}`).join(' + ');
  const mx=fgMax(k);let n=Math.max(1,Math.min(mx||1,FG_N[k]||1));FG_N[k]=n;
  const have=Object.keys(r.in).concat(Object.keys(r.out)).map(m=>`<span class="${r.in[m]&&trHave(m)<r.in[m]?'no':'ok'}">${TR_MAT[m]}: <b>${trHave(m)}</b></span>`).join('');
  let act='';
  if(j){const out=fgOut(k,j);if(trNow()>=j.t1)act=`<p class="tr-st">Gotowe!</p><button type="button" class="btn p" data-a="claim">Odbierz: ${list(out)}</button>`;
    else act=`<p class="tr-st">Pracuje. Dostaniesz ${list(out)}.</p><div class="fg-cd" data-k="${k}"><b>${trClock(j.t1-trNow())}</b><span class="tr-bar"><i style="width:${Math.min(100,(trNow()-j.t0)/(j.t1-j.t0)*100)}%"></i></span><small>do końca pracy · możesz wyjść z gry</small></div>`}
  else if(!mx)act=`<p class="tr-st">Brakuje materiałów. ${k==='mielerz'?'Drewno przyniesiesz z lasu.':k==='dymarka'?'Rudę przyniesiesz z kopalni, węgiel zrobisz w mielerzu.':'Żelazo zrobisz w dymarce, węgiel w mielerzu.'}</p>`;
  else act=`<div class="fg-qty"><button type="button" class="btn" data-a="minus" aria-label="Mniej" ${n<=1?'disabled':''}>−</button><div><b>${n}</b><small>szt. z ${mx} możliwych</small></div><button type="button" class="btn" data-a="plus" aria-label="Więcej" ${n>=mx?'disabled':''}>+</button><button type="button" class="btn fg-max" data-a="max" ${n>=mx?'disabled':''}>Max</button></div>
    ${mx>1?`<input type="range" class="fg-range" min="1" max="${mx}" value="${n}" aria-label="Ilość">`:''}
    <table class="stats fg-sum"><tr><td>Wkładasz</td><td>${list(r.in,n)}</td></tr><tr><td>Dostaniesz</td><td>${list(r.out,n)}</td></tr><tr><td>Czas</td><td class="fg-t">${trDur(fgMin(k,n))}</td></tr></table>
    <button type="button" class="btn p" data-a="go">Rozpal</button>`;
  sh.innerHTML=`<h2>${r.name}</h2><p class="acctmsg">${r.desc}</p><div class="fg-have"><small>Masz:</small>${have}</div><p class="fg-rec">${list(r.in)} → ${list(r.out)}</p>${act}<button type="button" class="btn" data-a="close">Wróć</button>`;
  const rg=sh.querySelector('.fg-range');if(rg){rg.oninput=()=>{FG_N[k]=+rg.value;n=FG_N[k];sh.querySelector('.fg-qty b').textContent=n;const td=sh.querySelectorAll('.fg-sum td');td[1].textContent=list(r.in,n);td[3].textContent=list(r.out,n);td[5].textContent=trDur(fgMin(k,n))};rg.onchange=()=>fgSheet(k)}
  sh.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='close'){o.classList.remove('show');return}
    if(a==='minus'){FG_N[k]=Math.max(1,n-1);return fgSheet(k)}if(a==='plus'){FG_N[k]=Math.min(mx,n+1);return fgSheet(k)}if(a==='max'){FG_N[k]=mx;return fgSheet(k)}
    if(a==='go'){if(!trTimeOk()||fgJobs()[k]||fgMax(k)<n)return;for(const [m,c] of Object.entries(r.in))for(let i=0;i<c*n;i++)trTake(m);const t=trNow(),mins=fgMin(k,n),out={};for(const [m,c] of Object.entries(r.out))out[m]=c*n;fgJobs()[k]={t0:t,t1:t+mins*60000,n,v:2,out};FG_N[k]=1;saveGame();try{vibe(20)}catch(e){}toast(`${r.name} pracuje. Gotowe za ${trDur(mins).replace(/\.$/,'')}.`);fgSheet(k);if(typeof kuzInv==='function')kuzInv()}
    if(a==='claim'){const jj=fgJobs()[k];if(!jj||!trTimeOk()||trNow()<jj.t1)return;const out=fgOut(k,jj);for(const [m,c] of Object.entries(out))trAdd(m,c);delete fgJobs()[k];saveGame();try{coinSfx(4);vibe(30)}catch(e){}toast(`Odebrane: ${list(out)}.`);fgSheet(k);if(typeof kuzInv==='function')kuzInv()}});
  o.classList.add('show');
}
function forgeTap(k){
  if(FORGE[k])return fgSheet(k);
  if(k==='kowadlo')return kuSheet();
  if(k==='schematy')return schSheet();
  if(k==='stojak')return toast('Lepsze toporki i kilofy wykujesz tu, gdy ruszy kowadło.');
}
function fgDone(){const J=fgJobs();return Object.values(J).some(j=>trNow()>=j.t1)}

/* ================= KOWADŁO: kucie kości według schematów ================= */
var SCHEM={kowal:{name:'Kość kowala',need:{stal:2,wegiel:2},start:1,r:0,desc:'Jedynka i piątka wypadają częściej.'},
  /* r: 0 = zwykła, 1 = rzadka, 2 = legendarna; at: miejsce na szlaku, z którego przeciwnika wypada.
     Schematy TYLKO z 6 miejsc specjalnych (puszcza, sztolnia, pole, oboz, klasztor, ruiny), nigdy z miejsc wydobycia. */
  krzywa:{need:{stal:2,wegiel:2},r:0,at:'puszcza'},pielgrzym:{need:{stal:2,wegiel:3},r:0,at:'klasztor'},
  drwal:{need:{stal:2,wegiel:2,drewno:4},r:0,at:'puszcza'},pszczel:{need:{stal:2,wegiel:2,miod:2},r:0,at:'puszcza'},rybak:{need:{stal:2,wegiel:2,ryba:2},r:0,at:'klasztor'},
  gornik:{need:{stal:2,zelazo:1,ruda:3},r:0,at:'sztolnia'},parobek:{need:{stal:2,wegiel:2,kamien:3},r:0,at:'pole'},
  diabel:{need:{stal:3,zelazo:2},r:1,at:'pole'},kupiec:{need:{stal:3,zelazo:2,wegiel:2},r:1,at:'sztolnia'},
  mnich:{need:{stal:3,zelazo:2,wegiel:2},r:1,at:'klasztor'},zboj:{need:{stal:3,zelazo:3},r:1,at:'oboz'},najem:{need:{stal:4,zelazo:3},r:1,at:'pole'},
  krol:{need:{stal:6,zelazo:4},r:2,at:'ruiny'},hazard:{need:{stal:6,zelazo:4,kosc:4},r:2,at:'oboz'},szczesc:{need:{stal:8,zelazo:4,kosc:6},r:2,at:'ruiny'},
  rycerz:{need:{stal:7,zelazo:4,kamien:4},r:2,at:'ruiny'},upior:{need:{stal:8,zelazo:4,kosc:6},r:2,at:'ruiny'}};
var SCH_R=['Zwykła','Rzadka','Legendarna'];
for(const [k,v] of Object.entries(SCHEM))if(!v.name){v.name=SPECIAL[k].name;v.desc=SPECIAL[k].desc}
var KU_QN=['zwykła robota','dobra robota','mistrzowska robota'];
/* jakość kucia zmienia siłę bonusu: zwykła 50%, dobra 80%, mistrzowska 120% odchylenia od zwykłej kości */
var KU_PWR=[.5,.8,1.2];
function kuW(w,q){const m=KU_PWR[q],u=1/6,p=w.map(x=>Math.max(0,u+(x-u)*m)),t=p.reduce((a,b)=>a+b,0);return p.map(x=>x/t)}
const kuPct=w=>w.map((x,i)=>`${i+1}: ${Math.round(x*100)}%`).join(', ');
for(const k of Object.keys(SCHEM))if(k!=='kowal')[0,1,2].forEach(q=>{const b=SPECIAL[k],w=kuW(b.w,q);SPECIAL[k+'_k'+q]=Object.assign({},b,{name:b.name+', '+KU_QN[q],desc:b.desc+' Wykuta w Twojej kuźni. Siła bonusu: '+Math.round(KU_PWR[q]*100)+'%.',w,gift:1,forge:q+1,base:k})});
var SCH_DROP=0; /* na 1000 wypraw; 0 = schematy tylko od przeciwników (wkrótce) */
SHOP_TABS.spec.chestOnly=1;
function schDrop(e){if(e.bare)return '';const own=schOwned(),left=Object.keys(SCHEM).filter(k=>!own[k]);if(!left.length)return '';
  const h=SHA(String(e.t0)+e.p+'schemat'),r=parseInt(h.slice(0,8),16)%1000;if(r>=SCH_DROP)return '';const k=left[parseInt(h.slice(8,16),16)%left.length];own[k]=1;stat('schemFound');return k}
var KU_Q=['zwykła','dobra','mistrzowska'],KU_REFUND=[100,200,400];
Object.assign(SPECIAL,{
  kowal0:{name:'Kość kowala',desc:'Wykuta w Twojej kuźni, zwykła robota. Jedynka i piątka wypadają częściej.',w:W6([1.35,1,1,1,1.3,1]),price:0,gift:1,forge:1,c:['#b4bac2','#8a919b','#4c525b'],p:['#2a2c30','#0a0b0c']},
  kowal1:{name:'Kość kowala, dobra',desc:'Wykuta w Twojej kuźni, szczotkowana stal. Jedynka i piątka wypadają częściej.',w:W6([1.35,1,1,1,1.3,1]),price:0,gift:1,forge:2,c:['#b4bac2','#8a919b','#4c525b'],p:['#2a2c30','#0a0b0c']},
  kowal2:{name:'Kość kowala, mistrzowska',desc:'Wykuta w Twojej kuźni, polerowana stal w złotej ramce. Jedynka i piątka wypadają częściej.',w:W6([1.35,1,1,1,1.3,1]),price:0,gift:1,forge:3,c:['#b4bac2','#8a919b','#4c525b'],p:['#2a2c30','#0a0b0c']}
});
for(const q of [0,1,2]){const d=SPECIAL['kowal'+q];d.w=kuW(d.w,q);d.desc+=' Siła bonusu: '+Math.round(KU_PWR[q]*100)+'%.'}
function forgeFace(g,v,q,st){const R=rng(v*13+q*7+1),c=st.c,p=st.p;
  const gr=g.createRadialGradient(44,38,8,64,64,96);gr.addColorStop(0,c[0]);gr.addColorStop(.6,c[1]);gr.addColorStop(1,c[2]);g.fillStyle=gr;g.fillRect(0,0,128,128);
  if(q===0){/* zwykła robota: matowo, dziobki po młocie, zgorzelina */
    g.fillStyle='rgba(30,22,16,.28)';g.fillRect(0,0,128,128);
    for(let i=0;i<420;i++){const t=R();g.fillStyle=t<.55?`rgba(15,10,6,${.12+R()*.22})`:t<.8?`rgba(120,62,30,${.1+R()*.18})`:`rgba(255,250,235,${.06+R()*.1})`;g.beginPath();g.arc(R()*128,R()*128,.5+R()*2.4,0,7);g.fill()}
    for(let i=0;i<9;i++){const x=R()*128,y=R()*128,r=6+R()*9,d=g.createRadialGradient(x-2,y-2,0,x,y,r);d.addColorStop(0,'rgba(0,0,0,.25)');d.addColorStop(.7,'rgba(0,0,0,.06)');d.addColorStop(1,'rgba(255,255,255,.08)');g.fillStyle=d;g.beginPath();g.arc(x,y,r,0,7);g.fill()}}
  else if(q===1){/* dobra: czysto, szczotkowana powierzchnia */
    for(let y=0;y<128;y++){g.fillStyle=`rgba(${R()<.5?255:0},${R()<.5?255:0},${R()<.5?255:0},${.03+R()*.04})`;g.fillRect(0,y,128,1)}}
  else{/* mistrzowska: połysk, złota ramka */
    const l=g.createLinearGradient(0,0,128,128);l.addColorStop(0,'rgba(255,255,255,.28)');l.addColorStop(.35,'rgba(255,255,255,0)');l.addColorStop(.6,'rgba(255,255,255,.12)');l.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=l;g.fillRect(0,0,128,128);
    g.strokeStyle='#a8761c';g.lineWidth=5;g.strokeRect(7,7,114,114);g.strokeStyle='#f6dc8a';g.lineWidth=1.6;g.strokeRect(7,7,114,114);
    g.fillStyle='#e8c25a';for(const [x,y] of [[7,7],[121,7],[7,121],[121,121]]){g.beginPath();g.arc(x,y,4,0,7);g.fill()}}
  g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=q===2?2:5;if(q!==2)g.strokeRect(2.5,2.5,123,123);
  for(const [x0,y0] of PIPS[v]){let x=x0,y=y0,r=v===1?14:10;
    if(q===0){x+=(R()-.5)*4;y+=(R()-.5)*4;r*=.85+R()*.3;g.fillStyle=p[1];g.beginPath();g.ellipse(x,y,r,r*(.8+R()*.25),R()*3,0,7);g.fill()}
    else{if(q===2){g.fillStyle='#f6dc8a';g.beginPath();g.arc(x,y,r+2.6,0,7);g.fill();g.fillStyle='#8a5a12';g.beginPath();g.arc(x,y,r+.8,0,7);g.fill()}else{g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.arc(x,y+1,r+1,0,7);g.fill()}
      const pg=g.createRadialGradient(x-3,y-3,1,x,y,r);pg.addColorStop(0,p[0]);pg.addColorStop(1,p[1]);g.fillStyle=pg;g.beginPath();g.arc(x,y,r,0,7);g.fill()}}
}
function schOwned(){const s=trS();s.schem=s.schem||{};for(const [k,v] of Object.entries(SCHEM))if(v.start)s.schem[k]=1;return s.schem}
function kuNeed(n){return Object.entries(n).map(([m,c])=>`<span class="${trHave(m)>=c?'ok':'no'}">${TR_MAT[m]}: <b>${trHave(m)}</b>/${c}</span>`).join('')}
function schSheet(){const o=trOv(),sh=o.querySelector('.sheet'),own=schOwned();
  const ico='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="9" r="1.6" fill="currentColor"/><circle cx="15" cy="15" r="1.6" fill="currentColor"/></svg>';
  const n=Object.keys(SCHEM).filter(k=>own[k]).length,N=Object.keys(SCHEM).length;
  const tag=v=>`<em class="sch-tag">${SCH_R[v.r||0]}</em>`;
  const rows=Object.entries(SCHEM).sort((a,b)=>((own[b[0]]?1:0)-(own[a[0]]?1:0))||((a[1].r||0)-(b[1].r||0))).map(([k,v])=>own[k]?`<div class="item sch-r${v.r||0}"><div class="tr-ico">${ico}</div><div class="info"><b>${v.name}</b>${tag(v)}<small>${v.desc}</small><small>Koszt: ${Object.entries(v.need).map(([m,c])=>`${c} × ${TR_MAT[m]}`).join(' + ')}.</small></div></div>`:`<div class="item locked sch-r${v.r||0}"><div class="tr-ico">?</div><div class="info"><b>Nieznany schemat</b>${tag(v)}<small>Rarytas. Zdobędziesz go od przeciwników na szlaku. Wkrótce.</small></div></div>`).join('');
  sh.innerHTML=`<h2>Schematy</h2><p class="acctmsg">Według schematu kujesz kość przy kowadle. Znalezione: ${n} z ${N}.</p><div class="tr-list">${rows}</div><button type="button" class="btn" data-a="close">Wróć</button>`;
  sh.querySelector('[data-a=close]').onclick=()=>o.classList.remove('show');o.classList.add('show')}
function kuSheet(k){const o=trOv(),sh=o.querySelector('.sheet'),own=schOwned(),ks=Object.keys(SCHEM).filter(x=>own[x]);k=k||ks[0];const v=SCHEM[k];
  const can=Object.entries(v.need).every(([m,c])=>trHave(m)>=c);
  sh.innerHTML=`<h2>Kowadło</h2><p class="acctmsg">Wybierz schemat, przygotuj materiały i kuj. Im lepiej pójdzie, tym piękniejsza kość. Nieudane kucie niszczy materiały.</p>
   <div class="fg-have ku-pick">${ks.map(x=>`<button type="button" data-sk="${x}" class="sch-b${SCHEM[x].r||0}${x===k?' ok':''}" aria-pressed="${x===k}">${SCHEM[x].name}</button>`).join('')}</div>
   <table class="stats fg-sum"><tr><td>Schemat</td><td>${v.name}</td></tr><tr><td>Działanie</td><td>${v.desc}</td></tr>${[0,1,2].map(q=>{const id=k==='kowal'?'kowal'+q:k+'_k'+q;return `<tr><td>${KU_Q[q][0].toUpperCase()+KU_Q[q].slice(1)} (${Math.round(KU_PWR[q]*100)}%)</td><td><small>${kuPct(SPECIAL[id].w)}</small></td></tr>`}).join('')}</table>
   <div class="fg-have"><small>Potrzeba:</small>${kuNeed(v.need)}</div>
   ${can?'':`<p class="tr-st">Brakuje materiałów. Stal zrobisz w palenisku, węgiel w mielerzu.</p>`}
   <button type="button" class="btn p" data-a="go" ${can?'':'disabled'}>Kuj</button><button type="button" class="btn" data-a="close">Wróć</button>`;
  sh.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>kuSheet(b.dataset.sk));
  sh.querySelector('[data-a=close]').onclick=()=>o.classList.remove('show');
  sh.querySelector('[data-a=go]').onclick=()=>{if(!Object.entries(v.need).every(([m,c])=>trHave(m)>=c))return;for(const [m,c] of Object.entries(v.need))for(let i=0;i<c;i++)trTake(m);saveGame();o.classList.remove('show');kuPlay(k)};
  o.classList.add('show')}
var KU={el:null,k:null,done:false};
function kuPlay(k){KU.k=k;KU.done=false;let el=KU.el;
  if(!el){el=document.createElement('div');el.id='kuPlay';el.innerHTML='<iframe title="Kucie kości" allow="autoplay"></iframe><button type="button" class="ku-x" aria-label="Przerwij kucie">✕</button>';document.body.appendChild(el);KU.el=el;
    el.querySelector('.ku-x').onclick=()=>{if(!KU.done){toast('Kucie przerwane. Materiały przepadły.');stat('forgeFail')}kuClose()}}
  el.querySelector('iframe').src='kuc/kucie.html?embed=1&v='+VERSION;el.hidden=false;document.body.classList.add('inkucie');try{if(typeof bgm!=='undefined'&&bgm&&bgm.pause)bgm.pause()}catch(e){}}
function kuClose(){if(!KU.el)return;KU.el.hidden=true;KU.el.querySelector('iframe').src='about:blank';document.body.classList.remove('inkucie');if(typeof kuzInv==='function')kuzInv()}
addEventListener('message',e=>{const d=e.data||{};if(!KU.el||KU.el.hidden||e.source!==KU.el.querySelector('iframe').contentWindow)return;
  if(d.type==='kucie'&&!KU.done){KU.done=true;const q=Math.max(-1,Math.min(2,d.q|0));
    if(q<0){stat('forgeFail');saveGame();return}
    const id=KU.k==='kowal'?'kowal'+q:KU.k+'_k'+q,ref=KU.k==='kowal'?KU_REFUND[q]:Math.round(SPECIAL[id].price*[.3,.5,.8][q]);SAVE.owned.spec=SAVE.owned.spec||{};stat('forged');
    if(SAVE.owned.spec[id]){SAVE.gr+=ref;KU.msg=`Masz już taką kość. Kowal odkupił nową za ${fmtGr(ref)}.`}else{SAVE.owned.spec[id]=1;KU.msg=`Wykuta: ${SPECIAL[id].name}. Leży w skrzyni w chacie, w kościach specjalnych.`}
    saveGame();if(typeof checkAch==='function')checkAch()}
  if(d.type==='kucie-close'){kuClose();if(KU.msg){toast(KU.msg);KU.msg=''}}});

/* żywy licznik w okienku pieca i na tabliczkach w Kuźni */
setInterval(()=>{try{const J=fgJobs();
  const cd=document.querySelector('#trOv.show .fg-cd');if(cd){const j=J[cd.dataset.k];if(!j)return;const left=j.t1-trNow();if(left<=0)fgSheet(cd.dataset.k);else{cd.querySelector('b').textContent=trClock(left);cd.querySelector('i').style.width=Math.min(100,(trNow()-j.t0)/(j.t1-j.t0)*100)+'%'}}
  if(typeof KUZ!=='undefined'&&KUZ.el&&!KUZ.el.hidden)for(const k of Object.keys(FORGE)){const b=KUZ.labels[k];if(!b)continue;const sm=b.querySelector('small');if(!sm)continue;const j=J[k];const t=j?(trNow()>=j.t1?'Gotowe! Odbierz':'Pracuje: '+trClock(j.t1-trNow())):KUZ_SPOTS[k].sub;if(sm.textContent!==t)sm.textContent=t;b.classList.toggle('hot',!!(j&&trNow()>=j.t1))}
}catch(e){}},1000);
