"""assets-mentah/hewan/{id}_v1.png dan _v2.png -> assets/hewan/*.webp (800 px) dan assets/hewan/kecil/*_v1.webp (360 px).
Tiap pasangan dipotong dengan kotak yang sama supaya hewannya tidak bergeser saat mulutnya terbuka.
Semua: python tools/gambar/hewan.py   Tertentu saja: python tools/gambar/hewan.py bebek sapi   (perlu Pillow)"""
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parents[2]
MENTAH, HEWAN = ROOT / "assets-mentah" / "hewan", ROOT / "assets" / "hewan"
(HEWAN / "kecil").mkdir(exist_ok=True)

def olah(f1):
    nama = f1.stem[:-3]
    im = [Image.open(MENTAH / f"{nama}_v{v}.png").convert("RGBA") for v in (1, 2)]
    if im[0].size != im[1].size or any(i.getchannel("A").getextrema()[0] > 10 for i in im): return f"PERIKSA {nama}: ukuran beda atau tidak transparan"
    k = [i.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox() for i in im]
    x0, y0, x1, y1 = min(k[0][0], k[1][0]), min(k[0][1], k[1][1]), max(k[0][2], k[1][2]), max(k[0][3], k[1][3])
    s = round(max(x1 - x0, y1 - y0) * 1.05); x, y = (x0 + x1 - s) // 2, (y0 + y1 - s) // 2
    for v, i in enumerate(im, 1):
        i = i.crop((x, y, x + s, y + s))
        i.resize((800, 800), Image.LANCZOS).save(HEWAN / f"{nama}_v{v}.webp", quality=82, method=6)
        if v == 1: i.resize((360, 360), Image.LANCZOS).save(HEWAN / "kecil" / f"{nama}_v1.webp", quality=65, alpha_quality=60, method=6)

with ThreadPoolExecutor(6) as p: hasil = list(p.map(olah, [MENTAH / f"{n}_v1.png" for n in sys.argv[1:]] or sorted(MENTAH.glob("*_v1.png"))))
print(len(hasil), "hewan;", *filter(None, hasil), sep="\n")
