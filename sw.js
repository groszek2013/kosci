/* Kości w karczmie: praca offline. Strona zawsze najpierw z sieci (żeby aktualizacje docierały od razu), biblioteki z pamięci. */
const V='kosci-v2.32';
const CORE=['./','./index.html','./en.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);if(u.origin===location.origin&&u.pathname.includes('/test/'))return; /* wersja testowa: bez pamięci podręcznej */
  if(u.origin===location.origin&&u.pathname.includes('/kuc/')){e.respondWith(caches.match(req).then(m=>m||fetch(req).then(r=>{if(r.ok&&!u.pathname.endsWith('.html')){const cp=r.clone();caches.open(V).then(c=>c.put(req,cp))}return r})));return}
  if((req.mode==='navigate'&&!u.pathname.includes('/kuc/'))||(u.origin===location.origin&&(u.pathname.endsWith('/')||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/en.html')))){
    const key=u.pathname.endsWith('/en.html')?'./en.html':'./index.html';e.respondWith(fetch(req.url,{cache:'no-store',credentials:'same-origin'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(key,cp))}return r}).catch(()=>caches.match(key)));return;
  }
  if(u.hostname==='cdnjs.cloudflare.com'||u.hostname==='fonts.gstatic.com'||u.hostname==='fonts.googleapis.com'){
    e.respondWith(caches.match(req).then(m=>m||fetch(req).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(req,cp));return r})));return;
  }
  if(u.origin===location.origin&&(u.pathname.includes('/v/')||u.pathname.includes('/k/')||u.pathname.includes('/a/'))){e.respondWith(caches.match(req).then(m=>m||fetch(req).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(req,cp))}return r})));return}
  if(u.origin===location.origin)e.respondWith(caches.match(req).then(m=>m||fetch(req)));
});
