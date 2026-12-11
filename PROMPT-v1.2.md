# PROMPT v1.2 - Penyempurnaan Presentasi Interaktif "Koding dan Kecerdasan Artifisial"

Salin seluruh isi file ini ke Claude Code, dijalankan di folder `~/Sites/koding-ai-pkbm`.
Ini lanjutan dari v1.1 (jangan dikerjakan ulang dari nol). Semua yang sudah lulus di `TEST-REPORT.md` harus tetap lulus.

---

## 0. Konteks dan aturan kerja

Pemateri bernama Mas Ilyun (Ahmad Ngiliyun, M.Kom., dosen Informatika UIM). Acara: Sabtu 12 Desember 2026, 08.00 sampai 11.30 WIB, PKBM Wina Kota Cirebon. Peserta: 24 siswa SMP (anak pondok), 8 laptop (1 laptop untuk sekitar 3 siswa), proyektor dan internet ada. HP siswa mungkin boleh, mungkin tidak (ada saklar Mode HP).

Aplikasi sudah online di `https://save.ngiliyun.my.id/koding/` (VPS `raptor-vps`, nginx lewat aaPanel, PHP). Mas Ilyun sudah mencobanya langsung dari laptop (monitor eksternal) dan HP, dan menemukan banyak hal yang harus diperbaiki. Semua temuannya ada di bagian 1 dan dirinci di bagian 2.

Waktu sangat sempit dan Mas Ilyun sedang tidur. Cek jam dengan `date` di awal kerja. Mas Ilyun bangun pukul 07.00 dan berangkat pukul 08.00 (acara mulai 08.00 WIB), jadi semuanya harus sudah terdeploy dan teruji **sebelum pukul 06.00 WIB**. Karena tidak ada yang bisa ditanya:

- **Kerja mandiri.** Jangan mengajukan pertanyaan. Ambil keputusan yang paling masuk akal, catat setiap keputusan penting beserta alasannya di `KEPUTUSAN.md`, dan lanjutkan.
- **Jam beku kode: 06.00 WIB.** Setelah itu hanya perbaikan bug fatal.
- Kerjakan berurutan menurut prioritas P0, P1, P2 (bagian 5). Jangan mulai P1 sebelum P0 selesai, teruji, dan terdeploy.
- Deploy bertahap: deploy pertama setelah P0 lulus uji, deploy kedua (akhir) setelah P1 dan P2 yang sempat.
- Bila waktu hampir habis, potong P2 dulu, lalu P1. Jangan pernah merusak P0.
- Mas Ilyun tidak akan mencoba ulang slide satu per satu. Karena itu hasil visual harus bisa ditinjau dari gambar saja (bagian 2.14, wajib).

Aturan kerja wajib:

1. Buat task list dulu (TaskCreate) berisi semua tugas di bagian 2 sampai 4, urut prioritas. Kerjakan semuanya, tandai selesai satu per satu.
2. **Commit setiap tugas selesai** dengan pesan bahasa Indonesia yang jelas, lalu push. Commit dan push diizinkan.
3. Sebelum mengubah apa pun: `git tag v1.1-good` pada keadaan sekarang (yang sudah online dan berfungsi). Buat skrip `rollback.sh` yang mengembalikan server ke tag itu. Bila deploy gagal, rollback dulu, baru cari sebabnya.
4. Aturan gaya yang tetap berlaku: tema terang, tanpa emoji (pengecualian di bagian 2.9), tanpa em dash (gunakan tanda hubung biasa), tanpa tanda "dan" simbol (tulis kata "dan"), tanpa CDN atau sumber luar saat acara berjalan (semua pustaka disalin ke folder `vendor/`), semua teks tampilan berbahasa Indonesia.
5. Jangan menyentuh proyek lain di server yang sama (`cc`, `ihk`, `menprosi`, dan lainnya).
6. Jangan menampilkan atau mengubah kunci host yang ada di `config.php` server. Jangan memasukkannya ke git atau ke berkas prompt apa pun.
7. Setiap perubahan tampilan harus diuji dengan Playwright memakai tangkapan layar yang Anda periksa sendiri, bukan hanya lulus tanpa error.

---

## 1. Temuan Mas Ilyun dari uji langsung (daftar masalah)

T1. Seluruh sebutan "Kak Ilyun" harus diganti menjadi "Mas Ilyun" (judul halaman, header deck, remote, peserta, README, CLAUDE.md, catatan pemateri).
T2. Top bar deck tidak menempel ke tepi atas jendela. Ada pita tipis berwarna biru keabuan di atasnya sehingga terlihat janggal.
T3. Belum ada tombol layar penuh. Mas Ilyun ingin tombol ikon (perbesar) di pojok bawah, seperti pemutar video, supaya yang tampil hanya slide.
T4. Tombol host (Timer, Buka jawaban) di pojok kanan bawah deck menutupi teks, misalnya kalimat "Urutan yang benar membuat hasilnya benar" tertutup.
T5. Latar putih berkotak sudah bagus tetapi terlalu polos, hanya satu warna, kurang hidup. Minta latar yang pelan bergerak (gelembung, ikon berkilau) dan sedikit lebih berwarna, tanpa mengganggu keterbacaan di proyektor buram.
T6. Konfeti terlalu kasar. Minta konfeti yang bagus memakai pustaka JS konfeti umum, ditambah suara tepuk tangan yang agak panjang (bukan 1 detik), dan di sisi peserta juga harus ada perayaan.
T7. Slide "Satu kata tentang AI": kata yang sama diketik dua kali tampil dobel. Seharusnya digabung menjadi word cloud (makin banyak yang menyebut makin besar, atau ada angka). Sisi peserta harus menampilkan daftar kata yang sudah ia kirim, supaya tidak mengulang.
T8. Slide "Apa itu Kecerdasan Artifisial": teks "Rekomendasi video" melebihi batas kartu. Tata ulang, jangan asal tempel.
T9. Soal "Urutan wudhu yang benar" ambigu. Pilihan kata "tangan", "wajah", "kepala" kurang spesifik sehingga siswa menjawab benar menurut tafsirnya tetapi dinilai salah. Perjelas istilahnya (bagian 2.6). Tampilan hasil juga membingungkan: batang suara jawaban salah berwarna hijau.
T10. Mode HP dimatikan saat kuis, lalu klik Lanjut, malah langsung loncat ke kuis berikutnya. Mas Ilyun bertanya: kalau HP nonaktif dan 1 laptop 1 kelompok, apakah kuis tetap bisa dijawab? Jawabannya harus jelas dan benar (bagian 2.8).
T11. Kuis sudah bagus dan jumlahnya cukup, jangan dikurangi. Yang kurang adalah materi: sekarang pemateri hanya sempat menjelaskan 1 sampai 3 slide lalu langsung kuis. Mas Ilyun ingin lebih banyak materi (sekitar 3 sampai 4 slide penjelasan) sebelum tiap kuis, dan kuis datang bertahap (satu atau paling banyak dua kuis berurutan, tidak pernah tiga). Materi ngoding juga hampir tidak ada padahal undangannya "pelatihan koding". Lihat bagian 2.7.
T12. Istirahat 15 menit pada slide 21 dikhawatirkan membuat siswa bubar dan tidak kembali. Desain slide istirahat juga terasa kosong.
T13. Misi 1 (Teachable Machine) dan semua misi harus muncul juga di sisi peserta: tombol buka tautan (tab baru), langkah-langkah, dan timer yang ikut berjalan saat Mas Ilyun menekan mulai.
T14. Misi 2 (Scratch): tulisan "when green flag clicked" sebaiknya diberi ikon bendera hijau seperti di Scratch. Langkah-langkahnya terlalu sulit bagi pemula: tidak tahu harus ke warna blok apa, kategori mana, "move 10 steps" itu di mana. Tantangan 5 (ganti latar dan tambah tokoh) tidak ada bekalnya.
T15. Reaksi emoji di bawah layar peserta (metal, api, senyum, hati, kilau): Mas Ilyun bingung di mana tepuk tangan dan khawatir suaranya berisik bila banyak yang menekan.
T16. Soal "Kuis juara 4/5" menanyakan kata sandi, padahal tidak ada materinya. Tambahkan materi atau hapus soalnya.
T17. Hasil sesi harus tersimpan permanen sebagai berkas JSON (tanpa database), bisa dianalisis untuk performa dan bahan konten LinkedIn, termasuk isi umpan balik dan pertanyaan siswa.
T18. Kata dan pertanyaan, serta kotak pertanyaan: sudah bagus, jangan dirusak.

