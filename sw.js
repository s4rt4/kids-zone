// Menyimpan file di perangkat: kunjungan berikutnya langsung tampil, juga tanpa internet.
// Halaman, kode, dan font (semua yang disebut index.html) diperbarui sekaligus, jadi versinya tidak tercampur.
// Gambar dan suara disimpan saat pertama dipakai, lalu dicek ulang kalau sudah lebih dari sehari.
const NAMA = 'kids-zone-2', SEHARI = 864e5, AWAL = new URL('./', self.location).href;

const ambil = async (url, opsi) => {
  try { return await fetch(url, opsi); } catch { return fetch(url, opsi); } // coba sekali lagi
};

async function segarkan(opsi) {
  const awal = await ambil(AWAL, opsi);
  if (!awal.ok) throw new Error('index ' + awal.status);
  const html = await awal.clone().text();
  const url = [...new Set([...html.matchAll(/(?:src|href)="([^":]+)"/g)].map(m => new URL(m[1], AWAL).href))];
  // Isi langsung dibaca: koneksi terbatas, dan yang belum dibaca menahan unduhan berikutnya
  const isi = await Promise.all(url.map(async u => {
    const r = await ambil(u, opsi);
    return new Response(await r.blob(), { status: r.status, headers: r.headers });
  }));
  if (isi.some(r => !r.ok)) throw new Error('ada file yang gagal');
  const c = await caches.open(NAMA);
  await Promise.all([c.put(AWAL, awal), ...url.map((u, i) => c.put(u, isi[i]))]);
}

async function simpan(url, opsi) {
  const r = await ambil(url, opsi);
  if (r.status === 200) await (await caches.open(NAMA)).put(url, r);
}

// Pemutar suara meminta sebagian file (Range); Safari hanya menerima jawaban 206
async function potong(r, range) {
  const m = /^bytes=(\d+)-(\d*)$/.exec(range || '');
  if (!m || r.status !== 200) return r;
  const jawab = (isi, a, z, n) => new Response(isi, { status: 206, headers: {
    'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Accept-Ranges': 'bytes',
    'Content-Length': z - a + 1, 'Content-Range': `bytes ${a}-${z}/${n}` } });
  const panjang = +r.headers.get('Content-Length');
  if (m[1] === '0' && !m[2] && panjang && !r.headers.get('Content-Encoding')) return jawab(r.body, 0, panjang - 1, panjang); // sambil diunduh
  const b = await r.arrayBuffer(), a = +m[1], z = Math.min(m[2] ? +m[2] : Infinity, b.byteLength - 1);
  if (a > z) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${b.byteLength}` } });
  return jawab(b.slice(a, z + 1), a, z, b.byteLength);
}

async function layani(e, url, aset) {
  const c = await caches.open(NAMA), ada = await c.match(url), range = e.request.headers.get('range');
  if (ada) {
    if (aset && Date.now() - Date.parse(ada.headers.get('Date')) > SEHARI) e.waitUntil(simpan(url, { cache: 'no-cache' }).catch(() => {}));
    return potong(ada, range);
  }
  const r = await ambil(url);
  if (r.status === 200) e.waitUntil(c.put(url, r.clone()).catch(() => {}));
  return potong(r, range);
}

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(segarkan()); });
// Kalau banyak gambar diganti sekaligus, naikkan angka di NAMA: simpanan lama dihapus, jadi gambarnya tidak tercampur
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('kids-zone') && n !== NAMA) await caches.delete(n);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(AWAL)) return;
  const halaman = e.request.mode === 'navigate';
  if (halaman && u.pathname !== new URL(AWAL).pathname && !u.pathname.endsWith('/index.html')) return;
  if (halaman) e.waitUntil(segarkan({ cache: 'no-cache' }).catch(() => {}));
  e.respondWith(layani(e, halaman ? AWAL : u.origin + u.pathname, u.pathname.includes('/assets/')));
});
// Kunjungan pertama: simpan juga file yang dimuat sebelum sw.js aktif
self.addEventListener('message', e => {
  if (!Array.isArray(e.data)) return;
  e.waitUntil((async () => {
    const c = await caches.open(NAMA);
    for (const s of new Set(e.data)) if (String(s).startsWith(AWAL) && !await c.match(s)) await simpan(s).catch(() => {});
  })());
});
