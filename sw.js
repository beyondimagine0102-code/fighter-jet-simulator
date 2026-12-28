// Saves the game files on the phone so it also opens without internet
const CACHE="jet-v24";
const FILES=["./","index.html","babylon.js","jet.png","jet2.png","jet3.png","jet4.png","cockpit.png","carrier.jpg","menu.jpg","pilot.jpg","pilot_body.png","sea.jpg","sky.jpg","menu.mp3","intro.mp3","flight.mp3","landing.mp3"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))));});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 // internet first (so updates arrive), saved copy when offline
 e.respondWith(fetch(e.request).then(r=>{if(r.status===200){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r;})
  .catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
