(() => {
  const { el, gambar, suara } = KZ, app = document.getElementById('app');
  let bersihkan = null, mulai = false;

  function splash() {
    KZ.latar('menu'); KZ.siapkan(KZ.menu.map(m => 'menu-' + m.id));
    const warna = ['merah', 'kuning', 'biru', 'hijau', 'ungu', 'jingga', 'toska', 'merah'];
    let i = 0;
    const kata = k => el('span.kata', {}, [...k].map(h => {
      const lubang = el('span.lubang', {}, el('span.ubin', { style: `--w:var(--${warna[i]});--t:var(--${warna[i]}-tua);--i:${i}` }, h));
      i++; return lubang;
    }));
    app.replaceChildren(el('div.splash', {},
      el('h1.papan.judul', { 'aria-label': 'Kids Zone' }, kata('KIDS'), kata('ZONE')),
      el('div.sapa', {}, gambar('maskot-sapa', '🦧'),
        el('button.tombol.merah.besar', { onclick: () => {
          suara.bukaKunci(); mulai = true;
          if (tujuan()) return rute();
          rute(); suara.klik();
          suara.ucap('umum/selamat-datang', 'Halo! Selamat datang di Kids Zone!').then(ok => ok && suara.ucap('umum/mau-main-apa', 'Mau main apa hari ini?'));
        } }, 'Ayo main!'))));
  }

  // Ambil suara nama permainan lebih dulu, satu per satu, supaya langsung berbunyi saat disentuh
  let disiapkan = false;
  async function siapkanSuara() {
    if (disiapkan || !location.protocol.startsWith('http')) return;
    disiapkan = true;
    for (const m of KZ.menu) try { await (await fetch(`assets/suara/menu/${m.id}.mp3`)).blob(); } catch { /* nanti dimuat saat disentuh */ }
  }

  function menu() {
    siapkanSuara();
    KZ.latar('menu');
    let dipilih = false;
    app.replaceChildren(el('div.menu', {}, el('h1', {}, 'Mau main apa?'),
      el('div.papan.pilihan', {}, KZ.menu.map((m, n) => {
        const b = el('button.keping-menu', { style: `--w:var(--${m.warna});--t:var(--${m.warna}-tua)`, onclick: async () => {
          if (dipilih) return;
          dipilih = true; b.classList.add('angkat'); suara.klik();
          // Tunggu sampai ucapannya habis. Kalau internet macet, tetap masuk: 2,5 detik belum berbunyi, atau 6 detik belum selesai
          const habis = suara.ucap('menu/' + m.id, m.nama);
          await Promise.race([habis, KZ.tunggu(2500).then(() => suara.berbunyi() ? habis : null), KZ.tunggu(6000)]);
          if (b.isConnected) location.hash = '#/' + m.id;
        } },
          el(`span.lubang.bentuk-${n % 4}`, {}, el('span.keping', {}, gambar('menu-' + m.id, m.emoji))), el('span.nama', {}, m.nama));
        return b;
      }))));
  }

  const tujuan = () => KZ.game[location.hash.slice(2)];

  function rute() {
    if (!mulai) return splash();
    if (bersihkan) bersihkan();
    bersihkan = null; suara.diam(); suara.hentiMusik(); scrollTo(0, 0);
    const g = tujuan();
    if (!g) return menu();
    const isi = el('div.permainan.' + location.hash.slice(2));
    app.replaceChildren(el('button.pulang', { 'aria-label': 'Kembali ke menu', onclick: () => { suara.klik(); location.hash = '#/'; } }), isi);
    bersihkan = g(isi) || null;
  }
  addEventListener('hashchange', rute);
  addEventListener('contextmenu', e => { if (e.target.closest('button, img')) e.preventDefault(); });
  rute();

  // Simpan file di perangkat (sw.js). Di localhost mati supaya perubahan langsung terlihat; coba dengan ?sw
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.search === '?sw')) addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('sw.js');
      const { active } = await navigator.serviceWorker.ready;
      active.postMessage(performance.getEntriesByType('resource').map(r => r.name));
    } catch (e) { console.warn('Penyimpanan offline tidak aktif:', e); }
  });
})();
