/* عامل الخدمة: الصفحة والبيانات من الشبكة أولاً، والصور والملفات من المخزن أولاً */
var V="khatwa-v7";
var CORE=["./","./index.html","./js/app.js","./js/covers.js","./data.json","./manifest.webmanifest","./icon-192.png","./fonts/lalezar-ar.woff2","./fonts/readex-ar-400.woff2","./fonts/readex-ar-700.woff2"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.method!=="GET")return;
  var u=new URL(r.url);if(u.origin!==location.origin)return;
  if(/\.(mp4|pdf|pptx|pptm|ppsx)$/.test(u.pathname))return;
  var fresh=r.mode==="navigate"||/\/(index\.html|data\.json|app\.js|covers\.js)$/.test(u.pathname)||u.pathname.endsWith("/");
  if(fresh){
    e.respondWith(fetch(r).then(function(res){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp);});return res;}).catch(function(){return caches.match(r).then(function(m){return m||caches.match("./index.html");});}));
  }else{
    e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){if(res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp);});}return res;});}));
  }
});
