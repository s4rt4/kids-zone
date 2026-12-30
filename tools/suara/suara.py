"""Pipeline suara Kids Zone: daftar.txt -> assets/suara/**/*.mp3, lalu dicek otomatis.
Diadaptasi dari C:/Microstock/motion-graphic/tools/tts (tts.py + check.py). Lihat README.md.

  suara.py                     buat yang belum ada / teksnya berubah, lalu cek ucapannya
  suara.py --hanya menu/       batasi ke nama yang diawali teks ini
  suara.py --daftar            lihat status saja, tanpa biaya
  suara.py --cek               cek ulang semua file yang sudah ada
  suara.py --versi 3 menu/hewan      buat 3 pilihan untuk didengarkan
  suara.py --pakai menu/hewan 2      pakai pilihan nomor 2
"""
import argparse, base64, html, io, json, os, re, shutil, subprocess, sys, time, wave
from pathlib import Path
import numpy as np, requests

# Samakan dengan Buku_binatang supaya semua suara seragam.
MODEL, VOICE = "google/gemini-3.8-flash-tts", "Puck"
STYLE = "ceria dan ramah, jelas, seperti guru TK"
CHECK_MODEL = "google/gemini-3.8-flash"
API = "https://openrouter.ai/api/v1/"

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / "assets" / "suara"      # dipakai aplikasi
WORK = ROOT / "_suara"               # pilihan, cadangan, halaman dengar (tidak di-commit)
LOG = HERE / "riwayat.json"          # teks yang dipakai untuk tiap file


class SaldoHabis(Exception): pass


def post(path, body):
    """Satu permintaan pada satu waktu; ulangi bila server sibuk."""
    k = os.environ.get("OPENROUTER_API_KEY", "").strip()
    if not k: sys.exit("OPENROUTER_API_KEY belum ada di environment variable")
    err = ""
    for n in range(8):
        if n: time.sleep(2 * n)
        try:
            r = requests.post(API + path, json=body, headers={"Authorization": "Bearer " + k}, timeout=60)
        except requests.RequestException as e:
            err = type(e).__name__; continue
        if r.ok: return r
        err = f"HTTP {r.status_code}: {r.text[:200]}"
        if r.status_code == 402 and "in_flight" not in r.text: raise SaldoHabis(err)
        if r.status_code not in (402, 429, 500, 502, 503): break
    raise RuntimeError(err)


def synth(text):
    b = post("audio/speech", {"model": MODEL, "input": text, "voice": VOICE,
                              "response_format": "wav", "instructions": STYLE}).content
    with wave.open(io.BytesIO(b)) as w:
        sr = w.getframerate()
        return np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(np.float32) / 32768, sr


def clean(x, sr, pad=.08, target=-18.0):
    """Potong jeda di kedua ujung, samakan volume, puncak <= -1 dB."""
    h = sr // 100
    e = np.sqrt(np.mean(x[:len(x)//h*h].reshape(-1, h)**2, axis=1))
    on = np.where(e > max(e.max() * .02, 1e-4))[0]
    if not len(on): raise RuntimeError("audio kosong")
    p = int(pad * sr)
    x = x[max(0, on[0]*h - p):(on[-1] + 1)*h + p].copy()
    act = e[e > e.max() * .1]
    x *= min(10**(target/20) / np.sqrt(np.mean(act**2)), .89 / np.abs(x).max())
    f = int(.01 * sr); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    return x


def make(text, path):
    x, sr = synth(text); x = clean(x, sr)
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.stem + ".tmp.mp3")   # file lama aman kalau ffmpeg gagal
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-",
                    "-b:a", "96k", str(tmp)], input=x.astype("<f4").tobytes(), check=True)
    tmp.replace(path)
    return len(x) / sr


def hear(path):
    r = post("chat/completions", {"model": CHECK_MODEL, "max_tokens": 300, "temperature": 0,
        "reasoning": {"effort": "low"}, "messages": [{"role": "user", "content": [
            {"type": "text", "text": "Transcribe exactly what is said in this Indonesian clip. Write every word, repeated words too. Answer with the transcript only."},
            {"type": "input_audio", "input_audio": {"data": base64.b64encode(path.read_bytes()).decode(), "format": "mp3"}}]}]})
    return (r.json()["choices"][0]["message"]["content"] or "").strip()


def norm(t): return re.sub(r"\W+", "", t.lower())


def check(items):
    """Bandingkan ucapan dengan teks. Mengembalikan jumlah yang perlu didengar."""
    bad = 0
    print(f"\nMengecek {len(items)} file...")
    for n, t in items:
        try: h = hear(OUT / f"{n}.mp3")
        except SaldoHabis: raise
        except Exception as e: h = f"[gagal dicek: {e}]"
        same = norm(h) == norm(t); bad += not same
        print(f"  {'cocok ' if same else 'DENGAR'} {n}: {t}" + ("" if same else f"  -> terdengar: {h}"), flush=True)
    return bad


