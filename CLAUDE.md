# Koding AI PKBM Wina

Presentasi interaktif untuk pelatihan Koding dan Kecerdasan Artifisial, PKBM Wina Kota Cirebon, Sabtu 12 Desember 2026, 08.00-11.30. Peserta: 24 siswa SMP, 8 laptop (1 laptop untuk 3 siswa), proyektor dan internet tersedia. Pemateri: Ahmad Ngiliyun, M.Kom. (dipanggil Kak Ilyun), Informatika Universitas Insan Mahardika.

## Arsitektur (jangan diubah tanpa alasan kuat)
- `index.html`: halaman peserta (dibuka dari QR), polling ke `api.php` tiap 1,5 detik.
- `deck.html`: layar proyektor, satu file, 25 slide 1280x720 yang diskalakan.
- `remote.html`: remote untuk HP pemateri.
- `api.php`: satu file PHP, tanpa database, status disimpan di `data.php` (dengan penjaga `exit`), kunci host di `config.php`.
- Tanpa framework dan tanpa build step. Hanya HTML, CSS, JavaScript murni, dan PHP 8.1+.

## Aturan
- Desain: gelap navy `#0A1633`, aksen hijau `#3FD35A`, biru `#6A94FF`, oranye `#FF9F43`; font Bricolage Grotesque dan Instrument Sans di `fonts/`; tanpa emoji, pakai ikon SVG Lucide.
- Bahasa Indonesia, ramah untuk SMP, bernuansa pondok (Islami, sopan).
- Jangan pakai em dash dan simbol "&" di teks, kode, atau komentar. Pakai "-" dan "dan".
- Semua input peserta harus lewat `textContent`, bukan `innerHTML`.
- Jawaban benar tidak boleh dikirim ke peserta sebelum host membuka jawaban.
- Deploy: folder ini diunggah ke subfolder di `save.ngiliyun.my.id`. Setelah diunggah, hapus zip, jangan ada `config.php` di repo publik.
- Uji dengan Playwright: 8 peserta bergabung, jawab kuis, kirim kata, buka jawaban, tanpa error konsol.
