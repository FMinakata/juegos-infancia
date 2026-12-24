// Juegos de mi Infancia
const CACHE='juegos-v30-6577adcb',CORE=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "lib/mediabunny.js", "lib/aac.js", "fuentes/fuentes.css", "fuentes/baloo-2-latin-500-normal.woff2", "fuentes/baloo-2-latin-600-normal.woff2", "fuentes/baloo-2-latin-700-normal.woff2", "fuentes/baloo-2-latin-800-normal.woff2", "fuentes/fredoka-latin-500-normal.woff2", "fuentes/fredoka-latin-600-normal.woff2", "fuentes/fredoka-latin-700-normal.woff2", "fuentes/nunito-latin-600-normal.woff2", "fuentes/nunito-latin-800-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('juegos-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* todo sale de lo guardado: abre igual de rápido con o sin internet; lo nuevo llega con el siguiente sw.js */
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(q.mode==='navigate'?'./':q,{ignoreSearch:true})).then(r=>r||fetch(q)))});
