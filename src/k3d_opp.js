/* ================= PRZECIWNICY NA SZLAKU, RARYTASY, PLANSZE I STOŁY ZE SCHEMATÓW =================
   Na razie tylko w wersji testowej (test/index.html, window.KTEST). Opis: dokument projektowy „schematy, przeciwnicy i przepisy”. */
var KTEST=!!window.KTEST,OTQ=KTEST?0:1; /* mnożnik czasu: w teście 0 = wszystko od razu */
if(KTEST)window.__trShift=window.__trShift||0;

/* ---------- rarytasy miejsc ---------- */
Object.assign(TR_MAT,{loj:'Niedźwiedzi łój',srebro:'Srebro',dymask:'Dymaskowa stal',zloto:'Złoto',boraks:'Boraks',gwiazd:'Gwiezdne żelazo'});
var RARE={puszcza:'loj',sztolnia:'srebro',pole:'dymask',oboz:'zloto',klasztor:'boraks',ruiny:'gwiazd'};
var RARE_DESC={loj:'Hartujesz w nim stal zamiast w wodzie: mniej pęka.',srebro:'Do inkrustowania oczek i okuć.',dymask:'Połamane klingi do przetopienia na szlachetną stal.',zloto:'Złote ramki, oczka i okucia.',boraks:'Topnik: stal łatwiej się zgrzewa.',gwiazd:'Żelazo z meteorytu. Najrzadszy metal.'};

/* ---------- miejsca specjalne: otwarte, bez narzędzi ---------- */
var OPP_PL={puszcza:{min:90,sily:30,desc:'Gęsty, stary las. Po ścieżkach chodzą bartnicy, drwale i kłusownicy.'},
  sztolnia:{min:120,sily:35,desc:'Opuszczona sztolnia pod górą. Górnicy mówią, że coś tam straszy.'},
  pole:{min:120,sily:35,desc:'Stare pole bitwy. Szabrownicy i najemnicy przeszukują je do dziś.'},
  oboz:{min:150,sily:40,desc:'Obóz zbójców w wąwozie. Grają o wszystko i nie lubią przegrywać.'},
  klasztor:{min:120,sily:35,desc:'Klasztor na wzgórzu, ze stawami rybnymi i apteką.'},
  ruiny:{min:180,sily:50,desc:'Ruiny zamku. Najtrudniejsi przeciwnicy i najcenniejsze łupy.'}};
for(const [k,v] of Object.entries(OPP_PL)){const p=TR_PLACES[k];delete p.soon;p.min=v.min*OTQ;p.sily=v.sily;p.desc=v.desc;p.opp=1}

/* ---------- przepisy schematów kości (rzadkie +1 rarytas, legendarne 2–3) ---------- */
Object.assign(SCHEM.krzywa.need={},{stal:2,wegiel:2,kosc:2});
const _need={drwal:{stal:2,wegiel:2,drewno:4},pszczel:{stal:2,wegiel:2,miod:2},gornik:{stal:2,zelazo:1,ruda:3},parobek:{stal:2,wegiel:2,kamien:3},
  pielgrzym:{stal:2,wegiel:3},rybak:{stal:2,wegiel:2,ryba:2},kupiec:{stal:3,zelazo:2,srebro:1},najem:{stal:3,zelazo:3,dymask:1},diabel:{stal:3,zelazo:2,dymask:1},
  zboj:{stal:3,zelazo:3,zloto:1},mnich:{stal:3,zelazo:2,boraks:1},hazard:{stal:6,zelazo:4,zloto:2,srebro:1},krol:{stal:6,zelazo:4,gwiazd:1,zloto:2},
  rycerz:{stal:7,zelazo:4,gwiazd:1,dymask:1},szczesc:{stal:8,zelazo:4,gwiazd:1,loj:2},upior:{stal:8,zelazo:4,kosc:4,gwiazd:2}};
for(const [k,n] of Object.entries(_need))SCHEM[k].need=n;

/* ---------- przeciwnicy: d = trudność, dice = ich kości specjalne (dobra robota), drops = d:kość / b:plansza / t:stół ---------- */
var OPP_D={easy:{n:'łatwy',ch:120,gr:15,g:'easy'},normal:{n:'średni',ch:80,gr:25,g:'normal'},hard:{n:'trudny',ch:50,gr:40,g:'hard'},vhard:{n:'bardzo trudny',ch:30,gr:60,g:'hard'}};
var OPP_PITY=15,OPP_RARE=150; /* schemat najpóźniej po 15 wygranych z danym przeciwnikiem; rarytas 15% (na 1000) */
var OPP={
  puszcza:[{id:'bartnik',name:'Bartnik',d:'easy',dice:['pszczel'],drops:['d:pszczel','t:pszczel']},
    {id:'drwal',name:'Drwal',d:'easy',dice:['drwal'],drops:['d:drwal','b:bagdab']},
    {id:'klusow',name:'Kłusownik',d:'normal',dice:['krzywa','drwal'],drops:['d:krzywa','b:inkrust']}],
  sztolnia:[{id:'gornik',name:'Górnik',d:'easy',dice:['gornik'],drops:['d:gornik','b:kamien']},
    {id:'sztygar',name:'Sztygar',d:'normal',dice:['kupiec','gornik'],drops:['d:kupiec']},
    {id:'duch',name:'Duch sztolni',d:'hard',dice:['kupiec','gornik','gornik'],drops:['t:srebro']}],
  pole:[{id:'szabr',name:'Szabrownik',d:'easy',dice:['parobek'],drops:['d:parobek']},
    {id:'najem',name:'Najemnik',d:'normal',dice:['najem','najem'],drops:['d:najem','t:tarcze']},
    {id:'dezert',name:'Dezerter',d:'normal',dice:['diabel','parobek'],drops:['d:diabel']}],
  oboz:[{id:'zboj',name:'Zbój',d:'normal',dice:['zboj','zboj'],drops:['d:zboj','t:beczki']},
    {id:'szuler',name:'Szuler',d:'normal',dice:['zboj','krzywa'],drops:['b:zboj']},
    {id:'herszt',name:'Herszt zbójców',d:'hard',dice:['hazard','zboj','zboj'],drops:['d:hazard']}],
  klasztor:[{id:'furtian',name:'Furtian',d:'easy',dice:['pielgrzym'],drops:['d:pielgrzym']},
    {id:'brybak',name:'Brat rybak',d:'easy',dice:['rybak'],drops:['d:rybak','t:rybacki']},
    {id:'przeor',name:'Przeor',d:'hard',dice:['mnich','mnich','pielgrzym'],drops:['d:mnich','b:klasztor']}],
  ruiny:[{id:'straz',name:'Strażnik ruin',d:'hard',dice:['krol','krol','rycerz'],drops:['d:krol']},
    {id:'crycerz',name:'Czarny rycerz',d:'hard',dice:['rycerz','rycerz','krol'],drops:['d:rycerz','t:ruiny']},
    {id:'upior',name:'Upiór kasztelana',d:'vhard',dice:['upior','upior','szczesc','szczesc'],drops:['d:upior','d:szczesc']}]};
