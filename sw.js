/* Service worker katalog Entrepreneurship HIMATHRIK.
   Berkas website: ambil dari internet dulu, simpan salinan, pakai salinan saat offline.
   Data katalog dari Apps Script tidak lewat sini. Data disimpan oleh index.html di localStorage. */
const CACHE = "himathrik-v2";
const ASET = ["./", "index.html", "logo.png", "manifest.json", "icon-192.png", "icon-512.png"];

// Satu berkas yang gagal diunduh tidak boleh menggagalkan pemasangan service worker.
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(ASET.map(function (a) { return c.add(a).catch(function () {}); }));
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (ks) {
        return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(r)
      .then(function (res) {
        if (res.ok) {
          const salinan = res.clone();
          caches.open(CACHE).then(function (c) { c.put(r, salinan); });
        }
        return res;
      })
      .catch(function () {
        return caches.match(r).then(function (m) { return m || caches.match("index.html"); });
      })
  );
});
