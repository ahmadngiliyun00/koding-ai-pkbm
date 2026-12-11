# PROMPT v1.1 untuk Claude Code (versi lengkap)

Ini prompt BARU yang menggantikan `PROMPT.md`. Jangan lanjutkan dari `PROMPT.md`. Salin semua isi di bawah garis ke Claude Code, dijalankan di folder `koding-ai-pkbm`.

Konteks waktu: acara Sabtu 12 Desember 2026 pukul 08.00. Kerjakan berurutan sesuai prioritas P0, P1, P2. Kalau waktu habis, P0 dan P1 harus tuntas, P2 boleh dilewati.

---

Baca `CLAUDE.md` dan `api.php` dulu. Buat daftar tugas (task list), kerjakan semuanya, jalankan `git init` bila belum ada repo, lalu commit setiap tugas yang selesai dengan pesan commit berbahasa Indonesia yang jelas. Setelah selesai, perbarui bagian Desain di `CLAUDE.md` agar sesuai tema terang di bawah.

## 0. Gambaran produk

Ini bukan hanya kuis. Ini **presentasi mengajar interaktif**: Kak Ilyun menyampaikan materi lewat slide di proyektor, dan siswa SMP ikut berinteraksi lewat HP atau laptop kelompok mereka (kuis, polling, kata, pertanyaan, dan tanda paham). Peserta: 24 siswa SMP pondok, 8 laptop (satu laptop untuk sekitar 3 siswa), proyektor dan internet tersedia. Belum pasti HP siswa boleh dipakai, jadi harus ada **saklar Mode HP** (bagian 2).

Tiga halaman dan satu API tetap menjadi arsitektur: `deck.html` (proyektor), `index.html` (peserta), `remote.html` (HP Kak Ilyun), `api.php` (satu file PHP, tanpa database, status di `data.php`). Tanpa framework dan tanpa build step.

Alamat produksi: `https://save.ngiliyun.my.id/koding/`. Semua tautan harus relatif supaya tetap jalan di subfolder.

## 1. Prinsip desain: TEMA TERANG dan MOBILE FIRST

**Ubah seluruh tema gelap menjadi tema terang.** Alasannya: proyektor sekolah biasanya kurang terang dan buram, tema gelap jadi sulit terbaca. Tema terang harus tetap terasa satu keluarga dengan ngiliyun.my.id (font, bentuk tombol pil, kartu bersudut membulat, aksen hijau, biru, oranye).

Token warna (definisikan sebagai variabel CSS di `:root`, pakai ulang di tiga halaman):
- Latar halaman `#F6F9FF`, permukaan kartu `#FFFFFF`, garis tepi `#D5DFF0`.
- Teks utama navy `#0B1B3A`, teks redup `#4A5878` (jangan lebih terang dari ini).
- Hijau aksi utama `#15803D` (teks di atasnya putih), biru `#1D4ED8`, oranye `#C2570C` untuk teks dan `#F97316` untuk isian (teks di atas isian oranye memakai navy).
- Jawaban: A hijau, B oranye, C biru. Selain warna, tiap pilihan wajib punya huruf besar A, B, C di lencana, supaya aman bagi siswa buta warna dan proyektor pucat.
- Jawaban benar: ikon centang dan cincin tebal. Jawaban salah: tidak dihapus, hanya diberi tanda silang kecil dan kartu sedikit pudar (tetap terbaca).
- Rasio kontras teks minimal 7:1 di deck dan 4.5:1 di HP. Cek dengan hitungan rasio di tes otomatis.
- Latar boleh memakai tekstur grid sangat halus dan satu blob warna lembut di sudut, tetapi jangan pernah di belakang teks utama sampai mengurangi kontras. Tanpa gradien gelap, tanpa efek glow.
- Font tetap dari `fonts/` (Bricolage Grotesque untuk judul, Instrument Sans untuk isi). Tanpa CDN.
- Ikon: SVG inline gaya garis (Lucide) dengan stroke minimal 2 agar terbaca di proyektor. **Nol emoji** di UI, teks, dan reaksi. Pemetaan emoji ke ikon untuk reaksi di `api.php` tetap dilakukan di tampilan.

