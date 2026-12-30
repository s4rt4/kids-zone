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
];

// Harus sama dengan bagian pujian/ di tools/suara/daftar.txt
KZ.pujian = { hebat: 'Hebat!', pintar: 'Pintar sekali!', benar: 'Ya, benar!', keren: 'Wah, keren!' };