function oppFind(oid){for(const [pl,L] of Object.entries(OPP))for(const o of L)if(o.id===oid)return Object.assign({pl},o);return null}
for(const [pl,L] of Object.entries(OPP))for(const o of L)for(const d of o.drops)if(d[0]==='d')SCHEM[d.slice(2)].at=pl;

/* ---------- plansze i stoły ze schematów: nie do kupienia (gift) ---------- */
var BT={
  'b:bagdab':{name:'Plansza z bagiennego dębu',r:0,need:{drewno:8,wegiel:2},desc:'Prawie czarny dąb wyciągnięty z bagna, z żelaznymi okuciami.'},
  'b:kamien':{name:'Plansza z szlifowanego kamienia',r:0,need:{kamien:8,zelazo:2},desc:'Dno z gładko szlifowanej płyty kamiennej.'},
  'b:inkrust':{name:'Plansza inkrustowana kością',r:1,need:{drewno:6,kosc:6,loj:1},desc:'Ciemny orzech z wzorem z kości.'},
  'b:zboj':{name:'Plansza zbójecka',r:1,need:{drewno:6,zelazo:3,zloto:1},desc:'Wieko zbójeckiej skrzyni z kutymi okuciami.'},
  'b:klasztor':{name:'Plansza klasztorna',r:2,need:{drewno:8,miod:2,boraks:1,zloto:1},desc:'Malowana jak karta księgi, ze złoconymi narożnikami.'},
  'b:zwyc':{name:'Plansza zwycięzcy',r:2,need:{drewno:8,stal:2,zloto:1,srebro:1},desc:'Granatowe sukno ze złotym wieńcem. Za wygrany turniej.',tourn:1},
  't:rybacki':{name:'Stół rybacki',r:0,need:{drewno:10,zelazo:2},desc:'Z desek starej łodzi, z czarnymi od smoły szparami.'},
  't:pszczel':{name:'Stół pszczelarski',r:0,need:{drewno:10,miod:4},desc:'Jasne drewno natarte woskiem.'},
  't:beczki':{name:'Stół z beczek',r:1,need:{drewno:12,zelazo:4,zloto:1},desc:'Blat z den beczek spiętych żelaznymi obręczami.'},
  't:tarcze':{name:'Stół z tarcz',r:1,need:{drewno:8,zelazo:6,dymask:1},desc:'Malowane tarcze z pola bitwy na dębowym blacie.'},
  't:ruiny':{name:'Kamienny stół z ruin',r:2,need:{kamien:14,stal:4,gwiazd:2},desc:'Omszałe płyty z zamkowej sali.'},
  't:srebro':{name:'Stół górniczy ze srebrną żyłą',r:2,need:{kamien:10,stal:4,srebro:3},desc:'Ciemna skała przecięta lśniącą żyłą srebra.'}};
const btId=k=>(k[0]==='b'?'sb_':'st_')+k.slice(2),btKind=k=>k[0]==='b'?'board':'table';
var BT_MIN=[30,60,120];
function btFrom(k){if(BT[k].tourn)return 'Nagroda za wygrany turniej';for(const [pl,L] of Object.entries(OPP))for(const o of L)if(o.drops.includes(k))return `Od: ${o.name} (${TR_PLACES[pl].name})`;return ''}
function schFrom(k){for(const [pl,L] of Object.entries(OPP))for(const o of L)if(o.drops.includes('d:'+k))return `Od: ${o.name} (${TR_PLACES[pl].name})`;return SCHEM[k].start?'Na start':''}

