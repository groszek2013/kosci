/* zapis gry na urządzeniu: sakiewka, zakupy, ustawienia, statystyki, osiągnięcia */
const VERSION='2.35';
const SAVE={gr:200,owned:{skin:{ivory:1},spec:{},board:{oak:1},table:{tavern:1}},skin:'ivory',set:[],board:'oak',table:'tavern',diff:'normal',stake:20,target:4000,loanDay:'',vibe:true,stats:{},ach:{}};
try{const s=JSON.parse(localStorage.getItem('kosci-save'));if(s)for(const k in s)SAVE[k]=(typeof s[k]==='object'&&s[k]&&!Array.isArray(s[k])&&typeof SAVE[k]==='object')?Object.assign(SAVE[k],s[k]):s[k];
  else{const old=JSON.parse(localStorage.getItem('kosci-stats')||'null');if(old){SAVE.stats.aiWins=old.w||0;SAVE.stats.aiLosses=old.l||0}const t=+localStorage.getItem('kosci-target');if(t)SAVE.target=t}}catch(e){}
let cloudReady=false,cloudTimer=null,cloudErr='';
const saveLocal=()=>{try{localStorage.setItem('kosci-save',JSON.stringify(SAVE))}catch(e){}};
const saveGame=()=>{SAVE.t=Date.now();SAVE.dirty=true;saveLocal();if(cloudReady&&typeof cloudPush==='function'){clearTimeout(cloudTimer);cloudTimer=setTimeout(cloudPush,1200)}};
const stat=(k,n=1)=>{SAVE.stats[k]=(SAVE.stats[k]||0)+n;if(typeof questTick==='function')questTick(k,n)};
const statMax=(k,v)=>{if(v>(SAVE.stats[k]||0))SAVE.stats[k]=v};
const canVibe=typeof navigator.vibrate==='function';
function vibe(ms,force){if((SAVE.vibe||force)&&canVibe)try{return navigator.vibrate(ms)}catch(e){}return false}
const fmtGr=n=>n.toLocaleString('pl-PL')+' gr';
const DIFF={easy:{name:'Łatwy',mult:1.2,cap:50,desc:'Karczmarz gra nieuważnie. Wygrana: stawka × 1,2. Zakład najwyżej 50 gr.'},normal:{name:'Normalny',mult:2,cap:200,desc:'Uczciwa gra. Wygrana: stawka × 2. Zakład najwyżej 200 gr.'},hard:{name:'Trudny',mult:2.5,cap:500,desc:'Karczmarz gra sprytnie i ma 3 kości szczęściarza. Wygrana: stawka × 2,5. Zakład najwyżej 500 gr.'}};

