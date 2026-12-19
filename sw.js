const C='prof-cashier-v28',F=['./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
const clean=r=>r.redirected?r.blob().then(b=>new Response(b,{status:200,headers:r.headers})):r;
self.addEventListener('install',e=>{e.waitUntil((async()=>{
 const c=await caches.open(C);
 const r=await fetch('./',{cache:'reload'});if(!r.ok)throw new Error('page');
 const p=await clean(r);await c.put('./',p.clone());await c.put('./index.html',p.clone());
 for(const u of F){try{const x=await fetch(u,{cache:'reload'});if(x.ok)await c.put(u,x)}catch(_){}}
 await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&/^(pc-v|prof-cashier-v)/.test(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(new URL(q.url).origin!==self.location.origin||q.method!=='GET')return;
 if(q.mode==='navigate'){
  e.respondWith((async()=>{
   const cache=await caches.open(C);
   const hit=await cache.match('./');
   try{
    const r=await fetch(q,{cache:'no-store',signal:AbortSignal.timeout(3500)});
    if(r.ok)return clean(r);
   }catch{}
   return hit||new Response('offline',{status:503});
  })());return;
 }
 if(F.some(file=>new URL(file,self.location).href===q.url))
  e.respondWith(caches.open(C).then(async c=>(await c.match(q))||fetch(q)));
});
