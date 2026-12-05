/* ================= KAMPANIA W 3D: sceny komiksu, portrety i makieta królestwa ================= */
const C3={r:null,cache:{},mats:{},tex:{}};
function c3R(w,h){
  if(!C3.r){C3.r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});C3.r.shadowMap.enabled=true;C3.r.shadowMap.type=T.PCFSoftShadowMap}
  C3.r.setPixelRatio(1);C3.r.setSize(w,h,false);return C3.r;
}
const GRAD3=(()=>{const t=new T.DataTexture(new Uint8Array([80,80,80,165,165,165,235,235,235,255,255,255]),4,1,T.LuminanceFormat);t.minFilter=t.magFilter=T.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;return t})();
const OUTM=new T.ShaderMaterial({uniforms:{t:{value:.016}},vertexShader:'uniform float t;void main(){vec3 p=position+normalize(normal)*t;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}',fragmentShader:'void main(){gl_FragColor=vec4(.07,.04,.025,1.0);}',side:T.BackSide});
function TM(c,o={}){const k=c+JSON.stringify(o);if(!C3.mats[k]){const m=new T.MeshToonMaterial(Object.assign({color:new T.Color(c),gradientMap:GRAD3},o));C3.mats[k]=m}return C3.mats[k]}
function BM(c){const k='b'+c;return C3.mats[k]||(C3.mats[k]=new T.MeshBasicMaterial({color:new T.Color(c)}))}
function M3(geo,mat,o={}){const m=new T.Mesh(geo,typeof mat==='string'?TM(mat):mat);m.castShadow=o.cast!==false;m.receiveShadow=o.recv!==false;
  if(o.out!==false){const ol=new T.Mesh(geo,OUTM);ol.castShadow=false;ol.receiveShadow=false;m.add(ol)}return m}
const at=(m,x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>{m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.set(sx,sy,sz);return m};
function c3Tex(key,fn){if(!C3.tex[key]){const c=fn();const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;C3.tex[key]=t}return C3.tex[key]}
const plankT=(seed,h,l)=>c3Tex('pl'+seed+h+l,()=>woodTex(512,512,{planks:6,h,s:38,l,lv:8,seed,knots:true,gap:3,lw:1.4,blot:6,scratch:10,seam:4}));
const stoneT=(c1,c2,seed)=>c3Tex('st'+c1+seed,()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),R=rng(seed);g.fillStyle=c2;g.fillRect(0,0,256,256);
  for(let y=0;y<256;y+=32){const off=(y/32)%2?24:0;for(let x=-48;x<256;x+=48){g.fillStyle=c1;g.globalAlpha=.75+R()*.25;g.fillRect(x+off+2,y+2,44,28)}}g.globalAlpha=1;return c});
function skyTex(stops){return c3Tex('sky'+stops.join(),()=>{const c=document.createElement('canvas');c.width=8;c.height=256;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);stops.forEach((s,i)=>gr.addColorStop(i/(stops.length-1),s));g.fillStyle=gr;g.fillRect(0,0,8,256);return c})}
function glowSprite(c,s,x,y,z,op=.7){const t=c3Tex('glow',()=>{const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return cv});
  const sp=new T.Sprite(new T.SpriteMaterial({map:t,color:new T.Color(c),transparent:true,opacity:op,depthWrite:false,blending:T.AdditiveBlending}));sp.position.set(x,y,z);sp.scale.set(s,s,1);return sp}
