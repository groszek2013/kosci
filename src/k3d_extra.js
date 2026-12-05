/* ================= POJEDYNEK DNIA i RANKINGI ================= */
const DUEL_TURNS=5;
function dailySeed(){let h=2166136261;for(const c of 'duel'+dayKey())h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h}
function dailyVals(n){const k=(S.rollIdx=(S.rollIdx||0)+1),R=rng(dailySeed()+k*7919);const v=[];for(let i=0;i<6;i++)v.push(1+Math.floor(R()*6));return v.slice(0,n)}
function duelDone(){return SAVE.duel&&SAVE.duel.day===dayKey()}
function startDaily(){
  $('#questOv').classList.remove('show');$('#end').classList.remove('show');$('#start').classList.remove('show');
  TUT=false;MODE='daily';S=null;newGame();S.rollIdx=0;S.dturn=0;S.official=!duelDone();S.scores[1]=1;
  $('#c0 h3').textContent=NICK||'Ty';$('#c1 h3').textContent='Tura z '+DUEL_TURNS;$('#d1').textContent=S.official?'pojedynek':'trening';render();
  msg(S.official?`Pojedynek dnia! Tura 1 z ${DUEL_TURNS}. Rzuć kośćmi.`:`Trening na dzisiejszych rzutach. Tura 1 z ${DUEL_TURNS}.`);
}
function dailyNextTurn(){
  S.dturn++;S.turn=0;clearTable();S.phase='start';S.busy=false;
  if(S.dturn>=DUEL_TURNS){dailyFinish();return}
  S.scores[1]=S.dturn+1;render();msg(`Tura ${S.dturn+1} z ${DUEL_TURNS}. Rzuć kośćmi.`);
}
async function dailyFinish(){
  S.phase='over';render();const sc=S.scores[0];let txt;
  if(S.official){SAVE.duel={day:dayKey(),score:sc};stat('duels');saveGame();checkAch();
    if(USER&&NICK&&fbDb)fbDb.ref(`daily/${dayKey()}/${USER.uid}`).set({nick:NICK,score:sc,t:TS()}).catch(e=>console.warn('duel',e));
    txt=`Twój wynik: ${sc} pkt. Jutro nowe rzuty!`+(USER?'':' Zaloguj się, żeby porównać wynik ze znajomymi.')}
  else txt=`Trening: ${sc} pkt. Oficjalny wynik na dziś: ${SAVE.duel.score} pkt.`;
  setTimeout(sc>=1500?sfxWin:sfxBank,200);await wait(700);
  $('#endT').textContent='Koniec pojedynku';$('#endP').textContent=txt;$('#again').textContent='Trening na tych rzutach';
  $('#end').classList.add('show');
}
function duelCard(){const d=duelDone();$('#duelGo').textContent=d?'Trening':'Zagraj';$('#duelTxt').textContent=d?`Dzisiejszy wynik: ${SAVE.duel.score} pkt. Możesz potrenować na tych samych rzutach albo sprawdzić wyniki znajomych.`:`Wszyscy dostają dziś te same rzuty. Masz ${DUEL_TURNS} tur, zdobądź jak najwięcej punktów. Liczy się pierwsza próba.`}
$('#duelGo').addEventListener('click',startDaily);
$('#questBtn').addEventListener('click',duelCard);
/* tabela wyników */
function rankShow(title,sub,rows){
  $('#rankT').textContent=title;$('#rankSub').textContent=sub||'';
  $('#rankList').innerHTML=rows.length?rows.map((r,i)=>`<div class="rk${r.me?' me':''}"><span class="pl">${i+1}</span><div><b>${esc(r.nick)}</b><small>${r.sub||''}</small></div><span class="v">${r.v}<small>${r.vs||''}</small></span></div>`).join(''):'<p class="acctmsg">Na razie pusto.</p>';
  $('#rankOv').classList.add('show');
}
$('#closeRank').addEventListener('click',()=>$('#rankOv').classList.remove('show'));
$('#duelRank').addEventListener('click',async()=>{
  const me=duelDone()?[{nick:NICK||'Ty',v:SAVE.duel.score,vs:'pkt',me:true}]:[];
  if(!USER||!fbDb){rankShow('Pojedynek dnia','Zaloguj się, żeby zobaczyć wyniki znajomych.',me);return}
  rankShow('Pojedynek dnia','Wczytuję wyniki…',me);
  try{const s=await fbDb.ref('daily/'+dayKey()).once('value'),v=s.val()||{},ids=new Set([USER.uid,...Object.keys(FR.list||{})]);
    const rows=Object.entries(v).map(([u,r])=>({nick:r.nick,v:r.score,vs:'pkt',me:u===USER.uid,sub:ids.has(u)&&u!==USER.uid?'znajomy':''})).sort((a,b)=>b.v-a.v).slice(0,50);
    const all=Object.keys(v).length;rankShow('Pojedynek dnia',`Wszyscy gracze, ${dayKey()}. Dziś ${all===1?'zagrała 1 osoba':(all%10>=2&&all%10<=4&&(all%100<10||all%100>=20))?`zagrały ${all} osoby`:`zagrało ${all} osób`}.${duelDone()?'':' Ty jeszcze nie grałeś!'}`,rows)}
  catch(e){rankShow('Pojedynek dnia','Nie udało się wczytać wyników: '+errTxt(e),me)}
});
$('#rankBtn').addEventListener('click',async()=>{
  if(!USER||!NICK){rankShow('Ranking graczy','Zaloguj się i wybierz nick, żeby trafić do rankingu.',[]);return}
  rankShow('Ranking graczy','Wczytuję…',[]);pubT=0;pubPush();
  try{const snap=await fbDb.ref('pub').orderByChild('onWins').limitToLast(100).once('value'),v=snap.val()||{},fr=FR.list||{};
    const mine=pubData();v[USER.uid]=Object.assign({},v[USER.uid]||{},mine);
    let rows=Object.entries(v).map(([u,d])=>{const w=d.onWins||0,g=d.onGames||0,h=(SAVE.h2h||{})[u];
      return {u,nick:d.nick||'?',v:w,vs:'wygr.',g,me:u===USER.uid,sub:`${g} partii online${g?`, ${Math.round(w/g*100)}% wygranych`:''}${fr[u]?' · znajomy':''}${h&&u!==USER.uid?` · Wy: ${h.w}:${h.l}`:''}`}}).filter(r=>r.g>0||r.me);
    rows.sort((a,b)=>b.v-a.v||a.g-b.g);const pos=rows.findIndex(r=>r.me)+1;
    rankShow('Ranking graczy',`Wygrane partie online, wszyscy gracze. Twoje miejsce: ${pos} z ${rows.length}.`,rows.slice(0,50).concat(pos>50?[rows[pos-1]]:[]));
  }catch(e){rankShow('Ranking graczy',/permission/i.test(String(e&&(e.code||e.message)))?'Ranking wszystkich graczy wymaga dopisania jednej linijki w regułach Firebase (".read" przy "pub").':'Nie udało się wczytać rankingu: '+errTxt(e),[])}
});
