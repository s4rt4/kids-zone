// Dunia Huruf: "A untuk Apel" untuk setiap huruf, atau cari huruf depan yang hilang.
KZ.game.huruf = wadah => {
  const { el, suara, acak, huruf } = KZ, abjad = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', gaya = i => KZ.gaya(KZ.WARNA[i % 7]);
  const kecil = i => abjad[i].toLowerCase(), kalimat = i => `${abjad[i]} untuk ${huruf[i].kata}`;
  const ucapHuruf = i => suara.ucap('huruf/' + kecil(i), 'Huruf ' + abjad[i]), ucapUntuk = i => suara.ucap('untuk/' + kecil(i), kalimat(i));
  const gambar = h => {
    if (!h.hewan) return KZ.gambar('benda-' + h.gambar, h.emoji);
    const g = KZ.fotoKecil(h.hewan);
    g.alt = ''; return g;
  };

  function belajar(isi) {
    const lembar = KZ.lembar(isi, 26, i => ({
      label: kalimat(i), gaya: gaya(i), tengah: el('div.contoh', {}, KZ.gambar('huruf-' + kecil(i), abjad[i])),
      bawah: [el('b.awal', {}, abjad[i]), ' untuk ', el('b.awal', {}, huruf[i].kata[0]), huruf[i].kata.slice(1)],
      async ucap(layar) { KZ.siapkan(['huruf-' + kecil((i + 1) % 26)]); layar.classList.add('bersuara'); await ucapUntuk(i); layar.classList.remove('bersuara'); },
    }));
    isi.append(el('div.papan.papan-petak', {}, huruf.map((h, i) => el('span.lubang', {}, el('button.petak', { style: gaya(i), 'aria-label': kalimat(i), onclick: () => lembar.buka(i) }, abjad[i])))));
    return lembar.bersihkan;
  }

  function main(isi) {
    const urut = acak(huruf.map((_, i) => i));
    return KZ.kuis(isi, () => {
      const i = urut.shift(); urut.push(i);
      const lain = acak(huruf.map((_, n) => n).filter(n => n !== i)).slice(0, 3);
      return {
        tampil: el('div.soal-huruf', {}, el('div.contoh', {}, gambar(huruf[i])), el('p', { 'aria-label': 'Huruf depannya hilang' }, el('span.kosong', {}, '?'), huruf[i].kata.slice(1))),
        tanya: async () => await suara.ucap('main/cari', 'Ayo cari!') && await ucapHuruf(i),
        opsi: [i, ...lain].map(n => ({ isi: abjad[n], label: 'Huruf ' + abjad[n], gaya: gaya(n), benar: n === i })),
        jawab: () => { isi.querySelector('.kosong').textContent = abjad[i]; return ucapUntuk(i); },
      };
    });
  }

  KZ.latar('memori');
  return KZ.duaMode(wadah, 'Dunia Huruf', { Belajar: belajar, Main: main });
};
