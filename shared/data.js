// Semua isi permainan. Skrip biasa (bukan module) supaya index.html juga bisa dibuka langsung.
window.KZ = { game: {} };

// Tambah hewan: taruh {id}_v1.webp, {id}_v2.webp, {id}_v1.mp3 (nama), {id}_v2.mp3 (suara) di assets/hewan
KZ.kategori = [
  { id: 'ternak', nama: 'Hewan ternak', warna: 'merah', hewan: { sapi: 'Sapi', kerbau: 'Kerbau', domba: 'Domba', kambing: 'Kambing', kuda: 'Kuda', babi: 'Babi', unta: 'Unta', jago: 'Ayam jago', ayambetina: 'Ayam betina', angsa: 'Angsa', bebek: 'Bebek' } },
  { id: 'peliharaan', nama: 'Hewan peliharaan', warna: 'kuning', hewan: { kucing1: 'Kucing belang', kucing2: 'Kucing oren', kucing3: 'Kucing kecil', anjing: 'Anjing', kelinci: 'Kelinci' } },
  { id: 'padang', nama: 'Hewan padang rumput', warna: 'jingga', hewan: { singa: 'Singa', gajah: 'Gajah', jerapah: 'Jerapah', zebra: 'Zebra', badak: 'Badak', kudanil: 'Kudanil', cheetah: 'Cheetah', haina: 'Haina', antelope: 'Antelope', bison: 'Bison', kangguru: 'Kangguru', babon: 'Babon' } },
  { id: 'hutan', nama: 'Hewan hutan', warna: 'hijau', hewan: { orangutan: 'Orangutan', harimau: 'Harimau', monyet: 'Monyet', gorila: 'Gorila', simpanse: 'Simpanse', panda: 'Panda', koala: 'Koala', grizzly: 'Beruang grizzly', macan: 'Macan tutul', jaguar: 'Jaguar', serigala: 'Serigala', rubah: 'Rubah', koyote: 'Koyote', rusa: 'Rusa', rusadoe: 'Doe', babihutan: 'Babi hutan', rakun: 'Rakun', sigung: 'Sigung', landak: 'Landak', tupai: 'Tupai', lemur: 'Lemur', tikus: 'Tikus', kelelawar: 'Kelelawar' } },
  { id: 'laut', nama: 'Hewan laut', warna: 'biru', hewan: { paus: 'Paus', lumbalumba: 'Lumba-lumba', anjinglaut: 'Anjing laut', singalaut: 'Singa laut', walrus: 'Walrus', penguin: 'Penguin', kutub: 'Beruang kutub', berang: 'Berang-berang' } },
  { id: 'burung', nama: 'Burung', warna: 'ungu', hewan: { kakatua: 'Burung kakatua', merak: 'Burung merak', cendrawasih: 'Burung cendrawasih', burunghantu: 'Burung hantu', elang: 'Burung elang', merpati: 'Burung merpati', pipit: 'Burung pipit', gagak: 'Burung gagak', pelikan: 'Pelikan', flaminggo: 'Flaminggo' } },
  { id: 'melata', nama: 'Reptil, katak, dan serangga', warna: 'toska', hewan: { kodok: 'Katak', buaya: 'Buaya', ular: 'Ular', tokek: 'Tokek', lebah: 'Lebah', jangkrik: 'Jangkrik' } },
];
KZ.namaHewan = Object.assign({}, ...KZ.kategori.map(k => k.hewan));

// Hewan dengan suara yang mudah dibedakan, untuk Tebak Suara dan Kartu Memori
KZ.hewanMudah = ['sapi', 'kambing', 'kuda', 'anjing', 'kucing2', 'jago', 'bebek', 'singa', 'gajah', 'monyet', 'burunghantu', 'kodok', 'serigala', 'lebah', 'babi'];

