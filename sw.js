const SHELL_CACHE='longkhi-shell-v6';
const DATA_CACHE='longkhi-nro-data-v1';
const APP_FILES=['./','./index.html','./manifest.webmanifest','./NpcMapPositions.json','./MapMobPlacements.json'];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(SHELL_CACHE);
  await Promise.all(APP_FILES.map(async path=>{try{await cache.add(path)}catch(e){}}));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith('longkhi-shell-')&&k!==SHELL_CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin===self.location.origin){
  if(req.mode==='navigate'){
   event.respondWith((async()=>{
    try{
     const live=await fetch(req);
     const cache=await caches.open(SHELL_CACHE);
     cache.put('./index.html',live.clone()).catch(()=>{});
     return live;
    }catch(e){
     const cache=await caches.open(SHELL_CACHE);
     return (await cache.match('./index.html'))||Response.error();
    }
   })());
   return;
  }
  event.respondWith((async()=>{
   const cache=await caches.open(SHELL_CACHE);
   const saved=await cache.match(req);
   const fresh=fetch(req).then(response=>{
    if(response&&response.ok)cache.put(req,response.clone()).catch(()=>{});
    return response;
   }).catch(()=>saved);
   return saved||await fresh||Response.error();
  })());
  return;
 }
 if(url.hostname==='electroheavenvn.github.io'&&url.pathname.includes('/DataNRO/')){
  event.respondWith((async()=>{
   const cache=await caches.open(DATA_CACHE);
   const saved=await cache.match(req);
   if(url.pathname.toLowerCase().endsWith('.json')){
    try{
     const response=await fetch(req);
     if(response&&response.ok){await cache.put(req,response.clone());return response;}
    }catch(e){}
    return saved||Response.error();
   }
   if(saved){
    event.waitUntil(fetch(req).then(response=>{
     if(response&&(response.ok||response.type==='opaque'))return cache.put(req,response.clone());
    }).catch(()=>{}));
    return saved;
   }
   try{
    const response=await fetch(req);
    if(response&&(response.ok||response.type==='opaque'))cache.put(req,response.clone()).catch(()=>{});
    return response;
   }catch(e){return Response.error()}
  })());
 }
});
