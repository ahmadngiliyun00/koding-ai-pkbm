import json, os, glob, subprocess, html
from PIL import Image, ImageDraw, ImageFont
R = "/Users/ahmadngiliyun/Sites/koding-ai-pkbm/laporan-visual/"
meta = json.load(open(R + "meta.json"))
TETAP = {"po1","ai1","ai2","ai3","ai4","kt1","kt3","po2","game","po3","pulse","kj1","kj2","kj3","kj4","kj5"}
DIUBAH = {"hero","intro","join","aturan","w1","b1","b3","b8","wd1","kt2","jeda","e2","e3","ask","g4","winner","end"}
KIND = {"quiz":"kuis","poll":"poll","word":"kata","mission":"misi","break":"jeda","code":"demo","game":"demo","split":"materi","cards":"materi","flow":"materi","blocks":"materi","timeline":"materi","hero":"pembuka","intro":"pembuka","join":"pembuka","ask":"interaksi","pulse":"interaksi","winner":"penutup","feedback":"penutup","end":"penutup"}
def status(m): return "TETAP" if m["id"] in TETAP else ("DIUBAH" if m["id"] in DIUBAH else "BARU")
for m in meta: m["kind"] = KIND.get(m["type"], m["type"]); m["status"] = status(m)
# lembar kontak 3x3
font = ImageFont.load_default(size=24)
W, H = 640, 360
col = {"BARU":"#15803D","DIUBAH":"#1D4ED8","TETAP":"#4A5878"}
for k in range(0, len(meta), 9):
    sheet = Image.new("RGB", (W*3+40, (H+44)*3+40), "white"); d = ImageDraw.Draw(sheet)
    for j, m in enumerate(meta[k:k+9]):
        im = Image.open(R + m["file"]).convert("RGB").resize((W, H))
        x, y = 10 + (j%3)*(W+10), 10 + (j//3)*(H+44+10)
        sheet.paste(im, (x, y+38))
        d.text((x, y+4), f"{m['n']:02d}  {m['title'][:34]}", fill="#0B1B3A", font=font)
        d.text((x+W-110, y+4), m["status"], fill=col[m["status"]], font=font)
    sheet.save(R + "kontak-%02d.jpg" % (k//9+1), quality=84)
# DAFTAR-SLIDE.md
cnt = {}
for m in meta: cnt[m["kind"]] = cnt.get(m["kind"], 0) + 1
rit = subprocess.run(["node", "/Users/ahmadngiliyun/Sites/koding-ai-pkbm/tools/ritme-lint.mjs"], capture_output=True, text=True).stdout.strip()
L = ["# Daftar slide v1.2", "", "| No | Jenis | Id | Judul | Menit | Status |", "|---|---|---|---|---|---|"]
for m in meta: L.append(f"| {m['n']} | {m['kind']} | {m['id']} | {m['title']} | {m['dur']} | {m['status']} |")
L += ["", f"Total slide: {len(meta)}. Total durasi: {sum(m['dur'] for m in meta)} menit.", "", "Jumlah per jenis: " + ", ".join(f"{k} {v}" for k, v in sorted(cnt.items())), "", "Hasil ritme-lint:", "", "```", rit, "```", ""]
open(R + "DAFTAR-SLIDE.md", "w", encoding="utf-8").write("\n".join(L))
# index.html
def imgs(folder):
    return sorted(glob.glob(R + folder + "/*.png"))
css = "body{margin:0;background:#F6F9FF;color:#0B1B3A;font:16px system-ui,sans-serif}header{position:sticky;top:0;background:#fff;border-bottom:2px solid #D5DFF0;padding:10px 20px;z-index:3}h1{margin:0;font-size:22px}h2{margin:28px 20px 10px}nav a{margin-right:14px;color:#1D4ED8;font-weight:600}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(420px,1fr));gap:16px;padding:0 20px}.c{background:#fff;border:2px solid #D5DFF0;border-radius:14px;overflow:hidden}.c img{width:100%;display:block}.c div{padding:8px 12px;font-size:14px}.t{font-weight:700}.s{float:right;font-weight:800;font-size:12px;border-radius:99px;padding:2px 10px;color:#fff}.BARU{background:#15803D}.DIUBAH{background:#1D4ED8}.TETAP{background:#4A5878}.p .g{grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}"
out = [f"<!doctype html><html lang='id'><head><meta charset='utf-8'><title>Laporan visual v1.2</title><style>{css}</style></head><body><header><h1>Laporan visual v1.2</h1><nav><a href='#deck'>Deck</a><a href='#d14'>Deck 1440x900</a><a href='#peserta'>Peserta HP</a><a href='#remote'>Remote</a> <a href='DAFTAR-SLIDE.md'>Daftar slide</a></nav></header><h2 id='deck'>Deck 1920x1080 ({len(meta)} slide)</h2><div class='g'>"]
for m in meta:
    out.append(f"<div class='c'><a href='{m['file']}'><img loading='lazy' src='{m['file']}' alt=''></a><div><span class='s {m['status']}'>{m['status']}</span><span class='t'>{m['n']:02d} {html.escape(m['title'])}</span><br>id {m['id']} | jenis {m['kind']} | {m['dur']} menit</div></div>")
out.append("</div><h2 id='d14'>Deck 1440x900 (slide yang dulu bermasalah)</h2><div class='g'>")
for f in imgs("deck-1440"): out.append(f"<div class='c'><a href='deck-1440/{os.path.basename(f)}'><img loading='lazy' src='deck-1440/{os.path.basename(f)}' alt=''></a><div>{os.path.basename(f)}</div></div>")
out.append("</div><div class='p'><h2 id='peserta'>Halaman peserta (HP 390x844, 360x640, 412x915, laptop 1366x768)</h2><div class='g'>")
for f in imgs("peserta"): out.append(f"<div class='c'><a href='peserta/{os.path.basename(f)}'><img loading='lazy' src='peserta/{os.path.basename(f)}' alt=''></a><div>{os.path.basename(f)[:-4]}</div></div>")
out.append("</div><h2 id='remote'>Remote (390x844)</h2><div class='g'>")
for f in imgs("remote"): out.append(f"<div class='c'><a href='remote/{os.path.basename(f)}'><img loading='lazy' src='remote/{os.path.basename(f)}' alt=''></a><div>{os.path.basename(f)[:-4]}</div></div>")
out.append("</div></div></body></html>")
open(R + "index.html", "w", encoding="utf-8").write("\n".join(out))
print("laporan ok", len(meta), "slide; kontak", len(glob.glob(R + "kontak-*.jpg")))
