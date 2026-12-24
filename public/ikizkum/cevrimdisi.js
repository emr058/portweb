// Oyunu internetsiz de açar. Bağlantı varsa sayfanın yenisi gelir; ağ yoksa, 4 saniyede yanıt gelmezse ya da site hata verirse son kopya açılır.
// Yalnız oyunun sayfası, simgesi ve yazı tipi saklanır; isimsiz sayım buradan geçmez.
const DEPO = 'ikizkum-1', SAYFA = new URL('.', self.location).pathname.slice(0, -1); // /ikizkum
const depo = () => caches.open(DEPO);

self.addEventListener('install', o => { o.waitUntil(depo().then(d => d.add(SAYFA))); self.skipWaiting(); });
self.addEventListener('activate', o => o.waitUntil(self.clients.claim()));

async function sayfa(o) {
  const eski = await (await depo()).match(SAYFA);
  const ag = fetch(o.request).then(y => {
    // Bölüm sayfaları (/ikizkum/b/12) aynı oyundur; ana sayfanın kopyasına onların başlığı yazılmasın.
    if (y.ok && new URL(o.request.url).pathname === SAYFA) { const kopya = y.clone(); o.waitUntil(depo().then(d => d.put(SAYFA, kopya))); }
    return y;
  });
  o.waitUntil(ag.catch(() => {})); // yavaş bağlantıda son kopya açılsa da yenisi arkada inip saklanır
  if (!eski) return ag;
  const y = await Promise.race([ag.catch(() => null), new Promise(bitti => setTimeout(bitti, 4000))]);
  return y && (y.ok || y.type === 'opaqueredirect') ? y : eski;
}
async function dosya(o) { // adı değişmeden içeriği değişmeyen dosyalar bir kez iner
  const d = await depo(), eski = await d.match(o.request);
  if (eski) return eski;
  const y = await fetch(o.request);
  if (y.ok) o.waitUntil(d.put(o.request, y.clone()));
  return y;
}
self.addEventListener('fetch', o => {
  const u = new URL(o.request.url);
  if (o.request.method !== 'GET') return;
  if (o.request.mode === 'navigate') o.respondWith(sayfa(o));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.host) || (u.origin === self.location.origin && u.pathname.startsWith(SAYFA + '/') && u.pathname.endsWith('.png'))) o.respondWith(dosya(o));
});
