// tools/build_app.js が作る。手で直さない
const CACHE='deutsch-202612140225';
const SHELL=['./','./index.html','./l10.html','./l11.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('deutsch-')&&k!==CACHE&&k!=='deutsch-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open('deutsch-fonts').then(c=>c.match(req).then(hit=>hit||fetch(req).then(res=>{c.put(req,res.clone());return res}))));return}
  if(u.origin!==location.origin)return;
  if(req.mode==='navigate'){const key=u.pathname.endsWith('/')?'./index.html':u.pathname.split('/').pop()==='index.html'?'./index.html':'./'+u.pathname.split('/').pop();e.respondWith(fetch(req.url,{cache:'no-cache'}).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(key,copy));return res}).catch(()=>caches.match(key).then(h=>h||caches.match('./index.html'))));return}
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req)))});
