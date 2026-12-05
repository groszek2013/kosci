/* ================= WIOSKA: ekran główny w 3D ================= */
var VIL=VIL||{on:false};
function villageShow(){if(!VIL)VIL={on:false};VIL.on=true;document.body.classList.add('vil');const v=document.getElementById('village');if(v)v.hidden=false;if(VIL.ready){if(VIL.paint)vPaintLayout();else vResize();vBadges()}else VIL.pending=true}
function villageHide(){if(!VIL)VIL={on:false};VIL.on=false;document.body.classList.remove('vil');const v=document.getElementById('village');if(v)v.hidden=true}
function vAcctRender(){const b=document.getElementById('vAcct');if(!b)return;b.textContent=(typeof NICK!=='undefined'&&NICK)?NICK:(typeof USER!=='undefined'&&USER)?'Wybierz nick':'Zaloguj się'}
const BLD_INFO={
  karczma:{name:'Karczma',sub:'Gra w kości',title:'Karczma „Pod Wesołym Kubkiem”',tag:'Siadaj do stołu. Z kim grasz?'},
  bazar:{name:'Targ',sub:'Kupisz kości, plansze, stoły'},
  tablica:{name:'Tablica',sub:'Wieści, nagrody, zadania'},
  poczta:{name:'Zajazd',sub:'Znajomi i gra online',title:'Zajazd „Pod Wędrowcem”',tag:'Tu zjeżdżają gracze z całego królestwa. Zagraj ze znajomymi albo sprawdź, kto rządzi w rankingu.'},
  kronika:{name:'Ratusz',sub:'Turniej, osiągnięcia, statystyki',title:'Kronika w ratuszu',tag:'Tu zapisuje się każdą Twoją wygraną.'},
  kuznia:{name:'Kuźnia',sub:'Węgiel, żelazo, stal',title:'Kuźnia',tag:'Tu przerabiasz drewno i rudę.'},
  chata:{name:'Twoja chata',sub:'Skrzynia, konto, ustawienia',title:'Twoja chata',tag:'Tu trzymasz swoje kości, plansze i stoły. Tu też jest konto i ustawienia.'}
};
function openBuilding(b){
  if(b==='karczma'&&typeof tavOpen==='function'){tavOpen();return}
  if(b==='kronika'&&typeof halOpen==='function'){halOpen();return}
  if(b==='poczta'&&typeof innOpen==='function'){innOpen();return}
  if(b==='chata'&&typeof homOpen==='function'){homOpen();return}
  if(b==='kuznia'&&typeof kuzOpen==='function'){kuzOpen();return}
  openBuildingSheet(b)}
function openBuildingSheet(b){
  sfxUI&&sfxUI();
  if(b==='bazar'){if(typeof mktOpen==='function')mktOpen();else $('#shopBtn').click();return}
  if(b==='tablica'){if(typeof boardOpen==='function')boardOpen();else $('#questBtn').click();return}
  const sh=$('#start .sheet'),I=BLD_INFO[b];sh.dataset.b=b;sh.classList.remove('lf');$('#localForm').hidden=true;$('#modes').hidden=false;
  $('#bTitle').textContent=I.title;$('#bTag').textContent=I.tag;sh.scrollTop=0;$('#start').classList.add('show');
}
$('#bBack').addEventListener('click',()=>{$('#start').classList.remove('show')});
$('#kronProf').addEventListener('click',()=>{if(USER&&NICK)openProfile(USER.uid);else{$('#start').classList.remove('show');openBuildingSheet('chata')}});
$('#vAcct').addEventListener('click',()=>openBuildingSheet('chata'));
function vBadges(){
  if(!VIL.labels)return;
  const n=k=>{const e=$(k);return e&&!e.hidden?(+e.textContent||1):0};
  const q=typeof questCount==='function'?questCount():0,fr=n('#frBadge');
  const set=(b,c)=>{const el=VIL.labels[b];if(!el)return;const i=el.querySelector('i');i.hidden=!c;i.textContent=c;el.classList.toggle('hot',!!c)};
  set('tablica',q+(typeof heraldUnread==='function'&&heraldUnread()?1:0));set('poczta',fr);set('chata',(typeof USER!=='undefined'&&!USER)?0:0);
}
setInterval(()=>{if(VIL.on)vBadges()},2000);

