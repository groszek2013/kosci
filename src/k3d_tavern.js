/* ================= WNĘTRZE KARCZMY: malowany ekran ze strefami dotyku ================= */
const TAV_IMG={w:941,h:1672};
const TAV_ICON={
  mug:'<path d="M5 6h10v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM15 9h2a3 3 0 0 1 0 6h-2M5 6c0-2 2-3 5-3s5 1 5 3" fill="none" stroke="currentColor" stroke-width="2"/>',
  dice:'<rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="8" r="1.6" fill="currentColor"/><circle cx="16" cy="16" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
  two:'<circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="16" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M12 20c0-4 2-6 4-6 3 0 6 2 6 6" fill="none" stroke="currentColor" stroke-width="2"/>',
  ask:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7v.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="17" r="1.2" fill="currentColor"/>',
  coin:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v10M9 9.5h4.5a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3H15" fill="none" stroke="currentColor" stroke-width="2"/>',
  door:'<path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="15" cy="12" r="1.3" fill="currentColor"/>'};
const TAV_SPOTS={
  ai:{r:[.34,.37,.93,.76],a:[.6,.715],icon:'dice',name:'Graj z karczmarzem',sub:'O grosze, trzy poziomy'},
  local:{r:[0,.46,.31,.70],a:[.155,.57],icon:'two',name:'Gra we dwóch',sub:'Na jednym telefonie'},
  tut:{r:[.66,.28,1,.55],a:[.84,.425],icon:'ask',name:'Samouczek',sub:'Szynkarz wyjaśni zasady'},
  loan:{r:[.43,.30,.62,.47],a:[.51,.305],icon:'coin',name:'Pożycz 50 gr',sub:'Karczmarz da na kredyt',when:()=>SAVE.gr<10&&SAVE.loanDay!==new Date().toISOString().slice(0,10)},
  food:{r:[0,.30,.3,.46],a:[.2,.465],icon:'mug',name:'Strawa i piwo',sub:'Odzyskaj siły'},
  door:{r:[.85,.60,1,1],a:[.875,.82],icon:'door',name:'Wyjście',sub:'Wróć do wioski'}
};
var TAV={el:null,labels:{},ready:false};
function tavBuild(){
  if(TAV.el)return;
  const el=document.createElement('div');el.id='tavern';el.hidden=true;
  el.innerHTML=`<div class="vp-bg"></div><div class="tv-img"><img alt="Wnętrze karczmy"><div class="tv-fx"></div></div><div class="tv-labels"></div>
   <div class="tv-top"><button type="button" class="tv-back" id="tavBack">← Wioska</button><span class="tv-purse" id="tavPurse"></span></div>
   <div class="tv-name">Karczma „Pod Wesołym Kubkiem”</div>`;
  document.body.appendChild(el);TAV.el=el;
  const fx=el.querySelector('.tv-fx');
  // ogień w kominku, świece, latarnie, iskry
  const glows=[[.375,.37,.42,1.9],[.145,.29,.12,2.6],[.177,.43,.1,2.2],[.152,.48,.09,1.7],[.662,.465,.1,1.6],[.783,.37,.08,1.9],[.505,.205,.07,2.3],[.532,.205,.07,1.8],[.643,.205,.07,2.1],[.676,.205,.07,2.5],[.745,.455,.09,2.4]];
  glows.forEach(([x,y,s,d],i)=>{const g=document.createElement('i');g.className='tv-glow'+(i===0?' big':'');Object.assign(g.style,{left:x*100+'%',top:y*100+'%',width:s*100+'%'});g.style.animationDuration=d+'s';g.style.animationDelay=(-i*.37)+'s';fx.appendChild(g)});
  for(let k=0;k<9;k++){const e=document.createElement('i');e.className='tv-ember';e.style.left=(34.5+((k*37)%9))+'%';e.style.top='36.5%';e.style.animationDelay=(-k*.55)+'s';e.style.animationDuration=(2.6+(k%4)*.5)+'s';fx.appendChild(e)}
  for(const [k,sp] of Object.entries(TAV_SPOTS)){const h=document.createElement('button');h.type='button';h.className='vp-hit';h.dataset.k=k;h.setAttribute('aria-label',sp.name);
    const [x0,y0,x1,y1]=sp.r;Object.assign(h.style,{left:x0*100+'%',top:y0*100+'%',width:(x1-x0)*100+'%',height:(y1-y0)*100+'%'});h.onclick=()=>tavTap(k);el.querySelector('.tv-img').appendChild(h);
    const b=document.createElement('button');b.type='button';b.className='vl pl';b.dataset.k=k;
    b.innerHTML=`<b><svg viewBox="0 0 24 24" aria-hidden="true">${TAV_ICON[sp.icon]}</svg>${sp.name}</b><small>${sp.sub}</small>`;b.onclick=()=>tavTap(k);el.querySelector('.tv-labels').appendChild(b);TAV.labels[k]=b}
  $('#tavBack').onclick=tavHide;
  const img=el.querySelector('img');img.onload=()=>{TAV.ready=true;tavGL(img);tavLayout()};img.src='v/karczma.jpg';
  addEventListener('resize',()=>setTimeout(tavLayout,120));
}
function tavLayout(){
  if(!TAV.el||TAV.el.hidden)return;const W=innerWidth,H=innerHeight,ar=TAV_IMG.w/TAV_IMG.h,box=TAV.el.querySelector('.tv-img');
  let w,h;if(W/H<ar*1.35){h=Math.max(H,W/ar);w=h*ar;if(w<W){w=W;h=w/ar}}else{h=H;w=h*ar}
  const x=(W-w)/2,y=Math.min(0,(H-h)*.5);Object.assign(box.style,{width:w+'px',height:h+'px',left:x+'px',top:y+'px'});
  for(const [k,b] of Object.entries(TAV.labels)){const sp=TAV_SPOTS[k],on=!sp.when||sp.when();b.hidden=!on;const hit=TAV.el.querySelector(`.vp-hit[data-k="${k}"]`);if(hit)hit.hidden=!on;if(!on)continue;
    const [ax,ay]=sp.a;let lx=x+ax*w,ly=y+ay*h;const bw=(b.offsetWidth||150)/2+6;lx=Math.max(bw,Math.min(W-bw,lx));ly=Math.max(70,Math.min(H-60,ly));b.style.left=lx+'px';b.style.top=ly+'px'}
  $('#tavPurse').textContent=fmtGr(SAVE.gr);
}
function tavOpen(){tavBuild();TAV.el.hidden=false;document.body.classList.add('intav');tavLayout();requestAnimationFrame(tavLayout);try{sfxUI()}catch(e){}}
function tavHide(){if(!TAV||!TAV.el)return;TAV.el.hidden=true;document.body.classList.remove('intav')}
function tavTap(k){
  try{sfxUI()}catch(e){}
  const hit=TAV.el.querySelector(`.vp-hit[data-k="${k}"]`);if(hit){hit.classList.remove('press');void hit.offsetWidth;hit.classList.add('press')}
  if(k==='door'){tavHide();return}
  if(k==='food'){if(typeof trFood==='function')trFood();return}
  if(k==='ai'){openPrep();return}
  if(k==='tut'){tavHide();startMode('tut');return}
  if(k==='loan'){$('#loanBtn').click();tavLayout();toast('Karczmarz pożyczył Ci 50 groszy. Oddasz, jak wygrasz!');return}
  if(k==='local'){openBuildingSheet('karczma');$('#playLocal').click();return}
}
setInterval(()=>{if(TAV.el&&!TAV.el.hidden&&$('#tavPurse'))$('#tavPurse').textContent=fmtGr(SAVE.gr)},1000);

