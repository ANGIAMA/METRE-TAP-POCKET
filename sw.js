const C='mtp-v19';const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','maps/butterfly.json','loop.html','loop.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mtp-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// network first (so updates arrive when online), cache when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.headers.has('range')||e.request.destination==='video'||e.request.destination==='audio')return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
