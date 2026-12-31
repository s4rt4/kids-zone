// Pemutar suara. Dua elemen <audio> dipakai ulang karena iOS hanya mengizinkan elemen yang pernah disentuh.
(() => {
  const SENYAP = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  const suara = new Audio(), musik = new Audio();
  let henti = null, ctx = null;

  // Panggil dari sentuhan pertama
  function bukaKunci() {
    for (const a of [suara, musik]) { a.src = SENYAP; a.play().catch(() => {}); }
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume();
  }

  function diam() { if (henti) henti(); }
  const berbunyi = () => !!henti && (suara.currentTime > 0 || !!(window.speechSynthesis && speechSynthesis.speaking));

  // Putar satu file. Selesai dengan true, atau false kalau dipotong suara lain.
  // Kalau file belum ada dan `teks` diberikan, browser yang mengucapkannya.
  function putar(src, teks) {
    diam();
    return new Promise(selesai => {
      let beres = false, cadangan = false, timer;
      const tutup = ok => {
        if (beres) return;
        beres = true; henti = null; clearTimeout(timer);
        suara.onended = suara.onerror = null; suara.pause();
        if (cadangan && window.speechSynthesis) speechSynthesis.cancel();
        selesai(ok);
      };
      const ucapkan = () => {
        if (beres || cadangan) return;
        cadangan = true;
        timer = setTimeout(() => tutup(true), teks ? 900 + teks.length * 90 : 0);
        if (!teks || !window.speechSynthesis) return;
        const u = new SpeechSynthesisUtterance(teks);
        u.lang = 'id-ID'; u.pitch = 1.2; u.rate = .95; u.onend = () => tutup(true);
        speechSynthesis.speak(u);
      };
      henti = () => tutup(false);
      suara.onended = () => tutup(true);
      suara.onerror = ucapkan;
      suara.src = src;
      suara.play().catch(e => { if (e.name !== 'AbortError') ucapkan(); });
    });
  }

  function putarMusik(src, volume = .5) {
    musik.src = src; musik.loop = true; musik.volume = volume;
    musik.play().catch(() => {});
  }
  function hentiMusik() { musik.pause(); }

  // Efek pendek tanpa file
  function nada(daftar, tipe = 'sine') {
    if (!ctx) return;
    daftar.forEach(([hz, mulai, lama]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + mulai;
      o.type = tipe; o.frequency.value = hz;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.18, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + lama);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + lama);
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { diam(); hentiMusik(); }
  });

  // Diacak seperti mengocok kartu: semua terpakai dulu sebelum ada yang terulang, dan tidak pernah sama berturut-turut
  const tumpukan = {};
  function giliran(nama, daftar) {
    const t = tumpukan[nama] = tumpukan[nama] || { sisa: [], lalu: null };
    if (!t.sisa.length) {
      t.sisa = KZ.acak(Object.keys(daftar));
      if (t.sisa[t.sisa.length - 1] === t.lalu) t.sisa.reverse();
    }
    return t.lalu = t.sisa.pop();
  }

  KZ.suara = {
    bukaKunci, diam, berbunyi, putar, putarMusik, hentiMusik,
    ucap: (nama, teks) => putar(`assets/suara/${nama}.mp3`, teks),
    namaHewan: id => putar(`assets/hewan/${id}_v1.mp3`, KZ.namaHewan[id]),
    suaraHewan: id => putar(`assets/hewan/${id}_v2.mp3`),
    puji() { const p = giliran('puji', KZ.pujian); return this.ucap('pujian/' + p, KZ.pujian[p]); },
    cobaLagi() { const c = giliran('coba', KZ.cobaLagi); return this.ucap('main/' + c, KZ.cobaLagi[c]); },
    klik: () => nada([[520, 0, .12]], 'triangle'),
    benar: () => nada([[523, 0, .2], [659, .1, .2], [784, .2, .35]], 'triangle'),
    salah: () => nada([[300, 0, .18], [250, .13, .25]]),
  };
})();