/* ================= SCENA 3D ================= */
const T=THREE;
const canvas=$('#gl');
const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
renderer.outputEncoding=T.sRGBEncoding;
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.24;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene();scene.background=new T.Color(0x0b0603);scene.fog=new T.Fog(0x0b0603,30,64);
const camera=new T.PerspectiveCamera(36,1,.1,140);
const maxAniso=renderer.capabilities.getMaxAnisotropy();
function tex(c,rep){const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=Math.min(8,maxAniso);if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
const std=o=>new T.MeshStandardMaterial(o);
function cvs(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c}

/* wymiary skrzynki (jednostki świata) */
const BW=11,BL=15.3,FW=9.5,FL=13.3,RH=.55,BASE=-.35,SR=(BW-FW)/2,ER=(BL-FL)/2,GW=5,GD=.62,DS=.9;

/* tekstury */
const RAIL={planks:1,h:24,s:42,l:20,lv:4,knots:true,nails:false,gap:1.8,lw:1.3,blot:3,scratch:6,seam:0};
const floorT=tex(woodTex(1024,1434,{planks:5,h:27,s:40,l:27,lv:9,seed:11,knots:true,nails:true,gap:2.6,lw:1.6,blot:9,scratch:22,seam:5}));
const endT=tex(woodTex(1024,160,{...RAIL,seed:3}));
const sideT=tex(rot(woodTex(1400,128,{...RAIL,seed:7})));
const tableT=tex(rot(woodTex(1024,512,{planks:4,h:24,s:38,l:19,lv:12,hv:10,sv:16,seed:31,knots:true,nails:false,gap:2.4,lw:1.4,blot:10,scratch:40,seam:6,stains:2,wax:2})),[80/6,80/12]);
const ironT=tex(cvs(128,128,(g,w,h)=>{const R=rng(5);g.fillStyle='#45454b';g.fillRect(0,0,w,h);
  for(let i=0;i<1400;i++){g.fillStyle=R()<.5?'rgba(0,0,0,.18)':'rgba(255,255,255,.07)';g.fillRect(R()*w,R()*h,1+R()*2,1+R()*2)}
  for(let i=0;i<7;i++){const x=R()*w,y=R()*h,r=6+R()*18,rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(135,62,22,.55)');rg.addColorStop(1,'rgba(135,62,22,0)');g.fillStyle=rg;g.fillRect(x-r,y-r,2*r,2*r)}}));
const staveT=tex(cvs(512,256,(g,w,h)=>{const R=rng(9);const n=14;for(let i=0;i<n;i++){const x=i*w/n;g.fillStyle=`hsl(${26+R()*6} ${42+R()*10}% ${26+R()*10}%)`;g.fillRect(x,0,w/n+1,h);
  for(let k=0;k<26;k++){g.strokeStyle=`rgba(20,10,3,${.08+R()*.2})`;g.lineWidth=.6+R();const xx=x+R()*w/n;g.beginPath();g.moveTo(xx,0);g.lineTo(xx+(R()-.5)*6,h);g.stroke()}
  g.fillStyle='rgba(8,4,1,.85)';g.fillRect(x,0,2,h)}}));
const flameT=new T.CanvasTexture(cvs(64,128,(g,w,h)=>{const rg=g.createRadialGradient(32,86,2,32,80,44);rg.addColorStop(0,'rgba(255,255,255,1)');rg.addColorStop(.25,'rgba(255,236,170,.95)');rg.addColorStop(.55,'rgba(255,150,50,.6)');rg.addColorStop(1,'rgba(255,90,0,0)');
  g.fillStyle=rg;g.beginPath();g.moveTo(32,6);g.bezierCurveTo(52,48,56,92,32,118);g.bezierCurveTo(8,92,12,48,32,6);g.fill()}));
const glowT=new T.CanvasTexture(cvs(128,128,(g,w,h)=>{const rg=g.createRadialGradient(64,64,0,64,64,64);rg.addColorStop(0,'rgba(255,200,120,.9)');rg.addColorStop(.3,'rgba(255,150,60,.35)');rg.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=rg;g.fillRect(0,0,w,h)}));
/* wygląd kości: wzory zwykłe i specjalne */
const SKINS={
  ivory:{name:'Kość słoniowa',c:['#fffaf0','#f1e5cb','#c9b388'],p:['#5d3f29','#120a05'],price:0},
  bone:{name:'Stara kość',c:['#e2cf9c','#bf9f62','#7a5a2a'],p:['#3a2412','#120804'],price:150},
  ebony:{name:'Heban ze złotem',c:['#4f453c','#241d17','#0d0a08'],p:['#ffe9a8','#b8892e'],price:400},
  crimson:{name:'Karmazyn',c:['#d4514a','#931f1f','#4e0c0c'],p:['#ffffff','#d9cfc4'],price:300},
  oak:{name:'Dębowe',c:['#d0a26a','#9a6a3a','#5e3c1c'],p:['#2a170a','#0b0603'],price:250},
  jade:{name:'Jadeit',c:['#b4e2c4','#5e9e78','#2c5a40'],p:['#f7f3e2','#b9b39a'],price:600},
  iron:{name:'Kute żelazo',c:['#c4c4ca','#7c7c84','#3c3c42'],p:['#1a1a1c','#000000'],price:500},
  gold:{name:'Złote',c:['#fff3b8','#e0b84a','#8a6418'],p:['#3a2208','#120800'],price:1500},
  xmas:{name:'Mikołajkowy',c:['#e5473f','#b81f22','#5e0b0e'],p:['#ffffff','#cfdbe9'],price:0,gift:1}
};
const W6=w=>{const s=w.reduce((a,b)=>a+b,0);return w.map(x=>x/s)},UNI=W6([1,1,1,1,1,1]);
const SPECIAL={
  krzywa:{name:'Krzywa kość',desc:'Jedynka wypada odrobinę częściej.',w:W6([1.25,1,1,1,1,1]),price:120,c:['#efe4c6','#d6c49a','#9c8658'],p:['#8a1c1c','#3d0606']},
  pielgrzym:{name:'Kość pielgrzyma',desc:'Rzadko wypada szóstka, częściej niskie oczka. Pomaga przy stritach.',w:W6([1.15,1.15,1.15,1.15,1,.4]),price:150,c:['#e9dcc0','#cbb790','#8c7650'],p:['#2b4a8a','#0e1d3d']},
  diabel:{name:'Kość diabła',desc:'Szóstka wypada ponad dwa razy częściej. Najlepsza w parze lub trójce.',w:W6([1,1,1,1,1,2.4]),price:220,c:['#3a1414','#1e0808','#080202'],p:['#ff5a3a','#8a1206']},
  kupiec:{name:'Kość kupca',desc:'Piątka wypada prawie dwa razy częściej.',w:W6([1,1,1,1,1.9,1]),price:260,c:['#f2c46a','#c9902e','#7a5414'],p:['#2a1606','#0a0502']},
  krol:{name:'Kość królewska',desc:'Częściej jedynki i piątki.',w:W6([1.6,1,1,1,1.45,1]),price:650,c:['#a07ad0','#5e3a8e','#2c1648'],p:['#ffe08a','#b8892e']},
  hazard:{name:'Kość hazardzisty',desc:'Dużo jedynek, ale piątka nie wypada nigdy.',w:W6([2,1,1,1,0,1]),price:700,c:['#9fb4c8','#58708a','#2a3a4c'],p:['#ffffff','#c8d4e0']},
  szczesc:{name:'Kość szczęściarza',desc:'Jedynka wypada prawie dwa razy częściej.',w:W6([1.9,1,1,1,1.15,1]),price:800,c:['#8fd08a','#3f8a3a','#1a4a18'],p:['#ffe08a','#b8892e']},
  drwal:{name:'Kość drwala',desc:'Dwójka i trójka wypadają częściej. Dobra do trójek.',w:W6([1,1.5,1.5,1,1,1]),price:120,c:['#c89a62','#8a5e30','#4a2e12'],p:['#f3e6c8','#bfa77a']},
  pszczel:{name:'Kość pszczelarza',desc:'Piątka wypada częściej, szóstka rzadziej.',w:W6([1,1,1,1,1.5,.7]),price:140,c:['#f6d36a','#d39a22','#7a5208'],p:['#2a1606','#0a0502']},
  rybak:{name:'Kość rybaka',desc:'Parzyste oczka wypadają częściej.',w:W6([1,1.3,1,1.3,1,1.3]),price:120,c:['#9cc8d8','#4f8aa0','#1e4656'],p:['#f4f8fa','#b8ccd4']},
  gornik:{name:'Kość górnika',desc:'Czwórka wypada ponad dwa razy częściej. Trzy czwórki to 400 punktów.',w:W6([1,1,1,2.2,1,1]),price:130,c:['#8a8478','#5a554c','#2a2722'],p:['#f0c060','#a8761c']},
  parobek:{name:'Kość parobka',desc:'Trójka wypada prawie dwa razy częściej, jedynka rzadziej.',w:W6([.8,1,1.9,1,1,1]),price:120,c:['#e2cf8a','#b39a4a','#6a5520'],p:['#3a5a1a','#1a2a08']},
  mnich:{name:'Kość mnicha',desc:'Jedynka, trójka i piątka wypadają częściej.',w:W6([1.3,1,1.3,1,1.3,1]),price:240,c:['#7a5a3a','#4e3620','#24160a'],p:['#f3e6c8','#c8b48a']},
  zboj:{name:'Kość zbójnika',desc:'Jedynka nie wypada nigdy, ale piątka i szóstka dużo częściej.',w:W6([0,1,1,1,2.2,2.2]),price:230,c:['#5a6a3a','#36421e','#161c0a'],p:['#e8d8a8','#a8945e']},
  najem:{name:'Kość najemnika',desc:'Piątka i szóstka wypadają częściej.',w:W6([1,1,1,1,1.4,1.6]),price:220,c:['#a83a2a','#6e1e14','#320a06'],p:['#e8e8ec','#9a9aa4']},
  rycerz:{name:'Kość rycerza',desc:'Jedynka i szóstka wypadają częściej.',w:W6([1.6,1,1,1,1.2,1.6]),price:700,c:['#dfe4ea','#9aa4b0','#4a525c'],p:['#8a1c1c','#3d0606']},
  upior:{name:'Kość upiora',desc:'Jedynka wypada często, a dwójka nie wypada nigdy.',w:W6([1.3,0,1,1,1,1]),price:750,c:['#c8d4cc','#7e9086','#2e3a34'],p:['#1a2420','#000000']}
};
const PIPS={1:[[64,64]],2:[[38,38],[90,90]],3:[[37,37],[64,64],[91,91]],4:[[39,39],[89,39],[39,89],[89,89]],5:[[38,38],[90,38],[64,64],[38,90],[90,90]],6:[[40,36],[88,36],[40,64],[88,64],[40,92],[88,92]]};
const texCache={};
/* kości Mikołajkowe: czerwone, oszronione */
function xmasFace(g,v,PIPS,rng){
  g.save();g.scale(2,2); // rysujemy w 128, płótno 256 dla drobnych detali
  const R=rng(v*31+7);
  const bg=g.createRadialGradient(44,38,6,64,64,98);bg.addColorStop(0,'#d63a33');bg.addColorStop(.55,'#a3161b');bg.addColorStop(1,'#4e080b');g.fillStyle=bg;g.fillRect(0,0,128,128);
  // mgiełka szronu przy krawędziach
  const edge=(x0,y0,x1,y1)=>{const l=g.createLinearGradient(x0,y0,x1,y1);l.addColorStop(0,'rgba(228,240,255,.42)');l.addColorStop(1,'rgba(225,238,255,0)');return l};
  g.fillStyle=edge(0,0,0,24);g.fillRect(0,0,128,24);g.fillStyle=edge(0,128,0,104);g.fillRect(0,104,128,24);g.fillStyle=edge(0,0,24,0);g.fillRect(0,0,24,128);g.fillStyle=edge(128,0,104,0);g.fillRect(104,0,24,128);
  // pióra szronu rosnące od krawędzi
  const feather=(x,y,a,len,w,depth)=>{g.lineWidth=w;g.strokeStyle=`rgba(240,248,255,${.4+R()*.4})`;let px=x,py=y;const steps=Math.max(2,len/2.2|0);g.beginPath();g.moveTo(px,py);
    const pts=[];for(let i=0;i<steps;i++){a+=(R()-.5)*.35;px+=Math.cos(a)*2.2;py+=Math.sin(a)*2.2;g.lineTo(px,py);pts.push([px,py,a])}g.stroke();
    if(depth>0)for(let i=1;i<pts.length;i++){const [bx,by,ba]=pts[i];for(const s of [1,-1])if(R()<.75)feather(bx,by,ba+s*(1+R()*.25),len*(.22+R()*.2)*(1-i/pts.length*.5),w*.75,depth-1)}};
  for(let i=0;i<56;i++){const side=i%4,t=R()<.65?(R()<.5?R()*30:98+R()*30):R()*128;let x,y,a;if(side===0){x=t;y=0;a=Math.PI/2}else if(side===1){x=t;y=128;a=-Math.PI/2}else if(side===2){x=0;y=t;a=0}else{x=128;y=t;a=Math.PI}
    feather(x,y,a+(R()-.5)*.8,8+R()*20,.95,2)}
  // kryształki: gęściej przy brzegach
  for(let i=0;i<4200;i++){const x=R()*128,y=R()*128,d=Math.min(x,y,128-x,128-y);if(R()>Math.exp(-d/22)*.9+.12)continue;
    g.fillStyle=`rgba(242,249,255,${.18+R()*.45})`;const s=.4+R()*1.1;g.fillRect(x,y,s,s)}
  // kilka gwiazdek szronu
  for(let i=0;i<6;i++){const x=R()*128,y=R()*128,r=1.5+R()*2.5;g.strokeStyle='rgba(245,250,255,.45)';g.lineWidth=.35;for(let k=0;k<3;k++){const a=k*Math.PI/3;g.beginPath();g.moveTo(x-Math.cos(a)*r,y-Math.sin(a)*r);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.stroke()}}
  g.fillStyle='rgba(200,222,255,.09)';g.fillRect(0,0,128,128);
  g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=4;g.strokeRect(2,2,124,124);
  for(const [x0,y0] of PIPS[v]){const r=v===1?16:11.5,x=x0,y=y0+r*.14; // bombka zamiast oczka
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x+1.2,y+1.6,r,r*.96,0,0,7);g.fill();
    const bg2=g.createRadialGradient(x-r*.38,y-r*.42,r*.08,x,y,r*1.05);bg2.addColorStop(0,'#fffbe0');bg2.addColorStop(.3,'#ffd864');bg2.addColorStop(.72,'#d39a22');bg2.addColorStop(1,'#7a5208');g.fillStyle=bg2;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='rgba(60,30,0,.7)';g.lineWidth=1.1;g.stroke();
    g.strokeStyle='rgba(255,240,190,.55)';g.lineWidth=r*.09;g.beginPath();g.ellipse(x,y,r*.98,r*.32,0,0,7);g.stroke();
    g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.ellipse(x-r*.36,y-r*.4,r*.2,r*.13,-.6,0,7);g.fill();
    const cw=r*.5,ch=r*.36,cy=y-r-ch*.55;const cg=g.createLinearGradient(x-cw/2,0,x+cw/2,0);cg.addColorStop(0,'#8c8c96');cg.addColorStop(.45,'#f2f2f6');cg.addColorStop(1,'#6a6a74');g.fillStyle=cg;g.fillRect(x-cw/2,cy,cw,ch);
    g.strokeStyle='#d8d8de';g.lineWidth=Math.max(.8,r*.09);g.beginPath();g.arc(x,cy-r*.12,r*.16,0,7);g.stroke()}
  g.restore();
}
function faceTex(v,id){
  const k=id+v;if(texCache[k])return texCache[k];const st=SKINS[id]||SPECIAL[id];
  if(id==='xmas')return texCache[k]=tex(cvs(256,256,g=>xmasFace(g,v,PIPS,rng)));if(st&&st.forge)return texCache[k]=tex(cvs(128,128,g=>forgeFace(g,v,st.forge-1,st)));
  return texCache[k]=tex(cvs(128,128,(g)=>{
    const gr=g.createRadialGradient(44,38,8,64,64,96);gr.addColorStop(0,st.c[0]);gr.addColorStop(.6,st.c[1]);gr.addColorStop(1,st.c[2]);g.fillStyle=gr;g.fillRect(0,0,128,128);
    if(id==='oak'){const R=rng(v*7);for(let i=0;i<40;i++){g.strokeStyle=`rgba(60,30,10,${.08+R()*.15})`;g.lineWidth=.6+R();const y=R()*128;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(40,y+(R()-.5)*14,90,y+(R()-.5)*14,128,y+(R()-.5)*8);g.stroke()}}
    if(id==='bone'){const R=rng(v*11+5);
      for(let i=0;i<7;i++){const x=R()*128,y=R()*128,r=10+R()*26,rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(110,70,25,.35)');rg.addColorStop(1,'rgba(110,70,25,0)');g.fillStyle=rg;g.fillRect(x-r,y-r,2*r,2*r)}
      for(let i=0;i<500;i++){g.fillStyle=R()<.6?'rgba(70,40,10,.18)':'rgba(255,245,220,.12)';g.fillRect(R()*128,R()*128,1+R()*2,1)}
      g.strokeStyle='rgba(60,35,10,.55)';g.lineWidth=1.2;for(let i=0;i<3;i++){let x=R()*128,y=R()*128;g.beginPath();g.moveTo(x,y);for(let k=0;k<5;k++){x+=(R()-.5)*30;y+=(R()-.5)*30;g.lineTo(x,y)}g.stroke()}}
    if(id==='jade'){const R=rng(v*3);for(let i=0;i<14;i++){g.strokeStyle=`rgba(255,255,255,${.06+R()*.1})`;g.lineWidth=1+R()*3;g.beginPath();g.moveTo(R()*128,R()*128);g.quadraticCurveTo(R()*128,R()*128,R()*128,R()*128);g.stroke()}}
    if(st.paint)st.paint(g,v,rng(v*13+3));
    g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=5;g.strokeRect(2.5,2.5,123,123);
    for(const [x,y] of PIPS[v]){const r=v===1?15:10,pg=g.createRadialGradient(x-3,y-3,1,x,y,r);pg.addColorStop(0,st.p[0]);pg.addColorStop(1,st.p[1]);g.fillStyle=pg;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
    if(SPECIAL[id]&&v===1){g.strokeStyle=st.p[0];g.lineWidth=3;g.beginPath();g.arc(64,64,24,0,7);g.stroke()}
    if(st.frame){g.strokeStyle='#a8761c';g.lineWidth=6;g.strokeRect(6,6,116,116);g.strokeStyle='#f6dc8a';g.lineWidth=1.8;g.strokeRect(6,6,116,116);g.fillStyle='#e8c25a';for(const [x,y] of [[6,6],[122,6],[6,122],[122,122]]){g.beginPath();g.arc(x,y,4.5,0,7);g.fill()}for(const [x,y] of PIPS[v]){g.strokeStyle='#e8c25a';g.lineWidth=1.6;g.beginPath();g.arc(x,y,v===1?17:12.5,0,7);g.stroke()}}
  }));
}

/* materiały */
const floorM=std({map:floorT,roughness:.82});
const sideM=std({map:sideT,roughness:.78}),endM=std({map:endT,roughness:.78});
const grooveM=std({color:0x170d06,roughness:.95});
const feltT=tex(cvs(256,64,(g,w,hh)=>{const R=rng(77);g.fillStyle='#5a161b';g.fillRect(0,0,w,hh);
  for(let i=0;i<5000;i++){const v=R();g.fillStyle=v<.5?`rgba(0,0,0,${.08+R()*.12})`:`rgba(255,160,150,${.03+R()*.05})`;g.fillRect(R()*w,R()*hh,1+R()*2.5,1)}
  const sh=g.createLinearGradient(0,0,0,hh);sh.addColorStop(0,'rgba(0,0,0,.45)');sh.addColorStop(.3,'rgba(0,0,0,0)');sh.addColorStop(.7,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=sh;g.fillRect(0,0,w,hh)}));
const feltM=std({map:feltT,roughness:1,color:0xffffff,emissive:0x0c0102});
const ironM=std({map:ironT,color:0xb8b8c0,metalness:.75,roughness:.5});
const tableM=std({map:tableT,roughness:.88});
/* wzory planszy i stołu (sklep) */
const BOARDS={
  oak:{name:'Dębowa',price:0,desc:'Klasyczna skrzynka z dębu z żelaznymi okuciami.',floor:{h:27,s:40,l:27},rail:{h:24,s:42,l:20},metal:[0xb8b8c0,.75],groove:'#5a161b'},
  birch:{name:'Brzozowa',price:400,desc:'Jasne drewno i granatowe sukno w rowkach.',floor:{h:38,s:32,l:50},rail:{h:34,s:30,l:38},metal:[0x8a8a90,.7],groove:'#1f3550'},
  walnut:{name:'Orzechowa',price:600,desc:'Ciemny orzech z mosiężnymi okuciami.',floor:{h:20,s:38,l:17},rail:{h:18,s:36,l:12},metal:[0xd9b45a,.9],groove:'#5a161b'},
  felt:{name:'Karciana',price:800,desc:'Dno wyłożone czerwonym suknem, jak w domu gry.',feltFloor:'#6a1a1e',rail:{h:22,s:40,l:16},metal:[0xb8b8c0,.75],groove:'#3a0c0e'},
  ebony:{name:'Hebanowa',price:1000,desc:'Prawie czarne drewno ze srebrnymi okuciami.',floor:{h:20,s:18,l:10},rail:{h:15,s:16,l:7},metal:[0xeeeef4,.95],groove:'#2a2a3a'},
  royal:{name:'Królewska',price:1500,desc:'Zielone sukno, ciemny orzech i złote okucia.',feltFloor:'#1f5a34',rail:{h:16,s:40,l:13},metal:[0xe6c060,.95],groove:'#6a1a1e'}
};
const TABLES={
  tavern:{name:'Karczemny',price:0,desc:'Ciemne, wysłużone deski karczmy.',wood:{h:24,s:38,l:19}},
  pine:{name:'Sosnowy',price:300,desc:'Jasne, świeżo heblowane deski.',wood:{h:32,s:42,l:36}},
  cloth:{name:'Lniany obrus',price:500,desc:'Stół nakryty obrusem w czerwone pasy.',cloth:true},
  stone:{name:'Kamienny',price:700,desc:'Blat z kamiennych płyt.',stone:true},
  noble:{name:'Szlachecki',price:1200,desc:'Stół obity bordowym aksamitem we wzory.',noble:true}
};
function feltC(col,w,hh,seed){return cvs(w,hh,(g)=>{const R=rng(seed||77);g.fillStyle=col;g.fillRect(0,0,w,hh);
  for(let i=0;i<w*hh/12;i++){const v=R();g.fillStyle=v<.5?`rgba(0,0,0,${.08+R()*.12})`:`rgba(255,220,200,${.03+R()*.05})`;g.fillRect(R()*w,R()*hh,1+R()*2.5,1)}})}
function grooveC(col){const c=feltC(col,256,64,77),g=c.getContext('2d'),sh=g.createLinearGradient(0,0,0,64);sh.addColorStop(0,'rgba(0,0,0,.45)');sh.addColorStop(.3,'rgba(0,0,0,0)');sh.addColorStop(.7,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=sh;g.fillRect(0,0,256,64);return c}
function floorC(b){if(b.feltFloor){const c=feltC(b.feltFloor,512,716,5),g=c.getContext('2d'),vg=g.createRadialGradient(256,358,100,256,358,460);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=vg;g.fillRect(0,0,512,716);return c}
  return woodTex(1024,1434,{planks:5,...b.floor,lv:9,seed:11,knots:true,nails:true,gap:2.6,lw:1.6,blot:9,scratch:22,seam:5})}
function tableC(tb){
  if(tb.wood)return rot(woodTex(1024,512,{planks:4,...tb.wood,lv:12,hv:10,sv:16,seed:31,knots:true,nails:false,gap:2.4,lw:1.4,blot:10,scratch:40,seam:6,stains:2,wax:2}));
  if(tb.cloth)return cvs(512,512,(g)=>{const R=rng(3);g.fillStyle='#d9ccb0';g.fillRect(0,0,512,512);
    for(let y=0;y<512;y+=3){g.fillStyle=`rgba(90,70,40,${.04+R()*.05})`;g.fillRect(0,y,512,1)}for(let x=0;x<512;x+=3){g.fillStyle=`rgba(90,70,40,${.03+R()*.04})`;g.fillRect(x,0,1,512)}
    g.fillStyle='rgba(140,30,30,.75)';for(const x of [60,84,428,452])g.fillRect(x,0,12,512);g.fillStyle='rgba(140,30,30,.35)';for(const y of [200,300])g.fillRect(0,y,512,8);
    for(let i=0;i<6;i++){const x=R()*512,y=R()*512,r=20+R()*40,rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(110,60,20,.12)');rg.addColorStop(1,'rgba(110,60,20,0)');g.fillStyle=rg;g.fillRect(x-r,y-r,2*r,2*r)}});
  if(tb.stone)return cvs(512,512,(g)=>{const R=rng(8);g.fillStyle='#3a3836';g.fillRect(0,0,512,512);
    const rows=[0,170,340,512];for(let r=0;r<3;r++){let x=r%2?-90:0;while(x<512){const w=150+R()*110;const l=26+R()*14;g.fillStyle=`hsl(30 6% ${l}%)`;g.fillRect(x+3,rows[r]+3,w-6,rows[r+1]-rows[r]-6);
      for(let i=0;i<300;i++){g.fillStyle=R()<.5?'rgba(0,0,0,.12)':'rgba(255,255,255,.06)';g.fillRect(x+R()*w,rows[r]+R()*(rows[r+1]-rows[r]),1+R()*3,1+R()*2)}x+=w}}});
  if(tb.noble)return cvs(512,512,(g)=>{const R=rng(4);g.fillStyle='#4a1016';g.fillRect(0,0,512,512);
    for(let i=0;i<9000;i++){g.fillStyle=R()<.5?'rgba(0,0,0,.1)':'rgba(255,180,180,.04)';g.fillRect(R()*512,R()*512,1+R()*2,1)}
    g.strokeStyle='rgba(220,170,80,.22)';g.lineWidth=3;for(const [cx,cy] of [[128,128],[384,384],[384,128],[128,384]]){g.beginPath();for(let a=0;a<8;a++){const an=a/8*6.283;g.moveTo(cx,cy);g.quadraticCurveTo(cx+Math.cos(an+.4)*50,cy+Math.sin(an+.4)*50,cx+Math.cos(an)*70,cy+Math.sin(an)*70)}g.stroke();g.beginPath();g.arc(cx,cy,14,0,7);g.stroke()}});
}
function swapMap(m,c,rep){if(m.map)m.map.dispose();m.map=tex(c,rep);m.needsUpdate=true}
let curBoard='oak',curTable='tavern';
function applyBoard(id){const b=BOARDS[id]||BOARDS.oak;if(curBoard===id)return;curBoard=id;
  swapMap(floorM,floorC(b));swapMap(endM,woodTex(1024,160,{...RAIL,...b.rail,seed:3}));swapMap(sideM,rot(woodTex(1400,128,{...RAIL,...b.rail,seed:7})));
  swapMap(feltM,grooveC(b.groove));ironM.color.setHex(b.metal[0]);ironM.metalness=b.metal[1];floorM.roughness=b.feltFloor?1:.82}
function applyTable(id){const tb=TABLES[id]||TABLES.tavern;if(curTable===id)return;curTable=id;const s=tb.wood?[80/6,80/12]:[80/7,80/7];swapMap(tableM,tableC(tb),s);tableM.roughness=tb.stone?.7:.9}

function add(geo,mat,x,y,z,cast=true,recv=true){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=recv;scene.add(m);return m}
const boxG=(w,h,d)=>new T.BoxGeometry(w,h,d);

/* stół */
const table=add(new T.PlaneGeometry(80,80),tableM,0,BASE,0,false,true);table.rotation.x=-Math.PI/2;
/* dno skrzynki */
const floor=add(new T.PlaneGeometry(FW,FL),floorM,0,0,0,false,true);floor.rotation.x=-Math.PI/2;
add(boxG(FW,-BASE-.01,FL),grooveM,0,BASE/2-.005,0,false,false);
/* rama */
const RT=RH-BASE;
for(const s of [-1,1])add(boxG(SR,RT,BL),sideM,s*(BW/2-SR/2),BASE+RT/2,0);
for(const s of [-1,1]){
  const z=s*(BL/2-ER/2),seg=(FW-GW)/2,lip=(ER-GD)/2;
  for(const t of [-1,1])add(boxG(seg,RT,ER),endM,t*(GW/2+seg/2),BASE+RT/2,z);
  for(const t of [-1,1])add(boxG(GW,RT,lip),endM,0,BASE+RT/2,z+t*(GD/2+lip/2));
  add(boxG(GW,-BASE,GD),[grooveM,grooveM,feltM,grooveM,grooveM,grooveM],0,BASE/2,z,false,true);
}
/* okucia i nity */
const rivetG=new T.SphereGeometry(.075,10,6);
function rivets(pts){pts.forEach(([x,z])=>{const r=add(rivetG,ironM,x,RH+.055,z,true,false);r.scale.y=.6})}
for(const sx of [-1,1])for(const sz of [-1,1]){
  const x=sx*(BW/2-.42),z=sz*(BL/2-.5);add(boxG(.8,.05,.92),ironM,x,RH+.025,z);
  rivets([[x-.22,z-.25],[x+.22,z-.25],[x-.22,z+.25],[x+.22,z+.25]]);
}
for(const sx of [-1,1])for(const z of [-4.3,0,4.3]){
  const x=sx*(BW/2-SR/2);add(boxG(SR+.1,.05,.34),ironM,x,RH+.025,z);
  add(boxG(.05,RT*.9,.34),ironM,sx*(BW/2+.02),BASE+RT*.5,z,false,true);
  rivets([[x-.18,z],[x+.18,z]]);
}
for(const sz of [-1,1])for(const sx of [-1,1]){
  const x=sx*(GW/2+.45),z=sz*(BL/2-ER/2);add(boxG(.3,.05,ER*.9),ironM,x,RH+.025,z);rivets([[x,z-.25],[x,z+.25]]);
}

/* świeca */
const CP=new T.Vector3(4.6,BASE,-9.6);
add(new T.CylinderGeometry(.78,.84,.1,28),ironM,CP.x,CP.y+.05,CP.z);
add(new T.TorusGeometry(.32,.06,8,16),ironM,CP.x+.95,CP.y+.1,CP.z).rotation.x=Math.PI/2;
const candleM=std({color:0xf2e6c6,roughness:.55,emissive:0x3a2208,emissiveIntensity:.35});
const CH=2.4;add(new T.CylinderGeometry(.33,.37,CH,24),candleM,CP.x,CP.y+.1+CH/2,CP.z);
for(let i=0;i<5;i++){const a=i*1.3+.4,l=.3+((i*37)%10)/14;const dr=add(new T.CylinderGeometry(.06,.08,l,8),candleM,CP.x+Math.cos(a)*.34,CP.y+.1+CH-l/2,CP.z+Math.sin(a)*.34);dr.castShadow=false}
add(new T.CylinderGeometry(.015,.015,.18,6),std({color:0x140c06}),CP.x,CP.y+.1+CH+.09,CP.z,false,false);
const FP=new T.Vector3(CP.x,CP.y+.1+CH+.38,CP.z);
const flame=new T.Sprite(new T.SpriteMaterial({map:flameT,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));flame.scale.set(.34,.7,1);flame.position.copy(FP);scene.add(flame);
const glow=new T.Sprite(new T.SpriteMaterial({map:glowT,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.55}));glow.scale.set(4.5,4.5,1);glow.position.copy(FP);scene.add(glow);

/* kufel */
const MP=new T.Vector3(-4.9,BASE,-9.5),MH=2.0;
const mugM=std({map:staveT,roughness:.75,side:T.DoubleSide});
add(new T.CylinderGeometry(.88,.95,MH,32,1,true),mugM,MP.x,MP.y+MH/2,MP.z);
add(new T.CircleGeometry(.95,32),mugM,MP.x,MP.y+.01,MP.z,false).rotation.x=-Math.PI/2;
const ale=add(new T.CircleGeometry(.86,32),std({color:0x4a2a0c,roughness:.25}),MP.x,MP.y+MH-.2,MP.z,false);ale.rotation.x=-Math.PI/2;
const foam=add(new T.RingGeometry(.5,.87,32),std({color:0xefe2c2,roughness:.9}),MP.x,MP.y+MH-.18,MP.z,false);foam.rotation.x=-Math.PI/2;
for(const y of [.32,MH-.42])add(new T.CylinderGeometry(.92-(y/MH)*0,.96-(y/MH)*.05,.16,32,1,true),ironM,MP.x,MP.y+y,MP.z);
const handle=add(new T.TorusGeometry(.5,.12,10,22,Math.PI),std({color:0x5a3818,roughness:.7}),MP.x+.9,MP.y+MH*.52,MP.z);handle.rotation.z=-Math.PI/2;

/* monety: awers z koroną, rewers z krzyżem */
function coinTex(rev){return cvs(256,256,(g)=>{
  const R=rng(rev?41:17),c=128;
  const base=g.createRadialGradient(100,90,10,c,c,128);base.addColorStop(0,'#eeebe4');base.addColorStop(.6,'#b9b4a8');base.addColorStop(1,'#7d786d');
  g.fillStyle=base;g.beginPath();g.arc(c,c,128,0,7);g.fill();
  g.strokeStyle='#6a665c';g.lineWidth=5;g.beginPath();g.arc(c,c,120,0,7);g.stroke();
  for(let i=0;i<60;i++){const a=i/60*6.283;g.fillStyle='#5f5b52';g.beginPath();g.arc(c+Math.cos(a)*112,c+Math.sin(a)*112,3.2,0,7);g.fill()}
  g.lineWidth=3;g.beginPath();g.arc(c,c,74,0,7);g.stroke();
  const txt=rev?'+ MONETA · ARGENTEA · ':'+ DEI · GRATIA · REX · ';
  g.font='bold 22px Georgia,serif';g.fillStyle='#4f4b43';g.textAlign='center';g.textBaseline='middle';
  const n=txt.length;for(let i=0;i<n;i++){const a=-Math.PI/2+i/n*6.283;g.save();g.translate(c+Math.cos(a)*92,c+Math.sin(a)*92);g.rotate(a+Math.PI/2);g.fillText(txt[i],0,0);g.restore()}
  g.fillStyle='#55514a';g.strokeStyle='#55514a';
  if(!rev){ /* korona */
    g.beginPath();g.moveTo(84,150);g.lineTo(84,104);g.lineTo(100,124);g.lineTo(113,92);g.lineTo(128,120);g.lineTo(143,92);g.lineTo(156,124);g.lineTo(172,104);g.lineTo(172,150);g.closePath();g.fill();
    g.fillRect(80,152,96,14);
    for(const [x,y] of [[84,98],[113,86],[143,86],[172,98],[128,112]]){g.beginPath();g.arc(x,y,6,0,7);g.fill()}
    g.fillStyle='#8f8a7e';for(const x of [100,128,156]){g.beginPath();g.arc(x,159,3.5,0,7);g.fill()}
  }else{ /* krzyż z kropkami */
    g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(c,70);g.lineTo(c,186);g.moveTo(70,c);g.lineTo(186,c);g.stroke();
    for(const [dx,dy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){g.beginPath();g.arc(c+dx*30,c+dy*30,8,0,7);g.fill()}
    for(const [x,y] of [[c,66],[c,190],[66,c],[190,c]]){g.beginPath();g.arc(x,y,9,0,7);g.fill()}
  }
  for(let i=0;i<500;i++){g.fillStyle=R()<.5?'rgba(40,36,30,.12)':'rgba(255,255,255,.12)';g.fillRect(c+(R()-.5)*230,c+(R()-.5)*230,1+R()*2,1)}
  for(let i=0;i<10;i++){const x=c+(R()-.5)*200,y=c+(R()-.5)*200,l=10+R()*30,an=R()*6;g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(an)*l,y+Math.sin(an)*l);g.stroke()}
})}
const obvC=coinTex(false),revC=coinTex(true);
const coinFace=c=>std({map:tex(c),bumpMap:new T.CanvasTexture(c),bumpScale:.025,color:0xe6e2d8,metalness:.85,roughness:.38});
const coinMats=[std({color:0x9c978a,metalness:.9,roughness:.35}),coinFace(obvC),coinFace(revC)];
const coinG=new T.CylinderGeometry(.42,.42,.07,40);
[[-1.6,-8.6,0,0],[-.95,-8.3,0,1],[-1.35,-8.5,.075,0],[6.15,1.6,0,1],[-6.15,3.6,0,0],[6.1,-2.8,0,0],[1.4,-9.1,0,1],[2.15,-8.45,0,0],[-6.1,-1.2,0,1]].forEach(([x,z,y,flip])=>{
  const m=add(coinG,coinMats,x,BASE+.035+y,z);m.rotation.set(flip?Math.PI:0,Math.random()*6.28,0);if(flip)m.rotation.z=(Math.random()-.5)*.05});
/* światło */
scene.add(new T.HemisphereLight(0xa8927a,0x24160c,.66));
const fill=new T.DirectionalLight(0xffe6c4,.62);fill.position.set(-4,16,12);scene.add(fill);
const point=new T.PointLight(0xffa04a,2.4,40,1.4);point.position.copy(FP);scene.add(point);
const spot=new T.SpotLight(0xffb36a,2.4,48,.9,.9,1.3);spot.position.copy(FP);spot.target.position.set(-.8,0,2.5);scene.add(spot,spot.target);
spot.castShadow=true;spot.shadow.mapSize.set(1024,1024);spot.shadow.camera.near=1;spot.shadow.camera.far=40;spot.shadow.bias=-.0006;

/* ================= FIZYKA ================= */
const world=new CANNON.World();world.gravity.set(0,-38,0);world.broadphase=new CANNON.NaiveBroadphase();world.solver.iterations=12;world.allowSleep=true;
const mDice=new CANNON.Material('d'),mFloor=new CANNON.Material('f'),mWall=new CANNON.Material('w');
world.addContactMaterial(new CANNON.ContactMaterial(mDice,mFloor,{friction:.32,restitution:.32}));
world.addContactMaterial(new CANNON.ContactMaterial(mDice,mWall,{friction:.1,restitution:.55}));
world.addContactMaterial(new CANNON.ContactMaterial(mDice,mDice,{friction:.2,restitution:.4}));
const ground=new CANNON.Body({mass:0,material:mFloor});ground.addShape(new CANNON.Plane());ground.quaternion.setFromAxisAngle(new CANNON.Vec3(1,0,0),-Math.PI/2);world.addBody(ground);
function wall(hx,hy,hz,x,y,z){const b=new CANNON.Body({mass:0,material:mWall});b.addShape(new CANNON.Box(new CANNON.Vec3(hx,hy,hz)));b.position.set(x,y,z);world.addBody(b)}
wall(.5,5,FL/2+1,-FW/2-.5,5,0);wall(.5,5,FL/2+1,FW/2+.5,5,0);wall(FW/2+1,5,.5,0,5,-FL/2-.5);wall(FW/2+1,5,.5,0,5,FL/2+.5);

/* kości */
const FACE_V=[3,4,2,5,1,6];
const NORM=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(a=>new T.Vector3(a[0],a[1],a[2]));
const UP=new T.Vector3(0,1,0),tq=new T.Quaternion(),tv=new T.Vector3();
function roundedBox(s,r,seg){
  const g=new T.BoxGeometry(s,s,s,seg,seg,seg),p=g.attributes.position,n=g.attributes.normal,hh=s/2-r,v=new T.Vector3(),c=new T.Vector3();
  const remap=x=>{const u=x/(s/2),a=Math.abs(u);return Math.sign(u)*(s/2)*(a<.5?a*1.4*(hh/(s/2))/0.7:hh/(s/2)+(a-.5)/.5*(1-hh/(s/2)))};
  for(let i=0;i<p.count;i++){
    v.set(remap(p.getX(i)),remap(p.getY(i)),remap(p.getZ(i)));
    c.set(Math.max(-hh,Math.min(hh,v.x)),Math.max(-hh,Math.min(hh,v.y)),Math.max(-hh,Math.min(hh,v.z)));
    const d=v.sub(c);if(d.lengthSq()<1e-12)d.set(0,0,0);else d.normalize();
    p.setXYZ(i,c.x+d.x*r,c.y+d.y*r,c.z+d.z*r);n.setXYZ(i,d.x,d.y,d.z);
  }
  const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,.5+remap((uv.getX(i)-.5)*s)/s,.5+remap((uv.getY(i)-.5)*s)/s);
  p.needsUpdate=n.needsUpdate=uv.needsUpdate=true;return g;
}
const diceG=roundedBox(DS,.15,16),ringG=new T.RingGeometry(.62,.86,40);
let lastClack=0,presim=false,simStep=0,simClacks=[];
const D=[];
function orientFor(v,yaw){const qa=new T.Quaternion().setFromUnitVectors(NORM[FACE_V.indexOf(v)],UP);return new T.Quaternion().setFromAxisAngle(UP,yaw).multiply(qa)}
function topFace(b){tq.set(b.quaternion.x,b.quaternion.y,b.quaternion.z,b.quaternion.w);let best=-2,v=1;NORM.forEach((n,k)=>{const y=tv.copy(n).applyQuaternion(tq).y;if(y>best){best=y;v=FACE_V[k]}});return {v,dot:best}}
for(let i=0;i<6;i++){
  const mesh=new T.Mesh(diceG,FACE_V.map(v=>std({map:faceTex(v,'ivory'),roughness:.38})));mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);
  const ring=new T.Mesh(ringG,new T.MeshBasicMaterial({color:0x5ec2b0,transparent:true,opacity:.95,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(ring);
  const body=new CANNON.Body({mass:1,material:mDice,allowSleep:true,sleepSpeedLimit:.15,sleepTimeLimit:.4,linearDamping:.12,angularDamping:.12});
  body.addShape(new CANNON.Box(new CANNON.Vec3(DS/2,DS/2,DS/2)));
  body.addEventListener('collide',e=>{const v=Math.abs(e.contact.getImpactVelocityAlongNormal());if(presim){if(v>2.5)simClacks.push(simStep);return}const n=performance.now();if(v>2.5&&n-lastClack>45){lastClack=n;clack(1)}});
  const v=rnd(),q=orientFor(v,Math.random()*6.28);
  body.position.set(-3+i*1.2,DS/2,i%2?1.6:-1.2);body.quaternion.set(q.x,q.y,q.z,q.w);world.addBody(body);
  D.push({v,sel:false,kept:false,parked:false,owner:0,ord:0,mesh,ring,body,lift:0,inWorld:true,off:new T.Quaternion(),w:UNI,style:'ivory'});
}
function grooveTarget(d){return {p:new T.Vector3(-2+d.ord*.8,.29,(d.owner?-1:1)*(BL/2-ER/2)),q:orientFor(d.v,0)}}

let rolling=null;
function topIdx(b){tq.set(b.quaternion.x,b.quaternion.y,b.quaternion.z,b.quaternion.w);let best=-2,k=0;NORM.forEach((n,i)=>{const y=tv.copy(n).applyQuaternion(tq).y;if(y>best){best=y;k=i}});return {k,dot:best}}
function pickW(w){let r=Math.random(),a=0;for(let i=0;i<6;i++){a+=w[i];if(r<a)return i+1}return 6}
function applyStyle(d,id){if(d.style===id)return;d.style=id;d.mesh.material.forEach((m,i)=>{m.map=faceTex(FACE_V[i],id);m.needsUpdate=true})}
/* wynik losowany uczciwie z wag kości; fizyka liczona z góry i odtwarzana, a kość obrócona tak, by wylosowana ścianka wylądowała na górze */
function throwDice(act,forced){return new Promise(res=>{
  const side=S.cur?-1:1;
  if(act.length===6)applySetFor(S.cur);
  act.forEach((d,k)=>{
    d.parked=false;d.sel=false;const b=d.body;
    if(!d.inWorld){world.addBody(b);d.inWorld=true}
    b.position.set(-2.4+k*.95+(Math.random()-.5)*.3,1.5+(k%2)*1,side*(FL/2-1.3));
    b.quaternion.setFromEuler(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28);
    b.velocity.set((Math.random()-.5)*6,1+Math.random()*2,-side*(8+Math.random()*6));
    b.angularVelocity.set((Math.random()-.5)*32,(Math.random()-.5)*32,(Math.random()-.5)*32);
    b.wakeUp();
  });
  presim=true;simClacks=[];const frames=[],dt=1/60;let still=0,tries=0,t=0;
  for(simStep=0;simStep<900;simStep++){
    world.step(dt);t+=dt;
    frames.push(act.map(d=>{const p=d.body.position,q=d.body.quaternion;return [p.x,p.y,p.z,q.x,q.y,q.z,q.w]}));
    const moving=act.some(d=>d.body.velocity.length()>.12||d.body.angularVelocity.length()>.3);
    still=moving?0:still+dt;
    if(still>.3||t>5.5){
      const bad=act.filter(d=>topIdx(d.body).dot<.96);
      if(bad.length&&tries<3&&t<11){tries++;still=0;bad.forEach(d=>{d.body.wakeUp();d.body.velocity.set((Math.random()-.5)*2,5,(Math.random()-.5)*2);d.body.angularVelocity.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14)});continue}
      break;
    }
  }
  presim=false;
  const last=frames[frames.length-1];
  act.forEach((d,j)=>{
    const b=d.body;let {k,dot}=topIdx(b);
    if(dot<.96){const q=new T.Quaternion().setFromAxisAngle(UP,Math.random()*6.28).multiply(new T.Quaternion().setFromUnitVectors(NORM[k],UP));b.quaternion.set(q.x,q.y,q.z,q.w);b.position.y=DS/2;last[j]=[b.position.x,DS/2,b.position.z,q.x,q.y,q.z,q.w]}
    b.velocity.setZero();b.angularVelocity.setZero();b.sleep();
    d.v=forced?forced[j]:pickW(d.w);d.k=k;d.off=new T.Quaternion().setFromUnitVectors(NORM[FACE_V.indexOf(d.v)],NORM[k]);
  });
  if(TUT&&S.cur===0&&!TUT.firstRoll){TUT.firstRoll=true;let n=0;while(!options(act.map(d=>d.v)).length&&n++<50)act.forEach(d=>d.v=pickW(d.w));act.forEach(d=>d.off=new T.Quaternion().setFromUnitVectors(NORM[FACE_V.indexOf(d.v)],NORM[d.k]))}
  rolling={act,frames,clacks:simClacks,res,t:0,ci:0};
})}
function stepPhysics(dt){
  world.step(1/60,dt,15);
  if(!rolling)return;
  const r=rolling;r.t+=dt;const idx=Math.floor(r.t*60);
  while(r.ci<r.clacks.length&&r.clacks[r.ci]<=idx){const n=performance.now();if(n-lastClack>45){lastClack=n;clack(1)}r.ci++}
  if(idx>=r.frames.length-1){rolling=null;if(S&&human(S.cur))vibe(45);r.res()}
}
const fq=new T.Quaternion();
function syncMeshes(dt){
  const a=1-Math.exp(-dt*9);
  D.forEach(d=>{
    const m=d.mesh;
    if(d.kept||d.parked){const g=grooveTarget(d);m.position.lerp(g.p,a);m.quaternion.slerp(g.q,a);m.scale.setScalar(m.scale.x+(.62-m.scale.x)*a);d.ring.visible=false;
      if(d.em!=='g'){d.em='g';m.material.forEach(mt=>{mt.emissive.setHex(0);mt.color.setHex(0xb9b0a0)})}return}
    m.scale.setScalar(1);
    d.lift+=((d.sel?.6:0)-d.lift)*a;
    let p=d.body.position,q=d.body.quaternion;
    if(rolling){const j=rolling.act.indexOf(d);if(j>=0){const f=rolling.frames[Math.min(rolling.frames.length-1,Math.floor(rolling.t*60))][j];p={x:f[0],y:f[1],z:f[2]};q={x:f[3],y:f[4],z:f[5],w:f[6]}}}
    m.position.set(p.x,p.y+d.lift,p.z);m.quaternion.set(q.x,q.y,q.z,q.w).multiply(d.off);
    const hint=TUT&&d.hint&&!d.sel;d.ring.visible=d.sel||hint;d.ring.position.set(p.x,.012,p.z);const col=hint?0xe8c060:S&&S.cur?0xe0624e:0x5ec2b0;d.ring.material.color.setHex(col);
    const em=d.sel?col:hint?0x4a3608:0;if(d.em!==em){d.em=em;m.material.forEach(mt=>{mt.emissive.setHex(em);mt.emissiveIntensity=.35;mt.color.setHex(0xffffff)})}
  });
}
function syncWorld(){D.forEach(d=>{if((d.kept||d.parked)&&d.inWorld){world.remove(d.body);d.inWorld=false}})}

/* kamera dopasowana do wolnego miejsca między napisem a przyciskami */
const tgt=new T.Vector3(0,0,0),EL=57*Math.PI/180;let camR=30,camAz=0;
function placeCam(){camera.position.set(tgt.x+Math.sin(camAz)*Math.cos(EL)*camR,tgt.y+Math.sin(EL)*camR,tgt.z+Math.cos(camAz)*Math.cos(EL)*camR);camera.lookAt(tgt)}
const fitPts=[];for(const x of [-BW/2,BW/2])for(const z of [-BL/2,BL/2])for(const y of [BASE,RH])fitPts.push(new T.Vector3(x,y,z));
function fit(){
  const W=innerWidth,H=innerHeight;renderer.setSize(W,H,false);camera.aspect=W/H;camera.clearViewOffset();
  const cE=$('#coach'),top=$('#msg').getBoundingClientRect().bottom-4,bot=(cE.hidden?$('.acts'):cE).getBoundingClientRect().top-10,rh=Math.max(120,bot-top),rw=W*.98;
  const place=r=>{camR=r;placeCam();camera.updateProjectionMatrix();camera.updateMatrixWorld()};
  const bbox=()=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;fitPts.forEach(p=>{const v=p.clone().project(camera),x=(v.x+1)/2*W,y=(1-v.y)/2*H;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)});return {x0,x1,y0,y1}};
  let lo=5,hi=120;for(let i=0;i<34;i++){const m=(lo+hi)/2;place(m);const b=bbox();if(b.x1-b.x0<=rw&&b.y1-b.y0<=rh)hi=m;else lo=m}
  place(hi);const b=bbox();camera.setViewOffset(W,H,0,(b.y0+b.y1)/2-(top+bot)/2,W,H);
}
/* wskazywanie kości palcem: najbliższa kość do promienia */
const ray=new T.Raycaster(),ndc=new T.Vector2();
canvas.addEventListener('pointerdown',e=>{
  if(!S||!human(S.cur)||S.phase!=='pick'||S.busy)return;
  const r=canvas.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);
  ray.setFromCamera(ndc,camera);
  let best=null,bd=.95;D.forEach(d=>{if(d.kept||d.parked)return;const dist=ray.ray.distanceToPoint(d.mesh.position);if(dist<bd){bd=dist;best=d}});
  if(best){best.sel=!best.sel;render();if(MODE==='online')emit({a:'sel',i:D.indexOf(best),on:best.sel})}
});
/* do testów: pozycje kości na ekranie */
window.__kosci={dice:()=>D.map((d,i)=>{const v=d.mesh.position.clone().project(camera);return {i,v:d.v,kept:d.kept,parked:d.parked,sel:d.sel,x:(v.x+1)/2*innerWidth,y:(1-v.y)/2*innerHeight}}),state:()=>S};

/* zestawy kości: gracz (wzór + do 3 specjalnych), karczmarz zależnie od poziomu */
function setFor(p){
  let skin='ivory',spec=[];
  if(MODE==='online'){const pl=ON&&ON.players[p];skin=(pl&&SKINS[pl.skin])?pl.skin:'ivory';const sl=slotsOk(pl&&pl.slots);return sl.map(id=>id?{style:id,w:SPECIAL[id].w}:{style:skin,w:UNI})}
  else if(MODE==='ai'&&p===1){skin='bone';if(S&&S.diff==='hard')spec=['szczesc','szczesc','szczesc']}
  else{skin=(typeof XSKIN_TRY!=='undefined'&&XSKIN_TRY)||SAVE.skin||'ivory';if(MODE==='ai'||MODE==='local'){const sl=slotsGet();return sl.map(id=>id&&SPECIAL[id]&&SAVE.owned.spec&&SAVE.owned.spec[id]?{style:id,w:SPECIAL[id].w}:{style:skin,w:UNI})}}
  return [0,1,2,3,4,5].map(i=>i<spec.length?{style:spec[i],w:SPECIAL[spec[i]].w}:{style:skin,w:UNI});
}
function applySetFor(p){const s=setFor(p);D.forEach((d,i)=>{d.w=s[i].w;applyStyle(d,s[i].style)})}
/* ================= LOGIKA GRY ================= */
let S,MODE='ai',LNAMES=['Gracz 1','Gracz 2'];let TOURN=null;var XSKIN_TRY=null; // mecz turniejowy z botem (k3d_tourn.js)
const ME=()=>MODE==='online'&&ON?ON.me:0;
const human=p=>MODE==='local'||(MODE==='online'?!!ON&&p===ON.me:p===0);
const NM=p=>MODE==='local'?LNAMES[p]:MODE==='online'?((ON&&ON.players[p]&&ON.players[p].nick)||'Gracz '+(p+1)):(p?(typeof TOURN!=='undefined'&&TOURN?TOURN.bot:'Karczmarz'):(NICK||'Ty'));
const active=()=>S.dice.filter(d=>!d.kept);
const selVals=()=>S.dice.filter(d=>d.sel&&!d.kept).map(d=>d.v);
/* wyraźny sygnał: Twoja kolej */
let YT_T=0,YT_TITLE='';
function yourTurn(who){let el=$('#yourTurn');if(!el){el=document.createElement('div');el.id='yourTurn';el.setAttribute('role','alert');document.body.appendChild(el)}
  el.innerHTML=`<b>${who?who+',':'Twoja'}</b><span>${who?'twoja kolej!':'kolej!'}</span>`;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');clearTimeout(YT_T);YT_T=setTimeout(()=>el.classList.remove('show'),1800);
  const rb=$('#rollBtn');if(rb){rb.classList.add('yt');if(!rb.dataset.yt){rb.dataset.yt=1;rb.addEventListener('click',()=>rb.classList.remove('yt'))}}
  try{vibe([60,50,60])}catch(e){}
  try{if(sfxOk()){const t0=ac.currentTime;[72,76,79,84].forEach((m,i)=>pluck(m,t0+i*.09,.22,3200,sfxG))}}catch(e){}
  if(document.hidden){YT_TITLE=YT_TITLE||document.title;let n=0;const f=setInterval(()=>{document.title=n++%2?YT_TITLE:'🎲 Twoja kolej!';if(!document.hidden||n>40){clearInterval(f);document.title=YT_TITLE}},900)}}
function msg(t,bad){const m=$('#msg');m.textContent=t;m.classList.toggle('bad',!!bad)}
function render(){
  for(const p of [0,1]){$('#s'+p).textContent=S.scores[p];$('#c'+p).classList.toggle('on',S.cur===p&&S.phase!=='over')}
  const sv=selVals(),ss=scoreOf(sv);
  $('#t0').textContent=S.cur===0?S.turn+(ss>0?ss:0):0;
  $('#t1').textContent=S.cur===1?S.turn+(ss>0?ss:0):0;
  $('#selPts').textContent=ss>0?ss:0;$('#goal').textContent=S.target===Infinity?'∞':S.target;
  syncWorld();
  $('#newBtn').disabled=$('#toStart').disabled=S.busy&&S.phase!=='over';
  const mine=human(S.cur)&&!S.busy,rb=$('#rollBtn'),bb=$('#bankBtn');
  if(S.phase==='start'){rb.textContent='Rzuć kośćmi';rb.disabled=!mine;bb.textContent='Zapisz punkty';bb.disabled=true}
  else if(S.phase==='pick'){
    const ok=mine&&ss>0,left=(active().length-sv.length)||6;
    rb.textContent=ok?`Rzuć dalej (${left} ${left===1?'kość':'kości'})`:'Rzuć dalej';
    rb.disabled=!ok;bb.textContent=ok?`Zapisz ${S.turn+ss}`:'Zapisz punkty';bb.disabled=!ok;
    if(mine){
      if(sv.length&&ss<=0)msg(`Wybrane oczka: ${[...sv].sort().join(', ')}. To nie punktuje, każda wybrana kość musi dawać punkty.`,true);
      else if(sv.length)msg(`Wybrane oczka: ${[...sv].sort().join(', ')} = ${ss} pkt.`);
      else msg('Stuknij kości, które chcesz odłożyć.');
    }
    else if(MODE==='online'&&S.phase==='pick')msg(`${NM(S.cur)} wybiera kości…`);
  } else {rb.disabled=true;bb.disabled=true}
  if(TUT)coach();
}
async function roll(forced){
  const G0=S,act=active();if(MODE==='daily'&&!forced)forced=dailyVals(act.length);S.phase='rolling';render();
  shake(.34);await wait(300);
  await throwDice(act,forced);if(S!==G0)return false;
  if(!options(act.map(d=>d.v)).length){
    S.phase='farkle';if(TUT)TUT.farkle=S.cur===0;render();sfxFarkle();kSay(S.cur?'myFarkle':'yourFarkle');if(S.cur===ME()&&!TUT){stat('farkles');S.farkle0=true;saveGame()}vibe([90,60,90]);
    msg(MODE!=='ai'?`${NM(S.cur)}: pudło! Nic nie punktuje, przepada ${S.turn} pkt.`:`${S.cur?NM(1)+' pudłuje':'Pudło'}! Nic nie punktuje, przepada ${S.turn} pkt.`,true);
    await wait(1900);if(S===G0)nextTurn();return false;
  }
  if(TUT&&S.cur===0){const vals=active().map(d=>d.v);let best=null,bv=-1;for(const o of options(vals)){const v=o.score+((vals.length-o.idx.length)||6)*55;if(v>bv){bv=v;best=o}}const act=active();D.forEach(d=>d.hint=false);best.idx.forEach(i=>act[i].hint=true);TUT.hintPts=best.score}
  S.phase='pick';render();return true;
}
function commit(){
  const sv=selVals();S.turn+=scoreOf(sv);
  D.forEach(d=>d.hint=false);
  if(S.cur===ME()&&sv.length&&!TUT)trackCombos(sv,S.dice.filter(d=>d.kept).length+sv.length===6);
  let ord=S.dice.filter(d=>d.kept).length;
  S.dice.forEach(d=>{if(d.sel&&!d.kept){d.kept=true;d.sel=false;d.owner=S.cur;d.ord=ord++}});
  if(S.dice.every(d=>d.kept)){S.dice.forEach(d=>{d.kept=false;d.parked=true});setTimeout(sfxHot,120);return true}
  return false;
}
function clearTable(){S.dice.forEach(d=>{if(d.kept)d.parked=true;d.kept=false;d.sel=false})}
async function bank(){
  commit();const p=S.cur;S.scores[p]+=S.turn;
  if(p===ME()&&!TUT){stat('banks');if(S.turn>=1000)stat('turn1000');statMax('bestTurn',S.turn);saveGame()}
  if(TUT&&p===0)TUT.turns=(TUT.turns||0)+1;
  if(p===1&&S.turn>=500)kSay('myBank',.5);if(p===0&&S.turn>=1000)kSay('yourBank',.7);if(MODE==='ai')S.maxDef=Math.max(S.maxDef||0,S.scores[1]-S.scores[0]);
  msg(MODE!=='ai'?`${NM(p)} zapisuje ${S.turn} pkt.`:`${p?NM(1)+' zapisuje':'Zapisujesz'} ${S.turn} pkt.`);
  const bigT=S.turn>=1000;S.turn=0;S.phase='banked';render();
  if(S.scores[p]<S.target)sfxBank(bigT);
  if(S.scores[p]>=S.target){
    S.phase='over';S.busy=false;render();
    let money='';
    if(TUT){$('#coach').hidden=true;setTimeout(fit,0);if(!SAVE.stats.tutorial){stat('tutorial');saveGame();checkAch()}money=' Samouczek ukończony. Teraz zagraj o grosze!';TUT=false}
    else if(MODE==='ai'){
      const won=p===0,dk=S.diff;
      if(won){const pay=Math.round(S.stake*DIFF[dk].mult);SAVE.gr+=pay;if(pay)setTimeout(()=>coinSfx(6),700);stat('aiWins');stat('wins_'+dk);stat('grEarned',Math.max(0,pay-S.stake));statMax('bestWinGr',pay-S.stake);money=S.stake?` Zgarniasz ${fmtGr(pay)}.`:''}
      else{stat('aiLosses');stat('losses_'+dk);stat('grLost',S.stake);money=S.stake?` Tracisz ${fmtGr(S.stake)}.`:''}
      stat('games');
      if(won){stat('streak');statMax('streakBest',SAVE.stats.streak);if((S.maxDef||0)>=1000)stat('comeback');if(!S.farkle0)stat('cleanWin')}else SAVE.stats.streak=0;
      saveGame();checkAch();kSay(won?'lose':'win',.9);
      vibe(won?[80,60,80,60,200]:[300]);
    }else if(MODE==='online'){
      const won=p===ON.me;if(won){SAVE.gr+=ON.stake*2;if(ON.stake)setTimeout(()=>coinSfx(6),700);stat('onlineWins');stat('grEarned',ON.stake);statMax('bestWinGr',ON.stake);money=ON.stake?` Zgarniasz pulę: ${fmtGr(ON.stake*2)}.`:''}else{stat('onlineLosses');stat('grLost',ON.stake);money=ON.stake?` Tracisz ${fmtGr(ON.stake)}.`:''}
      stat('onlineGames');h2hRec(won);saveGame();checkAch();vibe(won?[80,60,80,60,200]:[300]);onlineFinish(p);
    }else{stat('localGames');saveGame();checkAch();vibe([80,60,200])}
    {const iWon=MODE==='local'||(MODE==='online'?p===ON.me:p===0);setTimeout(iWon?sfxWin:sfxLose,250)}
    await wait(900);
    $('#endT').textContent=MODE==='local'?`${NM(p)} wygrywa!`:MODE==='online'?(p===ON.me?'Wygrałeś!':`${NM(p)} wygrywa`):(p?NM(1)+' wygrywa':'Wygrałeś!');
    $('#endP').textContent=(MODE!=='ai'?`${S.scores[p]} do ${S.scores[1-p]}. ${NM(1-p)} stawia kolejkę.`:(p?`${S.scores[1]} do ${S.scores[0]}. Kości bywają złośliwe.`:`${S.scores[0]} do ${S.scores[1]}. ${NM(1)} stawia kolejkę.`))+money;
    $('#end').classList.add('show');if(typeof tGameOver==='function')tGameOver(p);return;
  }
  if(typeof tLiveBank==='function')tLiveBank();
  const G0=S;await wait(1300);if(S===G0)nextTurn();
}
function nextTurn(){
  if(MODE==='daily'){dailyNextTurn();return}
  if(TUT&&S.cur===0&&S.phase==='farkle')TUT.turns=(TUT.turns||0)+1;
  S.turn=0;clearTable();S.cur=1-S.cur;S.phase='start';S.busy=false;render();{const rb=$('#rollBtn');if(rb)rb.classList.remove('yt')}
  if(MODE==='online'&&ON&&S.cur===ON.me)ON.myAct=Date.now();
  if(TUT&&TUT.finishReq){finishTut();return}
  if(MODE==='online'){msg(human(S.cur)?'Twoja kolej. Rzuć kośćmi.':`Tura: ${NM(S.cur)}. Czekaj na rzut…`);if(ON)ON.lastEv=Date.now();if(human(S.cur))yourTurn();return}
  if(MODE==='ai'&&S.cur===1)aiTurn();else{msg(MODE==='local'?`${NM(S.cur)}: twoja kolej. Rzuć kośćmi.`:'Twoja kolej. Rzuć kośćmi.');yourTurn(MODE==='local'?NM(S.cur):'')}
}
/* okrzyki i komentarze karczmarza */
const SHOUT_CATS=[
  ['Pochwała',['Na moją brodę, cóż za rzut!','Szczęście ci sprzyja, waćpanie!','Kości dziś łaskawe!','Zacna tura, chwalę!','Mistrzowski rzut!','Niech ci grosz płynie!']],
  ['Pech',['Psiakrew, co za pech!','Niechże cię gęsi zadziobią!','Toś mnie przyskrzynił!','Czary to, nie kości!','Kości mnie nie kochają…','A niech to kaczki zdziobią!']],
  ['Zaczepki',['Jeszcze się odegram!','Ha! A nie mówiłem?','Rzucaj, waćpan, nie mędrkuj!','Drżyj, bo idę po swoje!','Grosz twój będzie mój!','Toż to gra dla dziatek!']],
  ['Przy stole',['Lej piwa, karczmarzu!','Zdrowie waszmości!','Witam przy stole!','Daj chwilę, myślę…','Dzięki za zacną grę!','Jeszcze jedna partyjka?']]
];
const SHOUTS=SHOUT_CATS.flatMap(c=>c[1]);let shoutCat=+(localStorage.getItem('kosci-shoutcat')||0)||0;
const KQ={
  reply:['Gadaj zdrów, waćpanie!','Kości nie słuchają gadania.','Hehe, zobaczym, kto się zaśmieje na końcu.','Dolej se piwa i rzucaj.','Słowa jak z kufla, puste!','A cóż mi tu dworujesz?'],
  myFarkle:['Tfu, a niech to licho!','Kości mnie zdradziły!','Ech, przeklęte kostki…'],
  yourFarkle:['Hehe, pudło jak stąd do Krakowa!','Kieszeń lżejsza, co?','Nie każdy dzień jarmarczny!'],
  myBank:['Ha! Moje grosiki!','Do skrzyni z tym!','Tak się gra, młodzianie.'],
  yourBank:['Niech to… zacna tura!','Ktoś tu konszachty z diabłem ma!','No, no, nie spodziewałem się.'],
  start:['Siadaj, waćpanie, zagramy.','Kości czekają, grosz brzęczy.','Pokaż, coś wart!'],
  win:['Dzięki za grosze, przyjdź jutro!','Karczma zawsze wygrywa!'],
  lose:['Niech cię… dobrześ grał.','Masz szczęście, bo umiejętności to nie!']
};
const pickQ=a=>a[Math.floor(Math.random()*a.length)];
let bubT=[0,0],lastShout=0;
function bubble(side,text){
  const el=$('#bub'+side);el.textContent=text;el.classList.add('show');clearTimeout(bubT[side]);bubT[side]=setTimeout(()=>el.classList.remove('show'),2800);
}
function kSay(kind,prob){if(MODE!=='ai'||TUT&&kind!=='start')return;const L=KQ[kind];if(Math.random()<(prob==null?.45:prob))setTimeout(()=>bubble(1,pickQ(L)),350)}
function shout(i){
  const n=performance.now();if(n-lastShout<1500)return;lastShout=n;
  if(MODE==='online'&&ON){emit({a:'shout',i});$('#shoutList').hidden=true;stat('shouts');saveGame();checkAch();return}
  const side=MODE==='local'?S.cur:0;bubble(side,SHOUTS[i]);$('#shoutList').hidden=true;stat('shouts');saveGame();checkAch();
  if(MODE==='ai'&&Math.random()<.55)setTimeout(()=>bubble(1,pickQ(KQ.reply)),1300);
}
$('#shoutBtn').addEventListener('click',e=>{e.stopPropagation();const l=$('#shoutList');l.hidden=!l.hidden});
function shoutRender(){let off=0;for(let c=0;c<shoutCat;c++)off+=SHOUT_CATS[c][1].length;
  $('#shoutList').innerHTML='<div class="stabs">'+SHOUT_CATS.map((c,i)=>`<button type="button" data-c="${i}" aria-pressed="${i===shoutCat}">${c[0]}</button>`).join('')+'</div><div class="sgrid">'+SHOUT_CATS[shoutCat][1].map((s,i)=>`<button type="button" data-i="${off+i}">${s}</button>`).join('')+'</div>'}
shoutRender();
$('#shoutList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c!=null){shoutCat=+b.dataset.c;try{localStorage.setItem('kosci-shoutcat',shoutCat)}catch(_){}shoutRender();return}shout(+b.dataset.i)});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#shoutList,#shoutBtn'))$('#shoutList').hidden=true});

/* samouczek */
let TUT=false;
function coach(){
  const c=$('#coachT');if(!c)return;let t='';
  const sv=selVals(),ss=scoreOf(sv);
  if(S.phase==='over')return;
  if(S.cur===1)t='Teraz rzuca karczmarz. Patrz, które kości odkłada i kiedy zapisuje punkty.';
  else if(S.phase==='farkle'||TUT.farkle&&S.phase!=='pick'&&S.phase!=='rolling')t='Pudło! Żadna kość nie punktowała, więc punkty z tej tury przepadły. Na tym polega ryzyko.';
  else if(S.phase==='start')t=S.scores[0]===0&&S.scores[1]===0?'Cel: zdobyć 1500 punktów przed karczmarzem. Punktują: jedynka (100), piątka (50), trzy takie same (oczka × 100, a trzy jedynki 1000) i strity. Naciśnij „Rzuć kośćmi”.':'Twoja tura. Naciśnij „Rzuć kośćmi”.';
  else if(S.phase==='rolling')t='Kości się toczą…';
  else if(S.phase==='pick'){
    if(!sv.length)t=`Kości obwiedzione na złoto punktują (razem ${TUT.hintPts} pkt). Stuknij je, żeby je odłożyć. Możesz też odłożyć tylko część z nich.`;
    else if(ss<=0)t='Któraś z wybranych kości nie punktuje. Stuknij ją jeszcze raz, żeby ją odznaczyć.';
    else{const left=(active().length-sv.length)||6;t=`Masz w tej turze ${S.turn+ss} pkt. „Rzuć dalej” to rzut pozostałymi ${left} kośćmi: jeśli nic nie zapunktuje, stracisz punkty z tury. „Zapisz” zabezpiecza punkty i oddaje ruch karczmarzowi.${left<=2?' Przy 1–2 kościach zwykle lepiej zapisać.':''}${left===6?' Odłożyłeś wszystkie kości, więc rzucasz znowu kompletem!':''}`}
  }else if(S.phase==='banked')t='Punkty zapisane! Teraz kolej karczmarza.';
  if(S.phase!=='farkle'&&S.phase!=='banked'&&S.cur===0&&S.phase==='pick')TUT.farkle=false;
  c.textContent=t;
  const fb=$('#tutDone');fb.hidden=!((TUT.turns||0)>=3);if(!fb.hidden&&S.phase==='start'&&S.cur===0)c.textContent='Znasz już zasady! Możesz grać dalej, ile chcesz, albo zakończyć samouczek i zagrać o grosze.';
}
async function finishTut(){
  if(!TUT)return;if(S.busy&&S.cur===1){TUT.finishReq=true;return}
  $('#coach').hidden=true;setTimeout(fit,0);let rew='';
  if(!SAVE.stats.tutorial){stat('tutorial');saveGame();checkAch();rew=' Nagroda: 50 groszy.'}
  TUT=false;S.phase='over';S.busy=false;render();
  $('#endT').textContent='Samouczek ukończony!';$('#endP').textContent=`Znasz zasady gry w kości.${rew} Teraz zagraj z karczmarzem o grosze albo ze znajomym online.`;
  $('#end').classList.add('show');
}
$('#tutDone').addEventListener('click',finishTut);
/* decyzje karczmarza zależnie od poziomu (zbalansowane symulacją) */
function aiDecide(vals){
  const opts=options(vals),left=o=>vals.length-o.idx.length||6;
  let pick=null;
  if(TUT){for(const o of opts)if(!pick||o.idx.length<pick.idx.length||(o.idx.length===pick.idx.length&&o.score<pick.score))pick=o}
  else if(S.diff==='easy'){for(const o of opts)if(!pick||o.score>pick.score||(o.score===pick.score&&o.idx.length>pick.idx.length))pick=o}
  else{let pv=-1;for(const o of opts){const v=o.score+left(o)*55;if(v>pv){pv=v;pick=o}}}
  const total=S.turn+pick.score,rem=left(pick),gap=S.scores[0]-S.scores[1],wins=S.scores[1]+total>=S.target;
  let stop;
  if(TUT){stop=wins||total>=200+Math.random()*100}
  else if(S.diff==='easy'){let th=100+Math.random()*200;if(rem<=2&&Math.random()<.5)th=Math.min(1500,S.target*.4);stop=wins||total>=th}
  else if(S.diff==='hard'){const th={1:300,2:300,3:400,4:700,5:1800}[rem]||1e9,adj=gap>1500?1.6:gap>700?1.25:gap<-1500?.8:1;stop=wins||total>=th*adj}
  else{const need=gap>1500?1200:gap>600?900:600;stop=wins||(rem<=2&&total>=300)||(rem===3&&total>=450)||total>=need}
  if(rem===6&&!wins)stop=false;
  return {pick,stop};
}
async function aiTurn(){
  const G0=S;S.busy=true;msg(`${NM(1)} potrząsa kubkiem…`);render();await wait(900);
  for(;;){
    if(S!==G0||!await roll()||S!==G0)return;
    msg(`${NM(1)} się zastanawia…`);
    const act=active(),vals=act.map(d=>d.v);
    const {pick,stop}=aiDecide(vals);
    await wait(700);if(S!==G0)return;
    pick.idx.forEach(i=>act[i].sel=true);render();
    const total=S.turn+pick.score;
    msg(`${NM(1)} odkłada ${pick.score} pkt (w turze ${total}).`);
    await wait(1100);if(S!==G0)return;
    if(stop){await bank();return}
    if(commit())msg(`${NM(1)} odkłada wszystkie kości i rzuca znowu kompletem!`);
    render();await wait(800);if(S!==G0)return;
  }
}
function hideScenes(){for(const f of ['tavHide','mktHide','halHide','innHide','homHide','trHide','kuzHide','boardClose'])if(typeof window[f]==='function')try{window[f]()}catch(e){}}
function newGame(){hideScenes();
  if(typeof villageHide==='function')villageHide();
  if(S&&S.busy&&S.phase!=='over')return;
  S={scores:[0,0],cur:0,turn:0,dice:D,phase:'start',target:TUT||MODE==='daily'?Infinity:MODE==='online'&&ON?ON.target:MODE==='ai'&&typeof TOURN!=='undefined'&&TOURN?T_TARGET:SAVE.target,busy:false,stake:MODE==='ai'&&!TUT?(PENDING.stake||0):0,diff:TUT?'easy':MODE==='ai'&&!(typeof TOURN!=='undefined'&&TOURN)?SAVE.diff:'normal'};PENDING.stake=0;if($('#coach').hidden===!!TUT){$('#coach').hidden=!TUT;setTimeout(fit,0)}
  $('#c0 h3').textContent=NM(0);$('#c1 h3').textContent=NM(1);
  $('#d1').textContent=MODE==='ai'?DIFF[S.diff].name.toLowerCase():'';applySetFor(0);
  clearTable();$('#end').classList.remove('show');$('#menu').classList.remove('show');endReset();render();
  msg(MODE==='online'?(human(0)?'Zaczynasz! Rzuć kośćmi.':`Zaczyna ${NM(0)}. Czekaj na rzut…`):MODE==='local'?`${NM(0)} zaczyna. Rzuć kośćmi.`:'Twoja kolej. Rzuć kośćmi.');$('#bub0').classList.remove('show');$('#bub1').classList.remove('show');kSay('start',.8);
}
$('#rollBtn').addEventListener('click',async()=>{
  if(!human(S.cur)||S.busy)return;
  if(MODE==='online'){onlineRoll();return}
  if(S.phase==='start'){S.busy=true;const g0=S,ok=await roll();if(ok&&S===g0){S.busy=false;render()}return}
  if(S.phase!=='pick'||scoreOf(selVals())<=0)return;
  S.busy=true;const hot=commit();render();
  if(hot){msg('Wszystkie kości punktują! Rzucasz znowu kompletem.');await wait(900)}else await wait(450);
  const g0=S,ok=await roll();if(ok&&S===g0){S.busy=false;render()}
});
$('#bankBtn').addEventListener('click',()=>{if(!human(S.cur)||S.busy||S.phase!=='pick'||scoreOf(selVals())<=0)return;if(MODE==='online'){S.busy=true;render();ON.myAct=Date.now();emit({a:'bank',sel:selIdx()});return}S.busy=true;bank()});
const replay=()=>{if((MODE==='ai'&&typeof TOURN!=='undefined'&&TOURN)||(MODE==='online'&&ON&&ON.tourn)){tBackToTourn();return}if(MODE==='daily'){startDaily();return}if(MODE==='online'){if(ON&&ON.over){if(ON.stake>SAVE.gr)return;ON.ref.child('rematch/'+ON.me).set(true).catch(e=>rmStatus('Nie udało się: '+errTxt(e)));ON.rm=Object.assign({},ON.rm,{[ON.me]:true});rematchUI();return}onlineLeave();showStart();openRoom();return}if(S&&S.busy&&S.phase!=='over')return;if(MODE==='ai')openPrep();else newGame()};
$('#newBtn').addEventListener('click',replay);
$('#again').addEventListener('click',replay);
document.addEventListener('click',e=>{if(e.target.closest('.btn,.tabs button,.seg button,.chips button,.xclose,#shoutBtn,#menuBtn'))sfxUI()},true);
$('#menuBtn').addEventListener('click',()=>{render();$('#menu').classList.add('show')});
$('#closeMenu').addEventListener('click',()=>$('#menu').classList.remove('show'));
$('#menu').addEventListener('click',e=>{if(e.target.id==='menu')$('#menu').classList.remove('show')});


/* ================= KONTO (Firebase) ================= */
const FB_CFG={apiKey:"AIzaSyBvxG_OVL7hH1QD-B5qr7a2rTAKZ7sXYFM",authDomain:"kosci-dcd47.firebaseapp.com",databaseURL:"https://kosci-dcd47-default-rtdb.europe-west1.firebasedatabase.app",projectId:"kosci-dcd47",storageBucket:"kosci-dcd47.firebasestorage.app",messagingSenderId:"974854288077",appId:"1:974854288077:web:f51117c2c51f37a5f9af84"};
let fbAuth=null,fbDb=null,USER=null,NICK=null,acctLoading=true,acctNote='';
const inApp=/FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\/|; wv\)/i.test(navigator.userAgent);
const NICK_RE=/^[A-Za-z0-9ĄĆĘŁŃÓŚŹŻąćęłńóśźż_-]{3,16}$/;
function acctErr(e){
  const m={'auth/unauthorized-domain':'Ta strona nie jest dodana w Firebase (Authorized domains).','auth/network-request-failed':'Brak połączenia z internetem.','auth/popup-blocked':'Przeglądarka zablokowała okno logowania. Zezwól na wyskakujące okna i spróbuj ponownie.','auth/web-storage-unsupported':'Ta przeglądarka blokuje logowanie. Otwórz grę w Chrome lub Safari.'};
  acctNote=m[e&&e.code]||('Logowanie nie powiodło się ('+((e&&(e.code||e.message))||'nieznany błąd')+').');acctRender();
}
async function login(){
  acctNote='';const pr=new firebase.auth.GoogleAuthProvider();pr.setCustomParameters({prompt:'select_account'});
  try{await fbAuth.signInWithPopup(pr)}catch(e){
    if(['auth/popup-blocked','auth/operation-not-supported-in-this-environment','auth/cancelled-popup-request'].includes(e.code)){try{await fbAuth.signInWithRedirect(pr)}catch(e2){acctErr(e2)}}
    else if(e.code!=='auth/popup-closed-by-user')acctErr(e);
  }
}
/* logowanie e-mailem i hasłem (działa też w przeglądarce Messengera, gdzie Google nie pozwala) */
function emailForm(box){
  const d=document.createElement('details');d.className='emf';if(inApp)d.open=true;
  d.innerHTML='<summary>Zaloguj się e-mailem i hasłem</summary><input type="email" class="emf-e" placeholder="Adres e-mail" autocomplete="email" aria-label="Adres e-mail"><input type="password" class="emf-p" placeholder="Hasło (co najmniej 6 znaków)" autocomplete="current-password" aria-label="Hasło"><div class="two"><button type="button" class="btn p emf-in">Zaloguj</button><button type="button" class="btn emf-up">Załóż konto</button></div><button type="button" class="emf-r">Nie pamiętasz hasła?</button><p class="acctmsg emf-m"></p>';
  box.appendChild(d);
  const q=c=>d.querySelector(c),say=(t,bad)=>{const m=q('.emf-m');m.textContent=t;m.classList.toggle('bad',!!bad)};
  const M={'auth/invalid-email':'Nieprawidłowy adres e-mail.','auth/missing-email':'Wpisz adres e-mail.','auth/user-not-found':'Zły e-mail lub hasło.','auth/wrong-password':'Zły e-mail lub hasło.','auth/invalid-credential':'Zły e-mail lub hasło.','auth/invalid-login-credentials':'Zły e-mail lub hasło.','auth/missing-password':'Wpisz hasło.','auth/email-already-in-use':'Ten e-mail ma już konto. Naciśnij „Zaloguj”.','auth/weak-password':'Hasło musi mieć co najmniej 6 znaków.','auth/too-many-requests':'Za dużo prób. Spróbuj za kilka minut.','auth/operation-not-allowed':'Logowanie e-mailem nie jest włączone w Firebase.','auth/network-request-failed':'Brak połączenia z internetem.'};
  const err=e=>say(M[e&&e.code]||('Nie udało się ('+((e&&(e.code||e.message))||'nieznany błąd')+').'),true);
  const go=async up=>{const e=q('.emf-e').value.trim(),pw=q('.emf-p').value;if(!e){say('Wpisz adres e-mail.',true);return}if(pw.length<6){say('Hasło musi mieć co najmniej 6 znaków.',true);return}
    say(up?'Zakładam konto…':'Loguję…');try{up?await fbAuth.createUserWithEmailAndPassword(e,pw):await fbAuth.signInWithEmailAndPassword(e,pw)}catch(x){err(x)}};
  q('.emf-in').onclick=()=>go(false);q('.emf-up').onclick=()=>go(true);
  q('.emf-p').addEventListener('keydown',ev=>{if(ev.key==='Enter')go(false)});
  q('.emf-r').onclick=async()=>{const e=q('.emf-e').value.trim();if(!e){say('Wpisz najpierw adres e-mail, a wyślemy na niego link do zmiany hasła.',true);return}
    try{await fbAuth.sendPasswordResetEmail(e);say('Wysłaliśmy link do zmiany hasła na '+e+'. Sprawdź też folder spam.')}catch(x){err(x)}};
}
async function saveNick(ev){
  ev.preventDefault();const err=t=>{const el=$('#nickErr');el.textContent=t;el.classList.add('bad')};
  const nick=$('#nickIn').value.trim();
  if(!NICK_RE.test(nick))return err('Nick musi mieć 3–16 znaków: litery, cyfry, _ lub - (bez spacji).');
  const key=nick.toLowerCase(),btn=$('#nickForm button[type=submit]');btn.disabled=true;
  try{
    const s=await fbDb.ref('nicks/'+key).once('value');
    if(s.exists()&&s.val()!==USER.uid){btn.disabled=false;return err('Ten nick jest już zajęty. Wybierz inny.')}
    await fbDb.ref().update({['nicks/'+key]:USER.uid,['users/'+USER.uid]:{nick,key,created:firebase.database.ServerValue.TIMESTAMP}});
    NICK=nick;acctRender();
  }catch(e){btn.disabled=false;err(/permission/i.test(String(e&&(e.code||e.message)))?'Nie udało się zapisać: nick jest zajęty albo reguły bazy nie są ustawione.':'Nie udało się zapisać nicku. Sprawdź internet i spróbuj ponownie.')}
}
function acctRender(){
  acct2Render();
  try{vAcctRender()}catch(e){}
  const box=$('#acct'),online=[$('#playRoom')];
  const lock=on=>{online.forEach(b=>{if(!b)return;b.disabled=on;b.querySelector('small').textContent=on?'Wymaga zalogowania i nicku':b.dataset.sub})};
  box.textContent='';
  const p=(html)=>{const e=document.createElement('p');e.className='acctmsg';e.innerHTML=html;box.appendChild(e);return e};
  if(!fbAuth){p('Nie udało się połączyć z serwerem kont. Sprawdź internet i odśwież stronę.');lock(true);return}
  if(acctLoading){p('Wczytuję konto…');lock(true);return}
  if(!USER){
    const b=document.createElement('button');b.className='btn s';b.type='button';b.id='loginBtn';b.textContent='Zaloguj się przez Google';b.style.width='100%';b.onclick=login;box.appendChild(b);
    p('Logowanie nie jest potrzebne do gry z karczmarzem i we dwóch na telefonie. Zaloguj się, żeby grać online pod swoim nickiem.');
    emailForm(box);
    if(inApp)p('W przeglądarce Messengera czy Instagrama Google nie pozwala się logować. Zaloguj się e-mailem albo otwórz grę w Chrome lub Safari.');
    if(acctNote)p('').textContent=acctNote,box.lastChild.classList.add('bad');
    lock(true);return;
  }
  if(!NICK){
    box.innerHTML='<form id="nickForm"><label class="field">Wybierz nick. Nie da się go później zmienić.<input id="nickIn" maxlength="16" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="np. Groszek"></label><p class="acctmsg" id="nickErr">3–16 znaków: litery, cyfry, _ lub -</p><button class="btn s" type="submit" style="width:100%">Zapisz nick</button></form>';
    $('#nickForm').addEventListener('submit',saveNick);
    const lo=p('<a href="#" class="lnk">Wyloguj</a>');lo.querySelector('a').onclick=e=>{e.preventDefault();fbAuth.signOut()};
    lock(true);return;
  }
  const w=p('Zalogowany jako <b class="nick"></b> · <a href="#" class="lnk">Wyloguj</a>');w.querySelector('.nick').textContent=NICK;
  w.querySelector('a').onclick=e=>{e.preventDefault();fbAuth.signOut()};
  lock(false);
  if(typeof tryLinkRoom==='function')setTimeout(tryLinkRoom,0);
  if(typeof friendsStart==='function'&&(!FR.uid||FR.uid!==USER.uid))setTimeout(friendsStart,0);
}
try{
  if(window.firebase){
    firebase.initializeApp(FB_CFG);fbAuth=firebase.auth();fbDb=firebase.database();
    fbAuth.getRedirectResult().catch(acctErr);
    fbAuth.onAuthStateChanged(async u=>{
      USER=u;NICK=null;acctLoading=!!u;if(!u&&typeof friendsStop==='function')friendsStop();acctRender();
      if(u){try{const s=await fbDb.ref('users/'+u.uid).once('value');const v=s.val();NICK=v&&v.nick||null}catch(e){acctNote='Nie udało się wczytać konta.'}acctLoading=false;acctRender();cloudSync(u)}else{cloudReady=false}
    });
  }
}catch(e){fbAuth=null}

function acct2Render(){
  const box=$('#acct2');if(!box)return;box.textContent='';const ci=$('#cloudInfo');if(ci)ci.textContent=!USER?'Zaloguj się, żeby postęp zapisywał się na koncie i działał na każdym urządzeniu.':cloudErr||(cloudReady?'Postęp zapisuje się na koncie.':'Łączę z kontem…');
  const p=document.createElement('p');p.className='acctmsg';box.appendChild(p);
  const btn=(txt,fn,cls)=>{const b=document.createElement('button');b.type='button';b.className='btn '+cls;b.style.width='100%';b.style.marginTop='10px';b.textContent=txt;b.onclick=fn;box.appendChild(b)};
  if(!fbAuth){p.textContent='Serwer kont jest niedostępny. Gra z karczmarzem i we dwóch działa bez logowania.';return}
  if(acctLoading){p.textContent='Wczytuję konto…';return}
  if(!USER){p.textContent='Nie jesteś zalogowany. Logowanie jest potrzebne tylko do gry online.';btn('Zaloguj się przez Google',login,'s');emailForm(box);return}
  p.innerHTML='Zalogowany jako <b class="nick"></b>';p.querySelector('.nick').textContent=NICK||'(nick niewybrany)';
  btn('Zapisz postęp na koncie',manualPush,'s');btn('Wczytaj postęp z konta',manualPull,'');
  btn('Wyloguj się',()=>{if(S&&S.busy&&S.phase!=='over'&&MODE!=='ai'&&MODE!=='local')return;fbAuth.signOut();},'p');
}
/* ustawienia */
function settingsRender(){
  $('#ver').textContent=VERSION;$('#vibeChk').checked=!!SAVE.vibe;$('#vibeState').textContent=SAVE.vibe?'Włączone':'Wyłączone';vibeInfo();
  for(const k of ['sfx','mus','amb']){const v=Math.round((VOL[k]==null?.4:VOL[k])*100);$('#v_'+k).value=v;$('#v_'+k+'_t').textContent=v?v+'%':'wyłączone'}
  $('#lowChk').checked=!!SAVE.lowgfx;$('#lowState').textContent=SAVE.lowgfx?'Włączona':'Wyłączona';
  {const v=Math.round((SAVE.bri||1)*100);$('#v_bri').value=v;$('#v_bri_t').textContent=v+'%'}
  acct2Render();
}
function applyGfx(){const low=!!SAVE.lowgfx;renderer.setPixelRatio(low?Math.min(1,window.devicePixelRatio||1):Math.min(2,window.devicePixelRatio||1));if(renderer.shadowMap.enabled===low){renderer.shadowMap.enabled=!low;scene.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>m.needsUpdate=true)})}try{fit()}catch(e){}}
$('#lowChk').addEventListener('change',e=>{SAVE.lowgfx=e.target.checked;$('#lowState').textContent=SAVE.lowgfx?'Włączona':'Wyłączona';applyGfx();saveGame()});
function applyBri(){renderer.toneMappingExposure=1.24*(SAVE.bri||1)}applyBri();applyGfx();
$('#v_bri').addEventListener('input',e=>{SAVE.bri=(+e.target.value)/100;applyBri();$('#v_bri_t').textContent=e.target.value+'%';saveLocal()});
$('#v_bri').addEventListener('change',()=>saveGame());
for(const k of ['sfx','mus','amb'])$('#v_'+k).addEventListener('input',e=>{
  VOL[k]=e.target.value/100;saveVol();audio();applyVol();
  if(k==='mus'){mus.wanted=true;if(VOL.mus>0)musicStart();else musicStop()}
  if(k==='sfx')clack(1);
  if(k==='amb'){mus.wanted=true;if(VOL.amb>0)ambStart();else ambStop()}
  const v=Math.round(VOL[k]*100);$('#v_'+k+'_t').textContent=v?v+'%':'wyłączone';
});
function vibeInfo(){const el=$('#vibeInfo');
  if(!canVibe){el.textContent=/iphone|ipad|ipod/i.test(navigator.userAgent)?'iPhone i Safari nie obsługują wibracji w grach przeglądarkowych.':'Ta przeglądarka nie obsługuje wibracji. Spróbuj w Chrome.';$('#vibeTest').disabled=true;return}
  el.textContent=inApp?'Przeglądarka Messengera często blokuje wibracje. Najlepiej działa w Chrome.':'Jeśli nic nie czujesz, sprawdź, czy wibracje są włączone w ustawieniach telefonu (i czy nie masz trybu oszczędzania baterii).';}
$('#vibeChk').addEventListener('change',e=>{SAVE.vibe=e.target.checked;saveGame();$('#vibeState').textContent=SAVE.vibe?'Włączone':'Wyłączone';if(SAVE.vibe)vibe(120)});
$('#vibeTest').addEventListener('click',()=>{const ok=vibe([300,120,300],true);
  const br=(navigator.userAgent.match(/(OPR|SamsungBrowser|Firefox|EdgA|Chrome)\/[\d.]+/)||['nieznana'])[0].replace('OPR','Opera');
  $('#vibeDiag').textContent=`Diagnostyka: funkcja wibracji ${canVibe?'jest':'brak'}, polecenie ${ok===true?'przyjęte':ok===false?'odrzucone':'nie wysłane'}, tryb ${standalone?'aplikacja':'przeglądarka'}, przeglądarka: ${br}.`;
  if(ok===false&&canVibe)$('#vibeInfo').textContent='Przeglądarka odrzuciła wibrację. Spróbuj w Chrome.';
  else if(ok===true)$('#vibeInfo').textContent='Przeglądarka przyjęła wibrację. Jeśli jej nie czujesz, blokuje ją telefon: sprawdź w ustawieniach telefonu wibracje (np. „Dźwięki i wibracje” → intensywność wibracji) i tryb oszczędzania baterii.';});
const openSettings=()=>{settingsRender();$('#settings').classList.add('show')};
$('#setBtnStart').addEventListener('click',openSettings);
$('#setBtnMenu').addEventListener('click',openSettings);
$('#closeSettings').addEventListener('click',()=>$('#settings').classList.remove('show'));
$('#settings').addEventListener('click',e=>{if(e.target.id==='settings')$('#settings').classList.remove('show')});

/* ================= OSIĄGNIĘCIA I STATYSTYKI ================= */
function trackCombos(sv,hot){
  const c=[0,0,0,0,0,0,0];sv.forEach(v=>c[v]++);
  if(c.slice(1).every(x=>x===1))stat('str16');else if([1,2,3,4,5].every(f=>c[f]>=1))stat('str15');else if([2,3,4,5,6].every(f=>c[f]>=1))stat('str26');
  for(let f=1;f<=6;f++){if(c[f]>=3)stat('k'+c[f]);if(f===1&&c[1]>=3)stat('ones3')}
  if(hot)stat('hot');saveGame();checkAch();
}
const ACH_DEF=[
  ['aiWins','Zwycięzca','Wygraj {n} partii z karczmarzem',[1,5,10,25,50,100,250,500],[10,20,30,60,100,200,400,750]],
  ['wins_easy','Rozgrzewka','Wygraj {n} partii na łatwym',[1,10,50],[5,15,50]],
  ['wins_normal','Bywalec karczmy','Wygraj {n} partii na normalnym',[1,10,50,100],[15,40,125,250]],
  ['wins_hard','Postrach karczmarza','Wygraj {n} partii na trudnym',[1,5,25,100],[30,75,250,750]],
  ['games','Stały gość','Rozegraj {n} partii z karczmarzem',[10,50,100,500],[15,50,100,400]],
  ['streakBest','Passa','Wygraj {n} partii z rzędu',[3,5,10],[30,75,250]],
  ['comeback','Nie poddam się','Wygraj partię, w której przegrywałeś o 1000+ punktów ({n}×)',[1,5],[50,150]],
  ['cleanWin','Czysta robota','Wygraj partię bez ani jednego pudła ({n}×)',[1,10],[40,150]],
  ['maxGr','Skarbnik','Zgromadź w sakiewce {n} groszy',[500,1000,2500,5000,10000,25000,50000],[10,25,50,100,200,400,750]],
  ['grEarned','Kupiec','Zarób łącznie na zakładach {n} groszy',[1000,5000,20000,100000],[25,100,300,1000]],
  ['maxBet','Ryzykant','Postaw w jednej partii {n} groszy',[20,50,100],[10,25,50]],
  ['bestTurn','Wielka tura','Zapisz {n} punktów w jednej turze',[500,1000,2000,3000,5000],[10,25,60,125,300]],
  ['str16','Wielki strit','Wyrzuć strit 1–6 ({n}×)',[1,5,25],[25,75,250]],
  ['str15','Mały strit','Odłóż strit 1–5 ({n}×)',[1,10,50],[10,40,125]],
  ['str26','Wysoki strit','Odłóż strit 2–6 ({n}×)',[1,10,50],[10,40,125]],
  ['ones3','Trzy jedynki','Odłóż trzy jedynki ({n}×)',[1,10,50],[10,40,125]],
  ['k4','Kareta','Odłóż cztery takie same ({n}×)',[1,10,50],[15,50,150]],
  ['k5','Pięć na raz','Odłóż pięć takich samych ({n}×)',[1,5,25],[40,125,400]],
  ['k6','Sześć bliźniaków','Odłóż sześć takich samych ({n}×)',[1,3],[150,500]],
  ['hot','Gorące kości','Odłóż wszystkie sześć kości w turze ({n}×)',[1,10,50,200],[10,40,125,400]],
  ['farkles','Pechowiec','Zalicz {n} pudeł',[10,100,500],[5,25,100]],
  ['localGames','Dobra kompania','Rozegraj {n} partii we dwóch na telefonie',[1,10,50],[5,25,100]],
  ['skinsOwned','Kolekcjoner kości','Miej {n} wzorów kości',[3,5,8],[15,50,200]],
  ['specOwned','Alchemik','Miej {n} kości specjalnych',[1,4,7],[10,75,300]],
  ['boardsOwned','Stolarz','Miej {n} plansz',[2,4,6],[15,75,250]],
  ['tablesOwned','Gospodarz','Miej {n} stołów',[2,3,5],[15,50,200]],
  ['loans','Na kredyt','Pożycz grosze od karczmarza',[1],[0]],
  ['tutorial','Uczeń','Ukończ samouczek',[1],[25]],
  ['dailyBest','Wierny gość','Odbierz nagrodę dnia {n} dni z rzędu',[3,7],[15,50]],
  ['questsDone','Zleceniobiorca','Wykonaj {n} zadań',[5,25,100],[15,60,200]],
  ['shouts','Gaduła','Zawołaj {n} razy przy stole',[10,100],[5,20]],
  ['friends','Kompania','Miej {n} znajomych w grze',[1,5,10],[10,30,75]]
];
const ACH=[];ACH_DEF.forEach(([st,name,desc,goals,rew])=>goals.forEach((g,i)=>ACH.push({id:st+'_'+g,st,tier:goals.length>1?i:2,multi:goals.length>1,name:goals.length>1?`${name} ${['I','II','III','IV','V','VI','VII','VIII'][i]}`:name,desc:desc.replace('{n}',g.toLocaleString('pl-PL')),goal:g,rew:rew[i]})));
function achVal(st){const o=SAVE.owned;const n=k=>Object.keys(o[k]||{}).length;if(st==='friends')return Math.max(SAVE.stats.friends||0,Object.keys(FR.list||{}).length);
  return st==='skinsOwned'?n('skin'):st==='specOwned'?n('spec'):st==='boardsOwned'?n('board'):st==='tablesOwned'?n('table'):(SAVE.stats[st]||0)}
/* medaliony osiągnięć: własne grafiki SVG */
const TIER=[['#c7894f','#7a4a22'],['#e4e7ee','#8a909c'],['#f3d27a','#a87a1e'],['#ff7a7a','#9a1c24'],['#7fe0a8','#1d7a4a'],['#8fb8ff','#22448e'],['#d2a2ff','#5a2a8e'],['#ffe9a8','#2a2018']];
const IV='#f3e9d2',IVs='stroke="#f3e9d2" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const die=(x,y,s,pips,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot||0})"><rect x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" rx="${s/5}" fill="${IV}"/>${pips.map(([a,b])=>`<circle cx="${a*s*.27}" cy="${b*s*.27}" r="${s*.1}" fill="#2a170a"/>`).join('')}</g>`;
const P1=[[0,0]],P2=[[-1,-1],[1,1]],P3=[[-1,-1],[0,0],[1,1]],P5=[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],P6=[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]];
const ICON={
  aiWins:`<path d="M22 18h20v6c0 8-4 13-10 13s-10-5-10-13z" fill="${IV}"/><path d="M22 21h-5c0 6 3 9 6 9M42 21h5c0 6-3 9-6 9" ${IVs}/><rect x="29" y="37" width="6" height="6" fill="${IV}"/><rect x="23" y="43" width="18" height="4" rx="2" fill="${IV}"/>`,
  wins_easy:`<path d="M32 46C18 40 18 24 32 16c14 8 14 24 0 30z" fill="${IV}"/><path d="M32 46V22" stroke="#2a170a" stroke-width="2.5"/>`,
  wins_normal:`<path d="M20 18h24v12c0 9-6 15-12 18-6-3-12-9-12-18z" fill="${IV}"/><path d="M32 20v26" stroke="#2a170a" stroke-width="3"/><path d="M21 30h22" stroke="#2a170a" stroke-width="3"/>`,
  wins_hard:`<path d="M18 18l26 26M46 18L20 44" stroke="${IV}" stroke-width="4" stroke-linecap="round"/><path d="M15 41l8 8M49 41l-8 8" stroke="${IV}" stroke-width="5" stroke-linecap="round"/>`,
  games:`<rect x="20" y="20" width="20" height="26" rx="3" fill="${IV}"/><path d="M40 25h4c3 0 4 2 4 5v4c0 3-1 5-4 5h-4" ${IVs}/><path d="M20 20c2-4 18-4 20 0" fill="${IV}"/><path d="M25 26v15M30 26v15M35 26v15" stroke="#2a170a" stroke-width="1.6" opacity=".5"/>`,
  streakBest:`<path d="M32 14c4 8 12 12 12 22 0 7-5 12-12 12s-12-5-12-12c0-6 3-9 6-12 0 5 2 7 4 7-2-6 0-12 2-17z" fill="${IV}"/>`,
  comeback:`<path d="M18 44L30 30l6 6 10-14" ${IVs} stroke-width="4"/><path d="M38 20h9v9" ${IVs} stroke-width="4"/>`,
  cleanWin:`<path d="M20 18h24v12c0 9-6 15-12 18-6-3-12-9-12-18z" fill="${IV}"/><path d="M25 32l5 5 9-10" stroke="#2a170a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  maxGr:`<ellipse cx="32" cy="42" rx="12" ry="4" fill="${IV}"/><rect x="20" y="34" width="24" height="8" fill="${IV}"/><ellipse cx="32" cy="34" rx="12" ry="4" fill="#d8ccb0"/><rect x="20" y="26" width="24" height="8" fill="${IV}"/><ellipse cx="32" cy="26" rx="12" ry="4" fill="#d8ccb0"/><ellipse cx="32" cy="20" rx="12" ry="4" fill="${IV}"/>`,
  grEarned:`<path d="M24 22c-6 6-8 12-6 18 2 6 8 8 14 8s12-2 14-8c2-6 0-12-6-18z" fill="${IV}"/><path d="M25 22l3-6h8l3 6" fill="${IV}"/><path d="M24 22h16" stroke="#2a170a" stroke-width="2.5"/><text x="32" y="41" text-anchor="middle" font-size="12" font-weight="700" fill="#2a170a" font-family="Georgia">gr</text>`,
  maxBet:`<path d="M32 16v30M20 22h24" ${IVs}/><path d="M20 22l-5 11h10zM44 22l-5 11h10z" fill="${IV}"/><rect x="25" y="44" width="14" height="4" rx="2" fill="${IV}"/>`,
  bestTurn:`<path d="M32 13l5 12 13 1-10 8 4 13-12-7-12 7 4-13-10-8 13-1z" fill="${IV}"/>`,
  str16:die(19,32,14,P1)+die(32,32,14,P3)+die(45,32,14,P6),
  str15:die(22,32,15,P1)+die(42,32,15,P5),
  str26:die(22,32,15,P2)+die(42,32,15,P6),
  ones3:die(20,38,13,P1,-8)+die(32,26,13,P1,4)+die(44,38,13,P1,10),
  k4:die(26,26,13,P2)+die(38,26,13,P2)+die(26,38,13,P2)+die(38,38,13,P2),
  k5:die(22,26,12,P5)+die(42,26,12,P5)+die(32,32,12,P5)+die(22,40,12,P5)+die(42,40,12,P5),
  k6:die(21,24,11,P6)+die(32,24,11,P6)+die(43,24,11,P6)+die(21,38,11,P6)+die(32,38,11,P6)+die(43,38,11,P6),
  hot:`<path d="M32 10c3 6 9 9 9 16 0 5-4 8-9 8s-9-3-9-8c0-4 2-6 4-8 0 3 1 5 3 5-1-4 0-9 2-13z" fill="#ffb24a"/>`+die(32,40,18,P5),
  farkles:die(32,32,24,P2,-10)+`<path d="M28 18l4 10-5 6 6 12" stroke="#2a170a" stroke-width="2.5" fill="none"/>`,
  localGames:`<rect x="14" y="24" width="14" height="20" rx="2" fill="${IV}"/><rect x="36" y="24" width="14" height="20" rx="2" fill="${IV}"/><path d="M28 28h3v10h-3M50 28h3v10h-3" ${IVs} stroke-width="2.5"/><path d="M14 24c2-4 12-4 14 0M36 24c2-4 12-4 14 0" fill="#d8ccb0"/>`,
  skinsOwned:die(26,34,18,P3,-12)+die(40,28,18,P2,10),
  specOwned:`<path d="M27 16h10v8l9 16c2 5-1 8-6 8H24c-5 0-8-3-6-8l9-16z" fill="${IV}"/><path d="M21 38h22" stroke="#7fe0a8" stroke-width="5"/><rect x="26" y="13" width="12" height="4" rx="2" fill="${IV}"/>`,
  boardsOwned:`<rect x="14" y="20" width="36" height="26" rx="3" fill="${IV}"/><rect x="19" y="25" width="26" height="16" fill="#8a5a30"/><rect x="25" y="21" width="14" height="3" fill="#5a161b"/>`,
  tablesOwned:`<rect x="12" y="24" width="40" height="6" rx="2" fill="${IV}"/><path d="M17 30v16M47 30v16M22 30v10M42 30v10" ${IVs}/>`,
  loans:`<circle cx="32" cy="24" r="9" fill="${IV}"/><text x="32" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#2a170a" font-family="Georgia">gr</text><path d="M14 40c6 0 10-4 16-4h8c2 0 3 2 1 3l-7 2h10l8-5c2-1 4 1 3 3l-9 8H14z" fill="${IV}"/>`,
  friends:`<circle cx="24" cy="24" r="7" fill="${IV}"/><circle cx="40" cy="24" r="7" fill="${IV}"/><path d="M12 46c0-8 5-13 12-13s12 5 12 13zM28 46c0-8 5-13 12-13s12 5 12 13z" fill="${IV}"/>`,
  shouts:`<path d="M14 18h36c2 0 3 1 3 3v16c0 2-1 3-3 3H30l-9 8v-8h-7c-2 0-3-1-3-3V21c0-2 1-3 3-3z" fill="${IV}"/><circle cx="24" cy="29" r="2.5" fill="#2a170a"/><circle cx="32" cy="29" r="2.5" fill="#2a170a"/><circle cx="40" cy="29" r="2.5" fill="#2a170a"/>`,
  dailyBest:`<rect x="16" y="18" width="32" height="30" rx="3" fill="${IV}"/><rect x="16" y="18" width="32" height="8" fill="#b8a888"/><path d="M23 14v8M41 14v8" stroke="${IV}" stroke-width="3"/><path d="M25 37l5 5 9-10" stroke="#2a170a" stroke-width="3" fill="none"/>`,
  questsDone:`<path d="M18 16h26v30c0 3-2 4-4 4H22c-2 0-4-1-4-4z" fill="${IV}"/><path d="M24 26h14M24 32h14M24 38h9" stroke="#2a170a" stroke-width="2"/><circle cx="44" cy="44" r="7" fill="#c03a2a"/>`,
  camp:`<path d="M14 18 l12 -4 l12 4 l12 -4 v32 l-12 4 l-12 -4 l-12 4z" fill="${IV}"/><path d="M26 14v32M38 18v32" stroke="#2a170a" stroke-width="2"/><path d="M18 38 q8 -10 14 -4 t14 -10" stroke="#a82222" stroke-width="2.5" stroke-dasharray="3 3" fill="none"/>`,
  tutorial:`<path d="M20 18h22c3 0 4 2 4 4v24H24c-3 0-4-2-4-4z" fill="${IV}"/><path d="M26 26h14M26 31h14M26 36h10" stroke="#2a170a" stroke-width="2"/><circle cx="20" cy="44" r="4" fill="#d8ccb0"/>`
};
const ROMAN=['I','II','III','IV','V','VI','VII','VIII'];
function achIcon(a,locked){
  const [c1,c2]=TIER[Math.min(a.tier,7)],id='g'+a.id.replace(/\W/g,'');
  return `<svg viewBox="0 0 64 64" class="medal${locked?' locked':''}" aria-hidden="true"><defs><radialGradient id="${id}" cx=".35" cy=".3"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs>
    <circle cx="32" cy="32" r="30" fill="url(#${id})"/><circle cx="32" cy="32" r="24" fill="#24170d"/><circle cx="32" cy="32" r="24" fill="none" stroke="${c2}" stroke-width="1.5"/>
    <g transform="translate(32 31) scale(.78) translate(-32 -32)">${ICON[a.st]||ICON.bestTurn}</g>
    ${a.multi?`<rect x="20" y="50" width="24" height="11" rx="3" fill="${c2}"/><text x="32" y="58.5" text-anchor="middle" font-size="8.5" font-weight="700" fill="${c1}" font-family="Georgia">${ROMAN[a.tier]}</text>`:''}</svg>`;
}
function chime(){try{if(VOL.sfx<=0||!audio())return;[0,4,7,12].forEach((s,i)=>{const t=ac.currentTime+i*.09,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=659*2**(s/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.18,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g);g.connect(sfxG);o.start(t);o.stop(t+.55)})}catch(e){}}
let toastQ=[],toastOn=false;
function toast(t){toastQ.push(t);if(!toastOn)nextToast()}
function nextToast(){const t=toastQ.shift();if(!t){toastOn=false;return}toastOn=true;const el=$('#toast');
  if(typeof t==='string'){el.innerHTML='';el.textContent=t}
  else{el.innerHTML=achIcon(t,false)+'<div><small>Osiągnięcie zdobyte!</small><b></b><em></em></div>';el.querySelector('b').textContent=t.name;el.querySelector('em').textContent=t.rew?`+${t.rew} groszy`:t.desc;chime();vibe([30,40,30])}
  el.classList.add('show');setTimeout(()=>{el.classList.remove('show');setTimeout(nextToast,400)},3200)}
function checkAch(){
  statMax('maxGr',SAVE.gr);let got=0;
  for(const a of ACH){if(SAVE.ach[a.id])continue;if(achVal(a.st)>=a.goal){SAVE.ach[a.id]=Date.now();SAVE.gr+=a.rew;got++;toast(a)}}
  if(got){statMax('maxGr',SAVE.gr);saveGame()}else saveGame();
}
function achRender(){
  const done=ACH.filter(a=>SAVE.ach[a.id]).length;
  $('#achSum').textContent=`Zdobyte: ${done} z ${ACH.length} (${Math.floor(done/ACH.length*100)}%)`;
  $('#achList').innerHTML=ACH.map(a=>{const v=achVal(a.st),ok=!!SAVE.ach[a.id],pct=Math.min(100,v/a.goal*100);
    return `<div class="ach${ok?' ok':''}">${achIcon(a,!ok)}<div><b>${a.name}</b><small>${a.desc}</small><div class="pbar"><i style="width:${pct}%"></i></div></div><span>${ok?'Zdobyte':Math.min(v,a.goal).toLocaleString('pl-PL')+' / '+a.goal.toLocaleString('pl-PL')}${a.rew?`<em>${a.rew} gr</em>`:''}</span></div>`}).join('');
}
function statsRender(){
  const s=SAVE.stats,n=k=>(s[k]||0),games=n('aiWins')+n('aiLosses'),pc=x=>games?Math.round(x/games*100)+'%':'–';
  const rows=[
    ['Partie z karczmarzem',games],['Wygrane',`${n('aiWins')} (${pc(n('aiWins'))})`],['Przegrane',n('aiLosses')],
    ['Wygrane: łatwy / normalny / trudny',`${n('wins_easy')} / ${n('wins_normal')} / ${n('wins_hard')}`],
    ['Najdłuższa passa',n('streakBest')],['Partie we dwóch',n('localGames')],
    ['Najlepsza tura',n('bestTurn')+' pkt'],['Zapisane tury',n('banks')],['Pudła',n('farkles')],['Gorące kości',n('hot')],
    ['Strity 1–6 / 1–5 / 2–6',`${n('str16')} / ${n('str15')} / ${n('str26')}`],['Trzy jedynki',n('ones3')],['Cztery / pięć / sześć takich samych',`${n('k4')} / ${n('k5')} / ${n('k6')}`],
    ['Postawione grosze',fmtGr(n('grBet'))],['Zarobione na zakładach',fmtGr(n('grEarned'))],['Przegrane w zakładach',fmtGr(n('grLost'))],
    ['Największa wygrana',fmtGr(n('bestWinGr'))],['Największy zakład',fmtGr(n('maxBet'))],['Wydane w sklepie',fmtGr(n('grSpent'))],['Najwięcej w sakiewce',fmtGr(Math.max(n('maxGr'),SAVE.gr))]
  ];
  $('#statList').innerHTML='<table class="stats">'+rows.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')+'</table>';
}
$('#achBtn').addEventListener('click',()=>{achRender();$('#achOv').classList.add('show')});
$('#statBtn').addEventListener('click',()=>{statsRender();$('#statOv').classList.add('show')});
$('#closeAch').addEventListener('click',()=>$('#achOv').classList.remove('show'));
$('#closeStat').addEventListener('click',()=>$('#statOv').classList.remove('show'));

/* ================= SKLEP ================= */
let shopTab='skin';
const SHOP_TABS={skin:{label:'Wzory kości',list:()=>SKINS},spec:{label:'Kości specjalne',list:()=>SPECIAL},board:{label:'Plansze',list:()=>BOARDS},table:{label:'Stoły',list:()=>TABLES}};
const prevCache={};
function preview(kind,id){
  const k=kind+id;if(prevCache[k])return prevCache[k];let c;
  if(kind==='skin'||kind==='spec')c=faceTex(5,id).image;
  else if(kind==='board'){const b=BOARDS[id];c=cvs(120,90,(g)=>{g.drawImage(woodTex(240,40,{...RAIL,...b.rail,seed:3}),0,0,120,20);g.drawImage(floorC(b),0,0,b.feltFloor?512:1024,b.feltFloor?380:760,0,20,120,70);
    g.fillStyle=b.groove;g.fillRect(36,5,48,10);g.fillStyle='#'+b.metal[0].toString(16).padStart(6,'0');g.fillRect(4,3,12,14);g.fillRect(104,3,12,14)})}
  else c=cvs(120,90,(g)=>{const t=tableC(TABLES[id]);g.drawImage(t,0,0,t.width/2,t.height*.375,0,0,120,90)});
  return prevCache[k]=c.toDataURL('image/jpeg',.8);
}
/* zestaw: 6 miejsc na stole; '' = kość we wzorze, inaczej id kości specjalnej (najwyżej 3). SAVE.set = same specjalne, dla zgodności */
var SET_MAX=3,slotSel=null;
function slotsGet(){const set=(SAVE.set||[]).filter(id=>SPECIAL[id]);let sl=Array.isArray(SAVE.slots)&&SAVE.slots.length===6?SAVE.slots.map(x=>x||''):['','','','','',''];
  sl=sl.map(id=>set.includes(id)?id:'');sl=sl.map((id,i)=>sl.indexOf(id)===i?id:'');for(const id of set)if(!sl.includes(id)){const i=sl.indexOf('');if(i>=0)sl[i]=id}
  SAVE.slots=sl;return sl}
function slotPut(i,id){const sl=slotsGet();if(id){const j=sl.indexOf(id);if(j>=0)sl[j]='';if(!sl[i]&&sl.filter(Boolean).length>=SET_MAX)return false}sl[i]=id||'';SAVE.slots=sl;SAVE.set=sl.filter(Boolean);return true}
/* zestaw do wysłania przeciwnikowi online i sprawdzenie zestawu, który przyszedł */
function slotsMine(){return slotsGet().map(id=>id&&SPECIAL[id]&&SAVE.owned.spec&&SAVE.owned.spec[id]?id:'')}
function slotsOk(sl){const out=['','','','','',''];if(!sl||typeof sl!=='object')return out;let n=0;for(let i=0;i<6;i++){const id=sl[i];if(typeof id==='string'&&SPECIAL[id]&&SPECIAL[id].w&&n<SET_MAX){out[i]=id;n++}}return out}
function slotsBar(){const sl=slotsGet();
  return `<div class="slots" role="group" aria-label="Twój zestaw na stole"><b>Twój zestaw na stole</b><div class="slots-row">${sl.map((id,i)=>`<button type="button" data-slot="${i}" class="${slotSel===i?'sel':''}" aria-pressed="${slotSel===i}" aria-label="Miejsce ${i+1}: ${id?SPECIAL[id].name:'kość we wzorze'}"><img src="${id?preview('spec',id):preview('skin',SAVE.skin||'ivory')}" alt=""><em>${i+1}</em></button>`).join('')}</div>
  <small>${slotSel===null?`Stuknij miejsce, a potem wybierz dla niego kość z listy. Kości specjalnych możesz mieć najwyżej ${SET_MAX}, reszta jest we wzorze.`:`Miejsce ${slotSel+1}: wybierz kość z listy poniżej.`}</small>
  ${slotSel!==null&&sl[slotSel]?`<button type="button" class="btn" data-slotclr="1">Włóż tu kość we wzorze</button>`:''}</div>`}
function owned(kind,id){return !!(SAVE.owned[kind]&&SAVE.owned[kind][id])}
function equipped(kind,id){return kind==='skin'?SAVE.skin===id:kind==='board'?SAVE.board===id:kind==='table'?SAVE.table===id:(SAVE.set||[]).includes(id)}
function probBars(w){return '<div class="bars">'+w.map((p,i)=>`<span title="${i+1}: ${(p*100).toFixed(0)}%"><i style="height:${Math.round(p/0.4*100)}%"></i><em>${i+1}</em></span>`).join('')+'</div>'}
let shopMode='buy';
function shopRender(note){
  const chest=shopMode==='chest';$('#shopT').textContent=chest?'Skrzynia':'Targ';if(chest?SHOP_TABS[shopTab].buyOnly:SHOP_TABS[shopTab].chestOnly)shopTab='skin';
  $('#shopWallet').textContent=fmtGr(SAVE.gr);
  $('#shopTabs').innerHTML=Object.entries(SHOP_TABS).filter(([k,t])=>chest?!t.buyOnly:!t.chestOnly).map(([k,t])=>`<button type="button" data-t="${k}" aria-pressed="${k===shopTab}">${t.label}</button>`).join('');
  $('#shopTabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{shopTab=b.dataset.t;shopRender()});
  const all=SHOP_TABS[shopTab].list(),list=chest?Object.fromEntries(Object.entries(all).filter(([id,it])=>owned(shopTab,id)||(it.price===0&&!it.gift))):Object.fromEntries(Object.entries(all).filter(([id,it])=>!it.gift));
  $('#shopHint').textContent=!chest?'Tu tylko kupujesz. Kupione rzeczy założysz w skrzyni w swojej chacie.':shopTab==='spec'?`Kości specjalne działają w każdej grze: z karczmarzem, w turnieju, online i we dwoje na jednym urządzeniu. Nie działają tylko w Pojedynku dnia, bo tam wszyscy mają te same rzuty. W zestawie możesz mieć najwyżej 3 (teraz: ${(SAVE.set||[]).length}/3). Nowe wykujesz w Kuźni według schematów.`:shopTab==='skin'?'Wzór dotyczy wszystkich Twoich zwykłych kości.':'';
  $('#shopNote').textContent=note||'';
  $('#shopList').innerHTML=Object.entries(list).map(([id,it])=>{
    const own=owned(shopTab,id)||(it.price===0&&!it.gift),eq=equipped(shopTab,id);
    let btn;
    if(!chest){btn=own?`<button type="button" class="btn" disabled>${eq?'Masz, założone':'Masz w skrzyni'}</button>`:`<button type="button" class="btn s" data-buy="${id}" ${SAVE.gr<it.price?'disabled':''}>Kup za ${fmtGr(it.price)}</button>`}
    else if(!own)btn=`<button type="button" class="btn s" data-buy="${id}" ${SAVE.gr<it.price?'disabled':''}>Kup za ${fmtGr(it.price)}</button>`;
    else if(shopTab==='spec'&&slotSel!==null)btn=slotsGet()[slotSel]===id?`<button type="button" class="btn" disabled>Na miejscu ${slotSel+1}</button>`:`<button type="button" class="btn p" data-slotput="${id}">Włóż na miejsce ${slotSel+1}</button>`;
    else if(shopTab==='spec')btn=`<button type="button" class="btn ${eq?'p':''}" data-eq="${id}">${eq?'W zestawie (zdejmij)':'Dodaj do zestawu'}</button>`;
    else btn=eq?`<button type="button" class="btn" disabled>Założone</button>`:`<button type="button" class="btn p" data-eq="${id}">Załóż</button>`;
    return `<div class="item"><img src="${preview(shopTab,id)}" alt=""><div class="info"><b>${it.name}</b>${it.desc?`<small>${it.desc}</small>`:''}${shopTab==='spec'?probBars(it.w):''}${btn}</div></div>`;
  }).join('');
  if(chest&&shopTab==='spec'){$('#shopList').insertAdjacentHTML('afterbegin',slotsBar());
    $('#shopList').querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>{const i=+b.dataset.slot;slotSel=slotSel===i?null:i;shopRender()});
    const c=$('#shopList').querySelector('[data-slotclr]');if(c)c.onclick=()=>{slotPut(slotSel,'');saveGame();applyIdleDice();shopRender()};
    $('#shopList').querySelectorAll('[data-slotput]').forEach(b=>b.onclick=()=>{const id=b.dataset.slotput,n=slotSel;if(!slotPut(n,id)){saveGame();return shopRender(`Masz już ${SET_MAX} kości specjalne w zestawie. Najpierw zamień którąś na kość we wzorze.`)}slotSel=null;saveGame();applyIdleDice();shopRender(`${SPECIAL[id].name} leży teraz na miejscu ${n+1}.`)})}
  $('#shopList').querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>buy(shopTab,b.dataset.buy));
  $('#shopList').querySelectorAll('[data-eq]').forEach(b=>b.onclick=()=>equip(shopTab,b.dataset.eq));
}
function buy(kind,id){
  const it=SHOP_TABS[kind].list()[id];if(owned(kind,id)||it.gift||SAVE.gr<it.price)return;
  SAVE.gr-=it.price;SAVE.owned[kind]=SAVE.owned[kind]||{};SAVE.owned[kind][id]=1;stat('grSpent',it.price);stat('bought');saveGame();coinSfx(3);vibe(25);
  if(typeof checkAch==='function')checkAch();
  shopRender(`Kupione: ${it.name}. Załóż je w skrzyni w swojej chacie.`);
}
function equip(kind,id,note){
  if(kind==='skin')SAVE.skin=id;
  else if(kind==='board'){SAVE.board=id;applyBoard(id)}
  else if(kind==='table'){SAVE.table=id;applyTable(id)}
  else{const s=SAVE.set||[];const i=s.indexOf(id);if(i>=0)s.splice(i,1);else{if(s.length>=3){saveGame();return shopRender('Masz już 3 kości specjalne w zestawie. Najpierw zdejmij jedną.')}s.push(id)}SAVE.set=s;slotsGet()}
  saveGame();if(kind==='skin'||kind==='spec')applyIdleDice();shopRender(note);
}
function applyIdleDice(){if(!S||S.phase==='start'||S.phase==='over')applySetFor(0)}
$('#chestBtn').addEventListener('click',()=>{shopMode='chest';slotSel=null;shopRender();$('#shop').classList.add('show')});
$('#shopBtn').addEventListener('click',()=>{shopMode='buy';shopRender();$('#shop').classList.add('show')});
$('#closeShop').addEventListener('click',()=>{$('#shop').classList.remove('show');walletRender()});

