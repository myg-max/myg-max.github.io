const C='myg-asst-v3';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon.svg'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('myg-asst-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});

self.addEventListener('message',e=>{const d=e.data||{};if(d.type==='cfg'&&d.u&&d.t){e.waitUntil(caches.open('myg-cfg').then(c=>c.put('cfg',new Response(JSON.stringify({u:d.u,t:d.t})))))}});
self.addEventListener('push',e=>{e.waitUntil((async()=>{const cl=await self.clients.matchAll({type:'window',includeUncontrolled:true});if(cl.some(c=>c.visibilityState==='visible'))return;let items=[];try{const c=await caches.open('myg-cfg');const r=await c.match('cfg');if(r){const cfg=await r.json();const j=await (await fetch(cfg.u+'/push/last',{headers:{'X-Token':cfg.t}})).json();items=(j.items||[]).slice(0,5)}}catch(err){}
if(!items.length)items=[{t:'You have a reminder. Open the app.'}];await Promise.all(items.map(x=>self.registration.showNotification('Reminder',{body:x.t,tag:'myg-'+x.t.slice(0,30),icon:'icon.svg',badge:'icon.svg',vibrate:[200,100,200],requireInteraction:false})))})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(l.length)return l[0].focus();return self.clients.openWindow('./')}))});
