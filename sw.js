const cacheName='ap-design-61';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','index.html','icon.png','items.js','icons.js','lang.js','achv.mp3','src/haptics.js'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();if(r.ok)caches.open(cacheName).then(x=>x.put(e.request,c));return r}).catch(()=>caches.open(cacheName).then(c=>c.match(e.request,{ignoreSearch:true}))))});
