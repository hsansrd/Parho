// Parho service worker: fresh code first, cached copy when offline. Libraries and language data are cached after first use.
const CACHE='parho-v9';
const SHELL=['./','./index.html','./app.html','./medicines.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url), own=u.origin===location.origin, isCode=own&&(r.mode==='navigate'||/(\.html|\.js|\.webmanifest|\/)$/.test(u.pathname));
  const store=res=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res};
  e.respondWith(isCode
    ? fetch(r).then(store).catch(()=>caches.match(r).then(h=>h||caches.match('./index.html')))
    : caches.match(r).then(hit=>hit||fetch(r).then(store).catch(()=>caches.match('./index.html'))));
});
