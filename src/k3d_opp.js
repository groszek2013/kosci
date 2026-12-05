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

/* wygląd plansz i stołów ze schematów (proceduralnie, bez filtrów canvas – działa też na Safari) */
/* szum: kilka oktaw losowych pikseli powiększonych z wygładzaniem; zwraca canvas w odcieniach szarości */
function lkNoise(W,H,seed,cells,oct,a0){const R=rng(seed),c=cvs(W,H,g=>{g.fillStyle='#808080';g.fillRect(0,0,W,H);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  for(let o=0;o<oct;o++){const n=Math.max(2,Math.round(cells*Math.pow(2,o))),m=Math.max(2,Math.round(n*H/W)),s=cvs(n,m,h=>{const d=h.createImageData(n,m);for(let i=0;i<n*m;i++){const v=R()*255|0;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=255}h.putImageData(d,0,0)});
    g.globalAlpha=(a0||.6)/Math.pow(1.7,o);g.drawImage(s,0,0,W,H)}g.globalAlpha=1});return c}
/* nałóż szum jako jaśniej/ciemniej (overlay) z daną siłą */
function lkGrain(g,W,H,seed,cells,oct,alpha,mode){g.save();g.globalCompositeOperation=mode||'overlay';g.globalAlpha=alpha;g.drawImage(lkNoise(W,H,seed,cells,oct),0,0);g.restore()}
/* fazowana krawędź płyty: światło z lewej-góry */
function lkBevel(g,x,y,w,h,b,hi,lo){g.fillStyle=`rgba(255,255,255,${hi})`;g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.lineTo(x+w-b,y+b);g.lineTo(x+b,y+b);g.lineTo(x+b,y+h-b);g.lineTo(x,y+h);g.closePath();g.fill();
  g.fillStyle=`rgba(0,0,0,${lo})`;g.beginPath();g.moveTo(x+w,y);g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.lineTo(x+b,y+h-b);g.lineTo(x+w-b,y+h-b);g.lineTo(x+w-b,y+b);g.closePath();g.fill()}
/* nit / ćwiek z połyskiem */
function lkRivet(g,x,y,r,col){g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.arc(x+r*.25,y+r*.35,r*1.1,0,7);g.fill();const rg=g.createRadialGradient(x-r*.4,y-r*.45,r*.1,x,y,r);rg.addColorStop(0,col[0]);rg.addColorStop(.55,col[1]);rg.addColorStop(1,col[2]);g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
const LK_IRON=['#d6d6dc','#5a5a62','#1c1c20'],LK_GOLD=['#fff2b0','#c9962e','#5a3a08'],LK_BONE=['#fffaf0','#e6d8b8','#9c8a64'];
/* metalowa listwa (okucie) z cieniowaniem, rdzą i nitami */
function lkStrap(g,x,y,w,h,seed,rivStep){const R=rng(seed);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x,y+h*.12,w,h+h*.18);
  const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#77777f');gr.addColorStop(.18,'#4a4a52');gr.addColorStop(.8,'#2c2c32');gr.addColorStop(1,'#151518');g.fillStyle=gr;g.fillRect(x,y,w,h);
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let i=0;i<w/40;i++){const cx=x+R()*w,cy=y+R()*h,r=h*(.3+R()*.9),rg=g.createRadialGradient(cx,cy,0,cx,cy,r);rg.addColorStop(0,`rgba(120,52,18,${.3+R()*.35})`);rg.addColorStop(1,'rgba(120,52,18,0)');g.fillStyle=rg;g.fillRect(cx-r,cy-r,2*r,2*r)}
  for(let i=0;i<w*h/30;i++){g.fillStyle=R()<.5?'rgba(0,0,0,.25)':'rgba(255,255,255,.08)';g.fillRect(x+R()*w,y+R()*h,1+R()*2,1)}g.restore();
  g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x,y,w,2);if(rivStep)for(let rx=x+rivStep/2;rx<x+w;rx+=rivStep)lkRivet(g,rx,y+h/2,h*.2,LK_IRON)}
/* liść wawrzynu */
function lkLeaf(g,x,y,a,L,Wd,c1,c2){g.save();g.translate(x,y);g.rotate(a);const gr=g.createLinearGradient(0,-Wd,0,Wd);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;
  g.beginPath();g.moveTo(-L/2,0);g.quadraticCurveTo(0,-Wd*1.6,L/2,0);g.quadraticCurveTo(0,Wd*1.6,-L/2,0);g.fill();g.strokeStyle='rgba(70,40,5,.6)';g.lineWidth=1.4;g.beginPath();g.moveTo(-L/2,0);g.lineTo(L/2*.9,0);g.stroke();g.restore()}