/* ================= ZAPIS NA KONCIE ================= */
const fresh=s=>!s.stats||(!(s.stats.games||0)&&!(s.stats.localGames||0)&&Object.keys(s.ach||{}).length===0&&(s.gr===200||s.gr==null));
const summ=s=>`${fmtGr(s.gr||0)}, osiągnięcia: ${Object.keys(s.ach||{}).length}, partie: ${(s.stats&&((s.stats.games||0)+(s.stats.localGames||0)))||0}`;
function applySave(obj){
  for(const k of new Set([...Object.keys(SAVE),...Object.keys(obj)]))if(k in obj)SAVE[k]=obj[k];
  SAVE.owner=USER&&USER.uid;SAVE.dirty=false;saveLocal();
  try{applyBoard(SAVE.board);applyTable(SAVE.table)}catch(e){}applySetFor(0);try{applyBri();applyGfx()}catch(e){}VOL.sfx=VOL.sfx;walletRender();
}
const errTxt=e=>{const c=String(e&&(e.code||e.message)||e);return /permission/i.test(c)?'brak uprawnień: wklej nowe reguły bazy w Firebase (Realtime Database → Rules → Publish)':/network|offline|unavailable/i.test(c)?'brak połączenia z internetem':c};
function cloudMsg(t,bad){const el=$('#cloudInfo');if(el){el.textContent=t;el.classList.toggle('bad',!!bad)}}
async function manualPush(){if(!USER)return;cloudMsg('Zapisuję…');
  try{SAVE.owner=USER.uid;SAVE.t=Date.now();try{localStorage.setItem('kosci-save',JSON.stringify(SAVE))}catch(e){}
    await cloudPush(true);cloudReady=true;if(!cloudErr)cloudMsg(`Zapisano na koncie: ${summ(SAVE)}.`)}
  catch(e){cloudErr='Zapis nie powiódł się: '+errTxt(e);cloudMsg(cloudErr,true)}}
