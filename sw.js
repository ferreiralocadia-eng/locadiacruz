// Abre sempre a versão mais recente do site. A cópia guardada só serve quando não há internet.
const C='lc-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','locadia.jpg','app-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method!=='GET'||u.origin!==location.origin)return;
if(r.mode==='navigate'&&u.pathname==='/')e.respondWith(fetch(r.url,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',y)))}return x}).catch(()=>caches.match('./')));
else if(/(locadia\.jpg|app-192\.png)$/.test(u.pathname))e.respondWith(fetch(r).catch(()=>caches.match(r)))});
