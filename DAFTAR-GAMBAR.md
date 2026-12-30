# Daftar gambar untuk Muse AI

Total **25 gambar**. Setiap prompt sudah lengkap, tinggal disalin. Foto hewan tidak perlu dibuat karena sudah ada.

## Ketentuan file

| | Objek (A, B, C) | Latar (D) | Ikon aplikasi (E) |
|---|---|---|---|
| Rasio | 1:1 | 16:9 mendatar | 1:1 |
| Ukuran | 1024×1024 px, lebih besar boleh | 1920×1080 px, minimal 1600×900 | 1024×1024 px |
| Format | PNG | PNG atau JPG | PNG |
| Latar | Transparan | Penuh | Kuning polos, penuh |
| Ukuran file mentah | Maks. 5 MB | Maks. 8 MB | Maks. 5 MB |
| Hasil akhir di aplikasi | WebP 512 px, target maks. 80 KB | WebP 1920 px, target maks. 250 KB | PNG 512 dan 192 px |

- Kompresi dan pengecilan dikerjakan Claude. Kirim file asli dari Muse AI.
- Simpan di `C:\laragon\www\kids-zone\assets-mentah\`.
- Nama file harus sama persis: huruf kecil, pakai tanda `-`, tanpa spasi.
- Objek A, B, dan C harus PNG, karena JPG tidak bisa transparan. Unduh file aslinya, jangan screenshot.

## Gaya

- Kartun 3D yang lembut, bentuk membulat seperti mainan, warna cerah.
- Warna utama aplikasi: merah `#EC4B3C`, jingga `#F58220`, kuning `#FFC02E`, hijau `#47B04B`, biru `#2C7FDB`, ungu `#8C56CF`.
- Tanpa tulisan, logo, atau watermark. Ekspresi ramah, tidak menakutkan.
- Buat `maskot-sapa` lebih dulu, lalu lampirkan sebagai referensi untuk gambar maskot lain dan `ikon-app`.

## Urutan pengerjaan

1. A dan B, ditambah `bg-menu`: melengkapi layar pembuka dan menu.
2. C dan latar `bg-jalan`, `bg-rel`, `bg-langit`, `bg-laut`: melengkapi Dunia Kendaraan.
3. Sisanya.

## A. Maskot

Objek 1:1. Seluruh badan harus terlihat.

### [ ] `maskot-sapa.png`: Layar pembuka

```text
cute baby orangutan mascot, orange fur, yellow t-shirt, blue shorts, full body, waving hello, big friendly smile, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

### [ ] `maskot-senang.png`: Layar berhasil

```text
Use the attached image as the character reference, keep the same character. cute baby orangutan mascot, orange fur, yellow t-shirt, blue shorts, full body, jumping with joy, both arms up, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

### [ ] `maskot-mikir.png`: Tombol Tebak Suara

```text
Use the attached image as the character reference, keep the same character. cute baby orangutan mascot, orange fur, yellow t-shirt, blue shorts, full body, hand cupped behind ear, listening curiously, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

## B. Gambar menu

Objek 1:1. Tampil kecil di atas keping berwarna, jadi bentuknya harus sederhana.

### [ ] `menu-hewan.png`: Keping hijau

```text
a happy lion, an elephant and a cow peeking out of an open storybook, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

### [ ] `menu-kendaraan.png`: Keping merah

```text
a yellow toy car, a white airplane and a blue toy train grouped together, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

### [ ] `menu-tebak-suara.png`: Keping biru

```text
a big orange toy speaker with yellow and white music notes, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

### [ ] `menu-memori.png`: Keping kuning

```text
two blue playing cards fanned out, one showing a cat face, one showing a red star, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

## C. Kendaraan

Objek 1:1. Semua harus **menghadap kanan** dan terlihat lurus dari samping, karena bergerak dari kiri ke kanan.

### [ ] `mobil.png`

```text
a red small family car, strict side view, facing right, wheels or base level, toy look, no face, no driver, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

### [ ] `bus.png`

```text
a yellow city bus, strict side view, facing right, wheels or base level, toy look, no face, no driver, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

### [ ] `truk.png`

```text
an orange box delivery truck, strict side view, facing right, wheels or base level, toy look, no face, no driver, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

