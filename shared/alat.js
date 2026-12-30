(() => {
  // el('button.keping', { onclick, 'aria-label': '...' }, anak...)
  KZ.el = (sel, prop = {}, ...anak) => {
    const [tag, ...kelas] = sel.split('.'), e = document.createElement(tag || 'div');
    if (kelas.length) e.className = kelas.join(' ');
    if (tag === 'button') e.type = 'button';
    for (const [k, v] of Object.entries(prop)) k.startsWith('on') ? e[k] = v : e.setAttribute(k, v);
    e.append(...anak.flat().filter(a => a != null));
    return e;
  };

  // Kelas .memuat menampilkan denyut sampai gambar selesai dimuat
  const muat = (img, src) => {
    img.classList.add('memuat');
    const usai = () => img.classList.remove('memuat');
    img.addEventListener('load', usai); img.addEventListener('error', usai);
    img.src = src; if (img.complete && img.naturalWidth) usai();
    return img;
  };

  // Gambar dari assets/img/{nama}.webp. Selama belum ada, tampil emoji pengganti.
  KZ.gambar = (nama, emoji = '') => {
    const kotak = KZ.el('span.gambar', { 'aria-hidden': 'true' }), img = new Image();
    img.alt = ''; img.draggable = false;
    img.onerror = () => img.replaceWith(KZ.el('span.emoji', {}, emoji));
    muat(img, `assets/img/${nama}.webp`);
    kotak.append(img);
    return kotak;
  };

  // Foto kecil (400 px) untuk kartu dan tombol. Foto besar hanya untuk layar satu hewan.
  const foto = (id, src, malas) => {
    const img = new Image();
    if (malas) img.loading = 'lazy';
    img.alt = KZ.namaHewan[id]; img.draggable = false;
    return muat(img, src);
  };
  KZ.fotoKecil = (id, malas) => foto(id, `assets/hewan/kecil/${id}_v1.webp`, malas);
  KZ.fotoHewan = (id, versi = 1) => foto(id, `assets/hewan/${id}_v${versi}.webp`);

  // Unduh lebih awal supaya nanti langsung tampil
  const siap = {};
  KZ.siapkan = daftar => daftar.forEach(nama => { if (!siap[nama]) (siap[nama] = new Image()).src = `assets/img/${nama}.webp`; });

  // Warna dasar dulu, lalu gambar bg-{nama}.webp setelah selesai dimuat
  KZ.latar = nama => {
    const l = document.getElementById('latar');
    if (l.dataset.nama === nama) return;
    l.dataset.nama = nama; l.className = 'latar-' + nama; l.style.backgroundImage = '';
    const img = new Image();
    img.onload = () => { if (l.dataset.nama === nama) l.style.backgroundImage = `url("${img.src}")`; };
    img.src = `assets/img/bg-${nama}.webp`;
  };

  KZ.acak = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  KZ.tunggu = ms => new Promise(r => setTimeout(r, ms));

  KZ.konfeti = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const k = KZ.el('div.konfeti', { 'aria-hidden': 'true' });
    for (let i = 0; i < 50; i++) {
      const s = document.createElement('i');
      s.style.cssText = `left:${Math.random() * 100}%;--w:var(--${['merah', 'kuning', 'biru', 'hijau', 'ungu'][i % 5]});--g:${Math.random() * 30 - 15}vw;--p:${Math.random() * 900 - 450}deg;animation-delay:${Math.random() * .5}s;border-radius:${i % 3 ? 3 : 50}${i % 3 ? 'px' : '%'}`;
      k.append(s);
    }
    document.body.append(k); setTimeout(() => k.remove(), 3500);
  };

  // Layar akhir permainan
  KZ.selesai = (wadah, lagi) => {
    const tombol = KZ.el('button.tombol.hijau', { onclick: () => { KZ.suara.klik(); layar.remove(); lagi(); } }, 'Main lagi');
    const layar = KZ.el('div.selesai', { role: 'dialog', 'aria-label': 'Permainan selesai' },
      KZ.gambar('maskot-senang', '🦧'), KZ.el('h2', {}, 'Hore! Kamu berhasil!'),
      KZ.el('div.baris', {}, tombol, KZ.el('button.tombol.biru', { onclick: () => location.hash = '#/' }, 'Pilih permainan')));
    wadah.append(layar); tombol.focus({ preventScroll: true });
    KZ.konfeti(); KZ.suara.benar();
    KZ.suara.ucap('main/selesai', 'Hore! Kamu berhasil!');
  };
})();
