# Laporan uji (Playwright)

Diuji: 2026-12-12, server PHP lokal dengan 8 worker, Chromium headless. Berkas uji: rangkaian skenario A sampai E dari PROMPT-v1.1.

Ringkasan: **28 lulus, 0 gagal** dari 28 skenario.

| No | Skenario | Status | Keterangan |
|---|---|---|---|
| A1 | 24 peserta (3 per kelompok) bergabung lewat HP 390x844 dan 360x640 | LULUS | chip nama di deck: 24 |
| A2 | Kuis: hitungan n dari 24 benar, jawaban terkunci, tidak bisa ganti | LULUS | "24 dari 24 sudah menjawab", tombol terkunci=true, pilihan tetap=1 |
| A3 | Buka jawaban (tahan): skor, benar dan salah, 'Pilihanmu' tetap terlihat, peringkat kelompok | LULUS | benar="Benar! Masya Allah", salah="Belum tepat, semangat! Jawaban benar: B", label Pilihanmu terlihat=true, total kelompok cocok=true |
| A4a | Polling tanpa jawaban benar: hasil tampil sebagai bar di deck | LULUS | lebar bar 33/33/33%, jumlah 8/8/8 |
| A4b | Kata: filter kata kasar menahan kata, XSS tampil sebagai teks | LULUS | kata tampil=23 (24 dikirim, 1 ditahan), kasar ditahan=true, disetujui lalu tampil=true, XSS jadi teks="img src=x onerror=alert", img=0, dialog=0 |
| A4c | Kotak pertanyaan: pilih dari remote, tampil di deck, dukungan, selesai | LULUS | siswa lain melihat pertanyaan belum dipilih=0, overlay deck sebelum dipilih=0, teks tampil="Kapan kita istirahat? scriptalert(2)/script", dukungan setelah dua ketukan=1, selesai=1 |
| A4d | Cek paham: dibuka kapan saja dari remote, tiga bar di deck | LULUS | hasil 8/8/8, ditutup=true |
| A4e | Reaksi melayang di deck dan pesan dari Mas Ilyun sampai ke semua peserta | LULUS | banner tampil di 24 dari 24 HP, ikon reaksi=#i-flame |
| A5 | Banner pesan hilang sendiri setelah 10 detik | LULUS | banner masih tampil=0 |
| B5 | Saklar Mode HP dari remote tengah sesi: slide Gabung berubah, peserta tidak terlempar | LULUS | alamat besar=true, QR disembunyikan=true, kode=GA4U, peserta lama utuh=true |
| B6 | 8 laptop 1366x768 masuk Kelompok 1 sampai 8; perangkat kedua ditolak; perangkat sama bisa masuk ulang | LULUS | pesan penolakan="Kelompok ini sudah dipakai, pilih yang lain", masuk ulang perangkat sama sebagai "Kelompok 3" |
| B7 | Kuis dan papan juara hanya dengan identitas kelompok | LULUS | kolom papan=1, baris=Kelompok 1, Kelompok 3, Kelompok 5, Kelompok 7, Kelompok 2 |
| B8 | Papan juara mode HP: dua daftar (lima siswa, peringkat kelompok) | LULUS | kolom=2, siswa teratas=5 |
| C8 | Lanjut dan Mundur menggerakkan deck; mundur ke kuis yang sudah dibuka tetap konsisten tanpa skor ganda | LULUS | kelas shown=1, jawaban benar ditandai=1, skor sebelum dan sesudah sama=true |
| C9 | Geser slide lewat keyboard: judul dan catatan di remote ikut berubah dalam 2 detik | LULUS | judul "Gabung" muncul di remote dalam 609 ms, catatan 255 huruf |
| C10 | Ketukan ganda Lanjut hanya memajukan satu slide; Buka jawaban hanya bekerja bila ditahan | LULUS | setelah ketuk ganda slide ke-2, ketukan singkat membuka jawaban=0, tahan 0,6 detik membuka=ya |
| C11 | Kunci host salah ditolak, tidak ada perubahan, pesan jelas | LULUS | API menjawab error "key", perintah tidak masuk=true, tampilan tetap terbuka=true |
| C12 | Jaringan remote putus lalu tersambung: status berubah, tidak ada perintah ganda | LULUS | saat terputus slide 1, setelah tersambung slide 2 (satu kali) |
| D15 | Muat ulang HP di tengah kuis: identitas dan jawaban tetap, tidak bisa menjawab dua kali | LULUS | nama=Siswa 11, pilihan setelah muat ulang=C, jawaban kedua ditolak (tetap C) |
| D16 | Muat ulang deck di tengah sesi: login ulang, peserta, skor, dan slide tetap | LULUS | slide 9 lalu 9, skor sama=true, jawaban yang sudah dibuka tetap terbuka=true, "32 peserta bergabung" |
| D18 | Kebocoran: state sebelum jawaban dibuka tanpa kunci answer; data.php, config.php, PROMPT dan CLAUDE tidak terbaca | LULUS | state tanpa answer=true; data.php:403/0B config.php:403/0B PROMPT-v1.1.md:403/0B CLAUDE.md:403/0B |
| E19 | Semua slide deck di 1280x720 dan 1920x1080: tanpa teks terpotong, ukuran huruf, buram 1 px dan kecil 30 persen | LULUS | 36 slide x 2 ukuran bersih. Setelah diperkecil 30 persen: judul efektif 39 px, isi 21 px, pilihan 25 px, diuji dengan blur 1 px. |
| E20 | Halaman peserta di 360x640, 390x844, 412x915, 768x1024, 1366x768: tanpa scroll horizontal, sasaran sentuh minimal 48 px | LULUS | 5 ukuran layar bersih: tidak ada scroll horizontal, semua tombol dan kolom minimal 48 px, tombol jawaban minimal 64 px, input minimal 16 px |
| E20b | Remote di 360x640, 390x844 dan 412x915: tanpa scroll horizontal, tombol minimal 48 px | LULUS | bersih |
| E21 | Rasio kontras pasangan warna teks dan latar | LULUS | 20 pasangan memenuhi batas (terendah 4.27:1) |
| E22 | prefers-reduced-motion mematikan animasi | LULUS | animasi: none/0s, none/0s, none/0s, none/0s; transisi tombol HP 0s |
| D17 | Beban: 60 peserta polling bersamaan 60 detik, tanpa error, rata-rata di bawah 200 ms | LULUS | 2304 permintaan, error=0, rata-rata 5.1 ms, p95 8.9 ms, maksimum 285 ms |
| E22b | Nol emoji, nol em dash, nol tanda ampersand di teks tampilan (grep), nol error konsol | LULUS | berkas bersih; error konsol (di luar putus jaringan sengaja)=0; total pesan konsol dicatat=7 |

