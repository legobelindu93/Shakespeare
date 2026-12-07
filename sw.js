const cacheName='shakespeare-local-3.1';
const assets=['./','index.html','manifest.json','icon-192.png','icon-512.png','style.css','studio.css','comfort.css','storage.js','lessons.js','grammar.js','library.js','examples.js','learning.js','drill-data.js','skills-data.js','studio.js','settings.js','drills.js','app.js','GRAMMAIRE.md',...Array.from({length:9},(_,i)=>'chapitre-'+(i+1)+'.md')];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('shakespeare-local-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(cacheName).then(async c=>(await c.match(e.request))||fetch(e.request)));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./index.html#revisions'));});
