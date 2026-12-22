// Otomatik üretildi (scripts/make-sw.mjs)
const CACHE = 'kargo-1574079ec0';
const FILES = ["./","./art/binalar/donme-dolap-kilitli.svg","./art/binalar/donme-dolap.svg","./art/binalar/fener-kilitli.svg","./art/binalar/fener.svg","./art/binalar/iskele-kilitli.svg","./art/binalar/iskele.svg","./art/binalar/kafe-insaat.svg","./art/binalar/kafe-kilitli.svg","./art/binalar/kafe.svg","./art/binalar/kulube-kilitli.svg","./art/binalar/kulube.svg","./art/binalar/vinc-kilitli.svg","./art/binalar/vinc.svg","./art/logo-en.png","./art/logo-tr.png","./art/menu-arka.svg","./art/oyun-arka.svg","./art/simgeler/altin.svg","./art/simgeler/anahtar.svg","./art/simgeler/ayarlar.svg","./art/simgeler/bekleme-yuvasi.svg","./art/simgeler/bomba.svg","./art/simgeler/dondur.svg","./art/simgeler/duraklat.svg","./art/simgeler/geri-al.svg","./art/simgeler/hediye.svg","./art/simgeler/kilit.svg","./art/simgeler/tac.svg","./art/simgeler/takvim.svg","./art/simgeler/vinc.svg","./art/simgeler/yildiz.svg","./art/simgeler/yuva.svg","./art/simgeler/zincir.svg","./assets/admob-BEz4hdGS.js","./assets/boot-Co3KlRf_.js","./assets/fredoka-hebrew-400-normal-CT3eDt6U.woff2","./assets/fredoka-hebrew-400-normal-S03uWvSu.woff","./assets/fredoka-hebrew-600-normal-BiVDObXj.woff","./assets/fredoka-hebrew-600-normal-CTBxhdlE.woff2","./assets/fredoka-hebrew-700-normal-DBqnFHCe.woff2","./assets/fredoka-hebrew-700-normal-DiqR04Vd.woff","./assets/fredoka-latin-400-normal-17JuUzdy.woff2","./assets/fredoka-latin-400-normal-DbXSrOeS.woff","./assets/fredoka-latin-600-normal-C4zohCW5.woff2","./assets/fredoka-latin-600-normal-CcrEjrB4.woff","./assets/fredoka-latin-700-normal-BOIZVyIN.woff2","./assets/fredoka-latin-700-normal-C8FeHd3X.woff","./assets/index-DZpprNI8.css","./assets/index-DyiQk7p7.js","./assets/levels.worker-DILAph_G.js","./assets/web-CE-0U5uj.js","./assets/web-CI6SXB6z.js","./assets/web-Cc4S7en1.js","./assets/web-CeH9rG8r.js","./assets/web-DBot3Gr5.js","./gizlilik.html","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
// Yalnızca bu oyunun eski önbellekleri silinir (aynı github.io adresindeki başka oyunlara dokunmaz).
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('kargo-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)),
  );
});
