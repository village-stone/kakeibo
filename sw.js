/* 画面のファイルだけを端末に置いて、すぐ開けるようにする。記録は扱わない */
const C='kakeibo-2',F=['./','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(x=>new Request(x,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),root=new URL('./',location).pathname;if(q.method!=='GET')return;
  const page=u.origin===location.origin&&(u.pathname===root||u.pathname===root+'icon.png'),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!page&&!font)return;
  const key=page?u.origin+u.pathname:q;
  e.respondWith(caches.open(C).then(async c=>{const old=await c.match(key);const net=fetch(page?new Request(key,{cache:'no-cache'}):q).then(r=>{if(!r.ok&&r.type!=='opaque')return r;return c.put(key,r.clone()).then(()=>r)});if(old){e.waitUntil(net.catch(()=>{}));return old}return net}))});