/* wygląd plansz (dno skrzynki) */
const oWood=(o)=>woodTex(1024,1434,{planks:5,lv:9,seed:11,knots:true,nails:true,gap:2.6,lw:1.6,blot:9,scratch:22,seam:5,...o});
const BOARD_NEW={
  sb_bagdab:{floor:{h:30,s:20,l:13},rail:{h:28,s:22,l:10},metal:[0x7a7a80,.6],groove:'#1e3322'},
  sb_kamien:{feltFloor:1,rail:{h:30,s:8,l:26},metal:[0xa0a0a8,.8],groove:'#34343a',paint:()=>cvs(512,716,g=>{const R=rng(41);g.fillStyle='#7a7672';g.fillRect(0,0,512,716);
    for(let i=0;i<14000;i++){const l=R();g.fillStyle=l<.5?`rgba(0,0,0,${.05+R()*.08})`:`rgba(255,255,255,${.03+R()*.06})`;g.fillRect(R()*512,R()*716,1+R()*2,1+R()*2)}
    g.strokeStyle='rgba(230,226,215,.35)';g.lineWidth=1.2;for(let v=0;v<6;v++){g.beginPath();let x=R()*512,y=0;g.moveTo(x,y);while(y<716){x+=(R()-.5)*40;y+=20+R()*30;g.lineTo(x,y)}g.stroke()}
    const sh=g.createLinearGradient(0,0,512,716);sh.addColorStop(0,'rgba(255,255,255,.12)');sh.addColorStop(.5,'rgba(255,255,255,0)');sh.addColorStop(1,'rgba(0,0,0,.18)');g.fillStyle=sh;g.fillRect(0,0,512,716)})},
  sb_inkrust:{rail:{h:20,s:38,l:13},metal:[0xd9b45a,.9],groove:'#3a1a0c',paint:()=>{const c=oWood({h:20,s:38,l:15}),g=c.getContext('2d');g.strokeStyle='rgba(238,226,196,.85)';g.lineWidth=10;
    g.strokeRect(60,60,904,1314);g.lineWidth=5;g.strokeRect(90,90,844,1254);g.fillStyle='rgba(238,226,196,.8)';
    for(let y=200;y<1300;y+=180)for(let x=200;x<900;x+=200){const o=(y/180|0)%2?100:0;g.beginPath();g.moveTo(x+o,y-40);g.lineTo(x+o+28,y);g.lineTo(x+o,y+40);g.lineTo(x+o-28,y);g.closePath();g.fill()}return c}},
  sb_zboj:{rail:{h:24,s:28,l:16},metal:[0x55555a,.6],groove:'#2a1a10',paint:()=>{const c=oWood({h:24,s:28,l:22,scratch:60}),g=c.getContext('2d');
    for(const y of [220,717,1214]){g.fillStyle='#2b2b2e';g.fillRect(0,y-34,1024,68);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,y-34,1024,6);for(let x=40;x<1024;x+=120){g.fillStyle='#1a1a1c';g.beginPath();g.arc(x,y,11,0,7);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.arc(x-3,y-3,4,0,7);g.fill()}}
    g.fillStyle='#2b2b2e';g.fillRect(470,600,84,234);g.fillStyle='#000';g.fillRect(500,680,24,60);return c}},
  sb_klasztor:{feltFloor:1,rail:{h:20,s:38,l:15},metal:[0xe6c060,.95],groove:'#6a1a1e',paint:()=>cvs(512,716,g=>{const R=rng(17);g.fillStyle='#dccb9e';g.fillRect(0,0,512,716);
    for(let i=0;i<9000;i++){g.fillStyle=`rgba(120,90,40,${.03+R()*.05})`;g.fillRect(R()*512,R()*716,1+R()*2,1)}
    g.strokeStyle='#8a1c1c';g.lineWidth=14;g.strokeRect(26,26,460,664);g.strokeStyle='#23407a';g.lineWidth=6;g.strokeRect(46,46,420,624);
    for(const [x,y] of [[26,26],[486,26],[26,690],[486,690]]){g.fillStyle='#d9a93a';g.beginPath();g.arc(x,y,22,0,7);g.fill();g.fillStyle='#8a1c1c';g.beginPath();g.arc(x,y,9,0,7);g.fill()}
    g.strokeStyle='rgba(35,64,122,.5)';g.lineWidth=3;for(let i=0;i<10;i++){const y=70+i*60;g.beginPath();g.moveTo(60,y);for(let x=60;x<452;x+=16)g.quadraticCurveTo(x+8,y+(i%2?8:-8),x+16,y);g.stroke()}
    const vg=g.createRadialGradient(256,358,120,256,358,440);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(60,30,0,.35)');g.fillStyle=vg;g.fillRect(0,0,512,716)})},
  sb_zwyc:{feltFloor:1,rail:{h:16,s:40,l:12},metal:[0xe6c060,.95],groove:'#14204a',paint:()=>{const c=feltC('#1a2a5a',512,716,9),g=c.getContext('2d');g.strokeStyle='#e0b84a';g.lineWidth=5;
    for(const s of [1,-1])for(let i=0;i<14;i++){const a=Math.PI/2+s*(.25+i*.19),x=256+Math.cos(a)*150,y=358+Math.sin(a)*150;g.save();g.translate(x,y);g.rotate(a+s*.9);g.fillStyle='#e0b84a';g.beginPath();g.ellipse(0,0,22,8,0,0,7);g.fill();g.restore()}
    g.beginPath();g.arc(256,358,150,0,7);g.stroke();g.fillStyle='#e0b84a';g.font='bold 64px Georgia';g.textAlign='center';g.fillText('I',256,380);
    const vg=g.createRadialGradient(256,358,100,256,358,460);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=vg;g.fillRect(0,0,512,716);return c}}};
/* wygląd stołów (blat) */
const oTWood=(o)=>woodTex(512,512,{planks:3,lv:12,hv:10,sv:16,seed:31,knots:true,nails:false,gap:2.4,lw:1.4,blot:10,scratch:40,seam:6,stains:2,wax:2,...o});
const TABLE_NEW={
  st_rybacki:{paint:()=>{const c=oTWood({h:205,s:8,l:34,scratch:80}),g=c.getContext('2d');g.fillStyle='rgba(10,8,6,.85)';for(const x of [170,341])g.fillRect(x-4,0,8,512);
    g.strokeStyle='rgba(200,180,130,.6)';g.lineWidth=5;g.beginPath();g.moveTo(0,420);g.bezierCurveTo(120,380,200,470,330,430);g.bezierCurveTo(420,400,470,450,512,430);g.stroke();return c}},
  st_pszczel:{paint:()=>{const c=oTWood({h:38,s:62,l:42}),g=c.getContext('2d');g.strokeStyle='rgba(120,70,10,.18)';g.lineWidth=2;
    const r=22,w=r*Math.sqrt(3);for(let y=0;y<560;y+=r*1.5)for(let x=((y/(r*1.5))|0)%2?w/2:0;x<560;x+=w){g.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.closePath();g.stroke()}
    const sh=g.createLinearGradient(0,0,512,512);sh.addColorStop(0,'rgba(255,240,180,.18)');sh.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sh;g.fillRect(0,0,512,512);return c}},
  st_beczki:{paint:()=>cvs(512,512,g=>{const R=rng(23);g.fillStyle='#1c120a';g.fillRect(0,0,512,512);
    for(const [cx,cy] of [[128,128],[384,128],[128,384],[384,384]]){g.save();g.beginPath();g.arc(cx,cy,118,0,7);g.clip();for(let x=cx-118;x<cx+118;x+=26){g.fillStyle=`hsl(26 ${34+R()*10}% ${20+R()*8}%)`;g.fillRect(x,cy-118,25,236)}g.restore();
      g.strokeStyle='#2b2b2e';g.lineWidth=12;g.beginPath();g.arc(cx,cy,112,0,7);g.stroke();g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=2;g.beginPath();g.arc(cx,cy,117,3.6,5.2);g.stroke()}})},
  st_tarcze:{paint:()=>{const c=oTWood({h:22,s:36,l:16}),g=c.getContext('2d');const H=[['#8a1c1c','#e8e0d0'],['#23407a','#d9a93a'],['#1f5a34','#e8e0d0'],['#d9a93a','#2a1a10']];
    [[128,128],[384,128],[128,384],[384,384]].forEach(([cx,cy],i)=>{const [a,b]=H[i];g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.arc(cx+5,cy+6,96,0,7);g.fill();g.fillStyle=a;g.beginPath();g.arc(cx,cy,96,0,7);g.fill();
      g.fillStyle=b;if(i%2){g.fillRect(cx-14,cy-96,28,192);g.fillRect(cx-96,cy-14,192,28)}else{g.beginPath();g.arc(cx,cy,96,-Math.PI/2,Math.PI/2);g.fill()}
      g.strokeStyle='#3a3a3e';g.lineWidth=8;g.beginPath();g.arc(cx,cy,96,0,7);g.stroke();g.fillStyle='#9a9aa4';g.beginPath();g.arc(cx,cy,16,0,7);g.fill()});return c}},
  st_ruiny:{stone:true,paint:()=>cvs(512,512,g=>{const R=rng(31);g.fillStyle='#34362f';g.fillRect(0,0,512,512);
    const rows=[0,170,340,512];for(let r=0;r<3;r++){let x=r%2?-90:0;while(x<512){const w=150+R()*110,l=24+R()*12;g.fillStyle=`hsl(70 7% ${l}%)`;g.fillRect(x+3,rows[r]+3,w-6,rows[r+1]-rows[r]-6);x+=w}}
    for(let i=0;i<60;i++){const x=R()*512,y=R()*512,rr=8+R()*30,rg=g.createRadialGradient(x,y,0,x,y,rr);rg.addColorStop(0,'rgba(70,110,40,.45)');rg.addColorStop(1,'rgba(70,110,40,0)');g.fillStyle=rg;g.fillRect(x-rr,y-rr,2*rr,2*rr)}
    g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=1.5;for(let i=0;i<8;i++){g.beginPath();let x=R()*512,y=R()*512;g.moveTo(x,y);for(let j=0;j<6;j++){x+=(R()-.5)*50;y+=(R()-.5)*50;g.lineTo(x,y)}g.stroke()}})},
  st_srebro:{stone:true,paint:()=>cvs(512,512,g=>{const R=rng(57);g.fillStyle='#1e1f24';g.fillRect(0,0,512,512);
    for(let i=0;i<12000;i++){g.fillStyle=R()<.5?'rgba(0,0,0,.18)':'rgba(255,255,255,.04)';g.fillRect(R()*512,R()*512,1+R()*2,1+R()*2)}
    for(let v=0;v<3;v++){let x=R()*512,y=0;const pts=[[x,y]];while(y<512){x+=(R()-.5)*90;y+=25+R()*35;pts.push([x,y])}
      for(const [w,col] of [[10,'rgba(150,155,170,.35)'],[4,'#d8dce6'],[1.5,'#ffffff']]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.stroke()}
      for(let i=0;i<30;i++){const [a,b]=pts[(R()*pts.length)|0];g.fillStyle='rgba(255,255,255,.9)';g.fillRect(a+(R()-.5)*20,b+(R()-.5)*20,2,2)}}})}};
for(const [k,v] of Object.entries(BT)){const id=btId(k),L=k[0]==='b'?BOARDS:TABLES,look=k[0]==='b'?BOARD_NEW[id]:TABLE_NEW[id];L[id]=Object.assign({name:v.name,price:0,gift:1,desc:v.desc},look)}
{const _fc=floorC;floorC=function(b){return b.paint?b.paint():_fc(b)}}
{const _tc=tableC;tableC=function(tb){return tb.paint?tb.paint():_tc(tb)}}
{const _pv=preview;preview=function(kind,id){try{return _pv(kind,id)}catch(e){return ''}}}

/* ---------- stan gracza ---------- */
function oppS(){const s=trS();s.bsch=s.bsch||{};s.pity=s.pity||{};s.wins=s.wins||{};return s}

/* ---------- okno miejsca specjalnego ---------- */
{const _sheet=trSheet;trSheet=function(k){if(!TR_PLACES[k].opp)return _sheet(k);oppSheet(k)}}
function oppDrops(o){const s=oppS(),own=schOwned();return o.drops.map(d=>{const k=d.slice(2),dice=d[0]==='d',it=dice?SCHEM[k]:BT[d],got=dice?own[k]:s.bsch[d];
  return `<span class="sch-tag opp-drop sch-r${it.r||0}${got?' got':''}">${dice?'Kość: ':d[0]==='b'?'Plansza: ':'Stół: '}${dice?(SPECIAL[k]||it).name.replace(/^Kość /,''):it.name}${got?' ✓':''}</span>`}).join('')}
function oppSheet(k,note){const o=trOv(),sh=o.querySelector('.sheet'),p=TR_PLACES[k],e=trExp(),s=oppS(),sil=trSily();
  const duel=s.duel&&s.duel.p===k?oppFind(s.duel.o):null;
  let h=`<h2>${p.name}</h2><p class="acctmsg">${p.desc}</p>${note?`<p class="tr-st">${note}</p>`:''}<table class="stats"><tr><td>Droga</td><td>${p.min?trDur(p.min):'od razu'} · ${p.sily} sił (masz ${sil})</td></tr><tr><td>Rarytas</td><td>${TR_MAT[RARE[k]]} (masz ${trHave(RARE[k])}). ${RARE_DESC[RARE[k]]}</td></tr></table>`;
  if(duel)h+=`<p class="tr-st">Na końcu drogi czeka <b>${duel.name}</b> (${OPP_D[duel.d].n}).</p>${KTEST?'<button type="button" class="btn p" data-a="iwin">Wygraj od razu (test)</button>':''}<button type="button" class="btn ${KTEST?'':'p'}" data-a="duel">Zagraj z nim w kości</button><button type="button" class="btn" data-a="flee">Wycofaj się (bez łupu)</button>`;
  else if(e&&e.p===k){const oo=oppFind(e.o);if(trNow()>=e.t1)h+=`<p class="tr-st">Dotarłeś na miejsce. ${oo.name} już czeka.</p><button type="button" class="btn p" data-a="arrive">Podejdź</button>`;
    else h+=`<p class="tr-st">W drodze do: ${oo.name}. Na miejscu za <b>${trLeft(e.t1-trNow())}</b>.</p><button type="button" class="btn" data-a="stop">Zawróć (bez łupu)</button>`}
  else if(e)h+=`<p class="tr-st">Trwa już wyprawa: ${TR_PLACES[e.p].name}. Naraz może trwać tylko jedna.</p>`;
  else if(s.duel)h+=`<p class="tr-st">Czeka na Ciebie przeciwnik: ${TR_PLACES[s.duel.p].name}. Najpierw z nim zagraj.</p>`;
  if(!duel&&!(e&&e.p===k)){h+=`<p class="lbl">Przeciwnicy</p><div class="tr-list">`+OPP[k].map(oo=>{const left=oo.drops.filter(d=>d[0]==='d'?!schOwned()[d.slice(2)]:!s.bsch[d]).length,pity=s.pity[oo.id]||0;
    return `<div class="item opp-it"><div class="info"><b>${oo.name}</b><small>${OPP_D[oo.d].n} · gra kośćmi: ${[...new Set(oo.dice)].map(x=>SPECIAL[x].name.replace(/^Kość /,'')).join(', ')} · wygrane: ${s.wins[oo.id]||0}</small><div class="opp-drops">${oppDrops(oo)}</div>
    <small>${left?`Szansa na schemat po wygranej: ${OPP_D[oo.d].ch/10}%. Licznik pecha: ${pity}/${OPP_PITY}.`:'Masz już wszystkie jego schematy. Zostają rarytas i sakiewka.'}</small>
    ${KTEST?`<button type="button" class="btn p" data-iw="${oo.id}">Łup od razu (test)</button>`:`<button type="button" class="btn ${e||s.duel||sil<p.sily?'':'p'}" data-go="${oo.id}" ${e||s.duel||sil<p.sily?'disabled':''}>Wyrusz do: ${oo.name}</button>`}</div></div>`}).join('')+`</div>`;
    if(!e&&!s.duel&&sil<p.sily)h+=`<p class="tr-st">Za mało sił. Posil się w karczmie.</p><button type="button" class="btn" data-a="food">Idź do karczmarza</button>`}
  sh.innerHTML=h+'<button type="button" class="btn" data-a="close">Wróć do mapy</button>';
  sh.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>oppGo(k,b.dataset.go));
  sh.querySelectorAll('[data-iw]').forEach(b=>b.onclick=()=>{const oo=oppFind(b.dataset.iw);delete s.duel;delete s.exp;s.wins[oo.id]=(s.wins[oo.id]||0)+1;const got=oppLoot(k,oo);saveGame();try{walletRender();trLabels()}catch(e){}oppSheet(k,`${oo.name}: ${got.join(', ')}.`);sh.scrollTop=0});
  sh.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='close')return o.classList.remove('show');if(a==='food'){o.classList.remove('show');return trFood()}
    if(a==='stop'){delete s.exp;saveGame();trLabels();return oppSheet(k)}
    if(a==='arrive'){if(!trTimeOk()||trNow()<s.exp.t1)return;s.duel={p:k,o:s.exp.o};delete s.exp;saveGame();trLabels();return oppSheet(k)}
    if(a==='flee'){delete s.duel;saveGame();return oppSheet(k,'Wycofałeś się. Siły przepadły.')}
    if(a==='duel'){o.classList.remove('show');return oppPlay(k,s.duel.o)}
    if(a==='iwin'&&KTEST){const oo=oppFind(s.duel.o);delete s.duel;s.wins[oo.id]=(s.wins[oo.id]||0)+1;const got=oppLoot(k,oo);saveGame();try{walletRender()}catch(e){}return oppSheet(k,`Wygrana z: ${oo.name}. Łup: ${got.join(', ')}.`)}});
  o.classList.add('show')}