Aturan mobile first (berlaku untuk `index.html` dan `remote.html`, dan layout deck harus ikut rapi di layar kecil bila dibuka di HP):
- Tulis CSS mulai dari lebar 360px, lalu tambah `@media (min-width: ...)` untuk layar besar. Uji di 360x640, 390x844 (iPhone 12 Pro), 412x915, dan 768x1024.
- `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`, gunakan `100dvh` bukan `100vh`, dan hormati `env(safe-area-inset-*)`.
- Target sentuh minimal 48x48 CSS px, jarak antar tombol minimal 8px. Tombol jawaban setinggi minimal 64px.
- Semua input teks berukuran font minimal 16px agar iOS Safari tidak memperbesar layar saat fokus.
- Tidak ada elemen yang hanya bisa dipakai dengan hover. Tidak ada scroll horizontal. Tidak ada teks terpotong.
- Gunakan `touch-action: manipulation` agar tidak ada jeda 300 ms dan tidak ada zoom ganda ketuk.
- Tombol memberi umpan balik sentuh instan (perubahan warna atau skala saat `:active`) dan, bila didukung, `navigator.vibrate(15)` dalam `try/catch`.
- Halaman peserta juga harus enak dipakai di laptop (Mode HP nonaktif): di layar lebar, isi dipusatkan dengan lebar maksimum sekitar 720px dan tombol ikut membesar.
- Semua teks bahasa Indonesia, ramah untuk SMP, sopan dan bernuansa pondok (salam, doa singkat, tanpa candaan yang berlebihan).

## 2. Saklar Mode HP (fitur baru, P0)

Kak Ilyun belum tahu apakah siswa boleh memakai HP. Buat saklar **Mode HP: Aktif atau Nonaktif** yang bisa diubah dari remote dan dari layar login deck. Status tersimpan di `data.php` dan ikut terkirim ke semua perangkat lewat polling.

**Mode HP Aktif:**
- Slide Gabung menampilkan QR besar (minimal 320px) dan alamat teks besar. Siswa mengetik nama panggilan lalu memilih kelompok (Kelompok 1 sampai 8). Skor tercatat per siswa dan juga dijumlahkan per kelompok.
- Papan juara menampilkan dua daftar: lima siswa teratas dan peringkat kelompok.

**Mode HP Nonaktif (khusus laptop kelompok):**
- Slide Gabung tidak menampilkan QR sebagai ajakan utama. Tampilkan tulisan besar: "Satu laptop untuk satu kelompok. Buka alamat ini di laptop kelompokmu" beserta alamat teks sangat besar yang bisa dibaca dari belakang kelas (contoh `save.ngiliyun.my.id/koding`) dan kode pendek 4 karakter huruf besar yang dibuat acak saat sesi baru. Sediakan juga tombol salin tautan di remote supaya Kak Ilyun bisa menempelkannya ke grup WhatsApp panitia atau guru.
- Halaman peserta langsung menampilkan pilihan Kelompok 1 sampai 8 saja (tanpa kolom nama bebas). Satu kelompok hanya boleh satu perangkat aktif: bila kelompok sudah dipakai, tampilkan "Kelompok ini sudah dipakai, pilih yang lain" kecuali perangkat yang sama (disimpan di `localStorage`) yang sedang masuk ulang.
- Skor dihitung per kelompok. Papan juara hanya menampilkan kelompok.
- Kuis, polling, kata, dan pertanyaan tetap berfungsi sama, hanya dengan identitas kelompok.

Saat saklar diubah di tengah sesi, peserta yang sudah masuk tidak boleh terlempar atau kehilangan skor. Halaman peserta menyesuaikan tampilannya pada polling berikutnya.

## 3. Interaksi dua arah (P0)

Siswa harus bisa berinteraksi dengan Kak Ilyun, bukan hanya menjawab soal. Tambahkan jenis slide dan aksi berikut. Kontrak aksi lama di `api.php` (join, state, answer, word, react, slide, reveal, sync, cmd, bonus, hide, reset) boleh diperluas, tetapi **tidak boleh dihapus atau diubah artinya**.

