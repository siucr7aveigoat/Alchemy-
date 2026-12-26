self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('ap-design-4').then(c=>c.addAll(['./','index.html','icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();if(r.ok)caches.open('ap-design-4').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