---

## 2. Spesifikasi perbaikan

### 2.1 (P0) Ganti nama menjadi Mas Ilyun
Ganti di semua berkas. Setelah selesai jalankan `grep -ril "Kak Ilyun" .` (abaikan berkas `PROMPT*.md`) dan hasilnya harus kosong. Judul tab: "Ikut Kuis - Mas Ilyun", "Remote Mas Ilyun", "Petualangan Koding dan AI - Mas Ilyun".

### 2.2 (P0) Tata letak deck, top bar, dan layar penuh
- Header deck harus menempel di tepi atas viewport (`top: 0`, tidak ada celah). Periksa dengan `getBoundingClientRect().top === 0` dan dengan memeriksa warna piksel baris paling atas tangkapan layar (harus sama dengan warna header, bukan pita biru keabuan).
- Penyebab kemungkinan: panggung 1280 kali 720 diskalakan dan menyisakan area letterbox berwarna lain, atau ada margin body. Perbaiki dengan menjadikan header dan latar mengisi seluruh viewport (lebar dan tinggi penuh, `100dvh`). Hanya isi slide yang diskalakan dan diletakkan di tengah. Warna latar di luar isi slide harus sama dengan latar slide agar letterbox tidak terlihat.
- Layar Mas Ilyun adalah laptop dengan rasio sekitar 16 banding 10, jadi uji juga di 1440 kali 900 dan 1512 kali 982, bukan hanya 16 banding 9.
- Tombol layar penuh: ikon `maximize` (Lucide, stroke 2) di pojok kanan bawah, ukuran sentuh 48 px, tooltip "Layar penuh (F)". Juga aktif lewat tombol keyboard `F` dan klik ganda pada slide. Gunakan Fullscreen API dengan awalan webkit sebagai cadangan. Saat berubah mode, panggil ulang perhitungan skala. Saat layar penuh: sembunyikan kursor setelah 3 detik tidak bergerak, sembunyikan kontrol host, ikon berubah menjadi `minimize`. Browser tidak mengizinkan layar penuh dipicu dari remote (harus dari gestur pada laptop proyektor), jadi remote tidak perlu tombol itu. Tampilkan petunjuk kecil "Tekan F untuk layar penuh" selama 5 detik saat deck pertama dibuka.
- Kontrol host (Timer, Buka jawaban, dan sejenisnya) tidak boleh menutupi konten. Letakkan di bilah bawah khusus yang tingginya dicadangkan (padding bawah isi slide minimal 88 px) dan disembunyikan otomatis setelah 3 detik tanpa gerakan mouse. Tambahkan uji bahwa kotak kontrol tidak beririsan dengan elemen teks mana pun di semua slide.
- Perbaiki masalah overflow secara menyeluruh: jangan hanya slide 7. Semua kartu dan judul harus memakai `min-width: 0`, `overflow-wrap: anywhere`, ukuran huruf `clamp()`, dan grid yang tidak membuat kolom sempit. Slide "Apa itu Kecerdasan Artifisial" ditata ulang: ilustrasi otak lebih kecil di kiri atas atau di atas, tiga kartu lebar sama dalam satu baris dengan judul kartu satu atau dua baris dan ukuran huruf cukup kecil agar "Rekomendasi video" muat. Tambahkan skrip uji `overflow-lint` yang untuk setiap slide dan setiap ukuran viewport (1280x720, 1366x768, 1440x900, 1512x982, 1920x1080) memeriksa bahwa tidak ada elemen yang `scrollWidth` lebih besar dari `clientWidth` dan tidak ada kotak elemen yang keluar dari induk atau dari viewport.

### 2.3 (P1) Latar belakang hidup, tetap terang
- Pertahankan dasar terang `#F6F9FF` dengan kotak halus. Tambahkan gradasi mesh lembut dengan tiga warna merek (hijau, biru, oranye) pada opasitas sangat rendah di sudut-sudut, dan 10 sampai 14 elemen mengambang pelan: gelembung berwarna, dan ikon Lucide (sparkles, braces, cpu, zap, bot, code) dengan opasitas 8 sampai 14 persen, bergerak lambat (durasi 18 sampai 40 detik), hanya memakai `transform` dan `opacity` (tanpa canvas berat).
- Tidak boleh mengurangi kontras teks. Elemen berada di belakang konten, tidak interaktif, dan tidak menumpuk di area teks utama dengan kontras kuat. Proyektor buram: jangan memakai warna pucat pada elemen penting.
- Hormati `prefers-reduced-motion` (animasi mati). Hentikan animasi saat tab tersembunyi. Sediakan saklar "Latar bergerak" di remote (default hidup) yang disimpan di state server.
- Halaman peserta memakai versi ringan (maksimal 6 elemen) atau statis.