1. **Kuis** (sudah ada): jawaban benar tidak dikirim ke peserta sebelum jawaban dibuka. Tambahkan pengatur waktu opsional per soal (10 sampai 60 detik) yang tampil di deck dan HP, dan jawaban terkunci saat waktu habis.
2. **Polling tanpa jawaban benar** (baru): contoh "Siapa yang pernah memakai AI?" dengan 3 pilihan. Hasil tampil sebagai bar yang bergerak di deck. Gunakan aksi `answer` yang sama dengan `answer: null` pada slide bertipe poll.
3. **Kata** (sudah ada): kirim satu sampai dua kata, maksimal 3 kiriman, tampil sebagai chip di deck. Kak Ilyun bisa menyembunyikan chip dengan mengetuknya. Tambahkan filter kata kasar sederhana (daftar kata Indonesia umum, tidak peka huruf besar kecil) yang menahan kata tersebut agar tidak tampil sampai disetujui dari remote.
4. **Kotak pertanyaan** (baru): siswa mengetik pertanyaan (maksimal 140 karakter, maksimal 3 pertanyaan per siswa). Pertanyaan tampil di remote sebagai daftar, dan Kak Ilyun memilih satu untuk ditampilkan besar di deck lalu menandainya "sudah dijawab". Siswa lain bisa memberi dukungan satu kali per pertanyaan (ikon jempol). Moderasi: pertanyaan baru tidak tampil di deck sebelum dipilih dari remote.
5. **Cek paham** (baru): slide atau tombol cepat dengan tiga pilihan "Paham", "Sedikit", "Belum". Hasil tampil sebagai tiga bar. Kak Ilyun bisa membukanya kapan saja dari remote, bukan hanya pada slide tertentu.
6. **Reaksi** (sudah ada): lima ikon, jeda 1,5 detik per peserta, melayang di deck.
7. **Pesan dari Kak Ilyun ke siswa** (baru): dari remote, kirim pesan singkat (maksimal 80 karakter, misalnya "Silakan buka Teachable Machine", "Lima menit lagi") yang muncul sebagai banner di semua halaman peserta selama 10 detik.

Semua teks yang datang dari peserta wajib melewati `clean()` di server dan hanya ditampilkan dengan `textContent`, tidak pernah `innerHTML`.

## 4. Materi ajar (isi deck)

Deck bukan sekadar kuis. Tulis materi penuh dalam bahasa SMP. Tiap slide materi: judul pendek, maksimal 3 poin, satu ilustrasi SVG, dan **catatan pemateri** (lihat bagian 5) berisi 3 sampai 5 kalimat yang bisa dibacakan Kak Ilyun. Urutan dan waktu (08.00 sampai 11.30):

Bagian A, pembuka (08.00 sampai 08.30)
1. Judul: "Petualangan Koding dan Kecerdasan Artifisial", PKBM Wina Kota Cirebon, 12 Desember 2026.
2. Perkenalan: "Assalamu'alaikum. Perkenalkan, nama saya Ahmad Ngiliyun, panggil Kak Ilyun." Foto (data URI yang ada di `deck.html`, jangan hilang), "Dosen Informatika dan AI engineer di Universitas Insan Mahardika", tiga lencana kecil: dosen, pembuat aplikasi, pelatih AI. Catatan pemateri: satu cerita pendek mengapa Kak Ilyun suka koding.
3. Gabung: ikuti bagian 2 (QR atau tautan laptop, jumlah peserta yang sudah masuk muncul sebagai chip nama atau kelompok).
4. Aturan main: jawab lewat perangkat, kerja sama kelompok, salah itu tidak apa-apa, adab: tidak iseng, tidak menulis kata kasar. Tampilkan lencana A hijau, B oranye, C biru.
5. Polling pembuka: "Siapa yang pernah memakai AI (misalnya asisten suara atau filter kamera)?" dengan pilihan "Sering", "Pernah sekali", "Belum pernah".
6. Kata: "Satu kata yang terlintas saat mendengar kata AI".

