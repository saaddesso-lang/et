const C="finance-c5bb5e21bc",FILES=["./","manifest.webmanifest","icon-ios.png","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"no-cache"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("finance-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const keep=(q,r)=>{if(r.ok||r.type==="opaque"){const c=r.clone();caches.open(C).then(k=>k.put(q,c))}return r};
self.addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!=="GET")return;
 if(q.mode==="navigate")e.respondWith(fetch(q.url,{cache:"no-cache"}).then(r=>keep("./",r)).catch(()=>caches.match("./")));
 else if(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>keep(q,r))));});
