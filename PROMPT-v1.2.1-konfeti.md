# PROMPT v1.2.1 - Perbaikan konfeti dan slide pembatas bab (cepat)

Jalankan di folder `~/Sites/koding-ai-pkbm`. Ini dua perbaikan kecil di atas v1.2 yang sudah online: konfeti (bagian 1 sampai 7) dan slide pembatas bab (bagian 8). Jangan mengubah hal lain. Kerjakan konfeti lebih dulu, deploy, lalu bab, deploy lagi. Waktu sangat terbatas (Mas Ilyun sudah mau berangkat), targetkan selesai, teruji, dan terdeploy dalam 25 menit. Bekerja mandiri, tanpa bertanya. Catat keputusan di `KEPUTUSAN.md`.

Aturan wajib: buat task list dulu, kerjakan semua, commit tiap tugas selesai (pesan bahasa Indonesia), push ke `ahmadngiliyun00/koding-ai-pkbm`. Tanpa em dash, tanpa tanda dan simbol (tulis kata "dan"), tanpa CDN. Tag cadangan dulu: `git tag v1.2-good` sebelum mengubah apa pun, dan pastikan `rollback.sh` bisa kembali ke tag itu.

## 1. Masalah (hasil uji Mas Ilyun di layar sungguhan)

- Konfeti terlalu kecil sehingga hampir tidak terlihat di layar.
- Terlalu singkat. Ledakan dari bawah selesai cepat, lalu habis.
- Polanya hanya satu kali. Mas Ilyun ingin gantian dan beruntun, "dudududer": kanan, kiri, kanan, kiri, lalu hujan dari atas ke bawah yang lama, lalu penutup besar dari kanan bawah dan kiri bawah.
- Suara tepuk tangan sudah bagus, hanya perlu diselaraskan dengan durasi baru.

## 2. Pusatkan pengaturan konfeti di satu tempat

Buat satu objek konfigurasi di bagian atas skrip (misalnya `CONFETTI_PRESETS` di `deck.html` dan `index.html`, atau satu berkas `vendor/konfeti-preset.js` yang dipakai bersama), dengan komentar bahasa Indonesia untuk tiap nilai, supaya Mas Ilyun bisa mengubah tampilan tanpa membaca logika. Jangan menyebar angka ke banyak tempat.

Pustaka tetap `canvas-confetti` dari `vendor/` (jangan diganti). Gunakan opsinya dengan benar:
- `scalar` (ukuran partikel): ini kunci masalah "terlalu kecil". Hitung dari lebar layar: `scalar = clamp(lebarViewport / 700, 1.8, 3.2)` untuk deck (layar 1920 menghasilkan sekitar 2.7). Di HP peserta pakai `clamp(lebarViewport / 300, 1.2, 1.8)`.
- `ticks` (lama hidup tiap partikel): 350 sampai 500 untuk deck (default pustaka hanya 200), 220 untuk HP.
- `particleCount`: 70 sampai 110 per ledakan di deck, dikurangi sekitar 40 persen di HP agar ringan.
- `startVelocity`: 55 sampai 70 untuk ledakan dari bawah supaya naik tinggi sampai tengah layar. `gravity` 0.8 sampai 1.0, `decay` 0.9, `spread` 55 sampai 75.
- `shapes`: campur `square`, `circle`, dan bila tersedia di versi pustaka yang dipakai, bentuk bintang lewat `confetti.shapeFromPath`. `flat: false` agar ada kesan 3D.
- `colors`: palet merek yang sudah ada ditambah kuning terang `#FACC15` dan merah muda `#EC4899` agar terlihat meriah di latar putih (periksa agar tetap tampak di latar terang, hindari warna pucat).
- Canvas dibuat lewat `confetti.create(canvas, { resize: true, useWorker: true })`, ukuran penuh viewport, `pointer-events: none`, `zIndex` di atas konten, dan tidak menyebabkan lonjakan CPU (cek di laptop 2 core).

## 3. Tiga preset beruntun

Buat fungsi `mainkanKonfeti(nama)` yang menjalankan jadwal berurutan dengan `setTimeout`, dan bisa dibatalkan (`batalkanKonfeti()`). Bila ada pertunjukan yang masih berjalan dan yang baru dipicu, batalkan yang lama agar tidak bertumpuk. Pertunjukan yang berjalan tidak boleh menghalangi interaksi.