### 2.4 (P0) Konfeti dan suara
- Pakai pustaka umum `canvas-confetti` (lisensi ISC). Unduh lewat npm saat pengembangan (`npm pack canvas-confetti`), salin hanya berkas `dist/confetti.browser.min.js` beserta berkas lisensinya ke `vendor/`, dan muat dari situ. Jangan memakai CDN. Hapus konfeti buatan sendiri yang lama.
- Konfeti memakai warna merek, canvas `pointer-events: none`, `disableForReducedMotion: true`, dan dengan `zIndex` di atas konten. Pola: ledakan dari dua sisi bawah, lalu hujan 3 detik untuk momen besar. Ukuran partikel dan jumlah disesuaikan agar tidak menutupi teks lama-lama (selesai dalam maksimal 6 detik).
- Konfeti di deck: saat jawaban benar dibuka (ringan), saat papan juara tampil (besar), saat misi selesai, dan saat tombol Meriah di remote ditekan.
- Konfeti di peserta: saat jawabannya benar setelah dibuka (ledakan kecil di sekitar skor), saat naik peringkat, saat kelompoknya masuk tiga besar, dan saat menyelesaikan misi.
- Suara: buat dengan Web Audio API (tanpa berkas audio luar). Tepuk tangan penonton sintetis berdurasi 5 sampai 7 detik (derau yang disaring dengan banyak ledakan acak, naik lalu mereda), sorak pendek, dan bunyi "ting" lembut untuk jawaban benar. Browser memblokir suara tanpa gestur, jadi sediakan tombol "Aktifkan suara" di deck (ikon `volume-2`), dan setelah aktif status disimpan. Saklar "Suara" di remote mengirim perintah mute atau unmute (jika suara sudah diaktifkan di deck). Volume default sedang, tidak mengagetkan.
- Di HP peserta suara default mati (kelas bisa berisik). Getaran singkat (`navigator.vibrate`) boleh untuk jawaban terkirim dan benar.

### 2.5 (P0) Satu kata dan word cloud
Berlaku untuk semua slide bertipe kata (satu kata tentang AI, kenapa AI bisa salah, dan seterusnya).
- Normalisasi kata: huruf kecil, buang spasi di tepi dan spasi ganda, buang tanda baca di ujung. Kata yang sama persis setelah normalisasi digabung menjadi satu entri (tidak ada tampilan ganda). Kata berbeda ejaan (misalnya "jelek" dan "jelk") tetap entri berbeda.
- Struktur entri: `text` (tampilan pertama yang muncul), `key`, `count`, `by` (daftar id pemain yang menyebut). Satu pemain hanya dihitung sekali per kata. Satu pemain maksimal 5 kata berbeda per slide. Bila ia mengirim kata yang sudah pernah ia kirim, tolak dengan pesan ramah "Kata itu sudah kamu kirim".
- Deck: tampil sebagai word cloud. Ukuran huruf berskala dari 28 px (1 penyebut) sampai 120 px (terbanyak), diatur dengan batas supaya tidak keluar. Penataan: kumpulan flex-wrap di tengah dengan ukuran bervariasi atau tata letak spiral sederhana yang aman. Rotasi tidak perlu. Kata dengan lebih dari satu penyebut menampilkan lencana angka kecil (misalnya "3"). Warna berputar di tiga warna merek dengan kontras 4.5 banding 1 atau lebih. Animasi muncul dan pembesaran halus saat hitungan bertambah (tanpa mengganggu). Di bawah awan tulis "Terbanyak: X (n orang)".
- Peserta: tiga bagian. (a) kolom isian dan tombol Kirim, (b) "Kata yang sudah kamu kirim" berupa chip, (c) "Kata teman" berupa chip dengan tombol "+1 Setuju" (sekali per pemain per kata, tidak bisa menyetujui kata sendiri). Daftar kata teman diurutkan dari terbanyak dan dibatasi 20 teratas.
- Remote: kata yang ditahan oleh penyaring kata kasar tetap di antrean persetujuan. Sentuh sebuah kata untuk melihat "Disebut oleh: ..." (nama panggilan atau kelompok). Tombol "Gabungkan" untuk menggabung dua kata secara manual (P2).
- Tampilkan nama hanya di remote, di deck cukup angka (anak-anak tidak perlu dipermalukan).

### 2.6 (P0) Perbaikan konten
**Wudhu.** Ubah soal "Urutan wudhu yang benar" memakai istilah spesifik: Niat, Telapak tangan, Wajah, Tangan sampai siku, Usap kepala, Kaki. (Gunakan "usap kepala", bukan "kening" atau "dahi".) Susun tiga pilihan urutan yang berbeda jelas. Jawaban benar yang dijadikan acuan: Niat, Telapak tangan, Wajah, Tangan sampai siku, Usap kepala, Kaki. Tambahkan komentar di berkas data slide bahwa Mas Ilyun harus memeriksa urutan ini sendiri sebelum acara (ia yang bertanggung jawab atas isi keagamaan). Tujuan soal ini hanya analogi algoritma (urutan penting), dan penjelasan setelah dibuka harus berkata demikian.

**Tampilan hasil kuis setelah dibuka (deck dan peserta).** Batang jumlah suara berwarna netral (abu kebiruan) untuk semua pilihan. Hanya jawaban benar yang berlatar hijau dengan ikon centang. Jawaban salah abu-abu dengan ikon silang kecil. Jangan memakai warna huruf A, B, C sebagai warna batang yang bisa disangka benar atau salah. Di HP peserta, pilihan peserta yang salah tetap diberi label "Pilihanmu" dan tidak dibuat terlalu pudar, sehingga tetap terbaca.

**Kata sandi.** Tambahkan bagian materi "AI dan keselamatan" (bagian 2.7, segmen G) yang mengajarkan data pribadi dan kata sandi sebelum kuis juara. Aturan baru (wajib dan diuji dengan skrip): **setiap soal kuis harus punya properti `teaches` berisi id slide materi yang berada sebelum soal itu.** Soal tanpa materi pendahulu gagal uji.

### 2.7 (P0 untuk kerangka, P1 untuk detail) Tambah materi, ritme kuis bertahap, dan konten koding
**Jangan menghapus atau mengurangi kuis yang sudah ada** (semua soal v1.1 dipertahankan, kecuali soal yang diganti di 2.6). Yang ditambah adalah slide materi di depannya. Slide disusun sebagai data (array `SLIDES`) dengan properti `type` (`materi`, `demo`, `kuis`, `poll`, `kata`, `misi`, `jeda`, `penutup`), `durasi` (menit), `catatan` (catatan pemateri), dan `teaches` (untuk kuis, berisi id slide materi pendahulu).

Aturan ritme yang diuji skrip `ritme-lint`:
- Satu blok kuis berisi 1 atau 2 slide kuis berurutan. **Tidak boleh tiga kuis berurutan.**
- Antara dua blok kuis harus ada paling sedikit 3 slide `materi`, `demo`, atau `misi` (idealnya 3 sampai 4).
- Slide `poll` dan `kata` dihitung sebagai interaksi, bukan materi, dan tidak boleh lebih dari 2 berurutan.
- Pengecualian satu-satunya: blok "Kuis juara" (lima soal penutup, bagian H) boleh berurutan, tetapi harus didahului paling sedikit 3 slide materi dan hanya mengulang materi yang sudah diajarkan.
- Setiap kuis punya `teaches`. Total durasi 210 menit (08.00 sampai 11.30).
- Materi dihitung per slide yang benar-benar menjelaskan (bukan judul kosong). Setiap slide materi memiliki catatan pemateri yang menuntun apa yang diucapkan.

Susunan baru. Nomor boleh disesuaikan, jumlah slide boleh lebih dari 40, tetapi aturan ritme harus terpenuhi.

