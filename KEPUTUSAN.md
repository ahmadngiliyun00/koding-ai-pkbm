# Keputusan kerja v1.2

Dicatat selama pengerjaan mandiri (Mas Ilyun tidur). Setiap keputusan penting beserta alasannya.

1. **Arsip db.json.php, bukan db.json di luar folder web.** open_basedir situs `save.ngiliyun.my.id` hanya mengizinkan `/www/wwwroot/save.ngiliyun.my.id/` dan `/tmp/`, jadi PHP tidak bisa menulis di luar folder situs. Dipakai `db.json.php` dengan baris pertama `<?php exit; ?>`. Alamat mentah hanya mengembalikan halaman kosong.
2. **Ukuran huruf deck sedikit di bawah acuan lama.** Spesifikasi 2.2 meminta padding bawah minimal 88 px untuk bilah kontrol. Pada kanvas 1280x720 ruang isi menyusut 58 px, jadi judul slide padat memakai 40 sampai 50 px, isi 24 sampai 30 px, dan pilihan jawaban 32 px (sebelumnya 56, 30, 36). Layar Mas Ilyun adalah monitor biasa, bukan proyektor buram. Slide yang sempat kosong ruangnya tetap memakai ukuran besar.
3. **Kanvas deck mengikuti ukuran jendela.** Kanvas diskalakan dengan k = min(lebar/1280, tinggi/720) dan lebar serta tingginya dibuat sama dengan jendela dibagi k. Header dan latar selalu mengisi seluruh jendela, jadi tidak ada letterbox untuk rasio 16:10.
4. **Pustaka konfeti `canvas-confetti` 1.9.4.** Paket npm hanya berisi `dist/confetti.browser.js` (sudah minifikasi). Disalin ke `vendor/confetti.browser.min.js` bersama lisensi ISC.
5. **Timer server umum.** `slide` membawa `tid` dan `dur`. Perintah `timer` dari remote memulai, menjeda, atau melanjutkan. `timerreset` mengatur ulang. Klien menghitung dari `left` yang dikirim server dan waktu terima sendiri, jadi tidak bergantung pada jam perangkat. Timer kuis tetap memakai `deadlines` lama (perilaku sama, tetap di server).
6. **Kata gabungan.** Normalisasi huruf kecil, spasi, dan tanda baca ujung. Satu pemain maksimal 5 kata berbeda, kata yang sama ditolak dengan pesan "Kata itu sudah kamu kirim". Penyetujuan (+1) tidak dihitung ke batas 5. Daftar penyebut (nama) hanya dikirim ke remote lewat `sync` dengan `names:true`.
7. **Nama blok Scratch hanya bahasa Inggris.** Padanan bahasa Indonesia tidak diverifikasi (Scratch tidak dibuka dari lingkungan ini). Slide menulis bahwa nama blok memakai bahasa Inggris. Tidak ada terjemahan yang dikarang.
8. **Langkah Teachable Machine belum diverifikasi langsung.** Opsi A (webcam) sesuai uji Mas Ilyun. Langkah Upload pada Opsi B ditulis berdasarkan tampilan yang diketahui (tombol Upload di tiap kelas). Periksa sekali sebelum acara.
9. **Tanggal garis waktu.** Hanya mencantumkan hal yang pasti: mesin hitung abad ke-17, komputer elektronik sekitar 1940-an, istilah AI 1956. Machine learning dan AI generatif ditulis tanpa tahun.
10. **Urutan wudhu.** Dipakai Niat, telapak tangan, wajah, tangan sampai siku, usap kepala, kaki. Mas Ilyun yang bertanggung jawab atas isi keagamaan, ada komentar di data slide.
11. **Kuis tambahan.** Ditambah satu kuis "Tebak output" (kt4) sehingga jumlah kuis 14 (v1.1: 13). Tidak ada kuis yang dihapus.
12. **Kuis juara tetap lima soal berurutan** sebagai satu-satunya pengecualian ritme, didahului lebih dari tiga slide materi (g1 sampai g4).
13. **Total durasi 210 menit** dihitung dari properti `dur` setiap slide (diperiksa oleh `tools/ritme-lint.mjs`). Pembagian segmen berbeda dari kerangka (misalnya Koding 49 menit) karena jumlah slide materi.
14. **Tanpa Kartu Jawaban ABC dan PDF kartu misi tanpa kamera** bila waktu tidak cukup (lihat BACA-DULU.md untuk status akhir).