// tempat menentukan latar: jalan, rel, langit, laut
KZ.kendaraan = [
  { id: 'mobil', nama: 'Mobil', tempat: 'jalan' },
  { id: 'bus', nama: 'Bus', tempat: 'jalan' },
  { id: 'kereta', nama: 'Kereta api', tempat: 'rel' },
  { id: 'pesawat', nama: 'Pesawat terbang', tempat: 'langit' },
  { id: 'kapal', nama: 'Kapal laut', tempat: 'laut' },
  { id: 'truk', nama: 'Truk', tempat: 'jalan' },
  { id: 'helikopter', nama: 'Helikopter', tempat: 'langit' },
  { id: 'skuter', nama: 'Skuter', tempat: 'jalan' },
  { id: 'perahu-layar', nama: 'Perahu layar', tempat: 'laut' },
];

KZ.menu = [
  { id: 'hewan', nama: 'Dunia Hewan', warna: 'hijau', emoji: '🦁' },
  { id: 'kendaraan', nama: 'Dunia Kendaraan', warna: 'merah', emoji: '🚗' },
  { id: 'tebak-suara', nama: 'Tebak Suara', warna: 'biru', emoji: '👂' },
  { id: 'memori', nama: 'Kartu Memori', warna: 'kuning', emoji: '⭐' },
  { id: 'huruf', nama: 'Dunia Huruf', warna: 'jingga', emoji: '🔤' },
  { id: 'angka', nama: 'Dunia Angka', warna: 'toska', emoji: '🔢' },
  { id: 'bentuk', nama: 'Dunia Bentuk', warna: 'ungu', emoji: '⭐' },
  { id: 'warna', nama: 'Dunia Warna', warna: 'merah', emoji: '🎨' },
];

// Teksnya harus sama dengan pujian/ dan main/ di tools/suara/daftar.txt
KZ.pujian = {
  'hebat': 'Hebat!',
  'pintar': 'Pintar sekali!',
  'benar': 'Ya, benar!',
  'keren': 'Wah, keren!',
  'luar-biasa': 'Luar biasa!',
  'kamu-hebat': 'Kamu hebat!',
  'bagus': 'Bagus sekali!',
  'tepat': 'Tepat sekali!',
  'mantap': 'Mantap!',
  'wow': 'Wow, kamu pintar!',
  'betul': 'Yeay, betul!',
  'jempol': 'Dua jempol untuk kamu!',
  'asyik': 'Asyik, kamu bisa!',
  'tepuk-tangan': 'Ayo tepuk tangan!',
  'jago': 'Wah, kamu jago!',
  'cerdas': 'Kamu cerdas sekali!',
  'hore': 'Hore, benar!',
  'bintang': 'Kamu bintangnya!',
  'bangga': 'Aku bangga padamu!',
  'teruskan': 'Bagus, teruskan ya!',
};
KZ.cobaLagi = {
  'coba-lagi': 'Ayo, coba lagi!',
  'hampir': 'Hampir benar, coba lagi!',
  'tidak-apa': 'Tidak apa-apa, ayo coba lagi!',
};

// Dunia Huruf. Halaman belajar: assets/img/huruf-{a}.webp dan assets/suara/untuk/{a}.mp3.
// Untuk soal tanpa hurufnya: hewan = gambar hewan, gambar = assets/img/benda-{gambar}.webp.
KZ.huruf = [
  { kata: 'Apel', gambar: 'apel', emoji: '🍎' }, { kata: 'Bebek', hewan: 'bebek' }, { kata: 'Cendrawasih', hewan: 'cendrawasih' }, { kata: 'Domba', hewan: 'domba' },
  { kata: 'Elang', hewan: 'elang' }, { kata: 'Flaminggo', hewan: 'flaminggo' }, { kata: 'Gajah', hewan: 'gajah' }, { kata: 'Harimau', hewan: 'harimau' },
  { kata: 'Ikan', gambar: 'ikan', emoji: '🐟' }, { kata: 'Jerapah', hewan: 'jerapah' }, { kata: 'Kucing', hewan: 'kucing2' }, { kata: 'Lebah', hewan: 'lebah' },
  { kata: 'Monyet', hewan: 'monyet' }, { kata: 'Nanas', gambar: 'nanas', emoji: '🍍' }, { kata: 'Orangutan', hewan: 'orangutan' }, { kata: 'Panda', hewan: 'panda' },
  { kata: 'Quokka', gambar: 'quokka', emoji: '🐹' }, { kata: 'Rusa', hewan: 'rusa' }, { kata: 'Sapi', hewan: 'sapi' }, { kata: 'Tikus', hewan: 'tikus' },
  { kata: 'Ular', hewan: 'ular' }, { kata: 'Vas', gambar: 'vas', emoji: '🏺' }, { kata: 'Walrus', hewan: 'walrus' }, { kata: 'Xilofon', gambar: 'xilofon', emoji: '🎹' },
  { kata: 'Yoyo', gambar: 'yoyo', emoji: '🪀' }, { kata: 'Zebra', hewan: 'zebra' },
];