async function manualPull(){if(!USER)return;cloudMsg('Wczytuję…');
  try{const s=await fbDb.ref('profiles/'+USER.uid).once('value');const v=s.val();
    if(!v||!v.save){cloudMsg('Na koncie nie ma jeszcze zapisanego postępu. Użyj „Zapisz postęp na koncie” na urządzeniu, na którym masz postęp.',true);return}
    const c=JSON.parse(v.save);applySave(c);SAVE.syncT=v.t;saveLocal();cloudReady=true;cloudErr='';cloudMsg(`Wczytano z konta: ${summ(c)}.`);checkAch()}
  catch(e){cloudMsg('Wczytanie nie powiodło się: '+errTxt(e),true)}}
async function cloudPush(force){
  if(!USER||!fbDb)return;
  try{
    if(!force){const s=await fbDb.ref('profiles/'+USER.uid+'/t').once('value');const ct=s.val();
      if(ct&&ct!==SAVE.syncT){cloudReady=false;cloudSync(USER);return}}
    const t=Date.now();SAVE.syncT=t;SAVE.owner=USER.uid;SAVE.dirty=false;
    await fbDb.ref('profiles/'+USER.uid).set({save:JSON.stringify(SAVE),t});saveLocal();pubPush();cloudErr='';cloudMsg('Postęp zapisany na koncie.');
  }catch(e){SAVE.dirty=true;saveLocal();cloudErr='Zapis na koncie nie powiódł się: '+errTxt(e);cloudMsg(cloudErr,true)}
}

