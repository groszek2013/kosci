/* ================= PRZECIWNICY NA SZLAKU, RARYTASY, PLANSZE I STOŁY ZE SCHEMATÓW =================
   Na razie tylko w wersji testowej (test/index.html, window.KTEST). Opis: dokument projektowy „schematy, przeciwnicy i przepisy”. */
var KTEST=!!window.KTEST,OTQ=KTEST?0:1; /* mnożnik czasu: w teście 0 = wszystko od razu */
if(KTEST)window.__trShift=window.__trShift||0;
if(KTEST)try{window.__realSily=localStorage.getItem('kosci-test-realsily')==='1'}catch(e){} /* TEST: „prawdziwe Siły” (odnawianie i koszt jak w grze) */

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
var OPP_PITY=15,OPP_RARE=150,OPP_RPITY=5; /* rarytas pewny najpóźniej przy 5. wygranej w danym miejscu */ /* schemat najpóźniej po 15 wygranych z danym przeciwnikiem; rarytas 15% (na 1000) */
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
  't:beczki':{name:'Wielka beczka',r:1,need:{drewno:12,zelazo:4,zloto:1},desc:'Plansza stoi na wieku ogromnej beczki spiętej żelaznymi obręczami.'},
  't:tarcze':{name:'Wielka tarcza',r:1,need:{drewno:8,zelazo:6,dymask:1},desc:'Plansza leży na ogromnej malowanej tarczy z pola bitwy.'},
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
  sb_bagdab:{deco:'bagdab',rail:{h:30,s:16,l:11},metal:[0x8a8f96,.7],groove:'#1d3024',paint:()=>{const W=1024,H=1434,c=oWood({h:32,s:14,l:16,lv:5,scratch:30,blot:14,seed:23}),g=c.getContext('2d');
    lkGrain(g,W,H,71,3,4,.35);g.save();g.globalCompositeOperation='screen';const R=rng(5);for(let i=0;i<260;i++){const y=R()*H;g.strokeStyle=`rgba(150,165,180,${.03+R()*.06})`;g.lineWidth=1+R()*2;g.beginPath();g.moveTo(0,y);for(let x=0;x<=W;x+=32)g.lineTo(x,y+Math.sin(x*.006+i)*6);g.stroke()}g.restore();
    const sh=g.createLinearGradient(0,0,W,H);sh.addColorStop(0,'rgba(170,190,200,.10)');sh.addColorStop(.5,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=sh;g.fillRect(0,0,W,H);return c}},
  /* szlifowany kamień: trzy płyty jasnego wapienia z miękkimi żyłkami i połyskiem */
  sb_kamien:{deco:'kamien',railC:(W,H)=>cvs(W,H,g=>{g.fillStyle='#a8a298';g.fillRect(0,0,W,H);lkGrain(g,W,H,44,W/64,4,.6);g.fillStyle='rgba(0,0,0,.25)';for(let x=W/3;x<W;x+=W/3)g.fillRect(x,0,3,H);const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(255,255,255,.15)');gr.addColorStop(1,'rgba(0,0,0,.2)');g.fillStyle=gr;g.fillRect(0,0,W,H)}),rail:{h:28,s:10,l:24},metal:[0xb4b4bc,.85],groove:'#2e3036',paint:()=>{const W=1024,H=1434,R=rng(41);return cvs(W,H,g=>{
    const ys=[0,470,955,H];for(let i=0;i<3;i++){const y0=ys[i],h=ys[i+1]-ys[i],slab=cvs(W,h,s=>{s.fillStyle=`hsl(${34+R()*8} ${10+R()*5}% ${70+R()*6}%)`;s.fillRect(0,0,W,h);lkGrain(s,W,h,90+i,4,5,.55);lkGrain(s,W,h,190+i,24,3,.25,'multiply');
      for(let v=0;v<5;v++){let x=R()*W,y=-20;const dx=(R()-.5)*.9;s.strokeStyle=`rgba(${110+R()*40},${100+R()*30},${90},${.12+R()*.18})`;s.lineCap='round';
        for(const lw of [9,3,1]){s.lineWidth=lw*(.6+R()*.8);s.globalAlpha=lw>5?.25:lw>2?.5:.9;let xx=x,yy=y;s.beginPath();s.moveTo(xx,yy);const R2=rng(v*13+i);while(yy<h+20){xx+=(R2()-.5)*36+dx*24;yy+=14+R2()*18;s.lineTo(xx,yy)}s.stroke()}s.globalAlpha=1}
      for(let k=0;k<40;k++){s.fillStyle=`rgba(90,80,70,${.15+R()*.2})`;s.beginPath();s.arc(R()*W,R()*h,1+R()*2.5,0,7);s.fill()}
      const gl=s.createLinearGradient(0,0,W,h);gl.addColorStop(0,'rgba(255,255,255,.22)');gl.addColorStop(.35,'rgba(255,255,255,0)');gl.addColorStop(.7,'rgba(255,255,255,.06)');gl.addColorStop(1,'rgba(0,0,0,.12)');s.fillStyle=gl;s.fillRect(0,0,W,h)});
      g.drawImage(slab,0,y0);lkBevel(g,0,y0,W,h,7,.35,.35)}
    g.fillStyle='rgba(30,26,22,.85)';for(const y of [470,955])g.fillRect(0,y-2,W,4);vign(g,W,H,.25)})}},
  /* orzech inkrustowany kością: obwódka z dwóch pasków kości, rozetki w narożach i róża wiatrów pośrodku */
  sb_inkrust:{deco:'inkrust',rail:{h:20,s:40,l:12},metal:[0xd9b45a,.9],groove:'#3a1a0c',paint:()=>{const W=1024,H=1434,c=oWood({h:20,s:40,l:16,nails:false,scratch:10}),g=c.getContext('2d');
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
  sb_zboj:{deco:'zboj',rail:{h:24,s:26,l:15},metal:[0x5a5a60,.6],groove:'#2a1a10',paint:()=>{const W=1024,H=1434,c=oWood({h:26,s:30,l:22,scratch:90,blot:16,lv:14,seed:17}),g=c.getContext('2d'),R=rng(9);
    for(let i=0;i<70;i++){const x=R()*W,y=R()*H,l=20+R()*70,a=(R()-.5)*1.4+(R()<.5?0:Math.PI/2);g.strokeStyle='rgba(15,7,2,.55)';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();g.strokeStyle='rgba(255,215,160,.12)';g.lineWidth=1;g.beginPath();g.moveTo(x+1,y+2);g.lineTo(x+1+Math.cos(a)*l,y+2+Math.sin(a)*l);g.stroke()}
    const tally=(x,y,n)=>{for(let i=0;i<n;i++){const xx=x+i*18;g.strokeStyle='rgba(12,6,2,.7)';g.lineWidth=4;g.beginPath();g.moveTo(xx,y);g.lineTo(xx+3,y+60);g.stroke()}g.beginPath();g.moveTo(x-10,y+40);g.lineTo(x+n*18,y+14);g.stroke()};tally(640,560,4);tally(260,900,4);tally(360,900,3);
    for(let i=0;i<5;i++){const x=R()*W,y=R()*H,r=30+R()*40,rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(40,10,4,.35)');rg.addColorStop(1,'rgba(40,10,4,0)');g.fillStyle=rg;g.fillRect(x-r,y-r,2*r,2*r)}
    lkStrap(g,0,250,W,70,3,128);lkStrap(g,0,1110,W,70,4,128);vign(g,W,H,.3);return c}},
  /* klasztorna: dębowa skrzynia z wpuszczoną bordową skórą, złocone tłoczenia, krzyż pośrodku */
  sb_klasztor:{deco:'klasztor',rail:{h:22,s:40,l:14},metal:[0xe6c060,.95],groove:'#5a1418',paint:()=>{const W=1024,H=1434,c=oWood({h:26,s:36,l:20,nails:false,seed:29}),g=c.getContext('2d'),m=78;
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
  sb_zwyc:{deco:'zwyc',feltFloor:1,rail:{h:16,s:40,l:11},metal:[0xe6c060,.95],groove:'#14204a',paint:()=>{const W=1024,H=1434,c=cvs(W,H,s=>{s.fillStyle='#16255a';s.fillRect(0,0,W,H);lkGrain(s,W,H,33,8,5,.35);lkGrain(s,W,H,34,200,2,.25)}),g=c.getContext('2d');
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
  st_beczki:{prop:'barrel',paint:()=>propTopC('barrel',512)},
  st_tarcze:{prop:'shield',paint:()=>propTopC('shield',512)},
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
/* stoły bez widocznych łączeń: deski wzdłuż przenikają się z kopią przesuniętą o pół kafla, na brzegu kafla zwykła szpara między deskami */
function lkSeam(c,seam){const W=c.width,H=c.height,sh=cvs(W,H,g=>{g.drawImage(c,0,-H/2);g.drawImage(c,0,H/2)});
  const mid=cvs(W,H,g=>{g.drawImage(c,0,0);g.globalCompositeOperation='destination-in';const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.32,'rgba(0,0,0,1)');gr.addColorStop(.68,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H)});
  return cvs(W,H,g=>{g.drawImage(sh,0,0);g.drawImage(mid,0,0);g.fillStyle='rgba(6,3,1,.9)';g.fillRect(0,0,seam/2,H);g.fillRect(W-seam/2,0,seam/2,H);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(seam/2,0,seam*.8,H)})}
{const _tc2=tableC;tableC=function(tb){const c=_tc2(tb);return tb.wood&&!tb.prop?lkSeam(c,6):c}}

/* stół jako rekwizyt 3D: plansza stoi na wieku wielkiej beczki albo na wielkiej tarczy */
const PROP_R=12.8;
function propTopC(kind,S){S=S||2048;return cvs(S,S,g=>{const R=rng(kind==='barrel'?91:92),r=S/2;g.fillStyle='#0c0805';g.fillRect(0,0,S,S);g.save();g.beginPath();g.arc(r,r,r-2,0,7);g.clip();
  if(kind==='barrel'){g.drawImage(woodTex(S,S,{planks:7,h:26,s:40,l:30,lv:12,hv:6,seed:93,knots:true,nails:false,gap:2.4*S/1024,lw:1.6*S/1024,blot:14,scratch:50,seam:7*S/1024,stains:3,wax:0}),0,0);
    for(const [a,b] of lkPlanks(7,93,S)){const gr=g.createLinearGradient(0,a,0,b);gr.addColorStop(0,'rgba(0,0,0,.18)');gr.addColorStop(.5,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=gr;g.fillRect(0,a,S,b-a)}
    /* fazowany brzeg dna i wpust (kroz) */
    g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=S*.012;g.beginPath();g.arc(r,r,r*.955,0,7);g.stroke();g.strokeStyle='rgba(255,220,170,.10)';g.lineWidth=S*.004;g.beginPath();g.arc(r,r,r*.94,0,7);g.stroke();
    /* czop (szpunt) z boku i wypalony znak bednarza */
    const bx=r+r*.62,by=r-r*.55;g.fillStyle='#2a170a';g.beginPath();g.arc(bx,by,S*.028,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=S*.006;g.stroke();g.fillStyle='rgba(255,220,170,.12)';g.beginPath();g.arc(bx-S*.006,by-S*.006,S*.018,0,7);g.fill();
    g.strokeStyle='rgba(25,10,3,.55)';g.lineWidth=S*.007;g.beginPath();g.arc(r-r*.66,r+r*.5,S*.05,0,7);g.stroke();g.beginPath();g.moveTo(r-r*.66-S*.03,r+r*.5);g.lineTo(r-r*.66+S*.03,r+r*.5);g.moveTo(r-r*.66,r+r*.5-S*.03);g.lineTo(r-r*.66,r+r*.5+S*.03);g.stroke()}
  else{g.drawImage(woodTex(S,S,{planks:6,h:28,s:30,l:30,lv:10,seed:95,knots:true,nails:false,gap:2.4*S/1024,lw:1.6*S/1024,blot:10,scratch:40,seam:5*S/1024}),0,0);
    /* pole tarczy: czerwień i ochra na krzyż, wytarta i odpryśnięta farba */
    const red=lkPaint(S,S,96,'7e2420',58),och=lkPaint(S,S,97,'b88a34',58);
    for(const [q,im] of [[0,red],[1,och],[2,red],[3,och]]){g.save();g.beginPath();g.moveTo(r,r);g.arc(r,r,r,q*Math.PI/2-Math.PI/2,(q+1)*Math.PI/2-Math.PI/2);g.closePath();g.clip();g.globalAlpha=.9;g.drawImage(im,0,0);g.restore()}
    /* biały krzyż przez całą tarczę */
    g.save();g.globalAlpha=.85;const wc=lkPaint(S,S,98,'d8ccb0',62);g.beginPath();g.rect(r-S*.07,0,S*.14,S);g.rect(0,r-S*.07,S,S*.14);g.clip();g.drawImage(wc,0,0);g.restore();
    for(let i=0;i<40;i++){const x=R()*S,y=R()*S,l=S*(.02+R()*.05),a=R()*6;g.strokeStyle='rgba(10,5,2,.7)';g.lineWidth=S*.003;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();g.strokeStyle='rgba(255,230,190,.25)';g.lineWidth=S*.0012;g.beginPath();g.moveTo(x+2,y+3);g.lineTo(x+2+Math.cos(a)*l,y+3+Math.sin(a)*l);g.stroke()}
    /* skórzane obszycie przy krawędzi */
    g.strokeStyle='#3a2414';g.lineWidth=S*.035;g.beginPath();g.arc(r,r,r-S*.02,0,7);g.stroke();g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=S*.004;g.setLineDash([S*.008,S*.008]);g.beginPath();g.arc(r,r,r-S*.032,0,7);g.stroke();g.setLineDash([])}
  lkGrain(g,S,S,99,6,4,.25);const vg=g.createRadialGradient(r,r,r*.6,r,r,r);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=vg;g.fillRect(0,0,S,S);g.restore()})}
let propG=null;
function propSet(kind){if(propG){scene.remove(propG);propG.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material&&o.material.__own){if(o.material.map)o.material.map.dispose();o.material.dispose()}});propG=null}
  if(!kind){table.position.y=BASE;tableM.color.setHex(0xffffff);return}
  propG=new T.Group();scene.add(propG);const own=o=>{const m=std(o);m.__own=1;return m};const mk=(geo,mat,y,cast)=>{const m=new T.Mesh(geo,mat);m.position.y=y;m.castShadow=!!cast;m.receiveShadow=true;propG.add(m);return m};
  const topM=own({map:tex(propTopC(kind)),roughness:kind==='barrel'?.85:.7});const top=mk(new T.CircleGeometry(PROP_R,96),topM,BASE+.002);top.rotation.x=-Math.PI/2;
  if(kind==='barrel'){const D=26,pts=[];for(let i=0;i<=24;i++){const t=i/24,y=-t*D;pts.push(new T.Vector2(PROP_R+.35+Math.sin(t*Math.PI)*1.9,y))}
    const sv=tex(staveSideC(),[9,1]);const side=mk(new T.LatheGeometry(pts,96),own({map:sv,roughness:.8,side:T.DoubleSide}),BASE+.3);
    const chime=mk(new T.CylinderGeometry(PROP_R+.35,PROP_R+.35,.3,96,1,true),own({map:tex(staveSideC(),[9,.06]),roughness:.8,side:T.DoubleSide}),BASE+.15);
    mk(new T.RingGeometry(PROP_R-.02,PROP_R+.36,96),own({color:0x24160c,roughness:.9}),BASE+.3).rotation.x=-Math.PI/2;
    for(const t of [.04,.2,.8]){const y=-t*D,rr=PROP_R+.35+Math.sin(t*Math.PI)*1.9+.04;mk(new T.CylinderGeometry(rr,rr,1.1,96,1,true),ironM,BASE+.3+y,true)}
    table.position.y=BASE-D;tableM.color.setHex(0x5a5048)}
  else{const th=.7;mk(new T.CylinderGeometry(PROP_R,PROP_R+.1,th,96,1,true),own({map:tex(staveSideC(),[12,.1]),roughness:.8}),BASE-th/2);
    const rim=mk(new T.TorusGeometry(PROP_R+.05,.2,12,128),ironM,BASE-.05,true);rim.rotation.x=Math.PI/2;
    const rg=new T.SphereGeometry(.16,10,6);for(let i=0;i<36;i++){const a=i/36*Math.PI*2,m=mk(rg,ironM,BASE+.02,true);m.position.x=Math.cos(a)*(PROP_R-.55);m.position.z=Math.sin(a)*(PROP_R-.55);m.scale.y=.55}
    table.position.y=BASE-th;tableM.color.setHex(0xffffff)}}
function staveSideC(){return cvs(512,512,(g,w,h)=>{const R=rng(9),n=12;for(let i=0;i<n;i++){const x=i*w/n;g.fillStyle=`hsl(${25+R()*6} ${36+R()*10}% ${22+R()*9}%)`;g.fillRect(x,0,w/n+1,h);
  for(let k=0;k<30;k++){g.strokeStyle=`rgba(20,10,3,${.08+R()*.2})`;g.lineWidth=.6+R();const xx=x+R()*w/n;g.beginPath();g.moveTo(xx,0);g.lineTo(xx+(R()-.5)*6,h);g.stroke()}
  const gr=g.createLinearGradient(x,0,x+w/n,0);gr.addColorStop(0,'rgba(0,0,0,.35)');gr.addColorStop(.5,'rgba(255,220,170,.05)');gr.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=gr;g.fillRect(x,0,w/n,h);g.fillStyle='rgba(8,4,1,.9)';g.fillRect(x,0,2,h)}})}
{const _at=applyTable;applyTable=function(id){const prev=curTable;_at(id);if(prev===id)return;const tb=TABLES[id]||TABLES.tavern;
  if(tb.prop){swapMap(tableM,lkSeam(tableC(TABLES.tavern),6),[80/6,80/12]);tableM.roughness=.9}propSet(tb.prop||null)}}
/* własne okucia i rama każdej planszy ze schematu (zamiast wspólnych żelaznych okuć) */
const DECO_FIT=scene.children.filter(o=>o.material===ironM&&Math.abs(o.position.x)<=BW/2+.3&&Math.abs(o.position.z)<=BL/2+.3&&o.position.y>BASE-.01);
const DM={brass:std({color:0xc9a040,metalness:.9,roughness:.32}),gold:std({color:0xf0c860,metalness:1,roughness:.22,emissive:0x2a1a00,emissiveIntensity:.25}),iron:std({map:ironT,color:0x707078,metalness:.45,roughness:.7}),
  peg:std({color:0x24170c,roughness:.75}),bone:std({color:0xeadcbc,roughness:.45}),dark:std({color:0x140c06,roughness:.8})};
let decoG=null;
const SX=BW/2-SR/2,EZ=BL/2-ER/2,TOP=RH;
function decoSet(kind){if(decoG){scene.remove(decoG);decoG.traverse(o=>{if(o.geometry)o.geometry.dispose()});decoG=null}DECO_FIT.forEach(o=>o.visible=!kind);if(!kind)return;
  decoG=new T.Group();scene.add(decoG);
  const box=(w,h,d,m,x,y,z,ry)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;o.castShadow=true;o.receiveShadow=true;decoG.add(o);return o};
  const cyl=(r1,r2,h,seg,m,x,y,z)=>{const o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,seg),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;decoG.add(o);return o};
  const ball=(r,m,x,y,z,sy)=>{const o=new T.Mesh(new T.SphereGeometry(r,16,10),m);o.position.set(x,y,z);o.scale.y=sy||1;o.castShadow=true;decoG.add(o);return o};
  const corners=f=>{for(const sx of [-1,1])for(const sz of [-1,1])f(sx,sz,sx*(BW/2-SR/2),sz*(BL/2-ER/2))};
  if(kind==='bagdab'){/* bez metalu: ciemne drewniane kołki i jaśniejsze czopy na łączeniach narożników */
    corners((sx,sz,x,z)=>{box(SR*.96,.012,ER*.96,DM.dark,x,TOP+.006,z);for(const [dx,dz] of [[-.18,-.25],[.18,.25],[.18,-.25],[-.18,.25]])cyl(.07,.07,.03,12,DM.peg,x+dx,TOP+.01,z+dz)});
    for(const sx of [-1,1])for(let z=-5.5;z<=5.5;z+=2.2)cyl(.065,.065,.03,12,DM.peg,sx*SX,TOP+.01,z);
    for(const sz of [-1,1])for(const x of [-3.6,-2.9,2.9,3.6])cyl(.065,.065,.03,12,DM.peg,x,TOP+.01,sz*EZ)}
  if(kind==='kamien'){/* mosiężne narożniki w kształcie litery L zachodzące na bok, mosiężne guzy wzdłuż ram */
    corners((sx,sz,x,z)=>{const ox=sx*(BW/2-.55),oz=sz*(BL/2-.55);box(1.1,.04,.28,DM.brass,ox,TOP+.02,sz*(BL/2-.14));box(.28,.04,1.1,DM.brass,sx*(BW/2-.14),TOP+.02,oz);
      box(1.1,.6,.03,DM.brass,ox,TOP-.3,sz*(BL/2+.015));box(.03,.6,1.1,DM.brass,sx*(BW/2+.015),TOP-.3,oz);ball(.08,DM.brass,sx*(BW/2-.14),TOP+.05,sz*(BL/2-.14),.6)});
    for(const sx of [-1,1])for(let z=-4.5;z<=4.5;z+=1.5)ball(.07,DM.brass,sx*SX,TOP+.02,z,.55);
    for(const sz of [-1,1])for(const x of [-3.7,3.7])ball(.07,DM.brass,x,TOP+.02,sz*EZ,.55)}
  if(kind==='inkrust'){/* wpuszczony mosiężny pasek wzdłuż ram i rozetki z kością w narożnikach */
    for(const sx of [-1,1])box(.05,.012,BL-2.2,DM.brass,sx*SX,TOP+.006,0);
    for(const sz of [-1,1])for(const t of [-1,1])box((BW-2-GW)/2-.2,.012,.05,DM.brass,t*(GW/2+(BW-GW)/4-.25),TOP+.006,sz*EZ);
    corners((sx,sz,x,z)=>{cyl(.3,.3,.02,24,DM.brass,x,TOP+.01,z);cyl(.22,.22,.03,24,DM.bone,x,TOP+.015,z);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;ball(.04,DM.brass,x+Math.cos(a)*.15,TOP+.03,z+Math.sin(a)*.15,.5)}ball(.06,DM.brass,x,TOP+.035,z,.6)})}
  if(kind==='zboj'){/* ciężkie czarne żelazo: szerokie okucia przez całą ramę aż do stołu, kwadratowe gwoździe, kółka na końcach */
    corners((sx,sz,x,z)=>{box(1.3,.08,1.4,DM.iron,sx*(BW/2-.6),TOP+.04,sz*(BL/2-.65));box(.06,RT+.08,1.4,DM.iron,sx*(BW/2+.03),BASE+RT/2,sz*(BL/2-.65));box(1.3,RT+.08,.06,DM.iron,sx*(BW/2-.6),BASE+RT/2,sz*(BL/2+.03));
      for(const [dx,dz] of [[-.35,-.4],[.35,-.4],[-.35,.4],[.35,.4]])box(.16,.06,.16,DM.iron,sx*(BW/2-.6)+dx,TOP+.1,sz*(BL/2-.65)+dz,.3)});
    for(const sx of [-1,1])for(const z of [-3.2,3.2]){box(SR+.12,.07,.6,DM.iron,sx*SX,TOP+.035,z);box(.06,RT+.06,.6,DM.iron,sx*(BW/2+.03),BASE+RT/2,z);for(const dz of [-.18,.18])box(.14,.05,.14,DM.iron,sx*SX,TOP+.09,z+dz,.5)}
    for(const sz of [-1,1]){const r=new T.Mesh(new T.TorusGeometry(.32,.06,8,20),DM.iron);r.position.set(0,BASE+RT*.45,sz*(BL/2+.1));r.castShadow=true;decoG.add(r);box(.3,.24,.06,DM.iron,0,BASE+RT*.75,sz*(BL/2+.03))}}
  if(kind==='klasztor'){/* złocone trójkątne narożniki z guzem, złoty krzyżyk pośrodku każdej długiej ramy */
    corners((sx,sz,x,z)=>{cyl(.36,.36,.04,4,DM.gold,x,TOP+.02,z);cyl(.24,.24,.05,4,DM.dark,x,TOP+.03,z);ball(.1,DM.gold,x,TOP+.06,z,.7);for(const [dx,dz] of [[.3,0],[-.3,0],[0,.3],[0,-.3]])ball(.04,DM.gold,x+dx,TOP+.045,z+dz,.6)});
    for(const sx of [-1,1]){box(.09,.03,.9,DM.gold,sx*SX,TOP+.015,0);box(.5,.03,.09,DM.gold,sx*SX,TOP+.015,-.12);for(const z of [-4,4]){cyl(.13,.13,.03,6,DM.gold,sx*SX,TOP+.015,z)}}
    for(const sz of [-1,1])for(const x of [-3.7,3.7])cyl(.13,.13,.03,6,DM.gold,x,TOP+.015,sz*EZ)}
  if(kind==='zwyc'){/* złote słupki z kulami w narożnikach, złote listwy po zewnętrznych krawędziach, medaliony */
    corners((sx,sz,x,z)=>{cyl(.2,.24,.36,20,DM.gold,sx*(BW/2-.32),TOP+.18,sz*(BL/2-.4));ball(.2,DM.gold,sx*(BW/2-.32),TOP+.5,sz*(BL/2-.4))});
    for(const sx of [-1,1])box(.07,.06,BL-1.4,DM.gold,sx*(BW/2-.04),TOP+.03,0);
    for(const sz of [-1,1])box(BW-1.2,.06,.07,DM.gold,0,TOP+.03,sz*(BL/2-.04));
    for(const sx of [-1,1]){cyl(.26,.26,.04,28,DM.gold,sx*SX,TOP+.02,0);cyl(.18,.18,.05,5,std({color:0x1a2a6a,roughness:.5}),sx*SX,TOP+.03,0)}}}
{const _ab=applyBoard;applyBoard=function(id){const prev=curBoard;_ab(id);if(prev===id)return;const b=BOARDS[id]||BOARDS.oak;
  if(b.railC){swapMap(endM,b.railC(1024,160));swapMap(sideM,rot(b.railC(1400,128)))}decoSet(b.deco||null)}}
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
function oppGo(k,oid){const p=TR_PLACES[k],s=oppS();if(trExp()||s.duel||trSily()<p.sily||!trTimeOk())return;if(!KTEST||window.__realSily)trSetSily(trSily()-p.sily);const n=trNow();
  s.exp={p:k,t0:n,t1:n+p.min*60000,o:oid};saveGame();try{vibe(20)}catch(e){}trLabels();
  if(p.min<=0){s.duel={p:k,o:oid};delete s.exp;saveGame();trLabels()}oppSheet(k)}

/* ---------- partia z przeciwnikiem ---------- */
var OPPG=null;
{const _st=showStart;showStart=function(){const r=_st.apply(this,arguments);if(OPPG&&!(TOURN&&TOURN.opp))OPPG=null;return r}}
function oppPlay(k,oid){const o=oppFind(oid);if(!o)return;{const s=oppS();delete s.duel;saveGame()} /* wyjście z partii = przegrana */OPPG={pl:k,o};trHide();try{$('#trOv').classList.remove('show')}catch(e){}
  TOURN={opp:1,bot:o.name};PENDING.stake=0;startMode('ai');TOURN={opp:1,bot:o.name};if(S){S.diff=OPP_D[o.d].g;S.target=oppTarget(k)}
  try{applySetFor(1);applySetFor(0)}catch(e){}$('#c1 h3').textContent=o.name;
  msg(`${o.name} (${OPP_D[o.d].n}) gra do ${oppTarget(k)} pkt. Rzuć kośćmi.`)}
/* trudni: kości mistrzowskie i jedna kość więcej; w Ruinach partia do 2000 */
function oppTarget(k){return k==='ruiny'?2000:1500}
function oppDice(o){const hard=o.d==='hard'||o.d==='vhard',L=hard?o.dice.concat([o.dice[0]]):o.dice;return L.slice(0,6).map(d=>d+(hard?'_k2':'_k1'))}
{const _sf=setFor;setFor=function(p){if(MODE==='ai'&&p===1&&OPPG&&TOURN&&TOURN.opp){const L=oppDice(OPPG.o);return [0,1,2,3,4,5].map(i=>i<L.length?{style:L[i],w:SPECIAL[L[i]].w}:{style:'bone',w:UNI})}return _sf(p)}}
{const _go=tGameOver;tGameOver=function(p){if(TOURN&&TOURN.opp&&OPPG){oppOver(p===0);return true}return _go(p)}}
{const _bt=tBackToTourn;tBackToTourn=function(){if(OPPG){const k=OPPG.pl,n=OPPG.note||'';OPPG=null;showStart();trOpen();oppSheet(k,n);return}return _bt()}}
function oppOver(won){const s=oppS(),o=OPPG.o,k=OPPG.pl;delete s.duel;let txt;
  if(!won){txt=`${o.name} wygrał. Tym razem bez łupu.`}
  else{s.wins[o.id]=(s.wins[o.id]||0)+1;stat('oppWins');const got=oppLoot(k,o);txt='Łup: '+got.join(', ')+'.'}
  saveGame();OPPG.note=txt;$('#endP').textContent+=' '+txt;const b=$('#again');b.disabled=false;b.textContent='Wróć na szlak';try{walletRender()}catch(e){}}
function oppLoot(k,o){const s=oppS(),own=schOwned(),out=[],D=OPP_D[o.d],R=()=>Math.random()*1000;
  const gr=Math.round(D.gr*(.7+Math.random()*.6));SAVE.gr+=gr;stat('grEarned',gr);out.push(`sakiewka ${fmtGr(gr)}`);
  s.rpity=s.rpity||{};s.rpity[k]=(s.rpity[k]||0)+1;if(OPPT.rare||s.rpity[k]>=OPP_RPITY||R()<OPP_RARE){s.rpity[k]=0;trAdd(RARE[k],1);out.push(`rarytas: ${TR_MAT[RARE[k]]}`)}
  const left=o.drops.filter(d=>d[0]==='d'?!own[d.slice(2)]:!s.bsch[d]);
  if(left.length){s.pity[o.id]=(s.pity[o.id]||0)+1;
    if(OPPT.sure||s.pity[o.id]>=OPP_PITY||R()<D.ch){const d=left[Math.floor(Math.random()*left.length)];s.pity[o.id]=0;
      if(d[0]==='d'){own[d.slice(2)]=1;stat('schemFound');out.push(`SCHEMAT: ${SPECIAL[d.slice(2)].name} (wykujesz w Kuźni)`)}else{s.bsch[d]=1;out.push(`SCHEMAT: ${BT[d].name} (zrobisz w Warsztacie stolarza we wsi)`)}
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
  if(KTEST&&s.ws&&trNow()>=s.ws.t1){const k=s.ws.k,kind=btKind(k);SAVE.owned[kind]=SAVE.owned[kind]||{};SAVE.owned[kind][btId(k)]=1;s.bq=s.bq||{};s.bq[btId(k)]=Math.max(s.bq[btId(k)]||0,s.ws.q||0);delete s.ws;qualRefresh();saveGame();note=`Gotowe od razu: ${BT[k].name}. Leży w skrzyni, załóż ją tam.`}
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
  sh.querySelectorAll('[data-mk]').forEach(b=>b.onclick=()=>{const k=b.dataset.mk,v=BT[k];if(s.ws||!Object.entries(v.need).every(([m,c])=>trHave(m)>=c))return;for(const [m,c] of Object.entries(v.need))for(let i=0;i<c;i++)trTake(m);saveGame();o.classList.remove('show');
    wsGame(k,q=>{if(q<0){const main=v.need.kamien?'kamien':'drewno';for(const [m,c] of Object.entries(v.need))trAdd(m,m===main?Math.floor(c/2):c);saveGame();return wsSheet(`Nieudana robota. ${TR_MAT[main]||main}: ${v.need[main]-Math.floor(v.need[main]/2)} szt. poszło na odpad, reszta materiałów wróciła do zapasów.`)}
      const n=trNow();s.ws={k,q,t0:n,t1:n+BT_MIN[v.r]*OTQ*60000};saveGame();wsSheet(`${v.name}: ${WQ_N[q]} robota.`)})});
  sh.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='close')return o.classList.remove('show');
    if(a==='take'){if(!s.ws||trNow()<s.ws.t1)return;const k=s.ws.k,kind=btKind(k);SAVE.owned[kind]=SAVE.owned[kind]||{};SAVE.owned[kind][btId(k)]=1;s.bq=s.bq||{};s.bq[btId(k)]=Math.max(s.bq[btId(k)]||0,s.ws.q||0);delete s.ws;qualRefresh();stat('crafted');saveGame();try{coinSfx(4)}catch(e){}wsSheet(`Gotowe: ${BT[k].name}. Leży w skrzyni, załóż ją tam.`)}});
  o.classList.add('show')}

/* ---------- PANEL TESTOWY ---------- */
var OPPT={sure:KTEST,rare:KTEST}; /* w teście domyślnie pewny łup, wyłączysz w panelu */
if(KTEST){
  window.__k=src=>eval(src); /* tylko do testów automatycznych */
  for(const f of Object.values(FORGE)){f.base=0;f.per=0}
  /* zwykłe wyprawy: czas 0, łup od razu, narzędzia zawsze są */
  for(const p of Object.values(TR_PLACES))if(p.min)p.min=0;
  {const _g=trGo;trGo=function(k){const t=trS().tools;for(const x of Object.keys(TR_TOOLS))t[x]=Math.max(t[x]||0,10);if(!window.__realSily)trSetSily(TR_MAX);delete trS().exp;_g(k);if(trS().exp&&trS().exp.p===k){trS().exp.t1=trNow();trClaim()}}}
  /* piece: wynik od razu, bez odbierania */
  {const _fg=fgSheet;fgSheet=function(k){const j=fgJobs()[k];if(j){const out=fgOut(k,j);for(const [m,c] of Object.entries(out))trAdd(m,c);delete fgJobs()[k];saveGame();setTimeout(()=>toast('Gotowe od razu: '+Object.entries(out).map(([m,c])=>c+' × '+TR_MAT[m]).join(', ')+'.'),50);try{if(typeof kuzInv==='function')kuzInv()}catch(e){}}return _fg(k)}}
  /* bez limitu groszy i sił */
  const topUp=()=>{try{if(SAVE.gr<999999){SAVE.gr=999999;walletRender()}if(!window.__realSily&&trSily()<TR_MAX)trSetSily(TR_MAX)}catch(e){}};topUp();setInterval(topUp,1000);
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
    <button type="button" class="btn p" data-t="ttest">Próbny turniej: start za 30 s, rundy po 6 min</button>
    <button type="button" class="btn p" data-t="tszansa">Turniej drugiej szansy: start za 30 s</button>
    <div style="display:flex;gap:6px"><button type="button" class="btn" data-t="tsz1">Czapka: 1.</button><button type="button" class="btn" data-t="tsz2">2.</button><button type="button" class="btn" data-t="tsz3">3.</button></div>
    <button type="button" class="btn p" data-t="tex:wigilia">Turniej wigilijny: start za 30 s</button>
    <div style="display:flex;gap:6px"><button type="button" class="btn" data-t="txp:wigilia:1">Choinka: 1.</button><button type="button" class="btn" data-t="txp:wigilia:2">2.</button><button type="button" class="btn" data-t="txp:wigilia:3">3.</button></div>
    <button type="button" class="btn p" data-t="tex:sylwester">Turniej sylwestrowy: start za 30 s</button>
    <div style="display:flex;gap:6px"><button type="button" class="btn" data-t="txp:sylwester:1">Statuetka: 1.</button><button type="button" class="btn" data-t="txp:sylwester:2">2.</button><button type="button" class="btn" data-t="txp:sylwester:3">3.</button></div>
    <button type="button" class="btn p" data-t="ttest6">Próbny turniej z 6 graczami (Ty + 5 gości)</button>
    <div style="display:flex;gap:6px"><button type="button" class="btn" data-t="tprize1">Nagroda: 1. miejsce</button><button type="button" class="btn" data-t="tprize2">2. miejsce</button><button type="button" class="btn" data-t="tprize3">3. miejsce</button></div>
    ${window.__tOverride?'<button type="button" class="btn" data-t="ttoff">Wyłącz próbny turniej (wróć do niedzielnego)</button>':''}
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
      if(/^tprize[123]$/.test(t)){const pl=+t.slice(6),pot=4250,prize=Math.round(pot*[0,.6,.25,.075][pl]);o.classList.remove('show');tPrizeScreen(pl,prize,()=>{SAVE.gr+=prize;if(pl===1)stat('tournWins');if(typeof trophyAward==='function'){const tr=SAVE.trophies||{};delete tr['xmas'+pl];trophyAward(Date.now(),pl)}saveGame();walletRender()});return}
      if(t==='tszansa'){try{localStorage.removeItem('kosci-test-tourn');localStorage.removeItem('kosci-test-extra');localStorage.setItem('kosci-test-szansa',JSON.stringify({T:Date.now()+30000}))}catch(e){}location.reload();return}
      if(/^tsz[123]$/.test(t)){const pl=+t.slice(3),EX=T_EXTRA['szansa-2026-12-06'];o.classList.remove('show');tPrizeScreen(pl,EX.prizes[pl-1],()=>{SAVE.gr+=EX.prizes[pl-1];const tr=SAVE.trophies||{};delete tr[EX.tr+pl];tTrophyExtra(EX,pl);walletRender()},EX);return}
      if(/^tex:/.test(t)){const k=t.slice(4),tid=Object.keys(T_EXTRA).find(x=>x.startsWith(k+'-'));try{localStorage.removeItem('kosci-test-tourn');localStorage.removeItem('kosci-test-szansa');localStorage.setItem('kosci-test-extra',JSON.stringify({k,T:Date.now()+30000}));const db=JSON.parse(localStorage.getItem('__mockdb')||'{}');if(db.tourn)delete db.tourn[tid];localStorage.setItem('__mockdb',JSON.stringify(db));delete (SAVE.tourn||{})[tid];saveGame()}catch(e){}location.reload();return}
      if(/^txp:/.test(t)){const [,k,p]=t.split(':'),pl=+p,EX=T_EXTRA[Object.keys(T_EXTRA).find(x=>x.startsWith(k+'-'))],pot=EX.fee*6+EX.botfee*10,prize=Math.round(pot*[0,.6,.25,.15][pl]);o.classList.remove('show');tPrizeScreen(pl,prize,()=>{SAVE.gr+=prize;const tr=SAVE.trophies||{};delete tr[EX.tr+pl];tTrophyExtra(EX,pl);walletRender()},EX);return}
      if(t==='ttest6'){try{localStorage.setItem('kosci-test-tourn',JSON.stringify({tid:'proba-'+Date.now(),T:Date.now()+30000,R:360000,H:5}))}catch(e){}location.reload();return}
      if(t==='ttest'){try{localStorage.setItem('kosci-test-tourn',JSON.stringify({tid:'proba-'+Date.now(),T:Date.now()+30000,R:360000}))}catch(e){}location.reload();return}
      if(t==='ttoff'){try{localStorage.removeItem('kosci-test-tourn')}catch(e){}location.reload();return}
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

/* ================= NOWE OKNA KUŹNI (piece i kowadło), najpierw w teście ================= */
{const st=document.createElement('style');st.textContent=`
.nw{text-align:left}.nw-hd{display:flex;align-items:center;gap:12px;margin:0 0 10px}.nw-hd .nw-badge{width:58px;height:58px;border-radius:16px;flex:0 0 auto;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#6a4424,#2a170a);border:1px solid #e9c87366;box-shadow:inset 0 0 12px #000a,0 2px 8px #0008}
.nw-hd .nw-badge .mi{width:38px;height:38px}.nw-hd h2{margin:0;line-height:1}.nw-hd p{margin:4px 0 0;font:500 14px/1.3 "Alegreya Sans",sans-serif;color:#cdbb98}
.nw-card{background:#00000038;border:1px solid #e9c87322;border-radius:14px;padding:10px 12px;margin:10px 0}.nw-card>h4{margin:0 0 8px;font:800 12px "Alegreya Sans",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#e9c873;opacity:.9}
.nw-rec{display:flex;align-items:center;justify-content:center;gap:6px}.nw-op{font:800 22px "Alegreya Sans";color:#e9c873;opacity:.8}
.nw-mat{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:72px;padding:8px 6px 6px;border-radius:12px;background:#00000040;border:1px solid #8a6a3a44;text-align:center}
.nw-mat .mi{width:40px;height:40px}.nw-mat b{font:800 18px "Alegreya Sans";color:#f6ead0;line-height:1}.nw-mat small{font:600 12px "Alegreya Sans";color:#cdbb98;line-height:1.1}
.nw-mat.out{background:linear-gradient(160deg,#3a5a2a88,#1a2a1288);border-color:#8fc46a66}.nw-mat.no{border-color:#c0392b;background:#4a0e0a66}.nw-mat.no b{color:#ff9a8a}.nw-mat.ok b{color:#b9e28f}
.nw-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:8px}
.nw-qty{display:grid;grid-template-columns:56px 1fr 56px;align-items:center;gap:10px}.nw-qty button{height:52px;border-radius:14px;font:800 26px "Alegreya Sans";background:linear-gradient(#5a3a1e,#3a2410);color:#f6ead0;border:1px solid #e9c87388}.nw-qty button:disabled{opacity:.35}
.nw-qty .nw-n{text-align:center}.nw-qty .nw-n b{display:block;font:800 34px/1 "Alegreya Sans";color:#f6ead0}.nw-qty .nw-n small{font:600 12px "Alegreya Sans";color:#cdbb98}
.nw-quick{display:flex;gap:6px;margin-top:8px}.nw-quick button{flex:1;padding:7px 0;border-radius:10px;font:700 14px "Alegreya Sans";background:#00000040;color:#e9d9b8;border:1px solid #8a6a3a55}.nw-quick button.on{background:#e9c873;color:#1a0f08;border-color:#e9c873}
.nw-flow{display:grid;grid-template-columns:1fr 26px 1fr;align-items:stretch;gap:4px;margin:10px 0}.nw-flow .nw-card{margin:0}.nw-flow .nw-arrow{display:grid;place-items:center;font:800 24px "Alegreya Sans";color:#e9c873}
.nw-in{border-color:#c0643a55;background:linear-gradient(160deg,#4a221266,#00000038)}.nw-out{border-color:#8fc46a66;background:linear-gradient(160deg,#2a4a1e66,#00000038)}
.nw-row{display:flex;align-items:center;gap:8px;padding:4px 0}.nw-row .mi{width:30px;height:30px}.nw-row b{font:800 18px "Alegreya Sans";color:#f6ead0;min-width:22px}.nw-row span{font:600 14px/1.1 "Alegreya Sans";color:#e2d2b0}
.nw-time{display:flex;align-items:center;justify-content:center;gap:8px;font:700 15px "Alegreya Sans";color:#e2d2b0;margin:4px 0 10px}.nw-time .mi{width:20px;height:20px}
.nw .btn.p.nw-go{width:100%;font-size:20px;padding:14px}.nw .btn.nw-back{width:100%;background:none;border:0;color:#cdbb98;box-shadow:none;margin-top:4px}
.nw-miss{color:#ffb4a6;font:600 14px/1.35 "Alegreya Sans";margin:6px 0 0}
.nw-prog{height:12px;border-radius:7px;background:#0008;overflow:hidden;margin:8px 0 4px}.nw-prog i{display:block;height:100%;background:linear-gradient(90deg,#c0643a,#e9c873)}
.nw-schs{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;scroll-snap-type:x mandatory}.nw-sch{flex:0 0 92px;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:12px;border:2px solid transparent;background:#00000040;font:700 12px/1.1 "Alegreya Sans";color:#e9d9b8;text-align:center}
.nw-sch img{width:46px;height:46px;border-radius:8px;box-shadow:0 2px 5px #000a}.nw-sch.r0{border-color:#eadcbc55}.nw-sch.r1{border-color:#5b7fd088}.nw-sch.r2{border-color:#e2b04a99}.nw-sch.on{background:#e9c87333;border-color:#e9c873;box-shadow:0 0 0 2px #e9c87355}
.nw-die{display:flex;gap:12px;align-items:center}.nw-die img{width:76px;height:76px;border-radius:12px;box-shadow:0 3px 10px #000b}.nw-die b{font:800 20px "Alegreya Sans";color:#f6ead0}.nw-die p{margin:4px 0 0;font:500 14px/1.3 "Alegreya Sans";color:#e2d2b0}
.nw-tag{display:inline-block;padding:1px 8px;border-radius:8px;font:800 11px "Alegreya Sans";letter-spacing:.06em;text-transform:uppercase;margin-left:6px;vertical-align:middle}.nw-tag.r0{background:#eadcbc;color:#2a170a}.nw-tag.r1{background:#2a4272;color:#e8eef8}.nw-tag.r2{background:#b8892e;color:#fff3d6}
.nw-q{display:grid;grid-template-columns:96px repeat(6,1fr);gap:3px;align-items:center;margin:3px 0}.nw-q>span:first-child{font:700 13px/1.1 "Alegreya Sans";color:#e2d2b0}.nw-q>span:first-child small{display:block;color:#cdbb98;font-weight:600}
.nw-q i{font:700 12px "Alegreya Sans";font-style:normal;text-align:center;padding:4px 0;border-radius:6px;background:#00000040;color:#e2d2b0}.nw-q i.up{background:#2f5a2288;color:#c4f0a0}.nw-q i.dn{background:#5a1a1288;color:#ffb4a6}.nw-q.hd i{background:none;color:#cdbb98}
.nw-add{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.nw-add button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 4px;border-radius:12px;background:#00000040;border:1px solid #8a6a3a55;color:#e9d9b8;font:700 12px/1.15 "Alegreya Sans"}
.nw-add button .mi{width:32px;height:32px}.nw-add button.on{background:#e9c87333;border-color:#e9c873;box-shadow:0 0 0 2px #e9c87355}.nw-add button:disabled{opacity:.35}.nw-add-t{font:500 13px/1.3 "Alegreya Sans";color:#cdbb98;margin:8px 0 0}
`;document.head.appendChild(st)}
const NW_ICO={mielerz:'wegiel',dymarka:'zelazo',palenisko:'stal'};
const nwMat=(m,txt,cls)=>`<div class="nw-mat ${cls||''}">${matIco(m)}<b>${txt}</b><small>${TR_MAT[m]}</small></div>`;
const nwRows=(o,n)=>Object.entries(o).map(([m,c])=>`<div class="nw-row">${matIco(m)}<b>${c*n}</b><span>${TR_MAT[m]}</span></div>`).join('');
const NW_TIME='<svg class="mi" viewBox="0 0 512 512" style="color:#e9c873">'+(MAT_ICO._czas||'')+'</svg>';
fgSheet=function(k){const o=trOv(),sh=o.querySelector('.sheet'),r=FORGE[k];let j=fgJobs()[k];
  if(j&&KTEST){const out=fgOut(k,j);for(const [m,c] of Object.entries(out))trAdd(m,c);delete fgJobs()[k];saveGame();j=null;setTimeout(()=>toast('Gotowe od razu: '+Object.entries(out).map(([m,c])=>c+' × '+TR_MAT[m]).join(', ')+'.'),50);try{if(typeof kuzInv==='function')kuzInv()}catch(e){}}
  const mx=fgMax(k);let n=Math.max(1,Math.min(mx||1,FG_N[k]||1));FG_N[k]=n;
  const rec=Object.entries(r.in).map(([m,c])=>nwMat(m,c+'×')).join('<span class="nw-op">+</span>')+'<span class="nw-op">→</span>'+Object.entries(r.out).map(([m,c])=>nwMat(m,c+'×','out')).join('');
  const mats=[...Object.keys(r.in),...Object.keys(r.out)];
  const stock=mats.map(m=>nwMat(m,trHave(m),r.in[m]?(trHave(m)>=r.in[m]?'ok':'no'):'')).join('');
  let body='';
  if(j){const out=fgOut(k,j),ready=trNow()>=j.t1,pc=Math.min(100,(trNow()-j.t0)/(j.t1-j.t0)*100);
    body=`<div class="nw-card nw-out"><h4>${ready?'Gotowe':'Pracuje'}</h4>${nwRows(out,1)}${ready?'':`<div class="nw-prog"><i style="width:${pc}%"></i></div><div class="nw-time fg-cd" data-k="${k}">${NW_TIME}<b>${trClock(j.t1-trNow())}</b><span class="tr-bar" hidden><i></i></span>&nbsp;do końca · możesz wyjść z gry</div>`}</div>
      ${ready?`<button type="button" class="btn p nw-go" data-a="claim">Odbierz</button>`:''}`}
  else if(!mx){const miss=Object.entries(r.in).filter(([m,c])=>trHave(m)<c).map(([m])=>TR_MAT[m]).join(' i ');
    body=`<div class="nw-card nw-in"><h4>Brakuje</h4><p class="nw-miss">Nie masz: ${miss}. ${k==='mielerz'?'Drewno przyniesiesz z lasu.':k==='dymarka'?'Rudę przyniesiesz z kopalni, węgiel zrobisz w mielerzu.':'Żelazo zrobisz w dymarce, węgiel w mielerzu.'}</p></div>`}
  else{const qk=[1,5,10].filter(x=>x<mx);
    body=`<div class="nw-card"><h4>Ile sztuk</h4><div class="nw-qty"><button type="button" data-a="minus" aria-label="Mniej" ${n<=1?'disabled':''}>−</button><div class="nw-n"><b>${n}</b><small>najwyżej ${mx}</small></div><button type="button" data-a="plus" aria-label="Więcej" ${n>=mx?'disabled':''}>+</button></div>
      ${mx>1?`<input type="range" class="fg-range" min="1" max="${mx}" value="${n}" aria-label="Ilość" style="width:100%;margin-top:10px">`:''}
      <div class="nw-quick">${qk.map(x=>`<button type="button" data-q="${x}" class="${n===x?'on':''}">${x}</button>`).join('')}<button type="button" data-q="${mx}" class="${n===mx?'on':''}">Max (${mx})</button></div></div>
      <div class="nw-flow"><div class="nw-card nw-in"><h4>Wkładasz</h4><div class="nw-inl">${nwRows(r.in,n)}</div></div><div class="nw-arrow">→</div><div class="nw-card nw-out"><h4>Dostaniesz</h4><div class="nw-outl">${nwRows(r.out,n)}</div></div></div>
      <div class="nw-time">${NW_TIME}<span>Czas pracy: <b class="nw-t">${trDur(fgMin(k,n))}</b></span></div>
      <button type="button" class="btn p nw-go" data-a="go">Rozpal: ${n} szt.</button>`}
  sh.innerHTML=`<div class="nw"><div class="nw-hd"><div class="nw-badge">${matIco(NW_ICO[k])}</div><div><h2>${r.name}</h2><p>${r.desc}</p></div></div>
    <div class="nw-card"><h4>Przepis na 1 sztukę</h4><div class="nw-rec">${rec}</div></div>
    <div class="nw-card"><h4>Masz w zapasach</h4><div class="nw-grid">${stock}</div></div>${body}
    <button type="button" class="btn nw-back" data-a="close">Wróć do Kuźni</button></div>`;
  const upd=()=>{sh.querySelector('.nw-qty b').textContent=n;sh.querySelector('.nw-inl').innerHTML=nwRows(r.in,n);sh.querySelector('.nw-outl').innerHTML=nwRows(r.out,n);sh.querySelector('.nw-t').textContent=trDur(fgMin(k,n));sh.querySelector('[data-a=go]').textContent=`Rozpal: ${n} szt.`;sh.querySelectorAll('[data-q]').forEach(b=>b.classList.toggle('on',+b.dataset.q===n))};
  const rg=sh.querySelector('.fg-range');if(rg){rg.oninput=()=>{FG_N[k]=n=+rg.value;upd()};rg.onchange=()=>fgSheet(k)}
  sh.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{FG_N[k]=+b.dataset.q;fgSheet(k)});
  sh.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='close'){o.classList.remove('show');return}
    if(a==='minus'){FG_N[k]=Math.max(1,n-1);return fgSheet(k)}if(a==='plus'){FG_N[k]=Math.min(mx,n+1);return fgSheet(k)}
    if(a==='go'){if(!trTimeOk()||fgJobs()[k]||fgMax(k)<n)return;for(const [m,c] of Object.entries(r.in))for(let i=0;i<c*n;i++)trTake(m);const t=trNow(),mins=fgMin(k,n),out={};for(const [m,c] of Object.entries(r.out))out[m]=c*n;fgJobs()[k]={t0:t,t1:t+mins*60000,n,v:2,out};FG_N[k]=1;saveGame();try{vibe(20)}catch(e){}toast(`${r.name} pracuje. Gotowe za ${trDur(mins).replace(/\.$/,'')}.`);fgSheet(k);if(typeof kuzInv==='function')kuzInv()}
    if(a==='claim'){const jj=fgJobs()[k];if(!jj||!trTimeOk()||trNow()<jj.t1)return;const out=fgOut(k,jj);for(const [m,c] of Object.entries(out))trAdd(m,c);delete fgJobs()[k];saveGame();try{coinSfx(4);vibe(30)}catch(e){}toast('Odebrane: '+Object.entries(out).map(([m,c])=>c+' × '+TR_MAT[m]).join(', ')+'.');fgSheet(k);if(typeof kuzInv==='function')kuzInv()}});
  o.classList.add('show')};

