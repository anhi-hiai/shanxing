const V='shanxing-v12';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./maps/G03.jpg','./maps/G19.jpg','./maps/G20.jpg','./maps/G04.jpg','./maps/G05.jpg','./maps/G06.jpg','./maps/G07.jpg','./maps/G08.jpg','./maps/G09.jpg'];
const FONT=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  if(FONT.test(q.url)){e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>{const cp=n.clone();caches.open(V).then(c=>c.put(q,cp));return n})));return}
  if(new URL(q.url).origin!==location.origin)return;
  const net=Promise.race([fetch(q),new Promise((_,j)=>setTimeout(()=>j('slow'),3000))]);
  e.respondWith(net.then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(q,cp));return r})
    .catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