/* --- postać --- */
function char3(o){
  const g=new T.Group(),sk=o.skin||'#f2c6a0',coat=o.coat||'#6a4a2a',hc=o.hair||'#4a2e18',lc=o.legs||'#3a2a1c',slv=o.sleeve||coat,face=o.face||'calm';
  if(o.dress){g.add(at(M3(new T.CylinderGeometry(.24,.44,1.0,20),coat),0,.5,0));g.add(at(M3(new T.TorusGeometry(.43,.025,6,24),o.trim||'#d8b46a',{out:false}),0,.03,0,Math.PI/2))}
  else for(const sx of [-.1,.1]){g.add(at(M3(new T.CylinderGeometry(.075,.062,.78,10),lc),sx,.42,0));g.add(at(M3(new T.BoxGeometry(.15,.11,.27),'#2a1a0e'),sx,.055,.04))}
  g.add(at(M3(new T.CylinderGeometry(.23,o.dress?.26:.31,.72,18),coat),0,1.08,0));
  g.add(at(M3(new T.SphereGeometry(.235,18,10,0,Math.PI*2,0,Math.PI/2),coat),0,1.43,0,0,0,0,1,.5,.85));
  if(o.cloak){g.add(at(M3(new T.CylinderGeometry(.27,.46,1.05,18,1,true,Math.PI*.55,Math.PI*.9),new T.MeshToonMaterial({color:new T.Color(o.cloak),gradientMap:GRAD3,side:T.DoubleSide})),0,.98,-.02))}
  if(!o.dress){g.add(at(M3(new T.TorusGeometry(.285,.032,6,22),o.belt||'#2a1a0c',{out:false}),0,.84,0,Math.PI/2));g.add(at(M3(new T.BoxGeometry(.08,.07,.04),'#e0b84a'),0,.84,.29))}
  else g.add(at(M3(new T.TorusGeometry(.245,.022,6,22),o.trim||'#d8b46a',{out:false}),0,1.12,0,Math.PI/2));
  g.add(at(M3(new T.CylinderGeometry(.065,.07,.12,10),sk),0,1.52,0));
  const head=new T.Group();head.position.set(0,1.69,0);g.add(head);
  head.add(at(M3(new T.SphereGeometry(.17,22,16),sk),0,0,0,0,0,0,1,1.07,1));
  head.add(at(M3(new T.SphereGeometry(.035,10,8),sk),0,-.01,.165,0,0,0,1,1.2,1.1));
  for(const sx of [-1,1])head.add(at(M3(new T.SphereGeometry(.04,8,6),sk),sx*.168,0,0,0,0,0,.6,1,1));
  const ew=face==='shock'?.03:.024;
  for(const sx of [-1,1]){head.add(at(new T.Mesh(new T.SphereGeometry(ew*1.5,10,8),BM('#fffaf0')),sx*.06,.035,.148,0,0,0,1,1,.5));head.add(at(new T.Mesh(new T.SphereGeometry(ew,10,8),BM('#1a0f08')),sx*.06,.033,.158));
    const bz={calm:0,happy:-.25,angry:.45,sly:sx>0?-.35:.2,sad:-.45,shock:-.15}[face]*sx;
    head.add(at(new T.Mesh(new T.BoxGeometry(.075,.016,.02),BM(o.brow||hc)),sx*.062,.088+(face==='shock'?.02:0),.152,0,0,bz))}
  const mouth=face==='shock'?at(new T.Mesh(new T.SphereGeometry(.025,10,8),BM('#3a1010')),0,-.075,.15,0,0,0,1,1.3,.5)
    :at(new T.Mesh(new T.TorusGeometry(.04,.009,6,12,Math.PI*({happy:1,sly:.7,calm:.0001,angry:.7,sad:.8}[face]||.6)),BM('#5a2018')),face==='sly'?.01:0,face==='happy'?-.06:-.085,.155,0,0,face==='happy'?Math.PI:face==='sly'?Math.PI*1.1:0);
  if(face==='calm')head.add(at(new T.Mesh(new T.BoxGeometry(.06,.01,.01),BM('#5a2018')),0,-.08,.157));else head.add(mouth);
  if(o.cheeks)for(const sx of [-1,1])head.add(at(new T.Mesh(new T.SphereGeometry(.028,8,6),new T.MeshBasicMaterial({color:new T.Color('#ff8a7a'),transparent:true,opacity:.45})),sx*.1,-.035,.135,0,0,0,1,.7,.4));
  if(o.scar)head.add(at(new T.Mesh(new T.BoxGeometry(.012,.09,.01),BM('#9a3a2a')),.1,.03,.145,0,0,.25));
  const hairOn=!['hood','helm','veil','devil'].includes(o.hat);
  if(hairOn&&o.hat!=='tonsure'&&!o.bald){head.add(at(M3(new T.SphereGeometry(.18,20,12,0,Math.PI*2,0,Math.PI*.55),hc),0,.01,-.015,-.25));}
  if(o.hat==='tonsure')head.add(at(M3(new T.TorusGeometry(.15,.045,8,20),hc),0,.05,-.01,Math.PI/2+.15));
  if(o.beard){const long=o.beard==='long';head.add(at(M3(new T.SphereGeometry(.15,16,12,0,Math.PI*2,Math.PI*.42,Math.PI*.58),o.beardC||hc),0,long?-.04:-.02,.03,0,0,0,1.02,long?1.6:1.05,.95));
    head.add(at(M3(new T.TorusGeometry(.04,.016,6,10,Math.PI),o.beardC||hc,{out:false}),0,-.05,.158,0,0,Math.PI))}
  if(o.goatee){head.add(at(M3(new T.ConeGeometry(.04,.12,8),hc),0,-.17,.11,Math.PI,0,0));head.add(at(M3(new T.TorusGeometry(.045,.012,6,10,Math.PI),hc,{out:false}),0,-.055,.158,0,0,Math.PI))}
  const hat=o.hat,hcol=o.hatC;
  if(hat==='straw'){head.add(at(M3(new T.CylinderGeometry(.34,.36,.025,24),'#dcc070'),0,.12,0,-.12));head.add(at(M3(new T.CylinderGeometry(.13,.17,.17,18),'#e6cc7a'),0,.2,0,-.12));head.add(at(M3(new T.CylinderGeometry(.171,.171,.04,18,1,true),'#9a3a22',{out:false}),0,.14,-.005,-.12))}
  if(hat==='cap'){head.add(at(M3(new T.SphereGeometry(.2,18,10),hcol||'#9a2a22'),.02,.12,-.02,-.2,0,-.18,1,.42,1));head.add(at(M3(new T.ConeGeometry(.02,.24,6),'#f0e8d8'),.13,.24,-.04,0,0,-.7))}
  if(hat==='hood'||hat==='devil'){const c=hat==='devil'?'#1e1416':(hcol||coat);
    head.add(at(M3(new T.SphereGeometry(.215,20,14,Math.PI*.78,Math.PI*1.44),new T.MeshToonMaterial({color:new T.Color(c),gradientMap:GRAD3,side:T.DoubleSide})),0,.02,-.01,0,0,0,1,1.08,1.05));
    head.add(at(M3(new T.ConeGeometry(.1,.22,10),c),0,.12,-.2,-1.0));
    if(hat==='devil'){for(const sx of [-1,1])head.add(at(M3(new T.ConeGeometry(.035,.16,8),'#b02020'),sx*.11,.25,0,0,0,-sx*.4));head.children.filter(m=>m.geometry&&m.geometry.type==='SphereGeometry'&&m.position.z>.14).forEach(m=>{})}}
  if(hat==='helm'){head.add(at(M3(new T.SphereGeometry(.2,20,12,0,Math.PI*2,0,Math.PI/2),'#9a9aa6',{}),0,.04,0));head.add(at(M3(new T.CylinderGeometry(.31,.31,.02,24),'#b0b0ba'),0,.05,0))}
  if(hat==='veil'){head.add(at(M3(new T.CylinderGeometry(.185,.3,.55,22,1,true,Math.PI*.2,Math.PI*1.6),new T.MeshToonMaterial({color:new T.Color(hcol||'#f0e8d8'),gradientMap:GRAD3,side:T.DoubleSide})),0,-.08,-.01));
    head.add(at(M3(new T.SphereGeometry(.185,20,12,0,Math.PI*2,0,Math.PI/2),hcol||'#f0e8d8'),0,.03,-.005));
    const cr=new T.Group();cr.position.set(0,.17,0);head.add(cr);cr.add(M3(new T.CylinderGeometry(.13,.13,.06,18,1,true),new T.MeshToonMaterial({color:new T.Color('#e0b84a'),gradientMap:GRAD3,side:T.DoubleSide})));
    for(let i=0;i<6;i++){const a=i/6*Math.PI*2;cr.add(at(M3(new T.ConeGeometry(.025,.07,6),'#e0b84a',{out:false}),Math.sin(a)*.13,.06,Math.cos(a)*.13))}
    cr.add(at(new T.Mesh(new T.SphereGeometry(.022,8,6),BM('#c02030')),0,0,.13))}
  if(o.patch)head.add(at(new T.Mesh(new T.SphereGeometry(.045,10,8),BM('#1a0f08')),.06,.035,.15,0,0,0,1,1,.4));
  // ręce
  const arm=(side,pose)=>{const sh=new T.Group();sh.position.set(side*.27,1.4,0);g.add(sh);
    sh.add(at(M3(new T.SphereGeometry(.07,10,8),slv),0,0,0));sh.add(at(M3(new T.CylinderGeometry(.06,.055,.32,10),slv),0,-.16,0));
    const el=new T.Group();el.position.set(0,-.32,0);sh.add(el);el.add(at(M3(new T.CylinderGeometry(.055,.05,.28,10),slv),0,-.14,0));
    const hand=new T.Group();hand.position.set(0,-.3,0);el.add(hand);hand.add(M3(new T.SphereGeometry(.058,10,8),sk));
    const P={down:[0,0,side*.12,0],up:[0,0,side*2.55,-.2],point:[-1.2,0,side*.25,-.3],hip:[0,0,side*.6,side*-.0],hold:[-.9,0,side*.15,-1.1],wave:[0,0,side*2.2,-.9]}[pose]||[0,0,side*.12,0];
    sh.rotation.set(P[0],P[1],P[2]);if(pose==='hip'){el.rotation.set(0,0,-side*1.6)}else el.rotation.set(P[3],0,0);return hand};
  const hl=arm(-1,o.armL||'down'),hr=arm(1,o.armR||'down');
  const prop=o.prop;
  if(prop==='mug'){const m=new T.Group();m.add(M3(new T.CylinderGeometry(.07,.065,.16,14),'#8a5a2e'));m.add(at(M3(new T.TorusGeometry(.045,.014,6,10),'#6a4020',{out:false}),.075,0,0));m.add(at(M3(new T.CylinderGeometry(.072,.072,.03,14),'#f6eedc'),0,.085,0));at(m,0,-.02,.08);(o.armR==='hold'||o.armR==='up'?hr:hl).add(m)}
  if(prop==='die'){const d=M3(new T.BoxGeometry(.12,.12,.12),'#fff6e0');for(const [x,y,z] of [[0,0,.061],[.061,.03,-.03],[.061,-.03,.03],[0,.061,0]])d.add(at(new T.Mesh(new T.SphereGeometry(.014,6,6),BM('#1a0f08')),x,y,z));at(d,0,-.08,.04,.4,.6,.2);hr.add(d);g.userData.die=d}
  if(prop==='staff'){hl.add(at(M3(new T.CylinderGeometry(.025,.03,1.7,8),'#7a5232'),0,.25,.05))}
  if(prop==='sword'){const s=new T.Group();s.add(at(M3(new T.BoxGeometry(.05,.85,.02),'#c8ccd6'),0,-.42,0));s.add(at(M3(new T.BoxGeometry(.24,.04,.05),'#5a4a3a'),0,.02,0));s.add(at(M3(new T.CylinderGeometry(.022,.022,.14,8),'#3a2a1a'),0,.1,0));at(s,.3,.88,.08,0,0,.15);g.add(s)}
  if(prop==='scroll'){const s=new T.Group();s.add(at(M3(new T.CylinderGeometry(.04,.04,.26,12),'#efe0b8'),0,0,0,0,0,Math.PI/2));s.add(at(new T.Mesh(new T.SphereGeometry(.03,8,6),BM('#a82222')),0,-.03,.03));at(s,0,-.05,.06);hr.add(s)}
  if(prop==='bag'){const b=M3(new T.SphereGeometry(.13,14,10),'#9a6a3a');b.scale.set(1,1.15,.9);b.position.set(0,-.12,.02);hl.add(b)}
  const s=(o.s||1);g.scale.set(s,s,s);g.rotation.y=o.flip?-.5:.5;if(o.turn!=null)g.rotation.y=o.turn;
  return g;
}
/* --- dekoracje --- */
const house3=(w,h,d,wall,roof,win)=>{const g=new T.Group();g.add(at(M3(new T.BoxGeometry(w,h,d),wall),0,h/2,0));
  const rr=d*.72,r=M3(new T.CylinderGeometry(rr,rr,w*1.1,3,1,false,Math.PI/2),roof);r.position.set(0,h+rr*.5,0);r.rotation.z=Math.PI/2;g.add(r);
  g.add(at(M3(new T.BoxGeometry(w*.2,h*.5,.03),'#5a3818'),0,h*.25,d/2+.01));
  if(win)for(const sx of [-1,1])g.add(at(new T.Mesh(new T.PlaneGeometry(w*.16,h*.22),BM(win)),sx*w*.3,h*.58,d/2+.02));
  return g};