// Dunia Angka: urutan 1 sampai 10, dengan hewan yang dihitung
KZ.angka = [['Satu', 'gajah'], ['Dua', 'sapi'], ['Tiga', 'bebek'], ['Empat', 'domba'], ['Lima', 'kelinci'], ['Enam', 'panda'], ['Tujuh', 'monyet'], ['Delapan', 'tikus'], ['Sembilan', 'penguin'], ['Sepuluh', 'lebah']];

// Dunia Bentuk: d = path SVG dalam kotak 100 x 100
KZ.bentuk = [
  { id: 'lingkaran', nama: 'Lingkaran', warna: 'merah', d: 'M50 6a44 44 0 1 0 0 88a44 44 0 1 0 0-88z' },
  { id: 'persegi', nama: 'Persegi', warna: 'biru', d: 'M12 12H88V88H12z' },
  { id: 'segitiga', nama: 'Segitiga', warna: 'hijau', d: 'M50 10L94 88H6z' },
  { id: 'persegi-panjang', nama: 'Persegi panjang', warna: 'jingga', d: 'M5 26H95V74H5z' },
  { id: 'bintang', nama: 'Bintang', warna: 'kuning', d: 'M50 6L63 37L96 40L71 62L79 94L50 77L21 94L29 62L4 40L37 37z' },
  { id: 'hati', nama: 'Hati', warna: 'merah', d: 'M50 90C16 66 6 48 6 34C6 8 40 4 50 28C60 4 94 8 94 34C94 48 84 66 50 90z' },
  { id: 'oval', nama: 'Oval', warna: 'ungu', d: 'M50 21a45 29 0 1 0 0 58a45 29 0 1 0 0-58z' },
  { id: 'belah-ketupat', nama: 'Belah ketupat', warna: 'toska', d: 'M50 5L86 50L50 95L14 50z' },
];

KZ.warna = [
  { id: 'merah', nama: 'Merah', w: '#ec4b3c', t: '#b32c22', hewan: ['orangutan', 'ayambetina'] },
  { id: 'oranye', nama: 'Oranye', w: '#f58220', t: '#b95708', hewan: ['harimau', 'rubah'] },
  { id: 'kuning', nama: 'Kuning', w: '#ffc02e', t: '#d08a00', hewan: ['lebah', 'jerapah'] },
  { id: 'hijau', nama: 'Hijau', w: '#47b04b', t: '#2a7c33', hewan: ['kodok', 'buaya'] },
  { id: 'biru', nama: 'Biru', w: '#2c7fdb', t: '#1a56a0', hewan: ['lumbalumba', 'merak'] },
  { id: 'ungu', nama: 'Ungu', w: '#8c56cf', t: '#5f3399', hewan: ['kudanil'] },
  { id: 'merah-muda', nama: 'Merah muda', w: '#ff8cba', t: '#d1578a', hewan: ['babi', 'flaminggo'] },
  { id: 'cokelat', nama: 'Cokelat', w: '#8f5b34', t: '#5f3a1e', hewan: ['kuda', 'grizzly'] },
  { id: 'hitam', nama: 'Hitam', w: '#34343c', t: '#101014', hewan: ['gorila', 'simpanse'] },
  { id: 'putih', nama: 'Putih', w: '#ffffff', t: '#c3cbd8', hewan: ['angsa', 'kutub'] },
];
