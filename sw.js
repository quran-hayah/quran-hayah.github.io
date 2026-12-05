const CACHE='qh-v3.1.0';
const CORE=['.','index.html','quran.html','read.html','listen.html','tafsir.html','words.html','assets/css/app.css','assets/js/app.js','assets/js/adhan.umd.min.js','assets/fonts/fonts.css','assets/data/verses.json','assets/data/videos.json','assets/data/cities.json','assets/data/adhkar.json','assets/data/asma.json','assets/data/words.json','assets/img/ui/logo-192.png','assets/img/ui/logo-512.png','assets/img/ui/favicon-32.png','assets/img/ui/bg.jpg','assets/img/ui/hero-mosque.jpg','assets/img/ui/header-pattern.png','assets/img/ui/prayer-bg.jpg','assets/img/ui/logo-emblem.png','assets/img/ui/ornament-gold.png','assets/img/ui/ornament-gold-t.png','assets/img/ui/hub-mushaf.jpg','assets/img/ui/tafsir-ibnkathir.jpg','assets/img/ui/tafsir-tabari.jpg','assets/img/ui/tafsir-saadi.jpg','assets/img/ui/tafsir-jalalayn.jpg','assets/img/ui/tile-tasbih.jpg','assets/img/ui/tile-videos.jpg','assets/img/ui/tile-asma.jpg','assets/img/ui/tile-youtube.jpg','assets/img/ui/quran-rehal.jpg','assets/img/ui/madinah.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin!==location.origin)return;
  const isCode=/\.(html|js|css)$|^$|\/$/.test(u.pathname)||u.pathname.endsWith('.webmanifest');
  if(isCode){
    e.respondWith(fetch(e.request).then(r=>{
      const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r;
    }).catch(()=>caches.match(e.request)));
  }else{
    e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{
      const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r;
    })));
  }
});
