#!/bin/bash
# Smoke test produksi. Kunci host dibaca dari server lewat ssh dan tidak pernah dicetak.
# Pakai: tools/smoke-prod.sh [alamat-dasar]
BASE="${1:-https://save.ngiliyun.my.id/koding}"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
[ -f "$HERE/.deploy.env" ] && . "$HERE/.deploy.env"
: "${HOST:?isi HOST di .deploy.env, contoh: HOST=pengguna@alamat-server}"
KEY="$(ssh "$HOST" "grep -o \"'[^']*'\" /www/wwwroot/save.ngiliyun.my.id/koding/config.php | head -1 | tr -d \"'\"")"
[ -n "$KEY" ] || { echo "kunci tidak terbaca"; exit 2; }
ok=0; bad=0
chk(){ if [ "$2" = "1" ]; then echo "LULUS $1"; ok=$((ok+1)); else echo "GAGAL $1"; bad=$((bad+1)); fi; }
code(){ curl -s -o /dev/null -w "%{http_code}" "$BASE/$1"; }
for p in "" deck.html remote.html index.html vendor/confetti.browser.min.js vendor/konfeti-preset.js misi-assets/bentuk.zip fonts/bricolage-grotesque-latin-wght-normal.woff2; do
  [ "$(code $p)" = "200" ] && r=1 || r=0; chk "200 $p" $r
done
for p in data.php config.php db.json.php CLAUDE.md README-DEPLOY.md KEPUTUSAN.md; do
  body="$(curl -s "$BASE/$p")"
  c="$(code $p)"
  { [ "$c" = "404" ] || [ "$c" = "403" ] || [ -z "$body" ]; } && ! echo "$body" | grep -q '^{' && ! echo "$body" | grep -q "$KEY" && r=1 || r=0
  chk "tidak membocorkan $p (status $c, ${#body} huruf)" $r
done
api(){ curl -s -X POST "$BASE/api.php" -d "$1"; }
[ "$(api '{"action":"cmd","key":"salah","cmd":"next"}' | grep -c '"error":"key"')" = "1" ] && r=1 || r=0; chk "kunci salah ditolak" $r
[ "$(api '{"action":"export","key":"salah","fmt":"json"}' | grep -c '"error":"key"')" = "1" ] && r=1 || r=0; chk "ekspor butuh kunci" $r
api "{\"action\":\"reset\",\"key\":\"$KEY\",\"label\":\"latihan\"}" >/dev/null
J="$(api '{"action":"join","name":"UjiAsap","group":1,"dev":"dsmoke","kind":"desktop"}')"
PID="$(echo "$J" | python3 -c "import sys,json;print(json.load(sys.stdin)['pid'])" 2>/dev/null)"
[ -n "$PID" ] && r=1 || r=0; chk "gabung" $r
api "{\"action\":\"slide\",\"key\":\"$KEY\",\"type\":\"quiz\",\"qid\":\"s1\",\"q\":\"Uji\",\"options\":[\"A\",\"B\"],\"answer\":0,\"seconds\":20,\"sid\":\"s1\"}" >/dev/null
api "{\"action\":\"answer\",\"pid\":\"$PID\",\"qid\":\"s1\",\"choice\":0}" >/dev/null
ST="$(api "{\"action\":\"state\",\"pid\":\"$PID\"}")"
{ echo "$ST" | grep -q '"choice":0' && ! echo "$ST" | grep -q '"answer"'; } && r=1 || r=0; chk "jawab dan state tanpa kunci answer" $r
api "{\"action\":\"slide\",\"key\":\"$KEY\",\"type\":\"word\",\"prompt\":\"Uji\",\"sid\":\"w\"}" >/dev/null
api "{\"action\":\"word\",\"pid\":\"$PID\",\"text\":\"Robot\"}" >/dev/null
SY="$(api "{\"action\":\"sync\",\"key\":\"$KEY\",\"names\":true}")"
echo "$SY" | grep -q '"key":"robot"' && r=1 || r=0; chk "kata dan sinkronisasi" $r
api "{\"action\":\"reset\",\"key\":\"$KEY\",\"label\":\"latihan\"}" | grep -q archived && r=1 || r=0; chk "reset mengarsipkan" $r
EX="$(curl -s -X POST "$BASE/api.php" -d "{\"action\":\"export\",\"key\":\"$KEY\",\"fmt\":\"json\"}")"
echo "$EX" | python3 -c "import sys,json;d=json.load(sys.stdin);assert d['sessions'] and any(len(s['players'])>=1 and s['label']=='latihan' for s in d['sessions'])" 2>/dev/null && r=1 || r=0; chk "arsip db.json.php tersimpan dan JSON valid" $r
echo "$EX" | grep -qiE "mozilla|user-agent" && r=0 || r=1; chk "arsip tanpa user agent" $r
SY="$(api "{\"action\":\"sync\",\"key\":\"$KEY\"}")"
echo "$SY" | python3 -c "import sys,json;d=json.load(sys.stdin);assert d['players']==[] and d['label']=='latihan'" 2>/dev/null && r=1 || r=0; chk "sesi bersih dan berlabel latihan" $r
api "{\"action\":\"wipe\",\"key\":\"$KEY\",\"confirm\":\"HAPUS\"}" | grep -q ok && r=1 || r=0; chk "arsip uji dihapus" $r
echo "LULUS: $ok GAGAL: $bad"
[ $bad = 0 ]
