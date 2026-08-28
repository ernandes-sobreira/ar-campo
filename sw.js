// AR-CAMPO · service worker
// App shell: network-first com fallback em cache (atualiza quando há rede, funciona sem rede)
// Fontes e demais recursos: cache-first com revalidação em segundo plano
const CACHE='arcampo-v2';
const SHELL=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET'||!req.url.startsWith('http'))return;
  const isDoc=req.mode==='navigate'||req.destination==='document'||req.url.endsWith('/index.html')||req.url.endsWith('/');
  if(isDoc){e.respondWith(fetch(req).then(r=>{if(r&&r.status===200){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c));}return r;}).catch(()=>caches.match(req).then(r=>r||caches.match('./index.html'))));return;}
  e.respondWith(caches.match(req).then(cached=>{const net=fetch(req).then(r=>{if(r&&r.status===200&&(r.type==='basic'||r.type==='cors')){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c));}return r;}).catch(()=>cached);return cached||net;}));
});