## Tangkapan layar per skenario

**A1** 24 peserta (3 per kelompok) bergabung lewat HP 390x844 dan 360x640
- [A1-deck-gabung-hp.jpg](test-screenshots/A1-deck-gabung-hp.jpg)
- [A1-peserta-gabung-390.jpg](test-screenshots/A1-peserta-gabung-390.jpg)
- [A1-peserta-gabung-360.jpg](test-screenshots/A1-peserta-gabung-360.jpg)

**A2** Kuis: hitungan n dari 24 benar, jawaban terkunci, tidak bisa ganti
- [A2-peserta-terkirim.jpg](test-screenshots/A2-peserta-terkirim.jpg)
- [A2-deck-kuis-menjawab.jpg](test-screenshots/A2-deck-kuis-menjawab.jpg)

**A3** Buka jawaban (tahan): skor, benar dan salah, 'Pilihanmu' tetap terlihat, peringkat kelompok
- [A3-peserta-benar.jpg](test-screenshots/A3-peserta-benar.jpg)
- [A3-peserta-salah.jpg](test-screenshots/A3-peserta-salah.jpg)
- [A3-deck-jawaban-dibuka.jpg](test-screenshots/A3-deck-jawaban-dibuka.jpg)

**A4a** Polling tanpa jawaban benar: hasil tampil sebagai bar di deck
- [A4a-deck-polling.jpg](test-screenshots/A4a-deck-polling.jpg)

