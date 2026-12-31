"""assets-mentah/*.png -> assets/img/*.webp. Objek dipotong pas di tepinya, latar jadi 1920 px.
Semua: python tools/gambar/olah.py   Tertentu saja: python tools/gambar/olah.py menu-huruf benda-apel   (perlu Pillow)"""
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "assets" / "img"

def olah(f):
    im = Image.open(f)
    if f.stem == "ikon-app":
        for n in (512, 192): im.convert("RGB").resize((n, n), Image.LANCZOS).quantize(256).save(OUT / f"ikon-{n}.png", optimize=True)
        return f"ok  {f.stem}"
    if f.stem.startswith("bg-"):
        im = im.convert("RGB"); im.thumbnail((1920, 1920), Image.LANCZOS); q = 78
    else:
        im = im.convert("RGBA"); a = im.getchannel("A")
        if a.getextrema()[0] > 10: return f"PERIKSA {f.name} latarnya tidak transparan"
        im = im.crop(a.point(lambda v: 255 if v > 20 else 0).getbbox()); n = 400 if f.stem.startswith("menu-") else 640; im.thumbnail((n, n), Image.LANCZOS); q = 84
    p = OUT / f"{f.stem}.webp"; im.save(p, quality=q, method=6)
    return f"ok  {f.stem} {im.size} {p.stat().st_size // 1024} KB"

berkas = [f for f in sorted((ROOT / "assets-mentah").glob("*.*")) if f.suffix.lower() in (".png", ".jpg", ".jpeg", ".webp") and (len(sys.argv) < 2 or f.stem in sys.argv[1:])]
with ThreadPoolExecutor(4) as p:
    for h in p.map(olah, berkas): print(h, flush=True)