async function cloudSync(u){
  cloudReady=false;let cloud=null,ct=null;
  try{const s=await fbDb.ref('profiles/'+u.uid).once('value');const v=s.val();if(v&&v.save){cloud=JSON.parse(v.save);ct=v.t}}catch(e){cloudErr='Nie udało się połączyć z zapisem na koncie: '+errTxt(e);toast(cloudErr);return}
  if(!USER||USER.uid!==u.uid)return;
  const local=JSON.parse(JSON.stringify(SAVE)),mine=local.owner===u.uid;
  const take=obj=>{applySave(obj);SAVE.syncT=ct;saveLocal();cloudReady=true;checkAch()};
  const push=()=>{cloudReady=true;cloudPush(true)};
  if(!cloud){push();return}
  if(mine&&ct===local.syncT){local.dirty?push():(cloudReady=true);return}
  if(mine&&!local.dirty){take(cloud);toast('Wczytano postęp z konta');return}
  if(fresh(local)){take(cloud);toast('Wczytano postęp z konta');return}
  if(fresh(cloud)){push();return}
  $('#mergeCloud').textContent=summ(cloud);$('#mergeLocal').textContent=summ(local);$('#merge').classList.add('show');
  $('#useCloud').onclick=()=>{$('#merge').classList.remove('show');take(cloud);toast('Wczytano postęp z konta')};
  $('#useLocal').onclick=()=>{$('#merge').classList.remove('show');push();toast('Zapisano postęp z tego urządzenia na koncie')};
}

