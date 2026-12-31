// Dunia Bentuk: geser keping ke lubang yang pas (atau sentuh keping, lalu sentuh lubangnya). 3, 4, lalu 6 keping.
KZ.game.bentuk = wadah => {
  const { el, suara, acak } = KZ, TINGKAT = [3, 4, 6];
  let hidup = true, tingkat = 0;
  const papan = el('div.papan.papan-bentuk'), baki = el('div.baki'), bintang = el('div.atas-kuis');
  const gambar = (b, kelas) => { const s = el('span.' + kelas, { style: KZ.gaya(b.warna) }); s.innerHTML = `<svg viewBox="0 0 100 106" aria-hidden="true"><path class="sisi-bawah" d="${b.d}" transform="translate(0 6)"/><path class="muka" d="${b.d}"/></svg>`; return s; };
  const ucap = b => suara.ucap('bentuk/' + b.id, b.nama);

  function mulai() {
    const isi = acak(KZ.bentuk).slice(0, TINGKAT[tingkat]);
    let dipilih = null, sisa = isi.length;
    bintang.replaceChildren(KZ.bintang(TINGKAT.length, tingkat));
    papan.dataset.isi = isi.length;

    const lubang = acak(isi).map(b => {
      const e = el('button.lubang-bentuk', { 'aria-label': 'Lubang ' + b.nama, onclick: () => { if (dipilih) pasang(dipilih, { b, e }); } }, gambar(b, 'bayangan'));
      return { b, e };
    });

    function pilih(k) {
      if (dipilih) dipilih.e.classList.remove('dipilih');
      dipilih = k; k.e.classList.add('dipilih'); ucap(k.b);
    }
    async function pasang(k, l) {
      if (l.e.classList.contains('terisi')) return;
      if (l.b !== k.b) { suara.salah(); return; }
      dipilih = null; sisa--;
      k.e.classList.add('terpasang'); k.e.disabled = true;
      l.e.classList.add('terisi'); l.e.setAttribute('aria-label', l.b.nama); l.e.append(gambar(l.b, 'keping-bentuk')); suara.benar();
      const habis = !sisa;
      await ucap(l.b);
      if (!habis || !hidup) return;
      await suara.puji(); if (!hidup) return;
      tingkat = (tingkat + 1) % TINGKAT.length;
      if (tingkat) return mulai();
      bintang.replaceChildren(KZ.bintang(TINGKAT.length, TINGKAT.length));
      KZ.selesai(wadah, mulai);
    }

    const keping = isi.map(b => {
      const k = { b }, e = k.e = el('button.keping-geser', { 'aria-label': b.nama, onclick: ev => { if (!ev.detail) pilih(k); } }, gambar(b, 'keping-bentuk'));
      e.onpointerdown = ev => {
        if (e.disabled || !ev.isPrimary) return;
        ev.preventDefault(); e.setPointerCapture(ev.pointerId); pilih(k);
        const x = ev.clientX, y = ev.clientY;
        e.classList.add('digeser');
        e.onpointermove = m => { e.style.transform = `translate(${m.clientX - x}px, ${m.clientY - y}px) scale(1.08)`; };
        const lepas = batal => {
          e.onpointermove = e.onpointerup = e.onpointercancel = null;
          const r = e.getBoundingClientRect(), cx = r.x + r.width / 2, cy = r.y + r.height / 2;
          e.classList.remove('digeser'); e.style.transform = '';
          if (batal) return;
          // Lubang terdekat yang masih kosong, asal kepingnya cukup dekat
          const [d, l] = lubang.filter(l => !l.e.classList.contains('terisi')).map(l => { const q = l.e.getBoundingClientRect(); return [Math.hypot(q.x + q.width / 2 - cx, q.y + q.height / 2 - cy) / q.width, l]; }).sort((a, b) => a[0] - b[0])[0] || [9];
          if (d < .6) pasang(k, l);
        };
        e.onpointerup = () => lepas(false); e.onpointercancel = () => lepas(true);
      };
      return e;
    });
    papan.replaceChildren(...lubang.map(l => l.e)); baki.replaceChildren(...keping);
  }

  KZ.latar('memori'); wadah.classList.add('kenal');
  wadah.append(el('header', {}, el('h1', {}, 'Dunia Bentuk'), bintang), el('div.meja-bentuk', {}, papan, baki));
  mulai(); suara.ucap('main/pasang-bentuk', 'Pasang bentuknya di lubang yang pas!');
  return () => { hidup = false; };
};
