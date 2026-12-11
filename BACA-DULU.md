# Baca dulu, Mas Ilyun

Versi 1.2 sudah terdeploy dan teruji. Satu halaman ini ringkasannya.

## Alamat uji
- Peserta: https://save.ngiliyun.my.id/koding/
- Deck (laptop proyektor): https://save.ngiliyun.my.id/koding/deck.html (tekan F untuk layar penuh)
- Remote (HP): https://save.ngiliyun.my.id/koding/remote.html
- Kunci host tidak diubah dan tidak ditulis di sini.

## Yang selesai
Semua P0 dan P1, serta sebagian P2: ganti nama ke Mas Ilyun, header menempel tanpa letterbox (diuji 5 ukuran termasuk 1440x900 dan 1512x982), tombol layar penuh, konfeti pustaka canvas-confetti dan tepuk tangan 5 sampai 7 detik, word cloud, 58 slide dengan ritme kuis (14 kuis, maksimal 2 berurutan, total 210 menit), materi koding dan demo kode langsung, wudhu diperjelas, timer server, halaman misi di peserta (3 opsi Teachable Machine, Scratch 5 tahap dengan ikon bendera), jeda 10 menit, latar bergerak, reaksi berlabel, input manual jawaban, arsip data, ekspor, analisis, panduan.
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