function oppGo(k,oid){const p=TR_PLACES[k],s=oppS();if(trExp()||s.duel||trSily()<p.sily||!trTimeOk())return;if(!KTEST)trSetSily(trSily()-p.sily);const n=trNow();
  s.exp={p:k,t0:n,t1:n+p.min*60000,o:oid};saveGame();try{vibe(20)}catch(e){}trLabels();
  if(p.min<=0){s.duel={p:k,o:oid};delete s.exp;saveGame();trLabels()}oppSheet(k)}

/* ---------- partia z przeciwnikiem ---------- */
var OPPG=null;
{const _st=showStart;showStart=function(){const r=_st.apply(this,arguments);if(OPPG&&!(TOURN&&TOURN.opp))OPPG=null;return r}}
function oppPlay(k,oid){const o=oppFind(oid);if(!o)return;OPPG={pl:k,o};trHide();try{$('#trOv').classList.remove('show')}catch(e){}
  TOURN={opp:1,bot:o.name};PENDING.stake=0;startMode('ai');TOURN={opp:1,bot:o.name};if(S){S.diff=OPP_D[o.d].g;S.target=T_TARGET}
  try{applySetFor(1);applySetFor(0)}catch(e){}$('#c1 h3').textContent=o.name;
  msg(`${o.name} (${OPP_D[o.d].n}) gra do ${T_TARGET} pkt. Rzuć kośćmi.`)}
{const _sf=setFor;setFor=function(p){if(MODE==='ai'&&p===1&&OPPG&&TOURN&&TOURN.opp){const L=OPPG.o.dice;return [0,1,2,3,4,5].map(i=>i<L.length?{style:L[i]+'_k1',w:SPECIAL[L[i]+'_k1'].w}:{style:'bone',w:UNI})}return _sf(p)}}
{const _go=tGameOver;tGameOver=function(p){if(TOURN&&TOURN.opp&&OPPG){oppOver(p===0);return true}return _go(p)}}
{const _bt=tBackToTourn;tBackToTourn=function(){if(OPPG){const k=OPPG.pl,n=OPPG.note||'';OPPG=null;showStart();trOpen();oppSheet(k,n);return}return _bt()}}
function oppOver(won){const s=oppS(),o=OPPG.o,k=OPPG.pl;delete s.duel;let txt;
  if(!won){txt=`${o.name} wygrał. Tym razem bez łupu.`}
  else{s.wins[o.id]=(s.wins[o.id]||0)+1;stat('oppWins');const got=oppLoot(k,o);txt='Łup: '+got.join(', ')+'.'}
  saveGame();OPPG.note=txt;$('#endP').textContent+=' '+txt;const b=$('#again');b.disabled=false;b.textContent='Wróć na szlak';try{walletRender()}catch(e){}}
