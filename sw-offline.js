/* Offline copy for offline.html only. index.html is never touched by this file. */
var CACHE='toolbox-offline-v1';
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.add('offline.html')}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET'||e.request.url.indexOf('offline.html')<0)return;
 e.respondWith(caches.open(CACHE).then(function(c){return c.match(e.request,{ignoreSearch:true}).then(function(hit){
  var net=fetch(e.request).then(function(r){if(r&&r.ok)c.put(e.request,r.clone());return r});
  if(hit){e.waitUntil(net.catch(function(){}));return hit}
  return net})}))});
