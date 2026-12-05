const CACHE='qh-v3.3.1';
const CORE=['.','index.html','quran.html','read.html','listen.html','tafsir.html','words.html','adhkar.html','adhkar-list.html','prayer.html','assets/css/app.css','assets/js/app.js','assets/js/adhan.umd.min.js','assets/fonts/fonts.css','assets/data/verses.json','assets/data/videos.json','assets/data/cities.json','assets/data/adhkar.json','assets/data/asma.json','assets/data/words.json','assets/data/surahs.json','assets/data/adhkar2.json','assets/img/ui/adhkar-hero.webp','assets/img/ui/prayer-hero.webp','assets/img/ui/mosque-gold.webp','assets/data/pages.json','assets/img/ui/corner-gold.webp','assets/img/ui/logo-192.png','assets/img/ui/logo-512.png','assets/img/ui/favicon-32.png','assets/img/ui/bg.webp','assets/img/ui/hero-mosque.webp','assets/img/ui/header-pattern.webp','assets/img/ui/prayer-bg.webp','assets/img/ui/logo-emblem.webp','assets/img/ui/ornament-gold.webp','assets/img/ui/ornament-gold-t.webp','assets/img/ui/hub-mushaf.webp','assets/img/ui/tafsir-ibnkathir.webp','assets/img/ui/tafsir-tabari.webp','assets/img/ui/tafsir-saadi.webp','assets/img/ui/tafsir-jalalayn.webp','assets/img/ui/tile-tasbih.webp','assets/img/ui/tile-videos.webp','assets/img/ui/tile-asma.webp','assets/img/ui/tile-youtube.webp','assets/img/ui/quran-rehal.webp','assets/img/ui/madinah.webp'];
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
