const C="studybuddy-v1",FILES=["./","index.html","manifest.json","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
// önce internet, yoksa cihazdaki kopya
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const k=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});