/* kowadło: wybór schematu z kafelków, podgląd kości, tabela szans dla 3 jakości, potrzeba, dodatek */
kuSheet=function(k){const o=trOv(),sh=o.querySelector('.sheet'),own=schOwned(),ks=Object.keys(SCHEM).filter(x=>own[x]).sort((a,b)=>(SCHEM[a].r||0)-(SCHEM[b].r||0));k=k&&own[k]?k:ks[0];const v=SCHEM[k],r=v.r||0;
  const can=Object.entries(v.need).every(([m,c])=>trHave(m)>=c);if(KU.add&&trHave(KU.add)<1)KU.add=null;
  const did=q=>k==='kowal'?'kowal'+q:k+'_k'+q,img=(id,f)=>(!f&&thUrl('spec',id))||faceTex(f||5,id).image.toDataURL();
  const qrow=q=>{const w=SPECIAL[did(q)].w;return `<div class="nw-q"><span>${KU_Q[q][0].toUpperCase()+KU_Q[q].slice(1)}<small>siła ${Math.round(KU_PWR[q]*100)}%</small></span>${w.map(x=>{const p=Math.round(x*100);return `<i class="${p>=18?'up':p<=15?'dn':''}">${p}%</i>`}).join('')}</div>`};
  sh.innerHTML=`<div class="nw"><div class="nw-hd"><div class="nw-badge">${matIco('stal')}</div><div><h2>Kowadło</h2><p>Wybierz schemat i kuj. Im lepiej pójdzie, tym mocniejsza kość. Nieudane kucie niszczy materiały.</p></div></div>
    <div class="nw-card"><h4>Twoje schematy (${ks.length})</h4><div class="nw-schs">${ks.map(x=>`<button type="button" data-sk="${x}" class="nw-sch r${SCHEM[x].r||0}${x===k?' on':''}" aria-pressed="${x===k}"><img src="${img(x==='kowal'?'kowal1':x+'_k1')}" alt="">${SCHEM[x].name.replace(/^Kość /,'')}</button>`).join('')}</div></div>
    <div class="nw-card"><div class="nw-die"><img src="${img(did(1),6)}" alt=""><div><b>${v.name}</b><span class="nw-tag r${r}">${SCH_R[r]}</span><p>${v.desc}</p></div></div></div>
    <div class="nw-card"><h4>Szansa na każde oczko</h4><div class="nw-q hd"><span></span>${[1,2,3,4,5,6].map(x=>`<i>${x}</i>`).join('')}</div>${[0,1,2].map(qrow).join('')}<p class="nw-add-t">Zwykła kość ma 17% na każde oczko. Zielone wypada częściej, czerwone rzadziej.</p></div>
    <div class="nw-card ${can?'':'nw-in'}"><h4>Potrzeba (masz / trzeba)</h4><div class="nw-grid">${Object.entries(v.need).map(([m,c])=>nwMat(m,trHave(m)+' / '+c,trHave(m)>=c?'ok':'no')).join('')}</div>${can?'':`<p class="nw-miss">Brakuje materiałów. Stal zrobisz w palenisku, węgiel w mielerzu.</p>`}</div>
    ${typeof KU_ADD!=='undefined'?`<div class="nw-card"><h4>Dodatek do kucia (nieobowiązkowy)</h4><div class="nw-add">${Object.entries(KU_ADD).map(([m,a])=>`<button type="button" data-add="${m}" class="${KU.add===m?'on':''}" ${trHave(m)?'':'disabled'}>${matIco(m)}${TR_MAT[m]}<small>masz ${trHave(m)}</small></button>`).join('')}</div><p class="nw-add-t">${KU.add?KU_ADD[KU.add].t:'Łój ratuje nieudane kucie, boraks podnosi zwykłą robotę do dobrej, stal damasceńska dobrą do mistrzowskiej.'}</p></div>`:''}
    <button type="button" class="btn p nw-go" data-a="go" ${can?'':'disabled'}>Kuj: ${v.name}</button><button type="button" class="btn nw-back" data-a="close">Wróć do Kuźni</button></div>`;
  const strip=sh.querySelector('.nw-schs'),on=strip.querySelector('.on');if(on)strip.scrollLeft=on.offsetLeft-strip.clientWidth/2+on.clientWidth/2;
  sh.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>kuSheet(b.dataset.sk));
  sh.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{KU.add=KU.add===b.dataset.add?null:b.dataset.add;kuSheet(k)});
  sh.querySelector('[data-a=close]').onclick=()=>o.classList.remove('show');
  sh.querySelector('[data-a=go]').onclick=()=>{if(!Object.entries(v.need).every(([m,c])=>trHave(m)>=c))return;for(const [m,c] of Object.entries(v.need))for(let i=0;i<c;i++)trTake(m);KU.use=null;if(KU.add&&trHave(KU.add)>0){trTake(KU.add);KU.use=KU.add}KU.add=null;saveGame();o.classList.remove('show');kuPlay(k)};
  o.classList.add('show')};
