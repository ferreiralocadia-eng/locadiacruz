// Abre sempre a versão mais recente do site. A cópia guardada só serve quando não há internet.
const C='lc-2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','site.js','catalogo.js','locadia.jpg','app-192.png','fontes/playfair-display-latin-600-normal.woff2','fontes/poppins-latin-400-normal.woff2','fontes/poppins-latin-600-normal.woff2'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method!=='GET'||u.origin!==location.origin)return;
if(r.mode==='navigate'&&u.pathname==='/')e.respondWith(fetch(r.url,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',y)))}return x}).catch(()=>caches.match('./')));
else if(/^\/(site|catalogo)\.js$/.test(u.pathname))e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(u.pathname,y)))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})));
else if(/(locadia\.jpg|app-192\.png|\.woff2)$/.test(u.pathname))e.respondWith(fetch(r).catch(()=>caches.match(r)))});