Bagian B, materi AI (08.30 sampai 09.00)
7. Apa itu AI: komputer yang belajar dari contoh lalu menebak atau membantu. Tiga contoh sehari-hari: rekomendasi video, terjemahan otomatis, pengenal wajah di kamera.
8. Bagaimana AI belajar: tiga langkah bergambar, yaitu data (contoh), latih, tebak. Analogi: seperti santri menghafal contoh soal lalu mengerjakan soal baru.
9. Kuis "AI atau bukan?" 4 soal (kipas angin biasa: bukan AI; kamera HP pengenal wajah: AI; jam dinding: bukan AI; asisten suara: AI).
10. AI bisa salah: contoh "apel merah". Jika AI hanya dilatih foto apel merah, apel hijau bisa dianggap bukan apel. Pesan: contoh yang kurang beragam membuat AI keliru.

Bagian C, materi koding (09.00 sampai 09.40)
11. Apa itu koding dan algoritma: perintah berurutan untuk menyelesaikan masalah. Analogi wudhu atau resep. Interaktif: tampilkan 5 langkah wudhu dalam urutan acak dan minta kelompok menebak urutannya lewat polling.
12. Tiga jurus dasar: urutan, pengulangan, percabangan, masing-masing dengan satu contoh kode semu bahasa Indonesia (misalnya "ULANGI 3 KALI: maju", "JIKA adzan MAKA ke masjid").
13. Game robot: robot mengambil buku, tiga level, dikendalikan dari remote atau dari laptop deck. Sebelum dijalankan, tampilkan polling prediksi "Robot akan sampai ke buku?" (Ya, Tidak, Tabrakan).
14. Kuis tengah 3 soal (algoritma, pengulangan, percabangan).

Bagian D, istirahat (09.40 sampai 09.55)
15. Slide istirahat dengan hitung mundur 15 menit yang besar, doa singkat, dan teks "Kembali tepat waktu ya". Bila timer habis, bunyi pendek dan tulisan berubah menjadi "Yuk kembali".

Bagian E, praktik laptop kelompok (09.55 sampai 10.50)
16. Misi 1: Teachable Machine. Lima langkah bernomor (pilih Standard image model, buat tiga kelas Batu Gunting Kertas, rekam contoh, Train Model, uji), tombol buka tautan, hitung mundur 25 menit. Catatan: foto tangan saja, jangan wajah.
17. Refleksi Misi 1: kata dan polling "AI kelompokmu paling sering salah pada gerakan apa?" dan pertanyaan "Kenapa AI bisa salah?".
18. Misi 2: Scratch. Lima langkah bernomor dengan blok when green flag clicked, forever, move 10 steps, if on edge bounce, say, hitung mundur 20 menit. Tantangan tambahan untuk kelompok yang cepat.

Bagian F, penutup (10.50 sampai 11.30)
19. Kotak pertanyaan untuk Kak Ilyun (bagian 3 nomor 4).
20. Adab memakai AI: jaga rahasia (nama lengkap, alamat, foto, kata sandi), AI bisa salah dan harus dicek, tanya ustadz atau orang tua, tetap belajar dengan usaha sendiri.
21. Cek paham (bagian 3 nomor 5).
22. Kuis juara 5 soal.
23. Kata kesan: "Satu kata untuk kegiatan hari ini".
24. Juara: papan skor (bagian 2), konfeti singkat di belakang konten.
25. Penutup: "Terima kasih. Jazakumullah khairan", QR ke `https://ngiliyun.my.id` (dibuat saat runtime dengan library QR yang sudah ada di `deck.html`), nama, dan tautan.

Pertahankan kemampuan menambah atau memindahkan slide dengan mudah: definisikan slide sebagai data (array objek: `type`, `title`, `notes`, `options`, `answer`, `seconds`) lalu render dari data, bukan HTML yang ditulis satu per satu, supaya Kak Ilyun bisa mengedit materi tanpa merusak tata letak.

