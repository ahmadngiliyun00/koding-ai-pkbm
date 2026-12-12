# Koding AI PKBM Wina

Presentasi interaktif untuk pelatihan Koding dan Kecerdasan Artifisial, PKBM Wina Kota Cirebon, Sabtu 12 Desember 2026, 08.00-11.30. Peserta: 24 siswa SMP, 8 laptop (1 laptop untuk 3 siswa), proyektor dan internet tersedia. Pemateri: Ahmad Ngiliyun, M.Kom. (dipanggil Mas Ilyun), Informatika Universitas Insan Mahardika.

Alamat produksi: `https://save.ngiliyun.my.id/koding/`. Semua tautan relatif supaya jalan di subfolder.

## Arsitektur (jangan diubah tanpa alasan kuat)
- `index.html`: halaman peserta (dibuka dari QR atau alamat), polling ke `api.php` tiap 1,5 detik (4 detik bila tab tersembunyi).
- `deck.html`: layar proyektor, satu file, slide 1280x720 yang diskalakan. Slide dirender dari data: array `SLIDES` di bagian atas skrip (`type`, `title`, `notes`, `options`, `answer`, `seconds`, dan seterusnya). Untuk mengubah atau memindah materi, edit array itu, bukan HTML.
- `remote.html`: remote untuk HP pemateri, sinkron dengan deck lewat aksi `cur`.
- `api.php`: satu file PHP, tanpa database, status disimpan di `data.php` (dengan penjaga `exit` dan `flock`), kunci host di `config.php`.
- Tanpa framework dan tanpa build step. Hanya HTML, CSS, JavaScript murni, dan PHP 8.1+. Ikon Lucide dan ilustrasi SVG ditanam langsung (sprite `<symbol>` di tiap berkas).
- v1.2: konfeti memakai pustaka `canvas-confetti` (ISC) di `vendor/` (tanpa CDN). Suara dibuat dengan Web Audio. Arsip data sesi di `db.json.php` (baris pertama `<?php exit; ?>`, tanpa IP dan user agent). Paket foto latihan Misi 1 ada di `misi-assets/`. Skrip `deploy.sh`, `rollback.sh`, `tools/ritme-lint.mjs`, `tools/smoke-prod.sh`, `analysis/analyze.py`. Lihat `KEPUTUSAN.md` dan `PANDUAN-PEMATERI.md`.
- v1.2.1: konfeti diatur di satu berkas `vendor/konfeti-preset.js` (`KONFETI_ATUR`, `KONFETI_JADWAL`, `KONFETI_WARNA`, tiga preset `besar`, `sedang`, `kecil`, dipakai deck dan peserta). Slide `agenda` dan `bab` (properti `bagian`) membagi acara menjadi 7 bagian; `slide` dan `cur` membawa `bagian`, perintah `goto:N` dan `konf-kecil`, `konf-sedang`, `konf-besar` ditambahkan ke `cmd`. Total 66 slide, 210 menit.
- Deck: kanvas diskalakan mengikuti jendela (header dan latar selalu penuh, tanpa letterbox), tombol layar penuh (F), bilah kontrol host di bawah yang menghilang setelah 3 detik.

## Kontrak API (boleh diperluas, jangan dihapus atau diubah artinya)
- Aksi lama: `join`, `state`, `answer`, `word`, `react`, `slide`, `reveal`, `sync`, `cmd`, `bonus`, `hide`, `reset`.
- Aksi host baru (wajib `HOST_KEY` lewat `hash_equals`): `cur`, `mode`, `msg`, `pick`, `approve`, `label`, `cfg`, `manual`, `export`, `wipe`.
- Aksi peserta baru (wajib `pid` sah): `ask`, `upvote`, `pulse`, `agree`, `mprog`, `back`, `fb`.
- Timer server: slide membawa `tid` dan `dur`, perintah `timer` dan `timerreset` dari remote. `reset` mengarsipkan sesi ke `db.json.php` sebelum mengosongkan `data.php`.
- Perintah host (`cmd`, `bonus`, `msg`, `pick`, `approve`, `mode`) membawa `cid` unik, server mengabaikan `cid` yang sudah pernah diproses, jadi percobaan ulang tidak menggandakan perintah.
- Mode HP: `mode` bernilai `hp` atau `laptop`. Mode `laptop` menolak join tanpa kelompok dan satu kelompok hanya boleh satu perangkat (id perangkat `dev` dari `localStorage`). Pergantian mode tidak menghapus peserta atau skor.
- Pengatur waktu kuis dijalankan server (`deadline`), jadi HP dan deck tidak bisa berbeda.
- Jawaban benar (`answer`) tidak pernah dikirim lewat `state` sebelum `reveal`.
- Teks peserta melewati `clean()` (buang karakter kontrol dan tanda `<` dan `>`), batas panjang, dan batas jumlah kiriman. Kata kasar (daftar `BAD_WORDS`) ditahan sampai disetujui dari remote.

