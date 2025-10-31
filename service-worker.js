const VERSION='br-main-v22b-2025-10-31';
const CACHE=`br-main-${VERSION}`;
const SHELL=[
  './','index.html','manifest.webmanifest','service-worker.js',
  'assets/css/theme.css','assets/js/jsqr.bootstrap.js',
  'assets/icons/icon-192.png','assets/icons/icon-512.png','assets/icons/apple-touch-180.png',
  'assets/vendor/jsQR.min.js'
];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k!==CACHE?caches.delete(k):0))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(SHELL.includes(u.pathname) || SHELL.includes(u.pathname.replace(/^\//,''))){
    e.respondWith(caches.open(CACHE).then(async c=>{ const hit=await c.match(e.request); if(hit) return hit; try{ const res=await fetch(e.request); if(res.ok) c.put(e.request,res.clone()); return res; }catch(_){ return new Response('Offline', {status:503}); } }));
  }
});