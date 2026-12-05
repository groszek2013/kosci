/* ================= WIOSKA W KLIMACIE KCD: realistyczne materiały Poly Haven (CC0) ================= */
var KCD=true;
const KPROPS=/*KPROPS*/null;
function kcdLoad(){
  if(kcdLoad.p)return kcdLoad.p;
  const TL=new T.TextureLoader(),ld=(f,srgb=true)=>new Promise((res,rej)=>TL.load('k/'+f,t=>{t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=Math.min(8,maxAniso);res(t)},undefined,rej));
  const keys=['plaster','thatch','cobble','mud','planks','ground','tiles'],K={tex:{},mats:{},geo:{}};
  const jobs=[];const prog=p=>p.then(v=>{kcdLoad.done=(kcdLoad.done||0)+1;vLoadProg();return v});const _push=jobs.push.bind(jobs);jobs.push=(...a)=>_push(...a.map(prog));keys.forEach(k=>{jobs.push(ld(k+'_d.jpg').then(t=>K.tex[k+'_d']=t),ld(k+'_n.jpg',false).then(t=>K.tex[k+'_n']=t),ld(k+'_a.jpg',false).then(t=>K.tex[k+'_a']=t))});
  jobs.push(ld('sky.jpg').then(t=>{t.wrapS=T.ClampToEdgeWrapping;K.sky=t}));
  for(const [mk,m] of Object.entries(KPROPS.mats)){jobs.push(ld(m.d).then(t=>{t.flipY=false;K.mats[mk]={d:t}}).then(()=>Promise.all([ld(m.a,false).then(t=>{t.flipY=false;K.mats[mk].a=t}),m.n?ld(m.n,false).then(t=>{t.flipY=false;K.mats[mk].n=t}):0])))}
  jobs.push(fetch('k/props.bin').then(r=>{if(!r.ok)throw new Error('props '+r.status);return r.arrayBuffer()}).then(b=>K.bin=b));
  return kcdLoad.p=Promise.all(jobs).then(()=>{
    for(const [name,parts] of Object.entries(KPROPS.meshes)){K.geo[name]=parts.map(([mk,o,nv,o2,o3,ni,big])=>{const g=new T.BufferGeometry(),b=K.bin;
      g.setAttribute('position',new T.BufferAttribute(new Float32Array(b,o,nv*3),3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(b,o+nv*12,nv*3),3,true));
      g.setAttribute('uv',new T.BufferAttribute(new Float32Array(b,o2,nv*2),2));g.setIndex(new T.BufferAttribute(big?new Uint32Array(b,o3,ni):new Uint16Array(b,o3,ni),1));
      const M=K.mats[mk],glass=KPROPS.mats[mk].glass;
      const mat=new T.MeshStandardMaterial({map:M.d,roughnessMap:M.a,metalnessMap:M.a,normalMap:M.n||null,roughness:1,metalness:1,transparent:!!glass,opacity:glass?.45:1,emissive:glass?new T.Color('#ffb050'):new T.Color(0),emissiveIntensity:0});
      return {g,mat,glass}})}
    return K});
}
/* sklejanie geometrii jednego materiału (mniej wywołań rysowania na telefonie) */
function kMerge(list){
  let nv=0,ni=0;list.forEach(({g})=>{nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count});
  const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=new Float32Array(nv*2),I=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let vo=0,io=0;
  const v=new T.Vector3(),nm=new T.Matrix3();
  list.forEach(({g,m,uvs})=>{const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;nm.getNormalMatrix(m);
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);P.set([v.x,v.y,v.z],(vo+i)*3);v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();N.set([v.x,v.y,v.z],(vo+i)*3);U[(vo+i)*2]=u.getX(i)*uvs[0];U[(vo+i)*2+1]=u.getY(i)*uvs[1]}
    if(g.index)for(let i=0;i<g.index.count;i++)I[io++]=g.index.getX(i)+vo;else for(let i=0;i<p.count;i++)I[io++]=i+vo;vo+=p.count});
  const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3));G.setAttribute('uv',new T.BufferAttribute(U,2));G.setIndex(new T.BufferAttribute(I,1));
  if(list.every(x=>x.g.attributes.color)){const C=new Float32Array(nv*3);let o=0;list.forEach(({g})=>{C.set(g.attributes.color.array,o);o+=g.attributes.color.array.length});G.setAttribute('color',new T.BufferAttribute(C,3))}
  return G;
}
function kcdBuild(K,PAL,TOD,R){
  const V=VIL,S3=V.scene,night=TOD==='night';
  // niebo z HDRI (obrócone tak, by zachód słońca był z lewej za wioską)
  const SKYROT=3.52;
  if(!night){V.skyMesh&&(V.skyMesh.visible=false);const sk=new T.Mesh(new T.SphereGeometry(200,48,24),new T.MeshBasicMaterial({map:K.sky,side:T.BackSide,fog:false,depthWrite:false}));sk.rotation.y=SKYROT;sk.renderOrder=-1;S3.add(sk);
    const c=new T.Color(TOD==='day'?'#8e8e72':'#948a74');S3.fog=new T.Fog(c,55,175)}
  else{S3.fog=new T.Fog('#10141f',60,200)}
  const pm=new T.PMREMGenerator(renderer);const env=pm.fromEquirectangular(K.sky).texture;pm.dispose();S3.environment=env;
  // słońce zgodne z HDRI
  const sd=new T.Vector3(.71,.25,.66).applyAxisAngle(new T.Vector3(0,1,0),SKYROT);sd.y=night?.6:TOD==='day'?.55:.32;sd.normalize();
  V.sun.position.copy(sd).multiplyScalar(60);V.sun.color.set(night?'#8ea0d8':TOD==='day'?'#fff0dc':'#ffc890');V.sun.intensity=night?.35:TOD==='day'?2.4:2.1;
  Object.assign(V.sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:5,far:140});V.sun.shadow.camera.updateProjectionMatrix();V.sun.shadow.bias=-.0006;
  const envI=night?.18:TOD==='day'?1:.85;
  // materiały PBR
  const mc={},MAT=(k,rx,ry,tint='#ffffff',o={})=>{const key=k+rx+'x'+ry+tint+JSON.stringify(o);if(mc[key])return mc[key];
    const cl=t=>{const c=t.clone();c.needsUpdate=true;c.repeat.set(rx,ry);return c};
    return mc[key]=new T.MeshStandardMaterial(Object.assign({map:cl(K.tex[k+'_d']),normalMap:cl(K.tex[k+'_n']),roughnessMap:cl(K.tex[k+'_a']),color:new T.Color(tint),roughness:1,metalness:0,envMapIntensity:envI,normalScale:new T.Vector2(1,1)},o))};
  // --- teren: łąka (proceduralna trawa + normalna z gruntu), błotniste drogi, bruk na placu
  // trawa: gęste źdźbła w kępach, kwiatki, prześwity ziemi; mapa normalnych liczona z jasności
  const GS=1024,grassC=cvs(GS,GS,(g,w,h)=>{const r=rng(12);const W=(x,y,rad,fn)=>{for(const ox of [-w,0,w])for(const oy of [-h,0,h]){if(x+ox<-rad||x+ox>w+rad||y+oy<-rad||y+oy>h+rad)continue;g.save();g.translate(ox,oy);fn();g.restore()}};
    g.fillStyle='#46542c';g.fillRect(0,0,w,h);
    for(let i=0;i<500;i++){const x=r()*w,y=r()*h,rad=10+r()*40,c=`hsla(${40+r()*25},${20+r()*12}%,${24+r()*10}%,.28)`;W(x,y,rad,()=>{const gr=g.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-rad,y-rad,rad*2,rad*2)})}
    for(let c=0;c<5200;c++){const cx=r()*w,cy=r()*h,n=6+Math.floor(r()*10),hue=72+r()*26,sat=30+r()*16,lt=26+r()*12;
      W(cx,cy,30,()=>{for(let k=0;k<n;k++){const a=-Math.PI/2+(r()-.5)*1.6,l=7+r()*16,x=cx+(r()-.5)*6,y=cy+(r()-.5)*4;const gr=g.createLinearGradient(x,y,x+Math.cos(a)*l,y+Math.sin(a)*l);
        gr.addColorStop(0,`hsla(${hue},${sat}%,${lt*.55}%,.9)`);gr.addColorStop(1,`hsla(${hue-6+r()*12},${sat+6}%,${lt+9+r()*7}%,.95)`);g.strokeStyle=gr;g.lineWidth=1+r()*1.6;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*4,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}})}
    for(let i=0;i<120;i++){const x=r()*w,y=r()*h,col=['#e8e0c8','#f0d050','#c8a8e0','#ffffff'][Math.floor(r()*4)];W(x,y,4,()=>{g.fillStyle=col;g.beginPath();g.arc(x,y,1.6+r()*1.4,0,7);g.fill()})}});
  const grassT=new T.CanvasTexture(grassC);grassT.wrapS=grassT.wrapT=T.RepeatWrapping;grassT.encoding=T.sRGBEncoding;grassT.anisotropy=Math.min(16,maxAniso);grassT.repeat.set(64,64);
  const gnC=document.createElement('canvas');gnC.width=gnC.height=512;{const src=cvs(512,512,(g)=>g.drawImage(grassC,0,0,512,512)).getContext('2d').getImageData(0,0,512,512).data,ctx=gnC.getContext('2d'),out=ctx.createImageData(512,512),L=(x,y)=>{x=(x+512)%512;y=(y+512)%512;const i=(y*512+x)*4;return (src[i]+src[i+1]+src[i+2])/765};
    for(let y=0;y<512;y++)for(let x=0;x<512;x++){const dx=(L(x+1,y)-L(x-1,y))*3.2,dy=(L(x,y+1)-L(x,y-1))*3.2,l=Math.hypot(dx,dy,1),i=(y*512+x)*4;out.data[i]=(-dx/l*.5+.5)*255;out.data[i+1]=(dy/l*.5+.5)*255;out.data[i+2]=(1/l*.5+.5)*255;out.data[i+3]=255}ctx.putImageData(out,0,0)}
  const gn=new T.CanvasTexture(gnC);gn.wrapS=gn.wrapT=T.RepeatWrapping;gn.repeat.set(64,64);
  const macro=new T.CanvasTexture(cvs(512,512,(g,w,h)=>{const r=rng(31);g.fillStyle='#d0d0d0';g.fillRect(0,0,w,h);for(let i=0;i<700;i++){const x=r()*w,y=r()*h,rr=10+r()*60,l=140+r()*115;const gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,`rgba(${l},${l},${l},.45)`);gr.addColorStop(1,`rgba(${l},${l},${l},0)`);g.fillStyle=gr;g.fillRect(x-rr,y-rr,rr*2,rr*2)}}));
  const gg=new T.PlaneGeometry(500,500,1,1);gg.setAttribute('uv2',gg.attributes.uv);
  const gmat=new T.MeshStandardMaterial({map:grassT,normalMap:gn,normalScale:new T.Vector2(.45,.45),aoMap:macro,aoMapIntensity:1,color:new T.Color('#c8ccae'),roughness:.95,metalness:0,envMapIntensity:envI*.7});
  // przeciw powtarzalności: druga próbka w innej skali i obrocie, mieszana szumem
  gmat.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
    vec2 uvA=vUv; vec2 uvB=mat2(0.8,-0.6,0.6,0.8)*vUv*0.43+vec2(0.31,0.17);
    vec2 q=floor(vUv*0.09); float hn=fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);
    vec2 f=fract(vUv*0.09); f=f*f*(3.0-2.0*f);
    float n00=hn, n10=fract(sin(dot(q+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), n01=fract(sin(dot(q+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), n11=fract(sin(dot(q+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453);
    float nn=mix(mix(n00,n10,f.x),mix(n01,n11,f.x),f.y);
    vec4 tA=mapTexelToLinear(texture2D(map,uvA)); vec4 tB=mapTexelToLinear(texture2D(map,uvB));
    diffuseColor*=mix(tA,tB,smoothstep(0.3,0.7,nn));`)};
  const ground=new T.Mesh(gg,gmat);
  ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;S3.add(ground);
  const softMask=(type)=>{const c=cvs(256,256,(g,w,h)=>{if(type==='disc'){const gr=g.createRadialGradient(128,128,70,128,128,128);gr.addColorStop(0,'#fff');gr.addColorStop(.75,'#ccc');gr.addColorStop(1,'#000');g.fillStyle=gr;g.fillRect(0,0,w,h)}else{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#000');gr.addColorStop(.22,'#fff');gr.addColorStop(.78,'#fff');gr.addColorStop(1,'#000');g.fillStyle=gr;g.fillRect(0,0,w,h)}
    const r=rng(type.length);for(let i=0;i<900;i++){g.fillStyle=`rgba(0,0,0,${r()*.5})`;g.beginPath();g.arc(r()*w,r()*h,2+r()*8,0,7);g.fill()}});const t=new T.CanvasTexture(c);return t};
  const roadM=new T.MeshStandardMaterial({map:K.tex.mud_d.clone(),normalMap:K.tex.mud_n.clone(),roughnessMap:K.tex.mud_a.clone(),alphaMap:softMask('strip'),transparent:true,depthWrite:false,roughness:1,metalness:0,envMapIntensity:envI,polygonOffset:true,polygonOffsetFactor:-2});
  [roadM.map,roadM.normalMap,roadM.roughnessMap].forEach(t=>{t.needsUpdate=true;t.repeat.set(1.4,8)});
  const road=(x1,z1,x2,z2,w=3.2)=>{const L=Math.hypot(x2-x1,z2-z1),m=new T.Mesh(new T.PlaneGeometry(w,L),roadM.clone());m.material.map.repeat.set(w/2.2,L/2.2);m.rotation.x=-Math.PI/2;m.rotation.z=Math.atan2(x2-x1,z2-z1);m.position.set((x1+x2)/2,.03,(z1+z2)/2);m.receiveShadow=true;m.renderOrder=1;S3.add(m)};
  road(0,2,0,70,3.6);road(0,-2,-6,-60,3.2);road(2,1,40,8,2.8);road(-2,1,-40,10,2.8);
  const plaza=new T.Mesh(new T.CircleGeometry(7.5,48),new T.MeshStandardMaterial({map:K.tex.cobble_d.clone(),normalMap:K.tex.cobble_n.clone(),roughnessMap:K.tex.cobble_a.clone(),alphaMap:softMask('disc'),transparent:true,depthWrite:false,roughness:1,metalness:0,envMapIntensity:envI,polygonOffset:true,polygonOffsetFactor:-4}));
  [plaza.material.map,plaza.material.normalMap,plaza.material.roughnessMap].forEach(t=>{t.needsUpdate=true;t.repeat.set(5,5)});plaza.rotation.x=-Math.PI/2;plaza.position.y=.04;plaza.receiveShadow=true;plaza.renderOrder=2;S3.add(plaza);
  // --- elementy budynków
  const BOX=new T.BoxGeometry(1,1,1);
  const H=(name)=>({name,parts:[]});
  const put=(h,mat,geo,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,uvs=[1,1])=>{const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz));h.parts.push({mat,g:geo,m,uvs})};
  const wood=(tint='#5a3e28')=>MAT('planks',1,1,tint);
  const beam=(h,x1,y1,z1,x2,y2,z2,th=.16,dp=.08,tint)=>{const dx=x2-x1,dy=y2-y1,dz=z2-z1,L=Math.hypot(dx,dy,dz);const g=new T.Group();
    const m=new T.Matrix4(),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(dx,dy,dz).normalize());m.compose(new T.Vector3((x1+x2)/2,(y1+y2)/2,(z1+z2)/2),q,new T.Vector3(th,L,dp));h.parts.push({mat:wood(tint),g:BOX,m,uvs:[.2,L/2]})};
  // ściana z muru pruskiego na płaszczyźnie: lokalnie x wzdłuż ściany, z = normalna
  const timberWall=(h,cx,cz,ry,len,y0,ht,brace=true)=>{const c=Math.cos(ry),s=Math.sin(ry),P=(lx,y)=>[cx+lx*c,y,cz-lx*s];const o=.04,nx=s*o,nz=c*o;
    const L=(a,b)=>beam(h,a[0]+nx,a[1],a[2]+nz,b[0]+nx,b[1],b[2]+nz);
    L(P(-len/2,y0),P(len/2,y0));L(P(-len/2,y0+ht),P(len/2,y0+ht));L(P(-len/2,y0+ht*.5),P(len/2,y0+ht*.5));
    const n=Math.max(2,Math.round(len/1.4));for(let i=0;i<=n;i++){const x=-len/2+len*i/n;L(P(x,y0),P(x,y0+ht))}
    if(brace){const bw=len/n;L(P(-len/2,y0),P(-len/2+bw,y0+ht*.5));L(P(len/2,y0),P(len/2-bw,y0+ht*.5));L(P(-len/2,y0+ht*.5),P(-len/2+bw,y0+ht));L(P(len/2,y0+ht*.5),P(len/2-bw,y0+ht))}};
  const winEm=new T.MeshStandardMaterial({color:'#1a120c',emissive:new T.Color(PAL.winC),emissiveIntensity:night?2.4:TOD==='dusk'?1.2:0,roughness:.3,metalness:0});V.winMat=winEm;
  const windowAt=(h,cx,cz,ry,lx,y,w=.7,ht=.8,shut=true)=>{const c=Math.cos(ry),s=Math.sin(ry),x=cx+lx*c,z=cz-lx*s,ox=s,oz=c;
    put(h,winEm,BOX,x+ox*.02,y,z+oz*.02,w,ht,.02,0,ry,0);
    for(const [a,b,sw,sh] of [[0,ht/2,w+.14,.08],[0,-ht/2,w+.24,.1],[-w/2,0,.08,ht],[w/2,0,.08,ht],[0,0,.05,ht],[0,0,w,.05]])put(h,wood('#4a3220'),BOX,x+a*c+ox*.06,y+b,z-a*s+oz*.06,sw,sh,.06,0,ry,0,[.3,.3]);
    if(shut)for(const sd of [-1,1]){const px=lx+sd*(w/2+.02);const hx=cx+px*c,hz=cz-px*s,ang=ry+sd*1.2;put(h,wood('#6a4a30'),BOX,hx+Math.cos(ang)*sd*w*.25+ox*.1,y,hz-Math.sin(ang)*sd*w*.25+oz*.1,w/2,ht,.04,0,ang,0,[.5,.6])}};
  const doorAt=(h,cx,cz,ry,lx,w=1.1,ht=2)=>{const c=Math.cos(ry),s=Math.sin(ry),x=cx+lx*c,z=cz-lx*s;put(h,wood('#5a3a22'),BOX,x+s*.05,.45+ht/2,z+c*.05,w,ht,.08,0,ry,0,[.7,1.2]);put(h,wood('#3a2616'),BOX,x+s*.03,.45+ht/2+.05,z+c*.03,w+.24,ht+.14,.06,0,ry,0,[.6,1.2]);
    put(h,MAT('cobble',.5,.3,'#9a9488'),BOX,x+s*.4,.2,z+c*.4,w+.6,.18,.7,0,ry,0,[.5,.3])};
  const roofOf=(h,w,d,y,pitch,kind,over=.55)=>{const half=d/2+over,slope=half/Math.cos(pitch),rh=Math.tan(pitch)*d/2,th=kind==='thatch'?.38:.16;
    const mat=kind==='thatch'?MAT('thatch',1,1,'#fff0d0'):MAT('tiles',1,1,'#e8ccb8');
    for(const sd of [-1,1])put(h,mat,BOX,0,y+rh-Math.tan(pitch)*half/2+th*.4,sd*half/2,w+over*2,th,slope,sd*pitch,0,0,[(w+over*2)/(kind==='thatch'?2.2:1.6),slope/(kind==='thatch'?2.2:1.6)]);
    put(h,kind==='thatch'?MAT('thatch',1,1,'#b8a888'):MAT('tiles',1,1,'#b89888'),new T.CylinderGeometry(.22,.22,1,10),0,y+rh+th*.55,0,.9,w+over*2+.1,.9,0,0,Math.PI/2,[.5,2]);
    const tri=new T.Shape();tri.moveTo(-d/2,0);tri.lineTo(d/2,0);tri.lineTo(0,rh);tri.lineTo(-d/2,0);const tg=new T.ShapeGeometry(tri);
    const uv=tg.attributes.uv,pp=tg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,pp.getX(i)/2,pp.getY(i)/2);
    for(const sd of [-1,1]){put(h,MAT('plaster',1,1,'#efe4d0'),tg,sd*w/2,y,0,1,1,1,0,sd*Math.PI/2,0);beam(h,sd*(w/2+.04),y,-d/2,sd*(w/2+.04),y+rh,0);beam(h,sd*(w/2+.04),y,d/2,sd*(w/2+.04),y+rh,0);beam(h,sd*(w/2+.04),y,0,sd*(w/2+.04),y+rh,0)}
    return rh};
  const houseBody=(h,w,d,ht,floors=1)=>{put(h,MAT('cobble',w/2.4,.3,'#a8a294'),BOX,0,.25,0,w+.2,.5,d+.2,0,0,0,[w/2.4,.25]);
    put(h,MAT('plaster',1,1,'#f2e8d4'),BOX,0,.5+ht/2,0,w,ht,d,0,0,0,[w/2.2,ht/2.2]);
    const fh=ht/floors;for(let f=0;f<floors;f++){timberWall(h,0,d/2,0,w,.5+f*fh,fh);timberWall(h,0,-d/2,Math.PI,w,.5+f*fh,fh);timberWall(h,w/2,0,Math.PI/2,d,.5+f*fh,fh);timberWall(h,-w/2,0,-Math.PI/2,d,.5+f*fh,fh)}};
  const chimneyAt=(h,x,y,z,ht)=>{put(h,MAT('cobble',.4,1,'#9a948a'),BOX,x,y+ht/2,z,.7,ht,.7,0,0,0,[.4,ht/2.4]);put(h,MAT('cobble',.4,.2,'#7a746a'),BOX,x,y+ht,z,.86,.14,.86);V.chimneys.push(new T.Vector3(x,y+ht+.2,z))};
  const finish=(h,x,z,ry,key,anchorY)=>{const grp=new T.Group(),by={};h.parts.forEach(p=>{(by[p.mat.uuid]=by[p.mat.uuid]||{mat:p.mat,list:[]}).list.push(p)});
    Object.values(by).forEach(({mat,list})=>{const m=new T.Mesh(kMerge(list),mat);m.castShadow=true;m.receiveShadow=true;grp.add(m)});
    grp.position.set(x,0,z);grp.rotation.y=ry;S3.add(grp);const chim=V.chimneys.splice(0);chim.forEach(c=>{c.applyAxisAngle(new T.Vector3(0,1,0),ry);c.x+=x;c.z+=z;V.smokeSrc.push(c)});
    if(key){grp.traverse(o=>{if(o.isMesh)o.userData.b=key});V.bld[key]={g:grp,anchor:new T.Vector3(x,anchorY,z),meshes:[grp]}}return grp};
  V.smokeSrc=[];V.chimneys=[];
  // --- KARCZMA: dwie kondygnacje, dachówka, szyld z kuflem
  {const h=H('karczma'),w=9,d=6,ht=4.6;houseBody(h,w,d,ht,2);const rh=roofOf(h,w,d,.5+ht,.7,'tiles');chimneyAt(h,2.6,.5+ht,-.8,rh+1);chimneyAt(h,-3,.5+ht,.6,rh+.6);
    doorAt(h,0,d/2,0,0,1.3,2.1);for(const x of [-3,-1.6,1.6,3])windowAt(h,0,d/2,0,x,1.6,.75,.8);for(const x of [-3,-1,1,3])windowAt(h,0,d/2,0,x,3.9,.7,.8);windowAt(h,w/2,0,Math.PI/2,-1.2,1.6,.75,.8);windowAt(h,w/2,0,Math.PI/2,1.2,3.9,.7,.8);
    beam(h,1.6,3.0,d/2,1.6,3.0,d/2+1.2,.12,.12);const sc=cvs(256,256,(g,W,Hh)=>{g.fillStyle='#d8c39a';g.fillRect(0,0,W,Hh);g.strokeStyle='#4a2e18';g.lineWidth=16;g.strokeRect(8,8,W-16,Hh-16);g.fillStyle='#7a4a24';g.fillRect(78,92,90,108);g.fillStyle='#f4ecd8';g.beginPath();g.ellipse(123,92,52,22,0,0,7);g.fill();g.strokeStyle='#4a2e18';g.lineWidth=14;g.beginPath();g.arc(176,146,30,-1.2,1.2);g.stroke()});
    const st=new T.CanvasTexture(sc);st.encoding=T.sRGBEncoding;put(h,new T.MeshStandardMaterial({map:st,roughness:.9}),BOX,1.6,2.45,d/2+1.05,.06,.8,.8);
    put(h,wood('#6a4a30'),BOX,-2.4,.95,d/2+.75,2.8,.1,.42,0,0,0,[1.4,.2]);for(const x of [-3.6,-1.2])put(h,wood('#4a3220'),BOX,x,.7,d/2+.75,.1,.5,.36);
    finish(h,0,-11.5,0,'karczma',7.6)}
  // --- RATUSZ (kronika): z wieżą zegarową
  {const h=H('kronika'),w=6.4,d=5,ht=3.6;houseBody(h,w,d,ht,1);roofOf(h,w,d,.5+ht,.62,'tiles');doorAt(h,0,d/2,0,1.2,1.1,2.1);windowAt(h,0,d/2,0,-1.4,2.2,.8,1,false);
    put(h,MAT('cobble',1,3,'#c8c0b0'),BOX,-1.8,3.6,-.4,2,7.2,2,0,0,0,[1,3]);put(h,MAT('tiles',1,1,'#d8b8a8'),new T.ConeGeometry(1.75,2.4,4),-1.8,8.4,-.4,1,1,1,0,Math.PI/4,0,[1.5,1.5]);
    const cl=cvs(128,128,(g)=>{g.fillStyle='#e8dcc0';g.beginPath();g.arc(64,64,60,0,7);g.fill();g.strokeStyle='#2a1a0e';g.lineWidth=6;g.stroke();for(let i=0;i<12;i++){const a=i/12*6.283;g.fillStyle='#2a1a0e';g.fillRect(64+Math.sin(a)*46-3,64-Math.cos(a)*46-3,6,6)}g.lineWidth=5;g.beginPath();g.moveTo(64,64);g.lineTo(64,28);g.moveTo(64,64);g.lineTo(90,72);g.stroke()});
    const ct=new T.CanvasTexture(cl);ct.encoding=T.sRGBEncoding;put(h,new T.MeshStandardMaterial({map:ct,roughness:.8}),new T.CircleGeometry(.55,24),-1.8,5.8,.62);
    finish(h,-9.5,-4.6,.5,'kronika',9.8)}
  // --- TWOJA CHATA: mała, strzecha
  {const h=H('chata'),w=5,d=4,ht=2.4;houseBody(h,w,d,ht,1);const rh=roofOf(h,w,d,.5+ht,.82,'thatch',.7);chimneyAt(h,1.3,.5+ht,-.3,rh+.6);doorAt(h,0,d/2,0,-.9,.95,1.85);windowAt(h,0,d/2,0,1,1.6,.65,.65);windowAt(h,w/2,0,Math.PI/2,0,1.6,.6,.6);
    for(let i=0;i<9;i++){put(h,wood('#7a5a3a'),BOX,-3+i*.75,.45,d/2+1.8,.1,.9,.1,0,0,0,[.1,.5])}for(const y of [.35,.7])put(h,wood('#8a6a46'),new T.CylinderGeometry(.03,.03,1,6),0,y,d/2+1.8,1,6.2,1,0,0,Math.PI/2,[.2,3]);
    finish(h,9.5,-5,-.5,'chata',5.8)}
  // --- GOŁĘBNIK: dom z drewnianą wieżą na gołębie
  {const h=H('poczta'),w=4.4,d=3.6,ht=2.6;houseBody(h,w,d,ht,1);roofOf(h,w,d,.5+ht,.75,'thatch',.6);doorAt(h,0,d/2,0,-.8,.95,1.85);windowAt(h,0,d/2,0,.9,1.7,.6,.6);
    put(h,wood('#6a4a30'),new T.CylinderGeometry(.9,1,3.2,10),1.5,.5+ht+1.2,-.2,1,1,1,0,0,0,[3,1.6]);put(h,MAT('thatch',1,1,'#e0d4b8'),new T.ConeGeometry(1.3,1.6,10),1.5,.5+ht+3.6,-.2,1,1,1,0,0,0,[2,1]);
    for(let i=0;i<8;i++){const a=i/8*6.283;put(h,new T.MeshStandardMaterial({color:'#120c08',roughness:1}),new T.CircleGeometry(.13,10),1.5+Math.sin(a)*.93,.5+ht+1.6+(i%2)*.5,-.2+Math.cos(a)*.93,1,1,1,0,a,0)}
    finish(h,8,7.5,-.6,'poczta',7.2)}
  // --- BAZAR: kramy z lnianymi płachtami
  {const h=H('bazar');const cloth=(c1,c2)=>{const c=cvs(256,256,(g,W,Hh)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?c1:c2;g.fillRect(i*32,0,32,Hh)}const r=rng(c1.length+3);for(let i=0;i<5000;i++){g.fillStyle=`rgba(${r()<.5?0:255},${r()<.5?0:255},${r()<.5?0:200},.05)`;g.fillRect(r()*W,r()*Hh,2,1)}});const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return new T.MeshStandardMaterial({map:t,roughness:1,side:T.DoubleSide})};
    const stall=(x,z,ry,cm)=>{const c=Math.cos(ry),s=Math.sin(ry),P=(lx,lz)=>[x+lx*c+lz*s,z-lx*s+lz*c];
      for(const [lx,lz] of [[-1.4,-.8],[1.4,-.8],[-1.4,.8],[1.4,.8]]){const [px,pz]=P(lx,lz);put(h,wood('#5a3e28'),BOX,px,1.25,pz,.12,2.5,.12)}
      const [tx,tz]=P(0,.1);put(h,wood('#7a5a3a'),BOX,tx,.95,tz,3,.1,1.4,0,ry,0,[1.5,.6]);const [fx,fz]=P(0,.82);put(h,wood('#6a4a30'),BOX,fx,.5,fz,3,.9,.06,0,ry,0,[1.5,.4]);
      const [ax,az]=P(0,.2);put(h,cm,BOX,ax,2.55,az,3.4,.04,2.2,-.22,ry,0);
      return P};
    const P1=stall(-1.6,0,.15,cloth('#9a2a20','#e8dcc0')),P2=stall(1.9,-1.4,-.35,cloth('#2a4a7a','#e0d090'));
    finish(h,-8.4,7,.5,'bazar',4.2);
    V.bazarP=[[-8.4,7]]}
  // --- TABLICA + STUDNIA
  {const h=H('tablica');put(h,MAT('cobble',2.4,.5,'#a8a090'),new T.CylinderGeometry(1.1,1.15,.95,20,1,true),0,.47,0,1,1,1,0,0,0,[2.4,.4]);put(h,MAT('cobble',2.4,.2,'#8a847a'),new T.TorusGeometry(1.12,.14,8,28),0,.95,0,1,1,1,Math.PI/2,0,0,[3,.3]);
    put(h,new T.MeshStandardMaterial({color:'#1a2a30',roughness:.08,metalness:.2}),new T.CircleGeometry(1.05,24),0,.55,0,1,1,1,-Math.PI/2);
    for(const sd of [-1,1])put(h,wood('#5a3e28'),BOX,sd*1,1.5,0,.16,2.2,.16);put(h,wood('#4a3220'),new T.CylinderGeometry(.07,.07,1,8),0,2.1,0,1,2.1,1,0,0,Math.PI/2);
    for(const sd of [-1,1])put(h,MAT('thatch',1,1,'#e0d4b8'),BOX,0,2.75,sd*.38,2.5,.16,1.1,sd*.62,0,0,[1.2,.5]);
    const nb=cvs(256,192,(g,W,Hh)=>{g.fillStyle='#5a3e26';g.fillRect(0,0,W,Hh);const r=rng(5);for(let i=0;i<7;i++){g.save();g.translate(18+(i%4)*58+r()*8,16+Math.floor(i/4)*86+r()*8);g.rotate((r()-.5)*.25);g.fillStyle=['#efe2c2','#e8d8b0','#f4ead2'][i%3];g.fillRect(0,0,46,64);g.fillStyle='#7a6a4a';for(let l=0;l<5;l++)g.fillRect(6,10+l*10,34-(l%2)*10,2);g.fillStyle='#8a1a14';g.beginPath();g.arc(23,4,4,0,7);g.fill();g.restore()}});
    const nt=new T.CanvasTexture(nb);nt.encoding=T.sRGBEncoding;const nx=2.6,nz=1.4,nr=-.6;
    put(h,new T.MeshStandardMaterial({map:nt,roughness:.95}),BOX,nx,1.75,nz,2,1.4,.08,0,nr,0);for(const sd of [-1,1])put(h,wood('#4a3220'),BOX,nx+Math.cos(nr)*sd*1.05,1.3,nz-Math.sin(nr)*sd*1.05,.14,2.6,.14,0,nr,0);
    put(h,MAT('thatch',1,1,'#d8ccb0'),BOX,nx+Math.sin(nr)*.12,2.68,nz+Math.cos(nr)*.12,2.5,.12,.6,.35,nr,0,[1.2,.3]);
    finish(h,0,0,0,'tablica',3.4)}
  // --- inne domy wsi (bez interakcji), stogi, płoty z wikliny
  const extras=[[-17,-12,.3,6,4.5,'thatch'],[17,-13,-.4,5.5,4.2,'thatch'],[-19,1,1.2,5,4,'tiles'],[19,2,-1.3,5.5,4,'thatch'],[-6,-22,.1,6,4.6,'thatch'],[7,-22,-.15,5.4,4.2,'tiles'],[-16,14,.9,5,4,'thatch'],[16,15,-.8,5,4,'thatch']];
  extras.forEach(([x,z,ry,w,d,k],i)=>{const h=H('h'+i);houseBody(h,w,d,2.5,1);const rh=roofOf(h,w,d,3,k==='thatch'?.8:.68,k,.6);if(i%2)chimneyAt(h,w*.25,3,-.3,rh+.6);doorAt(h,0,d/2,0,-w*.2,.95,1.85);windowAt(h,0,d/2,0,w*.22,1.6,.6,.6);finish(h,x,z,ry)});
  const stoh=(x,z,s)=>{const m=new T.Mesh(new T.SphereGeometry(1,16,12,0,Math.PI*2,0,Math.PI*.62),MAT('thatch',2,1.4,'#e8d8a8'));m.scale.set(1.3*s,1.6*s,1.3*s);m.position.set(x,0,z);m.castShadow=m.receiveShadow=true;S3.add(m)};
  [[-12,-1],[13,-1.5],[-23,-8],[24,-6]].forEach(([x,z],i)=>stoh(x,z,.9+i%2*.2));
  {const h=H('fence');const fence=(x1,z1,x2,z2)=>{const L=Math.hypot(x2-x1,z2-z1),n=Math.ceil(L/1.1),ry=Math.atan2(x2-x1,z2-z1)+Math.PI/2;for(let i=0;i<=n;i++){const t=i/n;put(h,wood('#5a4630'),BOX,x1+(x2-x1)*t,.55,z1+(z2-z1)*t,.1,1.1,.1)}
      for(const y of [.3,.55,.8])put(h,wood('#7a6446'),BOX,(x1+x2)/2,y,(z1+z2)/2,L,.07,.05,0,ry,0,[L/1.2,.1])};
    fence(-13,10,-5,13);fence(12,9,5,12);finish(h,0,0,0)}
  // --- rekwizyty z Poly Haven: beczki, skrzynie, latarnie
  const prop=(n,x,z,ry=0,s=1)=>{const g=new T.Group();K.geo[n].forEach(({g:geo,mat,glass})=>{const m=new T.Mesh(geo,mat);m.castShadow=!glass;m.receiveShadow=true;m.material.envMapIntensity=envI;g.add(m);if(glass)V.glass=(V.glass||[]).concat(m)});g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(s);S3.add(g);return g};
  [[3.2,-8],[4,-8.4],[3.6,-7.4,'barrel2'],[-4.2,-8.2,'barrel2'],[-3.4,-8.6]].forEach(([x,z,n])=>prop(n||'barrel',x,z,R()*6));
  [[-5,-8.5],[-5.6,-7.7],[-9.6,9.2],[-6.4,9.4],[6.2,9.8],[-1.4,-7.6]].forEach(([x,z])=>prop('crate',x,z,R()*6,1.3));
  V.lanternPos=[[2,1.6],[-2,1.6],[1.8,-2.2],[-1.9,-2.1]];V.lanternPos.forEach(([x,z])=>{const p=new T.Mesh(new T.CylinderGeometry(.05,.07,2.2,8),wood('#3a2a1c'));p.position.set(x,1.1,z);p.castShadow=true;S3.add(p);const arm=new T.Mesh(new T.BoxGeometry(.5,.06,.06),wood('#3a2a1c'));arm.position.set(x+.2,2.15,z);S3.add(arm);const l=prop('lantern',x+.4,z,0,1.5);l.position.y=1.5;
    if(!night&&TOD==='day')return;const L=new T.PointLight('#ffa850',night?2.2:1.2,9,1.8);L.position.set(x+.4,1.75,z);S3.add(L);V.lights.push(L);const gl=new T.Sprite(new T.SpriteMaterial({map:glowTex(),color:'#ffb060',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.6}));gl.position.set(x+.4,1.78,z);gl.scale.set(1.2,1.2,1);S3.add(gl)});
  if(V.glass)V.glass.forEach(m=>{m.material.emissiveIntensity=TOD==='day'?0:night?2.5:1.4});
  if(TOD!=='day')for(const k of ['karczma','kronika','chata','bazar','poczta']){const a=V.bld[k].anchor;const L=new T.PointLight(PAL.winC,night?1.6:.8,8,1.6);L.position.set(a.x,1.6,a.z+3);S3.add(L);V.lights.push(L)}
  // --- wydeptana ziemia wokół domów i placu
  {const dm=new T.MeshStandardMaterial({map:K.tex.ground_d.clone(),normalMap:K.tex.ground_n.clone(),roughnessMap:K.tex.ground_a.clone(),alphaMap:softMask('disc'),transparent:true,depthWrite:false,roughness:1,metalness:0,envMapIntensity:envI,color:new T.Color('#c8b8a0'),polygonOffset:true,polygonOffsetFactor:-1});
    [dm.map,dm.normalMap,dm.roughnessMap].forEach(t=>{t.needsUpdate=true;t.repeat.set(2.5,2.5)});
    const spots=Object.values(V.bld).map(b=>[b.anchor.x,b.anchor.z+1.5,7.5]).concat(extras.map(e=>[e[0],e[1]+1,6.5]),[[0,0,11]]);
    spots.forEach(([x,z,r])=>{const m=new T.Mesh(new T.CircleGeometry(r,32),dm);m.rotation.x=-Math.PI/2;m.rotation.z=R()*6;m.position.set(x,.02,z);m.receiveShadow=true;m.renderOrder=0;S3.add(m)})}
  // --- drzewa 3D: korony z nieregularnych brył liści + strzępiaste brzegi, świerki z pięter igliwia
  {const hsh=(x,y,z)=>{const v=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return v-Math.floor(v)};
    const vnoise=(x,y,z)=>{const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),xf=x-xi,yf=y-yi,zf=z-zi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),w=zf*zf*(3-2*zf);let r=0;
      for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)r+=hsh(xi+a,yi+b,zi+c)*(a?u:1-u)*(b?v:1-v)*(c?w:1-w);return r};
    const leafFull=(hue,dark)=>cvs(512,512,(g,w,h)=>{const r=rng(hue+7);g.fillStyle=`hsl(${hue},28%,${dark?12:16}%)`;g.fillRect(0,0,w,h);
      for(let i=0;i<5200;i++){const x=r()*w,y=r()*h,l=(dark?12:16)+r()*24;g.fillStyle=`hsl(${hue+(r()-.5)*18},${22+r()*20}%,${l}%)`;for(const ox of [-w,0,w])for(const oy of [-h,0,h]){if(x+ox<-12||x+ox>w+12||y+oy<-12||y+oy>h+12)continue;g.save();g.translate(x+ox,y+oy);g.rotate(r()*6.283);g.beginPath();g.ellipse(0,0,5+r()*6,2.4+r()*2.6,0,0,7);g.fill();g.restore()}}});
    const texOf=c=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=Math.min(8,maxAniso);return t};
    const nrmOf=c=>{const n=document.createElement('canvas');n.width=n.height=256;const sc=cvs(256,256,g=>g.drawImage(c,0,0,256,256)).getContext('2d').getImageData(0,0,256,256).data,ctx=n.getContext('2d'),o=ctx.createImageData(256,256),L=(x,y)=>{x=(x+256)%256;y=(y+256)%256;const i=(y*256+x)*4;return (sc[i]+sc[i+1]+sc[i+2])/765};
      for(let y=0;y<256;y++)for(let x=0;x<256;x++){const dx=(L(x+1,y)-L(x-1,y))*4,dy=(L(x,y+1)-L(x,y-1))*4,l=Math.hypot(dx,dy,1),i=(y*256+x)*4;o.data[i]=(-dx/l*.5+.5)*255;o.data[i+1]=(dy/l*.5+.5)*255;o.data[i+2]=(1/l*.5+.5)*255;o.data[i+3]=255}ctx.putImageData(o,0,0);const t=new T.CanvasTexture(n);t.wrapS=t.wrapT=T.RepeatWrapping;return t};
    const lfC=leafFull(86,0),pnC=leafFull(118,1);
    const crownM=new T.MeshStandardMaterial({map:texOf(lfC),normalMap:nrmOf(lfC),normalScale:new T.Vector2(1.2,1.2),vertexColors:true,roughness:.9,metalness:0,envMapIntensity:envI*.7});crownM.map.repeat.set(3,3);crownM.normalMap.repeat.set(3,3);
    const pineM=new T.MeshStandardMaterial({map:texOf(pnC),normalMap:nrmOf(pnC),normalScale:new T.Vector2(1.2,1.2),vertexColors:true,roughness:.92,metalness:0,envMapIntensity:envI*.6});pineM.map.repeat.set(4,2);pineM.normalMap.repeat.set(4,2);
    const fringeC=cvs(256,256,(g)=>{const r=rng(5);for(let i=0;i<260;i++){const a=r()*6.283,d=Math.sqrt(r())*100,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d;g.fillStyle=`hsl(${80+r()*16},${24+r()*16}%,${16+r()*22}%)`;g.save();g.translate(x,y);g.rotate(r()*6.283);g.beginPath();g.ellipse(0,0,7+r()*6,3+r()*3,0,0,7);g.fill();g.restore()}});
    const fringeM=new T.MeshStandardMaterial({map:texOf(fringeC),alphaTest:.5,side:T.DoubleSide,roughness:.9,metalness:0,envMapIntensity:envI*.7});
    const barkM=MAT('planks',.5,2,'#5e4c3c');
    const blob=(rad,seed,flat=.82)=>{const g=new T.IcosahedronGeometry(1,3),p=g.attributes.position,c=new Float32Array(p.count*3),v=new T.Vector3();
      for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=vnoise(v.x*1.8+seed,v.y*1.8+seed*.7,v.z*1.8)*.55+vnoise(v.x*4+seed,v.y*4,v.z*4+seed)*.25;const k=rad*(.72+n*.6);v.multiplyScalar(k);v.y*=flat;p.setXYZ(i,v.x,v.y,v.z);
        const ao=.45+.55*Math.min(1,Math.max(0,(v.y/rad+.7)/1.4));c[i*3]=c[i*3+1]=c[i*3+2]=ao*(.85+n*.3)}
      g.computeVertexNormals();g.setAttribute('color',new T.BufferAttribute(c,3));
      const uv=g.attributes.uv;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);uv.setXY(i,Math.atan2(v.z,v.x)/6.283+.5,v.y/rad*.5+.5)}return g};
    const blobs=[0,1,2,3,4,5].map(i=>blob(1,i*3.7));
    const cone=(seed)=>{const g=new T.ConeGeometry(1,1,14,4,true),p=g.attributes.position,c=new Float32Array(p.count*3),v=new T.Vector3();
      for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const a=Math.atan2(v.z,v.x),n=vnoise(Math.cos(a)*2+seed,v.y*3,Math.sin(a)*2);const sc=.8+n*.45+(v.y<-.45?.12*Math.sin(a*7+seed):0);v.x*=sc;v.z*=sc;v.y+=(v.y<-.45?(n-.5)*.2:0);p.setXYZ(i,v.x,v.y,v.z);
        const ao=.5+.5*(v.y+.5);c[i*3]=c[i*3+1]=c[i*3+2]=Math.min(1,ao)*(.85+n*.3)}g.computeVertexNormals();g.setAttribute('color',new T.BufferAttribute(c,3));return g};
    const cones=[0,1,2,3].map(i=>cone(i*5.1));
    const card=new T.PlaneGeometry(1,1),trunk=new T.CylinderGeometry(.55,1,1,8);
    const CR=[],PN=[],FR=[],BK=[];const Q=new T.Quaternion(),E=new T.Euler(),Vv=new T.Vector3(),M4=()=>new T.Matrix4();
    const leafy=(x,z,s)=>{const ht=3.4*s;BK.push({g:trunk,m:M4().compose(new T.Vector3(x,ht*.5,z),Q.clone(),new T.Vector3(.2*s,ht,.2*s)),uvs:[1,1]});
      for(let b=0;b<3;b++){const a=R()*6.283;BK.push({g:trunk,m:M4().compose(new T.Vector3(x+Math.cos(a)*.45*s,ht*.82,z+Math.sin(a)*.45*s),new T.Quaternion().setFromEuler(new T.Euler(Math.sin(a)*.8,0,-Math.cos(a)*.8)),new T.Vector3(.08*s,1.3*s,.08*s)),uvs:[1,1]})}
      const nb=3+Math.floor(R()*3);for(let i=0;i<nb;i++){const a=R()*6.283,rr=i?(.7+R()*.6)*s:0,r0=(i?1.1+R()*.5:1.6+R()*.3)*s,cy=ht+.4*s+(i?(R()-.3)*1.2*s:.5*s);const cx=x+Math.cos(a)*rr,cz=z+Math.sin(a)*rr;
        CR.push({g:blobs[Math.floor(R()*blobs.length)],m:M4().compose(new T.Vector3(cx,cy,cz),new T.Quaternion().setFromEuler(new T.Euler(0,R()*6.283,0)),new T.Vector3(r0,r0,r0)),uvs:[1,1]});
        for(let f=0;f<7;f++){const u=R()*6.283,w=(R()-.25)*1.6;Vv.set(Math.cos(u)*Math.cos(w),Math.sin(w)*.82,Math.sin(u)*Math.cos(w));const fs=r0*(.55+R()*.3);
          FR.push({g:card,m:M4().compose(new T.Vector3(cx+Vv.x*r0*.92,cy+Vv.y*r0*.92,cz+Vv.z*r0*.92),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),Vv.clone().normalize()),new T.Vector3(fs,fs,fs)),uvs:[1,1]})}}};
    const spruce=(x,z,s)=>{const ht=6*s;BK.push({g:trunk,m:M4().compose(new T.Vector3(x,ht*.4,z),Q.clone(),new T.Vector3(.16*s,ht*.8,.16*s)),uvs:[1,1]});
      const lv=5;for(let i=0;i<lv;i++){const t=i/lv,rad=(1.9-t*1.5)*s,h=(1.9-t*.5)*s,y=1.2*s+t*(ht-1.6*s)+h/2;PN.push({g:cones[Math.floor(R()*cones.length)],m:M4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,R()*6.283,0)),new T.Vector3(rad,h,rad)),uvs:[1,1]})}};
    const bush=(x,z,s)=>{for(let i=0;i<2;i++){const r0=(.6+R()*.3)*s;CR.push({g:blobs[Math.floor(R()*blobs.length)],m:M4().compose(new T.Vector3(x+(R()-.5)*.6*s,r0*.55,z+(R()-.5)*.6*s),new T.Quaternion().setFromEuler(new T.Euler(0,R()*6.283,0)),new T.Vector3(r0,r0*.8,r0)),uvs:[1,1]})}};
    const ok=(x,z)=>!(Math.hypot(x,z)<9||Math.abs(x)<3&&z>3||(z>7&&Math.abs(x)<12)||Object.values(V.bld).some(b=>Math.hypot(b.anchor.x-x,b.anchor.z-z)<6)||extras.some(e=>Math.hypot(e[0]-x,e[1]-z)<5.2));
    let n=0;for(let i=0;i<500&&n<44;i++){const a=R()*6.283,r=13+R()*22,x=Math.cos(a)*r,z=Math.sin(a)*r-2;if(!ok(x,z))continue;(z<-12&&R()<.6||R()<.3?spruce:leafy)(x,z,.8+R()*.45);n++}
    [[-14.5,-7],[14.5,-8],[-4,-17],[5,-17.5]].forEach(([x,z])=>leafy(x,z,1+R()*.25));
    n=0;for(let i=0;i<300&&n<30;i++){const a=R()*6.283,r=8+R()*16,x=Math.cos(a)*r,z=Math.sin(a)*r-1;if(!ok(x,z))continue;bush(x,z,.8+R()*.6);n++}
    const add=(list,mat,shadow=true)=>{if(!list.length)return;const m=new T.Mesh(kMerge(list),mat);m.castShadow=shadow;m.receiveShadow=true;S3.add(m)};
    add(CR,crownM);add(PN,pineM);add(FR,fringeM);add(BK,barkM)
  // --- las za wioską i po bokach (instancje, żeby telefon dał radę)
  {const inst=(geo,mat,list,shadow)=>{if(!list.length)return;const im=new T.InstancedMesh(geo,mat,list.length);list.forEach((m,i)=>im.setMatrixAt(i,m));im.castShadow=shadow;im.receiveShadow=true;S3.add(im)};
    const coneL=cones.map(()=>[]),blobL=blobs.map(()=>[]),trL=[];const mm=(x,y,z,sx,sy,sz,ry=0)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,0)),new T.Vector3(sx,sy,sz));
    const free=(x,z)=>!(Math.abs(x)<3.4&&z>-2)&&!(Math.abs(z+(x*.02))<2.2&&Math.abs(x)>3)&&!extras.some(e=>Math.hypot(e[0]-x,e[1]-z)<6.5)&&!Object.values(V.bld).some(b=>Math.hypot(b.anchor.x-x,b.anchor.z-z)<8);
    let n=0;for(let i=0;i<4000&&n<(SAVE.lowgfx?180:420);i++){const x=(R()*2-1)*70,z=-70+R()*86;const inBand=z<-19||Math.abs(x)>21||(z>12&&Math.abs(x)>14);if(!inBand||!free(x,z))continue;
      const s=.85+R()*.6;n++;
      if(R()<.62){const ht=6*s;trL.push(mm(x,ht*.4,z,.16*s,ht*.8,.16*s));for(let k=0;k<5;k++){const t=k/5,rad=(1.9-t*1.5)*s,h=(1.9-t*.5)*s,y=1.2*s+t*(ht-1.6*s)+h/2;coneL[Math.floor(R()*cones.length)].push(mm(x,y,z,rad,h,rad,R()*6.283))}}
      else{const ht=3.4*s;trL.push(mm(x,ht*.5,z,.2*s,ht,.2*s));const nb=3+Math.floor(R()*2);for(let k=0;k<nb;k++){const a=R()*6.283,rr=k?(.7+R()*.6)*s:0,r0=(k?1.1+R()*.5:1.6+R()*.3)*s,cy=ht+.4*s+(k?(R()-.3)*1.2*s:.5*s);blobL[Math.floor(R()*blobs.length)].push(mm(x+Math.cos(a)*rr,cy,z+Math.sin(a)*rr,r0,r0,r0,R()*6.283))}}}
    cones.forEach((g,i)=>inst(g,pineM,coneL[i],true));blobs.forEach((g,i)=>inst(g,crownM,blobL[i],true));inst(trunk,barkM,trL,false)}}
  // --- ogródki, sągi drewna, wóz
  {const h=H('deco');const soil=MAT('mud',1,1,'#8a7660');
    const cabM=[0,1,2].map(j=>new T.MeshStandardMaterial({color:new T.Color(`hsl(${92+j*10},34%,${16+j*4}%)`),roughness:1,envMapIntensity:envI*.4,flatShading:true}));const garden=(x,z,ry,w,d)=>{const c=Math.cos(ry),s=Math.sin(ry);for(let i=0;i<4;i++){const lz=-d/2+d*(i+.5)/4;put(h,soil,BOX,x+lz*s,.08,z+lz*c,w,.16,d/5,0,ry,0,[w/2,.3]);
        for(let k=0;k<Math.floor(w/.5);k++){const lx=-w/2+.25+k*.5;put(h,cabM[(k+i)%3],new T.IcosahedronGeometry(.17,0),x+lx*c+lz*s,.25,z-lx*s+lz*c,1,.7,1)}}};
    garden(12.5,-1.5,-.5,3.2,3);garden(-15,-6.5,.3,3,2.6);garden(-12.5,12.5,.8,3,2.6);
    const logs=(x,z,ry)=>{for(let r=0;r<3;r++)for(let i=0;i<5-r;i++){const off=(i-(4-r)/2)*.34;put(h,MAT('planks',.3,1,'#7a5a3e'),new T.CylinderGeometry(.16,.16,1.8,8),x+Math.cos(ry)*off,.17+r*.3,z-Math.sin(ry)*off,1,1,1,Math.PI/2,ry,0,[.6,1])}
      put(h,MAT('thatch',1,.5,'#c8b898'),BOX,x,1.05,z,2,.08,2.2,0,ry,0,[1,.5])};
    logs(12.2,-6.8,-.5);logs(-6.4,-14.5,0);logs(11.5,9.8,-.6);
    const cart=(x,z,ry)=>{const c=Math.cos(ry),s=Math.sin(ry);put(h,wood('#6a4a30'),BOX,x,.8,z,1.4,.12,2.2,0,ry,0,[.8,1.2]);for(const sd of [-1,1]){put(h,wood('#5a3e28'),BOX,x+sd*.72*c,1.05,z-sd*.72*s,.08,.4,2.2,0,ry,0,[.2,1]);
        put(h,wood('#4a3220'),new T.TorusGeometry(.5,.07,6,14),x+sd*.82*c+.2*s,.5,z-sd*.82*s+.2*c,1,1,1,0,ry+Math.PI/2,0,[1,.2]);put(h,wood('#4a3220'),BOX,x+sd*.4*c+1.6*s,.6,z-sd*.4*s+1.6*c,.08,.08,1.6,-.3,ry,0,[.1,.8])}
      put(h,MAT('thatch',1,1,'#e0d0a8'),new T.SphereGeometry(.7,10,8),x,1.1,z,1,.5,1.4)};
    cart(4.6,4.8,.5);cart(-12,4,-1.1);
    const sack=(x,z)=>put(h,new T.MeshStandardMaterial({color:'#b8a07a',roughness:1}),new T.SphereGeometry(.32,10,8),x,.3,z,1,1.2,.9);
    finish(h,0,0,0)}
  // --- trawa 3D: drobne kępy źdźbeł, kołyszą się na wietrze
  {const bc=cvs(256,256,(g)=>{const r=rng(3);for(let i=0;i<70;i++){const x=20+r()*216,hh=110+r()*140,bend=(r()-.5)*50,hue=72+r()*20;const gr=g.createLinearGradient(0,256,0,256-hh);
      gr.addColorStop(0,`hsl(${hue},32%,24%)`);gr.addColorStop(.6,`hsl(${hue},36%,36%)`);gr.addColorStop(1,`hsl(${hue-8},40%,${48+r()*12}%)`);g.strokeStyle=gr;g.lineWidth=2.5+r()*3;g.lineCap='round';g.beginPath();g.moveTo(x,256);g.quadraticCurveTo(x+bend*.3,256-hh*.55,x+bend,256-hh);g.stroke()}});
    const bt=new T.CanvasTexture(bc);bt.encoding=T.sRGBEncoding;bt.anisotropy=Math.min(8,maxAniso);
    const bm=new T.MeshStandardMaterial({map:bt,alphaTest:.5,side:T.DoubleSide,roughness:.9,metalness:0,envMapIntensity:envI*.8});
    V.grassU={value:0};bm.onBeforeCompile=sh=>{sh.uniforms.uT=V.grassU;sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec3 wp=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
      #else
      vec3 wp=vec3(0.);
      #endif
      float sway=sin(uT*1.6+wp.x*.35+wp.z*.27)*.5+sin(uT*2.7+wp.x*.9)*.2;transformed.x+=sway*.12*uv.y*uv.y;transformed.z+=sway*.06*uv.y*uv.y;`)};
    const q1=new T.PlaneGeometry(.9,.5);q1.translate(0,.25,0);const q2=q1.clone();q2.rotateY(Math.PI/3);const q3=q1.clone();q3.rotateY(-Math.PI/3);
    const tuft=kMerge([{g:q1,m:new T.Matrix4(),uvs:[1,1]},{g:q2,m:new T.Matrix4(),uvs:[1,1]},{g:q3,m:new T.Matrix4(),uvs:[1,1]}]);
    const N=SAVE.lowgfx?6000:night?24000:30000,im=new T.InstancedMesh(tuft,bm,N),m4=new T.Matrix4(),q=new T.Quaternion();let k=0;
    const onRoad=(x,z)=>Math.abs(x)<2.2&&z>1||Math.abs(z+x*.17-1)<1.6&&x>2&&x<40||Math.abs(z-x*.22-1)<1.6&&x<-2&&x>-40||Math.abs(x+z*.1)<1.8&&z<-1&&z>-60;
    const blocked=(x,z)=>Math.hypot(x,z)<7.6||onRoad(x,z)||Object.values(V.bld).some(b=>Math.hypot(b.anchor.x-x,b.anchor.z-z)<5)||extras.some(e=>Math.hypot(e[0]-x,e[1]-z)<4.2);
    for(let i=0;i<N*3&&k<N;i++){const x=(R()*2-1)*34,z=-30+R()*58;if(blocked(x,z))continue;const s=.5+R()*.6;q.setFromAxisAngle(new T.Vector3(0,1,0),R()*6.283);m4.compose(new T.Vector3(x,0,z),q,new T.Vector3(s,s*(.7+R()*.6),s));im.setMatrixAt(k++,m4)}
    im.count=k;im.receiveShadow=true;S3.add(im);
    // trawa w lesie: rzadsza, wyższa
    const N2=SAVE.lowgfx?1500:night?4500:7000,im2=new T.InstancedMesh(tuft,bm,N2);k=0;
    for(let i=0;i<N2*4&&k<N2;i++){const x=(R()*2-1)*62,z=-62+R()*80;if(!(z<-19||Math.abs(x)>21||(z>12&&Math.abs(x)>14))||blocked(x,z))continue;if(Math.abs(x)<34&&z>-30&&z<18&&R()<.7)continue;
      const s=.6+R()*.7;q.setFromAxisAngle(new T.Vector3(0,1,0),R()*6.283);m4.compose(new T.Vector3(x,0,z),q,new T.Vector3(s,s*(.8+R()*.7),s));im2.setMatrixAt(k++,m4)}
    im2.count=k;im2.receiveShadow=true;S3.add(im2)}
  // --- dym z kominów
  const smM=()=>new T.SpriteMaterial({map:glowTex(),color:night?'#7a7a88':'#cfcac0',transparent:true,depthWrite:false,opacity:0});
  V.smoke=[];V.smokeSrc.forEach(base=>{for(let i=0;i<7;i++){const sp=new T.Sprite(smM());S3.add(sp);V.smoke.push({sp,base,ph:i/7})}});
  V.kcd=true;
}