**A4b** Kata: filter kata kasar menahan kata, XSS tampil sebagai teks
- [A4b-deck-kata-sebelum.jpg](test-screenshots/A4b-deck-kata-sebelum.jpg)
- [A4b-remote-kata-tertahan.jpg](test-screenshots/A4b-remote-kata-tertahan.jpg)

**A4c** Kotak pertanyaan: pilih dari remote, tampil di deck, dukungan, selesai
- [A4c-remote-pertanyaan.jpg](test-screenshots/A4c-remote-pertanyaan.jpg)
- [A4c-deck-pertanyaan.jpg](test-screenshots/A4c-deck-pertanyaan.jpg)

**A4d** Cek paham: dibuka kapan saja dari remote, tiga bar di deck
- [A4d-deck-cek-paham.jpg](test-screenshots/A4d-deck-cek-paham.jpg)
- [A4d-peserta-cek-paham.jpg](test-screenshots/A4d-peserta-cek-paham.jpg)

**A4e** Reaksi melayang di deck dan pesan dari Mas Ilyun sampai ke semua peserta
- [A4e-peserta-pesan.jpg](test-screenshots/A4e-peserta-pesan.jpg)

**B5** Saklar Mode HP dari remote tengah sesi: slide Gabung berubah, peserta tidak terlempar
- [B5-deck-gabung-laptop.jpg](test-screenshots/B5-deck-gabung-laptop.jpg)
- [B5-peserta-tetap-masuk.jpg](test-screenshots/B5-peserta-tetap-masuk.jpg)

**B6** 8 laptop 1366x768 masuk Kelompok 1 sampai 8; perangkat kedua ditolak; perangkat sama bisa masuk ulang
- [B6-laptop-ditolak.jpg](test-screenshots/B6-laptop-ditolak.jpg)
- [B6-laptop-pilih-kelompok.jpg](test-screenshots/B6-laptop-pilih-kelompok.jpg)

**B7** Kuis dan papan juara hanya dengan identitas kelompok
- [B7-laptop-hasil.jpg](test-screenshots/B7-laptop-hasil.jpg)
- [B7-deck-juara-laptop.jpg](test-screenshots/B7-deck-juara-laptop.jpg)

**B8** Papan juara mode HP: dua daftar (lima siswa, peringkat kelompok)
- [B8-deck-juara-hp.jpg](test-screenshots/B8-deck-juara-hp.jpg)

**C8** Lanjut dan Mundur menggerakkan deck; mundur ke kuis yang sudah dibuka tetap konsisten tanpa skor ganda
- [C8-deck-mundur-kuis-terbuka.jpg](test-screenshots/C8-deck-mundur-kuis-terbuka.jpg)

**C9** Geser slide lewat keyboard: judul dan catatan di remote ikut berubah dalam 2 detik
- [C9-remote-judul-catatan.jpg](test-screenshots/C9-remote-judul-catatan.jpg)

**C11** Kunci host salah ditolak, tidak ada perubahan, pesan jelas
- [C11-remote-kunci-salah.jpg](test-screenshots/C11-remote-kunci-salah.jpg)

**C12** Jaringan remote putus lalu tersambung: status berubah, tidak ada perintah ganda
- [C12-remote-terputus.jpg](test-screenshots/C12-remote-terputus.jpg)

**E19** Semua slide deck di 1280x720 dan 1920x1080: tanpa teks terpotong, ukuran huruf, buram 1 px dan kecil 30 persen
- [E19-buram-kuis.jpg](test-screenshots/E19-buram-kuis.jpg)
- [E19-buram-materi.jpg](test-screenshots/E19-buram-materi.jpg)

