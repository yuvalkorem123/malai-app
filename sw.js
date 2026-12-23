/* שומר את קבצי האפליקציה בטלפון, כדי שתיפתח גם בלי קליטה. לא נוגע בספירות. */
const V='malai-7e4a02bc',FILES=["./", "app.css", "app.js", "cyclamen.svg", "icon-180.png", "icon-192.png", "icon-512.png", "logo.png", "manifest.webmanifest", "mark.png", "rubik-hebrew.woff2", "rubik-latin.woff2", "scene.svg", "zxing.js", "zxing_reader.wasm"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:'reload'}).then(r=>{if(!r.ok)throw new Error(f+' '+r.status);return c.put(f,r)}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('malai-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='go')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
