var V='966b7678',B=new URL('./',self.location).pathname,K=null;
self.addEventListener('install',function(){self.skipWaiting()});self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
function key(){return K?Promise.resolve(K):new Promise(function(j){var r=indexedDB.open('vorschau',1);r.onupgradeneeded=function(){r.result.createObjectStore('k')};r.onerror=function(){j(null)};r.onsuccess=function(){var q=r.result.transaction('k').objectStore('k').get(V);q.onsuccess=function(){K=q.result||null;r.result.close();j(K)};q.onerror=function(){j(null)}}})}
async function hol(n,typ,gz){var k=await key();if(!k)return null;var r=await fetch(B+'d/'+n+'.bin',{cache:'no-cache'});if(!r.ok)return new Response('',{status:404});var a=new Uint8Array(await r.arrayBuffer()),d=await crypto.subtle.decrypt({name:'AES-GCM',iv:a.subarray(0,12)},k,a.subarray(12)),s=gz?new Blob([d]).stream().pipeThrough(new DecompressionStream('gzip')):d;return new Response(s,{headers:{'Content-Type':typ,'Cache-Control':'no-store'}})}
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(u.origin!==location.origin||u.pathname.indexOf(B)!==0)return;var p=u.pathname.slice(B.length),m;
if(p===''||p==='index.html')e.respondWith(fetch(B,{cache:'no-cache'}));
else if(/^website\/?$/.test(p))e.respondWith(hol('website','text/html;charset=utf-8',1).then(function(r){return r||Response.redirect(B)}));
else if(p==='praesentation.pdf')e.respondWith(hol('praesentation','application/pdf').then(function(r){return r||Response.redirect(B)}));
else if(m=p.match(/^fotos\/([\w-]+)\.webp$/))e.respondWith(hol('f-'+m[1],'image/webp').then(function(r){return r||new Response('',{status:403})}))});