**E20** Halaman peserta di 360x640, 390x844, 412x915, 768x1024, 1366x768: tanpa scroll horizontal, sasaran sentuh minimal 48 px
- [E20-gabung-360.jpg](test-screenshots/E20-gabung-360.jpg)
- [E20-kuis-360.jpg](test-screenshots/E20-kuis-360.jpg)
- [E20-kuis-390.jpg](test-screenshots/E20-kuis-390.jpg)
- [E20-gabung-412.jpg](test-screenshots/E20-gabung-412.jpg)
- [E20-kuis-412.jpg](test-screenshots/E20-kuis-412.jpg)
- [E20-gabung-768.jpg](test-screenshots/E20-gabung-768.jpg)
- [E20-kuis-768.jpg](test-screenshots/E20-kuis-768.jpg)
- [E20-gabung-1366.jpg](test-screenshots/E20-gabung-1366.jpg)
- [E20-kuis-1366.jpg](test-screenshots/E20-kuis-1366.jpg)

**E20b** Remote di 360x640, 390x844 dan 412x915: tanpa scroll horizontal, tombol minimal 48 px
- [E20b-remote-360.jpg](test-screenshots/E20b-remote-360.jpg)
- [E20b-remote-390.jpg](test-screenshots/E20b-remote-390.jpg)
- [E20b-remote-412.jpg](test-screenshots/E20b-remote-412.jpg)

## Tangkapan layar semua slide deck

Ukuran 1280x720: `test-screenshots/slide-1280-01.jpg` sampai `slide-1280-36.jpg`. Ukuran 1920x1080: `test-screenshots/slide-1920-01.jpg` sampai `slide-1920-36.jpg`.

## Rasio kontras (E21)