function oppLoot(k,o){const s=oppS(),own=schOwned(),out=[],D=OPP_D[o.d],R=()=>Math.random()*1000;
  const gr=Math.round(D.gr*(.7+Math.random()*.6));SAVE.gr+=gr;stat('grEarned',gr);out.push(`sakiewka ${fmtGr(gr)}`);
  if(OPPT.rare||R()<OPP_RARE){trAdd(RARE[k],1);out.push(`rarytas: ${TR_MAT[RARE[k]]}`)}
  const left=o.drops.filter(d=>d[0]==='d'?!own[d.slice(2)]:!s.bsch[d]);
  if(left.length){s.pity[o.id]=(s.pity[o.id]||0)+1;
    if(OPPT.sure||s.pity[o.id]>=OPP_PITY||R()<D.ch){const d=left[Math.floor(Math.random()*left.length)];s.pity[o.id]=0;
      if(d[0]==='d'){own[d.slice(2)]=1;stat('schemFound');out.push(`SCHEMAT: ${SPECIAL[d.slice(2)].name} (wykujesz w Kuźni)`)}else{s.bsch[d]=1;out.push(`SCHEMAT: ${BT[d].name} (zrobisz w warsztacie w chacie)`)}
      setTimeout(()=>{try{vibe([40,30,40]);coinSfx(6)}catch(e){}},800)}}
  return out}

/* ---------- lista schematów kości: skąd wypadają ---------- */
{const _ss=schSheet;schSheet=function(){_ss();const sh=$('#trOv .sheet');if(!sh)return;const own=schOwned();
  const rows=Object.entries(SCHEM).sort((a,b)=>((own[b[0]]?1:0)-(own[a[0]]?1:0))||((a[1].r||0)-(b[1].r||0)));
  sh.querySelectorAll('.tr-list .item').forEach((el,i)=>{const [k]=rows[i]||[];if(!k)return;const sm=el.querySelectorAll('small');if(!own[k]&&sm[0])sm[0].textContent=schFrom(k)+'.';else if(own[k]&&k!=='kowal'){const x=document.createElement('small');x.textContent=schFrom(k)+'.';el.querySelector('.info').appendChild(x)}})}}

/* ---------- kowadło: dodatki z rarytasów ---------- */
var KU_ADD={loj:{t:'Ratuje nieudane kucie: zamiast zniszczenia wychodzi zwykła robota.',from:-1},boraks:{t:'Zwykła robota wychodzi jako dobra.',from:0},dymask:{t:'Dobra robota wychodzi jako mistrzowska.',from:1}};
{const _ku=kuSheet;kuSheet=function(k){_ku(k);const sh=$('#trOv .sheet'),go=sh&&sh.querySelector('[data-a=go]');if(!go)return;k=k||Object.keys(SCHEM).filter(x=>schOwned()[x])[0];
  if(KU.add&&trHave(KU.add)<1)KU.add=null;
  const box=document.createElement('div');box.className='fg-have ku-add';box.innerHTML='<small>Dodatek (opcjonalnie):</small>'+Object.entries(KU_ADD).map(([m,a])=>`<button type="button" data-add="${m}" class="${KU.add===m?'ok':''}" ${trHave(m)?'':'disabled'} title="${a.t}">${TR_MAT[m]} (${trHave(m)})</button>`).join('')+(KU.add?`<small>${KU_ADD[KU.add].t}</small>`:'');
  go.before(box);box.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{KU.add=KU.add===b.dataset.add?null:b.dataset.add;kuSheet(k)});
  const f=go.onclick;go.onclick=()=>{const v=SCHEM[k];if(!v||!Object.entries(v.need).every(([m,c])=>trHave(m)>=c))return;KU.use=null;if(KU.add&&trHave(KU.add)>0){trTake(KU.add);KU.use=KU.add}KU.add=null;f()}}}
