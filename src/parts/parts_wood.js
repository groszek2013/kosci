function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function woodTex(W,H,o){
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),R=rng(o.seed);
  const hs=[];let tot=0;for(let i=0;i<o.planks;i++){const v=.75+R()*.5;hs.push(v);tot+=v}
  let y0=0;
  for(let p=0;p<o.planks;p++){
    const ph=hs[p]/tot*H,y1=y0+ph;
    const Lt=o.l+(R()-.5)*o.lv,S=o.s+(R()-.5)*(o.sv||10),Hu=o.h+(R()-.5)*(o.hv||6);
    const gr=g.createLinearGradient(0,y0,0,y1);
    gr.addColorStop(0,`hsl(${Hu} ${S}% ${Lt-4}%)`);gr.addColorStop(.45,`hsl(${Hu} ${S}% ${Lt+2}%)`);gr.addColorStop(1,`hsl(${Hu} ${S}% ${Lt-5}%)`);
    g.fillStyle=gr;g.fillRect(0,y0,W,ph);
    const knots=[];const nk=o.knots?Math.floor(R()*2.3):0;
    for(let k=0;k<nk;k++)knots.push({x:W*(.1+R()*.8),y:y0+ph*(.3+R()*.4),r:Math.min(ph,W)*(.05+R()*.06)});
    g.save();g.beginPath();g.rect(0,y0,W,ph);g.clip();
    const f1=.0015+R()*.003,f2=.008+R()*.012,p1=R()*9,A=ph*(.05+R()*.07);
    for(let y=y0-A*2;y<y1+A*2;y+=o.gap*(.6+R()*1.1)){
      g.beginPath();const a1=R()*9,amp=.5+R()*1.6;
      for(let x=-12;x<=W+12;x+=5){
        let yy=y+A*Math.sin(x*f1+p1+y*.012)+amp*Math.sin(x*f2+a1);
        for(const k of knots){const dx=x-k.x,dy=y-k.y;yy+=Math.sign(dy||1)*k.r*2.4*Math.exp(-(dx*dx)/(k.r*k.r*10))*Math.exp(-(dy*dy)/(k.r*k.r*14))}
        x<0?g.moveTo(x,yy):g.lineTo(x,yy);
      }
      g.strokeStyle=R()<.78?`rgba(22,10,3,${.06+R()*.24})`:`rgba(255,215,160,${.03+R()*.08})`;
      g.lineWidth=(.4+R()*1.3)*o.lw;g.stroke();
    }
    for(const k of knots){
      for(let i=7;i>0;i--){g.beginPath();g.ellipse(k.x,k.y,k.r*i/7*1.7,k.r*i/7,0,0,7);g.strokeStyle=`rgba(25,10,3,${.18+.05*(7-i)})`;g.lineWidth=1.2;g.stroke()}
      g.beginPath();g.ellipse(k.x,k.y,k.r*.5,k.r*.3,0,0,7);g.fillStyle='rgba(20,8,2,.7)';g.fill();
    }
    for(let i=0;i<o.blot;i++){const x=R()*W,y=y0+R()*ph,r=(.05+R()*.18)*W;const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,`rgba(12,5,1,${.06+R()*.12})`);rg.addColorStop(1,'rgba(12,5,1,0)');g.fillStyle=rg;g.fillRect(x-r,y-r,2*r,2*r)}
    for(let i=0;i<o.scratch;i++){const x=R()*W,y=y0+R()*ph,l=(.02+R()*.1)*W,a=(R()-.5)*1.2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l*.5,y+Math.sin(a)*l*.5+(R()-.5)*4,x+Math.cos(a)*l,y+Math.sin(a)*l);g.strokeStyle=`rgba(255,222,175,${.05+R()*.1})`;g.lineWidth=.7;g.stroke()}
    for(let i=0;i<W*ph/90;i++){g.fillStyle=R()<.5?'rgba(0,0,0,.07)':'rgba(255,230,190,.035)';g.fillRect(R()*W,y0+R()*ph,1+R()*2,1)}
    g.restore();
    if(p>0){g.fillStyle='rgba(6,3,1,.9)';g.fillRect(0,y0-o.seam/2,W,o.seam);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,y0+o.seam/2,W,o.seam*.8);g.fillStyle='rgba(255,215,160,.09)';g.fillRect(0,y0-o.seam/2-1,W,1)}
    if(o.nails)for(const nx of [W*.035,W*.965])for(const f of [.3,.7]){
      const x=nx+(R()-.5)*W*.01,y=y0+ph*f,r=Math.max(3,W*.008);
      const rs=g.createRadialGradient(x,y,0,x,y,r*2.6);rs.addColorStop(0,'rgba(90,40,12,.45)');rs.addColorStop(1,'rgba(90,40,12,0)');g.fillStyle=rs;g.fillRect(x-r*3,y-r*3,r*6,r*6);
      const ng=g.createRadialGradient(x-r*.35,y-r*.35,0,x,y,r);ng.addColorStop(0,'#a09c97');ng.addColorStop(.5,'#3c3835');ng.addColorStop(1,'#110d0a');
      g.fillStyle=ng;g.beginPath();g.moveTo(x-r,y-r*.8);g.lineTo(x+r*.9,y-r);g.lineTo(x+r,y+r*.85);g.lineTo(x-r*.85,y+r);g.closePath();g.fill();
    }
    y0=y1;
  }
  for(let i=0;i<(o.stains||0);i++){
    const x=R()*W,y=R()*H,r=(.05+R()*.05)*Math.min(W,H);
    g.fillStyle=`rgba(60,10,8,${.07+R()*.07})`;g.beginPath();g.arc(x,y,r,0,7);g.fill();
    g.strokeStyle=`rgba(70,12,8,${.25+R()*.25})`;g.lineWidth=(1.5+R()*3)*o.lw;const a0=R()*6;
    g.beginPath();g.arc(x,y,r,a0,a0+3.5+R()*2.6);g.stroke();
    g.beginPath();g.arc(x+r*.08,y+r*.05,r*.93,a0+1,a0+2.5);g.lineWidth*=.5;g.stroke();
  }
  for(let i=0;i<(o.wax||0);i++){
    const x=R()*W,y=R()*H,r=(2+R()*6)*o.lw;
    g.fillStyle='rgba(232,216,180,.6)';g.beginPath();g.ellipse(x,y,r*1.4,r,R()*3,0,7);g.fill();
    g.fillStyle='rgba(255,250,235,.3)';g.beginPath();g.arc(x-r*.3,y-r*.3,r*.4,0,7);g.fill();
  }
  return c;
}
function rot(c){const d=document.createElement('canvas');d.width=c.height;d.height=c.width;const g=d.getContext('2d');g.translate(d.width,0);g.rotate(Math.PI/2);g.drawImage(c,0,0);return d}
