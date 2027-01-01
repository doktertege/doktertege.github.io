const C='doktertege-v6';
self.addEventListener('install',e=>{e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.hostname.endsWith('goatcounter.com')||u.hostname==='gc.zgo.at')return;
  const fresh=e.request.mode==='navigate'||u.pathname==='/'||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/sw.js');
  e.respondWith(fetch(e.request,{cache:fresh?'no-store':'default'}).then(r=>{
    if(!fresh&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));}
    return r;
  }).catch(()=>caches.match(e.request)));
});
