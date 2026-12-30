// Tebak Suara: dengar suara hewan, pilih dari 3 foto. Lima soal per permainan.
KZ.game['tebak-suara'] = wadah => {
  const { el, suara, acak } = KZ, JUMLAH = 5;
  let hidup = true, soal, nomor;
  const bintang = el('div.bintang'), kisi = el('div.jawaban');
  const dengar = el('button.dengar', { 'aria-label': 'Dengarkan suaranya lagi', onclick: () => bunyikan() }, KZ.gambar('maskot-mikir', '👂'), el('span', {}, 'Dengar lagi'));

  async function bunyikan() {
    dengar.classList.add('bunyi');
    if (await suara.suaraHewan(soal[nomor])) dengar.classList.remove('bunyi');
  }
  function gambarBintang() {
    bintang.setAttribute('aria-label', `${nomor} dari ${JUMLAH} benar`); bintang.setAttribute('role', 'img');
    bintang.replaceChildren(...Array.from({ length: JUMLAH }, (_, i) => el(i < nomor ? 'i.nyala' : 'i')));
  }
  async function tanya() {
    const benar = soal[nomor], opsi = acak([benar, ...acak(KZ.hewanMudah.filter(h => h !== benar)).slice(0, 2)]);
    let terjawab = false;
    gambarBintang(); dengar.classList.remove('bunyi');
    kisi.replaceChildren(...opsi.map(id => {
      const b = el('button.kartu', { onclick: async () => {
        if (terjawab) return;
        if (id !== benar) {
          b.disabled = true; suara.salah();
          if (await suara.ucap('main/coba-lagi', 'Ayo, coba lagi!') && hidup && !terjawab) bunyikan();
          return;
        }
        terjawab = true; b.classList.add('betul'); nomor++; gambarBintang(); suara.benar();
        await suara.namaHewan(id); if (!hidup) return;
        await suara.puji(); if (!hidup) return;
        nomor < JUMLAH ? tanya() : KZ.selesai(wadah, mulai);
      } }, KZ.fotoHewan(id));
      return b;
    }));
    if (nomor === 0 && !await suara.ucap('main/suara-siapa', 'Suara siapa ini?')) return;
    if (hidup && !terjawab) bunyikan();
  }
  function mulai() { soal = acak(KZ.hewanMudah).slice(0, JUMLAH); nomor = 0; tanya(); }

  KZ.latar('tebak-suara');
  wadah.append(bintang, el('h1', {}, 'Suara siapa ini?'), dengar, kisi);
  mulai();
  return () => { hidup = false; };
};