/* ikony narzędzi (game-icons.net, CC BY 3.0) */
if(typeof TOOL_ICO!=='undefined'){const _ti=trToolIco;trToolIco=function(k){return TOOL_ICO[k]?`<svg viewBox="0 0 512 512" aria-hidden="true" style="fill:currentColor">${TOOL_ICO[k]}</svg>`:_ti(k)}}

/* ---------- nowe okna: Szlak (miejsca wydobycia i miejsca specjalne), Schematy, Warsztat ---------- */
{const st=document.createElement('style');st.textContent=`
.nw-st{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;margin:10px 0;font:600 15px/1.3 "Alegreya Sans";background:#00000040;border:1px solid #e9c87344;color:#f3e6c8}.nw-st.good{background:linear-gradient(160deg,#2a4a1e88,#00000040);border-color:#8fc46a77}.nw-st.bad{background:linear-gradient(160deg,#4a160e88,#00000040);border-color:#c0392b88;color:#ffd0c6}
.nw-st .mi{width:30px;height:30px}
.nw-mat.warn{border-color:#c0392b;background:#4a0e0a66}.nw-mat.warn b{color:#ff9a8a}
.nw-opp{background:#00000038;border:1px solid #e9c87322;border-radius:14px;padding:10px 12px;margin:8px 0}.nw-opp-h{display:flex;align-items:center;justify-content:space-between;gap:8px}.nw-opp-h b{font:800 18px "Alegreya Sans";color:#f6ead0}
.nw-d{padding:2px 9px;border-radius:9px;font:800 11px "Alegreya Sans";letter-spacing:.06em;text-transform:uppercase}.nw-d.easy{background:#3d6a2a;color:#e4f8d0}.nw-d.normal{background:#8a6a1e;color:#fff2c8}.nw-d.hard{background:#8a2a1e;color:#ffe0d8}.nw-d.vhard{background:#4a0e2a;color:#ffd0e8;border:1px solid #c04a7a}
.nw-lab{font:700 11px "Alegreya Sans";letter-spacing:.1em;text-transform:uppercase;color:#cdbb98;margin:8px 0 4px}
.nw-dice{display:flex;gap:6px;align-items:center}.nw-dice img{width:30px;height:30px;border-radius:6px;box-shadow:0 1px 4px #000a}.nw-dice span{font:600 13px "Alegreya Sans";color:#e2d2b0}
.nw-drops{display:flex;flex-wrap:wrap;gap:6px}.nw-drop{display:flex;align-items:center;gap:6px;padding:4px 8px 4px 4px;border-radius:10px;font:700 12px/1.1 "Alegreya Sans"}.nw-drop img{width:28px;height:28px;border-radius:6px;object-fit:cover}
.nw-drop.r0{background:#eadcbc;color:#2a170a}.nw-drop.r1{background:#2a4272;color:#e8eef8}.nw-drop.r2{background:#b8892e;color:#fff3d6}.nw-drop.got{opacity:.5}.nw-drop small{display:block;font-weight:600;opacity:.8;font-size:10px;text-transform:uppercase;letter-spacing:.05em}
.nw-opp .btn{width:100%;margin-top:10px}.nw-note{font:500 12px/1.3 "Alegreya Sans";color:#cdbb98;margin:6px 0 0}
.nw-rare{display:flex;gap:10px;align-items:center}.nw-rare .nw-mat{min-width:84px}.nw-rare p{margin:0;font:500 14px/1.35 "Alegreya Sans";color:#e2d2b0}
.nw-sgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.nw-sc{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 8px;border-radius:14px;text-align:center;border:2px solid transparent;background:#00000040}
.nw-sc img{width:56px;height:56px;border-radius:10px;box-shadow:0 2px 6px #000a;object-fit:cover}.nw-sc b{font:800 14px/1.1 "Alegreya Sans";color:#f6ead0}.nw-sc p{margin:0;font:500 12px/1.25 "Alegreya Sans";color:#e2d2b0}
.nw-sc.r0{border-color:#eadcbc66}.nw-sc.r1{border-color:#5b7fd0aa;background:linear-gradient(160deg,#2a427266,#00000040)}.nw-sc.r2{border-color:#e2b04acc;background:linear-gradient(160deg,#b8892e55,#00000040)}
.nw-sc .nw-tag{margin:0}.nw-sc.lock{opacity:.6}.nw-sc.lock .nw-q-ico{width:56px;height:56px;border-radius:10px;display:grid;place-items:center;background:#0006;font:800 28px "Alegreya Sans";color:#cdbb98}
.nw-cost{display:flex;flex-wrap:wrap;justify-content:center;gap:4px}.nw-cost span{display:flex;align-items:center;gap:2px;font:800 13px "Alegreya Sans";color:#f6ead0;background:#0005;border-radius:8px;padding:2px 6px 2px 3px}.nw-cost .mi{width:18px;height:18px}.nw-cost span.no{color:#ff9a8a;background:#4a0e0a88}
.nw-big{display:flex;gap:12px;align-items:center}.nw-big img{width:96px;height:96px;border-radius:12px;object-fit:cover;box-shadow:0 3px 10px #000b}.nw-big b{font:800 20px/1.1 "Alegreya Sans";color:#f6ead0}.nw-big p{margin:4px 0 0;font:500 14px/1.3 "Alegreya Sans";color:#e2d2b0}
`;document.head.appendChild(st)}
const nwIco=(k,c)=>`<svg class="mi" viewBox="0 0 512 512" style="color:${c||'#e9c873'}" aria-hidden="true">${MAT_ICO[k]||''}</svg>`;
const nwTool=k=>`<svg class="mi" viewBox="0 0 512 512" style="color:#d8c8a8;fill:currentColor" aria-hidden="true">${(typeof TOOL_ICO!=='undefined'&&TOOL_ICO[k])||''}</svg>`;
const nwTile=(ico,big,small,cls)=>`<div class="nw-mat ${cls||''}">${ico}<b>${big}</b><small>${small}</small></div>`;
const nwDieImg=id=>{try{return thUrl('spec',id)||faceTex(5,id).image.toDataURL()}catch(e){return ''}};
const nwHd=(badge,name,desc)=>`<div class="nw-hd"><div class="nw-badge">${badge}</div><div><h2>${name}</h2><p>${desc}</p></div></div>`;
const nwSt=(txt,cls,ico)=>`<div class="nw-st ${cls||''}">${ico||''}<span>${txt}</span></div>`;

/* miejsce wydobycia */
{const _old=trSheet;trSheet=function(k){const p=TR_PLACES[k];if(!p||p.opp||!p.loot)return _old(k);
  const o=trOv(),sh=o.querySelector('.sheet'),e=trExp(),s=trS(),sil=trSily(),tl=TR_TOOLS[p.tool],dur=s.tools[p.tool]||0;
  const loot=Object.entries(p.loot).map(([m,[a,b]])=>nwMat(m,dur?`${a}–${b}`:`${Math.max(1,a>>1)}–${Math.max(1,b>>1)}`,'out')).join('');
  let st='',btn='';
  if(e&&e.p===k){if(trNow()>=e.t1){st=nwSt('Wyprawa wróciła z łupem!','good');btn=`<button type="button" class="btn p nw-go" data-a="claim">Odbierz łup</button>`}
    else{const pc=Math.min(100,(trNow()-e.t0)/(e.t1-e.t0)*100);st=`<div class="nw-card nw-out"><h4>Wyprawa trwa</h4><div class="nw-prog"><i style="width:${pc}%"></i></div><div class="nw-time">${NW_TIME}<span>Wraca za <b>${trLeft(e.t1-trNow())}</b> · możesz wyjść z gry</span></div></div>`;btn=`<button type="button" class="btn nw-go" data-a="stop">Przerwij (bez łupu)</button>`}}
  else if(e){st=nwSt(`Trwa już wyprawa: ${TR_PLACES[e.p].name}. Naraz może trwać tylko jedna.`,'bad')}
  else if(sil<p.sily){st=nwSt('Za mało sił. Wracają same, '+silRg()+' na godzinę, albo posil się w karczmie.','bad');btn=`<button type="button" class="btn p nw-go" data-a="food">Idź do karczmarza</button>`}
  else{if(!dur)st=nwSt(`Nie masz narzędzia (${tl.name.toLowerCase()}). Pójdziesz gołymi rękami i przyniesiesz połowę łupu. Narzędzie kupisz na Targu.`,'bad',nwTool(p.tool));btn=`<button type="button" class="btn p nw-go" data-a="go">Wyrusz</button>`}
  sh.innerHTML=`<div class="nw">${nwHd(nwTool(p.tool),p.name,p.desc)}
    <div class="nw-card"><h4>Przyniesiesz</h4><div class="nw-grid">${loot}</div></div>
    <div class="nw-card"><h4>Wyprawa kosztuje</h4><div class="nw-grid">${nwTile(nwIco('_czas'),trDur(p.min),'czas')}${nwTile(nwIco('_sily','#e07a5a'),p.sily,`sił (masz ${sil})`,sil<p.sily?'warn':'')}${nwTile(nwTool(p.tool),dur?`${dur}/${tl.dur}`:'brak',dur?tl.name+': zostało':tl.name,dur?'':'warn')}</div></div>
    ${st}${btn}<button type="button" class="btn nw-back" data-a="close">Wróć do mapy</button></div>`;
  sh.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='close'){o.classList.remove('show');return}
    if(a==='go')return trGo(k);if(a==='claim')return trClaim();if(a==='stop')return trStop();if(a==='food'){o.classList.remove('show');return trFood()}});
  o.classList.add('show')}}

/* miejsce specjalne z przeciwnikami */
const NW_DROP=(d,s,own)=>{const k=d.slice(2),dice=d[0]==='d',it=dice?SCHEM[k]:BT[d],got=dice?own[k]:s.bsch[d];
  const img=dice?nwDieImg(k):preview(btKind(d),btId(d));const kind=dice?'kość':d[0]==='b'?'plansza':'stół';
  return `<span class="nw-drop r${it.r||0}${got?' got':''}"><img src="${img}" alt=""><span><small>${kind}${got?' · masz':''}</small>${dice?(SPECIAL[k]||it).name.replace(/^Kość /,''):it.name}</span></span>`};
oppSheet=function(k,note){const o=trOv(),sh=o.querySelector('.sheet'),p=TR_PLACES[k],e=trExp(),s=oppS(),sil=trSily(),own=schOwned(),rm=RARE[k];
  const duel=s.duel&&s.duel.p===k?oppFind(s.duel.o):null;
  let h=nwHd(nwIco(rm,MAT_COL[rm]),p.name,p.desc);
  if(note)h+=nwSt(note,'good');
  h+=`<div class="nw-card"><h4>Rarytas tego miejsca</h4><div class="nw-rare">${nwMat(rm,trHave(rm),'')}<p><b>${TR_MAT[rm]}</b><br>${RARE_DESC[rm]}</p></div></div>`;
  if(duel)h+=`<div class="nw-card nw-out"><h4>Przeciwnik czeka</h4><div class="nw-opp-h"><b>${duel.name}</b><span class="nw-d ${duel.d}">${OPP_D[duel.d].n}</span></div></div>${KTEST?'<button type="button" class="btn p nw-go" data-a="iwin">Wygraj od razu (test)</button>':''}<button type="button" class="btn ${KTEST?'':'p'} nw-go" data-a="duel">Zagraj z nim w kości</button><button type="button" class="btn nw-back" data-a="flee">Wycofaj się (bez łupu)</button>`;
  else if(e&&e.p===k){const oo=oppFind(e.o);if(trNow()>=e.t1)h+=nwSt(`Dotarłeś na miejsce. ${oo.name} już czeka.`,'good')+`<button type="button" class="btn p nw-go" data-a="arrive">Podejdź</button>`;
    else h+=`<div class="nw-card nw-out"><h4>W drodze do: ${oo.name}</h4><div class="nw-time">${NW_TIME}<span>Na miejscu za <b>${trLeft(e.t1-trNow())}</b></span></div></div><button type="button" class="btn nw-go" data-a="stop">Zawróć (bez łupu)</button>`}
  else if(e)h+=nwSt(`Trwa już wyprawa: ${TR_PLACES[e.p].name}. Naraz może trwać tylko jedna.`,'bad');
  else if(s.duel)h+=nwSt(`Czeka na Ciebie przeciwnik: ${TR_PLACES[s.duel.p].name}. Najpierw z nim zagraj.`,'bad');
  if(!duel&&!(e&&e.p===k)){
    h+=`<div class="nw-card"><h4>Droga</h4><div class="nw-grid">${nwTile(nwIco('_czas'),p.min?trDur(p.min):'od razu','czas')}${nwTile(nwIco('_sily','#e07a5a'),p.sily,`sił (masz ${sil})`,sil<p.sily?'warn':'')}</div></div>`;
    if(!e&&!s.duel&&sil<p.sily)h+=nwSt('Za mało sił. Posil się w karczmie.','bad')+`<button type="button" class="btn nw-go" data-a="food">Idź do karczmarza</button>`;
    h+=`<div class="nw-lab" style="margin-top:14px">Przeciwnicy (${OPP[k].length})</div>`+OPP[k].map(oo=>{const left=oo.drops.filter(d=>d[0]==='d'?!own[d.slice(2)]:!s.bsch[d]).length,pity=s.pity[oo.id]||0,dis=e||s.duel||sil<p.sily;
      return `<div class="nw-opp"><div class="nw-opp-h"><b>${oo.name}</b><span class="nw-d ${oo.d}">${OPP_D[oo.d].n}</span></div>
        <div class="nw-lab">Gra kośćmi (${oppDice(oo)[0].endsWith('_k2')?'mistrzowskie':'dobre'}) · partia do ${oppTarget(k)} pkt</div><div class="nw-dice">${[...new Set(oo.dice)].map(x=>{const n=oppDice(oo).filter(d=>d.startsWith(x+'_k')).length;return `<img src="${nwDieImg(x)}" alt=""><span>${SPECIAL[x].name.replace(/^Kość /,'')}${n>1?' ×'+n:''}</span>`}).join('')}</div>
        <div class="nw-lab">Może dać schemat</div><div class="nw-drops">${oo.drops.map(d=>NW_DROP(d,s,own)).join('')}</div>
        <p class="nw-note">${left?`Szansa na schemat po wygranej: ${OPP_D[oo.d].ch/10}%. Pech: ${pity}/${OPP_PITY} (przy ${OPP_PITY} schemat pewny).`:'Masz już wszystkie jego schematy. Zostają rarytas i grosze.'} Rarytas: ${OPP_RARE/10}%, najpóźniej przy ${OPP_RPITY}. wygranej tutaj (${(s.rpity&&s.rpity[k])||0}/${OPP_RPITY}). Wygrane: ${s.wins[oo.id]||0}.</p>
        ${KTEST?`<button type="button" class="btn p" data-iw="${oo.id}">Łup od razu (test)</button>`:`<button type="button" class="btn ${dis?'':'p'}" data-go="${oo.id}" ${dis?'disabled':''}>Wyrusz do: ${oo.name}</button>`}</div>`}).join('')}
  sh.innerHTML=`<div class="nw">${h}<button type="button" class="btn nw-back" data-a="close">Wróć do mapy</button></div>`;
  sh.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>oppGo(k,b.dataset.go));
  sh.querySelectorAll('[data-iw]').forEach(b=>b.onclick=()=>{const oo=oppFind(b.dataset.iw);delete s.duel;delete s.exp;s.wins[oo.id]=(s.wins[oo.id]||0)+1;const got=oppLoot(k,oo);saveGame();try{walletRender();trLabels()}catch(e){}oppSheet(k,`${oo.name}: ${got.join(', ')}.`);sh.scrollTop=0});
  sh.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='close')return o.classList.remove('show');if(a==='food'){o.classList.remove('show');return trFood()}
    if(a==='stop'){delete s.exp;saveGame();trLabels();return oppSheet(k)}
    if(a==='arrive'){if(!trTimeOk()||trNow()<s.exp.t1)return;s.duel={p:k,o:s.exp.o};delete s.exp;saveGame();trLabels();return oppSheet(k)}
    if(a==='flee'){delete s.duel;saveGame();return oppSheet(k,'Wycofałeś się. Siły przepadły.')}
    if(a==='duel'){o.classList.remove('show');return oppPlay(k,s.duel.o)}
    if(a==='iwin'&&KTEST){const oo=oppFind(s.duel.o);delete s.duel;s.wins[oo.id]=(s.wins[oo.id]||0)+1;const got=oppLoot(k,oo);saveGame();try{walletRender()}catch(e){}return oppSheet(k,`Wygrana z: ${oo.name}. Łup: ${got.join(', ')}.`)}});
  o.classList.add('show')};

/* schematy kości: siatka kart, znalezione z kosztem, nieznane z miejscem zdobycia */
const nwCost=n=>`<div class="nw-cost">${Object.entries(n).map(([m,c])=>`<span class="${trHave(m)>=c?'':'no'}" title="${TR_MAT[m]}">${matIco(m)}${c}</span>`).join('')}</div>`;
schSheet=function(){const o=trOv(),sh=o.querySelector('.sheet'),own=schOwned(),E=Object.entries(SCHEM),n=E.filter(([k])=>own[k]).length;
  const card=([k,v])=>{const r=v.r||0;if(!own[k])return `<div class="nw-sc r${r} lock"><div class="nw-q-ico">?</div><span class="nw-tag r${r}">${SCH_R[r]}</span><p>${schFrom(k)||'Od przeciwników na szlaku'}</p></div>`;
    return `<div class="nw-sc r${r}" data-sk="${k}"><img src="${nwDieImg(k==='kowal'?'kowal1':k+'_k1')}" alt=""><b>${v.name}</b><span class="nw-tag r${r}">${SCH_R[r]}</span><p>${v.desc}</p>${nwCost(v.need)}</div>`};
  sh.innerHTML=`<div class="nw">${nwHd(matIco('stal'),'Schematy kości',`Znalezione: ${n} z ${E.length}. Dotknij schematu, żeby od razu iść z nim do kowadła.`)}
    ${[0,1,2].map(r=>`<div class="nw-lab" style="margin-top:12px">${['Zwykłe','Rzadkie','Legendarne'][r]}</div><div class="nw-sgrid">${E.filter(([,v])=>(v.r||0)===r).sort((a,b)=>(own[b[0]]?1:0)-(own[a[0]]?1:0)).map(card).join('')}</div>`).join('')}
    <button type="button" class="btn nw-back" data-a="close">Wróć do Kuźni</button></div>`;
  sh.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>kuSheet(b.dataset.sk));
  sh.querySelector('[data-a=close]').onclick=()=>o.classList.remove('show');o.classList.add('show')};

/* warsztat: wybór schematu planszy lub stołu, duży podgląd, potrzeba, jedna robota naraz */
var WS_SEL=null;
wsSheet=function(note){const o=trOv(),sh=o.querySelector('.sheet'),s=oppS();
  if(KTEST&&s.ws&&trNow()>=s.ws.t1){const k=s.ws.k,kind=btKind(k);SAVE.owned[kind]=SAVE.owned[kind]||{};SAVE.owned[kind][btId(k)]=1;s.bq=s.bq||{};s.bq[btId(k)]=Math.max(s.bq[btId(k)]||0,s.ws.q||0);delete s.ws;qualRefresh();saveGame();note=`Gotowe od razu: ${BT[k].name}. Leży w skrzyni, załóż ją tam.`}
  const j=s.ws,ks=Object.keys(BT).filter(k=>s.bsch[k]).sort((a,b)=>(a[0]===b[0]?BT[a].r-BT[b].r:a[0]<b[0]?-1:1));if(!ks.includes(WS_SEL))WS_SEL=ks[0];const k=WS_SEL;
  const tn=k0=>(k0[0]==='t'?['Zwykły','Rzadki','Legendarny']:SCH_R)[BT[k0].r];
  let h=nwHd(k?`<img src="${preview(btKind(k),btId(k))}" alt="" style="width:46px;height:46px;border-radius:10px;object-fit:cover">`:`<svg viewBox="0 0 24 24" style="width:30px;height:30px;color:#e9c873">${PICON.saw}</svg>`,'Stół stolarski','Robisz tu plansze i stoły ze schematów od przeciwników. Gotowe trafiają do skrzyni w chacie.');
  if(note)h+=nwSt(note,'good');
  if(j){const it=BT[j.k],left=j.t1-trNow();h+=`<div class="nw-card nw-out"><h4>${left>0?'W robocie':'Gotowe'}</h4><div class="nw-big"><img src="${preview(btKind(j.k),btId(j.k))}" alt=""><div><b>${it.name}</b><p>${left>0?'Gotowe za '+trLeft(left)+'.':'Możesz odebrać.'}</p></div></div></div>${left>0?'':'<button type="button" class="btn p nw-go" data-a="take">Odbierz</button>'}`}
  if(!ks.length)h+=nwSt('Nie masz jeszcze żadnego schematu planszy ani stołu. Zdobędziesz je od przeciwników w miejscach specjalnych na szlaku.','bad');
  else{const v=BT[k],id=btId(k),hq=(s.bq||{})[id]||0,have=owned(btKind(k),id)&&hq>=2,can=Object.entries(v.need).every(([m,c])=>trHave(m)>=c);
    h+=`<div class="nw-card"><h4>Twoje schematy (${ks.length} z ${Object.keys(BT).length})</h4><div class="nw-schs">${ks.map(x=>`<button type="button" data-ws="${x}" class="nw-sch r${BT[x].r}${x===k?' on':''}"><img src="${preview(btKind(x),btId(x))}" alt="" style="object-fit:cover">${BT[x].name.replace(/^(Plansza|Stół) /,'')}</button>`).join('')}</div></div>
      <div class="nw-card"><div class="nw-big"><img src="${preview(btKind(k),id)}" alt=""><div><b>${v.name}</b><br><span class="nw-tag r${v.r}" style="margin:4px 0 0">${tn(k)} · ${k[0]==='b'?'plansza':'stół'}</span><p>${v.desc}</p></div></div></div>
      <div class="nw-card ${can||have?'':'nw-in'}"><h4>Potrzeba (masz / trzeba)</h4><div class="nw-grid">${Object.entries(v.need).map(([m,c])=>nwMat(m,trHave(m)+' / '+c,trHave(m)>=c?'ok':'no')).join('')}</div></div>
      <div class="nw-time">${NW_TIME}<span>Czas pracy: <b>${OTQ?trDur(BT_MIN[v.r]):'od razu'}</b></span></div>
      <button type="button" class="btn ${have||j||!can?'':'p'} nw-go" data-mk="${k}" ${have||j||!can?'disabled':''}>${have?'Masz mistrzowską robotę':j?'Warsztat zajęty':can?(owned(btKind(k),id)?'Zrób lepiej (masz: '+WQ_N[hq]+')':'Zrób: '+v.name):'Brakuje materiałów'}</button>`}
  sh.innerHTML=`<div class="nw">${h}<button type="button" class="btn nw-back" data-a="close">Wróć</button></div>`;
  const strip=sh.querySelector('.nw-schs'),on=strip&&strip.querySelector('.on');if(on)strip.scrollLeft=on.offsetLeft-strip.clientWidth/2+on.clientWidth/2;
  sh.querySelectorAll('[data-ws]').forEach(b=>b.onclick=()=>{WS_SEL=b.dataset.ws;wsSheet()});
  sh.querySelectorAll('[data-mk]').forEach(b=>b.onclick=()=>{const k=b.dataset.mk,v=BT[k];if(s.ws||!Object.entries(v.need).every(([m,c])=>trHave(m)>=c))return;for(const [m,c] of Object.entries(v.need))for(let i=0;i<c;i++)trTake(m);saveGame();o.classList.remove('show');
    wsGame(k,q=>{if(q<0){const main=v.need.kamien?'kamien':'drewno';for(const [m,c] of Object.entries(v.need))trAdd(m,m===main?Math.floor(c/2):c);saveGame();return wsSheet(`Nieudana robota. ${TR_MAT[main]||main}: ${v.need[main]-Math.floor(v.need[main]/2)} szt. poszło na odpad, reszta materiałów wróciła do zapasów.`)}
      const n=trNow();s.ws={k,q,t0:n,t1:n+BT_MIN[v.r]*OTQ*60000};saveGame();wsSheet(`${v.name}: ${WQ_N[q]} robota.`)})});
  sh.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='close')return o.classList.remove('show');
    if(a==='take'){if(!s.ws||trNow()<s.ws.t1)return;const k=s.ws.k,kind=btKind(k);SAVE.owned[kind]=SAVE.owned[kind]||{};SAVE.owned[kind][btId(k)]=1;s.bq=s.bq||{};s.bq[btId(k)]=Math.max(s.bq[btId(k)]||0,s.ws.q||0);delete s.ws;qualRefresh();stat('crafted');saveGame();try{coinSfx(4)}catch(e){}wsSheet(`Gotowe: ${BT[k].name}. Leży w skrzyni, załóż ją tam.`)}});
  o.classList.add('show')};