A. Pembuka (08.00 sampai 08.15)
 - A1 Judul: Pelatihan Koding dan Kecerdasan Artifisial, Mas Ilyun, Informatika UIM, PKBM Wina.
 - A2 Perkenalan: "Perkenalkan, nama saya Ahmad Ngiliyun" (dipanggil Mas Ilyun), dosen Informatika UIM, pekerjaan membuat aplikasi dan AI, tiga hal yang akan dilakukan hari ini.
 - A3 Gabung: bila Mode HP aktif tampil QR besar dengan tulisan "Scan QR ini untuk ikut kuis"; bila nonaktif tampil tautan dan kode sesi untuk laptop kelompok.
 - A4 Aturan main: saling menghargai, jawab jujur, satu laptop tiga teman bergantian.
 - A5 Satu kata tentang AI (kata, word cloud).
B. Kecerdasan Artifisial (08.15 sampai 08.55)
 - B1 Apa itu Kecerdasan Artifisial (tata ulang, bagian 2.2).
 - B2 KA di sekitarmu: enam kartu (rekomendasi video, terjemahan, pengenal wajah, asisten suara, filter kamera, kunci wajah HP).
 - B3 Bagaimana mesin belajar: contoh, pola, tebakan (diagram bertahap dengan kartu apel dan jeruk).
 - B4 Data adalah bahan belajar: data bagus menghasilkan AI bagus, data jelek menghasilkan AI keliru.
 - Poll "Siapa yang pernah memakai AI, misalnya asisten suara atau filter kamera?" (sudah ada).
 - Kuis 1 (soal v1.1 tentang apa itu KA atau cara mesin belajar).
 - B5 Komputer biasa dan AI: aturan yang ditulis manusia (jika, maka) dibanding belajar sendiri dari banyak contoh (machine learning).
 - B6 Jenis KA di sehari-hari: mengenali gambar, suara, teks, memberi rekomendasi.
 - B7 Garis waktu singkat: mesin hitung, komputer elektronik, istilah "artificial intelligence" (1956), machine learning, AI generatif sekarang. Verifikasi setiap tanggal dan istilah lewat pencarian web, bila ragu tulis tanpa tahun.
 - Kuis 2 dan Kuis 3 (dua soal v1.1 yang tersisa dari bagian ini).
C. Koding (08.55 sampai 09.35)
 - C1 Apa itu kode: komputer hanya mengikuti instruksi, bahasa pemrograman (Scratch, Python, JavaScript), satu contoh pendek yang bisa dibaca anak SMP.
 - C2 Algoritma: langkah berurutan, analogi membuat teh.
 - C3 Jurus 1, Urutan: urutan penting (analogi wudhu), gambar blok mirip Scratch dan kode sederhana.
 - Kuis urutan wudhu (diperbaiki di 2.6).
 - C4 Jurus 2, Perulangan: contoh sehari-hari, blok "repeat" dan "forever".
 - C5 Jurus 3, Percabangan: "jika hujan maka bawa payung", blok "if".
 - C6 **Demo kode langsung (live coding).** Slide berisi editor teks besar (huruf monospace minimal 28 px) di kiri dan pratinjau di kanan. Pratinjau memakai `iframe` dengan atribut `sandbox="allow-scripts"` (tanpa `allow-same-origin`), memakai `srcdoc`, tanpa jaringan. Preset: "Halo dunia", "Ganti warna", "Tombol ajaib". Perubahan otomatis dengan jeda 300 ms, tombol Tab menyisipkan spasi, tombol Atur ulang mengembalikan preset. Mas Ilyun mengubah teks dan warna di depan siswa.
 - Kuis tebak output (perulangan: "ulangi 3 kali: katakan Halo", berapa kali muncul) dan kuis percabangan ("JIKA hujan MAKA bawa payung", sudah ada). Dua kuis berurutan, boleh.
D. Jeda (09.35 sampai 09.45): bagian 2.10.
E. Misi 1 Teachable Machine (09.45 sampai 10.15)
 - E1 Cara kerja: kumpulkan data, latih, uji (tiga langkah bergambar).
 - E2 Misi 1 (misi, dengan timer, tiga opsi di 2.9, dan halaman misi di peserta).
 - E3 Bahas hasil: "Kapan AI-mu salah tebak? Kenapa?" (kata). Hubungkan ke B4: data kurang, latar berbeda, cahaya gelap.
F. Misi 2 Scratch (10.15 sampai 10.55): empat tahap bertingkat (bagian 2.9), tanpa kuis.
G. AI dan keselamatan (10.55 sampai 11.10)
 - G1 AI bisa salah: contoh jawaban keliru (halusinasi) dan data berat sebelah, jadi selalu dicek.
 - G2 Jaga data pribadi: apa yang tidak boleh dibagikan.
 - G3 Kata sandi: panjang, unik, tidak dibagikan, tidak diketik ke situs atau chatbot asing.
 - G4 Adab memakai AI untuk belajar: bertanya untuk paham, bukan menyontek, tetap berpikir sendiri.
H. Penutup (11.10 sampai 11.30)
 - Kuis juara (lima soal, semua `teaches` materi A sampai G, dengan soal kata sandi kini punya materinya).
 - H2 Papan juara dengan konfeti dan tepuk tangan.
 - H3 Cek paham: Paham, Sedikit, Belum.
 - H4 Umpan balik: bintang 1 sampai 5 dan satu kalimat saran (tersimpan, bagian 2.12).
 - H5 Penutup: doa singkat "Rabbi zidni 'ilma", ucapan terima kasih, QR menuju `https://ngiliyun.my.id`, sumber belajar (Scratch, Teachable Machine).

Bagian C dan F wajib ada dan benar-benar berisi. Tahap bonus Scratch untuk kelompok cepat (tokoh bergerak saat tombol panah ditekan) boleh ditambahkan, tidak wajib.

### 2.8 (P0) Mode HP dan perilaku kuis
Jawaban untuk pertanyaan Mas Ilyun:
- Kuis tetap bisa dijawab saat Mode HP nonaktif. Pada mode nonaktif, jawaban datang dari laptop kelompok (halaman peserta dibuka di laptop, masuk sebagai Kelompok 1 sampai 8, satu perangkat per kelompok) dan skor dihitung per kelompok.
- Tombol Lanjut di remote tidak boleh diblokir. Pemateri yang memegang kendali. Namun bila slide kuis belum dibuka jawabannya, saat Lanjut ditekan tampilkan konfirmasi dua ketukan di remote: "Jawaban belum dibuka (n dari m sudah menjawab). Ketuk lagi untuk tetap lanjut" (batas waktu 3 detik). Jangan ada tindakan lain yang diblokir.
- Perubahan Mode HP di tengah sesi tidak boleh membuat pemain terlempar. Jawaban dari kedua jenis perangkat tetap diterima. Label di slide kuis menyesuaikan: "Jawab lewat HP (scan QR)" atau "Jawab lewat laptop kelompok (buka tautan)".
- **Input manual jawaban kelompok** (P1): di tab Peserta remote, untuk setiap kelompok ada tiga tombol A, B, C. Pemateri bisa mencatat jawaban kelompok yang menjawab lisan atau memakai Kartu Jawaban ABC yang sudah dicetak. Skor dihitung dengan aturan sama tanpa bonus waktu. Ini jaring pengaman bila laptop atau jaringan bermasalah.
- Tombol Mulai sesi baru di remote harus butuh tahan 2 detik dan pilihan label sesi (bagian 2.12). Jangan pernah menghapus data tanpa mengarsipkannya.
- Mode ketiga (P2, opsional): "Tanpa gawai", presentasi saja dengan soal dijawab lisan. Cukup dengan mengandalkan input manual di atas.