addEventListener('message',e=>{const d=e.data||{};if(d.type!=='kucie'||!KU.use)return;const u=KU.use,a=KU_ADD[u];const q=d.q|0;if(q===a.from){d.q=q+1;setTimeout(()=>toast(`${TR_MAT[u]}: lepsza robota!`),400)}KU.use=null},true);

/* ---------- warsztat w chacie: plansze i stoły ---------- */
HOM_SPOTS.warsztat={r:[.42,.6,.62,.7],a:[.62,.52],icon:'gear',name:'Warsztat',sub:'Plansze i stoły ze schematów'};
HOM_ICON.saw='<path d="M3 15l12-12 3 3L6 18zM9 9l2 2M12 6l2 2M6 12l2 2M15 15l6 6" fill="none" stroke="currentColor" stroke-width="2"/>';HOM_SPOTS.warsztat.icon='saw';
{const _ht=homTap;homTap=function(k){if(k==='warsztat'){try{sfxUI()}catch(e){}return wsSheet()}return _ht(k)}}
function wsSheet(note){const o=trOv(),sh=o.querySelector('.sheet'),s=oppS();
  if(KTEST&&s.ws&&trNow()>=s.ws.t1){const k=s.ws.k,kind=btKind(k);SAVE.owned[kind]=SAVE.owned[kind]||{};SAVE.owned[kind][btId(k)]=1;delete s.ws;saveGame();note=`Gotowe od razu: ${BT[k].name}. Leży w skrzyni, załóż ją tam.`}
  const j=s.ws;
  let h=`<h2>Warsztat</h2><p class="acctmsg">Tu robisz plansze i stoły według schematów od przeciwników na szlaku. Gotowe trafiają do skrzyni.</p>${note?`<p class="tr-st">${note}</p>`:''}`;
  if(j){const it=BT[j.k],left=j.t1-trNow();h+=`<p class="tr-st">Robota: <b>${it.name}</b>. ${left>0?'Gotowe za '+trLeft(left)+'.':'Gotowe!'}</p>${left>0?'':'<button type="button" class="btn p" data-a="take">Odbierz</button>'}`}
  const own=Object.keys(BT).filter(k=>s.bsch[k]).length;h+=`<p class="lbl">Schematy plansz i stołów: ${own} z ${Object.keys(BT).length}</p><div class="tr-list">`;
  h+=Object.entries(BT).sort((a,b)=>((s.bsch[b[0]]?1:0)-(s.bsch[a[0]]?1:0))||(a[1].r-b[1].r)).map(([k,v])=>{const tag=`<em class="sch-tag">${(k[0]==='t'?['Zwykły','Rzadki','Legendarny']:SCH_R)[v.r]} · ${k[0]==='b'?'plansza':'stół'}</em>`;
    if(!s.bsch[k])return `<div class="item locked sch-r${v.r}"><div class="tr-ico">?</div><div class="info"><b>Nieznany schemat</b>${tag}<small>${btFrom(k)}.</small></div></div>`;
    const id=btId(k),have=owned(btKind(k),id),can=Object.entries(v.need).every(([m,c])=>trHave(m)>=c);
    return `<div class="item sch-r${v.r}"><img src="${preview(btKind(k),id)}" alt="" style="width:64px;height:64px;border-radius:8px;object-fit:cover"><div class="info"><b>${v.name}</b>${tag}<small>${v.desc}</small><div class="fg-have">${kuNeed(v.need)}</div><small>Czas: ${OTQ?trDur(BT_MIN[v.r]):'od razu'}.</small>
      <button type="button" class="btn ${have||j||!can?'':'p'}" data-mk="${k}" ${have||j||!can?'disabled':''}>${have?'Masz już w skrzyni':j?'Warsztat zajęty':can?'Zrób':'Brakuje materiałów'}</button></div></div>`}).join('')+'</div>';
  sh.innerHTML=h+'<button type="button" class="btn" data-a="close">Wróć</button>';
  sh.querySelectorAll('[data-mk]').forEach(b=>b.onclick=()=>{const k=b.dataset.mk,v=BT[k];if(s.ws||!Object.entries(v.need).every(([m,c])=>trHave(m)>=c))return;for(const [m,c] of Object.entries(v.need))for(let i=0;i<c;i++)trTake(m);
    const n=trNow();s.ws={k,t0:n,t1:n+BT_MIN[v.r]*OTQ*60000};saveGame();wsSheet()});
  sh.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='close')return o.classList.remove('show');
    if(a==='take'){if(!s.ws||trNow()<s.ws.t1)return;const k=s.ws.k,kind=btKind(k);SAVE.owned[kind]=SAVE.owned[kind]||{};SAVE.owned[kind][btId(k)]=1;delete s.ws;stat('crafted');saveGame();try{coinSfx(4)}catch(e){}wsSheet(`Gotowe: ${BT[k].name}. Leży w skrzyni, załóż ją tam.`)}});
  o.classList.add('show')}