/* ---------- nowa Skrzynia i Targ: zakładki w jednym rzędzie, siatka kart, szczegóły wybranej rzeczy, zestaw na stole ---------- */
{const st=document.createElement('style');st.textContent=`
#shop .sheet.shop{padding-top:16px}#shop #shopT{margin:0 0 6px}#shop .purse{display:inline-flex;margin:0 0 10px}
#shop #shopTabs{display:flex!important;gap:6px;overflow-x:auto;scrollbar-width:none;padding:0 0 6px;margin:0 -4px 6px;grid-template-columns:none}#shop #shopTabs::-webkit-scrollbar{display:none}
#shop #shopTabs button{flex:none;width:auto!important;min-height:38px;padding:0 14px;font-size:14px}
#shop #shopHint{font-size:13px;color:#cdbb98;margin:4px 0 8px}#shop #shopHint:empty{display:none}#shop #shopNote:empty{display:none}
.nw-shg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.nw-shg.w2{grid-template-columns:1fr 1fr}
.nw-it{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 6px;border-radius:12px;background:#00000040;border:2px solid #8a6a3a33;text-align:center;font:700 12px/1.15 "Alegreya Sans";color:#e9d9b8;cursor:pointer}
.nw-it img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:9px;box-shadow:0 2px 5px #000a}.nw-shg.w2 .nw-it img{aspect-ratio:1.3}
.nw-it.on{border-color:#e9c873;background:#e9c87326;box-shadow:0 0 0 2px #e9c87344}.nw-it.r1{border-color:#5b7fd099}.nw-it.r2{border-color:#e2b04acc}.nw-it.on.r1,.nw-it.on.r2{border-color:#e9c873}
.nw-it .nw-badge2{position:absolute;top:4px;right:4px;padding:1px 6px;border-radius:7px;font:800 10px "Alegreya Sans";background:#3d6a2a;color:#e4f8d0;box-shadow:0 1px 3px #000a}
.nw-it .nw-price{font:800 12px "Alegreya Sans";color:#e9c873}.nw-it.lockd{opacity:.55}
.nw-q3{font:800 10px "Alegreya Sans";letter-spacing:.05em;text-transform:uppercase;color:#cdbb98}
.nw-det{display:flex;gap:12px;align-items:flex-start}.nw-det img{width:84px;height:84px;border-radius:12px;object-fit:cover;box-shadow:0 3px 10px #000b;flex:0 0 auto}.nw-det b{font:800 18px/1.15 "Alegreya Sans";color:#f6ead0}.nw-det p{margin:4px 0 0;font:500 14px/1.3 "Alegreya Sans";color:#e2d2b0}
.nw-det-act{display:flex;gap:8px;margin-top:10px}.nw-det-act .btn{flex:1;margin:0}
.nw-bars{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-top:10px}.nw-bars span{display:flex;flex-direction:column;align-items:center;gap:2px}.nw-bars i{display:block;width:100%;height:34px;border-radius:5px;background:#0006;position:relative;overflow:hidden}.nw-bars i b{position:absolute;left:0;right:0;bottom:0;background:#6aa84f}.nw-bars i b.dn{background:#c0643a}.nw-bars i b.eq{background:#a89a7a}.nw-bars em{font:700 11px "Alegreya Sans";font-style:normal;color:#cdbb98}
.nw-slots{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.nw-slots button{position:relative;padding:3px;border-radius:10px;background:#00000040;border:2px solid #8a6a3a55}.nw-slots button.sel{border-color:#e9c873;box-shadow:0 0 10px #e9c87388}.nw-slots button.sp{border-color:#8fc46a}
.nw-slots img{width:100%;aspect-ratio:1;border-radius:7px;display:block}.nw-slots em{position:absolute;left:5px;top:2px;font:800 11px "Alegreya Sans";font-style:normal;color:#fff;text-shadow:0 1px 2px #000}
.nw-cnt{display:flex;justify-content:space-between;align-items:center;margin-top:8px;font:600 13px "Alegreya Sans";color:#cdbb98}.nw-cnt b{color:#f6ead0}
#shop #closeShop{background:none;border:0;box-shadow:none;color:#cdbb98}
`;document.head.appendChild(st)}
var SHOP_SEL={};
const nwQual=id=>{const m=/(?:_k|^kowal)(\d)$/.exec(id);return m?KU_Q[+m[1]]:'z Targu'};
const nwBars=w=>`<div class="nw-q hd" style="grid-template-columns:repeat(6,1fr);margin-top:10px">${[1,2,3,4,5,6].map(x=>`<i>${x}</i>`).join('')}</div><div class="nw-q" style="grid-template-columns:repeat(6,1fr)">${w.map(x=>{const p=Math.round(x*100);return `<i class="${p>=18?'up':p<=15?'dn':''}">${p}%</i>`}).join('')}</div>`;
{const _prev=shopRender;shopRender=function(note){const T=shopTab;if(!['skin','spec','board','table'].includes(T)||(shopMode!=='chest'&&T==='spec'&&SHOP_TABS.spec.chestOnly)){_prev(note);return}
  _prev(note);/* zakładki, sakiewka, nagłówek */
  const chest=shopMode==='chest',all=SHOP_TABS[T].list(),own=id=>owned(T,id)||(all[id].price===0&&!all[id].gift);
  const ids=Object.keys(all).filter(id=>chest?own(id):!all[id].gift);
  const H={skin:chest?'Wzór dla wszystkich Twoich zwykłych kości.':'Wzory zwykłych kości.',spec:'Kości wykute w Kuźni. Na stół kładziesz najwyżej 3, reszta to kości we wzorze. Działają w każdej grze oprócz Pojedynku dnia.',board:chest?'Plansza, na której rzucasz.':'Plansze do kupienia. Te ze schematów zrobisz tylko w Warsztacie.',table:chest?'Stół pod planszą.':'Stoły do kupienia. Te ze schematów zrobisz tylko w Warsztacie.'};
  $('#shopHint').textContent=H[T];
  let sel=SHOP_SEL[shopMode+T];if(!ids.includes(sel))sel=ids.find(id=>equipped(T,id))||ids[0];SHOP_SEL[shopMode+T]=sel;
  let h='';
  if(chest&&T==='spec'){const sl=slotsGet(),n=sl.filter(Boolean).length;
    h+=`<div class="nw-card"><h4>Twój zestaw na stole</h4><div class="nw-slots">${sl.map((id,i)=>`<button type="button" data-slot="${i}" class="${slotSel===i?'sel':''}${id?' sp':''}" aria-label="Miejsce ${i+1}"><img src="${id?preview('spec',id):preview('skin',SAVE.skin||'ivory')}" alt=""><em>${i+1}</em></button>`).join('')}</div>
      <div class="nw-cnt"><span>${slotSel===null?'Stuknij miejsce, żeby je zmienić.':`Miejsce ${slotSel+1}: wybierz kość poniżej.`}</span><span>specjalne: <b>${n}/${SET_MAX}</b></span></div>
      ${slotSel!==null&&sl[slotSel]?`<button type="button" class="btn" data-slotclr="1" style="width:100%;margin-top:8px">Na miejsce ${slotSel+1} zwykła kość</button>`:''}</div>`}
  if(sel){const it=all[sel],o=own(sel),eq=equipped(T,sel);let act;
    if(!o)act=`<button type="button" class="btn p" data-buy="${sel}" ${SAVE.gr<it.price?'disabled':''}>Kup za ${fmtGr(it.price)}</button>`;
    else if(!chest)act=`<button type="button" class="btn" disabled>${eq?'Masz, założone':'Masz w skrzyni'}</button>`;
    else if(T==='spec'&&slotSel!==null)act=slotsGet()[slotSel]===sel?`<button type="button" class="btn" disabled>Leży na miejscu ${slotSel+1}</button>`:`<button type="button" class="btn p" data-slotput="${sel}">Połóż na miejscu ${slotSel+1}</button>`;
    else if(T==='spec')act=`<button type="button" class="btn ${eq?'':'p'}" data-eq="${sel}">${eq?'Zdejmij ze stołu':'Połóż na stole'}</button>`;
    else act=eq?`<button type="button" class="btn" disabled>Założone</button>`:`<button type="button" class="btn p" data-eq="${sel}">Załóż</button>`;
    h+=`<div class="nw-card"><div class="nw-det"><img src="${preview(T,sel)}" alt=""><div><b>${it.name}</b>${T==='spec'?`<div class="nw-q3">${nwQual(sel)} robota${KU_PWR&&/\d$/.test(sel)?` · siła ${Math.round(KU_PWR[+sel.slice(-1)]*100)}%`:''}</div>`:''}${it.desc?`<p>${it.desc.replace(/ Wykuta w Twojej kuźni\. Siła bonusu: \d+%\./,'')}</p>`:''}</div></div>${T==='spec'?nwBars(it.w):''}<div class="nw-det-act">${act}</div></div>`}
  h+=ids.length?`<div class="nw-shg ${T==='spec'||T==='skin'?'':'w2'}">${ids.map(id=>{const it=all[id],o=own(id),eq=equipped(T,id),r=T==='spec'?(()=>{const b=id.replace(/_k\d$/,'').replace(/\d$/,'');return SCHEM[b]?SCHEM[b].r||0:0})():(BT['b:'+id.slice(3)]||BT['t:'+id.slice(3)]||{}).r||0;
      return `<button type="button" class="nw-it r${r}${id===sel?' on':''}" data-sel="${id}">${eq?`<span class="nw-badge2">${T==='spec'?'na stole':'założone'}</span>`:''}<img src="${preview(T,id)}" alt="">${it.name.replace(/^Kość /,'').replace(/, (zwykła|dobra|mistrzowska) robota$/,'')}${T==='spec'?`<span class="nw-q3">${nwQual(id)}</span>`:!chest?`<span class="nw-price">${o?'masz':fmtGr(it.price)}</span>`:''}</button>`}).join('')}</div>`:`<p class="acctmsg">Nic tu jeszcze nie masz.</p>`;
  const L=$('#shopList');L.innerHTML=h;
  L.querySelectorAll('[data-sel]').forEach(b=>b.onclick=()=>{const id=b.dataset.sel;if(chest&&T==='spec'&&slotSel!==null&&own(id)){if(!slotPut(slotSel,id)){saveGame();return shopRender(`Masz już ${SET_MAX} kości specjalne na stole. Najpierw zamień którąś na zwykłą.`)}const n=slotSel;slotSel=null;SHOP_SEL[shopMode+T]=id;saveGame();applyIdleDice();return shopRender(`${all[id].name} leży na miejscu ${n+1}.`)}SHOP_SEL[shopMode+T]=id;shopRender()});
  L.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>{const i=+b.dataset.slot;slotSel=slotSel===i?null:i;shopRender()});
  const c=L.querySelector('[data-slotclr]');if(c)c.onclick=()=>{slotPut(slotSel,'');saveGame();applyIdleDice();shopRender()};
  L.querySelectorAll('[data-slotput]').forEach(b=>b.onclick=()=>{const id=b.dataset.slotput,n=slotSel;if(!slotPut(n,id)){saveGame();return shopRender(`Masz już ${SET_MAX} kości specjalne na stole. Najpierw zamień którąś na zwykłą.`)}slotSel=null;saveGame();applyIdleDice();shopRender(`${SPECIAL[id].name} leży na miejscu ${n+1}.`)});
  L.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>buy(T,b.dataset.buy));
  L.querySelectorAll('[data-eq]').forEach(b=>b.onclick=()=>equip(T,b.dataset.eq))}}

/* ---------- strawa u karczmarza i narzędzia w skrzyni w nowym układzie ---------- */
{const st=document.createElement('style');st.textContent=`.nw-food{display:flex;flex-direction:column;gap:8px}.nw-fd{display:grid;grid-template-columns:48px 1fr auto;gap:10px;align-items:center;padding:8px 10px;border-radius:12px;background:#00000040;border:1px solid #8a6a3a44}
.nw-fd .mi{width:44px;height:44px}.nw-fd b{font:800 16px/1.1 "Alegreya Sans";color:#f6ead0}.nw-fd small{display:block;font:600 13px "Alegreya Sans";color:#cdbb98}.nw-fd small.plus{color:#b9e28f}.nw-fd .btn{margin:0;min-width:84px}.nw-fd.off{opacity:.5}
.nw-sil{display:flex;align-items:center;gap:10px}.nw-sil .mi{width:36px;height:36px}.nw-sil div{flex:1}.nw-sil .nw-prog{margin:4px 0 0}.nw-sil b{font:800 18px "Alegreya Sans";color:#f6ead0}
.nw-tools{display:grid;grid-template-columns:1fr 1fr;gap:8px}.nw-tl{display:flex;gap:8px;align-items:center;padding:8px;border-radius:12px;background:#00000040;border:1px solid #8a6a3a44}.nw-tl svg{width:36px;height:36px;color:#d8c8a8;fill:currentColor;flex:0 0 auto}.nw-tl b{font:800 13px/1.1 "Alegreya Sans";color:#f6ead0;display:block}.nw-tl small{font:600 12px "Alegreya Sans";color:#cdbb98}.nw-tl .nw-prog{height:7px;margin:4px 0 0}.nw-tl.none{opacity:.5}`;document.head.appendChild(st)}
trFood=function(){const o=trOv(),sh=o.querySelector('.sheet'),sil=trSily(),today=dayKey(),s=trS(); /* uczta odnawia się o północy czasu lokalnego (było UTC) */
  const fi=k=>typeof FOOD_ICO!=='undefined'&&FOOD_ICO[k]?`<svg class="mi" viewBox="0 0 512 512" style="color:#e9c873;fill:currentColor">${FOOD_ICO[k]}</svg>`:'';
  sh.innerHTML=`<div class="nw">${nwHd(fi('piwo'),'Strawa u karczmarza','Siły wracają same, '+silRg()+' na godzinę. Strawa stawia na nogi od razu.')}
    <div class="nw-card"><h4>Twoje siły</h4><div class="nw-sil">${nwIco('_sily','#e07a5a')}<div><b>${sil} / ${TR_MAX}</b><div class="nw-prog"><i style="width:${sil/TR_MAX*100}%"></i></div></div></div></div>
    <div class="nw-card"><h4>Jadłospis</h4><div class="nw-food">${TR_FOOD.map(f=>{const lack=f.need&&!trHave(f.need),used=f.daily&&s.feast===today,dis=lack||used||SAVE.gr<f.price||sil>=TR_MAX;
      return `<div class="nw-fd${dis?' off':''}">${fi(f.k)}<div><b>${f.name}</b><small class="plus">+${f.sily>=100?'do pełna':f.sily+' sił'}</small>${f.need?`<small>potrzeba 1: ${TR_MAT[f.need]} (masz ${trHave(f.need)})</small>`:''}${used?'<small>dziś już była</small>':''}</div><button type="button" class="btn ${dis?'':'p'}" data-f="${f.k}" ${dis?'disabled':''}>${fmtGr(f.price)}</button></div>`}).join('')}</div></div>
    <button type="button" class="btn nw-back" data-a="close">Wróć</button></div>`;
  sh.querySelector('[data-a="close"]').onclick=()=>o.classList.remove('show');
  sh.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const f=TR_FOOD.find(x=>x.k===b.dataset.f);if(SAVE.gr<f.price)return;if(f.need){if(!trHave(f.need))return;trTake(f.need)}
    SAVE.gr-=f.price;stat('grSpent',f.price);if(f.daily)s.feast=today;trSetSily(trSily()+f.sily);saveGame();try{walletRender();coinSfx(2)}catch(e){}
    trFood();if(TRL.el&&!TRL.el.hidden)trLabels()});
  o.classList.add('show')};
{const _r=shopRender;shopRender=function(note){_r(note);if(shopMode!=='chest'||shopTab!=='inv')return;const L=$('#shopList'),old=L.querySelector('.tr-tools');if(!old)return;const s=trS();
  const lbl=old.previousElementSibling;if(lbl&&lbl.classList.contains('lbl'))lbl.textContent='Narzędzia';
  old.outerHTML=`<div class="nw-tools">${Object.entries(TR_TOOLS).map(([k,t])=>{const d=s.tools[k]||0;return `<div class="nw-tl${d?'':' none'}">${trToolIco(k)}<div style="flex:1"><b>${t.name}</b><small>${d?`zostało ${d} z ${t.dur} wypraw`:'brak, kupisz na Targu'}</small><div class="nw-prog"><i style="width:${d/t.dur*100}%"></i></div></div></div>`}).join('')}</div>`}}

/* ================= WSZYSTKIE OKNA: wspólne tło, menu budynków z ikonami, menu gry, ustawienia, statystyki, zadania ================= */
const uiIco=(k,c)=>typeof UI_ICO!=='undefined'&&UI_ICO[k]?`<svg class="mi" viewBox="0 0 512 512" style="color:${c||'#e9c873'};fill:currentColor" aria-hidden="true">${UI_ICO[k]}</svg>`:'';
/* tło okien: ciemna skóra z ziarnem, złota podwójna ramka i ornamenty w narożnikach */
{const S=512,leather=cvs(S,S,g=>{g.fillStyle='#2e1d10';g.fillRect(0,0,S,S);lkGrain(g,S,S,701,14,5,.55);lkGrain(g,S,S,702,90,2,.35,'multiply');const R=rng(703);
    for(let i=0;i<70;i++){g.strokeStyle=`rgba(0,0,0,${.05+R()*.08})`;g.lineWidth=.6+R();g.beginPath();let x=R()*S,y=R()*S;g.moveTo(x,y);for(let k=0;k<4;k++){x+=(R()-.5)*40;y+=(R()-.5)*40;g.lineTo(x,y)}g.stroke()}}).toDataURL('image/jpeg',.82);window.NW_LEATHER=leather;
  const corner=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#d9b45a" stroke-width="2" stroke-linecap="round" opacity=".85"><path d="M6 58V14Q6 6 14 6h44"/><path d="M12 58V20q0-8 8-8h38" stroke-width="1"/><path d="M14 30c8 0 16-8 16-16M22 22q4-4 0-8q-4 4 0 8z"/></g><circle cx="14" cy="14" r="3" fill="#f0d488"/></svg>`;
  const cu=d=>'url("data:image/svg+xml,'+encodeURIComponent(d)+'")';
  const rot=(deg)=>corner.replace('<g ',`<g transform="rotate(${deg} 32 32)" `).replace('<circle ',`<circle transform="rotate(${deg} 32 32)" `);
  const st=document.createElement('style');st.textContent=`
  .ov .sheet{background:${cu(corner)} left 6px top 6px/54px no-repeat,${cu(rot(90))} right 6px top 6px/54px no-repeat,${cu(rot(270))} left 6px bottom 6px/54px no-repeat,${cu(rot(180))} right 6px bottom 6px/54px no-repeat,radial-gradient(ellipse at 50% 30%,#00000000 40%,#000000a8 100%),url(${leather}) 0 0/320px repeat,#2a1a0e;
    border:1px solid #c9a24a99;box-shadow:inset 0 0 0 5px #160c06cc,inset 0 0 0 6px #c9a24a55,inset 0 0 40px #000c,0 14px 50px #000d;padding:22px 20px}
  .ov .sheet h2,.ov .sheet h1{color:#f3dc9a;text-shadow:0 2px 0 #000,0 0 18px #e9c87333}
  .ov .sheet>h2:first-child,.ov .sheet .nw-hd h2,.ov .sheet>h1:first-child{position:relative;padding-bottom:10px}
  .ov .sheet>h2:first-child::after,.ov .sheet>h1:first-child::after{content:"";position:absolute;left:0;right:0;bottom:0;height:8px;background:${cu('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 8"><path d="M0 4h86M114 4h86" stroke="#c9a24a" stroke-width="1" opacity=".7"/><path d="M100 0l4 4-4 4-4-4z" fill="#e9c873"/></svg>')} center/100% 8px no-repeat}
  .ov .sheet[style*="center"]>h2:first-child::after,#start .sheet>h1::after{left:15%;right:15%}
  .nw-card{background:linear-gradient(160deg,#00000052,#0000002e);box-shadow:inset 0 1px 0 #ffffff0d}
  /* menu budynków: kafle z ikoną, opisem i strzałką */
  #modes{display:flex;flex-direction:column;gap:8px}#modes .btn{display:grid!important;grid-template-columns:46px 1fr 14px;grid-template-rows:auto auto;column-gap:12px;align-items:center;text-align:left;padding:10px 14px;min-height:64px;width:100%;
    background:linear-gradient(160deg,#4a2e18f0,#2a1a0ef0);color:#f6ead0;border:1px solid #c9a24a66;box-shadow:inset 0 1px 0 #ffffff14,0 3px 8px #0008;border-radius:14px;font:800 17px "Alegreya Sans"}
  #modes .btn .nw-mi{grid-row:1/3;width:46px;height:46px;border-radius:12px;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#6a4424,#1e1008);border:1px solid #e9c87355}#modes .btn .nw-mi .mi{width:30px;height:30px}
  #modes .btn small{grid-column:2;font:600 13px "Alegreya Sans";color:#cdbb98;margin:0}#modes .btn::after{content:"›";grid-column:3;grid-row:1/3;font:800 26px "Alegreya Sans";color:#e9c873}
  #modes .btn.s{background:linear-gradient(160deg,#3d6a5af0,#1e3a30f0);border-color:#7fd0b088}#modes .btn:disabled{opacity:.5}
  #start .sheet .tag{color:#cdbb98}#bBack,#loanBtn{border-radius:14px}
  /* menu w grze */
  .nw-menu-top{display:grid;gap:8px;margin:6px 0 12px}.nw-menu-top .btn{width:100%!important;margin:0!important}.nw-rules summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:10px;font:800 16px "Alegreya Sans";color:#f3dc9a}.nw-rules summary::-webkit-details-marker{display:none}.nw-rules summary .mi{width:26px;height:26px}.nw-rules summary::after{content:"▾";margin-left:auto;color:#e9c873}.nw-rules[open] summary::after{content:"▴"}
  .nw-rules p{font:500 14px/1.4 "Alegreya Sans";color:#e2d2b0}.nw-pts{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0}.nw-pts div{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:7px 10px;border-radius:10px;background:#00000048;font:600 13px/1.15 "Alegreya Sans";color:#e2d2b0}.nw-pts b{font:800 15px "Alegreya Sans";color:#f3dc9a;white-space:nowrap}
  /* ustawienia */
  #settings .nw-card .sl{margin:4px 0 10px}#settings .nw-card .langrow{margin:0}#settings .nw-card h4{display:flex;align-items:center;gap:8px}#settings .nw-card h4 .mi{width:20px;height:20px}#settings .vib{background:none;border:0;padding:0;margin:0}
  /* statystyki */
  .nw-stg{display:grid;grid-template-columns:1fr 1fr;gap:8px}.nw-stt{padding:8px 10px;border-radius:12px;background:#00000048;border:1px solid #8a6a3a33}.nw-stt b{display:block;font:800 20px/1.1 "Alegreya Sans";color:#f6ead0}.nw-stt small{font:600 12px/1.2 "Alegreya Sans";color:#cdbb98}
  .nw-stt.big{grid-column:span 2;display:flex;justify-content:space-around;text-align:center}.nw-stt.big>div b{font-size:28px}
  /* osiągnięcia, zadania, ranking, znajomi: wiersze jako karty */
  #achList>*,#qDay>*,#qWeek>*,#rankList>*,#frList>*,#frReq>*{background:#00000040;border:1px solid #8a6a3a33;border-radius:12px;padding:8px 10px;margin:0 0 8px}
  #questOv .duel{background:linear-gradient(160deg,#5a3a1288,#00000040);border:1px solid #e9c87366;border-radius:14px}
  #questOv .qh{margin-top:14px}#prep .nw-card .lbl{display:none}
  .ov .sheet .btn.p[id^=close],.ov .sheet #closeSettings,.ov .sheet #bBack,.ov .sheet .rmBack,.ov .sheet #prepBack{background:linear-gradient(#4a2e18,#2a1a0e);color:#e9d9b8;border:1px solid #c9a24a66}
  #end .sheet h2{font-size:40px}#end #endP{font:700 18px "Alegreya Sans";color:#f6ead0}
  `;document.head.appendChild(st)}
/* ikony w menu budynków */
document.querySelectorAll('#modes .btn,#loanBtn').forEach(b=>{if(b.querySelector('.nw-mi'))return;const i=uiIco(b.id);if(i)b.insertAdjacentHTML('afterbegin',`<span class="nw-mi">${i}</span>`)});
/* menu w grze: najważniejsze przyciski na górze, zasady w zwijanej karcie z punktacją w kafelkach */
{const sh=$('#menu .sheet');if(sh&&!sh.querySelector('.nw-menu-top')){const top=document.createElement('div');top.className='nw-menu-top';
  for(const id of ['closeMenu','newBtn','setBtnMenu','toStart'])top.appendChild($('#'+id));
  const det=document.createElement('details');det.className='nw-card nw-rules';det.innerHTML=`<summary>${uiIco('rules')}Zasady i punktacja</summary>`;
  [...sh.children].filter(x=>x.tagName!=='H2'||x!==sh.firstElementChild).forEach(x=>{if(x===top)return;if(x.tagName==='H2')return x.remove();if(x.tagName==='TABLE'){const g=document.createElement('div');g.className='nw-pts';g.innerHTML=[...x.querySelectorAll('tr')].map(r=>`<div><span>${r.cells[0].textContent}</span><b>${r.cells[1].textContent}</b></div>`).join('');x.replaceWith(g);det.appendChild(g)}else det.appendChild(x)});
  sh.appendChild(top);sh.appendChild(det);$('#closeMenu').classList.add('nw-go')}}