### 2.9 (P0) Halaman misi di sisi peserta, timer server, dan Scratch bertahap
**Timer server.** Tambahkan aksi `timer` (khusus host) dengan kondisi: mulai (menyimpan `startedAtServer` dan `durasiDetik`), jeda, lanjut, reset. State yang dikembalikan ke semua klien memuat `now` (waktu server) sehingga klien menghitung selisih tanpa mengandalkan jam perangkat sendiri. Timer di deck dan di peserta harus selaras dalam toleransi 1 detik dan **tetap berjalan bila deck dimuat ulang**. Timer kuis dan timer misi dan timer jeda memakai mekanisme yang sama.

**Slide bertipe `misi`.** Di peserta, saat slide misi aktif, tampil kartu misi: judul, daftar langkah (kotak centang yang tersimpan di perangkat), tombol besar "Buka Teachable Machine" atau "Buka Scratch" (`target="_blank"` dengan `rel="noopener"`), timer yang tersinkron, dan tombol "Kelompokku sudah selesai tahap ini". Server menyimpan kemajuan (`mprog` dengan slide dan tahap). Deck menampilkan "Kelompok yang selesai: n dari 8" dan remote (tab Peserta) menampilkan kemajuan per kelompok. Saat semua kelompok selesai, konfeti kecil.

**Misi 1 Teachable Machine** (tampilkan juga di peserta). Tidak perlu masuk akun. Tautan: `https://teachablemachine.withgoogle.com/train/image` (atau halaman Get Started bila alamat langsung tidak berfungsi). Mas Ilyun sudah mencoba Misi 1 dengan webcam dan hasilnya bagus. Masalah yang tersisa: **laptop siswa mungkin tidak punya webcam, atau kamera ditolak.** Karena itu sediakan tiga opsi, dan di halaman misi peserta ada pilihan "Laptopku punya webcam: Ya atau Tidak" yang menampilkan langkah yang sesuai. Slide misi di deck menampilkan ketiganya ringkas berdampingan.
- **Opsi A, pakai webcam (foto langsung):** pilih Image Project, Standard image model; ubah nama tiga kelas menjadi Batu, Gunting, Kertas; rekam contoh dengan tombol Hold to Record (sekitar 50 contoh per kelas, ubah posisi dan jarak tangan); klik Train Model; uji di pratinjau. Tantangan: kapan AI-mu salah tebak dan kenapa.
- **Opsi B, tanpa webcam, pakai foto unggahan:** sediakan paket foto latihan buatan sendiri (bukan foto orang) agar tidak melanggar hak cipta dan aman untuk anak. Buat dengan skrip (Pillow atau canvas lewat Playwright) tiga kelas bentuk, misalnya Lingkaran, Persegi, Segitiga, masing-masing 40 gambar 224 kali 224 px dengan variasi warna, ukuran, posisi, rotasi, dan latar, plus 6 gambar uji terpisah. Simpan di `misi-assets/bentuk/` dan sediakan juga sebagai `bentuk.zip` (di bawah 2 MB) yang diunduh dari halaman peserta dan deck (tombol "Unduh foto latihan"). Siswa memakai tombol Upload pada tiap kelas di Teachable Machine (pilih banyak gambar sekaligus), latih, lalu uji dengan gambar uji. Verifikasi dengan Playwright bahwa unggahan gambar memang tersedia di Teachable Machine dan tulis langkahnya sesuai tampilan sebenarnya, bila situs tidak terjangkau tulis dengan jujur bahwa langkah belum diverifikasi.
- **Opsi C, tanpa webcam dan tanpa foto (tanpa perangkat):** kegiatan "Jadilah AI": satu kelompok membuat kartu contoh (misalnya kartu bentuk atau kartu hewan sederhana yang digambar sendiri) lalu melatih satu teman sebagai "mesin" yang harus menebak kartu baru dari pola contoh. Sediakan PDF cetak `Kartu Misi Tanpa Kamera.pdf` berisi kartu bentuk dan lembar tebakan (P1). Kegiatan ini tetap mengajarkan konsep yang sama: data contoh, pola, tebakan, dan kenapa bisa salah.
- Cadangan lain: bila kamera ditolak browser, jelaskan cara mengizinkan kamera di pengaturan situs (ikon gembok di bilah alamat); bila internet lambat atau Teachable Machine tidak terbuka, pindah ke Opsi C.
- Catat di panduan pemateri bahwa model berjalan di peramban dan contoh tetap di perangkat kecuali sengaja disimpan ke Drive, sehingga cocok untuk anak (verifikasi lagi sebelum menulis klaim itu ke slide).

**Misi 2 Scratch** (tautan `https://scratch.mit.edu/projects/editor/`, tidak perlu akun, dikerjakan sebagai empat tahap, tiap tahap satu slide dan satu kartu di peserta dengan tombol "Tahap selesai"):
- Tahap 0 (3 menit) Kenali layar: gambar sederhana (dibuat dengan CSS atau SVG) yang memberi label: palet blok di kiri, area skrip di tengah, panggung di kanan atas, daftar tokoh di kanan bawah, bendera hijau dan tombol stop merah di atas panggung. Catat bahwa bahasa bisa diganti lewat ikon bola dunia di pojok kiri atas.
- Tahap 1 Gerak: klik kategori kuning (Events), seret "when green flag clicked" ke area skrip; klik kategori biru (Motion), seret "move 10 steps" dan tempelkan di bawahnya; klik bendera hijau.
- Tahap 2 Ulang dan pantul: kategori oranye (Control), seret "forever" tempel di bawah blok kuning; pindahkan "move 10 steps" ke dalam "forever"; kategori biru, seret "if on edge, bounce" ke dalam "forever" di bawah "move 10 steps"; klik bendera hijau; hentikan dengan tombol stop merah.
- Tahap 3 Bicara: kategori ungu (Looks), seret "say Hello! for 2 seconds" lalu ubah teks menjadi salam pilihan sendiri, tempelkan tepat di bawah "when green flag clicked" dan sebelum "forever".
- Tahap 4 Tantangan: ganti latar (ikon "Choose a Backdrop" di pojok kanan bawah) dan tambah tokoh (ikon "Choose a Sprite" di panel tokoh). Petunjuk bantu: seret kumpulan blok ke gambar kecil tokoh baru untuk menyalinnya.
- Setiap tahap menampilkan "chip warna" kategori blok sesuai warna asli Scratch, nama blok dalam bahasa Inggris dan, bila yakin benar, padanannya dalam bahasa Indonesia. Jangan mengarang terjemahan. Bila ragu, buka Scratch dengan Playwright, ganti bahasa ke Indonesia, dan baca nama bloknya.
- Ikon bendera hijau: gambar dengan SVG sebaris yang mirip tombol bendera Scratch (lebih konsisten daripada emoji, yang tampilannya berbeda di tiap perangkat). Mas Ilyun mengizinkan ini sebagai pengecualian ikon di dalam teks. Bila ada alasan kuat memakai emoji, hanya untuk bendera hijau dan tidak untuk yang lain.
- Hitung ulang waktu: total Misi 2 sekitar 40 menit termasuk tahap 0, bukan 20 menit, karena pemula.

