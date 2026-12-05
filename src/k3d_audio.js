/* ================= DŹWIĘK I MUZYKA ================= */
let ambG=null,ac=null,sfxG=null,musG=null,noiseB=null,musA=null;
const VOL={sfx:.8,mus:.5,amb:.4};
try{Object.assign(VOL,JSON.parse(localStorage.getItem('kosci-vol'))||{})}catch(e){}
const saveVol=()=>{try{localStorage.setItem('kosci-vol',JSON.stringify(VOL))}catch(e){}};
function audio(){
  if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
    ac=new C();sfxG=ac.createGain();musG=ac.createGain();sfxG.connect(ac.destination);musG.connect(ac.destination);ambG=ac.createGain();ambG.gain.value=0;ambG.connect(ac.destination);applyVol();
    musA=ac.createAnalyser();musA.fftSize=2048;musG.connect(musA);
    noiseB=ac.createBuffer(1,Math.floor(ac.sampleRate*.3),ac.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
  if(ac.state==='suspended')ac.resume();
  return ac;
}
function applyVol(){if(!ac)return;ambG.gain.setTargetAtTime((VOL.amb==null?.4:VOL.amb)*.9,ac.currentTime,.3);sfxG.gain.setTargetAtTime(VOL.sfx,ac.currentTime,.05);musG.gain.setTargetAtTime(VOL.mus*1.0,ac.currentTime,.1)}
function clack(n){
  try{
    if(VOL.sfx<=0||!audio())return;
    for(let k=0;k<n;k++){
      const t=ac.currentTime+k*0.06+Math.random()*0.05,len=0.05;
      const buf=ac.createBuffer(1,Math.floor(ac.sampleRate*len),ac.sampleRate),d=buf.getChannelData(0);
      for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,4);
      const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
      f.type='bandpass';f.frequency.value=1200+Math.random()*1400;f.Q.value=2.5;g.gain.value=.55;
      src.buffer=buf;src.connect(f);f.connect(g);g.connect(sfxG);src.start(t);
    }
  }catch(e){}
}
/* potrząsanie kubkiem: kości grzechoczą w drewnie */
function shake(dur){
  try{if(VOL.sfx<=0||!audio())return;const n=Math.round(dur/0.045),t0=ac.currentTime;
    for(let k=0;k<n;k++){const t=t0+k*0.045+Math.random()*0.02,len=0.035,amp=.25+.25*Math.sin(Math.PI*k/n);
      const buf=ac.createBuffer(1,Math.floor(ac.sampleRate*len),ac.sampleRate),d=buf.getChannelData(0);
      for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);
      const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.frequency.value=700+Math.random()*900;f.Q.value=3;g.gain.value=amp;
      src.buffer=buf;src.connect(f);f.connect(g);g.connect(sfxG);src.start(t)}
    // głuche uderzenia o ścianki kubka
    for(let k=0;k<3;k++){const t=t0+dur*(k+.5)/3,o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(90,t+.08);g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.1);o.connect(g);g.connect(sfxG);o.start(t);o.stop(t+.12)}
  }catch(e){}
}
/* brzęk monet */
function coinSfx(n=4){
  try{if(VOL.sfx<=0||!audio())return;const t0=ac.currentTime;
    for(let k=0;k<n;k++){const t=t0+k*0.075+Math.random()*0.03,base=2200+Math.random()*1600;
      [1,2.76,5.4].forEach((r,j)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=base*r*(.5+j*.25);
        g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.08/(j+1),t+.003);g.gain.exponentialRampToValueAtTime(.0008,t+.35-j*.08);o.connect(g);g.connect(sfxG);o.start(t);o.stop(t+.4)})}
  }catch(e){}
}
/* gwar karczmy: szum rozmów, trzask ognia, czasem stuk kufla */
let amb={on:false,timer:null,nodes:null};
function ambStart(){
  if(amb.on||!audio())return;amb.on=true;
  const len=ac.sampleRate*4,buf=ac.createBuffer(2,len,ac.sampleRate);
  for(let c=0;c<2;c++){const d=buf.getChannelData(c);let b=0;for(let i=0;i<len;i++){b=(b+.02*(Math.random()*2-1))/1.02;d[i]=b*8}}
  const src=ac.createBufferSource();src.buffer=buf;src.loop=true;
  const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=520;f.Q.value=.7;
  const g=ac.createGain();g.gain.value=.5;const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=.13;lg.gain.value=.18;lfo.connect(lg);lg.connect(g.gain);
  const f2=ac.createBiquadFilter();f2.type='bandpass';f2.frequency.value=900;f2.Q.value=1.4;const g2=ac.createGain();g2.gain.value=.22;const lfo2=ac.createOscillator(),lg2=ac.createGain();lfo2.frequency.value=.37;lg2.gain.value=.15;lfo2.connect(lg2);lg2.connect(g2.gain);
  src.connect(f);f.connect(g);g.connect(ambG);src.connect(f2);f2.connect(g2);g2.connect(ambG);src.start();lfo.start();lfo2.start();
  amb.nodes=[src,lfo,lfo2];
  amb.timer=setInterval(()=>{if(!amb.on||document.hidden)return;const t=ac.currentTime+Math.random()*.5;
    if(Math.random()<.55){for(let k=0;k<1+Math.floor(Math.random()*3);k++){const tt=t+k*.04+Math.random()*.08,b2=ac.createBuffer(1,Math.floor(ac.sampleRate*.012),ac.sampleRate),d=b2.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s2=ac.createBufferSource(),hp=ac.createBiquadFilter(),gg=ac.createGain();hp.type='highpass';hp.frequency.value=1800;gg.gain.value=.25+Math.random()*.25;s2.buffer=b2;s2.connect(hp);hp.connect(gg);gg.connect(ambG);s2.start(tt)}}
    if(Math.random()<.12){const o=ac.createOscillator(),gg=ac.createGain(),fq=600+Math.random()*500;o.type='triangle';o.frequency.value=fq;gg.gain.setValueAtTime(.06,t);gg.gain.exponentialRampToValueAtTime(.0005,t+.25);o.connect(gg);gg.connect(ambG);o.start(t);o.stop(t+.3)}
    if(Math.random()<.06){const o=ac.createOscillator(),gg=ac.createGain(),lp=ac.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(140+Math.random()*60,t);o.frequency.linearRampToValueAtTime(110+Math.random()*40,t+.5);lp.type='lowpass';lp.frequency.value=500;gg.gain.setValueAtTime(0,t);gg.gain.linearRampToValueAtTime(.05,t+.08);gg.gain.exponentialRampToValueAtTime(.001,t+.7);o.connect(lp);lp.connect(gg);gg.connect(ambG);o.start(t);o.stop(t+.75)}
  },700);
}
function ambStop(){if(!amb.on)return;amb.on=false;clearInterval(amb.timer);try{amb.nodes.forEach(n=>n.stop())}catch(e){}amb.nodes=null}
/* instrumenty: lutnia (Karplus-Strong), burdon, bębenek */
const ksCache={};
function ksBuf(m){
  if(ksCache[m])return ksCache[m];
  const sr=ac.sampleRate,f=440*2**((m-69)/12),N=Math.max(2,Math.round(sr/f)),len=Math.floor(sr*1.8),b=ac.createBuffer(1,len,sr),d=b.getChannelData(0);
  const ring=new Float32Array(N);for(let i=0;i<N;i++)ring[i]=(Math.random()*2-1)*.8;
  let idx=0;const decay=.9965-Math.max(0,m-55)*.00012;
  for(let i=0;i<len;i++){const nx=(idx+1)%N;d[i]=ring[idx];ring[idx]=(ring[idx]+ring[nx])*.5*decay;idx=nx}
  return ksCache[m]=b;
}
function pluck(m,t,vol,cut,dest){
  const s=ac.createBufferSource();s.buffer=ksBuf(m);
  const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=cut||2600;
  const g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+1.7);
  s.connect(f);f.connect(g);g.connect(dest||musG);s.start(t);s.stop(t+1.8);
}
function drum(t,v,dest){dest=dest||musG;
  const o=ac.createOscillator(),g=ac.createGain();o.type='sine';
  o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(52,t+.16);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+.28);o.connect(g);g.connect(dest);o.start(t);o.stop(t+.3);
  const n=ac.createBufferSource(),bf=ac.createBiquadFilter(),ng=ac.createGain();n.buffer=noiseB;bf.type='bandpass';bf.frequency.value=700;bf.Q.value=.8;
  ng.gain.setValueAtTime(v*.5,t);ng.gain.exponentialRampToValueAtTime(.0008,t+.09);n.connect(bf);bf.connect(ng);ng.connect(dest);n.start(t);n.stop(t+.12);
}
let drone=null;
function droneOn(){
  if(drone)return;const g=ac.createGain();g.gain.value=0;g.gain.setTargetAtTime(.05,ac.currentTime,1.2);
  const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=520;f.Q.value=.7;f.connect(g);g.connect(musG);
  const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=.23;lg.gain.value=90;lfo.connect(lg);lg.connect(f.frequency);lfo.start();
  const os=[38,45,50].map((m,i)=>{const o=ac.createOscillator();o.type=i===2?'triangle':'sawtooth';o.frequency.value=440*2**((m-69)/12);o.detune.value=(i-1)*4;const og=ac.createGain();og.gain.value=i===2?.5:1;o.connect(og);og.connect(f);o.start();return o});
  drone={g,os:[...os,lfo]};
}
function droneOff(){if(!drone)return;const d=drone;drone=null;d.g.gain.setTargetAtTime(0,ac.currentTime,.4);setTimeout(()=>d.os.forEach(o=>{try{o.stop()}catch(e){}}),2000)}
/* flet: sinus + alikwot, vibrato, oddech */
function flute(m,t,dur,vol,dest){dest=dest||musG;
  const f=440*2**((m-69)/12),o=ac.createOscillator(),o2=ac.createOscillator(),g2=ac.createGain(),g=ac.createGain();
  o.type='sine';o.frequency.value=f;o2.type='triangle';o2.frequency.value=f*2;g2.gain.value=.1;
  const vib=ac.createOscillator(),vg=ac.createGain();vib.frequency.value=5.6;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f*.007,t+Math.min(.3,dur));vib.connect(vg);vg.connect(o.frequency);vg.connect(o2.frequency);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.025);g.gain.setValueAtTime(vol*.85,t+Math.max(.03,dur-.04));g.gain.linearRampToValueAtTime(0,t+dur+.02);
  const n=ac.createBufferSource(),bp=ac.createBiquadFilter(),ng=ac.createGain();n.buffer=noiseB;bp.type='bandpass';bp.frequency.value=Math.min(8000,f*2.5);bp.Q.value=1.5;
  ng.gain.setValueAtTime(vol*.35,t);ng.gain.exponentialRampToValueAtTime(.0008,t+.07);
  o.connect(g);o2.connect(g2);g2.connect(g);g.connect(dest);n.connect(bp);bp.connect(ng);ng.connect(dest);
  [o,o2,vib].forEach(x=>{x.start(t);x.stop(t+dur+.06)});n.start(t);n.stop(t+.09);
}
function tamb(t,v,dest){dest=dest||musG;
  const n=ac.createBufferSource(),hp=ac.createBiquadFilter(),g=ac.createGain();n.buffer=noiseB;hp.type='highpass';hp.frequency.value=6500;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+.11);n.connect(hp);hp.connect(g);g.connect(dest);n.start(t);n.stop(t+.13);
}
/* własna wesoła jiga w G-dur, 6/8: [wysokość MIDI, ósemki] */
const PART_A=[
  [74,1],[71,1],[74,1],[79,1],[78,1],[76,1], [74,2],[71,1],[67,2],[71,1], [72,1],[76,1],[72,1],[69,2],[72,1], [71,1],[69,1],[67,1],[66,1],[67,1],[69,1],
  [74,1],[71,1],[74,1],[79,1],[78,1],[79,1], [81,2],[79,1],[78,2],[76,1], [74,1],[76,1],[78,1],[79,1],[76,1],[74,1], [71,2],[69,1],[67,3]];
