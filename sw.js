// Saved sales and expenses live in IndexedDB; this cache holds only app files.
const CACHE='amaira-app-v1';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('amaira-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Show the cached copy at once, then refresh it for the next opening.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 const cache=caches.open(CACHE);
 const fresh=cache.then(c=>fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(e.request,r.clone());return r}));
 e.waitUntil(fresh.catch(()=>{}));
 e.respondWith(cache.then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>hit||fresh));
});