## 5. Remote HP Kak Ilyun (P0)

`remote.html` dibuka di iPhone 12 Pro (Safari) dan harus selalu **sinkron** dengan deck. Tambahkan aksi `cur` (dipublikasikan oleh deck setiap kali slide berubah): berisi indeks slide, total, judul, tipe, catatan pemateri, dan status Mode HP. Remote membacanya lewat `sync`, sehingga judul slide dan catatan di remote tidak pernah meleset, termasuk saat slide digeser lewat keyboard laptop.

Tata letak remote (satu tangan, jempol):
- Bilah atas: status koneksi (titik hijau "Tersambung", merah "Terputus, mencoba lagi"), nomor slide "7 dari 25", jumlah peserta.
- Kartu slide saat ini: judul, jenis slide, dan **catatan pemateri** yang bisa dibaca (huruf minimal 18px, bisa digulir).
- Zona bawah (selalu terlihat, `position: sticky`): tombol **Mundur** dan **Lanjut** besar (tinggi minimal 72px, Lanjut lebih lebar). Tombol tidak merespons ketukan ganda dalam 400 ms.
- Aksi cepat: Buka jawaban (tahan 0,6 detik, ada indikator progres lingkaran), Timer mulai dan henti, Meriah, Cek paham, Kirim pesan ke siswa, Kunci jawaban peserta.
- Saklar **Mode HP** besar dengan label jelas dan konfirmasi satu ketukan.
- Tab kecil di bawah: Kontrol, Pertanyaan (daftar pertanyaan masuk dengan tombol Tampilkan dan Selesai, serta penghitung yang belum dilihat), Peserta (daftar nama dan skor, tombol bonus +10), Game robot (panah dan jalankan).
- Kunci host: tersimpan di `sessionStorage`, bisa disembunyikan, dan halaman menampilkan "Kunci salah" yang jelas tanpa menutup tampilan.
- Layar tidak boleh mati saat remote terbuka: gunakan `navigator.wakeLock.request('screen')` dalam `try/catch`, dan sambungkan ulang saat halaman kembali terlihat (`visibilitychange`).
- Ketahanan jaringan: bila permintaan gagal, tampilkan status terputus, coba lagi dengan jeda yang naik bertahap, dan jangan mengirim ulang perintah Lanjut yang sudah terkirim (gunakan id perintah unik).
- Pintasan keyboard di deck tetap ada (panah, spasi, Enter), dan layar penuh dengan tombol F.

## 6. Halaman peserta (`index.html`) (P0)

- Alur: layar Gabung, lalu layar menunggu, lalu layar interaksi sesuai jenis slide, lalu hasil.
- Layar menunggu menampilkan kalimat ramah dan jumlah peserta, bukan layar kosong.
- Kuis: soal di atas, tiga tombol jawaban besar bertuliskan huruf, isi, dan ikon. Setelah menjawab: "Jawaban terkirim" dan pilihan peserta **tetap diberi label "Pilihanmu"** dan tidak diredupkan sampai tak terbaca. Setelah jawaban dibuka: tampilkan benar atau salah dengan ikon dan kalimat penyemangat, serta jawaban benar ditandai jelas.
- Peserta tidak bisa mengganti jawaban setelah mengirim. Bila koneksi putus saat mengirim, jawaban dicoba kirim ulang otomatis dan tidak dobel.
- Poll, kata, kotak pertanyaan, cek paham, dan reaksi: tiap jenis punya tampilan sendiri yang sederhana. Reaksi berada di bilah bawah tetap, dengan jeda 1,5 detik.
- Banner pesan dari Kak Ilyun muncul di atas selama 10 detik.
- Skor dan peringkat kecil di bilah atas ("Kelompok 3, 128 poin").
- Bila pengatur waktu soal berjalan, tampilkan bar waktu yang menyusut.
- Jaga ringan: tidak ada library tambahan, polling 1,5 detik saat aktif dan 4 detik saat halaman tersembunyi (`document.hidden`), dengan penurunan beban server (delapan sampai enam puluh peserta).