/* ustawienia w kartach */
{const sh=$('#settings .sheet');if(sh&&!sh.querySelector('.nw-card')){const card=(ico,t,els)=>{const c=document.createElement('div');c.className='nw-card';c.innerHTML=`<h4>${uiIco(ico)}${t}</h4>`;els.filter(Boolean).forEach(e=>c.appendChild(e));return c};
  const sl=[...sh.querySelectorAll('label.sl')],low=$('#lowChk').closest('label'),k2=[...sh.querySelectorAll('h2')][1],ver=$('#ver').closest('p'),done=$('#closeSettings');
  const cards=[card('lang','Język',[sh.querySelector('.langrow')]),card('snd','Dźwięk',sl.slice(0,3)),card('img','Obraz',[sl[3],low]),card('vib','Wibracje',[sh.querySelector('.vib')]),card('acct','Konto',[$('#acct2'),$('#cloudInfo')])];
  if(k2)k2.remove();const h=sh.querySelector('h2');cards.reverse().forEach(c=>h.after(c));ver.style.cssText='text-align:center;font-size:12px;opacity:.7';done.before(ver);
  const L=sh.querySelector('.langrow span');if(L)L.textContent='Language'}}
/* gra z karczmarzem: karty Poziom / Zakład / Gra do */
{const sh=$('#prep .sheet');if(sh&&!sh.querySelector('.nw-card')){const card=(t,els)=>{const c=document.createElement('div');c.className='nw-card';c.innerHTML=`<h4>${t}</h4>`;els.forEach(e=>e&&c.appendChild(e));return c};
  const lbls=sh.querySelectorAll('.lbl'),z=lbls[1];const zt=document.createElement('p');zt.className='acctmsg';zt.style.margin='0 0 6px';zt.innerHTML=z.querySelector('.muted').innerHTML;
  const c1=card('Poziom',[$('#diffs'),$('#diffDesc')]),c2=card('Zakład',[zt,$('#stakeIn'),$('#chips'),$('#prepWin')]),c3=card('Gra do',[$('#targetP').closest('label')]);
  lbls.forEach(l=>l.remove());sh.querySelector('h2').after(c1,c2,c3);$('#prepWin').style.cssText='color:#b9e28f;font-weight:700;margin:8px 0 0'}}
/* statystyki w kartach z kafelkami */
{const _sr=statsRender;statsRender=function(){_sr();const rows=[...document.querySelectorAll('#statList tr')].map(r=>[r.cells[0].textContent,r.cells[1].innerHTML]);if(rows.length<20)return;
  const t=(i,cls)=>`<div class="nw-stt ${cls||''}"><b>${rows[i][1]}</b><small>${rows[i][0]}</small></div>`;
  $('#statList').innerHTML=`<div class="nw-card"><h4>Partie</h4><div class="nw-stg"><div class="nw-stt big"><div><b>${rows[0][1]}</b><small>partii</small></div><div><b style="color:#b9e28f">${rows[1][1]}</b><small>wygrane</small></div><div><b style="color:#ff9a8a">${rows[2][1]}</b><small>przegrane</small></div></div>${[3,4,5].map(i=>t(i)).join('')}</div></div>
    <div class="nw-card"><h4>Tury i rzuty</h4><div class="nw-stg">${[6,7,8,9].map(i=>t(i)).join('')}</div></div>
    <div class="nw-card"><h4>Układy</h4><div class="nw-stg">${[10,11,12].map(i=>t(i)).join('')}</div></div>
    <div class="nw-card"><h4>Grosze</h4><div class="nw-stg">${[13,14,15,16,17,18,19].map(i=>t(i)).join('')}</div></div>`}}
/* mniejsza zawartość okien (cały arkusz w skali 0,85) i tytuł menu z powrotem */
{const st=document.createElement('style');st.textContent=`.ov .sheet{zoom:.85;max-height:calc(90vh / .85)}#kuPlay .sheet{zoom:1}`;document.head.appendChild(st);
  const sh=$('#menu .sheet');if(sh&&!sh.querySelector('h2')){const h=document.createElement('h2');h.textContent='Menu';sh.prepend(h)}}
/* ramka okna jako osobna warstwa NAD treścią: przewijany tekst chowa się pod ramką i ornamentami */
{const corner=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#d9b45a" stroke-width="2.2" stroke-linecap="round"><path d="M6 58V14Q6 6 14 6h44"/><path d="M12 58V20q0-8 8-8h38" stroke-width="1.1"/><path d="M14 30c8 0 16-8 16-16M22 22q4-4 0-8q-4 4 0 8z"/></g><circle cx="14" cy="14" r="3.2" fill="#f0d488"/></svg>`;
  const cu='url("data:image/svg+xml,'+encodeURIComponent(corner)+'")';
  const st=document.createElement('style');st.textContent=`
  .ov .sheet{background:radial-gradient(ellipse at 50% 30%,#00000000 40%,#00000090 100%),url(${window.NW_LEATHER}) 0 0/320px repeat,#2a1a0e;border:0!important;box-shadow:0 14px 50px #000d!important}
  .nw-frame{position:fixed;pointer-events:none;z-index:2;border-radius:18px;border:11px solid #1e1209;box-shadow:inset 0 0 0 1.5px #c9a24aaa,0 0 0 1.5px #c9a24acc,inset 0 10px 14px -8px #000c,inset 0 -10px 14px -8px #000c;display:none}
  .ov.show>.nw-frame{display:block}
  .nw-frame i{position:absolute;width:46px;height:46px;background:${cu} center/contain no-repeat;filter:drop-shadow(0 1px 1px #000)}
  .nw-frame i:nth-child(1){left:-9px;top:-9px}.nw-frame i:nth-child(2){right:-9px;top:-9px;transform:scaleX(-1)}.nw-frame i:nth-child(3){left:-9px;bottom:-9px;transform:scaleY(-1)}.nw-frame i:nth-child(4){right:-9px;bottom:-9px;transform:scale(-1,-1)}
  .ov .sheet{padding:30px 24px 26px!important}`;document.head.appendChild(st);
  /* skóra jako tło (bez ornamentów, te są na ramce) */
  const place=(ov)=>{const sh=ov.querySelector(':scope>.sheet');if(!sh)return;let f=ov.querySelector(':scope>.nw-frame');if(!f){f=document.createElement('div');f.className='nw-frame';f.innerHTML='<i></i><i></i><i></i><i></i>';ov.appendChild(f);new ResizeObserver(()=>place(ov)).observe(sh)}
    const r=sh.getBoundingClientRect();if(!r.width){f.style.display='none';return}f.style.display='';Object.assign(f.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'})};
  const all=()=>document.querySelectorAll('.ov').forEach(ov=>{if(ov.id==='kuPlay')return;place(ov)});
  all();new MutationObserver(ms=>{for(const m of ms){const t=m.target;if(t.classList&&t.classList.contains('ov'))place(t);else if(t.nodeType===1&&t.parentElement&&t.parentElement.classList.contains('ov'))place(t.parentElement)}}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class','style'],childList:true});
  addEventListener('resize',all)}

/* ================= STOJAK NA NARZĘDZIA: naprawa, żelazne i stalowe narzędzia ================= */
var TT_MAX=[10,20,30],TT_NAME=['Zwykł','Żelazn','Stalow'],TT_FEM={wedka:1,dymiarka:1};
var TT_FIX=[{zelazo:1,wegiel:1},{zelazo:2,wegiel:1},{stal:1,zelazo:1}];var TT_COST={fix:{zelazo:1,wegiel:1},1:{zelazo:3,drewno:2},2:{stal:2,zelazo:1,drewno:2}};
function ttTier(k){const s=trS();s.ttier=s.ttier||{};return s.tools[k]>0?(s.ttier[k]||0):0}
function ttMax(k){return TT_MAX[ttTier(k)]}
var TT_FULL={toporek:['Żelazny toporek','Stalowy toporek'],kilof:['Żelazny kilof','Stalowy kilof'],wedka:['Żelazna wędka','Stalowa wędka'],dymiarka:['Żelazna dymiarka','Stalowa dymiarka']};
function ttName(k,t){t=t==null?ttTier(k):t;return t?TT_FULL[k][t-1]:TR_TOOLS[k].name}
const ttCan=c=>Object.entries(c).every(([m,n])=>trHave(m)>=n),ttPay=c=>{for(const [m,n] of Object.entries(c))for(let i=0;i<n;i++)trTake(m)};
/* wyprawa zapamiętuje poziom narzędzia; łup +1 (żelazne) albo +2 (stalowe) do każdego surowca */
{const _g=trGo;trGo=function(k){const p=TR_PLACES[k],t=p&&p.tool?ttTier(p.tool):0;_g(k);const s=trS();if(s.exp&&s.exp.p===k&&!s.exp.bare&&t)s.exp.tier=t;if(p&&p.tool&&!(s.tools[p.tool]>0)&&s.ttier)delete s.ttier[p.tool];saveGame()}}
{const _c=trClaim;trClaim=function(){const s=trS(),e=s.exp?Object.assign({},s.exp):null;_c();if(!e||s.exp||!e.tier)return;const p=TR_PLACES[e.p];if(!p||!p.loot)return;for(const m of Object.keys(p.loot))trAdd(m,e.tier);saveGame();setTimeout(()=>toast(`${e.tier===2?'Stalowe':'Żelazne'} narzędzie: +${e.tier} do każdego surowca.`),1400)}}
{const st=document.createElement('style');st.textContent='.nw-act{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:8px 0 0;margin-top:8px;border-top:1px solid #e9c87322}.nw-act b{font:800 14px "Alegreya Sans";color:#f6ead0}.nw-act small{display:block;font:600 12px "Alegreya Sans";color:#cdbb98}.nw-act .nw-cost{margin-top:4px}.nw-act .btn{margin:0!important;min-width:86px;width:auto!important;padding:8px 12px;min-height:40px}';document.head.appendChild(st)}
function stSheet(note){const o=trOv(),sh=o.querySelector('.sheet'),s=trS();
  const costRow=c=>`<div class="nw-cost" style="justify-content:flex-start">${Object.entries(c).map(([m,n])=>`<span class="${trHave(m)>=n?'':'no'}">${matIco(m)}${n}</span>`).join('')}</div>`;
  const card=k=>{const t=ttTier(k),d=s.tools[k]||0,mx=TT_MAX[t];
    const row=(lab,sub,c,attr)=>`<div class="nw-act"><div><b>${lab}</b>${sub?`<small>${sub}</small>`:''}${costRow(c)}</div><button type="button" class="btn ${ttCan(c)?'p':''}" ${attr} ${ttCan(c)?'':'disabled'}>${attr.startsWith('data-fix')?'Napraw':'Wykuj'}</button></div>`;
    const acts=[];if(d>0&&d<mx)acts.push(row(`Naprawa do ${mx} wypraw`,'',TT_FIX[t],`data-fix="${k}"`));
    for(const nt of [1,2])if(nt>t)acts.push(row(ttName(k,nt),`${TT_MAX[nt]} wypraw · łup +${nt}`,TT_COST[nt],`data-up="${k}" data-t="${nt}"`));
    return `<div class="nw-opp"><div class="nw-tl${d?'':' none'}" style="background:none;border:0;padding:0">${trToolIco(k)}<div style="flex:1"><b style="font-size:16px">${d?ttName(k):TR_TOOLS[k].name}</b><small>${d?`zostało ${d} z ${mx} wypraw${t?` · łup +${t}`:''}`:'brak (zwykłe kupisz na Targu albo wykuj tutaj)'}</small><div class="nw-prog"><i style="width:${d/mx*100}%"></i></div></div></div>
      ${acts.length?acts.join(''):'<p class="nw-note">Najlepsze narzędzie, w pełni sprawne.</p>'}</div>`};
  sh.innerHTML=`<div class="nw">${nwHd(trToolIco('toporek').replace('<svg','<svg class="mi" style="color:#d8c8a8;fill:currentColor"'),'Stojak na narzędzia','Naprawiasz tu narzędzia i wykuwasz lepsze. Żelazne i stalowe dłużej służą i przynoszą więcej z każdej wyprawy.')}
    ${note?nwSt(note,'good'):''}<div class="nw-card"><h4>Masz w zapasach</h4><div class="nw-grid">${['drewno','wegiel','zelazo','stal'].map(m=>nwMat(m,trHave(m))).join('')}</div></div>
    ${Object.keys(TR_TOOLS).map(card).join('')}<button type="button" class="btn nw-back" data-a="close">Wróć do Kuźni</button></div>`;
  sh.querySelectorAll('[data-fix]').forEach(b=>b.onclick=()=>{const k=b.dataset.fix;if(!(s.tools[k]>0)||!ttCan(TT_FIX[ttTier(k)]))return;ttPay(TT_FIX[ttTier(k)]);s.tools[k]=ttMax(k);saveGame();try{coinSfx(2);vibe(20)}catch(e){}stSheet(`${ttName(k)}: naprawiony, ${ttMax(k)} wypraw.`)});
  sh.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{const k=b.dataset.up,t=+b.dataset.t;if(!ttCan(TT_COST[t]))return;ttPay(TT_COST[t]);s.ttier=s.ttier||{};s.tools[k]=TT_MAX[t];s.ttier[k]=t;saveGame();try{coinSfx(4);vibe(30)}catch(e){}stSheet(`Wykute: ${ttName(k)}. Służy ${TT_MAX[t]} wypraw.`)});
  sh.querySelector('[data-a=close]').onclick=()=>o.classList.remove('show');o.classList.add('show')}
{const _ft=forgeTap;forgeTap=function(k){if(k==='stojak')return stSheet();return _ft(k)}}
if(typeof KUZ_SPOTS!=='undefined'&&KUZ_SPOTS.stojak)KUZ_SPOTS.stojak.sub='Naprawa i lepsze narzędzia';
/* zużycie w oknie miejsca i w skrzyni według poziomu narzędzia */
{const _ts=trSheet;trSheet=function(k){_ts(k);const p=TR_PLACES[k];if(!p||p.opp||!p.loot)return;const t=ttTier(p.tool),d=trS().tools[p.tool]||0;if(!d)return;
  const tiles=document.querySelectorAll('#trOv .nw-card .nw-grid');if(tiles[1]){const last=tiles[1].lastElementChild;if(last)last.outerHTML=nwTile(nwTool(p.tool),`${d}/${TT_MAX[t]}`,ttName(p.tool)+': zostało')}
  if(t&&tiles[0])tiles[0].innerHTML=Object.entries(p.loot).map(([m,[a,b]])=>nwMat(m,`${a+t}–${b+t}`,'out')).join('')}}
{const _r=shopRender;shopRender=function(note){_r(note);if(shopMode!=='chest'||shopTab!=='inv')return;const s=trS();const box=$('#shopList .nw-tools');if(!box)return;
  box.innerHTML=Object.entries(TR_TOOLS).map(([k,t])=>{const d=s.tools[k]||0,mx=ttMax(k);return `<div class="nw-tl${d?'':' none'}">${trToolIco(k)}<div style="flex:1"><b>${d?ttName(k):t.name}</b><small>${d?`zostało ${d} z ${mx} wypraw`:'brak, kupisz na Targu'}</small><div class="nw-prog"><i style="width:${d/mx*100}%"></i></div></div></div>`}).join('')}}

/* ================= poprawki ekonomii (przegląd 5.12) ================= */
/* skup duplikatów Kości kowala: było 100/200/400 = nieskończone grosze */
KU_REFUND=[20,40,80];
/* łatwy karczmarz: przy ×1,2 nawet dobra gra traciła grosze */
DIFF.easy.mult=1.6;DIFF.easy.desc='Karczmarz gra nieuważnie. Wygrana: stawka × 1,6. Zakład najwyżej 50 gr.';
/* nowe wagi oczek (symulacja, 3 kości mistrzowskie, pkt na turę względem zwykłych): zwykłe +3–6%, rzadkie +8–12%, legendarne +15–23% */
var ECO_W={kowal:[[1.15,1,1,1,1.15,1],'Jedynka i piątka wypadają odrobinę częściej.'],
  pielgrzym:[[1.25,1.15,1.15,1.15,1.1,.4]],
  drwal:[[1.5,1.3,1.3,1,1.1,1],'Dwójka i trójka wypadają częściej, jedynka też. Dobra do trójek.'],
  rybak:[[1.4,1.2,1,1.2,1.15,1.2],'Parzyste oczka i jedynka wypadają częściej.'],
  gornik:[[1.4,1,1,1.9,1.2,1],'Czwórka wypada prawie dwa razy częściej, jedynka też trochę częściej. Trzy czwórki to 400 punktów.'],
  parobek:[[1.4,1,1.6,1,1.35,1],'Trójka wypada wyraźnie częściej, jedynka i piątka trochę częściej.'],
  kupiec:[[1.2,1,1,1,2.1,1],'Piątka wypada dwa razy częściej, jedynka odrobinę częściej.'],
  mnich:[[1.55,1,1.3,1,1.5,1]],
  diabel:[[1.3,1,1,1,1,2.6],'Szóstka wypada ponad dwa razy częściej, jedynka też trochę częściej. Najlepsza w parze lub trójce.'],
  zboj:[[0,1,1,1,3.2,2.6],'Jedynka nie wypada nigdy, ale piątka i szóstka wypadają bardzo często.'],
  najem:[[1.3,1,1,1,1.7,1.7],'Jedynka, piątka i szóstka wypadają częściej.'],
  rycerz:[[1.9,1,1,1,1.4,1.7]]};
for(const [k,[w,d]] of Object.entries(ECO_W)){
  if(k==='kowal'){if(d)SCHEM.kowal.desc=d;for(const q of [0,1,2]){const x=SPECIAL['kowal'+q];x.w=kuW(W6(w),q);x.desc=x.desc.replace(/Jedynka i piątka wypadają częściej\./,d)}continue}
  const b=SPECIAL[k];b.w=W6(w);if(d){b.desc=d;SCHEM[k].desc=d}
  for(const q of [0,1,2]){const x=SPECIAL[k+'_k'+q];if(!x)continue;x.w=kuW(b.w,q);x.desc=b.desc+' Wykuta w Twojej kuźni. Siła bonusu: '+Math.round(KU_PWR[q]*100)+'%.'}}
/* tabliczki na mapie dla miejsc z przeciwnikami: zamiast „Odbierz łup” / „Wraca za” */
{const _tl=trLabels;trLabels=function(){_tl();const e=trExp(),s=oppS();
  for(const [k,p] of Object.entries(TR_PLACES)){if(!p.opp)continue;const b=TRL.labels[k];if(!b)continue;let st='';
    if(s.duel&&s.duel.p===k)st='Przeciwnik czeka!';else if(e&&e.p===k)st=trNow()>=e.t1?'Na miejscu!':'W drodze, '+trLeft(e.t1-trNow());else continue;
    b.classList.toggle('hot',st!==''&&!st.startsWith('W drodze'));b.innerHTML=`<b>${p.name}</b><small>${st}</small>`}}}
/* Plansza zwycięzcy: schemat za wygrany turniej (stat 'tournWins' idzie przez questTick) */
{const _qt=questTick;questTick=function(k,n){if(k==='tournWins'){const s=oppS();if(!s.bsch['b:zwyc']){s.bsch['b:zwyc']=1;setTimeout(()=>toast('Za wygrany turniej: schemat Planszy zwycięzcy! Zrobisz ją w Warsztacie stolarza we wsi.',6000),2500)}}return _qt(k,n)}}

/* ================= WARSZTAT STOLARZA: przód domu z beczkami w prawym dole wsi (Zajazd na górze tego domu) ================= */
delete HOM_SPOTS.warsztat;
BLD_INFO.warsztat={name:'Warsztat stolarza',sub:'Plansze i stoły'};
PICON.saw='<path d="M3 15l12-12 3 3L6 18zM9 9l2 2M12 6l2 2M6 12l2 2M15 15l6 6" fill="none" stroke="currentColor" stroke-width="2"/>';
PSPOTS.warsztat={r:[.45,.70,1,.80],a:[.72,.735],icon:'saw'};PSPOTS.poczta.r=[.69,.592,1,.70]; /* przód domu z beczkami (prawy dół), Zajazd zostaje na górze tego domu */
{const z=document.querySelector('#vPaint .vp-hit[aria-label="Zajazd"]');if(z)z.style.height=(.70-.592)*100+'%'}
(function wskSpot(){const V=VIL,img=document.querySelector('#vPaint .vp-img');if(!V||!V.paint||!img)return; /* wioska już zbudowana: dołóż strefę i tabliczkę */
  if(img.querySelector('.vp-hit[data-k=warsztat]'))return;const h=document.createElement('button');h.type='button';h.className='vp-hit';h.dataset.k='warsztat';h.setAttribute('aria-label',BLD_INFO.warsztat.name);
  const [x0,y0,x1,y1]=PSPOTS.warsztat.r;Object.assign(h.style,{left:x0*100+'%',top:y0*100+'%',width:(x1-x0)*100+'%',height:(y1-y0)*100+'%'});h.onclick=()=>vTap('warsztat');img.appendChild(h);V.bld.warsztat={anchor:null};
  if(V.loaded){vPaintLabels();vPaintLayout();try{vBadges()}catch(e){}}})();
/* wnętrze: obrazek v/warsztat.jpg (pion 941×1672); dopóki go nie ma, okno warsztatu otwiera się prosto z mapy */
var WSK_SPOTS={
  stol:{r:[0,.50,.47,.76],a:[.25,.50],icon:'saw',name:'Stół stolarski',sub:'Plansze i stoły ze schematów'},
  door:{r:[.3,.86,.7,1],a:[.5,.93],icon:'door',name:'Wróć do wioski',sub:'Wyjście na plac'}};
var WSK={el:null,labels:{},img:null};
(function(){const im=new Image();im.onload=()=>{WSK.img=true};im.onerror=()=>{WSK.img=false};im.src='v/warsztat.jpg?v='+VERSION})();
{const st=document.createElement('style');st.textContent='#wsk{position:fixed;inset:0;z-index:3;overflow:hidden;background:#0c0705}#wsk .vp-bg{position:absolute;inset:-40px;background:#1a0e07 url(v/warsztat.jpg) center/cover;filter:blur(26px) brightness(.4)}body.inwsk #herald{display:none}';document.head.appendChild(st)}
function wskBuild(){if(WSK.el)return;const el=document.createElement('div');el.id='wsk';el.hidden=true;
  el.innerHTML=`<div class="vp-bg"></div><div class="tv-img"><img alt="Warsztat stolarza"></div><div class="tv-labels"></div><div class="tv-top"><button type="button" class="tv-back" id="wskBack">← Wioska</button><span class="tv-purse" id="wskPurse"></span></div><div class="tv-name">Warsztat stolarza</div>`;
  document.body.appendChild(el);WSK.el=el;const img=el.querySelector('.tv-img');
  for(const [k,sp] of Object.entries(WSK_SPOTS)){const h=document.createElement('button');h.type='button';h.className='vp-hit';h.setAttribute('aria-label',sp.name);const [x0,y0,x1,y1]=sp.r;Object.assign(h.style,{left:x0*100+'%',top:y0*100+'%',width:(x1-x0)*100+'%',height:(y1-y0)*100+'%'});h.onclick=()=>wskTap(k);img.appendChild(h);
    const b=document.createElement('button');b.type='button';b.className='vl pl';b.innerHTML=`<b><svg viewBox="0 0 24 24" aria-hidden="true">${sp.icon==='door'?KUZ_ICON.door:sp.icon==='scroll'?KUZ_ICON.scroll:PICON.saw}</svg>${sp.name}</b><small>${sp.sub}</small>`;b.onclick=()=>wskTap(k);el.querySelector('.tv-labels').appendChild(b);WSK.labels[k]=b}
  $('#wskBack').onclick=wskHide;const im=el.querySelector('img');im.onload=wskLayout;im.src='v/warsztat.jpg?v='+VERSION;addEventListener('resize',()=>setTimeout(wskLayout,120))}
function wskLayout(){if(!WSK.el||WSK.el.hidden)return;const W=innerWidth,H=innerHeight,ar=941/1672,box=WSK.el.querySelector('.tv-img');let w,h;if(W/H<ar){w=W*1.03;h=w/ar;if(h>H*1.15){h=H*1.15;w=h*ar}}else{h=H;w=h*ar}
  const x=(W-w)/2,y=(H-h)*.5;Object.assign(box.style,{width:w+'px',height:h+'px',left:x+'px',top:y+'px'});
  for(const [k,b] of Object.entries(WSK.labels)){const [ax,ay]=WSK_SPOTS[k].a;let lx=x+ax*w,ly=y+ay*h;const bw=(b.offsetWidth||150)/2+6;lx=Math.max(bw,Math.min(W-bw,lx));ly=Math.max(70,Math.min(H-60,ly));b.style.left=lx+'px';b.style.top=ly+'px'}
  $('#wskPurse').textContent=fmtGr(SAVE.gr)}
function wskOpen(){if(WSK.img!==true){try{sfxUI()}catch(e){}return wsSheet()}wskBuild();WSK.el.hidden=false;document.body.classList.add('inwsk');wskLayout();requestAnimationFrame(wskLayout);try{sfxUI()}catch(e){}}
function wskHide(){if(!WSK.el)return;WSK.el.hidden=true;document.body.classList.remove('inwsk')}
function wskTap(k){try{sfxUI()}catch(e){}if(k==='door')return wskHide();if(k==='stol')return wsSheet()}
{const _ob=openBuilding;openBuilding=function(b){if(b==='warsztat')return wskOpen();return _ob(b)}}
{const _hs=hideScenes;hideScenes=function(){try{wskHide()}catch(e){}return _hs()}}
/* schematy plansz i stołów: siatka kart jak w Kuźni, na regale w warsztacie */
function btSchSheet(){const o=trOv(),sh=o.querySelector('.sheet'),s=oppS(),E=Object.entries(BT),n=E.filter(([k])=>s.bsch[k]).length;
  const tn=k=>(k[0]==='t'?['Zwykły','Rzadki','Legendarny']:SCH_R)[BT[k].r];
  const card=([k,v])=>{const r=v.r;if(!s.bsch[k])return `<div class="nw-sc r${r} lock"><div class="nw-q-ico">?</div><span class="nw-tag r${r}">${tn(k)}</span><p>${btFrom(k)||'Od przeciwników na szlaku'}</p></div>`;
    const have=owned(btKind(k),btId(k));return `<div class="nw-sc r${r}" data-bk="${k}"><img src="${preview(btKind(k),btId(k))}" alt="" style="object-fit:cover;border-radius:10px;width:100%;max-width:120px;height:auto;aspect-ratio:1"><b>${v.name}</b><span class="nw-tag r${r}">${tn(k)}</span><p>${have?'Masz już w skrzyni':v.desc}</p>${have?'':nwCost(v.need)}</div>`};
  const grp=(p,t)=>`<div class="nw-lab" style="margin-top:12px">${t}</div><div class="nw-sgrid">${E.filter(([k])=>k[0]===p).sort((a,b)=>(a[1].r-b[1].r)||((s.bsch[b[0]]?1:0)-(s.bsch[a[0]]?1:0))).map(card).join('')}</div>`;
  sh.innerHTML=`<div class="nw">${nwHd(`<svg viewBox="0 0 24 24" style="width:30px;height:30px;color:#e9c873">${PICON.saw}</svg>`,'Schematy plansz i stołów',`Znalezione: ${n} z ${E.length}. Dotknij schematu, żeby od razu iść z nim do stołu stolarskiego.`)}
    ${grp('b','Plansze')}${grp('t','Stoły')}<button type="button" class="btn nw-back" data-a="close">Wróć</button></div>`;
  sh.querySelectorAll('[data-bk]').forEach(b=>b.onclick=()=>{WS_SEL=b.dataset.bk;wsSheet()});
  sh.querySelector('[data-a=close]').onclick=()=>o.classList.remove('show');o.classList.add('show')}
WSK_SPOTS=Object.assign({schematy:{r:[.30,.22,.62,.52],a:[.47,.29],icon:'scroll',name:'Schematy',sub:'Przepisy na plansze i stoły'}},WSK_SPOTS);
{const _wt=wskTap;wskTap=function(k){if(k==='schematy'){try{sfxUI()}catch(e){}return btSchSheet()}return _wt(k)}}
/* miniatury plansz i stołów ze schematów: obrazki v/bt/<id>.jpg (kwadrat), gdy są; inaczej stary podgląd z tekstury */
/* miniatury z renderu 3D gry (v/th): d_=kość, b_=plansza, t_=stół */
var TH_HAS=new Set('b_birch b_ebony b_felt b_oak b_royal b_sb_bagdab b_sb_inkrust b_sb_kamien b_sb_klasztor b_sb_zboj b_sb_zwyc b_walnut d_bone d_crimson d_diabel d_diabel_k0 d_diabel_k1 d_diabel_k2 d_drwal d_drwal_k0 d_drwal_k1 d_drwal_k2 d_ebony d_gold d_gornik d_gornik_k0 d_gornik_k1 d_gornik_k2 d_hazard d_hazard_k0 d_hazard_k1 d_hazard_k2 d_iron d_ivory d_jade d_kowal0 d_kowal1 d_kowal2 d_krol d_krol_k0 d_krol_k1 d_krol_k2 d_krzywa d_krzywa_k0 d_krzywa_k1 d_krzywa_k2 d_kupiec d_kupiec_k0 d_kupiec_k1 d_kupiec_k2 d_mnich d_mnich_k0 d_mnich_k1 d_mnich_k2 d_najem d_najem_k0 d_najem_k1 d_najem_k2 d_oak d_parobek d_parobek_k0 d_parobek_k1 d_parobek_k2 d_pielgrzym d_pielgrzym_k0 d_pielgrzym_k1 d_pielgrzym_k2 d_pszczel d_pszczel_k0 d_pszczel_k1 d_pszczel_k2 d_rybak d_rybak_k0 d_rybak_k1 d_rybak_k2 d_rycerz d_rycerz_k0 d_rycerz_k1 d_rycerz_k2 d_szczesc d_szczesc_k0 d_szczesc_k1 d_szczesc_k2 d_upior d_upior_k0 d_upior_k1 d_upior_k2 d_vip d_xmas d_zboj d_zboj_k0 d_zboj_k1 d_zboj_k2 t_cloth t_noble t_pine t_st_beczki t_st_pszczel t_st_ruiny t_st_rybacki t_st_srebro t_st_tarcze t_stone t_tavern'.split(' '));
function thUrl(kind,id){const p=kind==='skin'||kind==='spec'?'d_':kind==='board'?'b_':kind==='table'?'t_':'';return p&&TH_HAS.has(p+id)?'v/th/'+p+id+'.jpg?v='+VERSION:''}
{const _pv=preview;preview=function(kind,id){return thUrl(kind,id)||_pv(kind,id)}}
/* stolarz we wnętrzu warsztatu: gada jak kowal */
WSK_SPOTS.stol.r=[0,.56,.36,.82];WSK_SPOTS.stol.a=[.18,.565];WSK_SPOTS.schematy.r=[.31,.22,.66,.50];WSK_SPOTS.schematy.a=[.6,.215];
var WSK_TALK={hello:['Witaj w warsztacie! Uważaj na wióry.','O, jesteś! Masz jakiś schemat? Zrobimy z niego coś pięknego.','Drewno, żelazo i trochę cierpliwości. Tyle trzeba.'],
  idle:['Dobra plansza zaczyna się od suchej deski.','Schematy plansz i stołów zdobędziesz od przeciwników na szlaku.','Węgiel i żelazo przynieś z Kuźni, deski z lasu.','Ta beczka? Kiedyś postawimy na niej planszę.','Najpierw przymierz, potem tnij.'],
  poke:['Ej, pod strug nie wchodź!','Ostrożnie, piła ostra.','Chcesz pomóc? Zamiataj wióry.','Hehe, łaskocze! Wróćmy do roboty.']};
WSK.T={timer:0,hide:0,last:''};
function wskPick(l){let t;do{t=l[Math.floor(Math.random()*l.length)]}while(l.length>1&&t===WSK.T.last);WSK.T.last=t;return t}
function wskSay(t){if(!WSK.el||WSK.el.hidden)return;let b=WSK.el.querySelector('.tv-say');if(!b){b=document.createElement('div');b.className='tv-say small';b.setAttribute('role','status');WSK.el.querySelector('.tv-labels').appendChild(b)}
  b.textContent=t;b.classList.remove('show');void b.offsetWidth;b.classList.add('show');
  const r=WSK.el.querySelector('.tv-img').getBoundingClientRect(),W=innerWidth,bw=Math.min(170,W-24);b.style.maxWidth=bw+'px';const half=(b.offsetWidth||bw)/2,x=r.left+r.width*.33,cx=Math.max(half+8,Math.min(W-half-8,x));
  b.style.left=cx+'px';b.style.top=Math.max(70,r.top+r.height*.375)+'px';b.style.setProperty('--tail',(x-cx)+'px');
  clearTimeout(WSK.T.hide);WSK.T.hide=setTimeout(()=>b.classList.remove('show'),4200)}
function wskIdle(){clearTimeout(WSK.T.timer);WSK.T.timer=setTimeout(()=>{if(WSK.el&&!WSK.el.hidden&&!document.querySelector('.ov.show'))wskSay(wskPick(WSK_TALK.idle));if(WSK.el&&!WSK.el.hidden)wskIdle()},9000+Math.random()*6000)}
{const _wb=wskBuild;wskBuild=function(){const first=!WSK.el;_wb();if(!first)return;const img=WSK.el.querySelector('.tv-img'),p=document.createElement('button');p.type='button';p.className='vp-hit';p.setAttribute('aria-label','Zagadaj do stolarza');
  Object.assign(p.style,{left:'26%',top:'38%',width:'26%',height:'38%',zIndex:2});p.onclick=()=>{wskSay(wskPick(WSK_TALK.poke));wskIdle()};img.appendChild(p)}}
{const _wo=wskOpen;wskOpen=function(){_wo();if(WSK.el&&!WSK.el.hidden){setTimeout(()=>wskSay(wskPick(WSK_TALK.hello)),700);wskIdle()}}}
{const _wh=wskHide;wskHide=function(){clearTimeout(WSK.T&&WSK.T.timer);_wh()}}
/* ---------- minigra przy stole stolarskim: piłowanie po linii + struganie w rytm; wynik = jakość roboty ---------- */
var WQ_N=['zwykła','dobra','mistrzowska'];
{const st=document.createElement('style');st.textContent=`
#wsg{position:fixed;inset:0;z-index:60;background:radial-gradient(circle at 50% 30%,#3a2614,#120a05 75%);display:flex;flex-direction:column;align-items:center;touch-action:none;user-select:none;-webkit-user-select:none}
#wsg[hidden]{display:none}
#wsg .wg-top{width:100%;max-width:520px;padding:calc(10px + env(safe-area-inset-top)) 16px 6px;text-align:center;color:#f3e3c0}
#wsg .wg-top b{display:block;font:700 22px/1.1 "Alegreya SC",serif;color:#f0cf7a}
#wsg .wg-top span{font:500 14px/1.3 "Alegreya Sans";color:#e2d2b0}
#wsg .wg-steps{display:flex;gap:6px;justify-content:center;margin:6px 0 0}
#wsg .wg-steps i{width:34px;height:5px;border-radius:3px;background:#5a4128}#wsg .wg-steps i.on{background:#e9c873}
#wsg canvas{flex:1;width:100%;max-width:520px;min-height:0;display:block}
#wsg .wg-res{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(320px,86vw);background:linear-gradient(#3b2614,#26170b);border:2px solid #b8892e;border-radius:16px;padding:18px;text-align:center;color:#f3e3c0;box-shadow:0 10px 40px #000c}
#wsg .wg-res b{display:block;font:700 22px/1.15 "Alegreya SC",serif;margin:0 0 6px}
#wsg .wg-res p{margin:0 0 12px;font:500 14px/1.35 "Alegreya Sans"}
#wsg .wg-res .q0{color:#e8dcc4}#wsg .wg-res .q1{color:#9fd0ff}#wsg .wg-res .q2{color:#f3c75a}#wsg .wg-res .qf{color:#ff8a7a}
#wsg .wg-bar{height:8px;border-radius:4px;background:#2a1a0c;margin:0 0 12px;overflow:hidden}#wsg .wg-bar i{display:block;height:100%;background:linear-gradient(90deg,#c0583a,#e9c873,#f6e08a)}
.nw-q3.q1{color:#9fd0ff}.nw-q3.q2{color:#f3c75a}`;document.head.appendChild(st)}
function wsGame(k,done){const v=BT[k],stone=!!v.need.kamien,el=document.createElement('div');el.id='wsg';
  el.innerHTML=`<div class="wg-top"><b>${v.name}</b><span class="wg-t"></span><div class="wg-steps"><i class="on"></i><i></i></div></div><canvas></canvas>`;document.body.appendChild(el);
  const cv=el.querySelector('canvas'),g=cv.getContext('2d'),T1=el.querySelector('.wg-t'),dpr=Math.min(2,devicePixelRatio||1);let W=0,H=0;
  const size=()=>{const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0)};size();
  const plank=woodTex(1024,256,stone?{planks:1,h:30,s:6,l:62,lv:6,seed:5,knots:false,nails:false,gap:5,lw:.5,blot:4,scratch:30,seam:0}:{planks:1,h:30,s:46,l:44,lv:6,seed:5,knots:true,nails:false,gap:2.4,lw:1.2,blot:3,scratch:4,seam:0});
  const R=rng(Date.now()%9973),ph=[R()*6,R()*6],amp=[.16+R()*.06,.07+R()*.04];let raf=0,stage=1,px=null,acc=[],path=[],t0=0,dust=[],s1=0,s2=0,strokes=[],last=0;
  const lineX=(y,pw)=>W/2+pw*(amp[0]*Math.sin(y/H*5.2+ph[0])+amp[1]*Math.sin(y/H*13+ph[1]));
  const pt=e=>{const r=cv.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}};
  cv.onpointerdown=e=>{cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);px=pt(e).x;if(stage===2)plane()};cv.onpointermove=e=>{if(stage===1&&(e.buttons||e.pointerType==='touch'))px=pt(e).x};
  /* etap 1: piła sama idzie w dół, palcem trzymasz ją na linii ołówka */
  const DUR=7000;
  function saw(ts){if(!t0){t0=ts;last=ts}const t=Math.min(1,(ts-t0)/DUR),pw=Math.min(W*.62,300),x0=W/2-pw/2,top=H*.06,bot=H*.94,y=top+(bot-top)*t;
    if(px===null)px=lineX(top,pw);const lx=lineX(y,pw);cv.__lx=lineX(y+(bot-top)/DUR*60,pw);const err=Math.abs(px-lx),a=Math.max(0,1-err/(pw*.11));if(ts-t0>250){acc.push(a);path.push([px,y])}
    if(ts-last>140){last=ts;try{sfxTick(a>.6)}catch(e){}}if(R()<.7)dust.push({x:px,y:y+4,vx:(R()-.5)*2.4,vy:-R()*1.5,l:1});
    g.clearRect(0,0,W,H);g.save();g.shadowColor='#000a';g.shadowBlur=18;g.translate(W/2,(top+bot)/2);g.rotate(Math.PI/2);g.drawImage(plank,-(bot-top+H*.06)/2,-pw/2,bot-top+H*.06,pw);g.restore();
    g.strokeStyle='rgba(30,20,10,.55)';g.lineWidth=2;g.setLineDash([7,6]);g.beginPath();for(let yy=top;yy<=bot;yy+=6){const xx=lineX(yy,pw);yy===top?g.moveTo(xx,yy):g.lineTo(xx,yy)}g.stroke();g.setLineDash([]);
    g.strokeStyle='#160c05';g.lineWidth=3.2;g.beginPath();path.forEach(([xx,yy],i)=>i?g.lineTo(xx,yy):g.moveTo(xx,yy));g.stroke();
    dust=dust.filter(d=>(d.l-=.03)>0);dust.forEach(d=>{d.x+=d.vx;d.y+=d.vy;d.vy+=.12;g.fillStyle=stone?`rgba(220,215,200,${d.l})`:`rgba(232,196,140,${d.l})`;g.fillRect(d.x,d.y,2.4,2.4)});
    const wob=Math.sin(ts/45)*7;g.save();g.translate(px,y);g.fillStyle='#c9ccd2';g.strokeStyle='#5c5f66';g.lineWidth=1.5;g.beginPath();g.moveTo(-3,-4+wob);g.lineTo(3,-4+wob);g.lineTo(16,-90+wob);g.lineTo(-8,-90+wob);g.closePath();g.fill();g.stroke();g.strokeStyle='#8a8d94';g.lineWidth=1;g.beginPath();for(let i=0;i<9;i++){const yy=-8-i*9+wob;g.moveTo(-3-i*.6,yy);g.lineTo(-6-i*.6,yy-4)}g.stroke();
    g.fillStyle='#7a4a22';g.beginPath();g.roundRect?g.roundRect(-10,-124+wob,34,38,10):g.rect(-10,-124+wob,34,38);g.fill();g.fillStyle='#2a1608';g.fillRect(-1,-116+wob,16,20);g.restore();
    g.fillStyle=a>.75?'#9be07a':a>.4?'#f0cf7a':'#ff7a6a';g.beginPath();g.arc(lx,y,5,0,7);g.fill();
    if(t<1){raf=requestAnimationFrame(saw);return}s1=acc.length?acc.reduce((p,c)=>p+c,0)/acc.length:0;toPlane()}
  /* etap 2: struganie, stuknij, gdy wskaźnik jest w złotym polu (5 pociągnięć) */
  const N=5;let mk=0,zone=.5,zw=.13,spd=1,shav=[];
  function toPlane(){stage=2;el.querySelectorAll('.wg-steps i')[1].classList.add('on');T1.textContent='Struganie: stuknij, gdy znacznik jest w złotym polu. Pociągnięcie '+(strokes.length+1)+' z '+N+'.';newZone();t0=0;raf=requestAnimationFrame(planeDraw)}
  function newZone(){zone=.2+R()*.6;zw=Math.max(.07,.13-strokes.length*.012);spd=1+strokes.length*.18}
  function plane(){if(strokes.length>=N)return;const d=Math.abs(mk-zone),sc=d<zw/2?1:d<zw*1.4?.6:.15;strokes.push(sc);try{sc>.9?coinSfx(1):sfxTick(sc>.5)}catch(e){}
    for(let i=0;i<(sc>.9?14:6);i++)shav.push({x:W*(.25+R()*.5),y:H*.5,vx:(R()-.5)*5,vy:-2-R()*4,r:R()*6.3,l:1,c:sc});newZone();
    if(strokes.length<N)T1.textContent='Struganie: stuknij, gdy znacznik jest w złotym polu. Pociągnięcie '+(strokes.length+1)+' z '+N+'.';else{s2=strokes.reduce((p,c)=>p+c,0)/N;setTimeout(finish,600)}}
  function planeDraw(ts){if(!t0)t0=ts;mk=.5+.5*Math.sin((ts-t0)/1000*2.6*spd);cv.__mk=[mk,zone,zw];g.clearRect(0,0,W,H);const pw=Math.min(W*.86,440),ph2=H*.22,x0=W/2-pw/2,y0=H*.4;
    g.save();g.shadowColor='#000a';g.shadowBlur=18;g.drawImage(plank,x0,y0,pw,ph2);g.restore();
    const good=strokes.filter(x=>x>.9).length;g.fillStyle=`rgba(255,235,190,${.05+good*.06})`;g.fillRect(x0,y0,pw,ph2);
    const by=y0+ph2+40,bw=pw,bx=x0;g.fillStyle='#2a1a0c';g.fillRect(bx,by,bw,16);g.fillStyle='#8a6a2a';g.fillRect(bx+bw*(zone-zw*1.4),by,bw*zw*2.8,16);g.fillStyle='#f0cf7a';g.fillRect(bx+bw*(zone-zw/2),by,bw*zw,16);
    g.fillStyle='#fff';g.fillRect(bx+bw*mk-2,by-6,4,28);
    const hx=bx+bw*mk;g.fillStyle='#6a4020';g.fillRect(hx-30,y0+ph2*.3,60,ph2*.4);g.fillStyle='#b9bcc2';g.fillRect(hx-4,y0+ph2*.25,8,ph2*.5);g.fillStyle='#4a2a12';g.beginPath();g.arc(hx+22,y0+ph2*.3,9,0,7);g.fill();
    shav=shav.filter(s=>(s.l-=.016)>0);shav.forEach(s=>{s.x+=s.vx;s.y+=s.vy;s.vy+=.2;s.r+=.1;g.strokeStyle=stone?`rgba(210,205,190,${s.l})`:`rgba(236,200,140,${s.l})`;g.lineWidth=2;g.beginPath();g.arc(s.x,s.y,4+s.c*3,s.r,s.r+4);g.stroke()});
    g.fillStyle='#e2d2b0';g.font='600 15px "Alegreya Sans"';g.textAlign='center';g.fillText(strokes.map(x=>x>.9?'★':x>.5?'●':'○').join('  ')+'  '+'·  '.repeat(N-strokes.length),W/2,by+52);
    if(stage===2)raf=requestAnimationFrame(planeDraw)}
  function finish(){stage=3;cancelAnimationFrame(raf);const sc=.6*s1+.4*s2,q=sc>=.82?2:sc>=.6?1:sc>=.35?0:-1;
    const box=document.createElement('div');box.className='wg-res';
    box.innerHTML=q<0?`<b class="qf">Nieudana robota</b><div class="wg-bar"><i style="width:${Math.round(sc*100)}%"></i></div><p>Krzywe cięcie. Część ${stone?'kamienia':'desek'} poszła na odpad, reszta materiałów wraca do zapasów.</p><button type="button" class="btn p">Szkoda</button>`
      :`<b class="q${q}">${WQ_N[q][0].toUpperCase()+WQ_N[q].slice(1)} robota</b><div class="wg-bar"><i style="width:${Math.round(sc*100)}%"></i></div><p>${q===2?'Równe cięcie i gładka jak lustro. Złota ramka i mocny połysk.':q===1?'Porządna robota. Mosiężna ramka i ładny połysk.':'Da się na tym grać. Następnym razem prowadź piłę równiej.'}</p><button type="button" class="btn p">Do roboty</button>`;
    el.appendChild(box);try{q<0?sfxLose():q===2?sfxWin():coinSfx(2)}catch(e){}box.querySelector('button').onclick=()=>{el.remove();removeEventListener('resize',size);done(q,sc)}}
  addEventListener('resize',size);T1.textContent='Piłowanie: trzymaj piłę palcem na linii ołówka, aż dojdzie do końca deski.';
  setTimeout(()=>{raf=requestAnimationFrame(saw)},700)}
