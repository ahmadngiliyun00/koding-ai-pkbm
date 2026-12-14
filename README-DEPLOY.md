# Panduan unggah: save.ngiliyun.my.id/koding/

Alamat produksi: `https://save.ngiliyun.my.id/koding/`. Semua tautan memakai alamat relatif, jadi folder bisa dipindah tanpa mengubah kode.

Server: VPS `raptor-vps`, nginx lewat aaPanel, PHP-FPM 8.3. Folder situs: `/www/wwwroot/save.ngiliyun.my.id/koding/`.

## Cara unggah (skrip)
- Sekali saja: buat berkas `.deploy.env` (tidak ikut git dan tidak diunggah) berisi `HOST=pengguna@alamat-server`. Dipakai oleh `deploy.sh`, `rollback.sh`, dan `tools/smoke-prod.sh`.
- `./deploy.sh` : membuat cadangan folder tujuan di `/root/koding-backups/`, lalu rsync. Tidak pernah menimpa `config.php`, `data.php`, dan `db.json.php`.
- `./rollback.sh` : pulihkan dari cadangan terakhir. `./rollback.sh v1.1-good` : pulihkan dari tag git.
- Berkas `.md`, `tools/`, `analysis/`, `test-screenshots/`, `laporan-visual/`, dan `misi-assets/bentuk/` (hanya `bentuk.zip` yang diunggah) tidak ikut terunggah.
- `config.php` dibuat sekali di server dari `config.example.php` dengan kunci acak (`openssl rand -hex 6`). Jangan masukkan ke git.

## Keamanan berkas (penting di nginx)
- nginx tidak membaca `.htaccess`. Berkas rahasia aman karena berupa PHP yang diawali `<?php exit; ?>` atau hanya definisi: `data.php`, `config.php`, dan arsip `db.json.php` tidak pernah menampilkan isinya lewat HTTP (hasilnya halaman kosong). Uji sendiri dengan membuka alamatnya.
- Arsip data sesi memakai `db.json.php` (baris pertama penjaga `exit`). open_basedir situs ini membatasi PHP hanya di folder situs, jadi arsip tidak bisa diletakkan di luar folder web.
- Bila memakai Apache atau OpenLiteSpeed, `.htaccess` menolak `data.php`, `config.php`, `db.json*`, dan `.md`.

## Daftar periksa pukul 07.00
1. Buka `deck.html` di laptop proyektor, masuk dengan kunci host, tekan F untuk layar penuh.
2. Buka `remote.html` di HP, isi kunci, pastikan lencana Tersambung hijau dan judul slide sama dengan layar.
3. Di tab Kontrol remote: pilih label sesi `acara`, putuskan Mode HP, tekan "Aktifkan suara" di deck (butuh satu klik) dan uji tombol Meriah.
4. Tahan tombol "Tahan 2 detik: arsipkan lalu sesi baru" supaya data latihan diarsipkan dan peserta bersih. Label sesi baru mengikuti label yang dipilih.
5. Di satu HP dan satu laptop, coba gabung, jawab satu kuis, lalu kembali ke slide pertama.
6. Pastikan internet laptop kelompok bisa membuka `teachablemachine.withgoogle.com` dan `scratch.mit.edu`.
7. Cetak Kartu Jawaban ABC sebagai cadangan (input manual jawaban di tab Peserta remote).

## Data sesi
- Tab Kontrol remote punya tombol Unduh data (JSON, jawaban.csv, umpan-balik.csv, kata.csv). Di deck ada tombol Unduh data di bilah bawah.
- Analisis lokal: `python3 analysis/analyze.py db.json` menghasilkan `LAPORAN-SESI.md` dan CSV. Sesi berlabel `latihan` diabaikan.
- Untuk konten LinkedIn gunakan angka agregat dan kutipan anonim. Jangan menampilkan nama atau wajah anak. Beri tahu pihak PKBM bahwa jawaban tanpa nama lengkap dicatat untuk evaluasi.
- Arsip tidak menyimpan alamat IP, string user agent, nama lengkap, atau kontak.

## Bila ada masalah
- "Kunci salah": periksa `config.php` di server (huruf besar dan kecil).
- Peserta tidak muncul: pastikan folder bisa ditulis oleh `www` dan `data.php` terbentuk.
- Remote terputus: remote mencoba lagi sendiri. Perintah tidak dobel karena memakai id unik.
- Deploy bermasalah: jalankan `./rollback.sh` lebih dulu, baru cari sebabnya.
