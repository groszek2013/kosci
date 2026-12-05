const memo=new Map();

function best(c){
  const k=c.join('');
  if(memo.has(k))return memo.get(k);
  let n=0;for(let f=1;f<=6;f++)n+=c[f];
  if(!n){memo.set(k,0);return 0}
  let b=-Infinity;
  const has=a=>a.every(f=>c[f]>0);
  const less=a=>{const d=c.slice();a.forEach(f=>d[f]--);return d};
  if(has([1,2,3,4,5,6]))b=Math.max(b,1500+best(less([1,2,3,4,5,6])));
  if(has([1,2,3,4,5]))b=Math.max(b,500+best(less([1,2,3,4,5])));
  if(has([2,3,4,5,6]))b=Math.max(b,750+best(less([2,3,4,5,6])));
  for(let f=1;f<=6;f++)for(let m=3;m<=c[f];m++){const d=c.slice();d[f]-=m;b=Math.max(b,(f===1?1000:f*100)*2**(m-3)+best(d))}
  if(c[1])b=Math.max(b,100+best(less([1])));
  if(c[5])b=Math.max(b,50+best(less([5])));
  memo.set(k,b);return b;
}
const scoreOf=vals=>{if(!vals.length)return 0;const c=[0,0,0,0,0,0,0];vals.forEach(v=>c[v]++);return best(c)};
function options(vals){
  const out=[],n=vals.length;
  for(let m=1;m<1<<n;m++){const idx=[];for(let i=0;i<n;i++)if(m>>i&1)idx.push(i);
    const s=scoreOf(idx.map(i=>vals[i]));if(s>0)out.push({idx,score:s})}
  return out;
}