/* plamy łuszczącej się farby: szum progowany na maskę */
function lkPaint(W,H,seed,col,cut){const n=lkNoise(W,H,seed,6,4,.75),d=n.getContext('2d').getImageData(0,0,W,H),c=cvs(W,H,()=>{}),g=c.getContext('2d'),o=g.createImageData(W,H),rgb=col.match(/\w\w/g).map(h=>parseInt(h,16));
  for(let i=0;i<W*H;i++){const v=d.data[i*4];const a=v>cut?Math.min(1,(v-cut)/10):0;o.data[i*4]=rgb[0]+(v-128)*.2;o.data[i*4+1]=rgb[1]+(v-128)*.2;o.data[i*4+2]=rgb[2]+(v-128)*.2;o.data[i*4+3]=a*255}g.putImageData(o,0,0);return c}
/* ten sam podział desek co woodTex (pierwsze losowania z rng(seed)) */
function lkPlanks(n,seed,H){const R=rng(seed),hs=[];let t=0;for(let i=0;i<n;i++){const v=.75+R()*.5;hs.push(v);t+=v}let y=0;return hs.map(v=>{const a=y;y+=v/t*H;return [a,y]})}
const oWood=(o)=>woodTex(1024,1434,{planks:5,lv:9,seed:11,knots:true,nails:true,gap:2.6,lw:1.6,blot:9,scratch:22,seam:5,...o});
const vign=(g,W,H,a,col)=>{const vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.2,W/2,H/2,Math.max(W,H)*.65);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,col||`rgba(0,0,0,${a})`);g.fillStyle=vg;g.fillRect(0,0,W,H)};

