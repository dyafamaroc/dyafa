var C="dyafa-v67b";
self.addEventListener("install",function(e){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}).then(function(){return self.clients.matchAll({type:"window"})}).then(function(cs){cs.forEach(function(c){try{c.navigate(c.url)}catch(x){}})}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);if(u.origin!==location.origin)return;e.respondWith(fetch(new Request(r,{cache:"no-store"})).then(function(x){var c=x.clone();caches.open(C).then(function(h){h.put(r,c)});return x}).catch(function(){return caches.match(r)}))});
