# Prompt untuk Claude Code (salin semua isi di bawah garis)

---

Baca `CLAUDE.md` dulu. Buat daftar tugas, kerjakan semuanya, lalu commit tiap tugas yang selesai.

Tugas: **redesign total tampilan** tiga halaman (`deck.html`, `index.html`, `remote.html`) tanpa mengubah cara kerja `api.php`. Tampilan lama dinilai jelek: terlalu polos dan generik, penuh emoji. Gayanya harus modern dan selaras dengan https://ngiliyun.my.id/ (jika bisa dibuka, lihat langsung untuk acuan).

## Arah desain: samakan dengan ngiliyun.my.id
Situs acuannya bertema gelap navy yang modern. Tiru bahasa visualnya, bukan kontennya.

Palet (token CSS di `:root`, pakai ulang di ketiga halaman):
- Latar utama `#0A1633` (navy), permukaan kartu sedikit lebih terang (sekitar `#0F1F45`) dengan border 1px tipis semi transparan dan radius besar (sekitar 20px).
- Teks utama `#EAF0FB`, teks redup `#A3B3D1`.
- Aksen utama hijau `#3FD35A` (tombol utama, status benar, skor), aksen kedua biru `#6A94FF`, aksen ketiga oranye hangat sekitar `#FF9F43` (penyorot, hitung mundur, bintang).
- Warna jawaban tetap konsisten di semua halaman: A hijau, B oranye, C biru. Jangan pakai merah dan hijau berdampingan sebagai penanda benar dan salah. Jawaban benar ditandai ikon centang dan cincin terang, yang salah diredupkan.
- Latar punya tekstur halus: grid garis tipis dan glow gradien lembut di sudut, seperti hero situs acuan.

Tipografi (file sudah ada di `fonts/`, muat dengan `@font-face`, jangan pakai CDN):
- Judul: Bricolage Grotesque (`fonts/bricolage-grotesque-latin-wght-normal.woff2`), tebal, rapat. Kata kunci di judul boleh berwarna hijau atau biru seperti "Ahmad" dan "Ngiliyun" di situs acuan.
- Isi: Instrument Sans (`fonts/instrument-sans-latin-wght-normal.woff2`).
- Layar proyektor: judul minimal 56px, isi minimal 30px pada kanvas 1280x720.

Komponen:
- Tombol berbentuk pil (radius penuh). Utama: isi hijau dengan teks gelap. Sekunder: transparan dengan border tipis.
- Lencana kecil berbentuk pil dengan titik status berwarna, seperti "Sedang mengajar" di situs acuan, dipakai untuk "8 peserta bergabung" dan label kuis.
- Kartu dengan border tipis dan sedikit glow saat aktif.
- Papan skor dan kata peserta tampil sebagai chip dan bar yang bergerak, bukan tabel.

Ikon:
- **Dilarang memakai emoji** di UI, teks slide, tombol, dan reaksi. Ganti semuanya dengan ikon SVG inline bergaya garis (stroke 1.75, ujung membulat) dari set Lucide. Salin SVG yang diperlukan dari paket `lucide-static` ke dalam file, jangan memuat library saat runtime.
- Reaksi peserta: ikon tepuk tangan, api, tertawa, hati, ledakan kepala diganti ikon Lucide (misalnya `hand-metal`, `flame`, `smile`, `heart`, `sparkles`). Kontrak `api.php` memakai karakter emoji untuk reaksi, jadi pemetaan emoji ke ikon dilakukan di tampilan saja, kontraknya tidak diubah.
- Ilustrasi besar (robot, buku, otak sirkuit, perisai adab): gambar sendiri dengan SVG sederhana bergaya sama dengan warna palet. Game robot memakai ikon, bukan emoji.

Gerak:
- Transisi slide halus, tombol bereaksi saat disentuh, skor naik dengan animasi hitung, konfeti SVG atau CSS saat juara, kursor kecil berkedip pada judul. Hormati `prefers-reduced-motion`.

Halaman:
- `deck.html`: layar proyektor 1280x720. Sertakan bilah atas tipis dengan logo huruf "N" seperti situs acuan atau teks "Kak Ilyun | Informatika UIM", nomor slide, dan jumlah peserta.
- `index.html`: peserta, mobile-first, tombol A, B, C besar, indikator terkirim, reaksi dengan ikon di bawah.
- `remote.html`: tombol besar dan aman dari salah tekan, tampilkan judul slide saat ini.
- Pertahankan identitas: "Kak Ilyun", "Informatika Universitas Insan Mahardika", foto di slide kenalan (data URI di `deck.html`, jangan hilang), dan QR di slide penutup.

## Batasan
- Jangan ubah kontrak `api.php`, nama aksi, atau struktur data.
- Jangan tambah library atau build step. Tetap file statis dan satu `api.php`.
- Jangan sentuh `config.php` dan `data.php`.

## Selesai bila
1. Semua 25 slide di `deck.html` tidak ada teks terpotong pada 1280x720 dan 1920x1080.
2. Uji Playwright lolos: 8 peserta bergabung, kuis, kata, reaksi, buka jawaban, juara.
3. Tidak ada error konsol, dan tidak ada em dash atau "&" di file.
4. Nol emoji tersisa di tiga file HTML (cek dengan pencarian regex rentang emoji).
5. Beri saya tangkapan layar tiap jenis slide untuk saya cek.
