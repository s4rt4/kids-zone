// Dunia Hewan: pilih kategori, sentuh hewan, dengar nama lalu suaranya.
KZ.game.hewan = wadah => {
  const { el, suara, fotoHewan, fotoKecil } = KZ;
  let kat = KZ.kategori[0], buka = null, otomatis = false, giliran = 0;
  const kisi = el('div.kisi'), judul = el('h1');
  const tab = KZ.kategori.map(k => el('button.tab', { 'aria-label': k.nama, style: `--w:var(--${k.warna});--t:var(--${k.warna}-tua)`, onclick: () => { suara.ucap('kategori/' + k.id, k.nama); pilih(k); } }, fotoKecil(Object.keys(k.hewan)[0])));
  tab.forEach(t => { t.firstChild.alt = ''; });

  function pilih(k) {
    kat = k; judul.textContent = k.nama;
    wadah.style.setProperty('--w', `var(--${k.warna})`); // warna lembut di belakang hewan
    tab.forEach((t, i) => t.setAttribute('aria-pressed', KZ.kategori[i] === k));
    kisi.replaceChildren(...Object.keys(k.hewan).map(id => {
      return el('button.kartu', { onclick: () => tampil(id) }, fotoKecil(id, true), el('span', {}, k.hewan[id]));
    }));
    scrollTo(0, 0);
  }

  async function tampil(id) {
    const g = ++giliran, foto = fotoHewan(id), mulut = fotoHewan(id, 2), ids = Object.keys(kat.hewan);
    const geser = n => ids[(ids.indexOf(id) + n + ids.length) % ids.length];
    mulut.alt = '';
    const putar = el('button.tombol.hijau', { onclick: () => { otomatis = !otomatis; tampil(id); } }, otomatis ? 'Berhenti' : 'Putar semua');
    const layar = el('div.besar-hewan', { role: 'dialog', 'aria-label': kat.hewan[id] },
      el('button.tutup', { 'aria-label': 'Tutup', onclick: tutup }),
      el('button.panah.kiri', { 'aria-label': 'Sebelumnya', onclick: () => { otomatis = false; tampil(geser(-1)); } }),
      el('button.foto', { 'aria-label': 'Dengar lagi', onclick: () => { otomatis = false; tampil(id); } }, foto, mulut),
      el('button.panah.kanan', { 'aria-label': 'Berikutnya', onclick: () => { otomatis = false; tampil(geser(1)); } }),
      el('div.bawah', {}, el('h2', {}, kat.hewan[id]), putar));
    // Foto kecil tampil dulu; mulut baru bergerak kalau foto keduanya sudah siap
    const bingkai = foto.parentElement;
    if (!foto.complete) {
      bingkai.style.backgroundImage = `url("assets/hewan/kecil/${id}_v1.webp")`;
      foto.addEventListener('load', () => { bingkai.style.backgroundImage = ''; });
    }
    mulut.decode().then(() => bingkai.classList.add('dua'), () => {});
    if (buka) buka.replaceWith(layar); else wadah.append(layar);
    buka = layar;
    if (!await suara.namaHewan(id) || g !== giliran) return;
    layar.classList.add('bersuara');
    const ok = await suara.suaraHewan(id);
    layar.classList.remove('bersuara');
    if (!ok || !otomatis) return;
    await KZ.tunggu(500);
    if (g === giliran) tampil(geser(1));
  }

  function tutup() { giliran++; otomatis = false; suara.diam(); if (buka) buka.remove(); buka = null; }
  const tombol = e => { if (e.key === 'Escape') tutup(); };
  addEventListener('keydown', tombol);

  KZ.latar('hewan');
  wadah.append(el('header', {}, judul, el('div.deret-tab', {}, tab)), kisi);
  pilih(kat);
  return () => { giliran++; otomatis = false; removeEventListener('keydown', tombol); };
};
