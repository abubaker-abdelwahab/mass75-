const CACHE='mass75-v3';
const ASSETS=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./chest-press.svg", "./lat-pulldown.svg", "./leg-press.svg", "./leg-curl.svg", "./shoulder-press.svg", "./plank.svg", "./goblet-squat.svg", "./cable-row.svg", "./incline-press.svg", "./leg-extension.svg", "./biceps-curl.svg", "./triceps-pushdown.svg", "./meal-breakfast.svg", "./meal-snack.svg", "./meal-main.svg", "./meal-mass.svg", "./meal-lunch.svg", "./meal-preworkout.svg", "./meal-postworkout.svg"];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mass75-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin)return;
 event.respondWith(caches.match(event.request).then(cached=>{
  if(cached)return cached;
  return fetch(event.request).then(response=>{
   if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));}
   return response;
  }).catch(()=>{if(event.request.mode==='navigate')return caches.match('./index.html');throw new Error('Offline asset unavailable');});
 }));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  for(const client of list)if('focus'in client)return client.focus();
  if(clients.openWindow)return clients.openWindow('./');
 }));
});