/* ---------- ożywienie obrazu w WebGL: falujący ogień, migotanie świateł, oddech postaci ---------- */
const TAV_FS=`precision mediump float;
varying vec2 v;uniform sampler2D tex;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float n1(float x){return n(vec2(x,7.3));}
const float AR=1.7768;
float ell(vec2 p,vec2 c,vec2 r){vec2 d=(p-c)/r;return 1.-smoothstep(.55,1.,length(d));}
float box(vec2 p,vec4 b,float f){return smoothstep(b.x,b.x+f,p.x)*(1.-smoothstep(b.z-f,b.z,p.x))*smoothstep(b.y,b.y+f,p.y)*(1.-smoothstep(b.w-f,b.w,p.y));}
vec2 breathe(vec2 p,vec4 b,float anchor,float amp,float sp,float ph){float m=box(p,b,.025);float s=1.+amp*sin(t*sp+ph);p.y=mix(p.y,anchor+(p.y-anchor)/s,m);return p;}
void main(){
 vec2 p=v;
 float mF=ell(p,vec2(.372,.327),vec2(.06,.036));
 p.x+=(n(p*vec2(45.,22.)+vec2(0.,t*2.6))-.5)*.010*mF;
 p.y+=(n(p*vec2(30.,18.)+vec2(3.,t*3.4))-.5)*.012*mF;
 float mH=box(p,vec4(.31,.255,.44,.305),.02);
 p.x+=(n(p*vec2(60.,30.)+vec2(0.,t*2.))-.5)*.0028*mH;
 vec2 C[11];C[0]=vec2(.51,.202);C[1]=vec2(.531,.205);C[2]=vec2(.642,.196);C[3]=vec2(.676,.204);C[4]=vec2(.14,.174);C[5]=vec2(.188,.26);C[6]=vec2(.745,.275);C[7]=vec2(.78,.364);C[8]=vec2(.661,.461);C[9]=vec2(.145,.478);C[10]=vec2(.509,.276);
 for(int i=0;i<11;i++){vec2 d=(p-C[i])*vec2(1.,AR);float m=1.-smoothstep(.0,.016,length(d));float fi=float(i);
   p.x+=(sin(t*(6.+fi*.7)+fi*2.)*.6+(n1(t*3.+fi*5.)-.5))*.0016*m;p.y+=(n1(t*4.+fi)-.5)*.0012*m;}
 p=breathe(p,vec4(.385,.345,.635,.47),.47,.006,1.7,0.);
 p=breathe(p,vec4(.755,.28,.86,.375),.375,.005,1.4,1.3);
 p=breathe(p,vec4(.475,.295,.565,.37),.37,.004,1.2,2.1);
 p=breathe(p,vec4(.565,.295,.72,.37),.37,.004,1.5,.6);
 p=breathe(p,vec4(.04,.315,.27,.41),.41,.004,1.3,3.);
 vec3 c=texture2D(tex,p).rgb;
 float fl=n1(t*2.3)*.6+n1(t*5.1+3.)*.4-.5;
 float dF=length((v-vec2(.372,.34))*vec2(1.,AR));
 float L=exp(-dF*dF/.05)*fl*.22;
 for(int i=0;i<11;i++){vec2 d=(v-C[i])*vec2(1.,AR);float fi=float(i);L+=exp(-dot(d,d)/.0016)*(n1(t*(4.+fi*.3)+fi*9.)-.5)*.35;}
 c*=1.+L;
 c+=vec3(1.,.55,.18)*mF*(.06+.06*fl);
 gl_FragColor=vec4(c,1.);}`;