const tree3=(h,c='#3e6a34')=>{const g=new T.Group();g.add(at(M3(new T.CylinderGeometry(.06*h,.09*h,.4*h,7),'#5a3a1e'),0,.2*h,0));for(let i=0;i<3;i++)g.add(at(M3(new T.ConeGeometry((.42-i*.1)*h,.5*h,9),c),0,(.45+i*.25)*h,0));return g};
const roundTree3=(h,c='#4a7a3a')=>{const g=new T.Group();g.add(at(M3(new T.CylinderGeometry(.05*h,.08*h,.5*h,7),'#5a3a1e'),0,.25*h,0));g.add(at(M3(new T.IcosahedronGeometry(.36*h,1),c),0,.7*h,0));return g};
const deadTree3=h=>{const g=new T.Group(),m='#2a2a30';g.add(at(M3(new T.CylinderGeometry(.03*h,.07*h,h,6),m),0,h/2,0));for(const [y,z,r] of [[.6,.7,1],[.75,-.6,1],[.85,.5,-1]])g.add(at(M3(new T.CylinderGeometry(.012*h,.03*h,.4*h,5),m),r*.1*h,y*h,0,0,0,z));return g};
const candle3=(x,y,z,lights,col='#ffb050',int=1.2)=>{const g=new T.Group();g.add(at(M3(new T.CylinderGeometry(.04,.045,.22,10),'#f4ecd8'),0,.11,0));g.add(at(new T.Mesh(new T.SphereGeometry(.025,8,6),BM('#ffd27a')),0,.25,0,0,0,0,1,1.8,1));g.add(glowSprite(col,.9,0,.26,0,.55));
  const L=new T.PointLight(col,int,4,2);L.position.set(0,.35,0);g.add(L);at(g,x,y,z);return g};
