/* Identité de cache compatible avec le détecteur des anciennes versions. */
const CACHE='money-drop-v2.0';
const FILES=['./index.html','./game.html','./style.css','./engine.js','./puzzles.js','./app.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./release.json'];
const ABS=FILES.map(f=>new URL(f,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ABS.map(url=>new Request(url,{cache:'reload'})))} )()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('money-drop-v')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',event=>{const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 if(u.pathname.endsWith('/release.json')&&u.search)return; // vérification réseau véritable, jamais une ancienne réponse
 if(req.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);const path=u.pathname.endsWith('/game.html')?'./game.html':'./index.html';if(u.href.startsWith(self.registration.scope)&&[new URL('./',self.registration.scope).pathname,new URL('./index.html',self.registration.scope).pathname,new URL('./game.html',self.registration.scope).pathname].includes(u.pathname)){const hit=await cache.match(new URL(path,self.registration.scope).href);if(hit)return hit}try{return await fetch(req)}catch{return cache.match(new URL('./index.html',self.registration.scope).href)}})());return}
 const clean=new URL(u.href);clean.search='';clean.hash='';if(ABS.includes(clean.href))event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(clean.href)||fetch(req)})())
});