### 2.10 (P1) Jeda dan kekhawatiran siswa tidak kembali
Saran untuk pemateri (masukkan ke panduan, bagian 2.13): tanyakan ke panitia PKBM apakah sudah ada jadwal istirahat atau camilan, dan minta bantuan pendamping atau ustadz mengumpulkan siswa. Siswa pondok biasanya terawasi sehingga risiko bubar lebih kecil, tetapi tetap sebaiknya jeda diperpendek menjadi 10 menit dan diletakkan di titik alami (antara materi dan misi).
Perbaikan slide jeda:
- Tampilkan jam kembali yang absolut ("Lanjut pukul 09.40") dan hitungan mundur melingkar, bukan hanya angka.
- Isi tidak kosong: ilustrasi tetap, ditambah kartu "Tahukah kamu" yang berganti setiap 8 detik (fakta ringan seputar AI dan komputer yang sudah terverifikasi) dan teka-teki ringan.
- Di peserta tampil tombol "Saya sudah kembali" (mode laptop: ketua kelompok). Pemateri melihat jumlah yang kembali di remote dan melanjutkan bila sebagian besar sudah kembali. Pemain yang kembali tepat waktu mendapat bonus 10 poin (opsional).
- Tambahkan musik atau bunyi lonceng pendek lewat Web Audio saat waktu jeda habis (menghormati saklar suara).

### 2.11 (P1) Reaksi dan keramaian
- Pertahankan lima ikon reaksi. Tambahkan ikon keterangan (tooltip atau label kecil di bawah ikon) supaya jelas artinya: Semangat, Panas, Senang, Suka, Keren.
- Reaksi muncul melayang di deck. Default tanpa suara. Batasi: satu pemain satu reaksi per 1,5 detik, maksimal 12 ikon melayang di layar sekaligus (sisanya digabung menjadi angka).
- Tepuk tangan: tidak ada tombolnya, dan itu benar. Gantinya, tombol Meriah di remote memicu konfeti ditambah tepuk tangan. Tambahan (P2): "Tepuk tangan bersama", bila minimal 5 peserta menekan ikon tepuk dalam 5 detik, deck memutar tepuk tangan (sekali, dengan jeda 20 detik sebelum bisa terpicu lagi).
- Suara reaksi: kecil dan pendek bila diaktifkan lewat remote, tidak pernah aktif secara default.

### 2.12 (P0) Penyimpanan hasil: db.json, arsip, ekspor, privasi
Kebutuhan Mas Ilyun: data sesi tersimpan permanen sebagai JSON tanpa database, untuk dianalisis (performa pemateri, respons siswa, isi umpan balik dan pertanyaan) dan menjadi bahan konten LinkedIn.

Rancangan:
- `data.php` tetap sebagai state hidup (cepat, terkunci `flock`). Tambahkan **arsip permanen** bernama `db.json`.
- Lokasi `db.json`: server memakai nginx sehingga `.htaccess` tidak berlaku. Berkas JSON mentah di folder web bisa dibaca publik. Karena itu simpan **di luar folder web** (misalnya `../koding-data/db.json`, path diatur di `config.php` lewat konstanta `STORE_DIR`) bila PHP bisa menulis ke sana. Bila tidak bisa, gunakan `db.json.php` dengan baris pertama `<?php exit; ?>` lalu JSON, dan baca dengan menghapus baris itu. Pada kedua kasus, uji dari internet bahwa alamat mentahnya tidak mengembalikan JSON.
- Struktur: `sessions[]`. Tiap sesi: `id`, `label` (`latihan` atau `acara`), `startedAt`, `endedAt`, `modeHP` awal, `players[]` (id, nama panggilan, kelompok, `joinedAt`, jenis perangkat kasar mobile atau desktop), `events[]` berurutan (jenis: join, slide dengan waktu tampil, answer dengan pilihan, benar atau salah, waktu jawab, poin; kata dan penyebutnya; setuju; reaksi; pertanyaan beserta upvote; cek paham; umpan balik; perubahan mode; timer; kemajuan misi; pesan host; jawaban manual), dan `summary` yang dihitung saat sesi ditutup: peserta, tingkat partisipasi per slide, akurasi per soal, rata-rata waktu jawab, durasi tiap slide dan segmen, kata teratas per slide, pertanyaan, rating dan komentar umpan balik, jumlah reaksi.
- **Jangan menyimpan** alamat IP, string user agent mentah, nama lengkap, atau kontak. Peserta adalah anak di bawah umur: cukup nama panggilan dan kelompok.
- "Mulai sesi baru" wajib mengarsipkan sesi berjalan ke `db.json` (dengan `summary`) sebelum mengosongkan `data.php`. Tombol terpisah "Hapus semua data sesi" hanya ada di remote dengan konfirmasi ketik kata HAPUS, dan tetap tersembunyi di bawah.
- Penulisan arsip memakai `flock` dan tulis ke berkas sementara lalu `rename` (atomik) supaya tidak rusak walau dua permintaan bersamaan. Sediakan cadangan otomatis `db.json.bak` sebelum setiap penulisan.
- Aksi `export` (khusus host, `hash_equals`) mengembalikan JSON murni sebagai unduhan (`db.json` seluruhnya atau satu sesi), dan CSV ringkas (`jawaban.csv`, `umpan-balik.csv`, `kata.csv`). Tambahkan tombol "Unduh data sesi" di remote dan di deck bagi host.
- Sesi diberi label. Saat Mulai sesi baru, tanyakan label (default `latihan`). Sebelum acara Mas Ilyun mengganti ke `acara`. Analisis mengabaikan sesi `latihan`.
- Skrip analisis lokal `analysis/analyze.py` (Python murni, matplotlib opsional): membaca `db.json` hasil ekspor dan menghasilkan `LAPORAN-SESI.md` plus berkas CSV (dan grafik PNG bila matplotlib ada): partisipasi, akurasi per soal, soal tersulit, waktu jawab, kata teratas, daftar pertanyaan siswa, ringkasan umpan balik, dan "bahan cerita LinkedIn" berisi angka agregat yang menarik. Skrip tidak boleh memuat nama siswa pada keluaran ringkasan.
- Catat di README bahwa untuk konten LinkedIn gunakan angka agregat dan kutipan anonim, jangan menampilkan nama atau wajah anak, dan beri tahu pihak PKBM bahwa jawaban tanpa nama lengkap dicatat untuk evaluasi.

