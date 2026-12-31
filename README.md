# Kids Zone

Permainan edukasi untuk anak: Dunia Hewan, Dunia Kendaraan, Tebak Suara, Kartu Memori, Dunia Huruf, Dunia Angka, Dunia Bentuk, dan Dunia Warna.
Status: prototype.

Buka `index.html` langsung di browser. Tidak perlu instalasi atau build.

- `shared/data.js`: daftar hewan, kendaraan, dan menu
- `games/{nama}/`: satu folder untuk tiap permainan
- `shared/kenal.js`, `shared/kenal.css`: bagian bersama Dunia Huruf, Angka, Bentuk, dan Warna
- `assets/img/{nama}.webp`: gambar, dibuat dari `assets-mentah/` dengan `tools/gambar/olah.py`
- `assets/hewan/kecil/`: gambar kartu 360 px. Semua gambar hewan dibuat dari `assets-mentah/hewan/` dengan `tools/gambar/hewan.py`
- `sw.js`: menyimpan file yang sudah dibuka di perangkat; versi baru situs tampil pada kunjungan berikutnya
- `tools/suara/`: pembuat suara ([panduan](tools/suara/README.md))

## Kredit
- Ilustrasi: dibuat dengan Muse AI
- Suara kendaraan: [Mixkit](https://mixkit.co/)
- Font: [Grandstander](https://fonts.google.com/specimen/Grandstander) (SIL Open Font License)
