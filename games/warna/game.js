// Dunia Warna: kenali warna beserta hewannya, atau pecahkan balon dengan warna yang disebut.
KZ.game.warna = wadah => {
  const { el, suara, acak, warna } = KZ, gaya = c => `--w:${c.w};--t:${c.t}`, ucap = c => suara.ucap('warna/' + c.id, c.nama);

  function belajar(isi) {
    const lembar = KZ.lembar(isi, warna.length, i => {
      const c = warna[i];
      return {
        label: c.nama, gaya: gaya(c) + (c.id === 'putih' ? ';background:#cfdcee' : ''), bawah: c.nama, ucap: () => ucap(c),
        tengah: el('div.halaman-warna', {}, el('span.tumpah'), el('div.contoh-warna', {}, c.hewan.map(id => el('button.sentuh.sendiri', { onclick: () => suara.namaHewan(id) }, KZ.fotoKecil(id))))),
      };
    });
    isi.append(el('div.papan.papan-petak.papan-warna', {}, warna.map((c, i) => el('span.lubang', {}, el('button.petak', { style: gaya(c), 'aria-label': c.nama, onclick: () => lembar.buka(i) })))));
    return lembar.bersihkan;
  }

  function main(isi) {
    const PUTARAN = 5, PECAH = 3, JALUR = 8, pilihan = ['merah', 'kuning', 'hijau', 'biru', 'ungu'].map(id => warna.find(c => c.id === id));
    const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let hidup = true, putaran, pecah, target, sudah, balon = [], jeda;
    const langit = el('div.langit-balon'), atas = el('div.atas-kuis'), kata = el('span'), papan = el('button.target', { onclick: () => tanya() }, kata);
    const tanya = async () => await suara.ucap('main/pecahkan-balon', 'Pecahkan balon warna') && hidup && ucap(target);

    function terbang(j, awal) {
      if (!hidup) return;
      const cukup = balon.filter(b => b && b.c === target).length >= 2, c = target && !cukup ? target : acak(pilihan)[0];
      const lama = 9 + Math.random() * 5;
      const e = el('button.balon' + (tenang ? '.diam' : ''), { 'aria-label': 'Balon ' + c.nama.toLowerCase(), style: `${gaya(c)};left:${11 + j * 78 / (JALUR - 1)}%;--lama:${lama}s;--tunda:${awal ? -Math.random() * lama * .75 : 0}s;--y:${10 + (j * 37) % 60}%` }, el('i'));
      const b = { c, e };
      const ganti = () => { e.remove(); if (balon[j] === b) { balon[j] = null; terbang(j); } };
      e.onanimationend = ev => { if (ev.target === e) ganti(); };
      // pointerdown, supaya balon yang bergerak tetap kena
      const sentuh = () => {
        if (jeda || e.classList.contains('pecah')) return;
        if (c !== target) { suara.salah(); e.classList.remove('goyang'); void e.offsetWidth; e.classList.add('goyang'); ucap(c); return; }
        e.classList.add('pecah'); suara.benar(); setTimeout(ganti, 260);
        if (++pecah === PECAH) lanjut(); else gambarSisa();
      };
      e.onpointerdown = sentuh; e.onclick = ev => { if (!ev.detail) sentuh(); };
      balon[j] = b; langit.append(e);
    }
    function gambarSisa() { papan.style.cssText = gaya(target); papan.setAttribute('aria-label', `Pecahkan balon ${target.nama.toLowerCase()}, sisa ${PECAH - pecah}. Dengar lagi`); kata.textContent = `${target.nama} × ${PECAH - pecah}`; }
    async function lanjut() {
      jeda = true; putaran++; kata.textContent = 'Hebat!';
      atas.replaceChildren(KZ.bintang(PUTARAN, putaran));
      await suara.puji(); if (!hidup) return;
      putaran < PUTARAN ? soal() : KZ.selesai(isi, mulai);
    }
    function soal() {
      pecah = 0; jeda = false;
      // Pilih warna yang balonnya sudah terlihat supaya anak tidak menunggu
      const tampak = c => balon.filter(b => b && b.c === c && b.e.getBoundingClientRect().top > innerHeight * .3).length;
      target = acak(pilihan.filter(c => !sudah.has(c))).sort((a, b) => tampak(b) - tampak(a))[0]; sudah.add(target);
      gambarSisa(); tanya();
    }
    function mulai() {
      putaran = 0; sudah = new Set(); atas.replaceChildren(KZ.bintang(PUTARAN, 0)); soal();
    }
    isi.append(langit, el('div.kepala-balon', {}, atas, papan));
    for (const j of acak([...Array(JALUR).keys()])) terbang(j, true);
    mulai();
    return () => { hidup = false; };
  }

  KZ.latar('langit');
  return KZ.duaMode(wadah, 'Dunia Warna', { Belajar: belajar, Main: main });
};