## 7. Perbaikan dari tinjauan sebelumnya (P0)

1. Slide kuis di deck: teks soal dan pilihan dibesarkan (pilihan minimal 36px), blok dipusatkan secara vertikal, tidak ada ruang kosong besar di bawah.
2. Konfeti tidak boleh menutupi teks atau QR: letakkan di belakang konten dan hentikan setelah 3 detik. Hormati `prefers-reduced-motion`.
3. Pilihan peserta yang salah tidak boleh hilang setelah jawaban dibuka (lihat bagian 6).
4. Remote tidak boleh meleset dari slide aktif (lihat bagian 5, aksi `cur`).
5. Slide kata dan pertanyaan yang masih kosong harus punya petunjuk besar: "Kirim lewat HP atau laptop kelompokmu".

## 8. Keamanan dan ketahanan (P0)

- Semua aksi host (`slide`, `reveal`, `sync`, `cmd`, `bonus`, `hide`, `reset`, dan aksi baru: `cur`, `mode`, `msg`, `pick`, `approve`) wajib memeriksa `HOST_KEY` dengan `hash_equals`. Aksi peserta baru (`ask`, `upvote`, `pulse`) wajib memeriksa `pid` yang sah.
- Jawaban benar tidak boleh bocor lewat respons `state` sebelum dibuka. Tambahkan tes otomatis untuk ini.
- Batasi ukuran badan permintaan, panjang teks, dan jumlah kiriman per peserta. Tolak karakter kontrol dan tanda `<` dan `>`.
- Penyimpanan tetap `data.php` dengan penjaga `exit` dan `flock`. Pastikan `data.php` dan `config.php` tidak bisa dibaca lewat HTTP (tes: akses langsung mengembalikan kosong). Tambahkan `.htaccess` yang menolak akses ke `data.php`, `config.php`, `CLAUDE.md`, dan `PROMPT*.md`, serta menonaktifkan listing direktori. Sediakan `.htaccess` yang aman untuk OpenLiteSpeed (CyberPanel) dan catat di `CLAUDE.md` bila server tidak membaca `.htaccess`.
- `config.php` tidak boleh ikut commit. Sediakan `config.example.php` dan jangan menampilkan kunci host di layar proyektor.
- Pastikan data lama dari sesi latihan bisa dihapus dengan tombol "Mulai sesi baru" (mengosongkan peserta, skor, kata, pertanyaan, dan membuat kode sesi baru).
- Header keamanan dasar di `api.php`: `X-Content-Type-Options`, `Referrer-Policy`, dan `Cache-Control: no-store`.

## 9. Skenario uji yang WAJIB dijalankan sendiri (Playwright)

Jalankan server PHP lokal dengan banyak worker. Gunakan konteks peramban terpisah untuk tiap peserta. Catat hasil tiap skenario di `TEST-REPORT.md` dengan status lulus atau gagal dan tangkapan layar.

A. Mode HP Aktif
1. 24 peserta (3 per kelompok) bergabung lewat HP berukuran 390x844 dan 360x640, memilih nama dan kelompok. Semua tampil di deck.
2. Kuis: semua menjawab, hitungan "n dari 24" benar, jawaban terkunci setelah kirim, tidak bisa mengganti jawaban.
3. Buka jawaban: skor masuk, benar dan salah tampil benar di HP, label "Pilihanmu" tetap terlihat, peringkat kelompok benar.
4. Poll, kata, kotak pertanyaan (pilih dan tampilkan dari remote), cek paham, reaksi, dan pesan dari Kak Ilyun semuanya sampai ke perangkat yang tepat.

B. Mode HP Nonaktif
5. Ubah saklar dari remote tengah sesi: slide Gabung berubah menjadi tautan dan kode laptop, peserta yang sudah masuk tidak terlempar dan skornya utuh.
6. 8 laptop (viewport 1366x768) masuk sebagai Kelompok 1 sampai 8. Perangkat kedua yang mencoba Kelompok 3 ditolak dengan pesan ramah. Perangkat yang sama bisa masuk ulang.
7. Kuis dan semua interaksi berjalan hanya dengan identitas kelompok, papan juara hanya menampilkan kelompok.