/* ekran startowy */
function walletRender(){
  $('#wallet').textContent=fmtGr(SAVE.gr);
  const today=new Date().toISOString().slice(0,10),lb=$('#loanBtn');lb.hidden=!(SAVE.gr<10&&SAVE.loanDay!==today);
}
$('#loanBtn').addEventListener('click',()=>{SAVE.gr+=50;SAVE.loanDay=new Date().toISOString().slice(0,10);stat('loans');saveGame();checkAch();walletRender()});
function showStart(){if(typeof TOURN!=='undefined')TOURN=null;if(typeof tavHide==='function')tavHide();if(typeof mktHide==='function')mktHide();if(typeof halHide==='function')halHide();if(typeof innHide==='function')innHide();if(typeof homHide==='function')homHide();if(typeof trHide==='function')trHide();if(typeof kuzHide==='function')kuzHide();if(typeof boardClose==='function')boardClose();$('#endMenu').textContent='Menu główne';walletRender();TUT=false;if(!$('#coach').hidden){$('#coach').hidden=true;setTimeout(fit,0)}D.forEach(d=>d.hint=false);$('#end').classList.remove('show');$('#menu').classList.remove('show');$('#localForm').hidden=true;$('#start .sheet').classList.remove('lf');$('#modes').hidden=false;$('#start').classList.remove('show');villageShow()}
function startMode(m){if(typeof tavHide==='function')tavHide();if(typeof mktHide==='function')mktHide();if(typeof halHide==='function')halHide();if(typeof innHide==='function')innHide();if(typeof homHide==='function')homHide();if(typeof trHide==='function')trHide();if(typeof kuzHide==='function')kuzHide();if(typeof boardClose==='function')boardClose();if(m!=='tut')TUT=false;else{TUT={};m='ai'}MODE=m;$('#start').classList.remove('show');$('#prep').classList.remove('show');S=null;newGame()}
/* przygotowanie partii z karczmarzem: poziom i zakład */
const PENDING={stake:0};
const stakeCap=()=>Math.max(0,Math.min(SAVE.gr,DIFF[SAVE.diff].cap));
function prepRender(){
  const dk=SAVE.diff,cap=stakeCap(),st=Math.max(0,Math.min(cap,Math.floor(+$('#stakeIn').value||0)));$('#stakeIn').max=cap;if(+$('#stakeIn').value>cap)$('#stakeIn').value=cap;
  document.querySelectorAll('#diffs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===dk));
  $('#diffDesc').textContent=DIFF[dk].desc;
  $('#prepWallet').textContent=fmtGr(SAVE.gr);
  $('#prepWin').textContent=st?`Jeśli wygrasz, dostaniesz ${fmtGr(Math.round(st*DIFF[dk].mult))}.`:'Gra towarzyska, bez zakładu.';
  $('#targetP').value=String(SAVE.target);
}
function openPrep(){
  $('#start').classList.remove('show');$('#end').classList.remove('show');$('#menu').classList.remove('show');
  $('#stakeIn').value=Math.min(SAVE.stake,stakeCap());prepRender();$('#prep').classList.add('show');
}
$('#playAi').addEventListener('click',openPrep);
$('#tutBtn').addEventListener('click',()=>startMode('tut'));
document.querySelectorAll('#diffs button').forEach(b=>b.addEventListener('click',()=>{SAVE.diff=b.dataset.d;saveGame();prepRender()}));
$('#stakeIn').addEventListener('input',prepRender);
document.querySelectorAll('#chips button').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.v==='all'?stakeCap():+b.dataset.v;$('#stakeIn').value=Math.min(v,stakeCap());prepRender()}));
$('#targetP').addEventListener('change',e=>{SAVE.target=+e.target.value;saveGame()});
$('#prepBack').addEventListener('click',()=>{$('#prep').classList.remove('show');showStart()});
$('#prepGo').addEventListener('click',()=>{
  const st=Math.max(0,Math.min(stakeCap(),Math.floor(+$('#stakeIn').value||0)));
  SAVE.gr-=st;SAVE.stake=st||SAVE.stake;stat('grBet',st);statMax('maxBet',st);saveGame();PENDING.stake=st;startMode('ai');
  if(st)msg(`Gramy o ${fmtGr(st)}. Twoja kolej, rzuć kośćmi.`);
});
$('#playLocal').addEventListener('click',()=>{$('#modes').hidden=true;$('#start .sheet').classList.add('lf');$('#start .sheet').scrollTop=0;$('#localForm').hidden=false;$('#targetL').value=String(SAVE.target);const n1=$('#n1');n1.value=NICK||'';n1.readOnly=!!NICK;n1.style.opacity=NICK?'.75':'1';(NICK?$('#n2'):n1).focus()});
$('#localBack').addEventListener('click',()=>{$('#start .sheet').classList.remove('lf');$('#localForm').hidden=true;$('#modes').hidden=false});
$('#localForm').addEventListener('submit',e=>{e.preventDefault();
  const clean=s=>s.replace(/\s+/g,' ').trim().slice(0,16);
  SAVE.target=+$('#targetL').value;saveGame();LNAMES=[NICK||clean($('#n1').value)||'Gracz 1',clean($('#n2').value)||'Gracz 2'];if(LNAMES[0]===LNAMES[1])LNAMES[1]+=' (2)';startMode('local')});
$('#toStart').addEventListener('click',()=>{if(MODE==='online'&&ON&&S&&S.phase!=='over'){if(confirmResign())return}if(S&&S.busy&&S.phase!=='over'&&MODE!=='online')return;showStart()});
$('#endMenu').addEventListener('click',()=>{if(MODE==='online')onlineLeave();showStart()});

/* ================= GRA ONLINE: POKÓJ ZE ZNAJOMYM ================= */
let ON=null;
const TS=()=>firebase.database.ServerValue.TIMESTAMP;
const roomRef=c=>fbDb.ref('rooms/'+c);
function genCode(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<5;i++)s+=A[Math.floor(Math.random()*A.length)];return s}
const selIdx=()=>S.dice.map((d,i)=>d.sel&&!d.kept?i:-1).filter(i=>i>=0);
/* Uczciwe rzuty online: każdy gracz ma łańcuch haszy (x0 -> x1=H(x0) -> ... -> xN). Na start publikuje xN,
   potem odsłania kolejne ogniwa wstecz. Rzut k = H(ogniwo rzucającego : ogniwo przeciwnika : k).
   Nikt nie zna ogniwa przeciwnika z góry, a swojego nie może podmienić, więc nikt nie wybiera wyniku. */
const SHA=(()=>{const K=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298];
 return str=>{const b=unescape(encodeURIComponent(str)),l=b.length,w=[];for(let i=0;i<l;i++)w[i>>2]|=b.charCodeAt(i)<<(24-(i%4)*8);w[l>>2]|=0x80<<(24-(l%4)*8);const n=(((l+8)>>6)+1)*16;for(let i=(l>>2)+1;i<n;i++)w[i]=w[i]|0;w[n-1]=l*8;
  let h=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225];const W=new Array(64),r=(x,y)=>(x>>>y)|(x<<(32-y));
  for(let j=0;j<n;j+=16){for(let i=0;i<64;i++){if(i<16)W[i]=w[j+i]|0;else{const a=W[i-15],c=W[i-2];W[i]=(W[i-16]+(r(a,7)^r(a,18)^(a>>>3))+W[i-7]+(r(c,17)^r(c,19)^(c>>>10)))|0}}
   let [A,B,C,D2,E,F,G,H2]=h;for(let i=0;i<64;i++){const t1=(H2+(r(E,6)^r(E,11)^r(E,25))+((E&F)^(~E&G))+K[i]+W[i])|0,t2=((r(A,2)^r(A,13)^r(A,22))+((A&B)^(A&C)^(B&C)))|0;H2=G;G=F;F=E;E=(D2+t1)|0;D2=C;C=B;B=A;A=(t1+t2)|0}
   h=[A,B,C,D2,E,F,G,H2].map((v,i)=>(v+h[i])|0)}
  return h.map(v=>(v>>>0).toString(16).padStart(8,'0')).join('')}})();
const CHAIN_N=500;
function fairInit(code){let seed=null;try{seed=localStorage.getItem('kch_'+code+(USER?USER.uid:''))}catch(e){}
  if(!seed){const a=new Uint8Array(32);crypto.getRandomValues(a);seed=[...a].map(x=>x.toString(16).padStart(2,'0')).join('');try{localStorage.setItem('kch_'+code+(USER?USER.uid:''),seed)}catch(e){}}
  const ch=[seed];for(let i=1;i<=CHAIN_N;i++)ch.push(SHA(ch[i-1]));const idx=new Map(ch.map((x,i)=>[x,i]));return {ch,idx,my:CHAIN_N,last:{},k:0,pend:null}}
function fairReveal(){const F=ON.fair;F.my-=1;return F.ch[F.my]}
function fairVerify(by,x){const F=ON.fair;if(typeof x!=='string'||!F.last[by]||SHA(x)!==F.last[by])return false;F.last[by]=x;if(by===ON.me&&F.idx.has(x))F.my=Math.min(F.my,F.idx.get(x));return true}
/* rzut online z wagami kości: kość zwykła losuje jak dawniej, specjalna z 16 bitów według swoich wag */
function fairValsW(a,b,k,ws){let h=SHA(a+':'+b+':'+k),out=[],p=0;const need=()=>{if(p>=64){h=SHA(h);p=0}};
  while(out.length<ws.length){const w=ws[out.length];need();
    if(!w||w===UNI){const v=parseInt(h.substr(p,2),16);p+=2;if(v<252)out.push(v%6+1);continue}
    if(p>60){h=SHA(h);p=0}const u=parseInt(h.substr(p,4),16)/65536;p+=4;let c=0,f=6;for(let i=0;i<6;i++){c+=w[i];if(u<c){f=i+1;break}}out.push(f)}
  return out}
function fairVals(a,b,k,n){let h=SHA(a+':'+b+':'+k),out=[],p=0;while(out.length<n){if(p>=64){h=SHA(h);p=0}const v=parseInt(h.substr(p,2),16);p+=2;if(v<252)out.push(v%6+1)}return out}
function fairSelOk(e){if(e.by!==S.cur||!Array.isArray(e.sel)||!e.sel.length)return false;const u=new Set(e.sel);if(u.size!==e.sel.length)return false;
  for(const i of e.sel){const d=S.dice[i];if(!d||d.kept)return false}return scoreOf(e.sel.map(i=>S.dice[i].v))>0}
