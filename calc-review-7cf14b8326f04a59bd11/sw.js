const ENTRY='/calc-review-7cf14b8326f04a59bd11/index.html';
const PAGE='/calc-review-7cf14b8326f04a59bd11/6-index.html', SCOPE='/calc-review-7cf14b8326f04a59bd11/', VERSION='myog-calculator-stage-7cf14b8-v2';
const ASSETS=[ENTRY,PAGE,'/calc-review-7cf14b8326f04a59bd11/1-gate.js','/guidelines/gl-brand.js?v=br10','/guidelines/gl-endfb.js','/guidelines/watermark.js','/calc-review-7cf14b8326f04a59bd11/review.webmanifest','/calc-review-7cf14b8326f04a59bd11/4-icon-192.png','/calc-review-7cf14b8326f04a59bd11/5-icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{
 const src=e.source?.url&&new URL(e.source.url);if(!src||src.origin!==self.location.origin||![SCOPE,ENTRY,PAGE].includes(src.pathname))return;
 if(e.data?.type==='myog-calc-clear'){e.waitUntil(caches.delete(VERSION));return;}
 if(e.data?.type!=='myog-calc-cache')return;
 e.waitUntil((async()=>{
  const c=await caches.open(VERSION);
  try{await c.addAll(ASSETS.slice(0,3).map(u=>new Request(u,{cache:'reload'})));e.source.postMessage({type:'myog-calc-ready'});}catch(_){const ready=await c.match(ENTRY)&&await c.match(PAGE)&&await c.match(ASSETS[2]);e.source.postMessage({type:ready?'myog-calc-ready':'myog-calc-unavailable'});return;}
  await Promise.allSettled(ASSETS.slice(3).map(u=>c.add(new Request(u,{cache:'reload'}))));
 })());
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==self.location.origin)return;
 const canonical=e.request.mode==='navigate'&&[SCOPE,ENTRY].includes(u.pathname)?ENTRY:(ASSETS.includes(u.pathname+u.search)?u.pathname+u.search:null);if(!canonical||!u.pathname.startsWith(SCOPE))return;
 e.respondWith((async()=>{try{return await fetch(e.request)}catch(err){const r=await (await caches.open(VERSION)).match(canonical);if(r)return r;throw err}})());
});