**`besar` (papan juara, tombol Meriah, akhir sesi), total sekitar 8 detik**
1. 0,0 sampai 1,6 detik, gantian tiap 250 ms: kanan bawah (`origin x 0.92, y 1.0, angle 120`), kiri bawah (`x 0.08, y 1.0, angle 60`), kanan, kiri, kanan, kiri (total 6 ledakan).
2. 1,6 detik: dua sisi serentak, ledakan besar (particleCount dilipat dua).
3. 2,0 sampai 5,5 detik: hujan dari atas ke bawah. Setiap 90 ms keluarkan 8 sampai 10 partikel dari titik acak di sepanjang atas layar (`origin y -0.05, x acak 0.05 sampai 0.95, angle 90, spread 110, gravity 0.7, startVelocity 25, ticks 500`).
4. 5,5 sampai 7,0 detik: penutup beruntun kanan, kiri, kanan, kiri dengan jeda 180 ms.
5. 7,0 detik: satu ledakan terakhir serentak dari kanan bawah dan kiri bawah, besar.
Suara tepuk tangan (5 sampai 7 detik) dimulai bersamaan dengan langkah 1 dan menyelesaikan peredaan tepat sekitar langkah 5. Bila perlu panjangkan tepuk tangan menjadi 7 sampai 8 detik agar selaras.

**`sedang` (jawaban benar dibuka di deck, misi selesai), sekitar 3 detik**
Gantian kanan bawah, kiri bawah, kanan bawah, kiri bawah tiap 300 ms, lalu hujan singkat dari atas selama 1,2 detik. Suara: "ting" ditambah tepuk tangan pendek 2 sampai 3 detik.

**`kecil` (di HP peserta saat jawabannya benar, naik peringkat), sekitar 2 detik**
Dua ledakan berurutan dari tengah bawah dan satu dari kiri dan kanan layar HP, `scalar` ukuran HP, tanpa suara (suara HP default mati), getaran singkat tetap seperti sebelumnya.

Pemetaan pemicu (pertahankan yang sudah ada di v1.2, hanya ubah preset yang dipanggil): papan juara dan Meriah memakai `besar`, jawaban benar dibuka dan misi selesai memakai `sedang`, peserta memakai `kecil`, dan tepuk tangan bersama memakai `sedang`.

## 4. Uji pemicu dan penyesuaian

- Tambahkan di deck tombol keyboard `K` (memainkan `besar`) dan `Shift+K` (`sedang`) untuk mencoba tanpa menjalankan kuis. Tambahkan di remote, tab Kontrol, tiga tombol kecil "Uji konfeti: kecil, sedang, besar" agar Mas Ilyun bisa mencoba dari HP. Tombol ini hanya menjalankan efek, tidak mengubah skor atau data.
- Tambahkan parameter URL `?konfeti=besar` pada deck dan peserta untuk memicu saat dimuat (berguna untuk pengujian).
- Konfeti tidak boleh menutupi teks lebih dari 8 detik untuk `besar`, 4 detik untuk `sedang`. Setelah selesai, canvas dibersihkan (`reset()`).

## 5. Pengujian dengan Playwright (wajib dan harus Anda lihat sendiri)

1. Muat deck di 1920x1080 dan 1440x900, picu `besar`, ambil tangkapan layar pada detik 0.5, 1.5, 3, 4.5, 6, 7.5, dan 9. Hitung persentase piksel berwarna konfeti pada tiap bingkai (bandingkan dengan latar). Kriteria lulus: pada detik 1.5, 3, dan 4.5 ada partikel yang jelas terlihat, dan pada detik 9 canvas bersih. Ukur ukuran partikel (lebar rata-rata minimal 20 px pada 1920).
2. Pastikan hujan dari atas benar-benar terjadi (ada partikel di sepertiga atas layar pada detik 3) dan ledakan kanan bawah dan kiri bawah terjadi bergantian (periksa sisi kiri dan kanan pada detik 0.3 dan 0.55).
3. Susun hasilnya menjadi lembar kontak `laporan-visual/konfeti-besar.jpg` (bingkai berurutan dengan keterangan waktu) dan satu lagi untuk `sedang`, dan satu untuk HP 390x844 (`kecil`). Periksa gambarnya sendiri. Bila konfeti masih terlihat kecil atau jarang, naikkan `scalar`, `particleCount`, atau `startVelocity` lalu ulangi sampai jelas terlihat.
4. Uji CPU: jalankan `besar` tiga kali beruntun dan pastikan tidak ada error konsol dan tidak menggantung. Uji pemicu ulang saat pertunjukan masih berjalan (tidak bertumpuk).
5. Jalankan ulang uji regresi yang relevan (G5 dan G6 dari TEST-REPORT, `overflow-lint`, dan uji beban singkat) dan catat di `TEST-REPORT.md` bagian v1.2.1.

## 6. Deploy

Gunakan cara deploy yang sama seperti v1.2 (lihat `README-DEPLOY.md` dan `rollback.sh`): cadangkan folder di server, `rsync` dengan pengecualian `config.php`, `data.php`, `db.json.php`, `test-screenshots/`, `laporan-visual/`, berkas `.md`, dan `analysis/`, lalu `php -l` dan smoke test dari internet (halaman 200, `vendor/` konfeti 200, kunci salah ditolak, berkas rahasia tidak bocor). Biarkan sesi dalam keadaan bersih dan jangan mengubah label sesi atau kunci host. Jangan mengosongkan data jika Mas Ilyun sedang memakai sesi acara: periksa dulu bahwa tidak ada sesi aktif berlabel `acara` yang sedang berjalan. Bila ada, tunda deploy dan tulis di `BACA-DULU.md` bahwa perbaikan konfeti menunggu.