def read_list():
    items = {}
    for i, l in enumerate((HERE / "daftar.txt").read_text(encoding="utf-8-sig").splitlines(), 1):
        l = l.strip()
        if not l or l.startswith("#"): continue
        n, sep, t = (s.strip() for s in l.partition("|"))
        if not (sep and t and re.fullmatch(r"[a-z0-9-]+(/[a-z0-9-]+)*", n)):
            sys.exit(f"daftar.txt baris {i} salah, harusnya folder/nama|Teks : {l}")
        if n in items: sys.exit(f"daftar.txt baris {i}: nama dobel {n}")
        items[n] = t
    return items


def load_log(): return json.loads(LOG.read_text(encoding="utf-8")) if LOG.exists() else {}


def record(n, t):
    d = load_log(); d[n] = t
    LOG.write_text(json.dumps(d, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8")


def backup(n):
    p = OUT / f"{n}.mp3"
    if p.exists():
        b = WORK / "lama" / f"{n}_{time.strftime('%Y%m%d-%H%M%S')}.mp3"
        b.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(p, b)


def page(items):
    rows = ""
    for n, t in items.items():
        fs = [("dipakai", OUT / f"{n}.mp3")] + [(f"pilihan {p.stem.rsplit('_', 1)[1]}", p)
              for p in sorted((WORK / "pilihan").glob(f"{n}_*.mp3"))]
        rows += f"<tr><td><b>{html.escape(t)}</b><br><small>{n}</small></td><td>" + "".join(
            f'<div>{l} <audio controls preload="none" src="{os.path.relpath(p, WORK).replace(os.sep, "/")}?{p.stat().st_mtime_ns}"></audio></div>'
            for l, p in fs if p.exists()) + "</td></tr>"
    WORK.mkdir(exist_ok=True)
    (WORK / "dengarkan.html").write_text("<!doctype html><meta charset=utf-8><title>Dengarkan</title><style>body{font:16px sans-serif;margin:24px}"
        "td{padding:8px;border-bottom:1px solid #ddd}audio{width:260px;vertical-align:middle}</style><table>" + rows + "</table>", encoding="utf-8")
    print("\nDengarkan:", WORK / "dengarkan.html")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--hanya", default="", metavar="AWALAN")
    g = ap.add_mutually_exclusive_group()
    g.add_argument("--daftar", action="store_true"); g.add_argument("--cek", action="store_true")
    g.add_argument("--versi", nargs=2, metavar=("JUMLAH", "NAMA")); g.add_argument("--pakai", nargs=2, metavar=("NAMA", "NOMOR"))
    a = ap.parse_args()
    items = read_list(); log = load_log()

    name = a.versi[1] if a.versi else a.pakai[0] if a.pakai else None
    if name and name not in items: sys.exit(f"{name} tidak ada di daftar.txt")
    if a.versi:
        for i in range(1, int(a.versi[0]) + 1):
            print(f"  pilihan {i}: {make(items[name], WORK / 'pilihan' / f'{name}_{i}.mp3'):.2f} dtk", flush=True)
        return page(items)
    if a.pakai:
        src = WORK / "pilihan" / f"{name}_{a.pakai[1]}.mp3"
        if not src.exists(): sys.exit(f"tidak ada: {src}")
        backup(name); (OUT / f"{name}.mp3").parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, OUT / f"{name}.mp3"); record(name, items[name])
        print("dipakai:", src.name); return page(items)

    sel = {n: t for n, t in items.items() if n.startswith(a.hanya)}
    if not sel: sys.exit("tidak ada nama yang cocok")
    have = {n for n in sel if (OUT / f"{n}.mp3").exists()}
    todo = [n for n in sel if n not in have or log.get(n) != sel[n]]
    if a.daftar:
        for n, t in sel.items(): print(f"  {'belum  ' if n not in have else 'berubah' if n in todo else 'ada    '} {n}: {t}")
        print(f"{len(sel)} suara, {len(todo)} perlu dibuat"); return
    if a.cek:
        sys.exit(bool(check([(n, sel[n]) for n in sel if n in have])))

    print(f"{len(sel)} suara, {len(todo)} perlu dibuat"); done, fail = [], 0
    for n in todo:
        try:
            backup(n); d = make(sel[n], OUT / f"{n}.mp3"); record(n, sel[n]); done.append((n, sel[n]))
            print(f"  ok     {n} {d:.2f} dtk", flush=True)
        except SaldoHabis: raise
        except Exception as e: fail += 1; print(f"  GAGAL  {n}: {e}", flush=True)
    page(items)
    bad = check(done) if done else 0
    print(f"\nSelesai: {len(done)} dibuat, {fail} gagal, {bad} perlu didengar" + (". Jalankan lagi untuk yang gagal." if fail else ""))
    sys.exit(bool(fail or bad))


if __name__ == "__main__":
    try: main()
    except SaldoHabis as e: sys.exit(f"Saldo OpenRouter habis, berhenti. {e}")
