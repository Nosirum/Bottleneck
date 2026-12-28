// Always prefers the newest version online; falls back to the saved copy offline.
const C='bottleneck-2',FILES=['./','peerjs.min.js','qrcode.js','rubik.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bottleneck-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const page=e.request.mode==='navigate',saved=()=>caches.match(page?'./':e.request);
  const fresh=()=>fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(page?'./':e.request,k)))}return r});
  e.respondWith(page?fresh().catch(saved):saved().then(r=>r||fresh()))});
