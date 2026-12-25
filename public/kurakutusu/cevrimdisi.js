// Uygulamayı internetsiz de açar. Bağlantı varsa sayfanın yenisi gelir; ağ yoksa, 4 saniyede yanıt gelmezse ya da site hata verirse son kopya açılır.
const DEPO = 'kura-kutusu-1', KOK = new URL('.', self.location).pathname, SAYFA = KOK.slice(0, -1);
const depo = () => caches.open(DEPO);
self.addEventListener('install', o => { o.waitUntil(depo().then(d => d.add(SAYFA))); self.skipWaiting(); });
self.addEventListener('activate', o => o.waitUntil(self.clients.claim()));
async function sayfa(o) {
  const eski = await (await depo()).match(SAYFA);
  const ag = fetch(o.request).then(y => { if (y.ok) { const kopya = y.clone(); o.waitUntil(depo().then(d => d.put(SAYFA, kopya))); } return y; });
  o.waitUntil(ag.catch(() => {})); if (!eski) return ag;
  const y = await Promise.race([ag.catch(() => null), new Promise(bitti => setTimeout(bitti, 4000))]);
  return y && (y.ok || y.type === 'opaqueredirect') ? y : eski;
}
self.addEventListener('fetch', o => {
  const u = new URL(o.request.url); if (o.request.method !== 'GET' || u.origin !== self.location.origin) return;
  if (o.request.mode === 'navigate') { if (u.pathname === SAYFA || u.pathname === KOK) o.respondWith(sayfa(o)); } // alttaki başka sayfalar uygulamanın yerine saklanmasın
  else if (u.pathname.startsWith(KOK) && u.pathname.endsWith('.png')) o.respondWith(depo().then(async d => (await d.match(o.request)) ?? fetch(o.request).then(y => { if (y.ok) o.waitUntil(d.put(o.request, y.clone())); return y; })));
});
