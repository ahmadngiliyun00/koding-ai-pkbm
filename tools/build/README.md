# Sumber pembuat halaman (deck, peserta, remote)

`deck.html`, `index.html`, dan `remote.html` dihasilkan oleh skrip Python di folder ini.
Untuk mengubah materi, edit `slides_v12.js` (array SLIDES) atau `missions.js`, lalu bangun ulang.

Skrip ini ditulis di folder kerja sementara, jadi jalur absolut di dalamnya perlu disesuaikan:
- `SC` (build_deck.py, build_pages.py, shared.py) menunjuk ke folder kerja. Salin berkas ke satu folder dan ganti jalurnya.
- Ikon Lucide: `npm pack lucide-static`, ekstrak ke `lu/package/icons` (lihat `ICONS` di shared.py).
- `orig/deck.html` menyimpan foto profil dan pustaka QR yang diambil ulang oleh build_deck.py.

Urutan: `cat illu.js missions.js slides_v12.js > deck_data.js`, lalu `python3 build_deck.py` dan `python3 build_pages.py`.
Pengujian Playwright ada di `pw/` (lint.mjs overflow-lint, g12.mjs skenario G, suite12.mjs skenario lama, report.mjs laporan visual).
