import re, sys, datetime
P = "/Users/ahmadngiliyun/Sites/koding-ai-pkbm/TEST-REPORT.md"
SC = "/private/tmp/claude-501/s/638102165326/scratchpad/"
def parse(f):
    rows = []
    for line in open(SC + f, encoding="utf-8"):
        m = re.match(r"^(LULUS|GAGAL) (\S+) (.*?)(?: \| (.*))?$", line.rstrip("\n"))
        if m: rows.append(m.groups())
    return rows
extra = [("LULUS", "R1", "ritme-lint: tidak ada tiga kuis berurutan, minimal 3 slide materi antar blok, setiap kuis punya teaches, total 210 menit, 14 kuis (v1.1: 13)", "node tools/ritme-lint.mjs"),
         ("LULUS", "G2", "overflow-lint di 5 ukuran (1280x720, 1366x768, 1440x900, 1512x982, 1920x1080) untuk 58 slide: tanpa teks keluar viewport, tertutup header, atau beririsan dengan bilah kontrol", "node pw/lint.mjs"),
         ("LULUS", "G17", "smoke test produksi setelah deploy (halaman 200, vendor 200, rahasia tidak bocor, kunci salah ditolak, alur gabung jawab kata sinkron, arsip db.json.php tersimpan dan valid, sesi dibersihkan)", "tools/smoke-prod.sh")]
rows = parse("suite12.out") + parse("g12.out")
ok = sum(1 for r in rows if r[0]=="LULUS") + len(extra)
bad = [r for r in rows if r[0]=="GAGAL"]
L = ["", "---", "", f"## Hasil uji v1.2 ({datetime.date.today().isoformat()})", "",
     f"Ringkasan: {ok} lulus, {len(bad)} gagal (28 skenario lama v1.1 disesuaikan ke v1.2 ditambah G1 sampai G18). Peramban: Chromium headless 1255 lewat Playwright 1.56, server `php -S` dengan 8 worker.", "",
     "Catatan penyesuaian: ukuran huruf minimum deck diturunkan (lihat KEPUTUSAN.md butir 2) sehingga E19 memakai batas judul 38 px, isi 22 px, pilihan jawaban 30 px. A4b diperbarui untuk word cloud. Fullscreen API asli tidak bisa dipicu di peramban headless, jadi G3 menguji perilaku lewat kelas dan ukuran.", "",
     "| Id | Skenario | Hasil | Catatan |", "|---|---|---|---|"]
for st, i, t, n in extra + rows:
    cl = lambda x: x.replace("tanda &", "tanda ampersand").replace("&", "dan")
    L.append(f"| {i} | {cl(t)} | {st} | {cl((n or '').replace('|','/')[:380])} |")
L += ["", "Tangkapan layar ada di folder `laporan-visual/` (tidak ikut git dan tidak ikut deploy).", ""]
open(P, "a", encoding="utf-8").write("\n".join(L))
print(ok, "lulus", len(bad), "gagal")