/* jakość roboty na stole: dobra = mosiężna ramka i połysk, mistrzowska = złota ramka, złote ćwieki i mocny połysk */
var qGB=null,qGT=null,qKey='';
const Q_R0={side:sideM.roughness,end:endM.roughness};
function qualOf(id){const s=oppS();return BT['b:'+String(id).slice(3)]||BT['t:'+String(id).slice(3)]?((s.bq||{})[id]||0):0}
function qualRefresh(){const qb=qualOf(curBoard),qt=qualOf(curTable),key=curBoard+qb+curTable+qt;if(key===qKey)return;qKey=key;
  const kill=G=>{if(G){scene.remove(G);G.traverse(o=>{if(o.geometry)o.geometry.dispose()})}return null};qGB=kill(qGB);qGT=kill(qGT);
  const box=(G,w,h,d,m,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=false;o.receiveShadow=true;G.add(o);return o};
  sideM.roughness=qb===2?.5:qb===1?.64:Q_R0.side;endM.roughness=qb===2?.5:qb===1?.64:Q_R0.end;sideM.needsUpdate=endM.needsUpdate=true;
  if(qb){qGB=new T.Group();scene.add(qGB);const m=qb===2?DM.gold:DM.brass,ix=FW/2+.1,iz=FL/2+.1;
    const bw=qb===2?.16:.11;for(const sx of [-1,1])box(qGB,bw,.02,FL+.2+bw,m,sx*(ix+bw/2-.03),RH+.01,0);for(const sz of [-1,1])box(qGB,FW+.2+bw*2,.02,bw,m,0,RH+.01,sz*(iz+bw/2-.03));
    if(qb===2)for(const sx of [-1,1])for(const sz of [-1,1]){const b=new T.Mesh(new T.SphereGeometry(.09,14,8),m);b.position.set(sx*(ix+.05),RH+.04,sz*(iz+.05));b.scale.setScalar(1.6);b.scale.y=.9;qGB.add(b)}}
  const tb=TABLES[curTable]||{};if(!tb.prop)tableM.roughness=qt===2?.6:qt===1?.75:(tb.stone?.7:.9);tableM.needsUpdate=true;
  if(qt){qGT=new T.Group();scene.add(qGT);const m=qt===2?DM.gold:DM.brass,ox=BW/2+.5,oz=BL/2+.5,w=qt===2?.26:.2;
    for(const sx of [-1,1])box(qGT,w,.012,BL+.9+w,m,sx*ox,BASE+.006,0);for(const sz of [-1,1])box(qGT,BW+.9+w,.012,w,m,0,BASE+.006,sz*oz);
    if(qt===2){const ox2=ox+.42,oz2=oz+.42;for(const sx of [-1,1])box(qGT,.1,.012,BL+1.94,m,sx*ox2,BASE+.006,0);for(const sz of [-1,1])box(qGT,BW+1.94,.012,.1,m,0,BASE+.006,sz*oz2)}}}
{const _ab=applyBoard;applyBoard=function(id){_ab(id);qualRefresh()}}
{const _at=applyTable;applyTable=function(id){_at(id);qualRefresh()}}
/* znaczek jakości na kartach plansz i stołów w skrzyni i w szczegółach */
{const _r=shopRender;shopRender=function(note){_r(note);if(shopTab!=='board'&&shopTab!=='table')return;const L=$('#shopList');if(!L)return;
  L.querySelectorAll('[data-sel]').forEach(b=>{const id=b.dataset.sel;if(!owned(shopTab,id)||!(BT['b:'+id.slice(3)]||BT['t:'+id.slice(3)])||b.querySelector('.nw-q3'))return;const q=qualOf(id);b.insertAdjacentHTML('beforeend',`<span class="nw-q3 q${q}">${WQ_N[q]}</span>`)});
  const det=L.querySelector('.nw-det b'),sel=L.querySelector('[data-sel].on');if(det&&sel&&owned(shopTab,sel.dataset.sel)&&(BT['b:'+sel.dataset.sel.slice(3)]||BT['t:'+sel.dataset.sel.slice(3)])){const q=qualOf(sel.dataset.sel);det.insertAdjacentHTML('afterend',`<div class="nw-q3 q${q}">${WQ_N[q]} robota</div>`)}}}
/* ---------- skup nadwyżek: kamień na Targu, miód u karczmarza; niska cena i dzienny limit, żeby nie było farmy groszy ---------- */
var SKUP={kamien:{price:5,cap:20,who:'Kupiec na Targu'},miod:{price:10,cap:8,who:'Karczmarz (na miód pitny)'}};
function skupS(){const s=trS(),d=dayKey();if(!s.skup||s.skup.d!==d)s.skup={d,kamien:0,miod:0};return s.skup}
function skupLeft(m){return Math.max(0,SKUP[m].cap-(skupS()[m]||0))}
function skupSell(m,n){n=Math.min(n,skupLeft(m),trHave(m));if(n<=0)return 0;for(let i=0;i<n;i++)trTake(m);skupS()[m]+=n;const g=n*SKUP[m].price;SAVE.gr+=g;saveGame();try{walletRender();coinSfx(Math.min(6,n))}catch(e){}return g}
function skupCard(m){const k=SKUP[m],h=trHave(m),l=skupLeft(m),n=Math.min(h,l);
  return `<div class="nw-card nw-skup" data-skup="${m}"><h4>Skup: ${TR_MAT[m]}</h4><div class="sk-row${n?'':' off'}">${matIco(m)}<div><b>${k.price} gr za sztukę</b><small>Masz ${h}. Dziś kupię jeszcze ${l} z ${k.cap}.</small></div></div>
    ${window.KTEST?skupQtyHtml(m,n,k.price):`<div class="sk-btns"><button type="button" class="btn ${n?'p':''}" data-sk1 ${n?'':'disabled'}>Sprzedaj 1</button><button type="button" class="btn" data-ska ${n>1?'':'disabled'}>Sprzedaj ${n} · ${fmtGr(n*k.price)}</button></div>`}<p class="sk-note">${k.who} bierze tylko nadwyżki. Limit odnawia się co dzień.</p></div>`}
{const st=document.createElement('style');st.textContent=`.nw-skup .sk-row{display:grid;grid-template-columns:52px 1fr;gap:10px;align-items:center}.nw-skup .sk-row.off{opacity:.55}.nw-skup .sk-row .mi,.nw-skup .sk-row svg{width:48px;height:48px;color:#d9cbb0}
.nw-skup .sk-row b{font:800 17px/1.1 "Alegreya Sans";color:#f6ead0}.nw-skup .sk-row small{display:block;font:600 13.5px/1.3 "Alegreya Sans";color:#cdbb98;margin-top:3px}
.nw-skup .sk-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 6px}.nw-skup .sk-btns .btn{margin:0;min-height:42px;font-size:14px;padding:0 6px}.nw-skup .sk-note{margin:0;font:500 12.5px/1.3 "Alegreya Sans";color:#b8a888}`;document.head.appendChild(st)}
/* test: wybór ilości − / + i jeden przycisk „Sprzedaj” (zamiast „Sprzedaj 1” / „Sprzedaj wszystko”); przytrzymanie − / + liczy szybciej */
var SKQ={};
function skupQtyHtml(m,n,price){const q=SKQ[m]=Math.max(n?1:0,Math.min(SKQ[m]||1,n));
  return `<div class="sk-qty"><button type="button" class="sk-st" data-skm aria-label="Mniej" ${q>1?'':'disabled'}>−</button><div class="sk-q"><b data-skn>${q}</b><small>z ${n}</small></div><button type="button" class="sk-st" data-skp aria-label="Więcej" ${q<n?'':'disabled'}>+</button><button type="button" class="sk-max" data-skx ${q<n?'':'disabled'}>Wszystko</button></div>
    <button type="button" class="btn ${n?'p':''} sk-sell" data-sks ${n?'':'disabled'}>Sprzedaj <span data-skt>${q}</span> · <span data-skg>${fmtGr(q*price)}</span></button>`}
