// Bagian yang dipakai bersama oleh Dunia Huruf, Angka, dan Warna
(() => {
  const { el, suara } = KZ;
  KZ.WARNA = ['merah', 'jingga', 'kuning', 'hijau', 'toska', 'biru', 'ungu'];
  KZ.gaya = w => `--w:var(--${w});--t:var(--${w}-tua)${w === 'kuning' ? ';--h:var(--tinta)' : ''}`; // --h: warna tulisan di petak

  // Judul dan dua tombol mode. mode = { 'Belajar': isi => cleanupFn, 'Main': ... }
  KZ.duaMode = (wadah, judul, mode) => {
    let bersihkan = null;
    const isi = el('div.isi');
    const pilih = nama => {
      if (bersihkan) bersihkan();
      suara.diam(); isi.replaceChildren(); scrollTo(0, 0);
      tab.forEach(t => t.setAttribute('aria-pressed', t.textContent === nama));
      bersihkan = mode[nama](isi);
    };
    const tab = Object.keys(mode).map(n => el('button.mode', { onclick: () => { suara.klik(); pilih(n); } }, n));
    wadah.classList.add('kenal');
    wadah.append(el('header', {}, el('h1', {}, judul), el('div.deret-mode', {}, tab)), isi);
    pilih(Object.keys(mode)[0]);
    return () => { if (bersihkan) bersihkan(); };
  };

  // Layar penuh dengan panah. buat(i) = { label, gaya, tengah, bawah, ucap(layar, masih) }
  KZ.lembar = (wadah, jumlah, buat) => {
    let layar = null, giliran = 0;
    const tutup = () => { giliran++; suara.diam(); if (layar) layar.remove(); layar = null; };
    const buka = i => {
      const g = ++giliran, d = buat(i), ke = n => () => buka((i + n + jumlah) % jumlah);
      const ulang = () => { const u = ++giliran; d.ucap(baru, () => u === giliran); };
      const baru = el('div.besar-hewan', { role: 'dialog', 'aria-label': d.label, style: d.gaya },
        el('button.tutup', { 'aria-label': 'Tutup', onclick: tutup }),
        el('button.panah.kiri', { 'aria-label': 'Sebelumnya', onclick: ke(-1) }),
        el('div.tengah', { onclick: e => { if (!e.target.closest('.sendiri')) ulang(); } }, d.tengah),
        el('button.panah.kanan', { 'aria-label': 'Berikutnya', onclick: ke(1) }),
        el('div.bawah', {}, el('h2', {}, d.bawah), el('button.tombol.hijau', { onclick: ulang }, 'Dengar lagi')));
      if (layar) layar.replaceWith(baru); else wadah.append(baru);
      layar = baru; d.ucap(baru, () => g === giliran);
    };
    const tombol = e => { if (e.key === 'Escape') tutup(); };
    addEventListener('keydown', tombol);
    return { buka, bersihkan: () => { tutup(); removeEventListener('keydown', tombol); } };
  };

  KZ.bintang = (jumlah, n) => el('div.bintang', { role: 'img', 'aria-label': `${n} dari ${jumlah} benar` }, Array.from({ length: jumlah }, (_, i) => el(i < n ? 'i.nyala' : 'i')));

  // Lima soal pilihan. buat(n) = { ulang, tampil, tanya(): Promise, opsi: [{ isi, label, gaya, benar }], jawab(): Promise }
  KZ.kuis = (wadah, buat, jumlah = 5) => {
    let hidup = true, nomor;
    const soal = () => {
      const s = buat(nomor);
      let terjawab = false;
      const atas = el('div.atas-kuis', {}, KZ.bintang(jumlah, nomor));
      wadah.replaceChildren(el('div.kuis', {}, atas, s.tampil,
        el('button.tombol.hijau', { onclick: () => { if (!terjawab) s.tanya(); } }, 'Dengar lagi'),
        el('div.pilihan-kuis', {}, KZ.acak(s.opsi).map(o => {
          const b = el('button.petak', { 'aria-label': o.label, style: o.gaya, onclick: async () => {
            if (terjawab) return;
            if (!o.benar) { b.disabled = true; suara.salah(); await suara.ucap('main/coba-lagi', 'Ayo, coba lagi!'); return; }
            terjawab = true; b.classList.add('betul'); nomor++; suara.benar(); atas.replaceChildren(KZ.bintang(jumlah, nomor));
            await s.jawab(); if (!hidup) return;
            await suara.puji(); if (!hidup) return;
            nomor < jumlah ? soal() : KZ.selesai(wadah, mulai);
          } }, o.isi);
          return b;
        }))));
      s.tanya();
    };
    const mulai = () => { nomor = 0; soal(); };
    mulai();
    return () => { hidup = false; };
  };
})();
