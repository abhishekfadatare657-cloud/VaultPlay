/* VAULTPLAY v25 service worker. App data remains in browser storage and is never cleared here. */
const CACHE='vaultplay-static-v25';
const FILES=['./','./index.html','./styles.css?v=25','./app.js?v=25','./manifest.json?v=25','./version.json','./assets/royal-crown.svg','./assets/queen-winner-badge.svg'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES);})()));
self.addEventListener('message',event=>{if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith('vaultplay-static-')&&key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const request=event.request;if(request.method!=='GET')return;
 const url=new URL(request.url);if(url.origin!==self.location.origin)return;
 const isPage=request.mode==='navigate'||/\.(?:html|js|css|json|svg)$/i.test(url.pathname);if(!isPage)return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(request,{cache:'no-store'});if(response&&response.ok)await cache.put(request,response.clone());return response}catch(error){const cached=await cache.match(request)||await cache.match('./index.html');if(cached)return cached;throw error}})());
});
