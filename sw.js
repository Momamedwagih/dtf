// بيحفظ شاشة التشغيل بس على الجهاز علشان تفتح من غير نت — مابيخزنش أي بيانات من البرنامج
var CACHE = "dtf-launcher-8", FILES = ["./", "index.html", "manifest.webmanifest", "icon-scp-192.png", "mwh.webp"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x.indexOf("dtf-launcher") === 0 && x !== CACHE; }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  var r = e.request; if (r.method !== "GET" || new URL(r.url).origin !== location.origin || r.url.indexOf(self.registration.scope) !== 0) return;
  var hit = function () { return caches.match(r, { ignoreSearch: true }); };
  var net = fetch(r, { cache: "no-cache" }).then(function (x) { if (x.ok && !new URL(r.url).search) { var y = x.clone(); caches.open(CACHE).then(function (c) { c.put(r, y); }); } return x; });
  var slow = new Promise(function (ok) { setTimeout(ok, 4000); }).then(hit).then(function (x) { return x || net; });
  e.respondWith(Promise.race([net, slow]).catch(function () { return hit().then(function (x) { return x || Response.error(); }); }));
});
