# Pipeline suara

Mengubah `daftar.txt` menjadi MP3 di `assets/suara/`, lalu mengecek ucapannya.
Suara: Puck, gaya "ceria dan ramah, jelas, seperti guru TK" (sama dengan Buku_binatang).

## Menambah atau mengubah suara
1. Edit `daftar.txt`: `folder/nama|Teks`
2. Dari folder `kids-zone` (PowerShell):

       $py = 'C:\Microstock\motion-graphic\.venv\Scripts\python'
       & $py tools\suara\suara.py --daftar     # lihat rencana, gratis
       & $py tools\suara\suara.py              # buat + cek

3. Dengarkan lewat `_suara\dengarkan.html`, terutama yang bertanda `DENGAR`.

File yang sudah ada dilewati. Kalau teksnya diubah, file dibuat ulang dan yang lama disimpan di `_suara\lama`.

## Ucapan kurang pas
    & $py tools\suara\suara.py --versi 3 menu/hewan   # buat 3 pilihan
    & $py tools\suara\suara.py --pakai menu/hewan 2   # pakai nomor 2

## Catatan
- Perlu `ffmpeg`, `numpy`, `requests`, dan environment variable `OPENROUTER_API_KEY`. Key jangan pernah ditulis di file.
- Permintaan berjalan satu per satu. Jangan jalankan dua proses bersamaan (error 402 `in_flight`).
- Pengecekan otomatis kadang salah dengar; telinga yang memutuskan.