const BOARD_NEW={
  /* czarny dąb z bagna: prawie czarne drewno z szaro-srebrnym połyskiem słojów */
  sb_bagdab:{rail:{h:30,s:16,l:11},metal:[0x8a8f96,.7],groove:'#1d3024',paint:()=>{const W=1024,H=1434,c=oWood({h:32,s:14,l:16,lv:5,scratch:30,blot:14,seed:23}),g=c.getContext('2d');
    lkGrain(g,W,H,71,3,4,.35);g.save();g.globalCompositeOperation='screen';const R=rng(5);for(let i=0;i<260;i++){const y=R()*H;g.strokeStyle=`rgba(150,165,180,${.03+R()*.06})`;g.lineWidth=1+R()*2;g.beginPath();g.moveTo(0,y);for(let x=0;x<=W;x+=32)g.lineTo(x,y+Math.sin(x*.006+i)*6);g.stroke()}g.restore();
    const sh=g.createLinearGradient(0,0,W,H);sh.addColorStop(0,'rgba(170,190,200,.10)');sh.addColorStop(.5,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=sh;g.fillRect(0,0,W,H);return c}},
  /* szlifowany kamień: trzy płyty jasnego wapienia z miękkimi żyłkami i połyskiem */
  sb_kamien:{rail:{h:28,s:10,l:24},metal:[0xb4b4bc,.85],groove:'#2e3036',paint:()=>{const W=1024,H=1434,R=rng(41);return cvs(W,H,g=>{
    const ys=[0,470,955,H];for(let i=0;i<3;i++){const y0=ys[i],h=ys[i+1]-ys[i],slab=cvs(W,h,s=>{s.fillStyle=`hsl(${34+R()*8} ${10+R()*5}% ${70+R()*6}%)`;s.fillRect(0,0,W,h);lkGrain(s,W,h,90+i,4,5,.55);lkGrain(s,W,h,190+i,24,3,.25,'multiply');
      for(let v=0;v<5;v++){let x=R()*W,y=-20;const dx=(R()-.5)*.9;s.strokeStyle=`rgba(${110+R()*40},${100+R()*30},${90},${.12+R()*.18})`;s.lineCap='round';
        for(const lw of [9,3,1]){s.lineWidth=lw*(.6+R()*.8);s.globalAlpha=lw>5?.25:lw>2?.5:.9;let xx=x,yy=y;s.beginPath();s.moveTo(xx,yy);const R2=rng(v*13+i);while(yy<h+20){xx+=(R2()-.5)*36+dx*24;yy+=14+R2()*18;s.lineTo(xx,yy)}s.stroke()}s.globalAlpha=1}
      for(let k=0;k<40;k++){s.fillStyle=`rgba(90,80,70,${.15+R()*.2})`;s.beginPath();s.arc(R()*W,R()*h,1+R()*2.5,0,7);s.fill()}
      const gl=s.createLinearGradient(0,0,W,h);gl.addColorStop(0,'rgba(255,255,255,.22)');gl.addColorStop(.35,'rgba(255,255,255,0)');gl.addColorStop(.7,'rgba(255,255,255,.06)');gl.addColorStop(1,'rgba(0,0,0,.12)');s.fillStyle=gl;s.fillRect(0,0,W,h)});
      g.drawImage(slab,0,y0);lkBevel(g,0,y0,W,h,7,.35,.35)}
    g.fillStyle='rgba(30,26,22,.85)';for(const y of [470,955])g.fillRect(0,y-2,W,4);vign(g,W,H,.25)})}},
  /* orzech inkrustowany kością: obwódka z dwóch pasków kości, rozetki w narożach i róża wiatrów pośrodku */
  sb_inkrust:{rail:{h:20,s:40,l:12},metal:[0xd9b45a,.9],groove:'#3a1a0c',paint:()=>{const W=1024,H=1434,c=oWood({h:20,s:40,l:16,nails:false,scratch:10}),g=c.getContext('2d');
    const inlay=(path,col)=>{g.save();g.translate(1.5,2);g.fillStyle='rgba(0,0,0,.45)';path();g.fill();g.restore();const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,col[0]);gr.addColorStop(.5,col[1]);gr.addColorStop(1,col[2]);g.fillStyle=gr;path();g.fill()};
    const frame=(m,t)=>()=>{g.beginPath();g.rect(m,m,W-2*m,H-2*m);g.rect(m+t,m+t,W-2*m-2*t,H-2*m-2*t);g.fill('evenodd')};
    for(const [m,t] of [[54,12],[86,5]]){const f=frame(m,t);g.save();g.translate(1.5,2);g.fillStyle='rgba(0,0,0,.45)';f();g.restore();const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#f6eedc');gr.addColorStop(.5,'#e2d3b0');gr.addColorStop(1,'#c9b78e');g.fillStyle=gr;f()}
    const star=(cx,cy,r,n,c1,c2)=>{for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2-Math.PI/2,a2=a+Math.PI/n,ri=r*.38;inlay(()=>{g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*r*(i%2?.62:1),cy+Math.sin(a)*r*(i%2?.62:1));g.lineTo(cx+Math.cos((a+a2)/2)*ri,cy+Math.sin((a+a2)/2)*ri);g.closePath()},i%2?['#3a2414','#2a180c','#1a0e06']:LK_BONE)}
      for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2-Math.PI/2,a0=a-Math.PI/n;inlay(()=>{g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*r*(i%2?.62:1),cy+Math.sin(a)*r*(i%2?.62:1));g.lineTo(cx+Math.cos((a+a0)/2)*r*.38,cy+Math.sin((a+a0)/2)*r*.38);g.closePath()},i%2?['#d8c8a2','#bfae86','#9c8a64']:['#2a180c','#1e1008','#120804'])}
      inlay(()=>{g.beginPath();g.arc(cx,cy,r*.1,0,7)},LK_GOLD)};
    star(W/2,H/2,250,8);g.strokeStyle='#e8dbbb';g.lineWidth=5;g.beginPath();g.arc(W/2,H/2,280,0,7);g.stroke();g.lineWidth=2;g.beginPath();g.arc(W/2,H/2,296,0,7);g.stroke();
    for(const [x,y] of [[150,150],[W-150,150],[150,H-150],[W-150,H-150]])star(x,y,46,4);
    const gl=g.createLinearGradient(0,0,W,H);gl.addColorStop(0,'rgba(255,230,190,.10)');gl.addColorStop(.5,'rgba(0,0,0,0)');gl.addColorStop(1,'rgba(0,0,0,.2)');g.fillStyle=gl;g.fillRect(0,0,W,H);return c}},
  /* zbójecka: porysowane nożami deski spięte dwiema zardzewiałymi sztabami, wyryte kreski */
  sb_zboj:{rail:{h:24,s:26,l:15},metal:[0x5a5a60,.6],groove:'#2a1a10',paint:()=>{const W=1024,H=1434,c=oWood({h:26,s:30,l:22,scratch:90,blot:16,lv:14,seed:17}),g=c.getContext('2d'),R=rng(9);
    for(let i=0;i<70;i++){const x=R()*W,y=R()*H,l=20+R()*70,a=(R()-.5)*1.4+(R()<.5?0:Math.PI/2);g.strokeStyle='rgba(15,7,2,.55)';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();g.strokeStyle='rgba(255,215,160,.12)';g.lineWidth=1;g.beginPath();g.moveTo(x+1,y+2);g.lineTo(x+1+Math.cos(a)*l,y+2+Math.sin(a)*l);g.stroke()}
    const tally=(x,y,n)=>{for(let i=0;i<n;i++){const xx=x+i*18;g.strokeStyle='rgba(12,6,2,.7)';g.lineWidth=4;g.beginPath();g.moveTo(xx,y);g.lineTo(xx+3,y+60);g.stroke()}g.beginPath();g.moveTo(x-10,y+40);g.lineTo(x+n*18,y+14);g.stroke()};tally(640,560,4);tally(260,900,4);tally(360,900,3);
    for(let i=0;i<5;i++){const x=R()*W,y=R()*H,r=30+R()*40,rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(40,10,4,.35)');rg.addColorStop(1,'rgba(40,10,4,0)');g.fillStyle=rg;g.fillRect(x-r,y-r,2*r,2*r)}
    lkStrap(g,0,250,W,70,3,128);lkStrap(g,0,1110,W,70,4,128);vign(g,W,H,.3);return c}},
  /* klasztorna: dębowa skrzynia z wpuszczoną bordową skórą, złocone tłoczenia, krzyż pośrodku */
  sb_klasztor:{rail:{h:22,s:40,l:14},metal:[0xe6c060,.95],groove:'#5a1418',paint:()=>{const W=1024,H=1434,c=oWood({h:26,s:36,l:20,nails:false,seed:29}),g=c.getContext('2d'),m=78;
    const lw=W-2*m,lh=H-2*m,leather=cvs(lw,lh,s=>{s.fillStyle='#5e1a18';s.fillRect(0,0,lw,lh);lkGrain(s,lw,lh,61,10,5,.5);lkGrain(s,lw,lh,62,60,2,.3,'multiply');vign(s,lw,lh,.45)});
    g.fillStyle='rgba(0,0,0,.6)';g.fillRect(m-6,m-6,lw+12,lh+12);g.drawImage(leather,m,m);lkBevel(g,m-6,m-6,lw+12,lh+12,6,.0,.0);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(m,m,lw,8);g.fillRect(m,m,8,lh);
    const gold=(w)=>{const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#f6dc8a');gr.addColorStop(.5,'#c08a2a');gr.addColorStop(1,'#e8c25a');g.strokeStyle=gr;g.fillStyle=gr;g.lineWidth=w};
    gold(6);g.strokeRect(m+40,m+40,lw-80,lh-80);gold(2);g.strokeRect(m+56,m+56,lw-112,lh-112);
    g.save();g.setLineDash([3,9]);gold(3);g.strokeRect(m+24,m+24,lw-48,lh-48);g.restore();
    const fleur=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);gold(3);for(const s of [1,-1]){g.beginPath();g.moveTo(0,0);g.bezierCurveTo(s*30,-10,s*40,-50,s*12,-60);g.stroke()}g.beginPath();g.moveTo(0,0);g.lineTo(0,-70);g.stroke();g.beginPath();g.arc(0,-74,6,0,7);g.fill();g.restore()};
    for(const [x,y,a] of [[m+40,m+40,-Math.PI/4*3],[W-m-40,m+40,Math.PI/4*3],[m+40,H-m-40,-Math.PI/4],[W-m-40,H-m-40,Math.PI/4]])fleur(x,y,a+Math.PI);
    const cx=W/2,cy=H/2;gold(5);g.beginPath();g.arc(cx,cy,150,0,7);g.stroke();gold(2);g.beginPath();g.arc(cx,cy,166,0,7);g.stroke();
    for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]){g.beginPath();g.arc(cx+dx*62,cy+dy*62,58,0,7);g.stroke()}
    gold(1);g.beginPath();g.moveTo(cx-16,cy-110);g.lineTo(cx+16,cy-110);g.lineTo(cx+16,cy-16);g.lineTo(cx+110,cy-16);g.lineTo(cx+110,cy+16);g.lineTo(cx+16,cy+16);g.lineTo(cx+16,cy+110);g.lineTo(cx-16,cy+110);g.lineTo(cx-16,cy+16);g.lineTo(cx-110,cy+16);g.lineTo(cx-110,cy-16);g.lineTo(cx-16,cy-16);g.closePath();g.fill();
    for(const [x,y] of [[m,m],[W-m,m],[m,H-m],[W-m,H-m]]){g.fillStyle='#2a2010';g.fillRect(x-30,y-30,60,60);const gr=g.createLinearGradient(x-30,y-30,x+30,y+30);gr.addColorStop(0,'#f6dc8a');gr.addColorStop(1,'#8a5a14');g.fillStyle=gr;g.fillRect(x-27,y-27,54,54);lkRivet(g,x,y,8,LK_GOLD)}return c}},
  /* plansza zwycięzcy: granatowy aksamit, złoty haftowany wieniec laurowy z gwiazdą */
  sb_zwyc:{feltFloor:1,rail:{h:16,s:40,l:11},metal:[0xe6c060,.95],groove:'#14204a',paint:()=>{const W=1024,H=1434,c=cvs(W,H,s=>{s.fillStyle='#16255a';s.fillRect(0,0,W,H);lkGrain(s,W,H,33,8,5,.35);lkGrain(s,W,H,34,200,2,.25)}),g=c.getContext('2d');
    const sh=g.createRadialGradient(W*.42,H*.4,40,W/2,H/2,H*.7);sh.addColorStop(0,'rgba(120,150,230,.22)');sh.addColorStop(.6,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=sh;g.fillRect(0,0,W,H);
    const gold=w=>{const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#f8e08e');gr.addColorStop(.5,'#c9962e');gr.addColorStop(1,'#efcd6a');g.strokeStyle=gr;g.fillStyle=gr;g.lineWidth=w};
    gold(8);g.strokeRect(60,60,W-120,H-120);gold(3);g.strokeRect(84,84,W-168,H-168);for(let x=110;x<W-100;x+=34){g.beginPath();g.arc(x,72,3,0,7);g.arc(x,H-72,3,0,7);g.fill()}for(let y=110;y<H-100;y+=34){g.beginPath();g.arc(72,y,3,0,7);g.arc(W-72,y,3,0,7);g.fill()}
    const cx=W/2,cy=H/2+20,r=230;for(const s of [1,-1]){gold(7);g.beginPath();g.arc(cx,cy,r,Math.PI/2+s*.18,Math.PI/2+s*2.75,s<0);g.stroke();
      for(let i=0;i<17;i++){const a=Math.PI/2+s*(.3+i*.145),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r,t=a+s*Math.PI/2;
        for(const o of [-1,1]){const aa=t+o*s*.55,L=58-i*1.2;lkLeaf(g,x+Math.cos(aa)*L*.45,y+Math.sin(aa)*L*.45,aa,L,10,'#fbe7a0','#a87418')}}}
    gold(4);g.beginPath();g.moveTo(cx-40,cy+r+8);g.quadraticCurveTo(cx,cy+r-20,cx+40,cy+r+8);g.stroke();g.beginPath();g.moveTo(cx-10,cy+r);g.lineTo(cx-50,cy+r+60);g.moveTo(cx+10,cy+r);g.lineTo(cx+50,cy+r+60);g.stroke();
    const star=(x,y,R1)=>{g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?R1*.42:R1;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.closePath();g.fillStyle='rgba(0,0,0,.4)';g.save();g.translate(3,4);g.fill();g.restore();const gr=g.createRadialGradient(x-R1*.3,y-R1*.3,2,x,y,R1);gr.addColorStop(0,'#fff6c8');gr.addColorStop(1,'#b8821e');g.fillStyle=gr;g.fill()};
    star(cx,cy-20,92);return c}}};

/* stoły (blat kafelkowany po całej podłodze, więc tylko materiał, bez dużych motywów) */
const oTWood=(o)=>woodTex(1024,512,{planks:4,lv:12,hv:10,sv:16,seed:31,knots:true,nails:false,gap:2.4,lw:1.4,blot:10,scratch:40,seam:6,stains:0,wax:0,...o});
const TABLE_NEW={
  /* deski starej łodzi: wypłowiałe szare drewno, resztki niebieskiej farby, smoła w szparach */
  st_rybacki:{wood:1,paint:()=>{const W=1024,H=512,c=oTWood({h:30,s:10,l:40,lv:14,scratch:120,seam:9,seed:43}),g=c.getContext('2d');lkGrain(g,W,H,5,6,4,.35);
    g.globalAlpha=.42;g.drawImage(lkPaint(W,H,7,'4c6a7c',162),0,0);g.globalAlpha=.3;g.drawImage(lkPaint(W,H,8,'a8b8bc',172),0,0);g.globalAlpha=1;
    g.fillStyle='rgba(8,6,4,.9)';for(const [a] of lkPlanks(4,43,H).slice(1)){g.fillRect(0,a-5,W,10);const R=rng(a|0);for(let x=0;x<W;x+=6+R()*14){g.beginPath();g.ellipse(x,a+(R()-.5)*4,4+R()*8,3+R()*4,0,0,7);g.fill()}}return rot(c)}},
  /* jasne drewno natarte woskiem: ciepły miodowy kolor, połysk, kilka bursztynowych zacieków */
  st_pszczel:{wood:1,paint:()=>{const W=1024,H=512,c=oTWood({h:34,s:42,l:50,lv:8,scratch:16,blot:4,seed:51,wax:5}),g=c.getContext('2d'),R=rng(52);
    for(let i=0;i<4;i++){const x=R()*W,y=R()*H,r=10+R()*18;const rg=g.createRadialGradient(x-r*.3,y-r*.3,1,x,y,r);rg.addColorStop(0,'rgba(255,220,120,.55)');rg.addColorStop(.7,'rgba(200,120,20,.45)');rg.addColorStop(1,'rgba(150,80,10,0)');g.fillStyle=rg;g.beginPath();g.ellipse(x,y,r*1.6,r,R()*3,0,7);g.fill()}
    g.save();g.globalCompositeOperation='screen';for(let i=0;i<3;i++){const y=R()*H,gr=g.createLinearGradient(0,y-40,0,y+40);gr.addColorStop(0,'rgba(255,240,200,0)');gr.addColorStop(.5,'rgba(255,240,200,.12)');gr.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=gr;g.fillRect(0,y-40,W,80)}g.restore();return rot(c)}},
  /* klepki beczek: wąskie deski w różnych odcieniach, spięte żelazną obręczą z nitami */
  st_beczki:{wood:1,paint:()=>{const W=1024,H=512,c=oTWood({planks:7,h:24,s:44,l:25,lv:16,hv:8,seam:5,scratch:30,seed:61}),g=c.getContext('2d');lkGrain(g,W,H,9,8,3,.3);
    for(const [a,b] of lkPlanks(7,61,H)){const gr=g.createLinearGradient(0,a,0,b);gr.addColorStop(0,'rgba(0,0,0,.25)');gr.addColorStop(.5,'rgba(255,220,170,.06)');gr.addColorStop(1,'rgba(0,0,0,.3)');g.fillStyle=gr;g.fillRect(0,a,W,b-a)}
    return rot(c)}},
  /* deski z tarcz: każda deska w innym wypłowiałym kolorze, odpryski farby i nacięcia od ostrzy */
  st_tarcze:{wood:1,paint:()=>{const W=1024,H=512,c=oTWood({h:24,s:34,l:24,seam:7,seed:71,scratch:60}),g=c.getContext('2d'),R=rng(72),cols=['6e2a24','2e4560','9c7a3a','364e36'];
    lkPlanks(4,71,H).forEach(([a,b],i)=>{g.save();g.beginPath();g.rect(0,a+3,W,b-a-6);g.clip();g.globalAlpha=.42;g.drawImage(lkPaint(W,H,80+i,cols[i],150),0,0);g.restore()});
    g.globalAlpha=1;for(let i=0;i<26;i++){const x=R()*W,y=R()*H,l=18+R()*40,a=(R()-.5)*1.2;g.strokeStyle='rgba(10,5,2,.7)';g.lineWidth=2.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();g.strokeStyle='rgba(255,230,190,.25)';g.lineWidth=1;g.beginPath();g.moveTo(x,y+2);g.lineTo(x+Math.cos(a)*l,y+2+Math.sin(a)*l);g.stroke()}
    for(const [a,b] of lkPlanks(4,71,H))for(const x of [W*.25,W*.75])lkRivet(g,x,(a+b)/2,9,LK_IRON);lkGrain(g,W,H,73,6,3,.25);return rot(c)}},
  /* omszałe płyty z zamkowej sali: nieregularne kamienie, faza, mech w spoinach */
  st_ruiny:{stone:true,paint:()=>{const S=512,R=rng(31);return cvs(S,S,g=>{g.fillStyle='#1c1e18';g.fillRect(0,0,S,S);
    const moss=lkNoise(S,S,35,5,4,.8),stoneN=lkNoise(S,S,36,10,5,.6),rows=[0,140,268,400,S];
    for(let r=0;r<4;r++){const y0=rows[r],h=rows[r+1]-y0;let x=R()*120;const x0=x;while(x<x0+S){const w=Math.min(110+R()*120,x0+S-x);for(const ox of [-S,0]){const X=x+ox+4,Y=y0+4,ww=w-8,hh=h-8;
        g.save();g.beginPath();g.rect(X,Y,ww,hh);g.clip();g.fillStyle=`hsl(${50+R()*30} ${5+R()*6}% ${22+R()*10}%)`;g.fillRect(X,Y,ww,hh);g.globalCompositeOperation='overlay';g.globalAlpha=.6;g.drawImage(stoneN,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
        const vg=g.createLinearGradient(X,Y,X+ww,Y+hh);vg.addColorStop(0,'rgba(255,255,255,.06)');vg.addColorStop(1,'rgba(0,0,0,.18)');g.fillStyle=vg;g.fillRect(X,Y,ww,hh);g.restore();lkBevel(g,X,Y,ww,hh,4,.16,.45)}x+=w}}
    const mc=cvs(S,S,m=>{m.drawImage(moss,0,0);const d=m.getImageData(0,0,S,S);for(let i=0;i<S*S;i++){const v=d.data[i*4];d.data[i*4]=52+v*.12;d.data[i*4+1]=64+v*.16;d.data[i*4+2]=30;d.data[i*4+3]=v>150?Math.min(200,(v-150)*5):0}m.putImageData(d,0,0)});
    g.globalAlpha=.7;g.drawImage(mc,0,0);g.globalAlpha=1;for(let i=0;i<6;i++){g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=1.2;g.beginPath();let x=R()*S,y=R()*S;g.moveTo(x,y);for(let j=0;j<5;j++){x+=(R()-.5)*40;y+=(R()-.5)*40;g.lineTo(x,y)}g.stroke()}})}},
  /* ciemny łupek w płytach przecięty cienkimi, połyskującymi żyłkami srebra */
  st_srebro:{stone:true,paint:()=>{const S=512,R=rng(57);return cvs(S,S,g=>{g.fillStyle='#202228';g.fillRect(0,0,S,S);lkGrain(g,S,S,58,6,5,.55);lkGrain(g,S,S,59,60,2,.3);
    for(const [x,y,w,h] of [[0,0,S,S/2],[0,S/2,S/2,S/2],[S/2,S/2,S/2,S/2]])lkBevel(g,x,y,w,h,3,.1,.5);
    const vein=(pts,w)=>{for(const ox of [-S,0,S])for(const oy of [-S,0,S]){g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(a+ox,b+oy):g.moveTo(a+ox,b+oy));
      g.strokeStyle='rgba(150,160,175,.07)';g.lineWidth=w*5;g.stroke();g.strokeStyle='rgba(185,192,205,.22)';g.lineWidth=w*1.4;g.stroke();g.strokeStyle='rgba(235,240,248,.45)';g.lineWidth=w*.5;g.stroke()}};
    for(let v=0;v<2;v++){let x=R()*S,y=0;const pts=[[x,y]],dx=(R()-.5)*1.2;while(y<S){x+=(R()-.5)*9+dx*6;y+=5+R()*6;pts.push([x,y]);if(R()<.05){const br=[[x,y]];let bx=x,by=y;for(let k=0;k<8;k++){bx+=(R()-.3)*9;by+=4+R()*5;br.push([bx,by])}vein(br,.6)}}vein(pts,1.6)}
    for(let i=0;i<70;i++){g.fillStyle=`rgba(255,255,255,${.4+R()*.5})`;g.fillRect(R()*S,R()*S,1.5,1.5)}})}}};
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
