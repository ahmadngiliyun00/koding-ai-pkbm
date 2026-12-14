# Koding AI PKBM Wina

Presentasi interaktif untuk pelatihan **Koding dan Kecerdasan Artifisial** bagi siswa SMP. Layar proyektor, HP atau laptop peserta, dan remote pemateri tersambung satu sama lain, tanpa database, tanpa framework, dan tanpa proses build.

Dibuat untuk pelatihan di PKBM Wina Kota Cirebon, 12 Desember 2026, oleh Ahmad Ngiliyun, M.Kom. (Mas Ilyun), Informatika Universitas Insan Mahardika.

![Slide agenda di layar proyektor](docs/deck.jpg)

## Isinya

| Halaman | Dipakai oleh | Fungsi |
|---|---|---|
| `deck.html` | Laptop proyektor | 66 slide (210 menit): materi, 14 kuis, polling, misi praktik, game robot, demo kode, juara |
| `index.html` | Siswa (HP atau laptop) | Gabung lewat QR, jawab kuis, kirim kata dan pertanyaan, ikuti misi, beri umpan balik |
| `remote.html` | HP pemateri | Pindah slide, buka jawaban, atur timer, lompat ke bagian, unduh data |

<img src="docs/hp.jpg" alt="Tampilan peserta dan remote di HP" width="560">

## Fitur

- Skor per siswa dan per kelompok, dengan mode HP (satu siswa satu perangkat) atau mode laptop (satu kelompok satu perangkat).
- Jawaban benar tidak pernah dikirim ke peserta sebelum pemateri membukanya.
- Timer dijalankan server, jadi layar dan HP selalu sama.
- Kata dan pertanyaan peserta disaring, kata kasar ditahan sampai disetujui.
- Misi Teachable Machine (termasuk opsi tanpa kamera, dengan paket gambar latihan) dan Scratch bertahap.
- Konfeti, tepuk tangan buatan Web Audio, dan penanda bagian acara.
- Tema terang dan kontras tinggi untuk proyektor yang redup, tata letak dimulai dari layar 360 px.

## Coba di komputer sendiri

Butuh PHP 8.1 atau lebih baru.

```bash
git clone https://github.com/ahmadngiliyun00/koding-ai-pkbm.git
cd koding-ai-pkbm
cp config.example.php config.php      # lalu ganti HOST_KEY dengan kunci buatanmu
PHP_CLI_SERVER_WORKERS=8 php -S 127.0.0.1:8099
```

Buka:

1. `http://127.0.0.1:8099/deck.html`, masukkan kunci host.
2. `http://127.0.0.1:8099/index.html` di tab lain sebagai peserta.
3. `http://127.0.0.1:8099/remote.html` sebagai remote.

Untuk dicoba dari HP, jalankan `php -S 0.0.0.0:8099` dan buka alamat IP komputer di jaringan yang sama. Server bawaan PHP hanya untuk uji coba, jangan dipakai di internet.

Tombol di deck: panah atau spasi untuk pindah slide, `Enter` buka jawaban, `F` layar penuh, `K` dan `Shift+K` mencoba konfeti.

## Menyesuaikan untuk acaramu

- **Materi:** slide dirender dari array `SLIDES`. Sumbernya `tools/build/slides_v12.js` dan `tools/build/missions.js`. Lihat [tools/build/README.md](tools/build/README.md), jalur folder di skrip pembangun perlu disesuaikan dulu. Perubahan kecil bisa langsung pada array `SLIDES` di `deck.html`.
- **Konfeti:** ukuran, jumlah, warna, dan urutan ada di `vendor/konfeti-preset.js`.
- **Isi keagamaan** (misalnya soal urutan wudhu) sebaiknya diperiksa sendiri oleh pemateri.
- **Periksa ritme slide:** `node tools/ritme-lint.mjs`.

## Struktur

```
api.php            satu-satunya backend, status di data.php (dibuat otomatis)
deck.html          layar proyektor
index.html         halaman peserta
remote.html        remote pemateri
config.example.php contoh kunci host
fonts/, vendor/    font dan pustaka lokal (tanpa CDN)
misi-assets/       paket gambar latihan dan kartu cetak
tools/             sumber pembuat halaman, pemeriksa ritme, smoke test
analysis/          rangkuman data sesi
```

## Memasang di server

Cukup unggah berkas statis, `api.php`, dan `config.php` ke folder yang bisa ditulis PHP. Skrip `deploy.sh` dan `rollback.sh` memakai ssh dan rsync, langkahnya ada di [README-DEPLOY.md](README-DEPLOY.md).

Pastikan `config.php`, `data.php`, dan `db.json.php` tidak bisa dibaca lewat web. Ketiganya PHP yang tidak mencetak isi, dan untuk Apache sudah ada `.htaccess`. Nginx tidak membaca `.htaccess`.

## Privasi

- Peserta hanya mengisi nama panggilan. Jangan minta nama lengkap anak.
- Arsip sesi tidak menyimpan alamat IP atau user agent.
- Data sesi (`data.php`, `db.json.php`, `hasil/`) tidak ikut repo.

## Dokumen lain

[Panduan pemateri](PANDUAN-PEMATERI.md), [keputusan rancangan](KEPUTUSAN.md), dan [laporan uji](TEST-REPORT.md). Berkas `PROMPT*.md` adalah spesifikasi yang dipakai saat membangun proyek ini bersama Claude Code.

## Kredit

- [canvas-confetti](https://github.com/catdad/canvas-confetti) oleh Kiril Vatev, lisensi ISC.
- [Lucide](https://lucide.dev) untuk ikon, lisensi ISC.
- Font [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) dan [Instrument Sans](https://github.com/Instrument/instrument-sans), lisensi SIL Open Font License.
- [QR Code Generator](https://github.com/kazuhikoarase/qrcode-generator) oleh Kazuhiko Arase, lisensi MIT.
- Scratch dan Teachable Machine adalah layanan milik pihak masing-masing.