### 2.13 (P1) Remote dan panduan pemateri
Tambahan remote (jaga tetap sederhana dan nyaman satu tangan di HP):
- Saklar: Mode HP, Suara, Latar bergerak. Tombol: Meriah, Pesan ke siswa, Cek paham, Layar penuh tidak ada (tidak bisa dari remote).
- Tab Peserta: kemajuan misi per kelompok, input manual jawaban, jumlah yang sudah kembali dari jeda.
- Tombol Unduh data dan Akhiri sesi (arsip lalu tutup).
- Judul dan catatan pemateri slide aktif selalu cocok dengan deck (sudah ada, pertahankan).

Panduan `PANDUAN-PEMATERI.md` (maksimal dua halaman, bahasa Indonesia santai):
- Urutan acara dengan jam, skrip pembuka singkat, dan tujuan tiap segmen.
- Cara menjalankan Misi 1 (opsi webcam, foto unggahan, dan tanpa perangkat) dan Misi 2 langkah demi langkah dari sisi pemateri, lengkap dengan masalah umum dan solusinya (kamera ditolak, tidak ada webcam, internet lambat, siswa tersesat di Scratch).
- Daftar periksa pukul 07.00: buka deck di laptop proyektor lalu tekan F, buka remote di HP, ganti label sesi ke `acara`, tes satu HP, cek suara, cek koneksi, cetak Kartu Jawaban ABC sebagai cadangan.
- Cara menangani bila internet mati (versi `versi SMP` offline di Mac Mas Ilyun sebagai cadangan).
- Saran jeda (bagian 2.10).

### 2.14 (P0, wajib) Laporan visual untuk Mas Ilyun
Mas Ilyun tidak akan membuka slide satu per satu, jadi seluruh hasil harus bisa ditinjau dari gambar. Hasilkan di folder `laporan-visual/` (tidak ikut git dan tidak ikut deploy):
- Satu tangkapan layar untuk **setiap slide deck** pada 1920x1080 (`deck-NN-id.png`), dengan keadaan yang paling informatif (kuis dengan jawaban terbuka, word cloud berisi beberapa kata contoh, misi dengan timer berjalan, dan seterusnya). Tambahkan setidaknya satu set tangkapan layar tambahan di 1440x900 untuk slide yang dulu bermasalah (judul slide Apa itu KA, kuis wudhu, jeda, misi).
- Lembar kontak: kisi 3 kolom kali 3 baris per gambar (`kontak-01.jpg`, dan seterusnya), tiap kotak diberi nomor dan judul slide, agar Mas Ilyun bisa melihat 9 slide sekaligus.
- Tangkapan layar HP peserta (390x844): gabung, kuis sebelum dan sesudah dibuka (jawaban benar, jawaban salah, label "Pilihanmu"), kata (kolom isi, kata sendiri, kata teman dengan +1), halaman misi (opsi webcam Ya dan Tidak), jeda, umpan balik, papan juara dengan konfeti. Tangkapan layar halaman peserta di laptop 1366x768 (mode kelompok). Tangkapan layar remote (390x844) untuk tiap tab dan kondisi saklar.
- `laporan-visual/index.html`: galeri satu halaman yang bisa dibuka offline (tema terang), berisi semua gambar di atas dengan keterangan per slide: nomor, id, judul, jenis, durasi, dan status BARU, DIUBAH, atau TETAP dibanding v1.1.
- `laporan-visual/DAFTAR-SLIDE.md`: tabel semua slide (nomor, jenis, judul, durasi menit, status) beserta jumlah slide per jenis dan hasil `ritme-lint`.
- Periksa sendiri semua gambar secara visual sebelum menyatakan selesai (teks terpotong, tumpang tindih, kontras). Perbaiki yang bermasalah dan ambil ulang.
- Buat laporan dua kali: versi pertama setelah Deploy 1, versi final setelah Deploy 2.
- Mas Ilyun memakai monitor eksternal biasa, bukan proyektor, jadi uji visual di 1920x1080 dan 1280x720 sudah cukup mewakili.

---

## 3. Pengujian

Jalankan ulang seluruh 28 skenario lama (v1.1) dan tambahkan skenario baru berikut. Catat semuanya di `TEST-REPORT.md` (tambahkan bagian v1.2) dan simpan tangkapan layar di `test-screenshots/`.

G1. Header menempel di `top: 0` dan piksel baris paling atas sama dengan warna header, di 1280x720, 1366x768, 1440x900, 1512x982, dan 1920x1080.
G2. `overflow-lint` lulus pada semua slide dan semua ukuran tersebut. Periksa tangkapan layar slide "Apa itu Kecerdasan Artifisial" secara visual.
G3. Tombol layar penuh: klik masuk dan keluar, tombol F, klik ganda, ikon berubah, kontrol host tersembunyi di layar penuh, skala ulang benar. Kontrol host tidak beririsan dengan teks di semua slide.
G4. Latar bergerak: jumlah elemen sesuai batas, hanya `transform` dan `opacity` yang dianimasikan, mati saat `prefers-reduced-motion`, saklar remote berfungsi, kontras teks tetap lolos.
G5. Konfeti dimuat dari `vendor/` tanpa permintaan keluar domain, tampil pada jawaban benar, papan juara, misi selesai, dan Meriah, serta tidak menutup teks lebih dari 6 detik. Tidak ada error konsol.
G6. Suara: konteks audio dibuat setelah gestur, tepuk tangan berdurasi minimal 5 detik, mute dari remote berfungsi, di peserta default mati.
G7. Word cloud: kata sama dengan huruf besar kecil berbeda digabung dan hitungannya bertambah, ukuran di deck membesar, satu pemain tidak bisa mengirim kata sama dua kali, daftar kata sendiri dan kata teman tampil di peserta, "+1 Setuju" hanya sekali, muatan XSS tampil sebagai teks.
G8. Mode HP nonaktif: kuis dijawab dari laptop kelompok, Lanjut tidak diblokir tetapi meminta konfirmasi bila jawaban belum dibuka, input manual jawaban kelompok menghasilkan skor yang benar.
G9. Mode HP diubah saat kuis berlangsung: tidak ada pemain yang terlempar, jawaban dari kedua jalur diterima.
G10. `ritme-lint` lulus (tidak ada tiga kuis berurutan, minimal 3 slide materi di antara blok kuis, setiap kuis punya `teaches`). Jumlah soal kuis tidak berkurang dibanding v1.1 (kecuali soal yang sengaja diganti). Total durasi 210 menit. Soal wudhu memakai istilah baru. Tampilan hasil: hanya jawaban benar berwarna hijau.
G11. Misi: timer dimulai dari remote, timer di peserta sama dalam 1 detik, timer tetap benar setelah deck dimuat ulang, tahap selesai tercatat dan tampil di deck dan remote.
G12. Editor kode langsung: preset berjalan, Tab berfungsi, `iframe` tidak bisa mengakses `parent.document`, tidak ada permintaan jaringan dari pratinjau.
G13. Jeda: jam kembali absolut, kartu fakta berganti, tombol "Saya sudah kembali" dan hitungan di remote.
G14. Penyimpanan: Mulai sesi baru mengarsipkan sesi ke `db.json` (JSON valid, jumlah event sesuai), ekspor butuh kunci host, alamat mentah `db.json` atau `db.json.php` dari internet tidak mengembalikan JSON, tidak ada IP atau user agent di arsip, beban 60 pemain selama 60 detik menghasilkan arsip yang tetap valid, `analyze.py` berjalan pada data uji dan tidak memuat nama siswa.
G15. `grep` tidak menemukan "Kak Ilyun", em dash, atau tanda dan simbol pada teks tampilan (abaikan berkas `PROMPT*.md`).
G16. Visual HP peserta di 360x640, 390x844, 412x915, dan halaman peserta di laptop 1366x768.
G17. Smoke test produksi setelah deploy (bagian 4).