function fairBad(){msg('Przeciwnik wysłał nieprawidłowy ruch. Możesz odebrać walkower, jeśli nie zagra dalej.',true)}
function emit(e){if(!ON)return;e.by=ON.me;e.ts=TS();ON.ref.child('events').push(e).catch(err=>roomErr('Nie udało się wysłać ruchu: '+errTxt(err)))}
function roomErr(t){const el=$('#roomErr');if(el){el.textContent=t;el.hidden=!t}}
function roomView(v){['rmMenu','rmCreate','rmWait','rmJoin'].forEach(id=>$('#'+id).hidden=id!==v);roomErr('')}
function openRoom(code){
  if(!USER||!NICK){toast('Zaloguj się i wybierz nick, żeby grać online.');return}
  $('#start').classList.remove('show');$('#roomOv').classList.add('show');
  $('#rmStake').value=Math.min(SAVE.stake||0,SAVE.gr);$('#rmStake').max=SAVE.gr;$('#rmTarget').value=String(SAVE.target);$('#rmWallet').textContent=fmtGr(SAVE.gr);
  if(code){roomView('rmJoin');$('#rmCode').value=code;doJoin()}else roomView('rmMenu');
}
async function doCreate(){
  const stake=Math.max(0,Math.min(SAVE.gr,Math.floor(+$('#rmStake').value||0))),target=+$('#rmTarget').value;
  $('#rmCreateGo').disabled=true;
  try{
    let code=null;for(let i=0;i<6&&!code;i++){const c=genCode();const s=await roomRef(c).once('value');if(!s.exists())code=c}
    if(!code)throw new Error('Nie udało się utworzyć pokoju, spróbuj ponownie.');
    await roomRef(code).set({created:TS(),status:'waiting',stake,target,players:{0:{uid:USER.uid,nick:NICK,skin:SAVE.skin||'ivory',slots:slotsMine(),ver:VERSION}}});
    SAVE.stake=stake;saveGame();enterRoom(code,0);if(FR.inviteTo){sendInvite(FR.inviteTo,code,stake);FR.inviteTo=null}
  }catch(e){roomErr(e.message||errTxt(e))}finally{$('#rmCreateGo').disabled=false}
}
async function doJoin(){
  const code=($('#rmCode').value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length<5)return roomErr('Wpisz 5-znakowy kod pokoju.');
  $('#rmJoinGo').disabled=true;
  try{await joinRoom(code)}catch(e){roomErr(e.message||errTxt(e))}finally{$('#rmJoinGo').disabled=false}
}
async function joinRoom(code){
  {
    const s=await roomRef(code).once('value');const v=s.val();
    if(!v)throw new Error('Nie ma pokoju o kodzie '+code+'.');
    const P=v.players||{},p0=P[0]||P['0'],p1=P[1]||P['1'];
    if(p0&&p0.uid===USER.uid){await roomRef(code).child('players/0').update({ver:VERSION,slots:slotsMine()}).catch(()=>{});enterRoom(code,0);return}
    if(p1&&p1.uid===USER.uid){await roomRef(code).child('players/1').update({ver:VERSION,slots:slotsMine()}).catch(()=>{});enterRoom(code,1);return}
    if(p1)throw new Error('Ten pokój jest już pełny.');
    if(v.status!=='waiting')throw new Error('Ta gra już się zakończyła.');
    if((v.stake||0)>SAVE.gr)throw new Error(`Za mało groszy: stawka w tym pokoju to ${fmtGr(v.stake)}, a masz ${fmtGr(SAVE.gr)}.`);
    await roomRef(code).child('players/1').set({uid:USER.uid,nick:NICK,skin:SAVE.skin||'ivory',slots:slotsMine(),ver:VERSION});
    enterRoom(code,1);
  }
}
function roomLink(code){return location.origin+location.pathname+'?pokoj='+code}
/* wersje w pokoju: z kośćmi specjalnymi obaj gracze muszą mieć tę samą wersję gry */
function verCmp(a,b){const x=String(a||'0').split('.').map(Number),y=String(b||'0').split('.').map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]||0)-(y[i]||0);if(d)return d}return 0}
function verRoomOk(){const a=ON.players[0],b=ON.players[1];if(!a||!b)return false;if(a.ver===b.ver)return true;const sp=p=>slotsOk(p.slots).some(Boolean);return !sp(a)&&!sp(b)}
function verRoomCheck(code){if(!ON||ON.started)return;const o=ON.players[1-ON.me];if(!o||verRoomOk()){roomErr('');return}
  if(o.ver&&verCmp(o.ver,VERSION)>0){if(ON.verReload)return;ON.verReload=true;roomErr('Masz starszą wersję gry. Wczytuję nową i wracam do pokoju…');
    try{if(!ON.tourn)sessionStorage.setItem('kosci-rejoin',code)}catch(e){}setTimeout(()=>location.reload(),1500);return}
  roomErr(o.ver?'Przeciwnik ma starszą wersję gry. Zaraz mu się odświeży, poczekaj chwilę.':'Przeciwnik ma starą wersję gry. Gra ruszy, gdy odświeży stronę.')}
function enterRoom(code,me){
  onlineLeave(true);
  ON={code,me,ref:roomRef(code),players:{},stake:0,target:4000,q:[],running:false,started:false,over:false,lastEv:Date.now(),oppSeen:Date.now(),oppOnline:true,offs:[],myAct:0,enterT:Date.now(),lastTs:0,lastLocal:Date.now()};ON.fair=fairInit(code);emit({a:'commit',c:ON.fair.ch[CHAIN_N]});
  const r=ON.ref;
  const pres=r.child('presence/'+me),beat=()=>{if(ON)pres.set({on:true,t:TS()}).catch(()=>{})};
  const conn=fbDb.ref('.info/connected'),onConn=s=>{if(s.val()===true&&ON){try{pres.onDisconnect().remove()}catch(e){}beat()}};
  conn.on('value',onConn);beat();
  if(typeof tRoomUI==='function')tRoomUI(false);roomView('rmWait');$('#rmCodeBig').textContent=code;$('#rmLink').textContent=roomLink(code);
  $('#rmWaitT').textContent=me===0?'Wyślij znajomemu kod albo link. Gra ruszy, gdy dołączy.':'Dołączono! Czekam na start gry…';
  const onRoom=s=>{const v=s.val();if(!v||!ON)return;const P=v.players||{};ON.players={0:P[0]||P['0'],1:P[1]||P['1']};ON.stake=v.stake||0;ON.target=v.target||4000;if(v.status==='waiting')verRoomCheck(code);
    $('#rmInfo').textContent=`Zakład: ${ON.stake?fmtGr(ON.stake)+' od każdego (pula '+fmtGr(ON.stake*2)+')':'bez zakładu'} · gra do ${ON.target}`;
    $('#rmPlayers').textContent=[ON.players[0],ON.players[1]].map((p,i)=>p?p.nick:(i?'czekam…':'')).join('  vs  ');
    if(me===0&&ON.players[1]&&v.status==='waiting'&&!ON.startSent&&verRoomOk()){ON.startSent=true;r.child('status').set('playing');emit({a:'start'})}
    ON.rm=v.rematch||{};ON.oppLeft=!!(v.left&&v.left[1-me]);
    if(ON.over){
      if(v.next&&me===0&&!ON.rmJoined){ON.rmJoined=true;const nx=v.next;rmStatus('Zaczynamy rewanż…');joinRoom(nx).catch(e=>{rmStatus('Rewanż nie wystartował: '+(e.message||errTxt(e)))})}
      else if(ON.rm[0]&&ON.rm[1]&&me===1&&!ON.rmMade){ON.rmMade=true;makeRematch()}
      else rematchUI();
    }
  };
  r.on('value',onRoom);ON.offs.push(()=>r.off('value',onRoom));
  const ev=r.child('events'),onEv=s=>{if(!ON)return;ON.q.push(s.val());pump()};
  ev.on('child_added',onEv);ON.offs.push(()=>ev.off('child_added',onEv));
  ON.offs.push(()=>conn.off('value',onConn));ON.beat=setInterval(beat,15000);
  document.addEventListener('visibilitychange',ON.onVis=()=>{if(!document.hidden)beat()});
  const pr=r.child('presence/'+(1-me)),onPr=s=>{if(!ON)return;ON.oppOnline=!!s.val();ON.oppSeen=Date.now()};
  pr.on('value',onPr);ON.offs.push(()=>pr.off('value',onPr));
  ON.tick=setInterval(onlineTick,1000);
}
async function pump(){
  if(!ON||ON.running)return;ON.running=true;
  try{while(ON&&ON.q.length){const e=ON.q.shift();ON.lastEv=Date.now();await applyEv(e)}}catch(err){console.error(err)}
  if(ON)ON.running=false;
}
async function applyEv(e){
  if(!e||!e.a)return;
  if(e.a!=='walkover'&&e.a!=='commit'){ON.lastTs=Math.max(ON.lastTs||0,+e.ts||0);ON.lastLocal=Date.now()}
  if(e.a==='commit'){if(!ON.fair.last[e.by]&&typeof e.c==='string')ON.fair.last[e.by]=e.c;return}
  if(e.a==='start'){if(ON.started)return;ON.started=true;
    $('#roomOv').classList.remove('show');$('#start').classList.remove('show');MODE='online';TUT=false;S=null;
    if(ON.stake){SAVE.gr-=ON.stake;stat('grBet',ON.stake);statMax('maxBet',ON.stake);saveGame()}
    newGame();$('#d1').textContent='';applySetFor(0);vibe(60);return}
  if(!ON.started||ON.over)return;
  switch(e.a){
    case 'roll':{const F=ON.fair;if(e.by!==S.cur||F.pend||e.k!==F.k||!fairVerify(e.by,e.r)){if(e.by!==ON.me)fairBad();break}
      F.pend={k:e.k,by:e.by,a:e.r};S.busy=true;render();if(e.by!==ON.me)emit({a:'seed',k:e.k,r:fairReveal()});break}
    case 'seed':{const F=ON.fair,P=F.pend;if(!P||e.k!==P.k||e.by===P.by)break;if(!fairVerify(e.by,e.r)){if(e.by!==ON.me)fairBad();break}
      F.pend=null;F.k++;await roll(fairValsW(P.a,e.r,P.k,active().length===6?setFor(S.cur).map(x=>x.w):active().map(d=>d.w)));if(P.by===ON.me)ON.myAct=Date.now();if(S.phase==='pick')S.busy=false;render();break}
    case 'sel': if(e.by!==ON.me){const d=S.dice[e.i];if(d&&!d.kept){d.sel=!!e.on;render()}}break;
    case 'cont':{const F=ON.fair;if(F.pend||e.k!==F.k||!fairSelOk(e)||!fairVerify(e.by,e.r)){if(e.by!==ON.me)fairBad();break}
      S.dice.forEach((d,i)=>{if(!d.kept)d.sel=e.sel.includes(i)});S.busy=true;const hot=commit();render();
      if(hot)msg(`${human(S.cur)?'Wszystkie kości punktują! Rzucasz':NM(S.cur)+' rzuca'} znowu kompletem.`);
      F.pend={k:e.k,by:e.by,a:e.r};if(e.by!==ON.me)emit({a:'seed',k:e.k,r:fairReveal()});await wait(hot?900:450);break}
    case 'bank': if(ON.fair.pend||!fairSelOk(e)){if(e.by!==ON.me)fairBad();break}S.dice.forEach((d,i)=>{if(!d.kept)d.sel=e.sel.includes(i)});S.busy=true;await bank();break;
    case 'shout': bubble(e.by,SHOUTS[e.i]||'');break;
    case 'resign': case 'walkover':{if(e.a==='walkover'&&e.by!==ON.me){const ts=+e.ts||0,live=!(ts<ON.enterT-5000);if(!(S.cur===ON.me&&ts-(ON.lastTs||0)>55000&&(!live||Date.now()-ON.lastLocal>55000)))break}const winner=e.a==='resign'?1-e.by:e.winner;ON.over=true;S.phase='over';S.busy=false;render();
      const won=winner===ON.me;if(won){SAVE.gr+=ON.stake*2;stat('onlineWins');stat('grEarned',ON.stake)}else{stat('onlineLosses');stat('grLost',ON.stake)}stat('onlineGames');saveGame();checkAch();
      $('#endT').textContent=won?'Wygrałeś!':`${NM(winner)} wygrywa`;
      $('#endP').textContent=(e.a==='resign'?(won?`${NM(e.by)} poddał partię.`:'Poddałeś partię.'):(won?'Przeciwnik się nie odezwał, wygrywasz walkowerem.':'Przegrałeś walkowerem.'))+(ON.stake?(won?` Zgarniasz pulę: ${fmtGr(ON.stake*2)}.`:` Tracisz ${fmtGr(ON.stake)}.`):'');
      h2hRec(won);onlineFinish(winner);$('#end').classList.add('show');if(typeof tGameOver==='function')tGameOver(winner);rematchUI();break}
  }
}
function onlineRoll(){
  if(S.phase==='start'){S.busy=true;render();ON.myAct=Date.now();emit({a:'roll',k:ON.fair.k,r:fairReveal()});return}
  if(S.phase!=='pick'||scoreOf(selVals())<=0)return;
  const sel=selIdx(),kept=S.dice.filter(d=>d.kept).length,left=(6-kept-sel.length)||6;
  S.busy=true;render();ON.myAct=Date.now();emit({a:'cont',sel,k:ON.fair.k,r:fairReveal()});
}
function onlineFinish(winner){if(!ON)return;ON.over=true;if(winner===ON.me)ON.ref.update({status:'over',winner}).catch(()=>{})}
function onlineTick(){
  if(!ON||!ON.started||ON.over||!S)return;const now=Date.now(),cb=$('#claimBtn');
  const quiet=now-ON.oppSeen,oppGone=(!ON.oppOnline&&quiet>60000)||quiet>100000,idle=!human(S.cur)&&now-ON.lastEv>90000&&S.phase!=='over';
  cb.hidden=!(oppGone||idle);if(!cb.hidden)cb.textContent=oppGone?'Przeciwnik się rozłączył. Odbierz walkower':'Przeciwnik nie rusza się. Odbierz walkower';
}
function confirmResign(){const b=$('#toStart');if(b.dataset.armed!=='1'){b.dataset.armed='1';b.textContent='Na pewno? Naciśnij jeszcze raz, żeby się poddać';setTimeout(()=>{b.dataset.armed='';b.textContent='Menu główne (zmień tryb)'},4000);return true}
  b.dataset.armed='';b.textContent='Menu główne (zmień tryb)';emit({a:'resign'});return true}
function onlineLeave(silent){
  if(!ON)return;try{ON.offs.forEach(f=>f());clearInterval(ON.tick);clearInterval(ON.beat);if(ON.onVis)document.removeEventListener('visibilitychange',ON.onVis);ON.ref.child('presence/'+ON.me).remove().catch(()=>{});
    if(!ON.started&&ON.me===0)ON.ref.remove().catch(()=>{});if(ON.over&&!silent)ON.ref.child('left/'+ON.me).set(true).catch(()=>{})}catch(e){}
  ON=null;$('#claimBtn').hidden=true;
}
$('#playRoom').addEventListener('click',()=>openRoom());
/* ---- nagroda dnia i zadania ---- */
const DAILY_REW=[20,30,40,50,60,80,150];
const Q_DAY=[
 {st:'aiWins',g:1,r:30,t:'Wygraj partię z karczmarzem'},{st:'aiWins',g:2,r:55,t:'Wygraj 2 partie z karczmarzem'},
 {st:'games',g:3,r:35,t:'Rozegraj 3 partie z karczmarzem'},{st:'banks',g:10,r:25,t:'Zapisz punkty 10 razy'},
 {st:'hot',g:1,r:40,t:'Zdobądź gorące kości (wszystkie 6 punktują)'},{st:'str15',g:1,r:40,t:'Wyrzuć mały strit 1–5'},
 {st:'ones3',g:1,r:35,t:'Wyrzuć trzy jedynki'},{st:'turn1000',g:1,r:45,t:'Zapisz turę za co najmniej 1000 pkt'},
 {st:'wins_hard',g:1,r:80,t:'Pokonaj karczmarza na poziomie trudnym'},{st:'onlineGames',g:1,r:40,t:'Zagraj partię ze znajomym online'},
 {st:'shouts',g:3,r:15,t:'Rzuć 3 okrzyki przy stole'},{st:'k4',g:1,r:50,t:'Wyrzuć cztery takie same kości'},
 {st:'localGames',g:1,r:25,t:'Zagraj partię we dwóch na jednym telefonie'},{st:'grBet',g:100,r:30,t:'Postaw łącznie 100 groszy'}];
const Q_WEEK=[
 {st:'aiWins',g:7,r:200,t:'Wygraj 7 partii z karczmarzem'},{st:'games',g:15,r:160,t:'Rozegraj 15 partii z karczmarzem'},
 {st:'hot',g:5,r:160,t:'Zdobądź gorące kości 5 razy'},{st:'onlineGames',g:3,r:150,t:'Zagraj 3 partie online'},
 {st:'wins_hard',g:3,r:260,t:'Pokonaj karczmarza na trudnym 3 razy'},{st:'banks',g:60,r:150,t:'Zapisz punkty 60 razy'},
 {st:'turn1000',g:5,r:180,t:'Zapisz 5 tur za co najmniej 1000 pkt'}];
const dayKey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function weekKey(d=new Date()){const t=new Date(d.getFullYear(),d.getMonth(),d.getDate());const wd=(t.getDay()+6)%7;t.setDate(t.getDate()-wd+3);const f=new Date(t.getFullYear(),0,4);return t.getFullYear()+'-W'+(1+Math.round(((t-f)/864e5-3+((f.getDay()+6)%7))/7))}
function seedPick(pool,key,n){let h=2166136261;for(const c of key)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const a=pool.map((q,i)=>i),out=[],used=new Set();
  while(out.length<n&&a.length){h=Math.imul(h^(h>>>15),2246822507)>>>0;const i=a.splice(h%a.length,1)[0];if(used.has(pool[i].st))continue;used.add(pool[i].st);out.push({...pool[i],p:0,c:0})}return out}
function questFresh(){
  const Q=SAVE.quest||(SAVE.quest={}),dk=dayKey(),wk=weekKey();
  if(Q.day!==dk){Q.day=dk;Q.tasks=seedPick(Q_DAY,dk+(USER?USER.uid:''),3)}
  if(Q.week!==wk){Q.week=wk;Q.wtasks=seedPick(Q_WEEK,wk,3)}
  return Q}
function questTick(k,n){if(TUT)return;const Q=questFresh();let ch=false;for(const q of [...Q.tasks,...Q.wtasks])if(q.st===k&&q.p<q.g){q.p=Math.min(q.g,q.p+n);ch=true;if(q.p>=q.g)setTimeout(()=>toast(`Zadanie wykonane: ${q.t}. Odbierz nagrodę!`),1200)}if(ch)questBadge()}
function dailyState(){const D=SAVE.daily||(SAVE.daily={last:'',streak:0}),dk=dayKey(),y=dayKey(new Date(Date.now()-864e5));
  const can=D.last!==dk,next=can?(D.last===y?D.streak%7+1:1):D.streak;return {D,can,next}}
function questCount(){const Q=questFresh();return [...Q.tasks,...Q.wtasks].filter(q=>q.p>=q.g&&!q.c).length+(dailyState().can?1:0)}
function questBadge(){const n=questCount(),b=$('#qBadge');b.hidden=!n;b.textContent=n}
function claimDaily(){const {D,can,next}=dailyState();if(!can)return;const r=DAILY_REW[next-1];D.last=dayKey();D.streak=next;SAVE.gr+=r;stat('dailyDays');statMax('dailyBest',next);saveGame();checkAch();walletRender();if(typeof coinSfx==='function')coinSfx();toast(`Nagroda dnia: +${fmtGr(r)}`);questRender()}
function claimQuest(w,i){const Q=questFresh(),q=(w?Q.wtasks:Q.tasks)[i];if(!q||q.p<q.g||q.c)return;q.c=1;SAVE.gr+=q.r;stat('questsDone');saveGame();checkAch();walletRender();if(typeof coinSfx==='function')coinSfx();toast(`+${fmtGr(q.r)} za zadanie`);questRender()}
function untilTxt(ms){const h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4);return h?`${h} godz. ${m} min`:`${m} min`}
function questRender(){
  const Q=questFresh(),{D,can,next}=dailyState(),now=new Date(),mid=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  $('#dStreak').innerHTML=DAILY_REW.map((r,i)=>{const d=i+1,done=can?d<next:d<=next,today=d===next;return `<div class="dd${done?' done':''}${today?' today':''}"><small>${d===7?"7 ★":d}</small><b>${r}</b><em>gr</em></div>`}).join('');
  const b=$('#dClaim');b.disabled=!can;b.textContent=can?`Odbierz ${fmtGr(DAILY_REW[next-1])}`:`Następna nagroda za ${untilTxt(mid-now)}`;
  $('#dInfo').textContent=can?(next>1?`Seria: ${next-1} ${next-1===1?'dzień':'dni'} z rzędu. Nie przerywaj!`:'Wracaj codziennie, nagroda rośnie z każdym dniem. Siódmy dzień daje najwięcej.'):`Seria: ${D.streak} ${D.streak===1?'dzień':'dni'} z rzędu.`;
  const row=(q,w,i)=>`<div class="qt${q.c?' got':''}"><div><b>${q.t}</b><div class="pbar"><i style="width:${q.p/q.g*100}%"></i></div><small>${q.p} / ${q.g}</small></div>${q.c?'<span class="ok">Odebrano</span>':`<button type="button" class="btn ${q.p>=q.g?'s':'xs'}" data-w="${w}" data-i="${i}" ${q.p>=q.g?'':'disabled'}>${q.r} gr</button>`}</div>`;
  $('#qDay').innerHTML=Q.tasks.map((q,i)=>row(q,0,i)).join('');$('#qWeek').innerHTML=Q.wtasks.map((q,i)=>row(q,1,i)).join('');
  $('#qDayT').textContent=`Nowe za ${untilTxt(mid-now)}`;
  const wd=(now.getDay()+6)%7,wend=new Date(now.getFullYear(),now.getMonth(),now.getDate()+7-wd);$('#qWeekT').textContent=`Nowe za ${Math.ceil((wend-now)/864e5)} ${Math.ceil((wend-now)/864e5)===1?'dzień':'dni'}`;
  document.querySelectorAll('#questOv [data-w]').forEach(x=>x.onclick=()=>claimQuest(+x.dataset.w,+x.dataset.i));questBadge();
}
$('#questBtn').addEventListener('click',()=>{questRender();$('#questOv').classList.add('show')});
$('#dClaim').addEventListener('click',claimDaily);
$('#closeQuest').addEventListener('click',()=>{$('#questOv').classList.remove('show');walletRender()});
setTimeout(()=>{questBadge();if(dailyState().can&&VIL&&VIL.on&&!$('#inappOv').classList.contains('show')){questRender();$('#questOv').classList.add('show')}},1600);
setInterval(()=>{if($('#questOv').classList.contains('show'))questRender();else questBadge()},30000);
/* ---- rewanż ---- */
function rmStatus(t){const el=$('#rmStatus');el.hidden=!t;el.textContent=t||''}
function endReset(){const b=$('#again');b.disabled=false;b.textContent='Jeszcze raz';rmStatus('')}
function rematchUI(){
  if(MODE!=='online'||!ON||!ON.over)return;if(ON.tourn){const b=$('#again');b.disabled=false;b.textContent='Wróć do turnieju';rmStatus('');return}const v=ON.rm||{},me=ON.me,opp=1-me,b=$('#again');
  if(ON.oppLeft){b.disabled=true;b.textContent='Rewanż';rmStatus(`${NM(opp)} wyszedł z pokoju.`);return}
  if(ON.stake>SAVE.gr){b.disabled=true;b.textContent='Rewanż';rmStatus(`Na rewanż potrzebujesz ${fmtGr(ON.stake)}, a masz ${fmtGr(SAVE.gr)}.`);return}
  b.disabled=!!v[me];b.textContent=v[me]?'Czekam na przeciwnika…':v[opp]?'Przyjmij rewanż':'Rewanż';
  rmStatus(v[opp]&&!v[me]?`${NM(opp)} chce rewanżu!`:v[me]?`Propozycja rewanżu wysłana. Czekam na ${NM(opp)}.`:'Te same zasady i zakład. Zaczyna ten, kto teraz grał drugi.');
}
async function makeRematch(){
  const old=ON.ref,stake=ON.stake,target=ON.target;rmStatus('Zaczynamy rewanż…');
  try{
    let code=null;for(let i=0;i<6&&!code;i++){const c=genCode();const s=await roomRef(c).once('value');if(!s.exists())code=c}
    if(!code)throw new Error('brak wolnego kodu');
    await roomRef(code).set({created:TS(),status:'waiting',stake,target,players:{0:{uid:USER.uid,nick:NICK,skin:SAVE.skin||'ivory',slots:slotsMine(),ver:VERSION}}});
    await old.child('next').set(code);enterRoom(code,0);$('#roomOv').classList.remove('show');$('#again').disabled=true;rmStatus('Zaczynamy rewanż…');
  }catch(e){if(ON)ON.rmMade=false;rmStatus('Rewanż nie wystartował: '+(e.message||errTxt(e)))}
}
/* ---- profil gracza ---- */
function h2hRec(won){try{const o=ON&&ON.players[1-ON.me];if(!o||!o.uid)return;SAVE.h2h=SAVE.h2h||{};const h=SAVE.h2h[o.uid]||(SAVE.h2h[o.uid]={w:0,l:0});h.nick=o.nick;won?h.w++:h.l++}catch(e){}}
function pubData(){const n=k=>SAVE.stats[k]||0,got=ACH.filter(a=>SAVE.ach[a.id]);
  const best={};got.forEach(a=>{if(!best[a.st]||a.tier>best[a.st].tier)best[a.st]=a});
  return {nick:NICK,t:Date.now(),aiWins:n('aiWins'),aiGames:n('aiWins')+n('aiLosses'),onWins:n('onlineWins'),onGames:n('onlineGames'),bestTurn:n('bestTurn'),streak:n('streakBest'),hard:n('wins_hard'),achN:got.length,achAll:ACH.length,medals:Object.values(best).sort((a,b)=>b.tier-a.tier).slice(0,18).map(a=>a.id).join(',')}}
