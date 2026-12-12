# Baca dulu, Mas Ilyun

## v1.2.1: konfeti diperbaiki
- **Yang berubah:** konfeti lebih besar, lebih lama, dan beruntun. Preset `besar` (papan juara dan tombol Meriah) berjalan sekitar 8,8 detik: gantian kanan dan kiri 6 kali, ledakan besar dua sisi, hujan dari atas, penutup beruntun, lalu ledakan terakhir. Preset `sedang` (jawaban benar dibuka, misi selesai, tepuk tangan bersama) sekitar 3 detik. Preset `kecil` (HP peserta) sekitar 2 detik. Tepuk tangan deck sekarang 7,5 detik agar selaras.
- **Nilai akhir (deck):** `scalar` = lebar layar dibagi 700, dibatasi 1,8 sampai 3,2 (layar 1920 sekitar 2,7). `ticks` 420, `particleCount` 100 per ledakan, kecepatan awal 62. HP: `scalar` lebar dibagi 240 (1,5 sampai 2,2), `ticks` 220, 60 partikel.
- **Tempat mengubah:** satu berkas `vendor/konfeti-preset.js` (objek `KONFETI_ATUR` untuk ukuran dan jumlah, `KONFETI_JADWAL` untuk urutan, `KONFETI_WARNA` untuk warna), berisi komentar tiap nilai.
- **Cara mencoba:** di deck tekan `K` (besar) atau `Shift+K` (sedang). Di remote, tab Kontrol, kartu "Uji konfeti" (Kecil, Sedang, Besar). Atau buka `deck.html?konfeti=besar` dan `index.html?konfeti=kecil`. Semua hanya efek, tidak mengubah skor.
- **Aman:** pertunjukan baru membatalkan yang lama (tidak bertumpuk), kanvas dipudarkan lalu dibersihkan di akhir, dan tombol tetap bisa dipakai saat konfeti berjalan.
- **Lembar kontak (tidak ikut git dan deploy):** `laporan-visual/konfeti-besar.jpg`, `laporan-visual/konfeti-sedang.jpg`, `laporan-visual/konfeti-kecil-hp.jpg`.
- **Cadangan:** tag git `v1.2-good`, kembali dengan `./rollback.sh v1.2-good`.

---

## v1.2.1: agenda dan pembatas bagian
- **Daftar bagian akhir (7):** 1 Kecerdasan Artifisial (08.08, 36 menit), 2 Koding (08.44, 46 menit), 3 Jeda (09.30, 10 menit), 4 Misi 1 Teachable Machine (09.40, 34 menit), 5 Misi 2 Scratch (10.14, 39 menit), 6 AI dan keselamatan (10.53, 19 menit), 7 Kuis juara dan penutup (11.12, 18 menit). Pembuka (judul sampai agenda) tidak punya slide bab.
- **Slide baru:** 1 slide Agenda (setelah Aturan main, daftar dan jam dihitung dari data slide) dan 7 slide pembatas bab (`type: "bab"`, satu sebelum tiap bagian). Total sekarang 66 slide, tetap 210 menit: tiap slide bab 1 menit dan agenda 1 menit diambil dari slide terdekat (Gabung, Jurus 1, Demo kode, Jeda, Misi 1, Misi 2 tahap 4, AI bisa salah, Juara). Ritme kuis tidak berubah.
- **Di deck:** chip nama bagian di header (misalnya "Bagian 2: Koding"), batang kemajuan terbagi menurut bagian (bagian sekarang biru, yang lewat hijau). Slide bab punya stepper (centang untuk yang lewat).
- **Di HP peserta:** nama bagian kecil di bawah nama, dan banner 3 detik "Sekarang: Koding" saat bagian berganti.
- **Di remote:** bagian sekarang di kartu slide dan daftar "Lompat ke bagian" di tab Kontrol. Ketuk sekali untuk bersiap (tombol berubah jadi "Ketuk lagi: ..."), ketuk kedua untuk pindah. Bila tidak diketuk lagi dalam 4 detik, dibatalkan.
- **Mengubah bagian:** edit slide `bab` di `tools/build/slides_v12.js` (nama, `belajar`, ikon, catatan), lalu bangun ulang (lihat `tools/build/README.md`). Jam dan durasi di agenda ikut otomatis.
- **Melihat slide bab:** `laporan-visual/bab-agenda.jpg` dan `laporan-visual/index.html` (bagian v1.2.1).

