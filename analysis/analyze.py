#!/usr/bin/env python3
"""Analisis hasil sesi. Pakai: python3 analysis/analyze.py db.json [--semua]

Membaca db.json hasil ekspor (tombol Unduh data), mengabaikan sesi berlabel latihan
(kecuali --semua), lalu menulis LAPORAN-SESI.md dan berkas CSV di folder keluaran
(analysis/keluaran). Nama siswa tidak pernah ditulis ke keluaran.
Grafik PNG dibuat bila matplotlib tersedia.
"""
import csv, json, os, sys
from collections import Counter

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    semua = "--semua" in sys.argv
    if not args:
        print(__doc__); sys.exit(1)
    data = json.load(open(args[0], encoding="utf-8"))
    sesi = [s for s in data["sessions"] if semua or s.get("label") == "acara"]
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "keluaran")
    os.makedirs(out, exist_ok=True)
    if not sesi:
        print("Tidak ada sesi berlabel acara. Pakai --semua untuk menyertakan latihan.")
        sys.exit(0)
    L = ["# Laporan sesi", "", f"Sesi dianalisis: {len(sesi)} ({'semua' if semua else 'label acara'})", ""]
    peserta = sum(s["summary"]["players"] for s in sesi)
    L += [f"Peserta total: {peserta}", ""]
    rows, tersulit = [], []
    for s in sesi:
        for qid, q in s["summary"]["quizzes"].items():
            rows.append([s["id"], s["label"], qid, q["type"], q["q"], q["answered"], q["participation"], q["accuracy"], q["avgSeconds"]])
            if q["type"] == "quiz" and q["accuracy"] is not None:
                tersulit.append((q["accuracy"], qid, q["q"]))
    with open(os.path.join(out, "soal.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f); w.writerow(["sesi","label","id","tipe","soal","dijawab","partisipasi","akurasi","rata_detik"]); w.writerows(rows)
    L += ["## Akurasi per soal", "", "| Soal | Dijawab | Partisipasi | Akurasi | Rata-rata detik |", "|---|---|---|---|---|"]
    for r in rows:
        if r[3] == "quiz":
            L.append(f"| {r[4][:60]} | {r[5]} | {int((r[6] or 0)*100)}% | {int((r[7] or 0)*100)}% | {r[8]} |")
    tersulit.sort()
    L += ["", "## Soal tersulit", ""] + [f"- {int(a*100)}%: {q[:70]}" for a, _, q in tersulit[:3]]
    kata = Counter()
    for s in sesi:
        for prompt, lst in s["summary"]["words"].items():
            for w in lst: kata[(prompt, w["text"])] += w["n"]
    with open(os.path.join(out, "kata.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f); w.writerow(["slide","kata","jumlah"]); [w.writerow([p, t, n]) for (p, t), n in kata.most_common()]
    L += ["", "## Kata teratas", ""] + [f"- {t} ({n}) - {p}" for (p, t), n in kata.most_common(10)]
    pert = [(x["text"], x["ups"]) for s in sesi for x in s["summary"]["questions"]]
    L += ["", "## Pertanyaan siswa (tanpa nama)", ""] + [f"- {t} ({u} dukungan)" for t, u in sorted(pert, key=lambda x: -x[1])]
    rat = [s["summary"]["feedback"]["avgRating"] for s in sesi if s["summary"]["feedback"]["avgRating"]]
    kom = [c for s in sesi for c in s["summary"]["feedback"]["comments"]]
    L += ["", "## Umpan balik", "", f"Rata-rata bintang: {round(sum(rat)/len(rat), 2) if rat else '-'}", ""] + [f"- {c}" for c in kom]
    durasi = Counter()
    for s in sesi:
        for sid, d in s["summary"]["slideSeconds"].items(): durasi[sid] += d
    L += ["", "## Slide yang paling lama", ""] + [f"- {sid}: {d//60} menit {d%60} detik" for sid, d in durasi.most_common(8)]
    rx = sum(s["summary"]["reactions"] for s in sesi)
    kemb = sum(s["summary"]["backFromBreak"] for s in sesi)
    L += ["", f"Reaksi total: {rx}. Kembali dari jeda: {kemb}.", ""]
    best = [q for q in rows if q[3] == "quiz" and q[7] is not None]
    if best:
        rata = sum(q[7] for q in best) / len(best)
        L += ["## Bahan cerita LinkedIn (angka agregat)", "",
              f"- {peserta} siswa SMP ikut pelatihan koding dan AI.",
              f"- Rata-rata ketepatan jawaban kuis {int(rata*100)}%.",
              f"- Kata yang paling sering disebut tentang AI: {kata.most_common(1)[0][0][1] if kata else '-'}.",
              f"- Rata-rata nilai kegiatan {round(sum(rat)/len(rat),2) if rat else '-'} dari 5.",
              "- Gunakan angka agregat dan kutipan anonim. Jangan menampilkan nama atau wajah anak.", ""]
    open(os.path.join(out, "LAPORAN-SESI.md"), "w", encoding="utf-8").write("\n".join(L))
    try:
        import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
        qs = [(r[4][:28], (r[7] or 0)*100) for r in rows if r[3] == "quiz"]
        if qs:
            plt.figure(figsize=(9, 4)); plt.barh([a for a, _ in qs], [b for _, b in qs], color="#15803D"); plt.xlabel("Akurasi (%)"); plt.tight_layout()
            plt.savefig(os.path.join(out, "akurasi.png"), dpi=120)
    except Exception:
        pass
    print("Selesai:", os.path.join(out, "LAPORAN-SESI.md"))

if __name__ == "__main__":
    main()