function vInit(){
  const V=VIL;V.t0=performance.now();
  if(typeof PAINT!=='undefined'&&PAINT){vPaintInit();return}V.scene=new T.Scene();V.cam=new T.PerspectiveCamera(42,1,.1,260);const S3=V.scene;
  const hr=new Date().getHours(),TOD=hr>=21||hr<5?'night':(hr>=17||hr<8)?'dusk':'day';V.tod=TOD;
  const PAL={day:{top:'#3f7fd0',mid:'#9cc8ee',hor:'#e8f0e8',sun:'#fff2d8',sunI:1.9,hemiS:'#cfe4ff',hemiG:'#5a4a30',hemiI:.75,fog:'#cfe2f0',win:.25,winC:'#ffc070',exp:.72,sunPos:[-30,46,20]},
    dusk:{top:'#1e2a5a',mid:'#c06a5a',hor:'#ffb070',sun:'#ffb070',sunI:1.5,hemiS:'#ffb8a0',hemiG:'#3a2a20',hemiI:.55,fog:'#c88a70',win:1.4,winC:'#ffb050',exp:.68,sunPos:[-60,14,-20]},
    night:{top:'#03050f',mid:'#0e1638',hor:'#2a2e50',sun:'#9ab0ff',sunI:.45,hemiS:'#3a4a7a',hemiG:'#100c14',hemiI:.3,fog:'#101628',win:2.2,winC:'#ffa040',exp:.62,sunPos:[30,40,-30]}}[TOD];
  V.pal=PAL;
  // niebo
  const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color(PAL.top)},b:{value:new T.Color(PAL.mid)},c:{value:new T.Color(PAL.hor)},night:{value:TOD==='night'?1:0}},
    vertexShader:'varying vec3 vp;void main(){vp=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:'uniform vec3 a,b,c;uniform float night;varying vec3 vp;float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}void main(){float y=vp.y;vec3 col=y>0.25?mix(b,a,smoothstep(0.25,0.85,y)):mix(c,b,smoothstep(-0.02,0.25,y));if(night>0.5){vec3 q=floor(vp*260.0);float s=step(0.9975,h(q));col+=vec3(s)*smoothstep(0.1,0.5,y);}gl_FragColor=vec4(col,1.0);}'});
  const sky=new T.Mesh(new T.SphereGeometry(200,32,16),skyM);S3.add(sky);V.skyMesh=sky;
  S3.fog=new T.Fog(PAL.fog,TOD==='day'?26:20,TOD==='day'?70:60);
  // światło
  S3.add(new T.HemisphereLight(PAL.hemiS,PAL.hemiG,PAL.hemiI));
  const sun=new T.DirectionalLight(PAL.sun,PAL.sunI);sun.position.set(...PAL.sunPos);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:150});sun.position.multiplyScalar(.35);sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;S3.add(sun);V.sun=sun;
  if(TOD!=='day'){const sp=new T.Sprite(new T.SpriteMaterial({map:glowTex(),color:new T.Color(TOD==='night'?'#c8d4ff':'#ffb060'),transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending,opacity:TOD==='night'?.8:.9}));
    const d=new T.Vector3(...PAL.sunPos).normalize().multiplyScalar(170);sp.position.copy(d);sp.scale.set(TOD==='night'?22:60,TOD==='night'?22:60,1);S3.add(sp);
    if(TOD==='night'){const moon=new T.Mesh(new T.CircleGeometry(4,32),new T.MeshBasicMaterial({color:'#f2eedc',fog:false}));moon.position.copy(d.clone().multiplyScalar(.98));moon.lookAt(0,0,0);S3.add(moon)}}
  // tekstury
  const R=rng(77);
  const noiseC=(w,h,base,cols,n,sz)=>cvs(w,h,(g)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){g.fillStyle=cols[Math.floor(R()*cols.length)];g.globalAlpha=.25+R()*.5;const x=R()*w,y=R()*h,s=sz*(.4+R());g.fillRect(x,y,s,s*(.3+R()*1.6))}g.globalAlpha=1});
  const grassT=tex(noiseC(512,512,'#5d7f3a',['#6e9444','#4c6e2e','#7da04e','#557a34','#86a856'],9000,4),[26,26]);
  const dirtT=tex(noiseC(256,256,'#8a6a46',['#7a5a3a','#9a7a52','#6a4e32','#a8885e'],2600,4),[1,8]);
  const cobT=tex(cvs(512,512,(g,w,h)=>{g.fillStyle='#4a443c';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=26)for(let x=-20;x<w;x+=30){const cx=x+(y/26%2)*15+R()*5,cy=y+13+R()*4,rx=12+R()*3,ry=10+R()*2,l=48+R()*22;const gr=g.createRadialGradient(cx-4,cy-4,1,cx,cy,rx);gr.addColorStop(0,`hsl(35 12% ${l+10}%)`);gr.addColorStop(1,`hsl(30 10% ${l-12}%)`);g.fillStyle=gr;g.beginPath();g.ellipse(cx,cy,rx,ry,R()*.5,0,7);g.fill()}}),[5,5]);
  const stoneC=(base,seed)=>cvs(512,512,(g,w,h)=>{const r=rng(seed);g.fillStyle='#3a342e';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=42){let x=-(r()*40);while(x<w){const bw=50+r()*50,l=base+r()*14-7;g.fillStyle=`hsl(${30+r()*10} ${8+r()*8}% ${l}%)`;g.fillRect(x+2,y+2,bw-4,38);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(x+2,y+2,bw-4,5);g.fillStyle='rgba(0,0,0,.15)';g.fillRect(x+2,y+34,bw-4,6);x+=bw}}});
  const stoneT=tex(stoneC(58,3),[1,1]);
  const plasterC=(seed,beam)=>cvs(512,512,(g,w,h)=>{const r=rng(seed);g.fillStyle='#e8dcc2';g.fillRect(0,0,w,h);for(let i=0;i<4000;i++){g.fillStyle=r()<.5?'rgba(120,100,70,.06)':'rgba(255,255,255,.08)';g.fillRect(r()*w,r()*h,3+r()*8,2+r()*6)}
    if(beam){g.fillStyle=beam;const B=34;g.fillRect(0,0,w,B);g.fillRect(0,h-B,w,B);g.fillRect(0,0,B,h);g.fillRect(w-B,0,B,h);g.fillRect(0,h/2-B/2,w,B);
      g.lineWidth=B*.8;g.strokeStyle=beam;g.beginPath();g.moveTo(B,h/2);g.lineTo(w/2-B,B);g.moveTo(w-B,h/2);g.lineTo(w/2+B,B);g.stroke();g.fillRect(w/2-B/2,0,B,h);
      for(let i=0;i<500;i++){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(r()*w,r()*h,1+r()*20,1)}}
    const gr=g.createLinearGradient(0,h*.75,0,h);gr.addColorStop(0,'rgba(60,40,20,0)');gr.addColorStop(1,'rgba(60,40,20,.25)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const plasterBeamT=tex(plasterC(5,'#4a2e1a'));
  const shingleC=(hue,sat,lit,seed)=>cvs(512,512,(g,w,h)=>{const r=rng(seed);g.fillStyle=`hsl(${hue} ${sat}% ${lit-14}%)`;g.fillRect(0,0,w,h);const rh=32,tw=40;for(let y=0;y<h+rh;y+=rh){const off=(y/rh%2)*tw/2;for(let x=-tw;x<w+tw;x+=tw){const l=lit+r()*12-6;const gr=g.createLinearGradient(0,y,0,y+rh);gr.addColorStop(0,`hsl(${hue} ${sat}% ${l+6}%)`);gr.addColorStop(1,`hsl(${hue} ${sat}% ${l-8}%)`);g.fillStyle=gr;g.beginPath();g.moveTo(x+off+2,y);g.lineTo(x+off+tw-2,y);g.lineTo(x+off+tw-2,y+rh-8);g.quadraticCurveTo(x+off+tw/2,y+rh+4,x+off+2,y+rh-8);g.fill();g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+off,y,2,rh)}}});
  const thatchC=seed=>cvs(512,512,(g,w,h)=>{const r=rng(seed);g.fillStyle='#8a6a32';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const l=40+r()*30;g.strokeStyle=`hsl(${38+r()*8} ${45+r()*15}% ${l}%)`;g.globalAlpha=.6;g.lineWidth=1+r()*1.5;const x=r()*w,y=r()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*6,y+14+r()*20);g.stroke()}g.globalAlpha=1;for(let y=0;y<h;y+=64){g.fillStyle='rgba(40,25,10,.35)';g.fillRect(0,y,w,4)}});
  const roofRed=tex(shingleC(10,45,38,1)),roofSlate=tex(shingleC(215,14,40,2)),roofThatch=tex(thatchC(4)),roofBrown=tex(shingleC(24,40,32,6));
  const woodPl=tex(woodTex(512,512,{planks:5,h:27,s:40,l:30,lv:9,seed:21,knots:true,gap:2.6,lw:1.4,blot:6,scratch:10,seam:4}));
  const woodDark=tex(woodTex(512,512,{planks:5,h:24,s:36,l:18,lv:6,seed:23,knots:true,gap:2.4,lw:1.2,blot:4,scratch:6,seam:3}));
  const M=(o)=>new T.MeshStandardMaterial(Object.assign({roughness:.9,metalness:0},o));
  const rep=(t,x,y)=>{const c=t.clone();c.needsUpdate=true;c.wrapS=c.wrapT=T.RepeatWrapping;c.repeat.set(x,y);return c};
  const sh=(m)=>{m.castShadow=true;m.receiveShadow=true;return m};
  const P=(m,x,y,z,ry=0)=>{m.position.set(x,y,z);m.rotation.y=ry;return m};
  V.bld={};V.clickables=[];V.lights=[];V.smoke=[];V.chimneys=[];
  V.pending2=(typeof KCD!=='undefined'&&KCD?(kcdLoad.total=22+Object.keys(KPROPS.mats).length*2+Object.values(KPROPS.mats).filter(m=>m.n).length+1,kcdLoad()).then(K=>kcdBuild(K,PAL,TOD,R)):vLoad().then(G=>vBuild(G,PAL,TOD,R,M))).then(()=>{V.loaded=true;vLabelsBuild();vResize()}).catch(e=>{console.error('wioska',e)});
  V.ray=new T.Raycaster();V.yaw=0;V.yawT=0;V.zoom=0;V.ready=true;
  V.S3=S3;vResize();
}
const VMAN={"home_A_red":[0,1540,23100,29260,3033,0],"home_B_red":[35328,2305,69904,79124,4179,0],"home_A_blue":[87484,1540,110584,116744,3033,0],"home_B_blue":[122812,2305,157388,166608,4179,0],"home_A_yellow":[174968,1540,198068,204228,3033,0],"home_B_yellow":[210296,2305,244872,254092,4179,0],"home_A_green":[262452,1540,285552,291712,3033,0],"home_B_green":[297780,2305,332356,341576,4179,0],"tavern_red":[349936,4778,421608,440720,8976,0],"market_blue":[458672,4169,521208,537884,9375,0],"market_yellow":[556636,4169,619172,635848,9375,0],"well_blue":[654600,1187,672408,677156,2178,0],"church_blue":[681512,2504,719072,729088,4803,0],"tower_base_red":[738696,2265,772672,781732,4614,0],"tower_A_red":[790960,861,803876,807320,1800,0],"windmill_yellow":[810920,695,821348,824128,1080,0],"blacksmith_green":[826288,3393,877184,890756,7230,0],"watermill_blue":[905216,892,918596,922164,1824,0],"lumbermill_green":[925812,516,933552,935616,900,0],"dirt":[937416,200,940416,941216,480,0],"grain":[942176,383,947924,949456,690,0],"fence_wood_straight":[950836,430,957288,959008,636,0],"fence_wood_straight_gate":[960280,180,962980,963700,324,0],"stage_A":[964348,1159,981736,986372,2352,0],"trees_A_large":[991076,1620,1015376,1021856,2592,0],"trees_A_medium":[1027040,900,1040540,1044140,1440,0],"trees_A_small":[1047020,810,1059172,1062412,1296,0],"trees_B_large":[1065004,1335,1085032,1090372,4620,0],"trees_B_medium":[1099612,953,1113908,1117720,3300,0],"trees_B_small":[1124320,569,1132856,1135132,1980,0],"tree_single_A":[1139092,95,1140520,1140900,150,0],"tree_single_B":[1141200,189,1144036,1144792,660,0],"hills_A_trees":[1146112,873,1159208,1162700,1554,0],"hills_B":[1165808,372,1171388,1172876,678,0],"hills_C_trees":[1174232,1115,1190960,1195420,1848,0],"mountain_A_grass_trees":[1199116,766,1210608,1213672,1404,0],"mountain_B_grass":[1216480,422,1222812,1224500,864,0],"mountain_C_grass_trees":[1226228,1214,1244440,1249296,2250,0],"mountain_A":[1253796,216,1257036,1257900,360,0],"rock_single_A":[1258620,35,1259148,1259288,54,0],"rock_single_B":[1259396,46,1260088,1260272,78,0],"rock_single_C":[1260428,61,1261344,1261588,120,0],"cloud_big":[1261828,338,1266900,1268252,2016,0],"cloud_small":[1272284,185,1275060,1275800,1098,0],"waterlily_A":[1277996,69,1279032,1279308,204,0],"waterplant_A":[1279716,81,1280932,1281256,198,0],"barrel":[1281652,441,1288268,1290032,720,0],"crate_A_big":[1291472,194,1294384,1295160,396,0],"crate_B_small":[1295952,194,1298864,1299640,396,0],"sack":[1300432,84,1301692,1302028,276,0],"wheelbarrow":[1302580,520,1310380,1312460,1188,0],"bucket_water":[1314836,194,1317748,1318524,384,0],"tent":[1319292,176,1321932,1322636,258,0],"resource_lumber":[1323152,330,1328104,1329424,660,0],"flag_red":[1330744,68,1331764,1332036,144,0],"flag_blue":[1332324,68,1333344,1333616,144,0],"crate_open":[1333904,328,1338824,1340136,780,0],"pallet":[1341696,144,1343856,1344432,216,0],"crate_long_A":[1344864,346,1350056,1351440,1566,0],"resource_stone":[1354572,320,1359372,1360652,660,0],"hex_grass":[1361972,70,1363024,1363304,108,0],"hex_water":[1363520,42,1364152,1364320,72,0],"hex_road_A":[1364464,105,1366040,1366460,174,0],"hex_road_B":[1366808,175,1369436,1370136,354,0],"hex_road_C":[1370844,183,1373592,1374324,372,0],"hex_road_D":[1375068,227,1378476,1379384,480,0],"hex_road_E":[1380344,203,1383392,1384204,408,0],"hex_road_F":[1385020,203,1388068,1388880,408,0],"hex_road_G":[1389696,219,1392984,1393860,444,0],"hex_road_H":[1394748,278,1398920,1400032,570,0],"hex_road_I":[1401172,275,1405300,1406400,570,0],"hex_road_J":[1407540,242,1411172,1412140,498,0],"hex_road_K":[1413136,315,1417864,1419124,660,0],"hex_road_L":[1420444,372,1426024,1427512,792,0],"hex_road_M":[1429096,132,1431076,1431604,282,0]};
function vLoad(){
  if(vLoad.p)return vLoad.p;
  const bin=fetch('v/vill.bin').then(r=>{if(!r.ok)throw new Error('vill.bin '+r.status);return r.arrayBuffer()});
  const img=new Promise((res,rej)=>{const t=new T.TextureLoader().load('v/vill.png',res,undefined,rej)});
  return vLoad.p=Promise.all([bin,img]).then(([buf,tx])=>{tx.flipY=false;tx.encoding=T.sRGBEncoding;tx.anisotropy=Math.min(8,maxAniso);tx.needsUpdate=true;
    const mat=new T.MeshStandardMaterial({map:tx,roughness:.82,metalness:0});const G={mat,geo:{}};
    for(const [n,[o,nv,o2,o3,ni,big]] of Object.entries(VMAN)){const g=new T.BufferGeometry();
      g.setAttribute('position',new T.BufferAttribute(new Float32Array(buf,o,nv*3),3));
      g.setAttribute('normal',new T.BufferAttribute(new Int8Array(buf,o+nv*12,nv*3),3,true));
      g.setAttribute('uv',new T.BufferAttribute(new Uint16Array(buf,o2,nv*2),2,true));
      g.setIndex(new T.BufferAttribute(big?new Uint32Array(buf,o3,ni):new Uint16Array(buf,o3,ni),1));G.geo[n]=g}
    return G});
}
const HX=(q,r)=>[2*q+r,1.7320508*r];
const hdist=(q,r)=>(Math.abs(q)+Math.abs(r)+Math.abs(q+r))/2;
function vBuild(G,PAL,TOD,R,Mf){
  const V=VIL,S3=V.scene;const occ=new Set();const key=(q,r)=>q+','+r;
  const mk=(n,x,y,z,ry=0,s=1)=>{const m=new T.Mesh(G.geo[n],G.mat);m.position.set(x,y,z);m.rotation.y=ry;m.scale.setScalar(s);m.castShadow=true;m.receiveShadow=true;S3.add(m);return m};
  const at=(n,q,r,ry=0,s=1,dx=0,dz=0)=>{const [x,z]=HX(q,r);return mk(n,x+dx,0,z+dz,ry,s)};
  const ROT=k=>k*Math.PI/3;
  // teren: wyspa z heksów
  const RAD=7,SEA=11;const gi=[],wi=[];
  for(let q=-SEA;q<=SEA;q++)for(let r=-SEA;r<=SEA;r++){const d=hdist(q,r);if(d>SEA)continue;(d<=RAD||(d===RAD+1&&R()<.5)?gi:wi).push([q,r])}
  const inst=(n,list,y=0)=>{const im=new T.InstancedMesh(G.geo[n],G.mat,list.length);const m4=new T.Matrix4();list.forEach(([q,r],i)=>{const [x,z]=HX(q,r);m4.makeTranslation(x,y,z);im.setMatrixAt(i,m4)});im.receiveShadow=true;S3.add(im);return im};
  inst('hex_grass',gi);inst('hex_water',wi);
  const sea=new T.Mesh(new T.CircleGeometry(120,48),new T.MeshStandardMaterial({color:'#3f8fb0',roughness:.6}));sea.rotation.x=-Math.PI/2;sea.position.y=-.21;S3.add(sea);
  gi.forEach(([q,r])=>{});
  // rynek: plac z ziemi
  const plaza=[[0,0]];plaza.forEach(([q,r])=>{at('dirt',q,r,0,1);occ.add(key(q,r))});for(const [q,r] of [[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1],[1,-2],[-1,2],[-1,3],[-2,4],[-2,5]])occ.add(key(q,r));
  const SB=1.35,B=(k,n,q,r,rot,lh)=>{lh*=SB;const m=at(n,q,r,ROT(rot),SB);occ.add(key(q,r));const g=new T.Group();g.add(m);S3.add(g);m.userData.b=k;const [x,z]=HX(q,r);V.bld[k]={g,anchor:new T.Vector3(x,lh,z),meshes:[m]};return m};
  B('karczma','tavern_red',2,-3,0,1.75);
  B('kronika','church_blue',0,-2,1,1.95);
  B('chata','home_A_green',2,-2,-1,1.05);
  B('bazar','market_yellow',-2,2,1,1.05);
  {const m=B('poczta','tower_base_red',0,2,-1,2.35);const t=at('tower_A_red',0,2,ROT(-1),SB);t.userData.b='poczta';V.bld.poczta.meshes.push(t)}
  {const m=B('tablica','well_blue',0,0,0,.95);
    const nb=new T.Group();const wd=new T.MeshStandardMaterial({color:'#8a5a32',roughness:.9});const pap=new T.MeshStandardMaterial({color:'#f4e8c8',roughness:.9});
    for(const s of [-1,1]){const l=new T.Mesh(new T.BoxGeometry(.06,.9,.06),wd);l.position.set(s*.32,.45,0);l.castShadow=true;nb.add(l)}
    const bd=new T.Mesh(new T.BoxGeometry(.72,.46,.04),wd);bd.position.y=.68;bd.castShadow=true;nb.add(bd);
    for(let i=0;i<5;i++){const n=new T.Mesh(new T.PlaneGeometry(.13,.17),pap);n.position.set(-.24+i*.12,.68+((i%2)?.08:-.07),.025);n.rotation.z=(i-2)*.08;nb.add(n)}
    const rf=new T.Mesh(new T.BoxGeometry(.86,.04,.22),new T.MeshStandardMaterial({color:'#4a6aa8',roughness:.8}));rf.position.set(0,.95,.03);rf.rotation.x=.25;nb.add(rf);
    nb.scale.setScalar(SB);nb.position.set(.8,0,.55);nb.rotation.y=-.6;S3.add(nb);nb.traverse(o=>{if(o.isMesh)o.userData.b='tablica'});V.bld.tablica.meshes.push(nb)}
  // domy i rzemiosło dookoła
  const homes=['home_A_red','home_B_blue','home_A_yellow','home_B_green','home_B_red','home_A_blue','home_B_yellow','home_A_green'];
  const deco=[['blacksmith_green',3,-3,-1],['windmill_yellow',-4,-1,1],['lumbermill_green',4,0,-2],['watermill_blue',-1,-4,0],
    [homes[0],-2,-1,1],[homes[1],0,-2,0],[homes[2],2,-2,0],[homes[3],-3,2,2],[homes[4],3,0,-2],[homes[5],2,1,-2],[homes[6],-3,0,1],[homes[7],-1,3,2],
    ['home_A_blue',0,3,3],['home_B_red',3,-1,-1],['home_A_yellow',-4,3,2],['home_B_green',1,-3,0],['grain',-5,2,0],['grain',-5,3,0],['grain',4,1,0],['stage_A',2,2,-2]];
  deco.forEach(([n,q,r,rot])=>{if(occ.has(key(q,r)))return;at(n,q,r,ROT(rot),n==='grain'?1:1.25);occ.add(key(q,r))});
  // drobiazgi na placu i przy domach
  const props=[['barrel',2.3,0,-4.3],['barrel',2.0,0,-4.1],['crate_A_big',-.3,0,-4.6],['sack',0,0,-4.4],['wheelbarrow',-3.2,0,2.4],['crate_B_small',-1,0,1.3],['crate_open',-3.5,0,4.4],['bucket_water',.55,0,-.4],['resource_lumber',3.3,0,2.6],['flag_red',1.3,0,-1.0],['tent',-2.4,0,-.6],['pallet',2.9,0,.4],['crate_long_A',-3.8,0,3.0]];
  props.forEach(([n,x,y,z],i)=>{const m=mk(n,x,0,z,R()*6,1.25);});
  // płoty przy drodze
  for(const [x,z,ry] of [[-.6,5.6,.52],[1.4,5.5,-.52],[-1.6,7.4,.52],[.4,7.3,-.52]])mk('fence_wood_straight',x,0,z,ry+Math.PI/2);
  // las, wzgórza i góry na obrzeżach
  const nat=['trees_A_large','trees_A_medium','trees_B_large','trees_B_medium','trees_A_small','trees_B_small','tree_single_A','tree_single_B'];
  gi.forEach(([q,r])=>{if(occ.has(key(q,r)))return;const d=hdist(q,r);const [x,z]=HX(q,r);
    if(d>=RAD-1){const k=R();if(z<-4&&k<.35){mk(['mountain_A_grass_trees','mountain_B_grass','mountain_C_grass_trees'][Math.floor(R()*3)],x,0,z,ROT(Math.floor(R()*6)));return}
      if(k<.55){mk(['hills_A_trees','hills_B','hills_C_trees'][Math.floor(R()*3)],x,0,z,ROT(Math.floor(R()*6)));return}
      mk(nat[Math.floor(R()*4)],x,0,z,ROT(Math.floor(R()*6)));return}
    if(d>=4&&R()<.55){mk(nat[Math.floor(R()*nat.length)],x,0,z,ROT(Math.floor(R()*6)));return}
    if(d>=3&&R()<.25)mk(['tree_single_A','tree_single_B','rock_single_A','rock_single_B'][Math.floor(R()*4)],x+(R()-.5)*.6,0,z+(R()-.5)*.6,R()*6)});
  wi.forEach(([q,r])=>{if(R()<.04){const [x,z]=HX(q,r);mk('waterlily_A',x,-.2,z,R()*6)}});
  // chmury
  V.clouds=[];for(let i=0;i<7;i++){const c=new T.Mesh(G.geo[i%2?'cloud_big':'cloud_small'],new T.MeshStandardMaterial({color:'#ffffff',roughness:1,transparent:true,opacity:TOD==='night'?.35:.92}));const a=R()*6.28,rr=10+R()*14;c.position.set(Math.cos(a)*rr,7+R()*3,Math.sin(a)*rr-4);c.scale.setScalar(1+R()*.8);S3.add(c);V.clouds.push({c,a,rr,sp:.01+R()*.015})}
  // latarnie i światła nocą
  const lantern=(x,z)=>{const g=new T.Group();const p=new T.Mesh(new T.CylinderGeometry(.03,.04,1.1,8),new T.MeshStandardMaterial({color:'#3a2e26',roughness:.6}));p.position.y=.55;p.castShadow=true;g.add(p);
    const l=new T.Mesh(new T.BoxGeometry(.13,.16,.13),new T.MeshStandardMaterial({color:'#2a1a10',emissive:new T.Color('#ffb050'),emissiveIntensity:TOD==='day'?.2:2}));l.position.y=1.16;g.add(l);
    if(TOD!=='day'){const L=new T.PointLight('#ffa850',TOD==='night'?1.6:.9,5,1.8);L.position.y=1.15;g.add(L);V.lights.push(L);const gl=new T.Sprite(new T.SpriteMaterial({map:glowTex(),color:'#ffb060',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.75}));gl.position.y=1.16;gl.scale.set(.8,.8,1);g.add(gl)}
    g.position.set(x,0,z);S3.add(g)};
  [[1.5,.8],[-1.5,.8],[1.4,-1.3],[-1.3,-1.2]].forEach(([x,z])=>lantern(x,z));
  if(TOD!=='day')for(const k of ['karczma','kronika','chata','bazar','poczta']){const a=V.bld[k].anchor;const L=new T.PointLight(PAL.winC,TOD==='night'?1.3:.7,4,1.6);L.position.set(a.x,.7,a.z+.9);S3.add(L);V.lights.push(L)}
  // dym z komina karczmy
  const smM=()=>new T.SpriteMaterial({map:glowTex(),color:TOD==='night'?'#8a8a98':'#e0dcd4',transparent:true,depthWrite:false,opacity:0});
  for(const k of ['karczma','chata']){const a=V.bld[k].anchor;for(let i=0;i<6;i++){const sp=new T.Sprite(smM());S3.add(sp);V.smoke.push({sp,base:new T.Vector3(a.x+(k==='karczma'?.3:.2),a.y-.25,a.z-.2),ph:i/6})}}
}
function glowTex(){if(glowTex.t)return glowTex.t;const c=cvs(128,128,(g)=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.3,'rgba(255,255,255,.4)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)});glowTex.t=new T.CanvasTexture(c);return glowTex.t}
function vLabelsBuild(){
  if(!VIL.loaded)return;const box=$('#vLabels');box.innerHTML='';VIL.labels={};
  for(const k of Object.keys(VIL.bld)){const I=BLD_INFO[k],b=document.createElement('button');b.type='button';b.className='vl';b.innerHTML=`<b>${I.name}<i hidden></i></b><small>${I.sub}</small>`;b.onclick=()=>vTap(k);box.appendChild(b);VIL.labels[k]=b}
  vBadges();
}
/* kamera: dopasowanie wioski do ekranu (pion i poziom) */
var V_FIT=[[-3.2,0,-6],[3.2,0,-6],[-3.2,0,4.4],[3.2,0,4.4],[1,3.2,-5.2]];if(typeof KCD!=='undefined'&&KCD)V_FIT=[[-13.5,0,-14.5],[13.5,0,-14.5],[-12.5,0,9],[12.5,0,9],[0,8,-12]];
function vResize(){
  if(!VIL.ready||VIL.paint)return;const W=innerWidth,H=innerHeight,c=VIL.cam;c.aspect=W/H;c.updateProjectionMatrix();
  const kc=typeof KCD!=='undefined'&&KCD,top=96,bot=50,dir=kc?new T.Vector3(0,.84,.54).normalize():new T.Vector3(0,.8,.6).normalize(),tgt=kc?new T.Vector3(0,.5,-1.5):new T.Vector3(0,.4,-.5);VIL.tgt=tgt;VIL.dir=dir;
  let lo=3,hi=140;for(let i=0;i<30;i++){const m=(lo+hi)/2;c.position.copy(tgt).addScaledVector(dir,m);c.lookAt(tgt);c.updateMatrixWorld();c.clearViewOffset();let ok=true;for(const p of V_FIT){const v=new T.Vector3(...p).project(c),x=(v.x+1)/2*W,y=(1-v.y)/2*H;if(x<6||x>W-6||y<top||y>H-bot){ok=false;break}}if(ok)hi=m;else lo=m}
  VIL.dist=hi;if(VIL.kcd&&VIL.scene.fog){VIL.scene.fog.near=hi*.95;VIL.scene.fog.far=hi*.95+(VIL.tod==='night'?110:130)}c.position.copy(tgt).addScaledVector(dir,hi);c.lookAt(tgt);c.updateMatrixWorld();c.clearViewOffset();
  {let y0=1e9,y1=-1e9;for(const p of V_FIT){const v=new T.Vector3(...p).project(c),y=(1-v.y)/2*H;y0=Math.min(y0,y);y1=Math.max(y1,y)}c.setViewOffset(W,H,0,(y0+y1)/2-(top+H-bot)/2,W,H)}
}
function vTap(k){
  if(VIL.paint){const b=VIL.labels&&VIL.labels[k];if(b){b.classList.add('press');setTimeout(()=>b.classList.remove('press'),300)}setTimeout(()=>openBuilding(k),160);return}
  if(VIL.busy)return;VIL.busy=true;VIL.focus=k;VIL.zoomT=1;
  setTimeout(()=>{openBuilding(k);VIL.zoomT=0;VIL.busy=false;VIL.focus=null},420);
}
let vDown=null;
canvas.addEventListener('pointerdown',e=>{if(!VIL.on||!VIL.ready||VIL.paint)return;vDown={x:e.clientX,y:e.clientY,yaw:VIL.yawT,t:performance.now()}});
canvas.addEventListener('pointermove',e=>{if(!vDown||!VIL.on)return;const dx=e.clientX-vDown.x;if(Math.abs(dx)>8){VIL.yawT=Math.max(-.6,Math.min(.6,vDown.yaw-dx/innerWidth*1.6));vDown.drag=true}});
addEventListener('pointerup',e=>{if(!vDown||!VIL.on){vDown=null;return}const d=vDown;vDown=null;if(d.drag||performance.now()-d.t>600)return;
  const r=canvas.getBoundingClientRect(),n=new T.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);VIL.ray.setFromCamera(n,VIL.cam);
  const hits=VIL.ray.intersectObjects(VIL.S3.children,true);const h=hits.length&&hits[0].object.userData.b?hits[0]:hits.find((x,i)=>i<3&&x.object.userData.b);if(h)vTap(h.object.userData.b)});
addEventListener('resize',()=>setTimeout(()=>{if(!VIL.paint)vResize()},160));
function vLoadProg(){const el=document.getElementById('vLoadBar');if(!el)return;const tot=Math.max(1,(kcdLoad.total||36));el.style.width=Math.min(92,Math.round((kcdLoad.done||0)/tot*92))+'%'}
setTimeout(function fake(){const el=document.getElementById('vLoadBar');if(!el||VIL.shown)return;const w=parseFloat(el.style.width)||3;if(w<88)el.style.width=(w+2)+'%';setTimeout(fake,120)},120);
function vFrame(dt,t){
  const V=VIL,c=V.cam;
  if(!V.loaded||V.paint){if(!V.cleared){renderer.setClearColor(0x120b06,1);renderer.clear();V.cleared=V.loaded}}
  if(!V.loaded)return;
  if(!V.shown){V.shown=true;const l=document.getElementById('vLoad'),bar=document.getElementById('vLoadBar');if(bar)bar.style.width='100%';const wait=Math.max(700,1600-(performance.now()-(V.t0||0)));if(l){setTimeout(()=>{l.classList.add('hide');setTimeout(()=>l.remove(),700)},wait)}}
  if(V.paint)return;V.yaw+=(V.yawT-V.yaw)*(1-Math.exp(-dt*5));V.zoom+=((V.zoomT||0)-V.zoom)*(1-Math.exp(-dt*6));
  const sway=Math.sin(t*.15)*.04,yaw=V.yaw+sway,d=V.dist*(1-V.zoom*.18);
  const dir=V.dir.clone().applyAxisAngle(new T.Vector3(0,1,0),yaw);let tgt=V.tgt.clone();if(V.focus){tgt.lerp(V.bld[V.focus].anchor.clone().setY(1.5),V.zoom*.35)}
  c.position.copy(tgt).addScaledVector(dir,d);c.lookAt(tgt);c.updateMatrixWorld();
  const f=1+.08*Math.sin(t*9.1)+.05*Math.sin(t*17.3);V.lights.forEach((L,i)=>L.intensity=L.userData.b0?L.userData.b0*(1+.08*Math.sin(t*9+i)):(L.userData.b0=L.intensity));
  if(V.grassU)V.grassU.value=t;
  if(V.clouds)V.clouds.forEach(o=>{o.a+=o.sp*dt;o.c.position.x=Math.cos(o.a)*o.rr;o.c.position.z=Math.sin(o.a)*o.rr-4});
  const sk=V.kcd?2.8:1;V.smoke.forEach(s=>{const p=(t*.18+s.ph)%1;s.sp.position.set(s.base.x+(Math.sin(t*.7+s.ph*9)*.12*p+p*.25)*sk,s.base.y+p*1.4*sk,s.base.z);const sc=(.2+p*.8)*sk;s.sp.scale.set(sc,sc,1);s.sp.material.opacity=(1-p)*p*1.4*.55});
  if(V.flag){const pa=V.flag.geometry.attributes.position;if(!V.flag.userData.o)V.flag.userData.o=pa.array.slice();const o=V.flag.userData.o;for(let i=0;i<pa.count;i++){const x=o[i*3];pa.setZ(i,Math.sin(x*5-t*6)*.08*(x+.5))}pa.needsUpdate=true;V.flag.geometry.computeVertexNormals()}
  if(V.doves)V.doves.forEach((d,i)=>{const a=t*.6+d.ph,r=3.2+i*.6;d.b.position.set(6.5+1.4+Math.cos(a)*r,7.5+Math.sin(t*1.3+i)*.6,6-.3+Math.sin(a)*r);d.b.rotation.y=-a;const fl=Math.sin(t*14+i)*.8;d.b.userData['w-1'].rotation.z=fl;d.b.userData['w1'].rotation.z=-fl});
  if(V.focus&&V.bld[V.focus]){const s=1+V.zoom*.06;V.bld[V.focus].meshes.forEach(m=>{if(m.userData.s0==null)m.userData.s0=m.scale.x;m.scale.setScalar(m.userData.s0*s)});V.hl=V.focus}
  else if(V.hl){V.bld[V.hl].meshes.forEach(m=>{if(m.userData.s0!=null)m.scale.setScalar(m.userData.s0)});V.hl=null}
  // etykiety
  const W=innerWidth,H=innerHeight;if(V.labels)for(const [k,el] of Object.entries(V.labels)){const v=V.bld[k].anchor.clone().project(c);el.style.left=((v.x+1)/2*W)+'px';el.style.top=((1-v.y)/2*H)+'px';el.style.display=v.z<1?'':'none'}
  const pe=renderer.toneMappingExposure;renderer.toneMappingExposure=pe*V.pal.exp;renderer.render(V.scene,c);renderer.toneMappingExposure=pe;
}
vInit();if(VIL.pending&&VIL.on&&!VIL.paint){vResize();vBadges()}
