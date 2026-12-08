const C='nga-ielts-v21';
const FILES=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','speak.js','sync.js','lessons.js','lessons-data.js','topics-data.js','vocab-more.js','write.js','tips.js','grammar-data.js','grammar.js','vocab-test.js','vocab-extra.js','listen-ielts.js','media.js','shadow.js','vocab-pics.js','ipa-data.js','content-more.js','vocab-more2.js','grammar-more.js','library.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