## 7. Laporan

Tambahkan bagian pendek di awal `BACA-DULU.md`: apa yang berubah, nilai akhir `scalar`, `ticks`, dan `particleCount` yang dipilih, tempat mengubah pengaturan (nama objek dan berkasnya), cara mencoba (tombol K di deck, tombol Uji di remote), dan tautan ke lembar kontak konfeti.

## 8. Slide pembatas bab dan penanda bagian (usulan Mas Ilyun)

Masalah: saat pemateri berpindah topik (misalnya dari Kecerdasan Artifisial ke Koding, lalu ke Teachable Machine, Scratch, dan keselamatan), siswa bisa bingung karena tidak tahu topik sudah ganti. Solusi: beri tanda yang jelas di awal dan setiap pergantian bagian.

**8.1 Slide agenda (satu slide, setelah A4 Aturan main).** Tampilkan daftar bagian hari ini sebagai langkah bernomor dengan ikon Lucide dan perkiraan jam, misalnya: 1 Kecerdasan Artifisial, 2 Koding, 3 Jeda, 4 Misi 1 Teachable Machine, 5 Misi 2 Scratch, 6 AI dan keselamatan, 7 Kuis juara dan penutup. Ambil daftar dan jam dari data `SLIDES` (jangan ditulis manual) agar selalu cocok dengan isi sebenarnya. Catatan pemateri berisi kalimat pembuka: "Hari ini kita punya beberapa bagian. Kita mulai dari yang pertama."

**8.2 Slide pembatas bab (satu slide sebelum tiap bagian, kecuali Pembuka).** Slide sederhana berlatar terang, tanpa kuis dan tanpa konfeti, isinya:
- Penanda besar "Bagian 2 dari 7", judul bagian dengan ikon besar, satu kalimat "Di bagian ini kita belajar: ...", dan perkiraan durasi.
- Deretan langkah di bawah (stepper) yang menandai bagian sekarang dengan warna aksen, bagian lewat dengan centang, bagian berikutnya abu-abu.
- Animasi masuk halus (geser atau memudar, maksimal 600 ms), hormati `prefers-reduced-motion`.
- Catatan pemateri berisi kalimat peralihan, misalnya: "Tadi kita sudah kenal AI. Sekarang kita pindah ke koding." Untuk bagian Misi dan Jeda, kalimat peralihannya menjelaskan apa yang akan dilakukan.
- Tambahkan properti `type: "bab"` dan `bagian` (nomor dan nama) pada data slide. Slide `bab` berdurasi sekitar 1 menit, ambil waktunya dari bagian di dekatnya agar total tetap 210 menit. Slide `bab` tidak dihitung sebagai materi, kuis, atau poll di `ritme-lint`, dan tidak mengubah aturan ritme (tetap minimal 3 slide materi antara blok kuis, tidak ada tiga kuis berurutan).

**8.3 Penanda bagian yang selalu terlihat.**
- Di header deck, tampilkan chip kecil berisi nama bagian sekarang (misalnya "Bagian 2: Koding") di samping nomor slide. Batang kemajuan di bawah header dibagi menurut bagian (ruas tiap bagian proporsional dengan jumlah slide), ruas bagian sekarang berwarna aksen.
- Di halaman peserta (HP dan laptop), tampilkan nama bagian sekarang kecil di bawah nama peserta, dan saat bagian berganti munculkan banner singkat 3 detik "Sekarang: Koding".
- Di remote, tampilkan bagian sekarang di dekat judul slide, dan tambahkan daftar "Lompat ke bagian" (sentuh untuk loncat ke slide bab bagian itu) di tab Kontrol atau Slide, dengan konfirmasi satu ketukan agar tidak salah sentuh.
- Server: tambahkan `bagian` pada aksi `cur` (slide aktif) supaya remote dan peserta mengetahuinya tanpa menghitung sendiri.

**8.4 Pengujian bagian 8.** Setiap bagian punya tepat satu slide bab, urutan bagian pada agenda sama dengan urutan sebenarnya, chip header berubah tepat di slide pertama tiap bagian, peserta menerima banner pergantian, "Lompat ke bagian" bekerja dan konfirmasi berfungsi, total durasi tetap 210 menit, `ritme-lint` dan `overflow-lint` tetap lulus di 1280x720, 1440x900, dan 1920x1080. Tambahkan tangkapan layar slide agenda, dua contoh slide bab, header dengan chip, banner peserta, dan remote dengan daftar bagian ke `laporan-visual/` (perbarui galeri dan lembar kontak), lalu periksa gambarnya sendiri.

Commit dan push tiap tugas, deploy dengan aturan bagian 6 (cadangkan, rsync, `php -l`, smoke test, dan jangan mengganggu sesi `acara` yang sedang aktif), lalu perbarui `BACA-DULU.md` dengan daftar bagian akhir dan tempat melihat slide bab.