G18. Misi 1 tanpa webcam: paket `bentuk.zip` terunduh dari halaman peserta dan deck, berisi 3 kelas kali 40 gambar plus gambar uji, ukuran di bawah 2 MB, pilihan "Laptopku punya webcam: Ya atau Tidak" menampilkan langkah yang tepat, Opsi C tampil, PDF kartu tanpa kamera terbentuk.
G19. Laporan visual lengkap sesuai 2.14.

---

## 4. Git, GitHub, dan deploy

**Git.** Repositori lokal sudah ada. Buat tag `v1.1-good` lebih dulu (aturan 3). Kerjakan di cabang `v1.2`, commit tiap tugas, gabungkan ke `main` saat lulus uji.

**GitHub (repositori privat).**
- Gunakan akun utama Mas Ilyun, `ahmadngiliyun00` (sudah pulih dan bisa dipakai). Akun `an-project00` sudah dilogout dari CLI, jangan dipakai.
- Cek `gh auth status`. Bila akun aktif adalah `ahmadngiliyun00`, lanjut. Bila belum login atau salah akun, jangan membuat token atau mengakali: lewati langkah push, lanjutkan semua pekerjaan lain, dan tulis di `BACA-DULU.md` bahwa push menunggu login.
- Buat repositori privat: `gh repo create ahmadngiliyun00/koding-ai-pkbm --private --source=. --remote=origin --push`. Setelah itu pastikan `gh repo view ahmadngiliyun00/koding-ai-pkbm --json visibility` menunjukkan `PRIVATE`. Bila repositori sudah ada, pakai yang ada.
- Pastikan `config.php`, `data.php`, folder data, `db.json`, `test-screenshots/`, dan `laporan-visual/` tidak ikut terlacak (`git ls-files` tidak memuatnya). Jalankan `git grep` untuk memastikan kunci host tidak ada di riwayat. Tambahkan `config.example.php` bila belum ada.
- Push setelah setiap commit tugas.

**Deploy ke `raptor-vps`.**
- Lokasi tujuan sama dengan deploy sebelumnya (lihat `README-DEPLOY.md` dan riwayat). Pakai `rsync` dengan pengecualian `config.php`, `data.php`, folder data, `db.json`, `test-screenshots/`, berkas `.md`, `analysis/`, dan `node_modules`. Selalu buat cadangan folder tujuan di server sebelum menimpa (`cp -a`), dan simpan nama cadangan untuk `rollback.sh`.
- Setelah unggah: `php -l` untuk semua berkas PHP di server, periksa izin tulis folder data, lalu jalankan smoke test dari internet: halaman peserta, deck, remote, dan berkas `vendor/` bernilai 200; kunci salah ditolak; `data.php`, `config.php`, `CLAUDE.md`, dan lokasi `db.json` tidak mengembalikan data; satu alur gabung, jawab, kata, dan sinkronisasi dengan label `latihan`; arsip tersimpan; lalu bersihkan data uji.
- Pastikan sesi yang dibiarkan dalam keadaan siap untuk acara: bersih, label sesi `latihan` (Mas Ilyun yang menggantinya ke `acara` nanti), tanpa pemain tersisa.
- Jangan mengubah konfigurasi nginx kecuali mutlak diperlukan, dan bila diperlukan laporkan dahulu perubahannya.
- Deploy 1 (setelah P0 lulus) dan Deploy 2 (akhir). Setelah Deploy 1, beri tahu Mas Ilyun bahwa versi itu sudah bisa dicoba sambil pekerjaan P1 berlanjut.

---

## 5. Prioritas

**P0 (wajib, deploy pertama)**
1. Ganti ke Mas Ilyun (2.1).
2. Header menempel, tidak ada letterbox, kontrol host tidak menutupi teks, layar penuh (2.2).
3. Perbaikan overflow dan slide Apa itu KA.
4. Konfeti pustaka umum dan suara tepuk tangan, peserta ikut meriah (2.4).
5. Word cloud dan daftar kata peserta (2.5).
6. Perbaikan konten: wudhu, tampilan hasil kuis, materi sebelum soal sandi, aturan `teaches` (2.6).
7. Kerangka slide baru dengan lebih banyak materi dan ritme kuis bertahap, bagian Koding (2.7).
8. Perilaku Lanjut dan Mode HP (2.8, tanpa input manual).
9. Timer server, halaman misi di peserta, tiga opsi Teachable Machine termasuk paket foto bentuk, Scratch bertahap, ikon bendera (2.9).
10. Arsip `db.json`, ekspor, privasi (2.12).
11. Pengujian P0, git tag, GitHub privat, Deploy 1, lalu laporan visual (2.14) versi pertama.

**P1 (deploy kedua)**
12. Latar bergerak (2.3).
13. Editor kode langsung (C6), isi lengkap garis waktu dan materi keselamatan.
14. Input manual jawaban kelompok (2.8).
15. Jeda yang diperbaiki (2.10).
16. Reaksi berlabel (2.11), tab Peserta lengkap (2.13), `analysis/analyze.py`, `PANDUAN-PEMATERI.md`, PDF kartu misi tanpa kamera.
17. Laporan visual final dan `BACA-DULU.md` (setelah deploy kedua).

**P2 (hanya bila waktu masih ada)**
18. Tepuk tangan bersama, gabungkan kata manual, daftar penyebut kata, mode tanpa gawai, bonus kembali tepat waktu.

---

## 6. Kriteria selesai dan laporan akhir

Selesai bila: seluruh P0 dan P1 lulus uji (28 skenario lama dan G1 sampai G18), repositori privat `ahmadngiliyun00/koding-ai-pkbm` berisi semua commit (atau dicatat bahwa push menunggu login), versi terakhir terdeploy di `https://save.ngiliyun.my.id/koding/` dengan smoke test lulus, `rollback.sh` teruji, dan laporan visual (2.14) selesai.

Karena Mas Ilyun sedang tidur, tulis hasil akhir di `BACA-DULU.md` (satu halaman, bahasa Indonesia, di akar proyek), bukan hanya di layar terminal. Isinya: apa yang selesai dan apa yang dipotong, hasil uji dengan angka, alamat uji (peserta, deck, remote), cara mengganti label sesi ke `acara`, cara mengunduh data, tautan repositori, tempat laporan visual, dan daftar risiko yang belum teruji (Safari iPhone, internet PKBM). Jangan menampilkan kunci host.
