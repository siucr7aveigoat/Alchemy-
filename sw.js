const cacheName='ap-design-100';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','index.html','icon.png','items.js','icons.js','lang.js','achv.mp3','src/haptics.js','manifest.webmanifest'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
async function updateCache(req){try{const c=await caches.open(cacheName),r=await fetch(req);if(r&&r.ok)c.put(req,r.clone());return r}catch(e){return null}}
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;const req=e.request;if(new URL(req.url).origin!==location.origin)return;const upd=updateCache(req);e.waitUntil(upd);e.respondWith((async()=>{const c=await caches.open(cacheName),cached=await c.match(req,{ignoreSearch:true})||(req.mode==='navigate'?await c.match('./',{ignoreSearch:true}):undefined);return cached||await upd||Response.error()})())});