let pubT=0,pubTm=0;function pubPush(){if(!USER||!NICK||!fbDb)return;const w=20000-(Date.now()-pubT);if(w>0){clearTimeout(pubTm);pubTm=setTimeout(pubPush,w);return}pubT=Date.now();fbDb.ref('pub/'+USER.uid).set(pubData()).catch(()=>{})}
async function openProfile(uid){
  const mine=USER&&uid===USER.uid,h=(SAVE.h2h||{})[uid];
  $('#profNick').textContent=mine?(NICK||'Ty'):(h&&h.nick)||(FR.list&&FR.list[uid]&&FR.list[uid].nick)||'Gracz';
  $('#profSub').textContent=mine?'Twój profil':'Wczytuję…';$('#profStats').innerHTML='';$('#profMedals').innerHTML='';
  $('#profH2h').innerHTML=!mine?`<div class="h2h"><div><b>${h?h.w:0}</b><small>Twoje wygrane</small></div><div><b>${h?h.l:0}</b><small>Wygrane rywala</small></div></div>`:'';
  $('#profOv').classList.add('show');
  let d=null;if(mine)d=pubData();else try{const s=await fbDb.ref('pub/'+uid).once('value');d=s.val()}catch(e){}
  if(!d){$('#profSub').textContent='Ten gracz nie ma jeszcze publicznego profilu (pojawi się, gdy zagra w nowej wersji gry).';return}
  if(d.nick)$('#profNick').textContent=d.nick;if(!mine)$('#profSub').textContent=d.t?'Ostatnio w grze: '+new Date(d.t).toLocaleDateString('pl-PL'):'';
  const pc=(a,b)=>b?` (${Math.round(a/b*100)}%)`:'';
  const rows=[['Partie online',`${d.onWins||0} wygranych z ${d.onGames||0}${pc(d.onWins||0,d.onGames||0)}`],['Z karczmarzem',`${d.aiWins||0} wygranych z ${d.aiGames||0}${pc(d.aiWins||0,d.aiGames||0)}`],['Wygrane na trudnym',d.hard||0],['Najlepsza tura',(d.bestTurn||0)+' pkt'],['Najdłuższa passa',d.streak||0],['Osiągnięcia',`${d.achN||0} z ${d.achAll||ACH.length}`]];
  $('#profStats').innerHTML='<table class="stats">'+rows.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')+'</table>';
  const md=String(d.medals||'').split(',').map(id=>ACH.find(a=>a.id===id)).filter(Boolean);
  $('#profMedals').innerHTML=md.length?md.map(a=>`<span title="${esc(a.name)}">${achIcon(a,false).replace(/id="g/g,'id="p'+'g').replace(/url\(#g/g,'url(#pg')}</span>`).join(''):'<p class="acctmsg">Jeszcze bez medali.</p>';
  if(typeof trophyProfile==='function')trophyProfile(d);
}
$('#closeProf').addEventListener('click',()=>$('#profOv').classList.remove('show'));

$('#c1').addEventListener('click',()=>{if(MODE==='online'&&ON){const o=ON.players[1];if(o&&o.uid)openProfile(o.uid)}});
$('#c0').addEventListener('click',()=>{if(MODE==='online'&&ON){const o=ON.players[0];if(o&&o.uid)openProfile(o.uid)}});
$('#rmNew').addEventListener('click',()=>{FR.inviteTo=null;$('#rmCreateT').textContent='';roomView('rmCreate')});
$('#rmJoinBtn').addEventListener('click',()=>{roomView('rmJoin');$('#rmCode').focus()});
$('#rmCreateGo').addEventListener('click',doCreate);
$('#rmJoinGo').addEventListener('click',doJoin);
$('#rmCode').addEventListener('keydown',e=>{if(e.key==='Enter')doJoin()});
document.querySelectorAll('.rmBack').forEach(b=>b.addEventListener('click',()=>{if(ON&&!ON.started)onlineLeave();if(b.dataset.to)roomView(b.dataset.to);else{$('#roomOv').classList.remove('show');showStart()}}));
$('#rmShare').addEventListener('click',async()=>{if(!ON)return;const url=roomLink(ON.code),text=`Zagraj ze mną w Kości w karczmie! Kod pokoju: ${ON.code}\nOtwórz grę w aplikacji (albo w Chrome), wybierz „Gra ze znajomym” → „Dołącz kodem” i wpisz kod. Albo kliknij link:`;
  if(navigator.share){try{await navigator.share({title:'Kości w karczmie',text,url});return}catch(e){if(e&&e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(text+' '+url);toast('Skopiowano link do schowka')}catch(e){toast('Skopiuj link z ekranu')}});
$('#claimBtn').addEventListener('click',()=>{if(!ON)return;$('#claimBtn').hidden=true;emit({a:'walkover',winner:ON.me})});
/* wejście z linku ?pokoj=KOD */
const linkRoom=(new URLSearchParams(location.search).get('pokoj')||(()=>{try{const c=sessionStorage.getItem('kosci-rejoin')||'';sessionStorage.removeItem('kosci-rejoin');return c}catch(e){return ''}})()).toUpperCase().replace(/[^A-Z0-9]/g,'');
let linkTried=false;
/* link otwarty w przeglądarce Messengera/Instagrama: przekieruj do aplikacji lub Chrome */
function escapeInApp(){
  if(!inApp)return;const isAndroid=/android/i.test(navigator.userAgent),url=location.href.replace(/^https?:\/\//,'');
  const ov=$('#inappOv');ov.classList.add('show');
  $('#inappCode').textContent=linkRoom?`Kod pokoju: ${linkRoom}`:'';
  const a=$('#inappGo');
  if(isAndroid){a.href=`intent://${url}#Intent;scheme=https;S.browser_fallback_url=${encodeURIComponent(location.href)};end`;a.hidden=false;$('#inappChrome').href=`intent://${url}#Intent;scheme=https;package=com.android.chrome;end`;$('#inappChrome').hidden=false}
  else{a.hidden=true;$('#inappChrome').hidden=true}
  $('#inappHow').textContent=isAndroid?'Jeśli przycisk nie zadziała: naciśnij ⋮ (trzy kropki) w prawym górnym rogu i wybierz „Otwórz w Chrome” albo „Otwórz w przeglądarce”.':'Naciśnij ⋯ albo ikonę udostępniania w rogu i wybierz „Otwórz w Safari”.';
}
$('#inappStay').addEventListener('click',()=>$('#inappOv').classList.remove('show'));
setTimeout(escapeInApp,300);
function tryLinkRoom(){if(!linkRoom||linkTried||!USER||!NICK)return;linkTried=true;history.replaceState(null,'',location.pathname);openRoom(linkRoom)}

/* ================= ZNAJOMI I ZAPROSZENIA ================= */
const FR={uid:null,list:{},req:{},online:{},offs:[],stOffs:{},inviteTo:null,shownInv:{}};
function friendsStop(){FR.offs.forEach(f=>{try{f()}catch(e){}});FR.offs=[];Object.values(FR.stOffs).forEach(f=>{try{f()}catch(e){}});FR.stOffs={};clearInterval(FR.beat);
  if(FR.uid&&fbDb)fbDb.ref('status/'+FR.uid).set({nick:NICK||'',t:TS(),off:true}).catch(()=>{});FR.uid=null;FR.list={};FR.req={};friendsBadge()}
function friendsStart(){
  if(!USER||!NICK||!fbDb)return;friendsStop();FR.uid=USER.uid;const me=USER.uid;
  const st=fbDb.ref('status/'+me),setSt=()=>st.set({nick:NICK,t:TS()}).catch(()=>{});
  const conn=fbDb.ref('.info/connected'),onC=s=>{if(s.val()===true){try{st.onDisconnect().set({nick:NICK,t:TS(),off:true})}catch(e){}setSt()}};conn.on('value',onC);FR.offs.push(()=>conn.off('value',onC));
  setSt();FR.beat=setInterval(setSt,60000);
  const fl=fbDb.ref('friends/'+me),onF=s=>{FR.list=s.val()||{};watchStatus();friendsRender()};fl.on('value',onF);FR.offs.push(()=>fl.off('value',onF));
  const rq=fbDb.ref('friendReq/'+me),onR=s=>{FR.req=s.val()||{};friendsRender();friendsBadge()};rq.on('value',onR);FR.offs.push(()=>rq.off('value',onR));
  const iv=fbDb.ref('invites/'+me),onI=s=>{const v=s.val();if(v)showInvite(s.key,v)};iv.on('child_added',onI);FR.offs.push(()=>iv.off('child_added',onI));
}
function watchStatus(){
  for(const fid of Object.keys(FR.stOffs))if(!FR.list[fid]){FR.stOffs[fid]();delete FR.stOffs[fid];delete FR.online[fid]}
  for(const fid of Object.keys(FR.list))if(!FR.stOffs[fid]){const r=fbDb.ref('status/'+fid),cb=s=>{const v=s.val();FR.seen=FR.seen||{};FR.seen[fid]=v&&v.t||0;FR.online[fid]=!!(v&&!v.off&&(!v.t||Date.now()-v.t<180000));friendsRender()};r.on('value',cb);FR.stOffs[fid]=()=>r.off('value',cb)}
}
function agoTxt(t){const m=Math.max(0,Math.round((Date.now()-t)/60000));if(m<1)return 'przed chwilą';if(m<60)return m+' min temu';const h=Math.floor(m/60);if(h<24)return h+' godz. temu';const d=Math.floor(h/24);return d===1?'wczoraj':d+' dni temu'}
setInterval(()=>{if($('#friendsOv')&&$('#friendsOv').classList.contains('show'))friendsRender()},60000);
function friendsBadge(){const n=Object.keys(FR.req||{}).length,b=$('#frBadge');if(b){b.textContent=n;b.hidden=!n}}
function frMsg(t,bad){const el=$('#frMsg');el.textContent=t||'';el.classList.toggle('bad',!!bad)}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function friendsRender(){
  const ov=$('#friendsOv');if(!ov)return;
  const req=Object.entries(FR.req||{}),list=Object.entries(FR.list||{}).sort((a,b)=>(FR.online[b[0]]?1:0)-(FR.online[a[0]]?1:0)||a[1].nick.localeCompare(b[1].nick));
  $('#frReq').innerHTML=req.length?'<p class="lbl">Zaproszenia do znajomych</p>'+req.map(([fid,r])=>`<div class="fr"><span class="dot"></span><b>${esc(r.nick)}</b><span class="act"><button type="button" class="btn s" data-acc="${esc(fid)}">Przyjmij</button><button type="button" class="btn" data-dec="${esc(fid)}">Odrzuć</button></span></div>`).join(''):'';
  const inviting=!!(ON&&!ON.started&&ON.me===0);
  $('#frList').innerHTML=list.length?list.map(([fid,f])=>`<div class="fr"><span class="dot${FR.online[fid]?' on':''}" title="${FR.online[fid]?'w grze':'poza grą'}"></span><b class="plink" data-prof="${esc(fid)}">${esc(f.nick)}</b><small>${FR.online[fid]?'w grze':'poza grą'+((FR.seen||{})[fid]?` (${agoTxt(FR.seen[fid])})`:'')}</small><span class="act"><button type="button" class="btn s" data-inv="${esc(fid)}">${inviting?'Zaproś do pokoju':'Zaproś do gry'}</button><button type="button" class="btn p" data-prof="${esc(fid)}">Profil</button><button type="button" class="btn xs" data-del="${esc(fid)}" aria-label="Usuń ze znajomych">Usuń</button></span></div>`).join(''):'<p class="acctmsg">Nie masz jeszcze znajomych. Dodaj kogoś po nicku powyżej.</p>';
  $('#frReq').querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>acceptFriend(b.dataset.acc));
  $('#frReq').querySelectorAll('[data-dec]').forEach(b=>b.onclick=()=>fbDb.ref(`friendReq/${USER.uid}/${b.dataset.dec}`).remove().catch(e=>frMsg(errTxt(e),true)));
  $('#frList').querySelectorAll('[data-inv]').forEach(b=>b.onclick=()=>inviteFriend(b.dataset.inv));
  $('#frList').querySelectorAll('[data-prof]').forEach(b=>b.onclick=()=>openProfile(b.dataset.prof));
  $('#frList').querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>removeFriend(b.dataset.del,b));
}
async function addFriend(){
  const nick=($('#frNick').value||'').trim(),key=nick.toLowerCase();if(!nick)return frMsg('Wpisz nick znajomego.',true);
  try{const s=await fbDb.ref('nicks/'+key).once('value');const fid=s.val();
    if(!fid)return frMsg(`Nie ma gracza o nicku „${nick}”.`,true);
    if(fid===USER.uid)return frMsg('To Twój własny nick.',true);
    if(FR.list[fid])return frMsg(`${FR.list[fid].nick} jest już na Twojej liście.`);
    if(FR.req[fid]){await acceptFriend(fid);return}
    await fbDb.ref(`friendReq/${fid}/${USER.uid}`).set({nick:NICK,t:TS()});$('#frNick').value='';frMsg(`Wysłano zaproszenie do znajomych. Gdy ${nick} je przyjmie, pojawi się na liście.`);
  }catch(e){frMsg('Nie udało się: '+errTxt(e),true)}
}
async function acceptFriend(fid){const r=FR.req[fid];if(!r)return;
  try{await fbDb.ref().update({[`friends/${USER.uid}/${fid}`]:{nick:r.nick},[`friends/${fid}/${USER.uid}`]:{nick:NICK},[`friendReq/${USER.uid}/${fid}`]:null});frMsg(`${r.nick} jest teraz Twoim znajomym.`);stat('friends');saveGame();checkAch()}
  catch(e){frMsg('Nie udało się przyjąć: '+errTxt(e),true)}}
async function removeFriend(fid,btn){if(btn.dataset.armed!=='1'){btn.dataset.armed='1';btn.textContent='Na pewno?';setTimeout(()=>{btn.dataset.armed='';btn.textContent='Usuń'},3000);return}
  try{await fbDb.ref().update({[`friends/${USER.uid}/${fid}`]:null,[`friends/${fid}/${USER.uid}`]:null})}catch(e){frMsg('Nie udało się usunąć: '+errTxt(e),true)}}
function inviteFriend(fid){
  if(ON&&!ON.started&&ON.me===0){sendInvite(fid,ON.code,ON.stake);$('#friendsOv').classList.remove('show');return}
  FR.inviteTo=fid;$('#friendsOv').classList.remove('show');openRoom();roomView('rmCreate');
  $('#rmCreateT').textContent=`Zaproszenie dla: ${FR.list[fid]?FR.list[fid].nick:'znajomy'}`;
}
function sendInvite(fid,code,stake){
  fbDb.ref(`invites/${fid}/${USER.uid}`).set({nick:NICK,code,stake:stake||0,t:TS()}).then(()=>toast(`Wysłano zaproszenie do gry: ${FR.list[fid]?FR.list[fid].nick:'znajomy'}`)).catch(e=>roomErr('Nie udało się wysłać zaproszenia: '+errTxt(e)));
}
function showInvite(fromUid,v){
  if(FR.shownInv[fromUid+v.code])return;FR.shownInv[fromUid+v.code]=1;
  const bar=$('#inviteBar');bar.querySelector('b').textContent=v.nick||'Znajomy';
  bar.querySelector('small').textContent=`zaprasza Cię do gry${v.stake?` o ${fmtGr(v.stake)}`:''}${S&&S.phase!=='over'&&S.phase!=='start'&&!$('#start').classList.contains('show')?' · przerwiesz obecną partię':''}`;
  bar.hidden=false;vibe([60,40,60]);chime();
  const clear=()=>{bar.hidden=true;fbDb.ref(`invites/${USER.uid}/${fromUid}`).remove().catch(()=>{})};
  $('#invJoin').onclick=()=>{clear();if(MODE==='online'&&ON&&ON.started&&!ON.over)emit({a:'resign'});onlineLeave();showStart();openRoom(v.code)};
  $('#invNo').onclick=clear;
}
$('#friendsBtn').addEventListener('click',()=>{if(!USER||!NICK){toast('Zaloguj się i wybierz nick, żeby mieć znajomych.');return}frMsg('');friendsRender();$('#friendsOv').classList.add('show')});
$('#closeFriends').addEventListener('click',()=>$('#friendsOv').classList.remove('show'));
$('#frAdd').addEventListener('click',addFriend);$('#frNick').addEventListener('keydown',e=>{if(e.key==='Enter')addFriend()});
$('#rmInviteFr').addEventListener('click',()=>{frMsg('Wybierz znajomego, którego chcesz zaprosić do tego pokoju.');friendsRender();$('#friendsOv').classList.add('show')});

/* instalacja na telefonie (PWA) i praca offline */
let installEv=null;
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEv=e;if(!standalone){$('#installBtn').hidden=false;$('#vInstall').hidden=false;$('#vHint').hidden=true}});
$('#vInstall').addEventListener('click',()=>{if(installEv)return $('#installBtn').click();instHelp()});
function instHelp(){let o=$('#instOv');if(!o){o=document.createElement('div');o.className='ov';o.id='instOv';o.style.zIndex=8;o.innerHTML='<div class="sheet"></div>';document.body.appendChild(o);o.addEventListener('click',e=>{if(e.target===o)o.classList.remove('show')})}
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  o.querySelector('.sheet').innerHTML=`<h2>Zainstaluj grę</h2>${ios?'<p class="acctmsg">W Safari dotknij <b>Udostępnij</b> (kwadrat ze strzałką w górę), a potem <b>Do ekranu początkowego</b>.</p>':'<p class="acctmsg">W Chrome dotknij <b>⋮</b> w prawym górnym rogu, a potem <b>Zainstaluj aplikację</b> albo <b>Dodaj do ekranu głównego</b>.</p><p class="acctmsg">Jeśli zamiast tego widzisz <b>Otwórz aplikację</b>, gra jest już zainstalowana na tym telefonie. Znajdziesz ją wśród ikon.</p>'}<button type="button" class="btn" id="instClose">Rozumiem</button>`;
  $('#instClose').onclick=()=>o.classList.remove('show');o.classList.add('show')}
if(!standalone){$('#vInstall').hidden=false;$('#vHint').hidden=true}
$('#installBtn').addEventListener('click',async()=>{if(!installEv)return;installEv.prompt();try{await installEv.userChoice}catch(e){}installEv=null;$('#installBtn').hidden=true});
addEventListener('appinstalled',()=>{$('#installBtn').hidden=true;$('#vInstall').hidden=true;$('#vHint').hidden=false;stat('installed');saveGame()});
if(!standalone&&/iphone|ipad|ipod/i.test(navigator.userAgent)&&!inApp)$('#iosTip').hidden=false;
if('serviceWorker' in navigator&&location.protocol==='https:'){
  const hadCtrl=!!navigator.serviceWorker.controller;let reloaded=false;
  /* nowa wersja: przeładuj od razu, a w trakcie partii zaraz po jej końcu */
  let pend=false;const safe=()=>(!S||S.phase==='start'||S.phase==='over'||VIL.on)&&!ON&&!(typeof KU!=='undefined'&&KU.el&&!KU.el.hidden);
  const go=()=>{if(pend&&!reloaded&&safe()){reloaded=true;location.reload()}};
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadCtrl){pend=true;go()}});setInterval(go,2000);
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{const chk=()=>r.update().catch(()=>{});setInterval(chk,2*60*1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk()})}).catch(()=>{}));
}

/* stały przycisk X w oknach z przewijaniem */
['gesturestart','gesturechange','gestureend'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});
const XCLOSE={tournOv:'#closeTourn',rankOv:'#closeRank',questOv:'#closeQuest',profOv:'#closeProf',friendsOv:'#closeFriends',achOv:'#closeAch',statOv:'#closeStat',shop:'#closeShop',menu:'#closeMenu',settings:'#closeSettings',prep:'#prepBack'};
for(const [ov,btn] of Object.entries(XCLOSE)){const sh=document.querySelector('#'+ov+' .sheet');if(!sh)continue;
  const bar=document.createElement('div');bar.className='xbar';bar.innerHTML='<button type="button" class="xclose" aria-label="Zamknij"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>';
  bar.querySelector('button').onclick=()=>document.querySelector(btn).click();sh.prepend(bar)}
{const sh=document.querySelector('#roomOv .sheet'),bar=document.createElement('div');bar.className='xbar';bar.innerHTML='<button type="button" class="xclose" aria-label="Zamknij"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>';
  bar.querySelector('button').onclick=()=>{if(ON&&!ON.started)onlineLeave();$('#roomOv').classList.remove('show');showStart()};sh.prepend(bar)}

/* start */
MODE='ai';newGame();fit();checkAch();try{applyBoard(SAVE.board);applyTable(SAVE.table)}catch(e){}applySetFor(0);showStart();acctRender();
let rz=null;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(fit,150)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{try{fit()}catch(e){}});
let last=performance.now(),first=true;
function frame(now){
  const dt=Math.min(.25,(now-last)/1000);last=now;const t=now/1000;
  stepPhysics(dt);syncMeshes(dt);
  const az=MODE==='local'&&S&&S.cur===1&&!S.watch?Math.PI:MODE==='online'&&ON&&ON.me===1?Math.PI:0;if(Math.abs(camAz-az)>.001){camAz+=(az-camAz)*(1-Math.exp(-dt*4));placeCam()}
  const f=1+.07*Math.sin(t*11.3)+.05*Math.sin(t*23.7+1.3)+.03*Math.sin(t*41.1);
  point.intensity=2.4*f;spot.intensity=2.4*f;flame.scale.set(.34*(2-f),.7*f,1);glow.material.opacity=.5*f;
  if(VIL&&VIL.on&&VIL.ready)vFrame(dt,t);else renderer.render(scene,camera);
  if(first){first=false;$('#load').style.display='none'}
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* wybór języka: index.html = polski, en.html = angielski */
(function(){const cur=document.documentElement.lang==='en'?'en':'pl';document.querySelectorAll('#langSeg button').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.lang===cur));b.addEventListener('click',()=>{if(b.dataset.lang===cur)return;try{localStorage.setItem('lang',b.dataset.lang)}catch(e){}location.replace(location.pathname.replace(/[^\/]*$/,b.dataset.lang==='en'?'en.html':'index.html')+location.search)})})})();
