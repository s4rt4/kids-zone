// Dunia Angka: hitung hewannya satu per satu, atau tebak jumlahnya.
KZ.game.angka = wadah => {
  const { el, suara, acak, angka } = KZ, gaya = n => KZ.gaya(KZ.WARNA[(n - 1) % 7]);
  const ucap = n => suara.ucap('angka/' + n, angka[n - 1][0]);
  const foto = id => { const f = KZ.fotoKecil(id); f.alt = ''; return f; };
  const kumpulan = (n, isi) => el('div.kumpulan', { style: `--k:${n < 4 ? n : n < 5 ? 2 : n < 7 ? 3 : n < 9 ? 4 : 5}` }, isi);

  function belajar(isi) {
    const lembar = KZ.lembar(isi, 10, i => {
      const n = i + 1, [nama, id] = angka[i], hewan = Array.from({ length: n }, () => foto(id));
      return {
        label: `${nama} ${KZ.namaHewan[id]}`, gaya: gaya(n), bawah: `${nama} ${KZ.namaHewan[id].toLowerCase()}`,
        tengah: el('div.halaman-angka', {}, el('b.angka-besar', {}, String(n)), kumpulan(n, hewan)),
        async ucap(layar, masih) {
          hewan.forEach(h => h.classList.remove('dihitung')); layar.classList.add('menghitung');
          for (let k = 0; k < n; k++) { hewan[k].classList.add('dihitung'); if (!await ucap(k + 1) || !masih()) return; }
          await KZ.tunggu(350); if (!masih()) return;
          if (await ucap(n) && masih()) suara.namaHewan(id);
        },
      };
    });
    isi.append(el('div.papan.papan-petak.papan-angka', {}, angka.map(([nama], i) => el('span.lubang', {}, el('button.petak', { style: gaya(i + 1), 'aria-label': nama, onclick: () => lembar.buka(i) }, String(i + 1))))));
    return lembar.bersihkan;
  }

  function main(isi) {
    let lalu = 0;
    return KZ.kuis(isi, nomor => {
      const batas = nomor < 2 ? 5 : 10, semua = Array.from({ length: batas }, (_, i) => i + 1);
      const n = acak(semua.filter(x => x !== lalu))[0], id = acak(angka)[0][1]; lalu = n;
      let hitung = 0;
      const hewan = Array.from({ length: n }, () => {
        const b = el('button.sentuh', { 'aria-label': KZ.namaHewan[id], onclick: () => { if (b.classList.contains('dihitung')) return; b.classList.add('dihitung'); ucap(++hitung); } }, foto(id));
        return b;
      });
      const lain = acak(semua.filter(x => x !== n && Math.abs(x - n) < 4)).slice(0, 2);
      return {
        tampil: kumpulan(n, hewan),
        tanya: () => suara.ucap('main/ada-berapa', 'Ada berapa, ya? Ayo hitung!'),
        opsi: [n, ...lain].map(x => ({ isi: String(x), label: angka[x - 1][0], gaya: gaya(x), benar: x === n })),
        jawab: async () => await ucap(n) && suara.namaHewan(id),
      };
    });
  }

  KZ.latar('hewan');
  return KZ.duaMode(wadah, 'Dunia Angka', { Belajar: belajar, Main: main });
};