const mug3=(x,y,z)=>{const m=new T.Group();m.add(M3(new T.CylinderGeometry(.07,.065,.16,14),'#8a5a2e'));m.add(at(M3(new T.TorusGeometry(.045,.014,6,10),'#6a4020',{out:false}),.075,0,0));m.add(at(M3(new T.CylinderGeometry(.072,.072,.03,14),'#f6eedc'),0,.085,0));return at(m,x,y+.08,z)};
const die3=(x,y,z,r=0)=>{const d=M3(new T.BoxGeometry(.11,.11,.11),'#fff6e0');d.add(at(new T.Mesh(new T.SphereGeometry(.015,6,6),BM('#1a0f08')),0,.056,0));return at(d,x,y+.055,z,0,r,0)};
const barrel3=(x,z)=>{const g=new T.Group();g.add(at(M3(new T.CylinderGeometry(.3,.3,.8,14),'#7a4e28'),0,.4,0));g.add(at(M3(new T.SphereGeometry(.34,14,10),'#7a4e28'),0,.4,0,0,0,0,1,.95,1));for(const y of [.15,.65])g.add(at(M3(new T.TorusGeometry(.325,.02,6,18),'#3a3a40',{out:false}),0,y,0,Math.PI/2));return at(g,x,0,z)};
const star3=(c,r)=>{const s=new T.Shape();for(let i=0;i<24;i++){const a=i/24*Math.PI*2,rr=i%2?r*.45:r*(.8+.2*Math.sin(i*7));i?s.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):s.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}return new T.Mesh(new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:new T.Color(c),transparent:true,opacity:.92}))};
/* --- sceny --- */
function sceneSetup(key,sc,cam){
  const G=new T.Group();sc.add(G);const ext=['village','mill','cross','castle','night','homecoming'].includes(key);
  const sun=(c,i,x,y,z)=>{const d=new T.DirectionalLight(c,i);d.position.set(x,y,z);d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-6,right:6,top:6,bottom:-4,near:1,far:40});d.shadow.bias=-.0015;sc.add(d);return d};
  const room=(wallT,floorT,wallC,lightC,amb)=>{sc.background=new T.Color(wallC);
    G.add(at(M3(new T.PlaneGeometry(14,8),new T.MeshToonMaterial({map:floorT,color:new T.Color('#b08060'),gradientMap:GRAD3}),{out:false}),0,0,0,-Math.PI/2));
    const w=M3(new T.PlaneGeometry(14,6),new T.MeshToonMaterial({map:wallT,color:new T.Color('#ffffff'),gradientMap:GRAD3}),{out:false});at(w,0,3,-2.2);G.add(w);
    sc.add(new T.HemisphereLight(amb,'#3a2414',.85));sun(lightC,.7,3,6,4)};
  if(!ext){const pT=plankT(5,28,34);pT.repeat.set(3,2);
    if(key==='tavern'||key==='home'||key==='raven'){const wt=plankT(9,key==='raven'?20:26,key==='raven'?22:30);wt.repeat.set(4,1.5);room(wt,pT,'#2a1a10',key==='raven'?'#c8a0a0':'#ffd8a0',key==='raven'?'#7a6a8a':'#ffc890');
      for(const x of [-4,-1.3,1.3,4])G.add(at(M3(new T.BoxGeometry(.25,6,.25),'#4a2e18'),x,3,-2.05));G.add(at(M3(new T.BoxGeometry(14,.3,.3),'#3e2614'),0,2.9,-2));
      if(key==='home'){const win=new T.Group();win.add(new T.Mesh(new T.PlaneGeometry(1.1,.9),BM('#26385a')));win.add(at(new T.Mesh(new T.CircleGeometry(.1,16),BM('#f4f0d8')),.25,.2,.01));win.add(at(M3(new T.BoxGeometry(1.2,.06,.06),'#4a2e18'),0,0,.02));win.add(at(M3(new T.BoxGeometry(.06,1,.06),'#4a2e18'),0,0,.02));at(win,1.7,1.9,-2.15);G.add(win);
        const bed=new T.Group();bed.add(at(M3(new T.BoxGeometry(1.9,.45,1.1),'#7a4e28'),0,.22,0));bed.add(at(M3(new T.BoxGeometry(1.85,.18,1.05),'#a83a2a'),0,.52,0));bed.add(at(M3(new T.BoxGeometry(.5,.18,.8),'#efe6d4'),-.65,.66,0));bed.add(at(M3(new T.BoxGeometry(.1,.9,1.1),'#6a4020'),-.95,.45,0));at(bed,-2.2,0,-1);G.add(bed);G.add(candle3(2.6,.0,-1.6,1,'#ffb050',1.4))}
      else{G.add(barrel3(-3.3,-1.5));G.add(barrel3(3.4,-1.4));const sh=at(M3(new T.BoxGeometry(2.2,.08,.35),'#4a2e18'),2.4,2.1,-2.0);G.add(sh);for(let i=0;i<5;i++)G.add(at(M3(new T.CylinderGeometry(.06,.07,.3,8),['#2a5a3a','#6a2a2a','#3a3a6a'][i%3]),1.5+i*.42,2.3,-1.95));
        if(key==='raven'){const sh2=M3(new T.CircleGeometry(.45,6),'#5a2a2a');at(sh2,-2.4,2.2,-2.12);G.add(sh2);for(const z of [-.7,.7])G.add(at(M3(new T.BoxGeometry(.06,.9,.03),'#c8ccd6'),-2.4,2.2,-2.08,0,0,z));
          const rv=new T.Group();rv.add(at(M3(new T.SphereGeometry(.16,10,8),'#141418'),0,0,0,0,0,0,1.3,1,1));rv.add(at(M3(new T.SphereGeometry(.1,10,8),'#141418'),.18,.12,0));rv.add(at(M3(new T.ConeGeometry(.035,.14,6),'#3a3a3a'),.3,.1,0,0,0,-Math.PI/2));rv.add(at(new T.Mesh(new T.SphereGeometry(.018,6,6),BM('#ffd040')),.23,.15,.07));at(rv,0,3.18,-1.95,0,-.3,0);G.add(rv)}}}
    if(key==='abbey'){const st=stoneT('#8a8478','#5a564e',3);st.repeat.set(5,2);room(st,stoneT('#6a6458','#4a463e',4),'#2a2824','#d8d8e8','#a8b0c8');
      for(const x of [-3.6,0,3.6]){const a=new T.Group();a.add(at(new T.Mesh(new T.PlaneGeometry(1.6,2.4),BM('#1e1c1a')),0,1.2,0));a.add(at(new T.Mesh(new T.CircleGeometry(.8,20,0,Math.PI),BM('#1e1c1a')),0,2.4,0));a.add(at(M3(new T.TorusGeometry(.85,.12,8,20,Math.PI),'#9a9488'),0,2.4,.02));at(a,x,0,-2.15);G.add(a)}
      G.add(at(new T.Mesh(new T.PlaneGeometry(.6,1.2),BM('#8ab0e0')),0,1.8,-2.1));G.add(glowSprite('#8ab0ff',3,0,1.8,-1.9,.35))}
    if(key==='hall'||key==='devil'){const dv=key==='devil';const st=stoneT(dv?'#3a2222':'#8a6a5a',dv?'#1e1010':'#5a4038',dv?7:5);st.repeat.set(5,2);room(st,dv?stoneT('#2a1a1a','#140c0c',8):pT,dv?'#140808':'#2a1810',dv?'#ff6a4a':'#ffd8b0',dv?'#a04040':'#ffc8a0');
      if(!dv){for(const x of [-2.6,2.6]){const b=new T.Group();b.add(at(M3(new T.PlaneGeometry(.9,1.8),'#a82222'),0,0,0));b.add(at(new T.Mesh(new T.CircleGeometry(.2,5),BM('#e0b84a')),0,.2,.01));at(b,x,2.4,-2.12);G.add(b)}}
      else{const fp=new T.Group();fp.add(at(M3(new T.BoxGeometry(2,1.6,.5),'#2a1a1a'),0,.8,0));fp.add(at(new T.Mesh(new T.PlaneGeometry(1.3,.9),BM('#ff5a1a')),0,.55,.26));fp.add(glowSprite('#ff6a2a',3.5,0,.7,.4,.8));const L=new T.PointLight('#ff5a2a',2.2,7,1.6);L.position.set(0,.8,1);fp.add(L);at(fp,-3.4,0,-1.9);G.add(fp)}}
    // stół na pierwszym planie
    const tb=M3(new T.BoxGeometry(9,.12,1.1),new T.MeshToonMaterial({map:pT,color:new T.Color('#c08a5a'),gradientMap:GRAD3}));at(tb,0,.82,.95);G.add(tb);
    G.add(mug3(-1.3,.88,.9));G.add(mug3(1.5,.88,1.0));G.add(die3(-.25,.88,.85,.5));G.add(die3(.05,.88,1.0,1.1));G.add(die3(.35,.88,.82,.2));
    if(key!=='home')G.add(candle3(key==='devil'?1.85:-1.9,.88,.9,1,key==='devil'?'#ff7040':'#ffb050',1.3));
    cam.position.set(0,1.74,4.4);cam.lookAt(0,1.7,0);G.userData.w=3.5;
  }else{
    const P={village:{sky:['#5a8ad0','#f0a070','#ffd8a0'],fog:'#f0b890',sun:'#ffb070',gr:'#6a9a4a',hill:['#7aa058','#9ab8a0']},
      mill:{sky:['#6a9ae0','#f8d090','#fff0c8'],fog:'#f8e0b0',sun:'#ffd080',gr:'#d8b450',hill:['#c8a848','#a8b8a0']},
      cross:{sky:['#3a3a7a','#d86a5a','#ffb070'],fog:'#e8906a',sun:'#ff9a60',gr:'#5a7a3e',hill:['#4a6a3a','#8a7a90']},
      castle:{sky:['#3a6ac8','#8ab8e8','#d8ecf8'],fog:'#b8d0e8',sun:'#fff0d8',gr:'#6a9a4a',hill:['#5a8a44','#8aa8c0']},
      night:{sky:['#060818','#1a1a40','#3a2848'],fog:'#1a1a34',sun:'#8a9ae0',gr:'#1e2a22',hill:['#18241c','#24283a']},
      homecoming:{sky:['#7aa8e8','#ffd0a0','#fff2d8'],fog:'#ffe0c0',sun:'#ffd8a0',gr:'#6aa04a',hill:['#7ab058','#a8c0b0']}}[key];
    sc.background=skyTex(P.sky);sc.fog=new T.Fog(P.fog,10,34);
    sc.add(new T.HemisphereLight(P.sky[1],P.gr,key==='night'?.45:.7));sun(P.sun,key==='night'?.55:.9,-6,9,6);
    G.add(at(M3(new T.PlaneGeometry(80,60),P.gr,{out:false}),0,0,-10,-Math.PI/2));
    for(const [x,z,r,c] of [[-14,-22,9,1],[6,-26,12,1],[20,-20,8,1],[-6,-14,6,0],[12,-12,5,0]])G.add(at(M3(new T.SphereGeometry(r,20,12,0,Math.PI*2,0,Math.PI/2),P.hill[c],{out:false}),x,-r*.35,z,0,0,0,1.6,.5,1));
    if(key==='night'){G.add(at(new T.Mesh(new T.CircleGeometry(1.2,24),BM('#f4f0d8')),5,7.5,-20));G.add(glowSprite('#a8b8ff',9,5,7.5,-19.5,.5));
      const h=house3(3.6,2.2,2.4,'#3a2e2e','#241818','#ff5a2a');at(h,-1.4,0,-5.5,0,.25,0);G.add(h);G.add(glowSprite('#ff5a2a',2.2,-2.5,1.3,-4.2,.6));G.add(glowSprite('#ff5a2a',2.2,-.3,1.3,-4.1,.6));
      for(const [x,z,s] of [[-5,-3,2.6],[4.2,-3.5,2.2],[6,-7,3]])G.add(at(deadTree3(s),x,0,z));}
    if(key==='village'||key==='homecoming'){const big=key==='homecoming';G.add(at(new T.Mesh(new T.CircleGeometry(1.4,24),BM('#fff0c0')),-6,5.5,-24));G.add(glowSprite('#ffc070',14,-6,5.5,-23,.55));
      const h=house3(big?4.6:3.4,big?2.6:2,2.6,'#e2cfa4','#a8763a','#ffd27a');at(h,big?0:-1.6,0,-4.6,0,big?0:.3,0);G.add(h);
      if(!big){const h2=house3(2.4,1.6,2,'#d8c49a','#9a6a30','#ffd27a');at(h2,4.2,0,-8,0,-.4,0);G.add(h2)}
      const sign=new T.Group();sign.add(at(M3(new T.BoxGeometry(.06,.06,1),'#4a2e18'),0,0,0));sign.add(at(M3(new T.BoxGeometry(.8,.55,.05),'#efe0b8'),0,-.35,.4,0,Math.PI/2,0));at(sign,big?1.8:.2,1.9,big?-3.2:-3.2);G.add(sign);
      for(const [x,z,s] of [[-5.2,-3.6,2],[5.6,-4,2.6],[3,-12,3],[-8,-10,3]])G.add(at(roundTree3(s),x,0,z));
      for(let i=0;i<9;i++)G.add(at(M3(new T.BoxGeometry(.08,.6,.08),'#7a5a3a'),-4+i*.5,.3,-1.6));G.add(at(M3(new T.BoxGeometry(4.2,.06,.06),'#7a5a3a'),-2,.45,-1.6))}
    if(key==='mill'){G.add(glowSprite('#ffe0a0',12,-5,6,-24,.5));const m=new T.Group();m.add(at(M3(new T.CylinderGeometry(.9,1.3,3.4,10),'#e8dcc0'),0,1.7,0));m.add(at(M3(new T.ConeGeometry(1.15,1.2,10),'#9a5a30'),0,4,0));
      const bl=new T.Group();bl.position.set(0,3.1,1.1);for(let i=0;i<4;i++){const b=new T.Group();b.add(at(M3(new T.BoxGeometry(.12,2.3,.06),'#6a4a2a'),0,1.2,0));b.add(at(M3(new T.BoxGeometry(.6,1.8,.03),'#efe6d0'),.32,1.3,0));b.rotation.z=i*Math.PI/2+.3;bl.add(b)}m.add(bl);m.add(at(M3(new T.BoxGeometry(.6,1,.05),'#5a3818'),0,.5,1.12));at(m,1.6,0,-4.2);G.add(m);
      for(let i=0;i<40;i++)G.add(at(M3(new T.ConeGeometry(.08,.5,5),'#e8c860',{out:false}),-7+Math.random()*14,.25,-1.2-Math.random()*6))}
    if(key==='cross'){G.add(at(new T.Mesh(new T.CircleGeometry(1.8,24),BM('#ffc070')),-5,1.6,-22));G.add(glowSprite('#ff9050',16,-5,1.8,-21,.6));
      G.add(at(M3(new T.PlaneGeometry(2.4,40),'#c8a870',{out:false}),0,.01,-12,-Math.PI/2));G.add(at(M3(new T.PlaneGeometry(40,1.8),'#c8a870',{out:false}),0,.012,-5,-Math.PI/2));
      const sp=new T.Group();sp.add(at(M3(new T.CylinderGeometry(.08,.1,2.6,8),'#6a4a2a'),0,1.3,0));sp.add(at(M3(new T.BoxGeometry(1.3,.3,.06),'#c8a060'),.45,2.2,0,0,0,.08));sp.add(at(M3(new T.BoxGeometry(1.2,.28,.06),'#c8a060'),-.4,1.8,0,0,0,-.06));at(sp,2.6,0,-2.6,0,-.4,0);G.add(sp);
      for(const [x,z,s] of [[-4.6,-4,2.8],[-6,-8,3.2],[5.6,-8,3.4],[-3,-12,3]])G.add(at(tree3(s),x,0,z))}
    if(key==='castle'){const c=new T.Group(),sc2='#b8b0a0';c.add(at(M3(new T.BoxGeometry(6,3,2),sc2),0,1.5,0));
      for(const x of [-3.2,3.2]){c.add(at(M3(new T.CylinderGeometry(.9,.95,4.6,12),sc2),x,2.3,0));c.add(at(M3(new T.ConeGeometry(1.05,1.6,12),'#7a3a3a'),x,5.4,0));c.add(at(M3(new T.CylinderGeometry(.015,.015,1,4),'#3a2a1a',{out:false}),x,6.6,0));c.add(at(M3(new T.PlaneGeometry(.6,.35),new T.MeshToonMaterial({color:new T.Color('#c02828'),gradientMap:GRAD3,side:T.DoubleSide})),x+.3,6.9,0))}
      for(let i=0;i<9;i++)c.add(at(M3(new T.BoxGeometry(.4,.4,.3),sc2),-2.6+i*.65,3.2,.85));c.add(at(M3(new T.CylinderGeometry(.8,.8,.3,16,1,false,0,Math.PI),'#3a2414'),0,1.1,1.01,Math.PI/2,0,0));c.add(at(M3(new T.BoxGeometry(1.6,1.1,.1),'#3a2414'),0,.55,1.0));
      at(c,0,0,-7.5);G.add(c);for(const [x,z,s] of [[-6,-5,2.4],[6.5,-6,2.8]])G.add(at(tree3(s),x,0,z))}
    cam.position.set(0,1.76,4.8);cam.lookAt(0,1.68,0);G.userData.w=3.9;
  }
  return G;
}
function disposeTree(o){o.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material&&!Object.values(C3.mats).includes(m.material)&&m.material!==OUTM){if(m.material.map&&!Object.values(C3.tex).includes(m.material.map))m.material.map.dispose();m.material.dispose()}})}

