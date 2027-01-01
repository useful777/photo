const APP=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open('studio-app').then(c=>c.addAll(APP)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const own=e.request.url.startsWith(self.location.origin);
  const net=()=>fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();caches.open(own?'studio-app':'studio-lib').then(c=>c.put(e.request,copy))}
    return r;
  });
  e.respondWith(own?net().catch(()=>caches.match(e.request,{ignoreSearch:true})):caches.match(e.request).then(h=>h||net()));
});
