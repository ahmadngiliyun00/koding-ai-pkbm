import re, sys
sys.path.insert(0, "/private/tmp/claude-501/s/638102165326/scratchpad")
from shared import *
from deck_css import CSS

SC = "/private/tmp/claude-501/s/638102165326/scratchpad"
orig = open(SC + "/orig/deck.html", encoding="utf-8").read()
photo = re.search(r'id="photo" src="(data:image/jpeg;base64,[^"]+)"', orig).group(1)
lib = re.search(r"(<script>\n//-{10,}.*?</script>)", orig, re.S).group(1)

DATA = open(SC + "/deck_data.js", encoding="utf-8").read()
APP = open(SC + "/deck_app.js", encoding="utf-8").read().replace("%%PHOTO%%", photo)

chrome = """<div class="bgmesh"></div><div id="bgl"></div>
<div id="top"><div class="l"><span class="logo">N</span><span>Mas Ilyun | Informatika UIM</span><span class="badge o" id="lbl">LATIHAN</span></div>
<div class="r"><span class="badge b" id="bgchip"></span><span class="badge off" id="lockb"><i class="dot"></i>Jawaban dikunci</span><span id="num"></span><span class="badge"><i class="dot"></i><span id="score">0 peserta bergabung</span></span></div><div id="prog"></div></div>"""
tail = """<div id="rxl"></div>
<div id="qover"><span class="badge b">{{i:message-circle}}Pertanyaan untuk Mas Ilyun</span><div id="qtext"></div><div id="qmeta"></div></div>
<div id="pbox"><h4>Cek paham: sudah paham?</h4>
<div class="pr"><i class="bar"></i>{{i:circle-check}}<span class="t">Paham</span><span class="n">0</span></div>
<div class="pr"><i class="bar"></i>{{i:circle-minus}}<span class="t">Sedikit</span><span class="n">0</span></div>
<div class="pr"><i class="bar"></i>{{i:circle-help}}<span class="t">Belum</span><span class="n">0</span></div></div>
<div id="hint" role="status"></div>
<div id="ctl"><button class="btn alt" id="sndb" type="button">{{i:volume-2}}<span>Aktifkan suara</span></button><button class="btn alt hostonly" id="expb" type="button" title="Unduh data sesi">{{i:download}}<span>Unduh data</span></button><button class="btn alt hostonly" data-cmd="timer" hidden>{{i:timer}} Timer</button><button class="btn alt hostonly" data-cmd="reveal" hidden>{{i:eye}} Buka jawaban</button><button class="btn alt" id="fsb" type="button" title="Layar penuh (F)" aria-label="Layar penuh" style="width:56px;padding:0;font-size:28px">{{i:maximize}}</button></div>
<div id="login">
  <div class="lcard">
    <div class="logo" style="margin:0 auto;width:52px;height:52px;font-size:30px;line-height:52px;border-radius:14px">N</div>
    <h2>Masuk sebagai host</h2>
    <input id="hostkey" type="password" placeholder="Kunci host" autocomplete="off">
    <div class="tag" style="font-weight:700">Mode HP siswa</div>
    <div class="seg" id="modeseg"><button data-mode="hp" class="on">Aktif</button><button data-mode="laptop">Nonaktif (laptop kelompok)</button></div>
    <button class="btn" id="enter">Mulai</button>
    <div class="tag" style="font-weight:700">Label sesi baru</div>
    <div class="seg small" id="labelseg"><button data-label="latihan" class="on">Latihan</button><button data-label="acara">Acara</button></div>
    <button class="btn alt" id="resetgame">Mulai sesi baru (data lama diarsipkan)</button>
    <div id="loginmsg"></div>
  </div>
</div>"""
body_js = DATA + "\n" + APP
names = collect(chrome, tail, body_js, "maximize minimize volume-x volume-2 download star rotate-ccw monitor-play clock rocket code puzzle terminal globe image audio-lines text thumbs-up layers search flame leaf cup-soda candy utensils calculator cpu database sparkles braces zap bot")
html = f"""<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>Petualangan Koding dan AI - Mas Ilyun</title>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<style>
{FONTS}{CSS}</style>
</head>
<body>
{sprite(names)}
<div id="stage" class="bgfx">
{chrome}
{tail}
</div>
<canvas id="cfx" aria-hidden="true"></canvas>
<script src="vendor/confetti.browser.min.js"></script>
<script src="vendor/konfeti-preset.js"></script>
{lib}
<script>
{body_js}
</script>
</body>
</html>
"""
html = expand(html)
open("/Users/ahmadngiliyun/Sites/koding-ai-pkbm/deck.html", "w", encoding="utf-8").write(html)
print("deck ok", len(html), len(names), "ikon")