/* ---------- PANEL TESTOWY ---------- */
var OPPT={sure:KTEST,rare:KTEST}; /* w teście domyślnie pewny łup, wyłączysz w panelu */
if(KTEST){
  window.__k=src=>eval(src); /* tylko do testów automatycznych */
  for(const f of Object.values(FORGE)){f.base=0;f.per=0}
  /* zwykłe wyprawy: czas 0, łup od razu, narzędzia zawsze są */
  for(const p of Object.values(TR_PLACES))if(p.min)p.min=0;
  {const _g=trGo;trGo=function(k){const t=trS().tools;for(const x of Object.keys(TR_TOOLS))t[x]=Math.max(t[x]||0,10);trSetSily(TR_MAX);delete trS().exp;_g(k);if(trS().exp&&trS().exp.p===k){trS().exp.t1=trNow();trClaim()}}}
  /* piece: wynik od razu, bez odbierania */
  {const _fg=fgSheet;fgSheet=function(k){const j=fgJobs()[k];if(j){const out=fgOut(k,j);for(const [m,c] of Object.entries(out))trAdd(m,c);delete fgJobs()[k];saveGame();setTimeout(()=>toast('Gotowe od razu: '+Object.entries(out).map(([m,c])=>c+' × '+TR_MAT[m]).join(', ')+'.'),50);try{if(typeof kuzInv==='function')kuzInv()}catch(e){}}return _fg(k)}}
  /* bez limitu groszy i sił */
  const topUp=()=>{try{if(SAVE.gr<999999){SAVE.gr=999999;walletRender()}if(trSily()<TR_MAX)trSetSily(TR_MAX)}catch(e){}};topUp();setInterval(topUp,1000);
  const bar=document.createElement('div');bar.id='ktestBar';bar.innerHTML='<button type="button" data-k="tog">TEST ▾</button><button type="button" data-k="trail">Szlak</button><button type="button" data-k="kuz">Kuźnia</button><button type="button" data-k="ws">Warsztat</button><button type="button" data-k="panel">Panel</button>';document.body.appendChild(bar);
  const st=document.createElement('style');st.textContent=`#ktestBar{position:fixed;right:4px;bottom:calc(env(safe-area-inset-bottom) + 120px);flex-direction:column;z-index:90;background:#8a1c1cee;color:#fff;font:600 12px "Alegreya Sans",sans-serif;padding:5px;border-radius:12px;white-space:nowrap;display:flex;gap:4px;align-items:center;box-shadow:0 2px 8px #0008}#ktestBar.min button:not([data-k=tog]){display:none}#ktestBar button{margin-left:2px;font:700 12px "Alegreya Sans";border-radius:10px;border:0;padding:3px 8px;background:#fff;color:#8a1c1c}
  .opp-drops{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0}.opp-drop{font-style:normal;text-transform:none;letter-spacing:0;padding:2px 7px;border-radius:9px;font-size:12px}.opp-drop.sch-r0{background:#eadcbc;color:#2a170a}.opp-drop.sch-r1{background:#2a4272;color:#e8eef8}.opp-drop.sch-r2{background:#b8892e;color:#fff3d6}.opp-drop.got{opacity:.55}
  .ku-add button{padding:6px 10px;border-radius:12px;font:700 13px "Alegreya Sans";background:#00000040;color:#e9d9b8;border:1px solid #8a6a3a55}.ku-add button.ok{color:#1a0f08;background:#e9c873}.ku-add button:disabled{opacity:.4}
  .ktest-p .btn{margin:4px 0}`;document.head.appendChild(st);
  const panel=note=>{const o=trOv(),sh=o.querySelector('.sheet'),s=oppS();
    sh.classList.add('ktest-p');
    sh.innerHTML=`<h2>Panel testu</h2><p class="acctmsg">Wszystko tutaj działa tylko w wersji testowej. Prawdziwy zapis gry i chmura są nietknięte.</p>${note?`<p class="tr-st">${note}</p>`:''}
    <button type="button" class="btn p" data-t="mat">+20 każdego surowca i +20 węgla, żelaza, stali</button>
    <button type="button" class="btn p" data-t="rare">+3 każdego rarytasu</button>
    <button type="button" class="btn" data-t="sil">Pełne siły</button>
    <button type="button" class="btn" data-t="gr">+1000 gr</button>
    <button type="button" class="btn ${OPPT.sure?'p':''}" data-t="sure">Pewny schemat po wygranej: ${OPPT.sure?'WŁĄCZONY':'wyłączony'}</button>
    <button type="button" class="btn ${OPPT.rare?'p':''}" data-t="prare">Pewny rarytas po wygranej: ${OPPT.rare?'WŁĄCZONY':'wyłączony'}</button>
    <button type="button" class="btn" data-t="win">Wygraj obecną partię z przeciwnikiem</button>
    <button type="button" class="btn" data-t="tourn">Daj schemat Planszy zwycięzcy (jak za turniej)</button>
    <button type="button" class="btn" data-t="all">Daj wszystkie schematy</button>
    <button type="button" class="btn" data-t="none">Zabierz wszystkie schematy (poza Kością kowala)</button>
    <button type="button" class="btn" data-t="reset">Wyczyść cały zapis testowy</button>
    <button type="button" class="btn" data-t="close">Zamknij</button>`;
    sh.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const t=b.dataset.t;let n='';
      if(t==='close')return o.classList.remove('show');
      if(t==='mat'){for(const m of ['drewno','ruda','kamien','kosc','ryba','miod','wegiel','zelazo','stal'])trAdd(m,20);n='Dodano surowce.'}
      if(t==='rare'){for(const m of Object.values(RARE))trAdd(m,3);n='Dodano rarytasy.'}
      if(t==='sil'){trSetSily(TR_MAX);n='Siły pełne.'}
      if(t==='gr'){SAVE.gr+=1000;n='Dodano 1000 gr.'}
      if(t==='sure')OPPT.sure=!OPPT.sure;if(t==='prare')OPPT.rare=!OPPT.rare;
      if(t==='win'){if(!(OPPG&&S&&S.phase!=='over'))n='Teraz nie trwa partia z przeciwnikiem.';else{o.classList.remove('show');S.scores[0]=S.target-50;S.turn=0;n='';toast('Masz prawie komplet punktów: odłóż cokolwiek i zapisz.');render()}}
      if(t==='tourn'){s.bsch['b:zwyc']=1;n='Masz schemat Planszy zwycięzcy.'}
      if(t==='all'){for(const k of Object.keys(SCHEM))schOwned()[k]=1;for(const k of Object.keys(BT))s.bsch[k]=1;n='Masz wszystkie schematy.'}
      if(t==='none'){s.schem={kowal:1};s.bsch={};s.pity={};n='Schematy zabrane.'}
      if(t==='reset'){try{localStorage.removeItem('kosci-test-save')}catch(e){}location.reload();return}
      saveGame();try{walletRender();trLabels()}catch(e){}if(t!=='win'||n)panel(n)});
    o.classList.add('show')};
  bar.classList.add('min');bar.querySelector('[data-k=tog]').textContent='TEST ▸';
  bar.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;try{sfxUI()}catch(e){}if(k!=='tog')document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));
    if(k==='tog'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'TEST ▸':'TEST ▾';return}
    if(k==='panel')return panel();if(k==='ws')return wsSheet();
    try{if(typeof homHide==='function')homHide();if(typeof kuzHide==='function')kuzHide();if(typeof trHide==='function')trHide()}catch(e){}
    if(k==='trail')return trOpen();if(k==='kuz')return kuzOpen()});
}

/* ================= CZYTELNE MATERIAŁY: ikony i kafelki (najpierw w teście) ================= */
var MAT_COL={drewno:'#c08a4e',kosc:'#efe4c8',ruda:'#c0643a',kamien:'#a9a49a',ryba:'#86bcd4',miod:'#f0b040',wegiel:'#8a8a8a',zelazo:'#9aa0a8',stal:'#d4e2f0',
  loj:'#f3e9cc',srebro:'#e4e8f0',dymask:'#a8bccf',zloto:'#f0c850',boraks:'#ffffff',gwiazd:'#a898f0'};