function skupWire(root,m,re){const c=root.querySelector(`[data-skup="${m}"]`);if(!c)return;
  if(!window.KTEST){c.querySelector('[data-sk1]').onclick=()=>{skupSell(m,1);re()};c.querySelector('[data-ska]').onclick=()=>{skupSell(m,999);re()};return}
  const n=Math.min(trHave(m),skupLeft(m)),pr=SKUP[m].price,$q=s=>c.querySelector(s);
  const show=()=>{const q=SKQ[m];$q('[data-skn]').textContent=q;$q('[data-skt]').textContent=q;$q('[data-skg]').textContent=fmtGr(q*pr);$q('[data-skm]').disabled=q<=1;$q('[data-skp]').disabled=$q('[data-skx]').disabled=q>=n};
  const step=d=>{const q=Math.max(1,Math.min(n,SKQ[m]+d));if(q===SKQ[m])return false;SKQ[m]=q;show();return true};
  const hold=(b,d)=>{let t=null,k=0;const stop=()=>{clearTimeout(t);t=null};
    b.addEventListener('pointerdown',e=>{e.preventDefault();if(b.disabled)return;step(d);k=0;const go=()=>{k++;if(step(d*(k>12?5:1)))t=setTimeout(go,k>4?70:150);else stop()};t=setTimeout(go,420)});
    ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,stop));b.onclick=e=>{if(e.detail===0)step(d)}};
  hold($q('[data-skm]'),-1);hold($q('[data-skp]'),1);
  $q('[data-skx]').onclick=()=>{SKQ[m]=n;show()};
  $q('[data-sks]').onclick=()=>{const q=SKQ[m];if(q>0){skupSell(m,q);SKQ[m]=1}re()}}
{const st=document.createElement('style');st.textContent=`.nw-skup .sk-qty{display:grid;grid-template-columns:52px 1fr 52px auto;gap:8px;align-items:center;margin:12px 0 8px}
.nw-skup .sk-st{height:48px;border-radius:10px;border:1px solid #b8913f;background:linear-gradient(#5a3d22,#3b2614);color:#f6ead0;font:800 26px/1 "Alegreya Sans";touch-action:manipulation;user-select:none;-webkit-user-select:none;cursor:pointer}
.nw-skup .sk-st:disabled,.nw-skup .sk-max:disabled{opacity:.4;cursor:default}.nw-skup .sk-st:not(:disabled):active{transform:scale(.94);filter:brightness(1.2)}
.nw-skup .sk-q{text-align:center;background:rgba(0,0,0,.25);border-radius:10px;padding:4px 0;min-height:40px}.nw-skup .sk-q b{display:block;font:800 22px/1.1 "Alegreya Sans";color:#f6ead0}.nw-skup .sk-q small{font:600 12px/1 "Alegreya Sans";color:#cdbb98}
.nw-skup .sk-max{height:48px;padding:0 10px;border-radius:10px;border:1px solid #7a6034;background:rgba(0,0,0,.2);color:#e8d6ae;font:700 13.5px/1 "Alegreya Sans";touch-action:manipulation;cursor:pointer}
.nw-skup .sk-sell{display:block;width:100%;margin:0 0 6px;min-height:46px;font-size:15.5px}`;document.head.appendChild(st)}
{const _f=trFood;trFood=function(){_f();const sh=trOv().querySelector('.sheet'),bk=sh.querySelector('.nw-back');if(!bk)return;bk.insertAdjacentHTML('beforebegin',skupCard('miod'));skupWire(sh,'miod',()=>{const sc=sh.scrollTop;trFood();sh.scrollTop=sc})}}
SHOP_TABS.skup={label:'Skup',list:()=>({}),buyOnly:1};
/* Targ: osobny napis „Skup” na głównym ekranie (wcześniej zakładka była widoczna dopiero po wejściu w inny dział) */
MKT_ICON.sack='<path d="M9 3h6l-1.6 3.2c3.6 1.6 6.6 5.6 6.6 9.3 0 3.4-3.6 5.5-8 5.5s-8-2.1-8-5.5c0-3.7 3-7.7 6.6-9.3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 6.2h4M12 10.5v7M14.2 12c-.5-.8-1.3-1.1-2.2-1.1-1.3 0-2.2.7-2.2 1.6 0 2.2 4.6 1.2 4.6 3.4 0 1-1 1.7-2.4 1.7-1 0-1.9-.4-2.4-1.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>';
{const d=MKT_SPOTS.door;delete MKT_SPOTS.door;MKT_SPOTS.skup={r:[.78,.36,1,.50],a:[.85,.515],icon:'sack',name:'Skup',sub:'Sprzedaj nadwyżki'};MKT_SPOTS.door=d}
{const _r=shopRender;shopRender=function(note){_r(note);if(shopTab!=='skup'||shopMode==='chest')return;const L=$('#shopList');$('#shopHint').textContent='Kupiec bierze nadwyżki kamienia. Miód skupuje karczmarz.';
  L.innerHTML=`<div class="nw">${skupCard('kamien')}</div>`;skupWire(L,'kamien',()=>shopRender())}}
/* ---------- ulepszenia chaty i kuźni za grosze: cel na późną grę (bez nowych surowców, tylko wygoda i czas) ---------- */
var UPG={chata:{name:'Ulepszenia chaty',ico:'fire',lv:[
    {name:'Siennik z pierzyną',price:600,desc:'Lepiej śpisz. Siły wracają 12 na godzinę zamiast 10.'},
    {name:'Spiżarnia w piwnicy',price:1500,desc:'Ryba i miód psują się dopiero po 4 dniach, a nie po 2.'},
    {name:'Izba z kominkiem',price:4000,desc:'Ciepło i sucho. Siły wracają 15 na godzinę.'}]},
  kuznia:{name:'Ulepszenia kuźni',ico:'bellows',lv:[
    {name:'Skórzany miech',price:1000,desc:'Mocniejszy ogień. Mielerz, dymarka i palenisko pracują o 20% krócej.'},
    {name:'Murowana dymarka',price:2500,desc:'Piece trzymają żar. Praca o 35% krótsza.'},
    {name:'Palenisko mistrza',price:6000,desc:'Kuźnia jak w mieście. Praca o połowę krótsza.'}]}};
function upLv(k){const s=trS();s.upg=s.upg||{};return s.upg[k]||0}
var SIL_RG=[10,12,12,15]; /* siły na godzinę wg poziomu chaty */
function silRg(){return SIL_RG[Math.min(3,upLv('chata'))]}
{const _s=trSily;trSily=function(){const s=trS(),rg=silRg();if(rg===TR_REGEN||!s.sil)return _s();const n=trNow();return Math.floor(Math.min(TR_MAX,s.sil.v+Math.max(0,n-s.sil.t)/3600e3*rg))}}
{const _sp=trSpoil;trSpoil=function(){if(upLv('chata')<2)return _sp();const s=trS(),n=trNow();let lost=0;for(const k of TR_RAW){const a=(s.raw[k]||[]).filter(t=>n-t<TR_SPOIL*2);lost+=(s.raw[k]||[]).length-a.length;s.raw[k]=a}return lost}}
{const _fm=fgMin;fgMin=function(k,n){const l=upLv('kuznia');return Math.max(1,Math.round(_fm(k,n)*[1,.8,.65,.5][l]))}}
function upSheet(k,note){const o=trOv(),sh=o.querySelector('.sheet'),U=UPG[k],l=upLv(k);
  const ico=`<svg viewBox="0 0 24 24" style="width:30px;height:30px;color:#e9c873">${(typeof KUZ_ICON!=='undefined'&&KUZ_ICON[U.ico])||UP_ICON[U.ico]||''}</svg>`;
  let h=nwHd(ico,U.name,k==='chata'?'Za grosze urządzasz chatę. Każde ulepszenie zostaje na zawsze.':'Za grosze rozbudowujesz kuźnię. Każde ulepszenie zostaje na zawsze.');if(note)h+=nwSt(note,'good');
  h+=`<div class="nw-card"><h4>Poziom ${l} z ${U.lv.length}</h4><div class="up-list">${U.lv.map((v,i)=>{const done=i<l,next=i===l,can=next&&SAVE.gr>=v.price;
    return `<div class="up-it${done?' done':next?' next':' lock'}"><div class="up-n">${done?'✓':i+1}</div><div><b>${v.name}</b><p>${v.desc}</p>${done?'<small>Masz</small>':next?`<button type="button" class="btn ${can?'p':''}" data-up="${i}" ${can?'':'disabled'}>${can?'Kup za ':'Brakuje groszy: '}${fmtGr(v.price)}</button>`:`<small>Najpierw poziom ${i}. Cena: ${fmtGr(v.price)}</small>`}</div></div>`}).join('')}</div></div>
    <button type="button" class="btn nw-back" data-a="close">Wróć</button>`;
  sh.innerHTML=`<div class="nw">${h}</div>`;sh.querySelector('[data-a=close]').onclick=()=>o.classList.remove('show');
  const b=sh.querySelector('[data-up]');if(b)b.onclick=()=>{const i=+b.dataset.up,v=U.lv[i];if(upLv(k)!==i||SAVE.gr<v.price)return;const s=trS(),sil=trSily();SAVE.gr-=v.price;stat('grSpent',v.price);s.upg[k]=i+1;if(k==='chata')trSetSily(sil);saveGame();try{walletRender();coinSfx(5);vibe(30)}catch(e){}upSheet(k,`Gotowe: ${v.name}.`)};
  o.classList.add('show')}
var UP_ICON={fire:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 2 4 1-2 1-4 1-7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  bellows:'<path d="M4 8l10-3 4 7-4 7-10-3c-1-3-1-5 0-8zM18 12h4M7 9v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'};
{const st=document.createElement('style');st.textContent=`.up-list{display:flex;flex-direction:column;gap:8px}.up-it{display:grid;grid-template-columns:34px 1fr;gap:10px;padding:10px;border-radius:12px;background:#00000040;border:1px solid #8a6a3a44}
.up-it.next{border-color:#e9c87399;background:#e9c87314}.up-it.lock{opacity:.6}.up-n{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:#2a1a0c;border:1px solid #b8892e;font:800 16px "Alegreya Sans";color:#e9c873}.up-it.done .up-n{background:#3d6a2a;color:#e8ffd8;border-color:#7fbf5a}
.up-it b{font:800 16px/1.15 "Alegreya Sans";color:#f6ead0}.up-it p{margin:3px 0 6px;font:500 13.5px/1.3 "Alegreya Sans";color:#e2d2b0}.up-it small{font:600 13px "Alegreya Sans";color:#cdbb98}.up-it .btn{margin:0;min-height:40px;width:100%}`;document.head.appendChild(st)}
HOM_SPOTS.kominek={r:[.29,.34,.57,.52],a:[.42,.505],icon:'fire',name:'Kominek',sub:'Ulepszenia chaty'};HOM_ICON.fire=UP_ICON.fire;
KUZ_SPOTS.miech={r:[.26,.36,.47,.46],a:[.36,.375],icon:'bellows',name:'Miech',sub:'Ulepszenia kuźni'};KUZ_ICON.bellows=UP_ICON.bellows;
{const _ht=homTap;homTap=function(k){if(k==='kominek'){try{sfxUI()}catch(e){}return upSheet('chata')}return _ht(k)}}
{const _kt=kuzTap;kuzTap=function(k){if(k==='miech'){try{sfxUI()}catch(e){}return upSheet('kuznia')}return _kt(k)}}
/* ---------- limit stawki online: najwyżej tyle, co u trudnego karczmarza ---------- */
var ON_CAP=500;
{const clamp=()=>{const i=$('#rmStake');if(!i)return;i.max=Math.min(SAVE.gr,ON_CAP);const v=Math.floor(+i.value||0);if(v>ON_CAP||v>SAVE.gr)i.value=Math.max(0,Math.min(SAVE.gr,ON_CAP))};
  const _or=openRoom;openRoom=function(code){_or(code);clamp()};const _dc=doCreate;doCreate=function(){clamp();return _dc()};
  document.addEventListener('input',e=>{if(e.target&&e.target.id==='rmStake')clamp()});
  const n=document.querySelector('#rmCreate .acctmsg:not(#rmCreateT)');if(n)n.textContent='Zwycięzca bierze całą pulę. Zakład najwyżej '+ON_CAP+' gr. Wpisz 0, żeby grać bez zakładu.'}

/* minigra stolarza w 3D (kuc/stolarz.html), tak jak kucie w kuźni; stara płaska wersja zostaje tylko jako zapas */
var WSG={el:null,cb:null,q:null};
{const _wg=wsGame;wsGame=function(k,done){let el=WSG.el;WSG.cb=done;WSG.q=null;
  if(!el){el=document.createElement('div');el.id='kuPlay';el.className='ws3d';el.innerHTML='<iframe title="Stół stolarski" allow="autoplay"></iframe><button type="button" class="ku-x" aria-label="Przerwij robotę">✕</button>';document.body.appendChild(el);WSG.el=el;
    el.querySelector('.ku-x').onclick=()=>{if(WSG.q==null){WSG.q=-1;toast('Robota przerwana. Połowa materiału poszła na odpad.')}wsgClose()}}
  el.querySelector('iframe').src='kuc/stolarz.html?embed=1'+(BT[k].need.kamien?'&stone=1':'')+'&v='+VERSION;el.hidden=false;document.body.classList.add('inkucie');try{if(typeof bgm!=='undefined'&&bgm&&bgm.pause)bgm.pause()}catch(e){}}}
function wsgClose(){if(!WSG.el)return;WSG.el.hidden=true;WSG.el.querySelector('iframe').src='about:blank';document.body.classList.remove('inkucie');const cb=WSG.cb;WSG.cb=null;if(cb)cb(WSG.q==null?-1:WSG.q)}
addEventListener('message',e=>{const d=e.data||{};if(!WSG.el||WSG.el.hidden||e.source!==WSG.el.querySelector('iframe').contentWindow)return;
  if(d.type==='stolarz'&&WSG.q==null)WSG.q=Math.max(-1,Math.min(2,d.q|0));if(d.type==='stolarz-close')wsgClose()});
/* TEST: próbny turniej bez logowania – lokalny gracz „Ty” (tylko KTEST + próbny turniej, chmura to atrapa) */
if(window.KTEST&&window.__tOverride){setInterval(()=>{try{if(!USER){let q='';try{q=sessionStorage.getItem('probaUid')||''}catch(e){}USER={uid:q||'proba-ty'};NICK=q?q.replace('proba-',''):'Ty';acctLoading=false}else if(!NICK)NICK='Ty';if(TS_.ref&&TS_.data&&!tReg()&&tNow()<TS_.T+T_LOBBY&&!window.__tAuto){window.__tAuto=1;
  for(let i=1;i<=(window.__tOverride.H||0);i++){const u='proba-g'+i;TS_.ref.child('reg/'+u).set({nick:['Jagna','Mszczuj','Dorota','Przybek','Hela','Imram'][i-1]||'Gość '+i,t:Date.now()-60000+i}).catch(()=>{});TS_.ref.child('here/'+u).set(Date.now()).catch(()=>{})}TS_.ref.child('reg/'+USER.uid).set({nick:NICK,t:Date.now()}).then(()=>{try{toast('Próbny turniej: jesteś już zapisany.')}catch(e){}}).catch(()=>{window.__tAuto=0})}}catch(e){}},700)}
/* turniej zawsze na wierzchu: zamyka inne okna (np. zadania), żeby nic go nie zasłaniało */
{const _t=tOpen;tOpen=function(){document.querySelectorAll('.ov.show').forEach(o=>{if(o.id!=='tournOv')o.classList.remove('show')});const b=document.getElementById('boardOv');if(b)b.classList.remove('show');_t()};const tb=document.getElementById('tournBtn');if(tb){tb.removeEventListener('click',_t);tb.addEventListener('click',()=>tOpen())}}
/* Wezwanie herolda na turniej: duży pasek na ekranie z przyciskiem „Dołącz do turnieju” (od 5 min przed startem) */
{const st=document.createElement('style');st.textContent=`#tCall{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 10px);transform:translateX(-50%);z-index:60;width:min(94vw,440px);display:grid;grid-template-columns:44px 1fr 28px;gap:4px 10px;align-items:center;padding:12px 12px 12px 14px;border-radius:16px;
  background:linear-gradient(160deg,#5a3418f5,#2a160af5);border:2px solid #e9c873;box-shadow:0 8px 24px #000a,inset 0 1px 0 #ffffff22;color:#f6ead0;font:600 15px "Alegreya Sans";animation:tCallIn .4s ease-out}
 #tCall[hidden]{display:none}#tCall .ti{grid-row:1/3;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#8a5a2a,#2a140a);color:#ffd77a}
 #tCall b{font:800 17px "Alegreya Sans";color:#ffd77a;display:block}#tCall .tx{grid-column:2}#tCall .x{grid-column:3;grid-row:1;background:none;border:0;color:#e9c873;font:800 22px sans-serif;cursor:pointer}
 #tCall .go{grid-column:1/4;margin-top:6px;padding:11px;border-radius:12px;border:0;background:linear-gradient(#ffd77a,#c99a3a);color:#2a1606;font:800 17px "Alegreya Sans";cursor:pointer;box-shadow:0 3px 0 #7a5418}
 @keyframes tCallIn{from{transform:translate(-50%,-30px);opacity:0}to{transform:translate(-50%,0);opacity:1}}`;document.head.appendChild(st);
 const el=document.createElement('div');el.id='tCall';el.hidden=true;el.setAttribute('role','alert');
 el.innerHTML='<span class="ti"><svg viewBox="0 0 32 32" width="26" height="26"><path d="M3 13v6h4l9 6V7l-9 6z" fill="currentColor"/><path d="M16 7l12-4v26l-12-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg></span><div class="tx"><b></b><span></span></div><button type="button" class="x" aria-label="Zamknij">×</button><button type="button" class="go"></button>';
 document.body.appendChild(el);let KEY='';
 el.querySelector('.x').onclick=()=>{try{sessionStorage.setItem('tCallX',KEY)}catch(e){}el.hidden=true};
 el.querySelector('.go').onclick=()=>{el.hidden=true;try{if(document.body.classList.contains('inhall')&&typeof halHide==='function')halHide()}catch(e){}tOpen()};
 const tick=()=>{try{
  if(typeof tWatch==='function')tWatch();if(!TS_.ref||!TS_.T){el.hidden=true;return}
  const now=tNow(),T0=TS_.T,ph=tPhase(),mine=!!tReg(),left=tLeft(TS_.T+T_LOBBY-now);let k='',h='',p='',g='';
  if(ph==='reg'&&now>=T0-5*60000){
   if(!mine){k='j';h=now>=T0?'Turniej się zaczyna!':'Turniej zaraz się zacznie!';p=`Herold wzywa do Ratusza. Zapisy jeszcze ${left}.`;g='Dołącz do turnieju'}
   else{k='w';h=now>=T0?'Turniej się zaczyna!':'Zaraz turniej!';p=`Jesteś zapisany. Losowanie grup za ${left}. Nie zamykaj gry.`;g='Otwórz turniej'}}
  else if(ph==='lock'){k='l';h='Losowanie grup…';p='Za chwilę poznasz rywala.';g='Otwórz turniej'}
  else if(ph[0]==='r'){const m=tMyMatch();if(m&&!m.res&&m.oppSlot!=null){k='m'+ph;h=`${T_ROUNDS[+ph[1]].n}`;p=`Czas na Twój mecz z ${m.opp}!`;g='Graj mecz'}}
  KEY=k?TS_.tid+':'+k:'';let x='';try{x=sessionStorage.getItem('tCallX')||''}catch(e){}
  if(!k||x===KEY||inGameNow()||document.getElementById('tournOv').classList.contains('show')){el.hidden=true;return}
  el.querySelector('b').textContent=h;el.querySelector('.tx span').textContent=p;el.querySelector('.go').textContent=g;el.hidden=false;
 }catch(e){el.hidden=true}};if(window.KTEST||window.T_CALL_LIVE){setInterval(tick,1500);setTimeout(tick,2500)}}
/* herold: w czasie turnieju jego ogłoszenia mają pierwszeństwo przed zwykłymi komunikatami */
if(window.KTEST||window.T_CALL_LIVE){const _h=heraldText;heraldText=function(){const now=tNow(),T0=TS_.T0||TS_.T;if(TS_.T&&TS_.ref&&now>=T0-15*60000&&now<TS_.T+T_LOBBY+(T_ROUNDS.length+.5)*T_ROUND){const base=typeof _xHeraldText==='function'?_xHeraldText:_h;const H=TS_.her;TS_.her=null;try{const t=base();if(t)return t}finally{TS_.her=H}}return _h()}}
/* przycisk „Graj” zawsze widoczny: dolny pasek okna turnieju przyklejony, przycisk pulsuje */
if(window.KTEST||window.T_CALL_LIVE){const st=document.createElement('style');st.textContent=`#tournOv #tAct{position:sticky;bottom:-1px;z-index:3;padding:10px 0 4px;background:linear-gradient(transparent,#1e1008 30%)}#tPlay,#tPlayTop{font-size:19px!important;min-height:54px;animation:tPulse 1.4s ease-in-out infinite}@keyframes tPulse{50%{box-shadow:0 0 0 4px #ffd77a88,0 0 18px #ffd77a}}`;document.head.appendChild(st)}
/* po meczu: licznik do następnej rundy */
if(window.KTEST||window.T_CALL_LIVE){const _r2=tRender;tRender=function(){_r2();try{const ph=tPhase();if(ph[0]!=='r')return;const ri=+ph[1];const m=tMyMatch();if(!m||(!m.res&&m.oppSlot!=null))return;
  const p=[...document.querySelectorAll('#tBody .acctmsg')].pop();if(!p)return;if(ri>=T_ROUNDS.length-1){p.insertAdjacentHTML('beforeend',' To był ostatni mecz.');return}
  const nx=tRoundWin(TS_.T,ri+1)[0];p.insertAdjacentHTML('beforeend',T_FAST&&!tRoundDone(ri)?` <b>Następna runda (${T_ROUNDS[ri+1].n}) najpóźniej za ${tLeft(nx-tNow())}.</b> Ruszy 30 s po ostatnim meczu tej rundy.`:` <b>Następna runda (${T_ROUNDS[ri+1].n}) za ${tLeft(nx-tNow())}.</b>`)}catch(e){}}}
/* Na żywo: wyniki trwających meczów turnieju (także gracz kontra bot) */
if(window.KTEST||window.T_CALL_LIVE){
 const _lb=tLiveBank;tLiveBank=function(){_lb();try{if(MODE==='ai'&&TOURN&&S)tLive(TOURN.mid,TOURN.meA?[S.scores[0],S.scores[1]]:[S.scores[1],S.scores[0]])}catch(e){}};
 const st=document.createElement('style');st.textContent=`.tlive{margin:6px 0 10px;padding:8px 10px;border-radius:12px;border:1px solid #e9c87355;background:#0003}.tlive .lh{font:800 14px "Alegreya Sans";color:#ff8a6a;letter-spacing:.04em;margin-bottom:4px}.tlive .lh::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#ff5a3a;margin-right:6px;animation:tPulse 1.2s infinite}.tlive .lm{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;padding:4px 0;font:600 15px "Alegreya Sans"}.tlive .lm span:last-child{text-align:right}.tlive .lm i{font-style:normal;font-weight:800;color:#ffd77a}.tlive .lm.me{color:#7fd0b0}`;document.head.appendChild(st);
 const _r3=tRender;tRender=function(){_r3();try{const ph=tPhase();if(ph[0]!=='r')return;const ri=+ph[1],D=TS_.data,draw=D.draw,M=D.m||{},L=D.live||{},me=tMySlot(draw);
  const ms=tMatches(draw,M).filter(m=>m.round===ri&&!M[m.mid]&&m.a!=null&&m.b!=null&&!(tIsBot(draw,m.a)&&tIsBot(draw,m.b)));if(!ms.length)return;
  let h='<div class="tlive"><div class="lh">NA ŻYWO</div>';
  for(const m of ms){const l=L[m.mid],s=l&&l.s?l.s:[0,0];h+=`<div class="lm${m.a===me||m.b===me?' me':''}"><span>${esc(tName(draw,m.a))}</span><i>${s[0]} : ${s[1]}</i><span>${esc(tName(draw,m.b))}</span></div>`}
  const st2=document.querySelector('#tBody .tstat');if(st2)st2.insertAdjacentHTML('afterend',h+'</div>')}catch(e){}}}