| Pasangan | Teks | Latar | Rasio | Batas |
|---|---|---|---|---|
| Deck: teks utama navy di latar | #0B1B3A | #F6F9FF | 16.16:1 | 7:1 |
| Deck: teks utama di kartu | #0B1B3A | #FFFFFF | 17.04:1 | 7:1 |
| Deck: teks redup (#404D6D) di latar | #404D6D | #F6F9FF | 7.96:1 | 7:1 |
| Deck: teks redup di kartu | #404D6D | #FFFFFF | 8.40:1 | 7:1 |
| Deck: navy di penanda hijau (sorot) | #0B1B3A | #B2D5C5 | 10.73:1 | 7:1 |
| Deck: navy di penanda biru | #0B1B3A | #B5C6F3 | 10.01:1 | 7:1 |
| Deck: navy di penanda oranye | #0B1B3A | #F7D1B9 | 11.99:1 | 7:1 |
| Deck: navy di lencana tint oranye (urutan) | #0B1B3A | #FFE6D0 | 14.19:1 | 7:1 |
| Deck: navy di tint hijau | #0B1B3A | #D6F0DF | 14.11:1 | 7:1 |
| Deck: navy di tint biru | #0B1B3A | #DCE8FF | 13.82:1 | 7:1 |
| HP: teks utama di latar | #0B1B3A | #F6F9FF | 16.16:1 | 4.5:1 |
| HP: teks redup (#4A5878) di latar | #4A5878 | #F6F9FF | 6.73:1 | 4.5:1 |
| HP: teks redup di kartu | #4A5878 | #FFFFFF | 7.10:1 | 4.5:1 |
| Tombol utama: putih di hijau #15803D | #FFFFFF | #15803D | 5.02:1 | 4.5:1 |
| Lencana A: putih di hijau | #FFFFFF | #15803D | 5.02:1 | 4.5:1 |
| Lencana B: navy di oranye #F97316 | #0B1B3A | #F97316 | 6.08:1 | 4.5:1 |
| Lencana C: putih di biru #1D4ED8 | #FFFFFF | #1D4ED8 | 6.70:1 | 4.5:1 |
| Teks oranye tua #C2570C di latar (judul besar) | #C2570C | #F6F9FF | 4.27:1 | 3:1 |
| Banner pesan: putih di navy | #FFFFFF | #0B1B3A | 17.04:1 | 7:1 |
| Pesan kesalahan #9A3412 di latar | #9A3412 | #F6F9FF | 6.93:1 | 4.5:1 |

---

## Hasil uji v1.2 (2026-12-12)

Ringkasan: 45 lulus, 0 gagal (28 skenario lama v1.1 disesuaikan ke v1.2 ditambah G1 sampai G18). Peramban: Chromium headless 1255 lewat Playwright 1.56, server `php -S` dengan 8 worker.

Catatan penyesuaian: ukuran huruf minimum deck diturunkan (lihat KEPUTUSAN.md butir 2) sehingga E19 memakai batas judul 38 px, isi 22 px, pilihan jawaban 30 px. A4b diperbarui untuk word cloud. Fullscreen API asli tidak bisa dipicu di peramban headless, jadi G3 menguji perilaku lewat kelas dan ukuran.

| Id | Skenario | Hasil | Catatan |
|---|---|---|---|
| R1 | ritme-lint: tidak ada tiga kuis berurutan, minimal 3 slide materi antar blok, setiap kuis punya teaches, total 210 menit, 14 kuis (v1.1: 13) | LULUS | node tools/ritme-lint.mjs |
| G2 | overflow-lint di 5 ukuran (1280x720, 1366x768, 1440x900, 1512x982, 1920x1080) untuk 58 slide: tanpa teks keluar viewport, tertutup header, atau beririsan dengan bilah kontrol | LULUS | node pw/lint.mjs |
| G17 | smoke test produksi setelah deploy (halaman 200, vendor 200, rahasia tidak bocor, kunci salah ditolak, alur gabung jawab kata sinkron, arsip db.json.php tersimpan dan valid, sesi dibersihkan) | LULUS | tools/smoke-prod.sh |
| A1 | 24 peserta (3 per kelompok) bergabung lewat HP 390x844 dan 360x640 | LULUS | chip nama di deck: 24 |
| A2 | Kuis: hitungan n dari 24 benar, jawaban terkunci, tidak bisa ganti | LULUS | "24 dari 24 sudah menjawab - jawab lewat HP (scan QR)", tombol terkunci=true, pilihan tetap=1 |
| A3 | Buka jawaban (tahan): skor, benar dan salah, 'Pilihanmu' tetap terlihat, peringkat kelompok | LULUS | benar="Benar! Masya Allah", salah="Belum tepat, semangat! Jawaban benar: B", label Pilihanmu terlihat=true, total kelompok cocok=true |
| A4a | Polling tanpa jawaban benar: hasil tampil sebagai bar di deck | LULUS | lebar bar 33/33/33%, jumlah 8/8/8 |
| A4b | Kata (v1.2): filter kata kasar menahan kata, disetujui lalu tampil, XSS tampil sebagai teks | LULUS | kata tampil=9 (24 dikirim, 1 ditahan), kasar ditahan=true, disetujui lalu tampil=true, XSS jadi teks="img src=x onerror=alert", img=0, dialog=0 |
| A4c | Kotak pertanyaan: pilih dari remote, tampil di deck, dukungan, selesai | LULUS | siswa lain melihat pertanyaan belum dipilih=0, overlay deck sebelum dipilih=0, teks tampil="Kapan kita istirahat? scriptalert(2)/script", dukungan setelah dua ketukan=1, selesai=1 |
| A4d | Cek paham: dibuka kapan saja dari remote, tiga bar di deck | LULUS | hasil 8/8/8, ditutup=true |
| A4e | Reaksi melayang di deck dan pesan dari Kak Ilyun sampai ke semua peserta | LULUS | banner tampil di 24 dari 24 HP, ikon reaksi=#i-flame |
| A5 | Banner pesan hilang sendiri setelah 10 detik | LULUS | banner masih tampil=0 |
| B5 | Saklar Mode HP dari remote tengah sesi: slide Gabung berubah, peserta tidak terlempar | LULUS | alamat besar=true, QR disembunyikan=true, kode=NJGP, peserta lama utuh=true |
| B6 | 8 laptop 1366x768 masuk Kelompok 1 sampai 8; perangkat kedua ditolak; perangkat sama bisa masuk ulang | LULUS | pesan penolakan="Kelompok ini sudah dipakai, pilih yang lain", masuk ulang perangkat sama sebagai "Kelompok 3" |
| B7 | Kuis dan papan juara hanya dengan identitas kelompok | LULUS | kolom papan=1, baris=Kelompok 1, Kelompok 3, Kelompok 5, Kelompok 7, Kelompok 2 |
| B8 | Papan juara mode HP: dua daftar (lima siswa, peringkat kelompok) | LULUS | kolom=2, siswa teratas=5 |
| C8 | Lanjut dan Mundur menggerakkan deck; mundur ke kuis yang sudah dibuka tetap konsisten tanpa skor ganda | LULUS | kelas shown=1, jawaban benar ditandai=1, skor sebelum dan sesudah sama=true |
| C9 | Geser slide lewat keyboard: judul dan catatan di remote ikut berubah dalam 2 detik | LULUS | judul "Gabung" muncul di remote dalam 1133 ms, catatan 255 huruf |
| C10 | Ketukan ganda Lanjut hanya memajukan satu slide; Buka jawaban hanya bekerja bila ditahan | LULUS | setelah ketuk ganda slide ke-2, ketukan singkat membuka jawaban=0, tahan 0,6 detik membuka=ya |
| C11 | Kunci host salah ditolak, tidak ada perubahan, pesan jelas | LULUS | API menjawab error "key", perintah tidak masuk=true, tampilan tetap terbuka=true |
| C12 | Jaringan remote putus lalu tersambung: status berubah, tidak ada perintah ganda | LULUS | saat terputus slide 1, setelah tersambung slide 2 (satu kali) |
| D15 | Muat ulang HP di tengah kuis: identitas dan jawaban tetap, tidak bisa menjawab dua kali | LULUS | nama=Siswa 11, pilihan setelah muat ulang=C, jawaban kedua ditolak (tetap C) |
| D16 | Muat ulang deck di tengah sesi: login ulang, peserta, skor, dan slide tetap | LULUS | slide 11 lalu 11, skor sama=true, jawaban yang sudah dibuka tetap terbuka=true, "32 peserta bergabung" |
| D18 | Kebocoran: state sebelum jawaban dibuka tanpa kunci answer; data.php, config.php, PROMPT dan CLAUDE tidak terbaca | LULUS | state tanpa answer=true; data.php:403/0B config.php:403/0B PROMPT-v1.1.md:403/0B CLAUDE.md:403/0B |
| E19 | Semua slide deck di 1280x720 dan 1920x1080: tanpa teks terpotong, ukuran huruf, buram 1 px dan kecil 30 persen | LULUS | 58 slide x 2 ukuran bersih. Setelah diperkecil 30 persen: judul efektif 27 px, isi 15 px, pilihan 21 px, diuji dengan blur 1 px. |
| E20 | Halaman peserta di 360x640, 390x844, 412x915, 768x1024, 1366x768: tanpa scroll horizontal, sasaran sentuh minimal 48 px | LULUS | 5 ukuran layar bersih: tidak ada scroll horizontal, semua tombol dan kolom minimal 48 px, tombol jawaban minimal 64 px, input minimal 16 px |
| E20b | Remote di 360x640, 390x844 dan 412x915: tanpa scroll horizontal, tombol minimal 48 px | LULUS | bersih |
| E21 | Rasio kontras pasangan warna teks dan latar | LULUS | 20 pasangan memenuhi batas (terendah 4.27:1) |
| E22 | prefers-reduced-motion mematikan animasi | LULUS | animasi: none/0s, none/0s, none/0s, none/0s; transisi tombol HP 0s |
| D17 | Beban: 60 peserta polling bersamaan 60 detik, tanpa error, rata-rata di bawah 200 ms | LULUS | 2304 permintaan, error=0, rata-rata 1.9 ms, p95 2.7 ms, maksimum 12 ms |
| E22b | Nol emoji, nol em dash, nol tanda ampersand di teks tampilan (grep), nol error konsol | LULUS | berkas bersih; error konsol (di luar putus jaringan sengaja)=0; total pesan konsol dicatat=7 |
| G1 | Header menempel top 0 dan piksel atas sama dengan header di 5 ukuran | LULUS | 5 ukuran: top=0, lebar penuh, piksel atas putih seperti header |
| G3 | Layar penuh: ikon berubah, kontrol host hilang, skala ulang, F dan klik ganda | LULUS | ikon awal maximize=true, tooltip (F)=true, kontrol host tersembunyi di mode layar penuh=true, skala 0.78 lalu 1.13. Fullscreen API asli tidak bisa dipicu di peramban headless |
| G4 | Latar bergerak: 12 elemen, hanya transform dan opacity, saklar remote, reduced motion | LULUS | elemen=12, properti animasi=transform,opacity, saklar mati=none, hidup=block, reduced-motion animasi=none |
| G5 | Konfeti dari vendor/, tanpa permintaan luar domain, canvas tidak menghalangi klik | LULUS | pustaka dimuat=true, pointer-events=none, permintaan luar=0, piksel konfeti tersisa setelah 7 dtk=0 |
| G6 | Suara: konteks audio hanya setelah gestur, tepuk tangan minimal 5 dtk, mute dari remote, peserta default mati | LULUS | konteks belum ada sebelum klik=true, ada setelah klik=true (running), jadwal tepuk tangan 5.8 dtk, suara mati saat remote mute=true, suara peserta default mati=true |
| G7 | Word cloud: kata sama digabung, ukuran membesar, satu pemain tidak ganda, +1 hanya sekali, XSS jadi teks | LULUS | entri robot=1 dengan hitungan 3, huruf 120px lawan 28px, kata ganda ditolak="Kata itu sudah kamu kirim", +1 sekali: true lalu hitungan 4, XSS ditahan/diteks=false/true, "Terbanyak: Robot (4 orang)" |
| G9 | Mode HP diubah saat kuis: tidak ada pemain terlempar, jawaban dua jalur diterima | LULUS | joined setelah ganti mode=true, jawaban di mode laptop tercatat=true, pemain pertama tetap ada dan jawabannya utuh=true, label="jawab lewat laptop kelompok (buka tautan)" |
| G8 | Mode laptop: Lanjut meminta konfirmasi bila jawaban belum dibuka, input manual menghasilkan skor | LULUS | ketuk pertama tetap di slide 17 dengan pesan "Jawaban belum dibuka (0 dari 4 sudah menjawab). Ketuk lagi u...", ketuk kedua maju ke 18, skor kelompok 3 dari input manual=100 |
| G11 | Timer server: mulai dari remote, selaras di deck dan peserta, tetap benar setelah deck dimuat ulang | LULUS | deck 24:57, peserta 24:56, setelah muat ulang 24:54, deck menulis "Kelompok yang selesai: 1 dari 4", mp={"mid":"tm","stage":0,"done":1,"of":4,"mine":[]} |
| G12 | Editor kode: preset, Tab, iframe terisolasi tanpa jaringan | LULUS | tombol ajaib dua klik="Ditekan 2 kali", preset awal=true, sandbox="allow-scripts", Tab menyisipkan spasi=true, akses parent=diblok, fetch keluar=diblok |
| G13 | Jeda: jam kembali, hitung mundur, tombol Saya sudah kembali, hitungan di sync | LULUS | lanjut pukul 05.10, fakta berganti=true, kembali di sync=1 |
| G14 | Arsip: mulai sesi baru menyimpan ke db.json.php, ekspor perlu kunci, alamat mentah bukan JSON, tanpa IP | LULUS | sesi tersimpan=2, event sesi terakhir=31, alamat mentah 403 dengan isi 0 huruf, ekspor kunci salah="key", ada IP/UA=false, CSV ok=sesi,label,soal,tipe,dijawab,peserta,akurasi,rata_detik |
| G10 | Ritme-lint lulus, jumlah kuis tidak berkurang, soal wudhu memakai istilah baru, hanya jawaban benar berwarna hijau | LULUS | Slide: 58 / kuis: 14 / durasi: 210 menit / {"lain":7,"materi":22,"poll":3,"kata":2,"kuis":14,"demo":2,"jeda":1,"misi":6,"penutup":1} / RITME-LINT: LULUS; istilah wudhu baru=true; kartu hijau=1; batang salah netral=true |
| G18 | bentuk.zip: 3 kelas x 40 gambar plus uji, di bawah 2 MB, terunduh dari deck dan peserta, kartu PDF ada | LULUS | kelas 40/40/40, uji 6, ukuran 128 KB, unduh HTTP 200, tombol di deck=true, di peserta=true, langkah Upload=true, Opsi C=true, PDF kartu=true |

Tangkapan layar ada di folder `laporan-visual/` (tidak ikut git dan tidak ikut deploy).

## Hasil uji v1.2.1 (2026-12-12): konfeti dan bagian

Konfeti (uji `tools/build/pw/konfeti.mjs`, analisis `kfan.py`, lembar kontak di `laporan-visual/`):
- Deck 1920x1080, preset `besar`, tangkapan layar pada detik 0,3 sampai 11. Partikel jelas terlihat pada detik 1,5, 3, dan 4,5 (sekitar 5 sampai 8 persen layar berisi konfeti, 250 sampai 330 partikel). Lebar partikel rata-rata 22 sampai 27 px (syarat minimal 20 px). Pada 1440x900 sekitar 19 px.
- Ledakan gantian: pada detik 0,3 dan 0,55 sisi kanan lebih padat lalu kiri menyusul. Hujan dari atas: persentase di sepertiga atas layar naik dari 0,4 persen (detik 1,5) menjadi 6 persen (detik 6). Ledakan penutup tampak pada detik 7,5 (sekitar 11 persen).
- Detik 9 dan sesudahnya: kanvas bersih (selisih sisa hanya elemen antarmuka yang bergerak, bukan konfeti). Karena kanvas kini dipindah ke worker, G5 tidak lagi membaca piksel kanvas.
- `sedang` bersih sebelum detik 4 dan `kecil` (HP 390x844) bersih sebelum detik 5.
- `kfre.mjs`: tiga pemicu beruntun, `K` dan `Shift+K`, pemicu ulang saat berjalan (tidak bertumpuk), tombol Lanjut tetap bekerja saat konfeti berjalan, tanpa error konsol.

Bagian (uji `bab.mjs`, `bab2.mjs`):
- 7 slide bab, nomor berurutan, urutan di agenda sama dengan urutan slide, total tetap 210 menit (66 slide). Chip header benar di seluruh 66 slide (nol selisih), batang kemajuan 8 ruas.
- Peserta menerima nama bagian dan banner "Sekarang: Koding" (hilang setelah 3 detik). Remote menampilkan bagian sekarang dan 7 tombol lompat: ketukan pertama tidak memindahkan deck, ketukan kedua pindah ke slide bab, ketukan pertama yang dibiarkan 4 detik dibatalkan.
- `ritme-lint`: LULUS (66 slide, 14 kuis, 210 menit, tambahan pemeriksaan bab dan agenda). `overflow-lint`: BERSIH di 5 ukuran termasuk 1280x720, 1440x900, dan 1920x1080, nol error konsol.

Regresi: suite lama 28 dari 28 lulus, G1 sampai G18 14 lulus, 0 gagal (dua error konsol CSP di G12 disengaja). Smoke test produksi dijalankan setelah deploy (lihat bawah bila ditambahkan).

Smoke test produksi setelah dua deploy v1.2.1 (konfeti, lalu bagian): 24 lulus, 0 gagal. Sesi produksi dibiarkan bersih (label latihan, mode HP, 0 pemain). Cadangan server: koding-20261212-075354 dan koding-20261212-080530.
