// Dunia Kendaraan: pilih kendaraan, musik langsung main. Sentuh kendaraannya supaya melompat dan ngebut.
// Nama tidak diucapkan di sini; pengenalan nama ada di permainan lain.
KZ.game.kendaraan = wadah => {
  const { el, suara } = KZ, tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x = 0, laju = 1, jalan = false, bingkai, lalu = 0, kini = null;
  const gambar = v => KZ.gambar(v.id, '🚗');
  const badan = el('span.badan'), mobil = el('button.kendaraan-jalan', { onclick: ngebut }, badan);
  const lintasan = el('div.lintasan', {}, mobil), nama = el('h1', { 'aria-live': 'polite' });
  const rem = el('button.tombol.rem', { onclick: () => { suara.klik(); setJalan(!jalan); } });
  const pilihan = KZ.kendaraan.map(v => el('button.pilih-kendaraan', { 'aria-label': v.nama, onclick: () => pilih(v) }, gambar(v)));

  function setJalan(ya) {
    jalan = ya; badan.classList.toggle('getar', ya);
    rem.textContent = ya ? 'Berhenti' : 'Jalan'; rem.classList.toggle('merah', ya); rem.classList.toggle('hijau', !ya);
    if (ya) suara.putarMusik(`assets/kendaraan/${kini.id}.mp3`); else suara.hentiMusik();
  }
  function pilih(v) {
    kini = v; KZ.latar(v.tempat); wadah.dataset.tempat = v.tempat;
    nama.textContent = v.nama; mobil.setAttribute('aria-label', v.nama + ', sentuh supaya ngebut');
    badan.replaceChildren(gambar(v));
    pilihan.forEach((b, i) => b.setAttribute('aria-pressed', KZ.kendaraan[i] === v));
    const b = pilihan[KZ.kendaraan.indexOf(v)], g = b.parentElement;
    g.scrollTo({ left: b.offsetLeft - (g.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
    x = -mobil.offsetWidth * .4; laju = 1;
    setJalan(true);
  }
  function ngebut() {
    if (!jalan) setJalan(true);
    laju = 3.2; suara.benar();
    if (!tenang) mobil.firstChild.animate([{ translate: '0 0' }, { translate: '0 -34%', rotate: '-7deg' }, { translate: '0 0' }], { duration: 520, easing: 'ease-out' });
  }
  function gerak(t) {
    const dt = Math.min(50, t - lalu); lalu = t;
    if (jalan) {
      laju += (1 - laju) * dt / 900;
      x += dt * laju * lintasan.clientWidth / (tenang ? 16000 : 7000);
      if (x > lintasan.clientWidth) x = -mobil.offsetWidth;
      mobil.style.transform = `translateX(${x}px)`;
    }
    bingkai = requestAnimationFrame(gerak);
  }
  const sembunyi = () => { if (document.hidden && jalan) setJalan(false); };
  document.addEventListener('visibilitychange', sembunyi);

  wadah.append(el('div.atas', {}, nama, rem), lintasan, el('nav.garasi', { 'aria-label': 'Pilih kendaraan' }, pilihan));
  pilih(KZ.kendaraan[0]); bingkai = requestAnimationFrame(gerak);
  return () => { cancelAnimationFrame(bingkai); document.removeEventListener('visibilitychange', sembunyi); };
};