### [ ] `skuter.png`

```text
a light blue scooter, no rider, strict side view, facing right, wheels or base level, toy look, no face, no driver, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

### [ ] `kereta.png`

```text
a red and blue steam locomotive, no smoke, strict side view, facing right, wheels or base level, toy look, no face, no driver, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

### [ ] `pesawat.png`

```text
a white and blue passenger airplane, flying level, strict side view, facing right, wheels or base level, toy look, no face, no driver, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

### [ ] `helikopter.png`

```text
a yellow helicopter, strict side view, facing right, wheels or base level, toy look, no face, no driver, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

### [ ] `kapal.png`

```text
a white and red passenger ship with two funnels, no water, strict side view, facing right, wheels or base level, toy look, no face, no driver, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

### [ ] `perahu-layar.png`

```text
a wooden sailboat with red and white sails, no water, strict side view, facing right, wheels or base level, toy look, no face, no driver, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark, single subject, fully visible, centered with a small margin, isolated on a transparent background, PNG with alpha channel, no shadow, no backdrop
```

## D. Latar

Gambar 16:9. Di HP tegak hanya bagian tengahnya yang terlihat. Pada latar kendaraan, 15% bagian bawah tertutup deretan tombol, jadi jalan, rel, atau permukaan air sebaiknya sekitar seperempat tinggi gambar dari bawah.

### [ ] `bg-menu.png`: Pembuka dan menu

```text
blue sky, fluffy clouds, a rainbow, rolling green hills with flowers in the lower third, wide background scene, main details near the center, uncluttered, no characters, no animals, no vehicles, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark
```

### [ ] `bg-hewan.png`: Dunia Hewan

```text
a sunny meadow at the edge of a tropical jungle, calm and soft, wide background scene, main details near the center, uncluttered, no characters, no animals, no vehicles, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark
```

### [ ] `bg-jalan.png`: Mobil, bus, truk, skuter

```text
side view of a colorful toy town, a straight horizontal empty road across the full width in the bottom third, wide background scene, main details near the center, uncluttered, no characters, no animals, no vehicles, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark
```

### [ ] `bg-rel.png`: Kereta api

```text
side view of countryside with mountains, a straight horizontal railway track across the full width, one quarter up from the bottom, grass below it, wide background scene, main details near the center, uncluttered, no characters, no animals, no vehicles, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark
```

### [ ] `bg-langit.png`: Pesawat, helikopter

```text
bright open blue sky with fluffy clouds, no ground, wide background scene, main details near the center, uncluttered, no characters, no animals, no vehicles, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark
```

### [ ] `bg-laut.png`: Kapal, perahu layar

```text
side view of a calm blue sea filling the bottom quarter, straight horizon, a small tropical island far away, wide background scene, main details near the center, uncluttered, no characters, no animals, no vehicles, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark
```

### [ ] `bg-tebak-suara.png`: Tebak Suara

```text
a playful theater stage with purple curtains and an orange wooden floor, soft spotlights, wide background scene, main details near the center, uncluttered, no characters, no animals, no vehicles, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark
```

### [ ] `bg-memori.png`: Kartu Memori

```text
soft yellow playroom wall with subtle pale polka dots, very plain, wide background scene, main details near the center, uncluttered, no characters, no animals, no vehicles, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark
```

## E. Ikon aplikasi

Gambar 1:1, wajah di tengah dengan ruang kosong di tepi.

### [ ] `ikon-app.png`: Ikon di layar HP

```text
Use the attached image as the character reference, keep the same character. close-up of the smiling face of the same baby orangutan mascot, centered, solid sunny yellow background filling the whole square, no rounded corners, cute 3D cartoon style for toddlers, soft rounded shapes, bright cheerful colors, soft lighting, no text, no letters, no logo, no watermark
```

## Cek sebelum disimpan

- Tidak ada bagian objek yang terpotong.
- Tidak ada tulisan, logo, atau watermark.
- Latar objek A, B, dan C benar-benar transparan, bukan putih atau motif kotak-kotak yang ikut tergambar.
- Kendaraan menghadap kanan.
- Maskot terlihat seperti karakter yang sama di semua gambar.
