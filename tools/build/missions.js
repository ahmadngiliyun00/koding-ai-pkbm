const FLAG = '<svg class="flag" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 22V3" stroke="#387F3F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M5 4c4-2 7 2 11 0s3-1 3-1v10s-1 1-3 1c-4 2-7-2-11 0Z" fill="#4CBF56" stroke="#387F3F" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const blk = (c, t) => `<span class="blk ${c}" title="${t}">${t.replace("green flag", FLAG)}</span>`;
const TMURL = "https://teachablemachine.withgoogle.com/train/image";
const MISSIONS = {
  tm: {
    title: "Misi 1: Latih AI buatan kelompokmu", url: TMURL, link: "Buka Teachable Machine", dur: 1500, tid: "m-tm",
    choose: true,
    opts: {
      cam: {name: "A. Pakai webcam", brief: ["Image Project, lalu Standard image model","Kelas: Batu, Gunting, Kertas","Hold to Record, sekitar 50 contoh","Train Model, lalu uji dan cari salahnya"], steps: [
        "Buka Teachable Machine, pilih <b>Image Project</b>, lalu <b>Standard image model</b>",
        "Ubah nama 3 kelas menjadi <b>Batu</b>, <b>Gunting</b>, <b>Kertas</b>",
        "Tekan <b>Hold to Record</b> di tiap kelas (sekitar 50 contoh). Foto tangan saja, ubah posisi dan jarak",
        "Klik <b>Train Model</b>, tunggu sampai selesai",
        "Uji di kotak pratinjau. Tantangan: kapan AI-mu salah tebak, dan kenapa?"]},
      upload: {name: "B. Tanpa webcam: unggah foto", brief: ["Unduh dan ekstrak foto latihan","Kelas: Lingkaran, Persegi, Segitiga","Upload gambar di tiap kelas","Train Model, uji dengan folder uji"], steps: [
        "Unduh dan ekstrak <b>foto latihan bentuk</b> (tombol Unduh foto latihan)",
        "Buka Teachable Machine, pilih <b>Image Project</b>, lalu <b>Standard image model</b>",
        "Ubah nama 3 kelas menjadi <b>Lingkaran</b>, <b>Persegi</b>, <b>Segitiga</b>",
        "Di tiap kelas klik <b>Upload</b>, pilih semua gambar dari folder kelas itu",
        "Klik <b>Train Model</b>, lalu uji dengan gambar di folder <b>uji</b>. Kapan AI-mu salah, dan kenapa?"]},
      card: {name: "C. Tanpa perangkat: Jadilah AI", brief: ["Gambar kartu contoh bentuk","Satu teman jadi mesin penebak","Tebak kartu baru dari pola","Catat salahnya, tukar peran"], steps: [
        "Satu kelompok menggambar <b>kartu contoh</b> (misalnya lingkaran, persegi, segitiga), minimal 6 kartu per bentuk",
        "Satu teman menjadi <b>mesin</b>: ia melihat kartu contoh, lalu menutup mata sebentar",
        "Teman lain menunjukkan <b>kartu baru</b>. Si mesin menebak bentuknya dari pola contoh",
        "Catat kapan mesin salah tebak. Tukar peran supaya semua pernah jadi mesin",
        "Diskusi: kenapa mesin bisa salah? (contoh kurang, gambar aneh, miring)"]}
    },
    note: "Model berjalan di peramban dan contohmu tetap di perangkat, kecuali kamu sengaja menyimpannya."
  },
  sc: {
    title: "Misi 2: Animasi pertamamu di Scratch", url: "https://scratch.mit.edu/projects/editor/", link: "Buka Scratch", dur: 2400, tid: "m-sc",
    stages: [
      {name: "Tahap 0: Kenali layar", dur: 180, steps: [
        "Kiri: <b>palet blok</b> (kategori berwarna)", "Tengah: <b>area skrip</b>, tempat menyusun blok",
        "Kanan atas: <b>panggung</b>, ada bendera hijau dan tombol stop merah", "Kanan bawah: <b>daftar tokoh</b> dan pilihan latar",
        "Bahasa bisa diganti lewat menu <b>Settings</b>, lalu <b>Language</b> (pojok kiri atas)"]},
      {name: "Tahap 1: Gerak", dur: 480, steps: [
        `Klik kategori <b>kuning (Events)</b>, seret ${blk("e","when green flag clicked")} ke area skrip`,
        `Klik kategori <b>biru (Motion)</b>, seret ${blk("m","move 10 steps")} dan tempelkan di bawahnya`,
        "Klik <b>bendera hijau</b> di atas panggung. Tokoh bergerak sedikit"]},
      {name: "Tahap 2: Ulang dan pantul", dur: 600, steps: [
        `Klik kategori <b>oranye (Control)</b>, seret ${blk("c","forever")} dan tempel di bawah blok kuning`,
        `Pindahkan ${blk("m","move 10 steps")} ke dalam ${blk("c","forever")}`,
        `Kategori <b>biru</b>, seret ${blk("m","if on edge, bounce")} ke dalam ${blk("c","forever")}, di bawah move`,
        "Klik bendera hijau. Hentikan dengan tombol <b>stop merah</b>"]},
      {name: "Tahap 3: Bicara", dur: 480, steps: [
        `Kategori <b>ungu (Looks)</b>, seret ${blk("l","say Hello! for 2 seconds")}`,
        "Ubah tulisan Hello! menjadi salam pilihanmu",
        `Tempelkan tepat di bawah ${blk("e","when green flag clicked")} dan sebelum ${blk("c","forever")}`]},
      {name: "Tahap 4: Tantangan", dur: 600, steps: [
        "Ganti latar: klik ikon <b>Choose a Backdrop</b> di pojok kanan bawah",
        "Tambah tokoh: klik ikon <b>Choose a Sprite</b> di panel tokoh",
        "Bantuan: seret kumpulan blok ke gambar kecil tokoh baru untuk menyalinnya"]}
    ],
    note: "Nama blok memakai bahasa Inggris, sama persis dengan yang ada di Scratch."
  }
};