/* Ekran nagrody turniejowej: podium, nagroda, trofea, przycisk „Odbierz” (na razie tylko test) */
function tPrizeScreen(pl,prize,onTake,EX){
 let o=document.getElementById('tPrizeOv');
 if(!o){const st=document.createElement('style');st.textContent=`#tPrizeOv{position:fixed;inset:0;z-index:70;display:grid;place-items:center;background:radial-gradient(circle at 50% 35%,#3a2410cc,#000e 70%);padding:16px;animation:tpFade .35s}
  #tPrizeOv[hidden]{display:none}#tPrizeOv .tp{position:relative;width:min(92vw,400px);padding:22px 18px 18px;border-radius:22px;text-align:center;color:#f6ead0;
   background:linear-gradient(160deg,#4a2c14,#21120a);border:2px solid #e9c873;box-shadow:0 0 0 5px #00000055,0 0 40px #e9c87355,inset 0 1px 0 #ffffff22;animation:tpPop .5s cubic-bezier(.2,1.4,.4,1)}
  #tPrizeOv .rays{position:absolute;left:50%;top:92px;width:340px;height:340px;margin:-170px 0 0 -170px;background:repeating-conic-gradient(#ffd77a22 0 10deg,transparent 10deg 20deg);border-radius:50%;mask:radial-gradient(#000 20%,transparent 68%);-webkit-mask:radial-gradient(#000 20%,transparent 68%);animation:tpSpin 18s linear infinite;pointer-events:none}
  #tPrizeOv .kick{font:800 13px "Alegreya Sans";letter-spacing:.18em;color:#e9c873;text-transform:uppercase}
  #tPrizeOv h2{margin:2px 0 6px;font:400 34px "UnifrakturMaguntia","Alegreya",serif;color:#ffd77a;text-shadow:0 2px 0 #000}
  #tPrizeOv .art{position:relative;width:120px;height:120px;margin:0 auto 4px;filter:drop-shadow(0 6px 10px #000a)}#tPrizeOv .art svg{width:100%;height:100%}
  #tPrizeOv .pod{display:flex;align-items:flex-end;justify-content:center;gap:6px;margin:8px auto 12px;height:92px}
  #tPrizeOv .pod div{width:74px;border-radius:10px 10px 4px 4px;display:grid;place-items:center;font:800 26px "Alegreya";color:#2a1606;box-shadow:inset 0 2px 0 #ffffff66,0 4px 8px #0008;opacity:.45}
  #tPrizeOv .pod .p1{height:88px;background:linear-gradient(#fff2b0,#e3b23c 50%,#8a5a12)}#tPrizeOv .pod .p2{height:64px;background:linear-gradient(#fff,#c9ced6 50%,#6d7480)}#tPrizeOv .pod .p3{height:46px;background:linear-gradient(#ffd9b0,#c07a3a 50%,#6a3a14)}
  #tPrizeOv .pod .me{opacity:1;outline:3px solid #ffd77a;outline-offset:2px;animation:tpGlow 1.4s ease-in-out infinite}#tPrizeOv .pod .me::after{content:"Ty";position:absolute;margin-top:-118px;font:800 14px "Alegreya Sans";color:#7fd0b0}
  #tPrizeOv .gr{font:800 40px "Alegreya";color:#ffd77a;text-shadow:0 2px 0 #000;margin:2px 0}#tPrizeOv .gr small{font-size:20px}
  #tPrizeOv ul{list-style:none;margin:8px 0 14px;padding:0;display:grid;gap:6px;text-align:left}
  #tPrizeOv li{display:grid;grid-template-columns:40px 1fr;gap:10px;align-items:center;padding:6px 10px;border-radius:12px;background:#00000040;border:1px solid #e9c87333;font:600 15px "Alegreya Sans"}#tPrizeOv li svg{width:36px;height:36px}#tPrizeOv li b{display:block;color:#ffd77a;font-weight:800}#tPrizeOv li span{font-size:13px;color:#cdbb98}
  #tPrizeOv .take{width:100%;padding:14px;border:0;border-radius:14px;font:800 20px "Alegreya Sans";color:#2a1606;background:linear-gradient(#ffe39a,#d4a443);box-shadow:0 4px 0 #7a5418,0 0 18px #ffd77a66;cursor:pointer}
  #tPrizeOv .conf{position:absolute;top:-10px;width:8px;height:14px;border-radius:2px;animation:tpFall linear forwards;pointer-events:none}
  @keyframes tpFade{from{opacity:0}}@keyframes tpPop{from{transform:scale(.6);opacity:0}}@keyframes tpSpin{to{transform:rotate(360deg)}}@keyframes tpGlow{50%{box-shadow:0 0 22px #ffd77a}}@keyframes tpFall{to{transform:translateY(105vh) rotate(720deg)}}`;document.head.appendChild(st);
  o=document.createElement('div');o.id='tPrizeOv';o.hidden=true;document.body.appendChild(o)}
 const SP=!EX&&typeof trophySpecial==='function'?trophySpecial(TS_&&TS_.T||Date.now()):null,xm=!EX&&typeof trophyDay==='function'&&trophyDay(TS_&&TS_.T||Date.now())===TROPHY_XMAS_DAY,T=TROPHIES,metal=['','gold','silver','bronze'][pl];
 const head=['','Zwycięzca turnieju!','2. miejsce!',T_FAST?'3. miejsce!':'Półfinał!'][pl],kick=['','Chwała mistrzowi','Wspaniały finał','Brąz turnieju'][pl];
 const coin='<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="#e3b23c" stroke="#7a5414" stroke-width="3"/><circle cx="32" cy="32" r="14" fill="none" stroke="#fff2b0" stroke-width="2"/><text x="32" y="39" text-anchor="middle" font-size="18" font-weight="800" fill="#7a5414">gr</text></svg>';
 let items=`<li>${coin}<div><b>${fmtGr(prize)}</b><span>${EX?'Nagroda: '+EX.name:'Nagroda z puli turnieju'}</span></div></li>`;
 if(SP)items+=`<li>${trophyArt(SP.art,false,metal)}<div><b>${T[SP.id+pl].name}</b><span>Trofeum na półkę w skrzyni</span></div></li>`;
 if(xm)items+=`<li>${trophyArt('bell',false,metal)}<div><b>${T['xmas'+pl].name}</b><span>Trofeum na półkę w skrzyni</span></div></li>`;
 items+=EX?`<li>${trophyArt(EX.art||'hat',false,metal)}<div><b>${T[EX.tr+pl].name}</b><span>Trofeum na półkę w skrzyni</span></div></li>`+(EX.die&&SPECIAL[EX.die]?`<li><img src="${typeof nwDieImg==='function'?nwDieImg(EX.die):''}" alt="" style="width:36px;height:36px;border-radius:8px"><div><b>${SPECIAL[EX.die].name}</b><span>Limitowana kość, leży w skrzyni w chacie</span></div></li>`:''):`<li>${trophyArt('cup',false,metal)}<div><b>${T['t'+pl].name}</b><span>Trofeum na półkę w skrzyni</span></div></li>`;
 if(pl===1)items+=`<li><svg viewBox="0 0 64 64"><rect x="12" y="8" width="40" height="48" rx="4" fill="#e8d6a8" stroke="#7a5414" stroke-width="2.5"/><path d="M20 20h24M20 28h24M20 36h16" stroke="#7a5414" stroke-width="3"/><circle cx="44" cy="46" r="7" fill="#b02a2a"/></svg><div><b>Schemat Planszy zwycięzcy</b><span>Zrobisz ją w Warsztacie stolarza</span></div></li>`;
 o.innerHTML=`<div class="tp"><div class="rays"></div><div class="kick">${kick}</div><h2>${head}</h2><div class="art">${trophyArt(EX?(EX.art||'hat'):SP?SP.art:xm?'bell':'cup',false,metal)}</div>
  <div class="pod"><div class="p2${pl===2?' me':''}">2</div><div class="p1${pl===1?' me':''}">1</div><div class="p3${pl===3?' me':''}">3</div></div>
  <div class="gr">+${prize} <small>gr</small></div><ul>${items}</ul><button type="button" class="take">Odbierz</button></div>`;
 o.hidden=false;try{coinSfx(4)}catch(e){}
 if(pl===1)for(let i=0;i<40;i++){const c=document.createElement('i');c.className='conf';c.style.cssText=`left:${Math.random()*100}%;background:${['#ffd77a','#e3b23c','#fff2b0','#b02a2a','#7fd0b0'][i%5]};animation-duration:${2+Math.random()*2.5}s;animation-delay:${Math.random()*1.2}s`;o.appendChild(c)}
 o.querySelector('.take').onclick=()=>{o.hidden=true;o.innerHTML='';try{coinSfx(8)}catch(e){}if(onTake)onTake()};
}
/* w teście: po wypłacie z turnieju pokaż ekran nagrody */
if(0){const _tp=tPayout; /* zastąpione przez tPayoutFor (2.26) */tPayout=function(){const st=SAVE.tourn&&TS_.tid&&SAVE.tourn[TS_.tid],was=st&&st.done;_tp();try{const s2=SAVE.tourn&&SAVE.tourn[TS_.tid];if(s2&&s2.done&&!was&&s2.prize){const draw=TS_.data.draw,M=TS_.data.m,me=tMySlot(draw),f=tMatches(draw,M).find(x=>x.mid==='f'),w=M.f.w===0?f.a:f.b;tPrizeScreen(me===w?1:(me===f.a||me===f.b)?2:3,s2.prize)}}catch(e){}}}
/* ---------- Podgląd gry na żywo (turniej): grający wysyła stan stołu do live/{mid}_v, inni mogą oglądać (T_FAST, na razie test) ---------- */
if(T_FAST){
 let TW_last=0,TW_tm=0,TW_sig='',TW_roll=0;{const _th=throwDice;throwDice=function(a,f){TW_roll++;return _th(a,f)}}
 const twCtx=()=>{try{
   if(MODE==='ai'&&typeof TOURN!=='undefined'&&TOURN&&S)return {mid:TOURN.mid,aIsP0:!!TOURN.meA,send:true};
   if(MODE==='online'&&ON&&ON.tourn&&S&&ON.started){const m=tMatches(TS_.data.draw||{slots:[]},TS_.data.m||{}).find(x=>x.mid===ON.tourn.mid);return {mid:ON.tourn.mid,aIsP0:m?m.a===ON.tourn.slots[0]:true,send:S.cur===ON.me}}
 }catch(e){}return null};
 const twSnap=c=>{const ab=x=>c.aIsP0?[x[0],x[1]]:[x[1],x[0]];let ss=0;try{ss=Math.max(0,scoreOf(selVals()))}catch(e){}
   return {sc:ab(S.scores),cur:(S.cur===0)===c.aIsP0?0:1,tp:S.turn+(S.phase==='pick'?ss:0),ph:S.phase,d:S.dice.map(d=>[d.v|0,d.kept?1:0,d.sel?1:0]),fb:S.phase==='farkle'?S.turn:0,r:TW_roll,tt:S.turn,st:D.map(d=>d.style||'ivory'),o:S.dice.map(d=>d.kept?((d.owner===0)===c.aIsP0?0:1):-1)}};
 const twSend=()=>{TW_tm=0;const c=twCtx();if(!c||!c.send||!TS_.ref)return;const v=twSnap(c),sig=JSON.stringify(v);if(sig===TW_sig)return;TW_sig=sig;TW_last=Date.now();v.t=TS();TS_.ref.child('live/'+c.mid+'_v').set(v).catch(()=>{})};
 const _rnd=render;render=function(){_rnd.apply(this,arguments);try{if(!twCtx())return;if(TW_tm)return;const w=Math.max(0,450-(Date.now()-TW_last));TW_tm=setTimeout(twSend,w)}catch(e){}};
 /* widok widza */
 const st=document.createElement('style');st.textContent=`#tWatchOv{position:fixed;inset:0;z-index:65;display:grid;place-items:center;background:#000c;padding:14px}#tWatchOv[hidden]{display:none}
  #tWatchOv .tw{position:relative;width:min(94vw,420px);padding:14px 14px 12px;border-radius:20px;color:#f6ead0;background:linear-gradient(160deg,#4a2c14,#21120a);border:2px solid #e9c873;box-shadow:0 0 0 4px #0006,0 10px 30px #000c}
  #tWatchOv .twh{display:flex;align-items:center;gap:8px;font:800 13px "Alegreya Sans";letter-spacing:.12em;color:#ff8a6a}#tWatchOv .twh::before{content:"";width:9px;height:9px;border-radius:50%;background:#ff5a3a;animation:tPulse 1.2s infinite}
  #tWatchOv .twh{padding-right:30px}#tWatchOv .twh small{margin-left:auto;color:#cdbb98;letter-spacing:0;font-weight:600}#tWatchOv .x{position:absolute;right:8px;top:4px;background:none;border:0;color:#e9c873;font:800 26px sans-serif;cursor:pointer}
  #tWatchOv .twp{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;margin:10px 0 6px}#tWatchOv .twp>div{padding:8px;border-radius:12px;background:#0004;border:1px solid #e9c87322;text-align:center}
  #tWatchOv .twp>div.on{border-color:#ffd77a;box-shadow:0 0 12px #ffd77a55}#tWatchOv .twp b{display:block;font:800 15px "Alegreya Sans";white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#tWatchOv .twp em{display:block;font:800 26px "Alegreya";font-style:normal;color:#ffd77a}
  #tWatchOv .twp i{font:700 13px "Alegreya Sans";font-style:normal;color:#cdbb98}#tWatchOv .twt{margin:8px 0 4px;padding:10px 6px;border-radius:16px;background:radial-gradient(ellipse at 50% 40%,#2f5a3a,#173020);border:3px solid #6a4424;box-shadow:inset 0 0 18px #000a}
  #tWatchOv .twd{display:flex;justify-content:center;gap:6px;flex-wrap:wrap;min-height:52px}#tWatchOv .twd svg{width:46px;height:46px;filter:drop-shadow(0 3px 2px #0009);transition:transform .25s}
  #tWatchOv .twd svg.sel{transform:translateY(-6px);filter:drop-shadow(0 0 6px #ffd77a)}#tWatchOv .twk{display:flex;justify-content:center;gap:4px;margin-top:8px;min-height:30px}#tWatchOv .twk svg{width:28px;height:28px;opacity:.85}
  #tWatchOv .twk:empty::before{content:"Odłożone kości pojawią się tutaj";font:600 12px "Alegreya Sans";color:#9fbfa6;align-self:center}
  #tWatchOv .twm{text-align:center;font:700 16px "Alegreya Sans";min-height:22px;margin:8px 0 2px}#tWatchOv .twm.bad{color:#ff9a7a}#tWatchOv .twm.ok{color:#9fe0b8}
  #tWatchOv .twr{display:flex;gap:6px;overflow-x:auto;margin-top:8px}#tWatchOv .twr button{flex:none;padding:6px 10px;border-radius:10px;border:1px solid #e9c87355;background:#0004;color:#f6ead0;font:700 13px "Alegreya Sans";cursor:pointer}#tWatchOv .twr button.on{background:#e9c87333;border-color:#ffd77a}
  .tlive .lm .tw-go{grid-column:1/4;justify-self:center;margin-top:2px;padding:4px 14px;border-radius:10px;border:1px solid #ffd77a88;background:#ffd77a22;color:#ffd77a;font:800 13px "Alegreya Sans";cursor:pointer}`;document.head.appendChild(st);
 const ov=document.createElement('div');ov.id='tWatchOv';ov.hidden=true;ov.innerHTML='<div class="tw"><button type="button" class="x" aria-label="Zamknij">×</button><div class="twh">NA ŻYWO <small></small></div><div class="twp"></div><div class="twt"><div class="twd"></div><div class="twk"></div></div><div class="twm"></div><div class="twr"></div></div>';document.body.appendChild(ov);
 let TW_mid=null;
 ov.querySelector('.x').onclick=()=>{ov.hidden=true;TW_mid=null};ov.addEventListener('click',e=>{if(e.target===ov){ov.hidden=true;TW_mid=null}});
 const die=(v,cls)=>{v=Math.max(1,Math.min(6,v|0));return `<svg viewBox="0 0 128 128" class="${cls||''}"><rect x="6" y="6" width="116" height="116" rx="22" fill="#f4ead2" stroke="#8a6a3a" stroke-width="4"/>${PIPS[v].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="${v===1?'#a8281e':'#2a1a0e'}"/>`).join('')}</svg>`};
 const twMatches=()=>{const D=TS_.data,draw=D.draw;if(!draw||draw.cancelled)return [];const ph=tPhase();if(ph[0]!=='r')return [];const ri=+ph[1],M=D.m||{};
   return tMatches(draw,M).filter(m=>m.round===ri&&m.a!=null&&m.b!=null&&!(tIsBot(draw,m.a)&&tIsBot(draw,m.b)))};
 function twRender(){if(ov.hidden||!TW_mid)return;const D=TS_.data,draw=D.draw;if(!draw)return;const L=D.live||{},v=L[TW_mid+'_v'],M=(D.m||{})[TW_mid];
   const m=tMatches(draw,D.m||{}).find(x=>x.mid===TW_mid);if(!m)return;const nA=esc(tName(draw,m.a)),nB=esc(tName(draw,m.b));
   const sc=M?M.s:v?v.sc:(L[TW_mid]&&L[TW_mid].s)||[0,0],cur=v&&!M?v.cur:-1;
   ov.querySelector('.twp').innerHTML=`<div class="${cur===0?'on':''}"><b>${nA}</b><em>${sc[0]}</em>${cur===0?`<i>tura: ${v.tp} pkt</i>`:'<i>&nbsp;</i>'}</div><i>do ${T_TARGET}</i><div class="${cur===1?'on':''}"><b>${nB}</b><em>${sc[1]}</em>${cur===1?`<i>tura: ${v.tp} pkt</i>`:'<i>&nbsp;</i>'}</div>`;
   const ago=v&&v.t?Math.max(0,Math.round((tNow()-v.t)/1000)):null;ov.querySelector('.twh small').textContent=M?'mecz zakończony':ago==null?'czekamy na pierwszy rzut':ago<5?'teraz':`${ago} s temu`;
   const dd=v?v.d||[]:[],free=dd.filter(x=>!x[1]),kept=dd.filter(x=>x[1]);
   ov.querySelector('.twd').innerHTML=v&&v.ph!=='start'?free.map(x=>die(x[0],x[2]?'sel':'')).join(''):'';ov.querySelector('.twk').innerHTML=kept.map(x=>die(x[0])).join('');
   const who=v?(v.cur===0?nA:nB):'',mm=ov.querySelector('.twm');let t='',c='';
   if(M){const w=M.w===0?nA:nB;t=`Wygrywa ${w}!`;c='ok'}else if(!v)t='Mecz jeszcze się nie zaczął.';
   else if(v.ph==='farkle'){t=`${who}: pudło! Przepada ${v.fb} pkt.`;c='bad'}else if(v.ph==='rolling')t=`${who} rzuca…`;else if(v.ph==='pick')t=`${who} wybiera kości`;else if(v.ph==='over')t='Koniec meczu';else t=`Kolej: ${who}`;
   mm.innerHTML=t;mm.className='twm '+c;
   const me=tMySlot(draw),ms=twMatches().filter(x=>x.a!==me&&x.b!==me);ov.querySelector('.twr').innerHTML=ms.length>1?ms.map(x=>`<button type="button" data-m="${x.mid}" class="${x.mid===TW_mid?'on':''}">${esc(tName(draw,x.a)).replace(' (bot)','')} – ${esc(tName(draw,x.b)).replace(' (bot)','')}</button>`).join(''):'';
   ov.querySelectorAll('.twr button').forEach(b=>b.onclick=()=>{TW_mid=b.dataset.m;twRender()})}
 window.tWatchOpen2D=function(mid){TW_mid=mid;ov.hidden=false;twRender()};
 /* 2.33: podgląd w 3D – ten sam stół i kości co w grze; widz odtwarza rzuty z migawek live/{mid}_v */
 let WS=null;
 const ws3=document.createElement('div');ws3.id='tW3';ws3.hidden=true;ws3.innerHTML='<div class="w3bot"><div class="w3top"><span class="w3live">NA ŻYWO</span><small></small></div><div class="w3r"></div><button type="button" class="btn p w3x">Wyjdź z podglądu</button></div>';document.body.appendChild(ws3);
 {const st2=document.createElement('style');st2.textContent=`#tW3[hidden]{display:none}#tW3 .w3top{justify-self:center;display:flex;gap:8px;align-items:center;white-space:nowrap;max-width:94vw;overflow:hidden;padding:4px 12px;border-radius:999px;background:#000a;border:1px solid #ff8a6a88;font:800 12px "Alegreya Sans";color:#ff8a6a;letter-spacing:.1em;pointer-events:none}
  #tW3 .w3live::before{content:"";display:inline-block;width:8px;height:8px;margin-right:6px;border-radius:50%;background:#ff5a3a;animation:tPulse 1.2s infinite}#tW3 .w3top small{color:#cdbb98;letter-spacing:0;font-weight:600;overflow:hidden;text-overflow:ellipsis}
  #tW3 .w3bot{position:fixed;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 10px);z-index:40;display:grid;gap:8px;padding:0 14px}#tW3 .w3x{width:100%}
  #tW3 .w3r{display:flex;gap:6px;overflow-x:auto}#tW3 .w3r:empty{display:none}#tW3 .w3r button{flex:none;padding:7px 11px;border-radius:10px;border:1px solid #e9c87355;background:#000a;color:#f6ead0;font:700 13px "Alegreya Sans";cursor:pointer}#tW3 .w3r button.on{background:#e9c87344;border-color:#ffd77a}
  body.tw3 .acts,body.tw3 #menuBtn,body.tw3 #shoutBtn,body.tw3 #claimBtn,body.tw3 #coach{visibility:hidden!important}`;document.head.appendChild(st2)}
 const wsNames=mid=>{const draw=TS_.data.draw,m=draw&&tMatches(draw,TS_.data.m||{}).find(x=>x.mid===mid);return m?[tName(draw,m.a).replace(' (bot)',''),tName(draw,m.b).replace(' (bot)','')]:['?','?']};
 function wsStart(mid){
   if(!WS&&S&&!['start','over'].includes(S.phase)){toast('Najpierw skończ swoją partię.');return}
   if(!WS)WS={pmode:MODE,pln:LNAMES.slice()};WS.mid=mid;WS.r=null;WS.busy=false;WS.k='';WS.ph='';WS.fv='';WS.done=0;
   $('#tournOv').classList.remove('show');$('#start').classList.remove('show');$('#end').classList.remove('show');$('#menu').classList.remove('show');try{hideScenes()}catch(e){}if(typeof villageHide==='function')villageHide();
   const nm=wsNames(mid);MODE='local';LNAMES=nm;
   S={scores:[0,0],cur:0,turn:0,dice:D,phase:'start',target:T_TARGET,busy:true,stake:0,diff:'normal',watch:1};WS.S=S;
   D.forEach((d,i)=>{d.kept=false;d.sel=false;d.parked=true;d.ord=i;d.owner=i<3?0:1});
   $('#c0 h3').textContent=nm[0];$('#c1 h3').textContent=nm[1];$('#d1').textContent='';$('#bub0').classList.remove('show');$('#bub1').classList.remove('show');
   document.body.classList.add('tw3');ws3.hidden=false;render();msg('Czekamy na rzut…');wsTick();setTimeout(fit,50)}
 function wsExit(back){if(!WS)return;const w=WS;WS=null;ws3.hidden=true;document.body.classList.remove('tw3');
   if(S===w.S){LNAMES=w.pln;S=null;MODE='ai';newGame();try{applySetFor(0)}catch(e){}}
   setTimeout(fit,50);if(back){try{showStart()}catch(e){}tOpen()}}
 ws3.querySelector('.w3x').onclick=()=>wsExit(true);
 function wsKept(v){let ord=D.filter(d=>d.kept).length;
   D.forEach((d,i)=>{const x=v.d[i]||[1,0,0],k=!!x[1];
     if(k&&!d.kept){d.kept=true;d.sel=false;d.parked=false;d.owner=v.o&&v.o[i]>=0?v.o[i]:v.cur;d.ord=ord++;if(x[0]&&x[0]!==d.v){d.v=x[0];try{d.off=new T.Quaternion().setFromUnitVectors(NORM[FACE_V.indexOf(d.v)],NORM[d.k||0])}catch(e){}}}
     else if(!k&&d.kept){d.kept=false;d.parked=true;d.sel=false}})}
 async function wsApply(v){
   const who=LNAMES[v.cur]||'';S.scores=[v.sc[0]|0,v.sc[1]|0];
   if(v.cur!==S.cur){S.cur=v.cur;D.forEach(d=>{if(d.kept){d.kept=false;d.parked=true}d.sel=false})}
   const fv=JSON.stringify(v.d.filter(x=>!x[1]).map(x=>x[0]));
   const newRoll=(v.ph==='pick'||v.ph==='farkle')&&(v.r!=null?v.r!==WS.r:((WS.ph!=='pick'&&WS.ph!=='farkle')||fv!==WS.fv));
   wsKept(v);
   if(newRoll){WS.r=v.r;const act=D.filter(d=>!d.kept),vals=act.map(d=>(v.d[D.indexOf(d)]||[1])[0]||1);S.phase='rolling';if(v.tt!=null)S.turn=v.tt;render();msg(`${who} rzuca…`);
     const pr=throwDice(act,vals);if(v.st)D.forEach((d,i)=>{if(v.st[i]&&(SKINS[v.st[i]]||SPECIAL[v.st[i]]))applyStyle(d,v.st[i])});try{shake(.25)}catch(e){}await pr;if(!WS||S!==WS.S)return}
   else if(v.ph==='rolling'){S.phase='rolling';render();msg(`${who} rzuca…`);WS.ph=v.ph;return}
   D.forEach((d,i)=>{if(!d.kept)d.sel=!!(v.d[i]&&v.d[i][2])});
   S.phase=v.ph;S.turn=v.tt!=null?v.tt:Math.max(0,(v.tp|0)-Math.max(0,scoreOf(selVals())));
   WS.ph=v.ph;WS.fv=fv;render();
   if(v.ph==='farkle'){msg(`${who}: pudło! Przepada ${v.fb} pkt.`,true);if(newRoll)try{sfxFarkle()}catch(e){}}
   else if(v.ph==='pick'){const ss=scoreOf(selVals());msg(ss>0?`${who} wybiera: ${ss} pkt, w turze ${S.turn+ss}`:`${who} wybiera kości…`)}
   else if(v.ph==='over')msg('Koniec meczu');else msg(`Kolej: ${who}`)}
 async function wsTick(){if(!WS)return;if(S!==WS.S||MODE!=='local'){WS=null;ws3.hidden=true;document.body.classList.remove('tw3');return}
   const D0=TS_.data,L=D0.live||{},v=L[WS.mid+'_v'],M=(D0.m||{})[WS.mid];
   const ago=v&&v.t?Math.max(0,Math.round((tNow()-v.t)/1000)):null;ws3.querySelector('small').textContent=`${LNAMES[0]} – ${LNAMES[1]} · `+(M?'mecz zakończony':ago==null?'czekamy na pierwszy rzut':ago<5?'teraz':`${ago} s temu`);
   {const draw=D0.draw,me=draw?tMySlot(draw):-1,ms=draw?twMatches().filter(x=>x.a!==me&&x.b!==me&&!(D0.m||{})[x.mid]):[];const h=ms.length>1?ms.map(x=>`<button type="button" data-m="${x.mid}" class="${x.mid===WS.mid?'on':''}">${esc(wsNames(x.mid).join(' – '))}</button>`).join(''):'';
     const r=ws3.querySelector('.w3r');if(r.dataset.h!==h){r.dataset.h=h;r.innerHTML=h;r.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.m!==WS.mid)wsStart(b.dataset.m)})}}
   if(M&&!WS.busy){if(!WS.done){WS.done=1;S.scores=M.s.slice();S.phase='over';render();msg(`Wygrywa ${LNAMES[M.w]}! ${M.s[0]} : ${M.s[1]}`)}return}
   if(!v||WS.busy)return;const k=JSON.stringify([v.r,v.ph,v.d,v.cur,v.sc,v.tt]);if(k===WS.k)return;WS.k=k;WS.busy=true;try{await wsApply(v)}catch(e){console.warn(e)}if(WS){WS.busy=false;setTimeout(wsTick,30)}}
 setInterval(()=>{try{wsTick()}catch(e){}},400);
 {const _tp=tPlay;tPlay=function(){if(WS)wsExit(false);return _tp.apply(this,arguments)}}
 window.tWatchOpen=function(mid){try{wsStart(mid)}catch(e){console.warn(e);window.tWatchOpen2D(mid)}};
 window.tWatchExit=()=>wsExit(true);

 setInterval(twRender,1000);const _ad=tAfterData;tAfterData=function(){_ad();try{twRender()}catch(e){}};
 /* przycisk „Oglądaj” przy meczach w sekcji NA ŻYWO (oprócz własnego meczu) */
 const _r4=tRender;tRender=function(){_r4();try{const D=TS_.data,draw=D.draw;if(!draw)return;const me=tMySlot(draw),ms=twMatches().filter(m=>!(D.m||{})[m.mid]);
   const rows=document.querySelectorAll('#tBody .tlive .lm');rows.forEach((r,i)=>{const m=ms[i];if(!m||m.a===me||m.b===me)return;const b=document.createElement('button');b.type='button';b.className='tw-go';b.textContent='▶ Oglądaj';b.onclick=()=>tWatchOpen(m.mid);r.appendChild(b)})}catch(e){}};
}
