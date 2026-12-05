/* ================= KAMPANIA: KARCZMY KRÓLESTWA ================= */
/* --- komiks: rysowane w SVG postacie i tła (własne grafiki) --- */
const INK='#1a0f08';
function fig(o){
  const s=(o.s||1)*.84,f=o.flip?-1:1,sk=o.skin||'#f0c8a0',cc=o.coat||'#6a4a2a',hc=o.hair||'#4a2e18',lc=o.legs||'#3a2a1c';
  const face=o.face||'calm';let g='';
  // nogi albo suknia
  if(o.dress)g+=`<path d="M-26 -62 L-36 0 L36 0 L26 -62 Z" fill="${cc}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  else g+=`<rect x="-17" y="-48" width="13" height="48" rx="3" fill="${lc}" stroke="${INK}" stroke-width="3"/><rect x="4" y="-48" width="13" height="48" rx="3" fill="${lc}" stroke="${INK}" stroke-width="3"/><path d="M-20 -2h17v4h-19zM3 -2h19v4H3z" fill="${INK}"/>`;
  // tułów
  g+=`<path d="M-24 -100 Q-28 -72 -26 -44 L26 -44 Q28 -72 24 -100 Q0 -108 -24 -100 Z" fill="${cc}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  if(o.cloak)g+=`<path d="M-24 -100 Q-40 -60 -34 -36 L-22 -40 Q-26 -70 -18 -98 Z M24 -100 Q40 -60 34 -36 L22 -40 Q26 -70 18 -98 Z" fill="${o.cloak}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  if(!o.dress)g+=`<rect x="-26" y="-56" width="52" height="7" fill="${o.belt||'#2a1a0c'}" stroke="${INK}" stroke-width="2"/><rect x="-4" y="-57" width="8" height="9" fill="#d8b46a" stroke="${INK}" stroke-width="1.5"/>`;
  else g+=`<path d="M-24 -76 Q0 -70 24 -76" stroke="${o.trim||'#d8b46a'}" stroke-width="4" fill="none"/>`;
  // ręce
  const arm=(side,pose)=>{const x=side*24;let d;
    if(pose==='up')d=`M${x} -96 L${x+side*18} -128`;else if(pose==='point')d=`M${x} -96 L${x+side*34} -100`;else if(pose==='hip')d=`M${x} -96 L${x+side*16} -74 L${x+side*4} -58`;else if(pose==='hold')d=`M${x} -96 L${x+side*10} -70 L${x-side*6} -66`;else d=`M${x} -96 L${x+side*6} -56`;
    return `<path d="${d}" stroke="${INK}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${d}" stroke="${o.sleeve||cc}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`};
  g+=arm(-1,o.armL||'down')+arm(1,o.armR||'down');
  // głowa
  g+=`<rect x="-6" y="-112" width="12" height="10" fill="${sk}" stroke="${INK}" stroke-width="2.5"/><circle cx="0" cy="-128" r="18" fill="${sk}" stroke="${INK}" stroke-width="3"/>`;
  if(o.hat!=='hood'&&o.hat!=='helm'&&o.hat!=='veil')g+=o.bald?`<path d="M-17 -126 Q-20 -138 -14 -142 M17 -126 Q20 -138 14 -142" stroke="${hc}" stroke-width="6" fill="none" stroke-linecap="round"/>`:`<path d="M-18 -126 Q-20 -148 0 -147 Q20 -148 18 -126 Q12 -140 0 -139 Q-12 -140 -18 -126 Z" fill="${hc}" stroke="${INK}" stroke-width="2.5"/>`;
  // twarz
  const br={calm:['M-11 -135 L-4 -135','M4 -135 L11 -135'],happy:['M-11 -136 Q-7 -139 -3 -136','M3 -136 Q7 -139 11 -136'],angry:['M-12 -138 L-3 -134','M3 -134 L12 -138'],sly:['M-11 -135 L-3 -136','M3 -138 L11 -134'],sad:['M-12 -134 L-3 -138','M3 -138 L12 -134'],shock:['M-11 -140 Q-7 -142 -3 -140','M3 -140 Q7 -142 11 -140']}[face];
  const mouth={calm:'M-6 -118 L6 -118',happy:'M-8 -120 Q0 -112 8 -120',angry:'M-7 -116 Q0 -121 7 -116',sly:'M-7 -118 Q2 -116 8 -121',sad:'M-7 -116 Q0 -121 7 -116',shock:'M-4 -119 a4 5 0 1 0 8 0 a4 5 0 1 0 -8 0'}[face];
  g+=`<path d="${br[0]} ${br[1]}" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/><circle cx="-7" cy="-129" r="2.4" fill="${INK}"/><circle cx="7" cy="-129" r="2.4" fill="${INK}"/><path d="M-1 -127 L-3 -122 L1 -122" stroke="${INK}" stroke-width="1.8" fill="none"/><path d="${mouth}" stroke="${INK}" stroke-width="2.5" fill="${face==='shock'?INK:'none'}" stroke-linecap="round"/>`;
  if(o.cheeks)g+=`<circle cx="-11" cy="-121" r="3" fill="#e88a7a88"/><circle cx="11" cy="-121" r="3" fill="#e88a7a88"/>`;
  if(o.beard)g+=`<path d="M-17 -126 Q-18 ${o.beard==='long'?-92:-106} 0 ${o.beard==='long'?-88:-102} Q18 ${o.beard==='long'?-92:-106} 17 -126 Q12 -116 6 -114 Q0 -110 -6 -114 Q-12 -116 -17 -126 Z" fill="${o.beardC||hc}" stroke="${INK}" stroke-width="2.5"/><path d="${mouth}" stroke="${INK}" stroke-width="2.5" fill="none"/>`;
  if(o.goatee)g+=`<path d="M-5 -114 L0 -100 L5 -114 Z" fill="${hc}" stroke="${INK}" stroke-width="2"/><path d="M-9 -119 Q0 -116 9 -119" stroke="${hc}" stroke-width="3" fill="none"/>`;
  if(o.scar)g+=`<path d="M8 -140 L13 -122" stroke="#9a3a2a" stroke-width="2.5"/>`;
  if(o.patch)g+=`<path d="M-18 -136 L18 -128" stroke="${INK}" stroke-width="2"/><ellipse cx="7" cy="-130" rx="6" ry="5" fill="${INK}"/>`;
  // nakrycie głowy
  const H={cap:`<path d="M-20 -136 Q-22 -156 2 -156 Q26 -154 22 -138 Q30 -136 28 -132 L-20 -134 Z" fill="${o.hatC||'#9a2a22'}" stroke="${INK}" stroke-width="3"/><path d="M14 -154 q10 -8 16 2" stroke="#e8e0c8" stroke-width="3" fill="none"/>`,
    straw:`<ellipse cx="0" cy="-140" rx="34" ry="7" fill="#d8b860" stroke="${INK}" stroke-width="3"/><path d="M-16 -141 Q-14 -160 0 -160 Q14 -160 16 -141 Z" fill="#e2c46e" stroke="${INK}" stroke-width="3"/><path d="M-15 -146 h30" stroke="#8a3a22" stroke-width="3"/>`,
    hood:`<path d="M-24 -116 Q-30 -156 0 -158 Q30 -156 24 -116 Q20 -104 14 -104 L14 -126 Q14 -144 0 -144 Q-14 -144 -14 -126 L-14 -104 Q-20 -104 -24 -116 Z" fill="${o.hatC||cc}" stroke="${INK}" stroke-width="3"/>`,
    helm:`<path d="M-21 -128 Q-22 -154 0 -155 Q22 -154 21 -128 Z" fill="#9a9aa2" stroke="${INK}" stroke-width="3"/><path d="M-30 -128 h60" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-30 -128 h60" stroke="#b8b8c0" stroke-width="3.5" stroke-linecap="round"/><path d="M0 -154 v24" stroke="#6a6a72" stroke-width="2"/>`,
    tonsure:`<path d="M-19 -128 Q-20 -142 -12 -146 M19 -128 Q20 -142 12 -146" stroke="${hc}" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    veil:`<path d="M-22 -128 Q-24 -154 0 -154 Q24 -154 22 -128 L28 -96 L-28 -96 Z" fill="${o.hatC||'#f0e8d8'}" stroke="${INK}" stroke-width="3"/><circle cx="0" cy="-128" r="16" fill="${sk}" stroke="${INK}" stroke-width="2.5"/><path d="M-16 -140 Q0 -150 16 -140" stroke="${INK}" stroke-width="2.5" fill="none"/><path d="M-11 -135 Q-7 -137 -3 -135 M3 -135 Q7 -137 11 -135" stroke="${INK}" stroke-width="2.2"/><circle cx="-7" cy="-129" r="2.3" fill="${INK}"/><circle cx="7" cy="-129" r="2.3" fill="${INK}"/><path d="${mouth}" stroke="#9a2a22" stroke-width="2.5" fill="none"/><path d="M-14 -148 L-8 -158 L0 -150 L8 -158 L14 -148 Z" fill="#e0b84a" stroke="${INK}" stroke-width="2"/>`,
    devil:`<path d="M-24 -116 Q-30 -156 0 -158 Q30 -156 24 -116 Q20 -104 14 -104 L14 -126 Q14 -144 0 -144 Q-14 -144 -14 -126 L-14 -104 Q-20 -104 -24 -116 Z" fill="#1e1416" stroke="${INK}" stroke-width="3"/><path d="M-14 -126 Q-14 -144 0 -144 Q14 -144 14 -126" stroke="#a82222" stroke-width="3" fill="none"/><path d="M-12 -150 l-8 -12 l12 6 Z M12 -150 l8 -12 l-12 6 Z" fill="#a82222" stroke="${INK}" stroke-width="2"/>`};
  if(o.hat&&H[o.hat])g+=H[o.hat];
  if(o.prop==='mug')g+=`<g transform="translate(${-30} -72)"><rect x="-8" y="-12" width="16" height="20" rx="2" fill="#8a5a2e" stroke="${INK}" stroke-width="2.5"/><path d="M8 -6 q8 0 8 6 q0 6 -8 6" stroke="${INK}" stroke-width="2.5" fill="none"/><ellipse cx="0" cy="-12" rx="9" ry="4" fill="#f4ecd8" stroke="${INK}" stroke-width="2"/></g>`;
  if(o.prop==='die')g+=`<g transform="translate(${o.armR==='up'?42:30} ${o.armR==='up'?-134:-102}) rotate(15)"><rect x="-8" y="-8" width="16" height="16" rx="3" fill="#fff6e0" stroke="${INK}" stroke-width="2.5"/><circle r="2" fill="${INK}"/><circle cx="-4" cy="-4" r="1.6" fill="${INK}"/><circle cx="4" cy="4" r="1.6" fill="${INK}"/></g>`;
  if(o.prop==='staff')g+=`<path d="M-34 -150 L-30 0" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-34 -150 L-30 0" stroke="#8a6238" stroke-width="3.5" stroke-linecap="round"/>`;
  if(o.prop==='sword')g+=`<path d="M30 -60 L36 4" stroke="${INK}" stroke-width="6"/><path d="M30 -60 L36 4" stroke="#c8c8d0" stroke-width="3"/><path d="M22 -60 h18" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  if(o.prop==='scroll')g+=`<g transform="translate(-28 -70) rotate(-12)"><rect x="-14" y="-9" width="28" height="18" fill="#efe0b8" stroke="${INK}" stroke-width="2.5"/><circle cx="0" cy="9" r="4" fill="#a82222" stroke="${INK}" stroke-width="1.5"/></g>`;
  if(o.prop==='bag')g+=`<g transform="translate(-30 -60)"><path d="M-10 -8 Q-16 10 0 12 Q16 10 10 -8 Z" fill="#9a6a3a" stroke="${INK}" stroke-width="2.5"/><path d="M-9 -8 h18" stroke="#d8b46a" stroke-width="3"/></g>`;
  return `<g transform="translate(${o.x} ${o.y!=null?o.y:234}) scale(${f*s} ${s})">${g}</g>`;
}
const HT=`<pattern id="ht" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.1" fill="#000"/></pattern>`;
function sceneBg(k){
  const sky=(a,b)=>`<defs><linearGradient id="sk${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>${HT}</defs><rect width="360" height="240" fill="url(#sk${k})"/>`;
  const wall=(c1,c2)=>`<defs>${HT}</defs><rect width="360" height="240" fill="${c1}"/>`+[0,1,2,3,4,5,6,7,8].map(i=>`<rect x="${i*42-8}" y="0" width="40" height="240" fill="${i%2?c1:c2}" stroke="${INK}" stroke-width="2"/>`).join('')+`<rect y="0" width="360" height="16" fill="#3a2414" stroke="${INK}" stroke-width="3"/><rect y="66" width="360" height="12" fill="#3a2414" stroke="${INK}" stroke-width="3"/>`;
  const table=`<path d="M-10 196 L370 196 L370 240 L-10 240 Z" fill="#7a4e28" stroke="${INK}" stroke-width="3"/><path d="M-10 196 L370 196" stroke="#a87a48" stroke-width="3"/><path d="M0 214 h360" stroke="#5a3818" stroke-width="2"/>`;
  const candle=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-6" y="-26" width="12" height="26" fill="#f4ecd8" stroke="${INK}" stroke-width="2.5"/><path d="M0 -26 q-6 -10 0 -20 q6 10 0 20" fill="#ffc04a" stroke="${INK}" stroke-width="2"/><circle cx="0" cy="-34" r="20" fill="#ffd27a33"/></g>`;
  const B={
    home:`${wall('#6a4a30','#5e4028')}<rect x="226" y="96" width="84" height="64" fill="#1e2a40" stroke="${INK}" stroke-width="4"/><path d="M268 96v64M226 128h84" stroke="${INK}" stroke-width="4"/><circle cx="292" cy="112" r="7" fill="#f4ecd8"/><rect x="0" y="170" width="190" height="70" fill="#8a5a30" stroke="${INK}" stroke-width="3"/><rect x="6" y="150" width="60" height="34" rx="8" fill="#e8e0d0" stroke="${INK}" stroke-width="3"/><path d="M0 182 Q90 168 190 184 L190 240 L0 240 Z" fill="#7a3a2a" stroke="${INK}" stroke-width="3"/>${candle(330,196)}`,
    village:`${sky('#9ad0f0','#e8f4f0')}<circle cx="300" cy="44" r="20" fill="#ffe680" stroke="${INK}" stroke-width="3"/><path d="M0 170 Q90 130 180 160 Q270 130 360 158 L360 240 L0 240 Z" fill="#7ab060" stroke="${INK}" stroke-width="3"/><g><rect x="40" y="110" width="150" height="90" fill="#d8c09a" stroke="${INK}" stroke-width="3"/><path d="M28 116 L115 56 L202 116 Z" fill="#c8a050" stroke="${INK}" stroke-width="3"/><path d="M50 106 L115 64 L180 106" stroke="#a87a30" stroke-width="2" fill="none"/><rect x="100" y="150" width="30" height="50" fill="#6a4020" stroke="${INK}" stroke-width="3"/><rect x="56" y="130" width="26" height="22" fill="#ffd27a" stroke="${INK}" stroke-width="3"/><rect x="150" y="130" width="26" height="22" fill="#ffd27a" stroke="${INK}" stroke-width="3"/><path d="M190 120 h28" stroke="${INK}" stroke-width="4"/><rect x="204" y="124" width="30" height="24" fill="#efe0b8" stroke="${INK}" stroke-width="2.5"/><path d="M212 142 q6 -14 14 -6 q-2 6 -8 4 l2 6z" fill="#c03a2a" stroke="${INK}" stroke-width="1.5"/></g><path d="M0 214 Q180 200 360 222 L360 240 L0 240 Z" fill="#c8a870" stroke="${INK}" stroke-width="3"/>`,
    mill:`${sky('#f0c890','#f8ecd0')}<path d="M0 176 Q120 150 240 170 Q300 160 360 172 L360 240 L0 240 Z" fill="#c8b060" stroke="${INK}" stroke-width="3"/><path d="M0 196 l20 -18 l20 18 l20 -18 l20 18 l20 -18 l20 18" stroke="#a89040" stroke-width="2" fill="none"/><path d="M240 180 L256 92 L292 92 L308 180 Z" fill="#e8dcc0" stroke="${INK}" stroke-width="3"/><path d="M250 92 L274 66 L298 92 Z" fill="#9a5a30" stroke="${INK}" stroke-width="3"/><g transform="translate(274 100)" stroke="${INK}" stroke-width="3"><path d="M0 0 L-60 -40 L-52 -50 Z" fill="#efe0b8"/><path d="M0 0 L40 -64 L52 -56 Z" fill="#efe0b8"/><path d="M0 0 L60 40 L52 50 Z" fill="#efe0b8"/><path d="M0 0 L-40 64 L-52 56 Z" fill="#efe0b8"/><circle r="6" fill="#6a4020"/></g><rect x="264" y="146" width="20" height="34" fill="#6a4020" stroke="${INK}" stroke-width="3"/>`,
    cross:`${sky('#e8a070','#f8dcb0')}<circle cx="70" cy="150" r="34" fill="#ffcc66" stroke="${INK}" stroke-width="3"/><path d="M0 160 Q180 140 360 160 L360 240 L0 240 Z" fill="#6a8a4a" stroke="${INK}" stroke-width="3"/><path d="M150 240 L176 160 L188 160 L230 240 Z" fill="#c8a870" stroke="${INK}" stroke-width="3"/><path d="M0 200 L176 168 L188 168 L360 196 L360 210 L188 176 L176 176 L0 214 Z" fill="#c8a870" stroke="${INK}" stroke-width="3"/><path d="M290 220 L290 110" stroke="${INK}" stroke-width="8"/><path d="M290 220 L290 110" stroke="#8a6238" stroke-width="4"/><path d="M256 118 h62 l12 9 l-12 9 h-62 Z" fill="#c8a060" stroke="${INK}" stroke-width="3"/><path d="M324 146 h-62 l-12 9 l12 9 h62 Z" fill="#c8a060" stroke="${INK}" stroke-width="3"/><path d="M20 120 l14 -40 l14 40 z M44 126 l12 -30 l12 30z" fill="#3a5a30" stroke="${INK}" stroke-width="3"/>`,
    tavern:`${wall('#7a5234','#6a4630')}<rect x="250" y="20" width="70" height="40" fill="#2a1a10" stroke="${INK}" stroke-width="3"/><g fill="#c8a060" stroke="${INK}" stroke-width="2"><rect x="30" y="26" width="18" height="30"/><rect x="54" y="30" width="18" height="26"/><rect x="78" y="24" width="18" height="32"/></g>${table}${candle(320,200)}`,
    raven:`${wall('#4a3426','#3e2c20')}<rect width="360" height="240" fill="#1a0a1a" opacity=".25"/><path d="M262 24 q20 -10 40 4 q-10 4 -14 12 q-4 -10 -26 -16z" fill="${INK}"/><circle cx="292" cy="22" r="2" fill="#ffd27a"/><g transform="translate(40 26)"><path d="M0 0 h40 v30 h-40z" fill="#5a2a2a" stroke="${INK}" stroke-width="3"/><path d="M6 6 l28 18 M34 6 l-28 18" stroke="#c8c8d0" stroke-width="3"/></g>${table}${candle(40,200)}`,
    abbey:`<defs>${HT}</defs><rect width="360" height="240" fill="#8a8478"/>`+[0,1,2,3].map(i=>`<path d="M${i*96} 240 V90 Q${i*96+40} 30 ${i*96+80} 90 V240" fill="#3a3630" stroke="${INK}" stroke-width="4"/>`).join('')+`<path d="M0 0 h360 v20 h-360z" fill="#6a645a" stroke="${INK}" stroke-width="3"/>`+[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*48} 20 v220" stroke="#7a7468" stroke-width="2"/>`).join('')+`${table}${candle(180,198)}`,
    castle:`${sky('#7ab0e0','#d8ecf8')}<path d="M0 190 L360 190 L360 240 L0 240 Z" fill="#8a9a6a" stroke="${INK}" stroke-width="3"/><g fill="#b8b0a0" stroke="${INK}" stroke-width="3"><rect x="70" y="80" width="220" height="110"/><rect x="40" y="50" width="56" height="140"/><rect x="264" y="50" width="56" height="140"/><path d="M40 50 v-12 h12 v12 h10 v-12 h12 v12 h10 v-12 h12 v12z M264 50 v-12 h12 v12 h10 v-12 h12 v12 h10 v-12 h12 v12z"/></g><path d="M150 190 v-50 q30 -30 60 0 v50z" fill="#3a2414" stroke="${INK}" stroke-width="3"/><path d="M68 50 V14 M292 50 V14" stroke="${INK}" stroke-width="3"/><path d="M68 14 l26 8 l-26 8z M292 14 l26 8 l-26 8z" fill="#a82222" stroke="${INK}" stroke-width="2"/>`,
    hall:`<defs>${HT}</defs><rect width="360" height="240" fill="#6a4a3a"/>`+[0,1,2,3,4,5].map(i=>`<rect x="${i*64}" y="0" width="60" height="240" fill="#7a5a48" stroke="${INK}" stroke-width="2"/>`).join('')+`<path d="M150 10 h60 v90 l-30 16 l-30 -16z" fill="#a82222" stroke="${INK}" stroke-width="3"/><path d="M180 30 l10 20 h-20z" fill="#e0b84a" stroke="${INK}" stroke-width="2"/>${table}${candle(60,200)}${candle(300,200)}`,
    night:`${sky('#141428','#3a2440')}<circle cx="290" cy="44" r="22" fill="#f0ecd0" stroke="${INK}" stroke-width="3"/><circle cx="282" cy="38" r="4" fill="#d8d0b0"/><path d="M0 180 Q180 166 360 182 L360 240 L0 240 Z" fill="#1e2a1e" stroke="${INK}" stroke-width="3"/><g><rect x="70" y="100" width="150" height="90" fill="#3a2a2a" stroke="${INK}" stroke-width="3"/><path d="M56 106 L145 46 L234 106 Z" fill="#2a1a1a" stroke="${INK}" stroke-width="3"/><rect x="86" y="122" width="26" height="22" fill="#ff5a3a" stroke="${INK}" stroke-width="3"/><rect x="178" y="122" width="26" height="22" fill="#ff5a3a" stroke="${INK}" stroke-width="3"/><rect x="130" y="140" width="30" height="50" fill="#1a0e0e" stroke="${INK}" stroke-width="3"/><path d="M220 112 h30" stroke="${INK}" stroke-width="4"/><rect x="236" y="116" width="30" height="24" fill="#1a1010" stroke="#a82222" stroke-width="2.5"/><path d="M244 120 l-3 -6 l6 4z M258 120 l3 -6 l-6 4z" fill="#a82222"/></g>`,
    devil:`${wall('#3a1e1e','#321818')}<rect width="360" height="240" fill="#ff2a00" opacity=".07"/><path d="M250 20 h80 v50 h-80z" fill="#1a0e0e" stroke="${INK}" stroke-width="3"/><path d="M270 60 q20 -40 40 0" stroke="#ff5a3a" stroke-width="3" fill="none"/>${table}${candle(30,200)}${candle(330,200)}`,
    homecoming:`${sky('#ffc890','#fff0d8')}<path d="M0 176 Q180 150 360 176 L360 240 L0 240 Z" fill="#7ab060" stroke="${INK}" stroke-width="3"/><g><rect x="90" y="96" width="180" height="100" fill="#e8d0a0" stroke="${INK}" stroke-width="3"/><path d="M76 102 L180 36 L284 102 Z" fill="#b8763a" stroke="${INK}" stroke-width="3"/><rect x="164" y="140" width="32" height="56" fill="#6a4020" stroke="${INK}" stroke-width="3"/><rect x="108" y="120" width="30" height="24" fill="#ffd27a" stroke="${INK}" stroke-width="3"/><rect x="222" y="120" width="30" height="24" fill="#ffd27a" stroke="${INK}" stroke-width="3"/><rect x="140" y="62" width="80" height="24" fill="#efe0b8" stroke="${INK}" stroke-width="2.5"/><g transform="translate(180 74)"><rect x="-8" y="-8" width="16" height="16" rx="3" fill="#fff6e0" stroke="${INK}" stroke-width="2"/><circle r="2" fill="${INK}"/></g></g>`};
  return B[k]||B.tavern;
}
function panelSVG(p){
  const figs=(p.figs||[]).map(fig).join('');
  const extra=p.extra||'';
  return `<svg viewBox="0 0 360 240" preserveAspectRatio="xMidYMid slice" class="cpanel">${sceneBg(p.bg)}${extra}${p.fx==='burst'?`<path d="M180 120 l14 -40 l6 34 l30 -26 l-12 34 l38 -6 l-32 20 l30 18 l-38 -2 l14 32 l-30 -22 l-6 34 l-14 -32 l-20 30 l4 -36 l-34 18 l22 -28 l-38 -4 l34 -16 l-28 -26 l36 10 l-6 -38 z" fill="#ffe680" stroke="${INK}" stroke-width="3" opacity=".85"/>`:''}${figs}<rect width="360" height="240" fill="url(#ht)" opacity=".07"/></svg>`;
}
/* --- postacie --- */
const HERO={coat:'#4a6a3a',cloak:'#2e4a2a',hair:'#6a3e1c',hat:'hood',hatC:'#3e5a32',legs:'#4a3a2a'};
const hero=(x,o={})=>Object.assign({x},HERO,o);
const CAMP_DEF=[
 {id:'kogut',tavern:'Karczma „Pod Kogutem”',place:'Wieś Brzezinka',name:'Bartek Pastuch',diff:'easy',skin:'oak',spec:[],target:1500,rew:60,
  look:{coat:'#b8863a',hair:'#d8a050',hat:'straw',face:'happy',cheeks:true,legs:'#6a5030'},
  blurb:'Wesoły pastuch, który gra dla zabawy. Ryzykuje bez opamiętania.',
  lines:{start:['Hej! Zagramy? Owce poczekają!','Kości lubią wesołych!'],myFarkle:['Ojej! Znowu nic!','Owce by lepiej rzuciły…'],yourFarkle:['Hihi, pudełko!','Nie martw się, to tylko grosze!'],myBank:['Do torby, do torby!','Ha, nieźle mi idzie!'],yourBank:['O rety, ale rzut!','Dobrze ci idzie, wędrowcze!'],win:['Hura! Owce będą dumne!'],lose:['Dobrześ grał! Idź do młyna, Jaśko gra lepiej ode mnie.']},
  pre:[{bg:'village',cap:'Wieś Brzezinka. Pierwszy przystanek w drodze do odzyskania dziadkowej karczmy.',figs:[hero(110),{x:250,...{coat:'#b8863a',hair:'#d8a050',hat:'straw',face:'happy',cheeks:true,legs:'#6a5030',armR:'up',prop:'staff'}}],say:[{x:62,y:14,t:'Hej, wędrowcze! Grasz w kości? Nikt tu ze mną nie chce grać!',side:'r'}]},
       {bg:'tavern',figs:[hero(100,{armR:'point'}),{x:262,flip:true,coat:'#b8863a',hair:'#d8a050',hat:'straw',face:'happy',cheeks:true,legs:'#6a5030',prop:'mug'}],say:[{x:6,y:10,t:'Zagram. Ale uprzedzam, szukam mistrzów, nie zabawy.',side:'l'},{x:56,y:44,t:'Hehe, każdy mistrz kiedyś zaczynał! Do 1500, dobrze?',side:'r'}]}],
  post:'Bartek się śmieje i klepie cię po plecach: „W młynie za wzgórzem mieszka Jaśko. On zna się na kościach jak nikt we wsi”.'},
 {id:'mlyn',tavern:'Gospoda „Złoty Kłos”',place:'Młyn za wzgórzem',name:'Młynarz Jaśko',diff:'easy',skin:'bone',spec:['krzywa','krzywa'],target:2000,rew:80,
  look:{coat:'#e8e0cc',hair:'#8a7a6a',beard:'short',beardC:'#9a8a78',face:'calm',hat:'cap',hatC:'#c8b890',legs:'#6a6050'},
  blurb:'Spokojny i cierpliwy. Ma dwie krzywe kości, na których jedynka wypada częściej.',
  lines:{start:['Mąka i kości, oba wymagają cierpliwości.','Siadaj, siadaj.'],myFarkle:['Hm. Wiatr ucichł.','Bywa i tak.'],yourFarkle:['Za szybko mielisz, młody.','Cierpliwości.'],myBank:['Worek do worka.','Powoli, a do celu.'],yourBank:['Ho, ho, zacnie.','Dobra robota.'],win:['Cierpliwość popłaca.'],lose:['Masz rękę do kości. Idź na rozstaje, do kramarza Wita.']},
  pre:[{bg:'mill',cap:'Młyn za wzgórzem. Skrzypią skrzydła, pachnie świeżą mąką.',figs:[hero(70),{x:180,coat:'#e8e0cc',hair:'#8a7a6a',beard:'short',beardC:'#9a8a78',hat:'cap',hatC:'#c8b890',legs:'#6a6050',prop:'bag',flip:true}],say:[{x:40,y:12,t:'Bartek cię przysłał? Ha! To pewnie już z nim wygrałeś.',side:'r'}]},
       {bg:'tavern',figs:[hero(96,{face:'sly'}),{x:262,flip:true,coat:'#e8e0cc',hair:'#8a7a6a',beard:'short',beardC:'#9a8a78',hat:'cap',hatC:'#c8b890',legs:'#6a6050',armR:'up',prop:'die'}],say:[{x:50,y:8,t:'Moje kości są stare i krzywe jak ja. Jedynka je lubi.',side:'r'},{x:4,y:46,t:'To uczciwie, że mówisz. Gramy!',side:'l'}]}],
  post:'Jaśko kiwa głową: „Na rozstajach handluje kramarz Wit. Zna wszystkie drogi i wszystkich graczy w okolicy”.'},
 {id:'rozstaje',tavern:'Karczma „Na Rozstajach”',place:'Rozstaje dróg',name:'Kramarz Wit',diff:'normal',skin:'gold',spec:['kupiec'],target:2000,rew:100,
  look:{coat:'#7a3a6a',hair:'#3a2a1a',hat:'cap',hatC:'#2a4a7a',face:'sly',legs:'#3a3040',belt:'#d8b46a'},
  blurb:'Sprytny kupiec, liczy każdy grosz. Ma kość kupca, na której częściej wypada piątka.',
  lines:{start:['Dobicie targu? Zagrajmy!','Każda gra to interes.'],myFarkle:['Strata, czysta strata!','Tego nie ma w księgach…'],yourFarkle:['Ha, zła inwestycja!','Pudło kosztuje, przyjacielu.'],myBank:['Zysk do szkatułki!','Liczę, liczę…'],yourBank:['Hm, nieźle kalkulujesz.','Drogo mnie to kosztuje.'],win:['Interes się opłacił!'],lose:['Kupiec zawsze płaci długi. Szukasz Wojsława? Najpierw najemnik z „Kruka”.']},
  pre:[{bg:'cross',cap:'Rozstaje dróg. Tu spotykają się kupcy z całego królestwa.',figs:[hero(80),{x:200,coat:'#7a3a6a',hair:'#3a2a1a',hat:'cap',hatC:'#2a4a7a',face:'sly',legs:'#3a3040',belt:'#d8b46a',armR:'point',flip:true}],say:[{x:30,y:10,t:'Wędrowiec! Mam wszystko: noże, sukno, pierniki… i kości!',side:'r'}]},
       {bg:'tavern',figs:[hero(96,{face:'angry'}),{x:262,flip:true,coat:'#7a3a6a',hair:'#3a2a1a',hat:'cap',hatC:'#2a4a7a',face:'sly',legs:'#3a3040',belt:'#d8b46a',prop:'scroll'}],say:[{x:4,y:8,t:'Szukam Czarnego Wojsława. Wygrał karczmę mojego dziadka.',side:'l'},{x:48,y:46,t:'Wojsław? Taka wiedza drogo kosztuje… Wygraj, to powiem.',side:'r'}]}],
  post:'Wit zniża głos: „Wojsław siedzi w karczmie Pod Diabłem. Nie wpuści byle kogo. Zdobądź szacunek najemnika Radzima z karczmy Pod Czarnym Krukiem”.'},
 {id:'kruk',tavern:'Karczma „Pod Czarnym Krukiem”',place:'Trakt przez las',name:'Najemnik Radzim',diff:'normal',skin:'iron',spec:['diabel','diabel'],target:3000,rew:140,
  look:{coat:'#5a5a62',hair:'#2a2420',hat:'helm',face:'angry',scar:true,beard:'short',beardC:'#2a2420',legs:'#2a2a30',sleeve:'#7a7a82',prop:'sword'},
  blurb:'Twardy żołnierz, gra jak walczy. Dwie kości diabła, częste szóstki.',
  lines:{start:['Siadaj. Nie lubię gadać.','Gramy do 3000. Bez litości.'],myFarkle:['Psiakrew!','Hmpf.'],yourFarkle:['Ha! Padłeś.','Słabo, wędrowcze.'],myBank:['Biorę.','Moje.'],yourBank:['Hm. Masz jaja.','Nieźle się bijesz.'],win:['Wracaj, jak urośniesz.'],lose:['Wygrałeś uczciwie. Szacunek. W klasztorze jest mnich, którego nikt nie pokonał.']},
  pre:[{bg:'raven',cap:'Karczma Pod Czarnym Krukiem. Cisza zapada, gdy wchodzisz.',figs:[{x:250,flip:true,coat:'#5a5a62',hair:'#2a2420',hat:'helm',face:'angry',scar:true,beard:'short',beardC:'#2a2420',legs:'#2a2a30',sleeve:'#7a7a82',prop:'sword',armR:'hip'},hero(100,{face:'calm'})],say:[{x:42,y:10,t:'Kramarz cię przysłał? Mów szybko albo wynocha.',side:'r'}]},
       {bg:'raven',fx:'burst',figs:[hero(96,{armR:'up',prop:'die',face:'angry'}),{x:262,flip:true,coat:'#5a5a62',hair:'#2a2420',hat:'helm',face:'shock',scar:true,beard:'short',beardC:'#2a2420',legs:'#2a2a30',sleeve:'#7a7a82'}],say:[{x:4,y:6,t:'Nie przyszedłem gadać. Przyszedłem grać!',side:'l'},{x:52,y:48,t:'Ha! Odważny. Moje kości kochają szóstki. Siadaj.',side:'r'}]}],
  post:'Radzim podaje ci rękę: „W klasztorze nad rzeką mieszka brat Anzelm. Nikt jeszcze go nie ograł. Jeśli jego pokonasz, kasztelanowa cię przyjmie”.'},
 {id:'klasztor',tavern:'Gospoda klasztorna',place:'Klasztor nad rzeką',name:'Brat Anzelm',diff:'normal',skin:'ivory',spec:['krol'],target:3000,rew:170,
  look:{coat:'#6a4a32',hair:'#8a7a6a',hat:'tonsure',face:'calm',dress:true,trim:'#d8c8a0',sleeve:'#6a4a32'},
  blurb:'Mądry i spokojny mnich. Ma królewską kość, która lubi jedynki i piątki.',
  lines:{start:['Pokój z tobą. Zagrajmy w skupieniu.','Kości uczą pokory.'],myFarkle:['Taka jest wola niebios.','Pokora, bracie, pokora.'],yourFarkle:['Nie trap się, synu.','Każdy upadek czegoś uczy.'],myBank:['Dzięki ci, Panie.','Skromny plon.'],yourBank:['Pięknie, synu.','Niebiosa ci sprzyjają.'],win:['Pokora zwycięża pychę.'],lose:['Wygrałeś. Idź na zamek. Kasztelanowa Dobrawa gra tylko z najlepszymi.']},
  pre:[{bg:'abbey',cap:'Klasztor nad rzeką. Mnisi warzą tu najlepsze piwo w królestwie.',figs:[hero(100),{x:250,flip:true,coat:'#6a4a32',hair:'#8a7a6a',hat:'tonsure',face:'happy',dress:true,trim:'#d8c8a0',prop:'mug'}],say:[{x:40,y:10,t:'Witaj, wędrowcze. Radzim pisał o tobie. Podobno grasz jak natchniony.',side:'r'}]},
       {bg:'abbey',figs:[hero(96,{face:'sad'}),{x:262,flip:true,coat:'#6a4a32',hair:'#8a7a6a',hat:'tonsure',face:'calm',dress:true,trim:'#d8c8a0',armR:'up',prop:'die'}],say:[{x:4,y:6,t:'Gram dla dziadka. Chcę odzyskać naszą karczmę.',side:'l'},{x:46,y:46,t:'Szlachetny cel. Ale nie będę ci ustępował. Moja kość jest królewska.',side:'r'}]}],
  post:'Brat Anzelm błogosławi twoje kości: „Kasztelanowa Dobrawa jest jedyną, która zna drogę do Wojsława. I jedyną, której on się boi”.'},
 {id:'zamek',tavern:'Zamkowa sala biesiadna',place:'Zamek Wysoki',name:'Kasztelanowa Dobrawa',diff:'hard',skin:'crimson',spec:['szczesc'],target:4000,rew:220,
  look:{coat:'#8a1e2a',hat:'veil',hatC:'#f0e8d8',face:'sly',dress:true,trim:'#e0b84a',sleeve:'#8a1e2a'},
  blurb:'Bystra i bezlitosna. Gra po mistrzowsku i ma kość szczęściarza.',
  lines:{start:['Zobaczmy, czy plotki nie kłamią.','Nie zawiedź mnie, wędrowcze.'],myFarkle:['Doprawdy? Hm.','Kości bywają nieuprzejme.'],yourFarkle:['Ojej, cóż za strata.','Pośpiech to zły doradca.'],myBank:['Rzecz jasna.','Tak gra szlachta.'],yourBank:['Zuchwale!','Proszę, proszę…'],win:['Zamek nigdy nie przegrywa.'],lose:['Zasłużyłeś. Oto list. Wojsław cię wpuści… i pożałuje.']},
  pre:[{bg:'castle',cap:'Zamek Wysoki. Strażnicy długo czytają list od brata Anzelma.',figs:[hero(150,{face:'shock'})],say:[{x:30,y:44,t:'Ale mury… Dziadek mówił, że kasztelanowa gra jak sam diabeł.',side:'l'}]},
       {bg:'hall',figs:[hero(96),{x:262,flip:true,coat:'#8a1e2a',hat:'veil',hatC:'#f0e8d8',face:'sly',dress:true,trim:'#e0b84a',sleeve:'#8a1e2a',armR:'point'}],say:[{x:46,y:6,t:'A więc to ty jesteś tym wędrowcem. Chcesz pokonać Wojsława?',side:'r'},{x:4,y:46,t:'Chcę. Ale najpierw muszę pokonać panią.',side:'l'}]}],
  post:'Dobrawa wręcza ci list z pieczęcią: „Wojsław ukradł mi kiedyś pierścień. W kościach. Oszukując. Pokaż mu, że to się kończy”.'},
 {id:'diabel',tavern:'Karczma „Pod Diabłem”',place:'Bagna za lasem',name:'Czarny Wojsław',diff:'hard',skin:'ebony',spec:['krol','krol','szczesc','szczesc'],target:4000,rew:500,final:true,
  look:{coat:'#1e1416',hat:'devil',hair:'#1a1010',goatee:true,face:'sly',legs:'#1a1214',sleeve:'#2a1a1e',belt:'#a82222'},
  blurb:'Przebiegły szuler, który wygrał karczmę twojego dziadka. Cztery zaczarowane kości.',
  lines:{start:['Wnuk starego Mikołaja? Ha! Przegrasz jak on.','Witaj w moim domu, chłopcze.'],myFarkle:['Co?! To niemożliwe!','Przeklęte kości!'],yourFarkle:['Hahaha! Jak dziadek!','Kości mnie kochają, nie ciebie.'],myBank:['Hehe, jeszcze trochę…','Moje, wszystko moje!'],yourBank:['Jak to?! Oszukujesz!','Szczęście głupca.'],win:['Karczma zostaje u mnie! Hahaha!'],lose:['Nie… NIE! Bierz ten akt i znikaj!']},
  pre:[{bg:'night',cap:'Bagna za lasem. Karczma Pod Diabłem świeci czerwonymi oknami.',figs:[hero(270,{flip:true,face:'angry',s:.8})],say:[{x:4,y:46,t:'To tutaj. Dziadku, odzyskam naszą karczmę.',side:'l'}]},
       {bg:'devil',figs:[hero(96,{face:'angry'}),{x:262,flip:true,coat:'#1e1416',hat:'devil',hair:'#1a1010',goatee:true,face:'sly',legs:'#1a1214',sleeve:'#2a1a1e',belt:'#a82222',armR:'up',prop:'scroll'}],say:[{x:46,y:6,t:'Oto akt karczmy „Pod Wesołym Kubkiem”. Chcesz go? Wygraj!',side:'r'}]},
       {bg:'devil',fx:'burst',figs:[hero(96,{armR:'up',prop:'die',face:'angry'})],say:[{x:30,y:8,t:'Gramy, Wojsławie. Do 4000. Tym razem bez oszustw!',side:'l'}]}],
  post:'Wojsław rzuca akt na stół i ucieka w noc. Karczma „Pod Wesołym Kubkiem” znów należy do twojej rodziny!'}
];
const CAMP_PRO=[
  {bg:'home',cap:'Dawno temu w małej wiosce…',figs:[{x:60,coat:'#7a6a5a',hair:'#e8e8e8',beard:'long',beardC:'#e8e8e8',face:'sad',s:.92,armR:'hold',prop:'die',legs:'#4a3a2a'},hero(190,{face:'sad'})],say:[{x:2,y:12,t:'Wnusiu… Czarny Wojsław wygrał od nas karczmę. Oszukiwał…',side:'l'}]},
  {bg:'home',figs:[hero(150,{armR:'up',prop:'die',face:'calm'})],say:[{x:36,y:10,t:'Weź moją starą kość. Pokonaj mistrzów królestwa i odzyskaj „Wesoły Kubek”.',side:'r'},{x:4,y:52,t:'Obiecuję, dziadku. Odzyskam ją.',side:'l'}],cap2:'Tak zaczyna się twoja wędrówka.'}
];
const CAMP_END=[
  {bg:'homecoming',cap:'Kilka dni później…',figs:[hero(110,{armR:'up',face:'happy'}),{x:250,coat:'#7a6a5a',hair:'#e8e8e8',beard:'long',beardC:'#e8e8e8',face:'happy',s:.92,prop:'staff',flip:true,legs:'#4a3a2a'}],say:[{x:44,y:8,t:'Wróciłeś! I masz akt! Karczma znów jest nasza!',side:'r'}]},
  {bg:'tavern',figs:[hero(80,{prop:'mug',face:'happy'}),{x:180,coat:'#b8863a',hair:'#d8a050',hat:'straw',face:'happy',cheeks:true,legs:'#6a5030',prop:'mug',s:.9},{x:290,flip:true,coat:'#5a5a62',hair:'#2a2420',hat:'helm',face:'happy',scar:true,beard:'short',beardC:'#2a2420',legs:'#2a2a30',sleeve:'#7a7a82',prop:'mug',s:.9}],say:[{x:20,y:6,t:'Wszyscy mistrzowie przyszli na otwarcie. Kolejka na koszt firmy!',side:'l'}],cap2:'Koniec. Ale kości wciąż czekają na nowe partie…'}
];
/* --- komiks: wyświetlanie --- */
let comicQ=[],comicI=0,comicDone=null;
function comicShow(panels,title,done){comicQ=panels;comicI=0;comicDone=done;$('#comicTitle').textContent=title||'';$('#comic').classList.add('show');comicRender()}
function comicRender(){
  const p=comicQ[comicI],box=$('#comicPanel');
  box.innerHTML=panelSVG(p)+(p.cap?`<div class="ccap">${p.cap}</div>`:'')+(p.say||[]).map(b=>`<div class="cbub ${b.side==='l'?'l':'r'}${(p.say.length>1)?'':' one'}">${b.t}</div>`).join('')+(p.cap2?`<div class="ccap bot">${p.cap2}</div>`:'');
  box.classList.remove('pop');void box.offsetWidth;box.classList.add('pop');
  $('#comicDots').innerHTML=comicQ.map((_,i)=>`<i class="${i===comicI?'on':''}"></i>`).join('');
  $('#comicNext').textContent=comicI<comicQ.length-1?'Dalej':(comicDone&&comicDone.label)||'Do gry!';
}
function comicNext(){if(comicI<comicQ.length-1){comicI++;comicRender();clack(1);return}$('#comic').classList.remove('show');const d=comicDone;comicDone=null;if(d)d()}
$('#comicNext').addEventListener('click',comicNext);
$('#comicSkip').addEventListener('click',()=>{comicI=comicQ.length-1;comicNext()});
$('#comicPanel').addEventListener('click',comicNext);
/* --- mapa --- */
const MAP_PTS=[[70,392],[210,342],[86,282],[232,226],[100,168],[236,110],[150,50]];
function campState(){return SAVE.camp||(SAVE.camp={done:{},seen:{}})}
function campOpen(sel){
  const C=campState();$('#start').classList.remove('show');$('#end').classList.remove('show');$('#menu').classList.remove('show');
  if(!C.seen.pro){C.seen.pro=1;saveGame();comicShow(CAMP_PRO,'Prolog',Object.assign(()=>campOpen(),{label:'Ruszam w drogę'}));return}
  const next=CAMP_DEF.findIndex(d=>!C.done[d.id]);CAMPSEL=sel!=null?sel:(next<0?CAMP_DEF.length-1:next);
  campMapRender();$('#campOv').classList.add('show');
}
let CAMPSEL=0;
function campUnlocked(i){const C=campState();return i===0||!!C.done[CAMP_DEF[i-1].id]}
function campMapRender(){
  const C=campState(),done=CAMP_DEF.filter(d=>C.done[d.id]).length;
  $('#campProg').textContent=`Pokonani mistrzowie: ${done} z ${CAMP_DEF.length}`;
  const M=renderMap3();
  $('#campMap').innerHTML=`<div class="map3"><img src="${M.url}" alt="Mapa królestwa">${CAMP_DEF.map((d,i)=>{const [x,y]=M.pp[i],ok=C.done[d.id],open=campUnlocked(i);
    const [lx,ly]=M.pp[i].slice(2);return `<button type="button" class="mk${i===CAMPSEL?' sel':''}${open?'':' lock'}${ok?' ok':''}" data-i="${i}" style="left:${x}%;top:${y}%"><i>${ok?'✓':open?i+1:''}</i></button><span class="mkl${open?'':' lock'}" style="left:${lx}%;top:${ly}%">${d.place}</span>`}).join('')}</div>`;
  $('#campMap').querySelectorAll('.mk').forEach(g=>g.addEventListener('click',()=>{CAMPSEL=+g.dataset.i;campMapRender()}));$('#campMap').querySelectorAll('.mkl').forEach((g,i)=>g.addEventListener('click',()=>{CAMPSEL=i;campMapRender()}));
  const d=CAMP_DEF[CAMPSEL],open=campUnlocked(CAMPSEL),ok=C.done[d.id];
  $('#campCard').innerHTML=`<div class="cc-h"><img class="cc-face" alt="" src="${renderPortrait3(d.look,d.id)}"><div><small>${d.tavern}</small><b>${d.name}</b><span>${d.blurb}</span></div></div>
    <div class="cc-meta"><span>Gra do <b>${d.target}</b></span><span>Poziom <b>${DIFF[d.diff].name.toLowerCase()}</b></span><span>Nagroda <b>${ok?Math.round(d.rew*.15)+' gr':d.rew+' gr'}</b></span></div>`;
  const b=$('#campPlay');b.disabled=!open;b.textContent=!open?'Najpierw pokonaj poprzedniego mistrza':ok?'Zagraj jeszcze raz':'Zagraj';
  $('#campStory').hidden=!open;
  $('#campEnd').hidden=!CAMP_DEF.every(x=>C.done[x.id]);
}
function campPlay(i,story){
  const d=CAMP_DEF[i],C=campState();$('#campOv').classList.remove('show');
  const go=()=>{CAMP=Object.assign({i},d);MODE='ai';TUT=false;S=null;PENDING.stake=0;$('#start').classList.remove('show');newGame();msg(`${d.name} czeka. Rzuć kośćmi!`)};
  if(story||!C.seen[d.id]){C.seen[d.id]=1;saveGame();comicShow(d.pre,`${i+1}. ${d.tavern}`,go)}else go();
}
function campResult(won){
  const d=CAMP,C=campState();let txt='';
  if(won){const first=!C.done[d.id],r=first?d.rew:Math.round(d.rew*.15);C.done[d.id]=C.done[d.id]||Date.now();SAVE.gr+=r;stat('campWins');setTimeout(()=>coinSfx(6),700);
    txt=`${d.post} Nagroda: ${fmtGr(r)}.`;if(first&&d.final)C.fin=1;}
  else txt=`${d.name} tym razem był lepszy. Spróbuj jeszcze raz, kości bywają kapryśne.`;
  saveGame();checkAch();return txt;
}
$('#campPlay').addEventListener('click',()=>{if(campUnlocked(CAMPSEL))campPlay(CAMPSEL,false)});
$('#campStory').addEventListener('click',()=>{const d=CAMP_DEF[CAMPSEL];comicShow(d.pre,`${CAMPSEL+1}. ${d.tavern}`,Object.assign(()=>campOpen(CAMPSEL),{label:'Wróć do mapy'}));$('#campOv').classList.remove('show')});
$('#campEnd').addEventListener('click',()=>{$('#campOv').classList.remove('show');comicShow(CAMP_END,'Zakończenie',Object.assign(()=>campOpen(),{label:'Wróć do mapy'}))});
$('#campBtn').addEventListener('click',()=>campOpen());
$('#campBack').addEventListener('click',()=>{$('#campOv').classList.remove('show');showStart()});
window.__camp={PRO:CAMP_PRO,DEF:CAMP_DEF,END:CAMP_END,show:comicShow,go:i=>{comicI=i;comicRender()},open:campOpen};