function tavGL(img){
  try{
    const cv=document.createElement('canvas');cv.className='tv-gl';const gl=cv.getContext('webgl',{alpha:false,antialias:false,premultipliedAlpha:false});if(!gl)return false;
    const sh=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s};
    const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,TAV_FS));gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
    const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    const la=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,2,gl.FLOAT,false,0,0);
    const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);
    [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    const ut=gl.getUniformLocation(pr,'t');
    img.parentNode.insertBefore(cv,img.nextSibling);TAV.gl={gl,cv,ut,last:0};TAV.el.classList.add('glon');
    const t0=performance.now();
    const frame=now=>{if(!TAV.el.hidden&&!document.hidden){const low=!!SAVE.lowgfx;if(!low||now-TAV.gl.last>45){TAV.gl.last=now;
        const r=cv.getBoundingClientRect(),dpr=Math.min(low?1:1.5,devicePixelRatio||1),w=Math.round(r.width*dpr),hh=Math.round(r.height*dpr);
        if(cv.width!==w||cv.height!==hh){cv.width=w;cv.height=hh;gl.viewport(0,0,w,hh)}
        gl.uniform1f(ut,(now-t0)/1000);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}}
      requestAnimationFrame(frame)};
    requestAnimationFrame(frame);return true;
  }catch(e){console.warn('tavern GL',e);return false}
}