const PART_B=[
  [79,2],[78,1],[76,2],[74,1], [72,1],[74,1],[76,1],[74,2],[71,1], [72,2],[76,1],[74,2],[71,1], [69,1],[71,1],[72,1],[74,3],
  [79,2],[78,1],[76,1],[78,1],[79,1], [81,1],[79,1],[78,1],[76,2],[74,1], [72,1],[71,1],[69,1],[74,1],[72,1],[69,1], [67,3],[62,1],[66,1],[69,1]];
const CHORD={G:[55,59,62],C:[55,60,64],D:[54,57,62],Em:[55,59,64],Am:[57,60,64],F:[57,60,65],Dm:[57,62,65],Bb:[58,62,65],A:[57,61,64],Bm:[59,62,66]},
  ROOT={G:43,C:48,D:50,Em:52,Am:45,F:41,Dm:50,Bb:46,A:45,Bm:47};
const CH_A=['G','G','C','D','G','D','D','G'],CH_B=['Em','C','C','D','G','D','C','G'];
/* własne melodie (wszystkie skomponowane do gry): jiga, reel, ballada, marsz */
const TUNES=[
 {name:'Wesoła jiga',e:.155,bar:6,style:'jig',A:PART_A,B:PART_B,cA:CH_A,cB:CH_B},
 {name:'Reel młynarza',e:.13,bar:8,style:'reel',
  A:[[76,1],[72,1],[69,1],[72,1],[76,1],[72,1],[69,1],[72,1], [74,1],[71,1],[67,1],[71,1],[74,1],[71,1],[67,1],[71,1], [76,1],[72,1],[69,1],[72,1],[81,1],[79,1],[76,1],[74,1], [76,2],[74,1],[72,1],[71,2],[67,2],
     [76,1],[72,1],[69,1],[72,1],[76,1],[72,1],[69,1],[72,1], [74,1],[71,1],[67,1],[71,1],[74,1],[76,1],[77,1],[79,1], [81,2],[79,1],[77,1],[76,2],[74,2], [72,1],[71,1],[69,2],[69,4]],
  B:[[79,2],[76,1],[79,1],[84,2],[79,2], [79,1],[77,1],[76,1],[74,1],[71,4], [81,2],[76,1],[81,1],[84,2],[81,2], [79,1],[77,1],[76,1],[74,1],[79,4],
     [77,1],[76,1],[74,1],[72,1],[77,2],[74,2], [76,1],[74,1],[72,1],[71,1],[72,2],[76,2], [74,2],[77,2],[76,1],[74,1],[72,1],[71,1], [69,2],[72,1],[76,1],[69,4]],
  cA:['Am','G','Am','Em','Am','G','F','Am'],cB:['C','G','Am','G','F','C','G','Am']},
 {name:'Ballada o starej kości',e:.26,bar:6,style:'ballad',
  A:[[74,2],[77,2],[76,1],[74,1], [72,4],[69,2], [70,2],[74,2],[72,1],[70,1], [69,6], [74,2],[77,2],[81,2], [79,2],[77,1],[76,1],[72,2], [74,2],[72,2],[70,2], [73,4],[69,2]],
  B:[[77,2],[81,2],[79,1],[77,1], [76,4],[72,2], [74,2],[77,2],[76,1],[74,1], [73,4],[69,2], [74,2],[77,2],[79,2], [81,4],[77,2], [79,2],[77,2],[76,2], [74,6]],
  cA:['Dm','C','Bb','A','Dm','C','Bb','A'],cB:['F','C','Dm','A','Bb','F','C','Dm']},
 {name:'Marsz rycerski',e:.19,bar:8,style:'march',
  A:[[74,2],[74,1],[76,1],[78,2],[74,2], [76,2],[73,2],[69,4], [74,2],[78,2],[81,2],[78,2], [79,2],[76,2],[73,4], [79,2],[79,1],[78,1],[76,2],[74,2], [78,2],[74,2],[69,4], [71,1],[73,1],[74,1],[76,1],[78,2],[76,2], [74,8]],
  B:[[79,4],[78,2],[76,2], [78,4],[74,4], [79,2],[83,2],[81,2],[79,2], [78,2],[76,2],[73,4], [78,2],[81,2],[83,2],[81,2], [79,2],[78,2],[76,4], [76,2],[78,1],[79,1],[76,2],[73,2], [74,8]],
  cA:['D','A','D','A','G','D','A','D'],cB:['G','D','G','A','Bm','G','A','D']}
];
function buildTune(tn){
  const ev=[],E=tn.e,BR=tn.bar;let bar=0;
  const section=(tune,chords,rep)=>{
    let pos=0;tune.forEach(([m,l])=>{ev.push({t:(bar*BR+pos)*E,k:tn.style==='ballad'&&!rep?'L':'f',m,l,oct:rep&&tn.style!=='ballad',dbl:rep&&tn.style==='ballad'});pos+=l});
    chords.forEach((c,i)=>{const t0=(bar+i)*BR*E;
      if(tn.style==='jig'){for(const h of [0,3]){const t=t0+h*E;ev.push({t,k:'b',m:ROOT[c]+(h?7:0)});ev.push({t:t+E,k:'c',c});ev.push({t:t+2*E,k:'c',c});ev.push({t,k:'d',v:h?.32:.5});ev.push({t:t+E,k:'t',v:.08});ev.push({t:t+2*E,k:'t',v:.14})}}
      else if(tn.style==='reel'){for(let q=0;q<8;q++){const t=t0+q*E;if(q%4===0){ev.push({t,k:'b',m:ROOT[c]+(q?7:0)});ev.push({t,k:'d',v:q?.3:.45})}if(q%4===2)ev.push({t,k:'c',c});if(q%2)ev.push({t,k:'t',v:.07+(q===3||q===7?.06:0)})}}
      else if(tn.style==='ballad'){ev.push({t:t0,k:'b',m:ROOT[c]});ev.push({t:t0,k:'d',v:.12});CHORD[c].forEach((m,j)=>ev.push({t:t0+(2+j*1.3)*E,k:'a',m:m+12}))}
      else{for(let q=0;q<8;q+=2){const t=t0+q*E;ev.push({t,k:'b',m:ROOT[c]+(q===4?7:0)});ev.push({t,k:'d',v:q===0?.55:.35});if(q%4===2)ev.push({t,k:'c',c});ev.push({t:t+E,k:'t',v:.06})}ev.push({t:t0+7*E,k:'d',v:.18});ev.push({t:t0+7.5*E,k:'d',v:.22})}
    });
    bar+=chords.length;
  };
  section(tn.A,tn.cA,0);section(tn.A,tn.cA,1);section(tn.B,tn.cB,0);section(tn.B,tn.cB,1);
  return {ev:ev.sort((a,b)=>a.t-b.t),len:bar*BR*E,e:E};
}
const BUILT=TUNES.map(buildTune);
let mus={on:false,timer:null,start:0,idx:0,ti:0};
function musicStart(){
  if(mus.on||VOL.mus<=0||!audio())return;
  mus.on=true;mus.start=ac.currentTime+.15;mus.idx=0;
  mus.timer=setInterval(()=>{
    if(!mus.on)return;const ahead=ac.currentTime+.35;
    for(;;){
      let B=BUILT[mus.ti];
      if(mus.idx>=B.ev.length){mus.start+=B.len+1.6;mus.ti=(mus.ti+1)%BUILT.length;mus.idx=0;B=BUILT[mus.ti]}
      const e=B.ev[mus.idx],t=mus.start+e.t;if(t>ahead)break;
      if(t>ac.currentTime-.05){const E=B.e;
        if(e.k==='f'){flute(e.m,t,e.l*E*.9,.2);if(e.oct)pluck(e.m-12,t,.1,2400)}
        else if(e.k==='L'){pluck(e.m,t,.45,3600);pluck(e.m-12,t,.12,1800);flute(e.m,t,e.l*E*.9,.09)}
        else if(e.k==='a')pluck(e.m,t,.17,2400);
        else if(e.k==='b')pluck(e.m,t,.26,1100);
        else if(e.k==='c')CHORD[e.c].forEach((m,i)=>pluck(m,t+i*.012,.09,2600));
        else if(e.k==='d')drum(t,e.v*.5);
        else tamb(t,e.v);
        if(e.dbl){flute(e.m,t,e.l*E*.95,.15);pluck(e.m-12,t,.12,2000)}
      }
      mus.idx++;
    }
  },50);
}
/* krótkie motywy do zdarzeń w grze (głośność efektów) */
function sfxOk(){return VOL.sfx>0&&audio()}
function sfxFarkle(){try{if(!sfxOk())return;const t=ac.currentTime+.02;[[52,0],[51,.16],[47,.34]].forEach(([m,d])=>pluck(m,t+d,.35,1400,sfxG));drum(t+.34,.5,sfxG)}catch(e){}}
function sfxBank(big){try{if(!sfxOk())return;const t=ac.currentTime+.02;[55,59,62,67].forEach((m,i)=>pluck(m+12,t+i*.05,.22,3000,sfxG));if(big)flute(79,t+.22,.35,.16,sfxG);coinSfx(big?4:2)}catch(e){}}
function sfxHot(){try{if(!sfxOk())return;const t=ac.currentTime+.02;[67,71,74,79,83,86].forEach((m,i)=>{pluck(m,t+i*.06,.2,3600,sfxG);tamb(t+i*.06,.1,sfxG)});flute(91,t+.36,.4,.1,sfxG)}catch(e){}}
function sfxWin(){try{if(!sfxOk())return;const t=ac.currentTime+.05;[[67,0,.18],[71,.18,.18],[74,.36,.18],[79,.54,.7]].forEach(([m,d,l])=>{flute(m+12,t+d,l,.22,sfxG);pluck(m,t+d,.18,2600,sfxG)});drum(t,.6,sfxG);drum(t+.54,.7,sfxG);[0,.09,.18,.27].forEach(d=>tamb(t+.54+d,.14,sfxG))}catch(e){}}
function sfxLose(){try{if(!sfxOk())return;const t=ac.currentTime+.05;[[74,0],[72,.32],[70,.64],[69,.96]].forEach(([m,d])=>{pluck(m,t+d,.26,1800,sfxG);flute(m,t+d,.3,.1,sfxG)});pluck(50,t+.96,.3,900,sfxG)}catch(e){}}
function sfxTick(on){try{if(!sfxOk())return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(on?1500:1000,t);o.frequency.exponentialRampToValueAtTime(on?2100:700,t+.05);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.08);o.connect(g);g.connect(sfxG);o.start(t);o.stop(t+.1)}catch(e){}}
function sfxUI(){try{if(!sfxOk())return;const t=ac.currentTime,len=.03,b=ac.createBuffer(1,Math.floor(ac.sampleRate*len),ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,5);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.frequency.value=900;f.Q.value=4;g.gain.value=.5;s.buffer=b;s.connect(f);f.connect(g);g.connect(sfxG);s.start(t)}catch(e){}}
function musicStop(){mus.on=false;clearInterval(mus.timer)}
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden){musicStop();ambStop()}else{if(VOL.mus>0&&mus.wanted)musicStart();if(VOL.amb>0&&mus.wanted)ambStart()}});
function firstGesture(){mus.wanted=true;if(VOL.mus>0)musicStart();else audio();if(VOL.amb>0)ambStart()}
addEventListener('pointerdown',firstGesture,{once:true});
window.__audio={tune:i=>{if(i!=null){mus.ti=i;mus.idx=0;mus.start=ac.currentTime+.1}return TUNES[mus.ti].name},tap:()=>{const d=ac.createMediaStreamDestination();musG.connect(d);return d.stream},state:()=>({ctx:ac&&ac.state,music:mus.on,amb:amb.on,rec:{scene:REC.scene,mus:REC.cur.mus&&REC.cur.mus.k,amb:REC.cur.amb&&REC.cur.amb.k,playing:Object.keys(REC.buf)},vol:{...VOL}}),level:()=>{if(!musA)return 0;const d=new Float32Array(musA.fftSize);musA.getFloatTimeDomainData(d);let s=0;for(const x of d)s+=x*x;return Math.sqrt(s/d.length)}};

