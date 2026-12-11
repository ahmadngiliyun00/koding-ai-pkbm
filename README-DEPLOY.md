# Panduan unggah: save.ngiliyun.my.id/koding/

Alamat produksi: `https://save.ngiliyun.my.id/koding/`. Semua tautan di halaman memakai alamat relatif, jadi folder bisa dipindah tanpa mengubah kode.

## Langkah unggah (CyberPanel)
1. Di komputer, siapkan folder berisi: `index.html`, `deck.html`, `remote.html`, `api.php`, `.htaccess`, `config.example.php`, dan folder `fonts/`.
   Jangan unggah: `PROMPT.md`, `PROMPT-v1.1.md`, `CLAUDE.md`, `TEST-REPORT.md`, `config.php` lokal, `data.php` lokal.
2. Masuk CyberPanel, buka File Manager untuk situs `save.ngiliyun.my.id`, lalu buat folder `koding` di `public_html`.
3. Unggah semua berkas di atas ke folder `koding`. Bila memakai zip, ekstrak lalu hapus zip-nya.
4. Salin `config.example.php` menjadi `config.php`, lalu ganti `HOST_KEY` dengan kunci acak (minimal 6 karakter). Jangan memakai kunci contoh.
5. Pastikan versi PHP situs adalah 8.1 ke atas (CyberPanel, menu PHP Selector).
6. Beri izin tulis pada folder `koding` agar `data.php` bisa dibuat otomatis oleh `api.php` (pemilik berkas sama dengan pengguna situs, izin folder 755, atau 775 bila perlu). `data.php` dibuat sendiri saat API pertama dipanggil.
7. Uji di peramban: buka `https://save.ngiliyun.my.id/koding/deck.html`, masuk dengan kunci, dan pastikan slide pertama tampil.

## Keamanan berkas
- `.htaccess` menolak akses ke `data.php`, `config.php`, dan berkas `.md`, serta mematikan daftar isi folder.
- OpenLiteSpeed membaca `.htaccess` hanya bila fitur itu aktif untuk situs (CyberPanel biasanya aktif). Jika tidak yakin, uji sendiri: buka `.../koding/data.php`, `.../koding/config.php`, dan `.../koding/CLAUDE.md`. Ketiganya harus kosong atau ditolak. Bila isinya terbaca, aktifkan pembacaan `.htaccess` di pengaturan virtual host, atau tambahkan aturan Rewrite yang sama lewat WebAdmin OpenLiteSpeed.
- `data.php` diawali `<?php exit; ?>` sehingga isinya tidak pernah ditampilkan bila dijalankan, dan `config.php` hanya berisi definisi tanpa keluaran.

## Daftar periksa 10 menit sebelum acara
1. Buka `deck.html` di laptop proyektor, tekan F untuk layar penuh, masuk dengan kunci.
2. Buka `remote.html` di HP Kak Ilyun, isi kunci, pastikan lencana "Tersambung" hijau dan judul slide sama dengan layar.
3. Putuskan Mode HP: Aktif bila siswa boleh memakai HP, Nonaktif bila hanya laptop kelompok.
4. Tekan "Mulai sesi baru" di layar masuk deck atau di remote supaya data latihan terhapus.
5. Di satu laptop dan satu HP, buka alamat peserta dan coba gabung. Pastikan namanya muncul di slide Gabung, lalu hapus dengan sesi baru.
6. Uji satu kuis: jawab dari perangkat peserta, tekan Buka jawaban (tahan 0,6 detik) di remote, lihat skor naik.
7. Cek suara laptop proyektor (bunyi pendek saat jawaban dibuka) dan kecerahan proyektor.
8. Pastikan internet laptop kelompok bisa membuka `teachablemachine.withgoogle.com` dan `scratch.mit.edu`, dan webcam diizinkan.
9. Siapkan tautan peserta untuk dikirim ke grup guru (tombol Salin tautan di remote).
10. Mulai sesi baru sekali lagi tepat sebelum acara, lalu kembali ke slide pertama.

## Bila ada masalah
- "Kunci salah": periksa `config.php` di server, perhatikan huruf besar dan kecil.
- Peserta tidak muncul: pastikan folder bisa ditulis dan `data.php` terbentuk.
- Remote terputus: remote mencoba lagi sendiri. Perintah tidak dikirim ganda karena memakai id unik.