C. Remote
8. Lanjut dan Mundur dari remote menggerakkan deck dengan benar, termasuk **mundur kembali ke slide kuis yang sudah dibuka jawabannya** (tampilan harus kembali konsisten, tidak ada skor ganda, dan jawaban yang sudah dibuka tetap terbuka).
9. Geser slide lewat keyboard di laptop: judul dan catatan di remote ikut berubah dalam 2 detik.
10. Ketukan ganda cepat pada Lanjut hanya memajukan satu slide. Tombol Buka jawaban hanya bekerja bila ditahan.
11. Kunci host salah: ditolak, tidak ada perubahan, pesan jelas.
12. Putuskan jaringan remote (mode offline di Playwright) lalu sambungkan: status berubah terputus lalu tersambung, tidak ada perintah ganda.

D. Dua arah dan ketahanan
13. Pertanyaan peserta muncul di remote, dipilih, tampil di deck, ditandai selesai. Pertanyaan yang belum dipilih tidak pernah tampil di deck.
14. Kata kasar tertahan sampai disetujui. Teks `<img src=x onerror=alert(1)>` yang dikirim peserta tampil sebagai teks biasa dan tidak dieksekusi.
15. Muat ulang halaman peserta di tengah kuis: identitas dan jawaban tetap, tidak bisa menjawab dua kali.
16. Muat ulang deck di tengah sesi: login ulang, peserta dan skor tetap, slide yang sama.
17. Beban: 60 peserta polling bersamaan selama 60 detik, tanpa error, waktu respons rata-rata di bawah 200 ms.
18. Kebocoran: respons `state` sebelum jawaban dibuka tidak memuat kunci `answer`. Akses langsung ke `data.php`, `config.php`, dan `PROMPT-v1.1.md` tidak mengembalikan isi.

E. Tampilan
19. Tangkapan layar semua slide deck di 1280x720 dan 1920x1080 tanpa teks terpotong. Teks utama minimal 56 px untuk judul dan 30 px untuk isi, tetap terbaca bila layar dikecilkan 30 persen dan diburamkan 1 piksel (simulasi proyektor buram).
20. Tangkapan layar halaman peserta di 360x640, 390x844, 412x915, 768x1024, dan 1366x768, tanpa scroll horizontal, tombol minimal 48 px.
21. Rasio kontras dihitung otomatis untuk pasangan warna teks dan latar utama. Semua memenuhi batas di bagian 1.
22. Nol emoji, nol em dash, nol tanda "&" di teks tampilan (`grep` bersih), nol error konsol, dan `prefers-reduced-motion` mematikan animasi.

## 10. Batasan

- Tanpa framework, tanpa build step, tanpa library baru selain yang sudah tertanam. Ikon dan ilustrasi SVG ditanam langsung.
- Jangan memakai CDN. Semuanya harus jalan dengan satu server PHP dan file statis.
- Jangan menaruh `config.php` dan `data.php` di commit.
- Bahasa: Indonesia. Dilarang em dash dan simbol "&" di teks, kode, dan komentar. Pakai "-" dan "dan".

## 11. Selesai bila

1. Semua skenario di bagian 9 lulus dan terdokumentasi di `TEST-REPORT.md` dengan tangkapan layar.
2. Tema terang konsisten di tiga halaman dan kontras terpenuhi.
3. Saklar Mode HP bekerja di kedua arah tanpa menghilangkan peserta atau skor.
4. Remote selalu sinkron dengan deck, termasuk saat mundur.
5. Folder siap diunggah: ada `config.example.php`, `.htaccess`, `README-DEPLOY.md` berisi langkah unggah ke `save.ngiliyun.my.id/koding/` (CyberPanel, PHP 8.1 ke atas, izin tulis folder), dan daftar periksa 10 menit sebelum acara.
6. Laporkan di akhir: yang selesai, yang belum, risiko yang tersisa, dan tangkapan layar tiap jenis slide, halaman peserta, dan remote.
