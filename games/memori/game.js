// Kartu Memori: 3 pasang, lalu 4, lalu 6.
KZ.game.memori = wadah => {
  const { el, suara, acak } = KZ, TINGKAT = [3, 4, 6];
  let hidup = true, tingkat = 0;
  const meja = el('div.meja');

  function mulai() {
    const pasang = TINGKAT[tingkat], isi = acak(KZ.hewanMudah).slice(0, pasang);
    let buka = [], cocok = 0;
    meja.dataset.pasang = pasang;
    meja.replaceChildren(...acak([...isi, ...isi]).map((id, i) => {
      const k = el('button.kartu-memori', { 'aria-label': `Kartu ${i + 1}, tertutup`, onclick: async () => {
        if (buka.length === 2 || k.classList.contains('buka')) return;
        suara.klik(); k.classList.add('buka'); k.setAttribute('aria-label', KZ.namaHewan[id]);
        buka.push({ k, id });
        if (buka.length < 2) { suara.namaHewan(id); return; }
        const [a, b] = buka;
        if (a.id === b.id) {
          buka = []; cocok++; suara.benar(); [a.k, b.k].forEach(e => e.classList.add('cocok'));
          const habis = cocok === pasang;
          await suara.namaHewan(id);
          if (!habis || !hidup) return;
          await suara.puji();
          if (!hidup) return;
          tingkat = (tingkat + 1) % TINGKAT.length; KZ.selesai(wadah, mulai);
        } else {
          suara.namaHewan(id); await KZ.tunggu(1300);
          [a, b].forEach(e => { e.k.classList.remove('buka'); e.k.setAttribute('aria-label', 'Kartu tertutup'); });
          buka = [];
        }
      } }, el('span.sisi.belakang'), el('span.sisi.depan', {}, KZ.fotoHewan(id)));
      return k;
    }));
  }

  KZ.latar('memori');
  wadah.append(el('h1', {}, 'Cari gambar yang sama!'), meja);
  mulai(); suara.ucap('main/cari-pasangan', 'Cari gambar yang sama!');
  return () => { hidup = false; };
};
