const SHELL_CACHE='longkhi-shell-v7';
const DATA_CACHE='longkhi-nro-data-v2';
const DATA_BASE='https://raw.githubusercontent.com/duykhongphai/DataNro/main/TeaMobi/';
const DATA_FILES=[
 'Server1/Maps.json',
 'Server1/MobTemplates.json',
 'Server1/NpcTemplates.json',
 'Server1/ItemTemplates.json',
 'Server1/ItemOptionTemplates.json',
 'Server1/NClasses.json',
 'Server1/Parts.json',
 'Server1/SkillOptionTemplates.json',
 'Mobs/MobFrames.json',
 'Maps/MapTiles.json',
 'Effects/EffectFrames.json',
 'Icons/Sizes.json',
 'EffectHinh/Anim.json',
 'Effects/KhongCo.json',
 'Icons/KhongCo.json'
].map(path=>DATA_BASE+path);
const APP_FILES=['./','./index.html','./manifest.webmanifest','./NpcMapPositions.json','./MapMobPlacements.json','./DATA_SOURCES.md'];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const shell=await caches.open(SHELL_CACHE);
  await Promise.all(APP_FILES.map(async path=>{try{await shell.add(path)}catch(e){}}));
  const data=await caches.open(DATA_CACHE);
  // Preserve previously cached map backgrounds from the old DataNRO endpoint.
  try{
   const old=await caches.open('longkhi-nro-data-v1');
   for(const request of await old.keys()){
    if(new URL(request.url).hostname==='electroheavenvn.github.io'){
     const response=await old.match(request);
     if(response)await data.put(request,response);
    }
   }
  }catch(e){}
  // Seed the twelve static JSON tables so the game can reopen offline after first install.
  await Promise.all(DATA_FILES.map(async url=>{
   try{
    if(await data.match(url))return;
    const response=await fetch(url,{mode:'cors'});
    if(response&&response.ok)await data.put(url,response.clone());
   }catch(e){}
  }));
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
 if(url.hostname==='raw.githubusercontent.com'&&url.pathname.startsWith('/duykhongphai/DataNro/main/TeaMobi/')){
  event.respondWith((async()=>{
   const cache=await caches.open(DATA_CACHE);
   const saved=await cache.match(req);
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
  return;
 }
});