Versi 1.2 sudah terdeploy dan teruji. Satu halaman ini ringkasannya.

## Alamat uji
- Peserta: https://save.ngiliyun.my.id/koding/
- Deck (laptop proyektor): https://save.ngiliyun.my.id/koding/deck.html (tekan F untuk layar penuh)
- Remote (HP): https://save.ngiliyun.my.id/koding/remote.html
- Kunci host tidak diubah dan tidak ditulis di sini.

## Yang selesai
Semua P0 dan P1, serta sebagian P2: ganti nama ke Mas Ilyun, header menempel tanpa letterbox (diuji 5 ukuran termasuk 1440x900 dan 1512x982), tombol layar penuh, konfeti pustaka canvas-confetti dan tepuk tangan 5 sampai 7 detik, word cloud, 66 slide (termasuk agenda dan 7 slide bab) dengan ritme kuis (14 kuis, maksimal 2 berurutan, total 210 menit), materi koding dan demo kode langsung, wudhu diperjelas, timer server, halaman misi di peserta (3 opsi Teachable Machine, Scratch 5 tahap dengan ikon bendera), jeda 10 menit, latar bergerak, reaksi berlabel, input manual jawaban, arsip data, ekspor, analisis, panduan.
P2 yang ikut: tepuk tangan bersama, bonus 10 poin kembali tepat waktu, daftar penyebut kata (di remote).
Dipotong: tombol Gabungkan kata manual, mode Tanpa gawai (diganti input manual jawaban).

## Hasil uji
28 skenario lama lulus (28 dari 28), G1 sampai G18 lulus (14 skenario otomatis ditambah ritme-lint, overflow-lint, dan smoke test produksi). Detail di TEST-REPORT.md. Beban 60 peserta selama 60 detik: tanpa error.

## Sebelum acara (pukul 07.00)
1. Buka deck, masuk, tekan F. Klik "Aktifkan suara" sekali.
2. Di remote, tab Kontrol, pilih label sesi **Acara**.
3. Tahan 2 detik tombol "arsipkan lalu sesi baru" agar data latihan tersimpan dan peserta bersih.
4. Unduh data kapan saja lewat tombol Unduh data (remote atau deck). Analisis: `python3 analysis/analyze.py db.json`.
Daftar lengkap ada di PANDUAN-PEMATERI.md.

## Perlu Anda periksa sendiri
- Urutan wudhu pada soal wd1 (isi keagamaan).
- Langkah Upload di Teachable Machine (Opsi B): situs tidak bisa dirender di peramban uji, jadi belum diverifikasi. Scratch sudah dicek: tata letak, kategori, dan nama blok bahasa Inggris. Nama blok bahasa Indonesia tidak dicantumkan.
- Mode HP di server saat ini mengikuti pilihan terakhir Anda, cek di remote.

## Risiko belum teruji
Safari iPhone, HP asli, wakeLock, getaran, kecepatan internet PKBM, dan Fullscreen API asli (peramban uji headless tidak bisa memicunya). Ukuran huruf deck sedikit lebih kecil dari acuan lama (lihat KEPUTUSAN.md).

## Lokasi
- Repositori privat: https://github.com/ahmadngiliyun00/koding-ai-pkbm
- Laporan visual: laporan-visual/index.html (juga kontak-01.jpg sampai kontak-07.jpg dan DAFTAR-SLIDE.md), tidak ikut git dan deploy.
- Keputusan: KEPUTUSAN.md. Rollback: ./rollback.sh (teruji). Sumber pembuat halaman: tools/build/.
- Setelah Deploy 1 dan Deploy 2 server sudah bisa dicoba. Cadangan server ada di /root/koding-backups/.