/* ================= NAGRANIA: muzyka i tło dla wioski i karczmy =================
   wioska: a/wioska-muzyka.mp3 + a/wioska-tlo.mp3, karczma (ekran i stół): a/karczma-*.mp3
   Przy stole gra dotychczasowa muzyka syntezowana, a w tle słychać gwar karczmy. */
const REC_FILES={vm:'a/wioska-muzyka.mp3',va:'a/wioska-tlo.mp3',tm:'a/karczma-muzyka.mp3',ta:'a/karczma-tlo.mp3'};
const REC_GAIN={vm:.55,va:.9,tm:.5,ta:.9};
const REC={buf:{},load:{},cur:{mus:null,amb:null},scene:null};
function recScene(){const b=document.body.classList;return b.contains('intav')?'tav':b.contains('vil')?'vil':'game'}
function recGet(k){if(REC.buf[k])return Promise.resolve(REC.buf[k]);if(REC.load[k])return REC.load[k];
  REC.load[k]=fetch(REC_FILES[k]).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(ab=>new Promise((ok,bad)=>ac.decodeAudioData(ab,ok,bad))).then(b=>(REC.buf[k]=b)).catch(e=>{console.warn('audio',k,e);REC.load[k]=null;return null});return REC.load[k]}
function recPlay(ch,k){ // ch: 'mus'|'amb', k: klucz pliku albo null (cisza)
  const cur=REC.cur[ch];if(cur&&cur.k===k)return;
  if(cur){const g=cur.g;try{g.gain.cancelScheduledValues(ac.currentTime);g.gain.setTargetAtTime(0,ac.currentTime,.5);setTimeout(()=>{try{cur.s.stop()}catch(e){}},2500)}catch(e){}}
  REC.cur[ch]=k?{k,s:null,g:null}:null;if(!k||!audio())return;
  const want=REC.cur[ch];
  recGet(k).then(b=>{if(!b||REC.cur[ch]!==want)return;
    const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=.05;s.loopEnd=b.duration-.05;
    g.gain.value=0;s.connect(g);g.connect(ch==='mus'?musG:ambG);s.start(0,.05);g.gain.setTargetAtTime(REC_GAIN[k],ac.currentTime,.6);want.s=s;want.g=g});
}
const _synthMusicStart=musicStart,_synthMusicStop=musicStop,_synthAmbStart=ambStart,_synthAmbStop=ambStop;
const recWantMus=()=>mus.wanted&&VOL.mus>0&&!document.hidden,recWantAmb=()=>mus.wanted&&VOL.amb>0&&!document.hidden;
function recSync(){
  if(!ac)return;const sc=recScene();REC.scene=sc;
  if(recWantMus()){if(sc==='game'){recPlay('mus',null);_synthMusicStart()}else{_synthMusicStop();recPlay('mus',sc==='vil'?'vm':'tm')}}
  else{recPlay('mus',null);_synthMusicStop()}
  recPlay('amb',recWantAmb()?(sc==='vil'?'va':'ta'):null);
}
musicStart=function(){audio();recSync()};
musicStop=function(){_synthMusicStop();recPlay('mus',null)};
ambStart=function(){audio();recSync()};
ambStop=function(){_synthAmbStop();recPlay('amb',null)};
setInterval(()=>{if(ac&&mus.wanted&&recScene()!==REC.scene)recSync()},400);