## Desain: TEMA TERANG, MOBILE FIRST
Alasan: proyektor sekolah kurang terang dan buram, jadi tema gelap sulit terbaca.
- Token (variabel CSS di `:root`, diulang di tiga halaman): latar `#F6F9FF`, kartu `#FFFFFF`, garis `#D5DFF0`, teks `#0B1B3A`, teks redup `#4A5878` (di deck `#404D6D` agar kontras minimal 7:1), hijau `#15803D` (teks putih di atasnya), biru `#1D4ED8`, oranye `#F97316` sebagai isian (teks navy di atasnya) dan `#C2570C` sebagai teks.
- Jawaban: A hijau, B oranye, C biru, selalu dengan huruf A, B, C di lencana (aman bagi buta warna). Benar: ikon centang dan cincin tebal. Salah: tanda silang kecil dan kartu sedikit pudar (tetap terbaca). Pilihan peserta diberi label "Pilihanmu".
- Kata kunci judul di deck memakai penanda sorot (garis bawah berwarna di belakang teks navy), bukan teks berwarna, supaya kontras tetap tinggi.
- Tanpa gradien gelap dan tanpa efek glow. Tekstur grid sangat halus boleh, konfeti hanya di belakang konten dan berhenti setelah sekitar 3 detik.
- Font dari `fonts/` (Bricolage Grotesque judul, Instrument Sans isi). Tanpa CDN. Judul deck minimal 40 px, isi minimal 24 px, pilihan jawaban minimal 32 px (diturunkan di v1.2 karena bilah kontrol memakai 88 px bagian bawah kanvas 1280x720, lihat `KEPUTUSAN.md`).
- Ikon garis dengan stroke 2. Nol emoji di UI. Emoji reaksi hanya ada sebagai kode escape (`\u{1F44F}` dan sejenisnya) karena kontrak `api.php` memakai emoji, pemetaan ke ikon dilakukan di tampilan.
- Mobile first: CSS dimulai dari 360 px, target sentuh minimal 48 px, tombol jawaban minimal 64 px, input minimal 16 px, `100dvh`, `env(safe-area-inset-*)`, `touch-action: manipulation`.

## Aturan
- Bahasa Indonesia, ramah untuk SMP, bernuansa pondok (Islami, sopan).
- Jangan pakai em dash dan simbol ampersand di teks, kode, atau komentar. Pakai "-" dan "dan".
- Semua input peserta harus lewat `textContent`, bukan `innerHTML`. `innerHTML` hanya untuk markup statis buatan sendiri.
- Jawaban benar tidak boleh dikirim ke peserta sebelum host membuka jawaban.
- Deploy: `./deploy.sh` (cadangan otomatis, rsync) ke `save.ngiliyun.my.id/koding/`, `./rollback.sh` untuk kembali (lihat `README-DEPLOY.md`). Server memakai nginx (aaPanel), `.htaccess` tidak dibaca. `config.php` dan `data.php` tidak ikut commit, sediakan `config.example.php`. Jangan unggah berkas `.md` ke server.
- `.htaccess` menolak akses ke `data.php`, `config.php`, dan berkas `.md`. Bila server (OpenLiteSpeed) tidak membaca `.htaccess`, tambahkan aturan yang sama di pengaturan virtual host, dan uji dengan membuka berkas itu lewat peramban.

## Uji
- Jalankan PHP dengan banyak worker: `PHP_CLI_SERVER_WORKERS=8 php -S 127.0.0.1:8099`.
- Rangkaian Playwright (24 peserta HP, 8 laptop, remote, beban 60 peserta, kebocoran, tampilan, G1 sampai G14) dan hasilnya ada di `TEST-REPORT.md`. Tangkapan layar uji dan `laporan-visual/` tidak ikut git dan tidak ikut deploy.
- `node tools/ritme-lint.mjs` memeriksa ritme slide (maksimal 2 kuis berurutan, minimal 3 slide materi antar blok, setiap kuis punya `teaches`, total 210 menit).
- Pemeriksaan teks terlarang: tidak ada em dash, tidak ada ampersand di teks, nol emoji (kecuali kode escape reaksi dan emoji di daftar `REACTIONS` pada `api.php`).