function renderPanel3(p){
  const key=JSON.stringify(p);if(C3.cache[key])return C3.cache[key];
  const W=900,H=600,r=c3R(W,H),sc=new T.Scene(),cam=new T.PerspectiveCamera(32,W/H,.1,100);
  const G=sceneSetup(p.bg,sc,cam),wv=G.userData.w||3.6;
  const fl=new T.DirectionalLight('#fff4e0',.45);fl.position.copy(cam.position);fl.position.y+=1;sc.add(fl);
  (p.figs||[]).forEach(f=>{const c=char3(f);c.position.set((f.x-180)/360*wv*1.05,0,(f.z||0)+(f.s&&f.s<.85?-.8:0));sc.add(c)});
  if(p.fx==='burst'){const st=star3('#ffe070',.85);st.position.set(0,1.85,-.9);sc.add(st);const st2=star3('#ff9a30',.55);st2.position.set(0,1.85,-.85);sc.add(st2)}
  r.render(sc,cam);const url=r.domElement.toDataURL('image/jpeg',.9);disposeTree(sc);C3.cache[key]=url;return url;
}
function renderPortrait3(look,id){
  const key='pt'+id;if(C3.cache[key])return C3.cache[key];
  const W=240,H=300,r=c3R(W,H),sc=new T.Scene(),cam=new T.PerspectiveCamera(30,W/H,.1,50);
  sc.background=skyTex(['#4a3020','#2a1a10']);sc.add(new T.HemisphereLight('#ffe0c0','#2a1a10',.7));const d=new T.DirectionalLight('#ffe8c8',.9);d.position.set(2,3,4);sc.add(d);
  const c=char3(Object.assign({},look,{turn:.25,armR:look.armR==='up'?'down':look.armR}));sc.add(c);cam.position.set(.25,1.5,2.4);cam.lookAt(0,1.45,0);
  r.render(sc,cam);const url=r.domElement.toDataURL('image/jpeg',.9);disposeTree(sc);C3.cache[key]=url;return url;
}
/* --- makieta królestwa --- */
const MAP3=[[-1.9,3.5],[1.7,2.5],[-1.7,1.2],[1.9,.0],[-1.5,-1.3],[1.6,-2.6],[-.2,-3.8]];
function renderMap3(){
  if(C3.cache.map)return C3.cache.map;
  const W=720,H=900,r=c3R(W,H),sc=new T.Scene(),cam=new T.PerspectiveCamera(34,W/H,.1,100);
  sc.background=skyTex(['#1a2a40','#2a4a6a']);
  sc.add(new T.HemisphereLight('#d8e8ff','#3a3020',.75));const d=new T.DirectionalLight('#fff0d8',.95);d.position.set(-6,10,5);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:30});d.shadow.bias=-.001;sc.add(d);
  // morze i wyspa
  sc.add(at(M3(new T.PlaneGeometry(40,40),'#3a7ab0',{out:false}),0,-.05,0,-Math.PI/2));
  const land=new T.Shape();const pts=[];for(let i=0;i<40;i++){const a=i/40*Math.PI*2,rr=1+.08*Math.sin(a*3)+.06*Math.sin(a*7+1);pts.push([Math.cos(a)*3.9*rr,Math.sin(a)*5.4*rr])}
  pts.forEach(([x,y],i)=>i?land.lineTo(x,y):land.moveTo(x,y));
  const lg=new T.ExtrudeGeometry(land,{depth:.35,bevelEnabled:true,bevelThickness:.12,bevelSize:.15,bevelSegments:3});const lm=M3(lg,'#7aac58');at(lm,0,.3,0,Math.PI/2);lm.rotation.set(-Math.PI/2,0,0);lm.position.y=-.1;sc.add(lm);
  sc.add(at(M3(new T.CylinderGeometry(4.1,4.1,.01,40),'#e8d8a0',{out:false}),0,-.04,0,0,0,0,1,1,1.38));
  // rzeka
  const rv=new T.CatmullRomCurve3([[-4.2,0,-.6],[-2.6,0,-.2],[-.6,0,.6],[.6,0,1.6],[3,0,1.8],[4.4,0,2.6]].map(a=>new T.Vector3(...a)));
  const rg=new T.TubeGeometry(rv,60,.16,6,false);const rm=new T.Mesh(rg,TM('#4a9ad0'));rm.scale.y=.15;rm.position.y=.28;rm.receiveShadow=true;sc.add(rm);
  // góry i lasy
  for(const [x,z,s] of [[2.8,-4.2,1.1],[3.3,-3.4,.8],[-3,-4,.9],[-3.3,-2.8,.7],[3.2,3.8,.6]]){sc.add(at(M3(new T.ConeGeometry(.7*s,1.4*s,6),'#8a8a92'),x,.3+.7*s,z));sc.add(at(M3(new T.ConeGeometry(.3*s,.6*s,6),'#f4f4f8',{out:false}),x,.3+1.12*s,z))}
  const R=rng(5);for(let i=0;i<70;i++){const x=-3.4+R()*6.8,z=-4.8+R()*9.6;if(Math.abs(x)<.9&&Math.abs(z)<4.5)continue;if(MAP3.some(([a,b])=>Math.hypot(a-x,b-z)<.75))continue;if((x/3.6)**2+(z/5)**2>.9)continue;
    sc.add(at(R()<.6?tree3(.45+R()*.25,R()<.5?'#3e6a34':'#4a7a3a'):roundTree3(.45+R()*.2,'#5a8a40'),x,.3,z))}
  // droga z kamyków
  const path=new T.CatmullRomCurve3(MAP3.map(([x,z])=>new T.Vector3(x,.31,z)));const N=90;for(let i=0;i<=N;i++){const p=path.getPoint(i/N);sc.add(at(M3(new T.CylinderGeometry(.075,.085,.05,7),'#f0e2b8'),p.x,.32,p.z))}
  // miejsca
  const S=.42,place=[
    ()=>{const g=new T.Group();g.add(house3(1.1,.7,.8,'#e2cfa4','#c8a050','#ffd27a'));g.add(at(house3(.7,.5,.6,'#d8c49a','#a8763a','#ffd27a'),.9,0,.4,0,-.5,0));return g},
    ()=>{const g=new T.Group();g.add(at(M3(new T.CylinderGeometry(.3,.42,1.1,8),'#e8dcc0'),0,.55,0));g.add(at(M3(new T.ConeGeometry(.38,.4,8),'#9a5a30'),0,1.3,0));const bl=new T.Group();bl.position.set(0,1.0,.38);for(let i=0;i<4;i++){const b=at(M3(new T.BoxGeometry(.14,.7,.02),'#efe6d0'),0,.38,0);const h=new T.Group();h.add(b);h.rotation.z=i*Math.PI/2+.4;bl.add(h)}g.add(bl);return g},
    ()=>{const g=new T.Group();g.add(house3(1,.7,.8,'#d8c49a','#8a4a2a','#ffd27a'));const sp=new T.Group();sp.add(at(M3(new T.CylinderGeometry(.04,.05,1,6),'#6a4a2a'),0,.5,0));sp.add(at(M3(new T.BoxGeometry(.5,.14,.03),'#c8a060'),.18,.85,0));at(sp,.9,0,.4);g.add(sp);return g},
    ()=>{const g=new T.Group();g.add(house3(1.1,.75,.8,'#5a4a42','#2a2224','#ffb050'));for(const [x,z] of [[-.9,.3],[.9,-.2],[.6,.6]])g.add(at(tree3(.8,'#2e4a2a'),x,0,z));return g},
    ()=>{const g=new T.Group();g.add(house3(1.3,.8,.8,'#a8a090','#6a4a3a','#ffe0a0'));g.add(at(M3(new T.BoxGeometry(.35,1.5,.35),'#a8a090'),-.6,.75,0));g.add(at(M3(new T.ConeGeometry(.3,.45,4),'#6a4a3a'),-.6,1.72,0,0,Math.PI/4,0));return g},
    ()=>{const g=new T.Group();g.add(at(M3(new T.BoxGeometry(1.3,.7,.5),'#c8c0b0'),0,.35,0));for(const x of [-.7,.7]){g.add(at(M3(new T.CylinderGeometry(.22,.24,1.2,10),'#c8c0b0'),x,.6,0));g.add(at(M3(new T.ConeGeometry(.27,.42,10),'#8a3030'),x,1.4,0))}g.add(at(M3(new T.CylinderGeometry(.25,.27,1.5,10),'#c8c0b0'),0,.75,-.3));g.add(at(M3(new T.ConeGeometry(.3,.5,10),'#8a3030'),0,1.75,-.3));return g},
    ()=>{const g=new T.Group();g.add(house3(1.1,.75,.8,'#3a2a2a','#1a1214','#ff4a1a'));g.add(glowSprite('#ff4a1a',1.6,0,.6,.5,.6));for(const [x,z] of [[-.9,.2],[.9,.3]])g.add(at(deadTree3(.9),x,0,z));g.add(at(new T.Mesh(new T.CircleGeometry(.9,20),new T.MeshBasicMaterial({color:new T.Color('#3a2a3a'),transparent:true,opacity:.35})),0,.02,0,-Math.PI/2));return g}];
  MAP3.forEach(([x,z],i)=>{const g=place[i]();g.scale.set(S*1.6,S*1.6,S*1.6);g.position.set(x,.3,z);g.rotation.y=(i%2?-.4:.4);sc.add(g)});
  // kompas
  const cp=new T.Group();cp.add(at(M3(new T.ConeGeometry(.12,.5,4),'#c03030'),0,0,-.25,-Math.PI/2));cp.add(at(M3(new T.ConeGeometry(.12,.5,4),'#f0e8d8'),0,0,.25,Math.PI/2));at(cp,3.6,.5,-4.9);sc.add(cp);
  cam.position.set(0,14.2,8.2);cam.lookAt(0,0,-.1);
  r.render(sc,cam);
  const pj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return [(v.x+1)/2*100,(1-v.y)/2*100]};const pp=MAP3.map(([x,z])=>[...pj(x,1.75,z),...pj(x,.3,z+.55)]);
  const url=r.domElement.toDataURL('image/jpeg',.9);disposeTree(sc);C3.cache.map={url,pp};return C3.cache.map;
}