var MAT_GRP=[['Z wypraw',['drewno','kosc','ruda','kamien','ryba','miod']],['Z Kuźni',['wegiel','zelazo','stal']],['Rarytasy od przeciwników',['loj','srebro','dymask','zloto','boraks','gwiazd']]];
function matIco(m,cls){return typeof MAT_ICO!=='undefined'&&MAT_ICO[m]?`<svg class="mi ${cls||''}" viewBox="0 0 512 512" style="color:${MAT_COL[m]||'#e9d9b8'}" aria-hidden="true">${MAT_ICO[m]}</svg>`:''}
function matChip(m,a,b){const ok=b==null||a>=b;return `<span class="mchip ${b==null?'':ok?'ok':'no'}" title="${TR_MAT[m]}">${matIco(m)}<span><b>${b==null?a:a+'/'+b}</b><small>${TR_MAT[m]}</small></span></span>`}
function matChips(o,mul){return `<div class="mchips">${Object.entries(o).map(([m,c])=>matChip(m,c*(mul||1))).join('')}</div>`}
const MI_CREDIT='<p class="mi-credit">Ikony: game-icons.net (Lorc, Delapouite i inni), CC BY 3.0</p>';
if(typeof MAT_ICO!=='undefined'){
  const st=document.createElement('style');st.textContent=`.mi{width:24px;height:24px;flex:0 0 auto;fill:currentColor;filter:drop-shadow(0 1px 1px #000a)}
  .mchips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.fg-have .mchip,.mchip{display:inline-flex;align-items:center;gap:6px;padding:4px 9px 4px 6px;border-radius:10px;background:#00000048;border:1px solid #8a6a3a55;color:#f3e6c8;line-height:1}
  .mchip>span{display:flex!important;flex-direction:column;gap:2px;text-align:left;background:none!important;border:0!important;padding:0!important;box-shadow:none!important;margin:0!important}.mchip b{font:800 15px "Alegreya Sans",sans-serif}.mchip small{font:600 11px "Alegreya Sans",sans-serif;color:#cdbb98!important;opacity:.9}
  .mchip.ok{border-color:#6aa84f99;box-shadow:inset 0 0 0 1px #6aa84f33}.mchip.no{border-color:#c0392b;background:#4a0e0a66}.mchip.no b{color:#ff9a8a}
  .stats td .mchips{justify-content:flex-end}.mrecipe{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px;margin:6px 0}.mrecipe .marrow{font:800 22px 'Alegreya Sans';color:#e9c873}.mgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:6px 0 12px}.mtile{display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 4px 8px;border-radius:12px;background:#00000040;border:1px solid #8a6a3a44;text-align:center}
  .mtile .mi{width:40px;height:40px}.mtile b{font:800 20px "Alegreya Sans";color:#f6ead0}.mtile small{font:600 12px "Alegreya Sans";color:#cdbb98}.mtile.zero{opacity:.4}
  .mi-credit{font:500 11px "Alegreya Sans";color:#9a8a6a;text-align:center;margin:8px 0 0}
  .item.sch-r0 .mchip{background:#2a170a14;color:#2a170a;border-color:#8a6a3a77}.item.sch-r0 .mchip small{color:#4a3520!important}.item.sch-r0 .mchip .mi{filter:drop-shadow(0 0 1px #000)}`;document.head.appendChild(st);
  /* potrzeba: kowadło, warsztat */
  kuNeed=function(n){return `<div class="mchips">${Object.entries(n).map(([m,c])=>matChip(m,trHave(m),c)).join('')}</div>`};
  /* skrzynia: zapasy jako kafelki w grupach */
  {const _r=shopRender;shopRender=function(note){_r(note);if(shopMode==='chest'&&shopTab==='inv'){const L=$('#shopList');const old=L.querySelector('.tr-mats');if(!old)return;
    const html=MAT_GRP.map(([t,ks])=>`<p class="lbl">${t}</p><div class="mgrid">${ks.map(m=>{const n=trHave(m);return `<div class="mtile${n?'':' zero'}">${matIco(m)}<b>${n}</b><small>${TR_MAT[m]}</small></div>`}).join('')}</div>`).join('');
    const lbl=old.previousElementSibling;if(lbl&&lbl.classList.contains('lbl'))lbl.remove();old.outerHTML=html;L.insertAdjacentHTML('beforeend',MI_CREDIT)}}}
  /* zwykła wyprawa: łup z ikonami */
  {const _s=trSheet;trSheet=function(k){_s(k);const p=TR_PLACES[k];if(p.opp||!p.loot)return;const tds=[...document.querySelectorAll('#trOv .sheet table.stats td')];
    const i=tds.findIndex(td=>td.textContent==='Łup');if(i>=0)tds[i+1].innerHTML=`<div class="mchips">${Object.entries(p.loot).map(([m,[a,b]])=>`<span class="mchip" title="${TR_MAT[m]}">${matIco(m)}<span><b>${a}–${b}</b><small>${TR_MAT[m]}</small></span></span>`).join('')}</div>`}}
  /* piece: wkładasz / dostaniesz / masz */
  {const _f=fgSheet;fgSheet=function(k){_f(k);const sh=$('#trOv .sheet');if(!sh)return;const r=FORGE[k],n=(typeof FG_N!=='undefined'&&FG_N[k])||1;
    const sum=sh.querySelectorAll('.fg-sum td');if(sum.length>=4){sum[1].innerHTML=matChips(r.in,n);sum[3].innerHTML=matChips(r.out,n)}
    {const el=[...sh.querySelectorAll('p,div,small')].find(x=>!x.children.length&&x.textContent.includes('→'));if(el)el.outerHTML=`<div class="mrecipe">${Object.entries(r.in).map(([m,c])=>matChip(m,c)).join('<span class="marrow">+</span>')}<span class="marrow">→</span>${Object.entries(r.out).map(([m,c])=>matChip(m,c)).join('')}</div>`}
    sh.querySelectorAll('.fg-have span').forEach(sp=>{const m=Object.keys(TR_MAT).find(x=>sp.textContent.startsWith(TR_MAT[x]+':'));if(m&&!sp.querySelector('.mi'))sp.insertAdjacentHTML('afterbegin',matIco(m))});
    const rg=sh.querySelector('.fg-range');if(rg){const f=rg.oninput;rg.oninput=()=>{f&&f();const nn=FG_N[k]||1;const td=sh.querySelectorAll('.fg-sum td');td[1].innerHTML=matChips(r.in,nn);td[3].innerHTML=matChips(r.out,nn)}}}}
  /* schematy kości: koszt jako ikony */
  {const _ss=schSheet;schSheet=function(){_ss();document.querySelectorAll('#trOv .tr-list .item small').forEach(sm=>{if(!sm.textContent.startsWith('Koszt:'))return;const b=sm.closest('.item').querySelector('b');
    const k=Object.keys(SCHEM).find(x=>SCHEM[x].name===b.textContent);if(k)sm.outerHTML=matChips(SCHEM[k].need)})}}
}
