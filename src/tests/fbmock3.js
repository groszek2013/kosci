/* Mock Firebase z "realtime" między kartami (localStorage + zdarzenie storage) */
window.firebase=(function(){
  const KEY='__mockdb';let db=JSON.parse(localStorage.getItem(KEY)||'{}');
  const uid=sessionStorage.getItem('__uid')||'u1';let user=null;const AL=[];
  const parts=p=>p.split('/').filter(Boolean);
  const get=p=>parts(p).reduce((o,k)=>o==null?undefined:o[k],db);
  const resolve=v=>{if(v&&typeof v==='object'){if(v['.sv']==='timestamp')return Date.now();const o=Array.isArray(v)?[]:{};for(const k in v)o[k]=resolve(v[k]);return o}return v};
  const setAt=(p,v)=>{const ks=parts(p);if(!ks.length){db=v||{};return}let o=db;ks.slice(0,-1).forEach(k=>{if(o[k]==null||typeof o[k]!=='object')o[k]={};o=o[k]});if(v==null)delete o[ks[ks.length-1]];else o[ks[ks.length-1]]=v};
  const L=[];// {path,type,cb,seen,last}
  function fire(){for(const l of L.slice()){const v=get(l.path);
    if(l.type==='value'){const j=JSON.stringify(v===undefined?null:v);if(j!==l.last){l.last=j;l.cb(snap(v,l.path))}}
    else if(l.type==='child_added'&&v&&typeof v==='object'){for(const k of Object.keys(v).sort())if(!l.seen.has(k)){l.seen.add(k);l.cb(snap(v[k],l.path+'/'+k))}}}}
  const commit=()=>{localStorage.setItem(KEY,JSON.stringify(db));setTimeout(fire,5)};
  addEventListener('storage',e=>{if(e.key===KEY){db=JSON.parse(e.newValue||'{}');setTimeout(fire,5)}});
  function snap(v,path){const c=v===undefined?null:JSON.parse(JSON.stringify(v));return{exists:()=>c!=null,val:()=>c,key:parts(path).pop()}}
  let pc=0;
  function ref(p=''){const self={orderByChild:()=>self,limitToLast:()=>self};return Object.assign(self,{
    child:c=>ref((p?p+'/':'')+c),
    once:async()=>{db=JSON.parse(localStorage.getItem(KEY)||'{}');return snap(get(p),p)},
    set:async v=>{db=JSON.parse(localStorage.getItem(KEY)||'{}');setAt(p,resolve(v));commit()},
    update:async o=>{db=JSON.parse(localStorage.getItem(KEY)||'{}');for(const k in o)setAt((p?p+'/':'')+k,resolve(o[k]));commit()},
    remove:async()=>{db=JSON.parse(localStorage.getItem(KEY)||'{}');setAt(p,null);commit()},
    push:v=>{const k=Date.now().toString(36).padStart(10,'0')+(pc++).toString(36).padStart(4,'0')+uid;const r=ref(p+'/'+k);return r.set(v).then(()=>r)},
    on:(type,cb)=>{const l={path:p,type,cb,seen:new Set(),last:undefined};L.push(l);setTimeout(()=>{db=JSON.parse(localStorage.getItem(KEY)||'{}');fire()},5);return cb},
    off:(type,cb)=>{const i=L.findIndex(l=>l.path===p&&l.type===type&&l.cb===cb);if(i>=0)L.splice(i,1)},
    onDisconnect:()=>({remove(){},set(){}}),
    transaction:async fn=>{db=JSON.parse(localStorage.getItem(KEY)||'{}');const nv=fn(get(p));setAt(p,resolve(nv));commit();return{committed:true,snapshot:snap(nv,p)}}
  })}
  const auth={onAuthStateChanged(f){AL.push(f);setTimeout(()=>f(user),50)},getRedirectResult(){return Promise.resolve(null)},
    signInWithPopup(){user={uid};AL.forEach(f=>f(user));return Promise.resolve({user})},signOut(){user=null;AL.forEach(f=>f(null));return Promise.resolve()}};
  function GoogleAuthProvider(){this.setCustomParameters=()=>{}}
  return{initializeApp(){},auth:Object.assign(()=>auth,{GoogleAuthProvider}),database:Object.assign(()=>({ref}),{ServerValue:{TIMESTAMP:{'.sv':'timestamp'}}})};
})();
