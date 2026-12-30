"""assets/hewan/*_v1.webp -> assets/hewan/kecil/*_v1.webp (400 px) untuk kartu dan tombol.
Jalankan lagi kalau ada foto hewan baru: python tools/gambar/kecil.py   (perlu Pillow)"""
from pathlib import Path
from PIL import Image
HEWAN = Path(__file__).resolve().parents[2] / "assets" / "hewan"
(HEWAN / "kecil").mkdir(exist_ok=True)
total = 0
for f in sorted(HEWAN.glob("*_v1.webp")):
    im = Image.open(f); im = im.convert("RGBA" if im.mode == "RGBA" else "RGB")
    im.thumbnail((400, 400), Image.LANCZOS)
    p = HEWAN / "kecil" / f.name; im.save(p, quality=78, method=6); total += p.stat().st_size
print("total", total // 1024, "KB")