/* ---------- karczmarz zagaduje: dymki nad głową ---------- */
const TAV_TALK={
  hello:['Witaj w karczmie „Pod Wesołym Kubkiem”!','O, znowu ty! Siadaj, waćpanie, zagramy.','Wejdź, wejdź, przy ogniu cieplej.','Kości już grzeją się na stole.'],
  evening:['Dobry wieczór! O tej porze kości toczą się najlepiej.','Wieczór, piwo i kości. Czego chcieć więcej?'],
  broke:['Pusta sakiewka? Mogę ci pożyczyć 50 groszy.','Bez groszy nie zagrasz… ale od czego jest kredyt?'],
  rich:['Pełna sakiewka, widzę! Może wyższa stawka?','Ho, ho, bogacz w progach! Zagramy o coś więcej?'],
  idle:['No co tak stoisz? Kości same się nie rzucą.','Słyszałem, że w niedzielę będzie turniej.','Szynkarz mówi, że uczy zasad lepiej niż ja. Kłamie!','Zagrasz partyjkę, czy tylko grzejesz się przy ogniu?','Ostatni gracz wyszedł stąd bez portek. Hehe.','Ja nie oszukuję. Kości oszukują same.','Trzy jedynki to tysiąc punktów. Ja zawsze je wyrzucam.','Stoły w tej karczmie pamiętają niejedną fortunę.'],
  poke:['Ej, nie szturchaj! Lepiej siadaj do gry.','Co? Chcesz zagrać? To siadaj do stołu!','Hehe, łaskocze! Rzucisz kośćmi czy nie?','Uważaj, bo ci rozleję piwo.','Masz szczęście, że jestem w dobrym humorze.','Siadaj, siadaj. Nie gryzę… zazwyczaj.']
};
const TAV_T={timer:0,hide:0,last:''};
function tavPick(list){let t;do{t=list[Math.floor(Math.random()*list.length)]}while(list.length>1&&t===TAV_T.last);TAV_T.last=t;return t}
function tavSay(t,ms){
  if(!TAV.el||TAV.el.hidden)return;let b=TAV.el.querySelector('.tv-say');
  if(!b){b=document.createElement('div');b.className='tv-say';b.setAttribute('role','status');TAV.el.querySelector('.tv-labels').appendChild(b)}
  b.textContent=t;b.classList.remove('show');void b.offsetWidth;b.classList.add('show');tavSayPos();
  try{if(sfxOk()){const t0=ac.currentTime;[0,.07,.14].forEach((d,i)=>pluck(62+[0,3,-2][i],t0+d,.12,1600,sfxG))}}catch(e){}
  clearTimeout(TAV_T.hide);TAV_T.hide=setTimeout(()=>b.classList.remove('show'),ms||4200);
}
function tavSayPos(){const b=TAV.el&&TAV.el.querySelector('.tv-say'),box=TAV.el&&TAV.el.querySelector('.tv-img');if(!b||!box)return;
  const r=box.getBoundingClientRect(),W=innerWidth;let x=r.left+r.width*.515,y=r.top+r.height*.335;const bw=Math.min(260,W-24);b.style.maxWidth=bw+'px';
  const half=(b.offsetWidth||bw)/2;const cx=Math.max(half+10,Math.min(W-half-10,x));b.style.left=cx+'px';b.style.top=y+'px';b.style.setProperty('--tail',(x-cx)+'px')}
function tavGreet(){
  const h=new Date().getHours();let list=TAV_TALK.hello;
  if(SAVE.gr<10&&SAVE.loanDay!==new Date().toISOString().slice(0,10))list=TAV_TALK.broke;else if(SAVE.gr>=1500&&Math.random()<.5)list=TAV_TALK.rich;else if(h>=18&&Math.random()<.5)list=TAV_TALK.evening;
  setTimeout(()=>tavSay(tavPick(list)),700);tavIdleLoop();
}
function tavIdleLoop(){clearTimeout(TAV_T.timer);TAV_T.timer=setTimeout(()=>{if(TAV.el&&!TAV.el.hidden&&!document.querySelector('.ov.show')){tavSay(tavPick(TAV_TALK.idle))}if(TAV.el&&!TAV.el.hidden)tavIdleLoop()},8000+Math.random()*6000)}
(function(){
  const _open=tavOpen,_hide=tavHide,_lay=tavLayout;
  tavOpen=function(){_open();
    if(!TAV.el.querySelector('.vp-hit[data-k="poke"]')){const h=document.createElement('button');h.type='button';h.className='vp-hit';h.dataset.k='poke';h.setAttribute('aria-label','Zagadaj do karczmarza');
      Object.assign(h.style,{left:'43%',top:'33.5%',width:'18%',height:'12%',zIndex:2});h.onclick=e=>{e.stopPropagation();tavSay(tavPick(TAV_TALK.poke));tavIdleLoop()};TAV.el.querySelector('.tv-img').appendChild(h)}
    tavGreet()};
  tavHide=function(){clearTimeout(TAV_T.timer);const b=TAV.el&&TAV.el.querySelector('.tv-say');if(b)b.classList.remove('show');_hide()};
  tavLayout=function(){_lay();tavSayPos()};
})();
