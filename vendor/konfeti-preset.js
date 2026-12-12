/* Pengaturan konfeti (dipakai deck.html dan index.html).
   Untuk mengubah tampilan, cukup ubah angka di KONFETI_ATUR dan KONFETI_JADWAL.
   Pustaka: canvas-confetti (vendor/confetti.browser.min.js). */

/* ---- Tampilan partikel ---- */
const KONFETI_ATUR = {
  deck: {
    scalarBagi: 700, scalarMin: 1.8, scalarMax: 3.2, // ukuran = lebar layar dibagi angka ini, dibatasi min dan maks (naikkan bila terlalu kecil)
    ticks: 420,        // lama hidup tiap partikel (default pustaka hanya 200)
    ticksHujan: 300,   // lama hidup partikel hujan dari atas (makin kecil, makin cepat bersih)
    jumlah: 100,       // partikel per ledakan
    kecepatan: 62,     // kecepatan awal ledakan dari bawah (naik sampai tengah layar)
    gravitasi: 0.9, decay: 0.9, sebar: 65
  },
  hp: {
    scalarBagi: 240, scalarMin: 1.5, scalarMax: 2.2,
    ticks: 220,
    ticksHujan: 200,
    jumlah: 60,        // sekitar 40 persen lebih sedikit dari deck
    kecepatan: 48,
    gravitasi: 0.9, decay: 0.9, sebar: 65
  }
};
/* Warna cerah agar tampak di latar putih: palet merek plus kuning dan merah muda */
const KONFETI_WARNA = ["#15803D", "#1D4ED8", "#F97316", "#EC4899", "#FACC15", "#0B1B3A"];

/* ---- Jadwal tiap pertunjukan (waktu dalam milidetik) ----
   ledak: sisi "k" kanan bawah, "i" kiri bawah, "ka" dan "ki" kanan dan kiri layar tengah, "t" tengah bawah, "dua" kedua sisi bawah
   mult: pengali jumlah partikel.  hujan: dari atas ke bawah. */
const KONFETI_JADWAL = {
  besar: (function(){
    const a = [];
    ["k","i","k","i","k","i"].forEach((s,n)=>a.push({t:n*250, ledak:s}));               // gantian tiap 250 ms
    a.push({t:1600, ledak:"dua", mult:2});                                              // dua sisi serentak, besar
    a.push({t:2000, hujan:{dur:3500, tiap:80, jumlah:12}});                              // hujan dari atas
    ["k","i","k","i","k","i","k","i"].forEach((s,n)=>a.push({t:5500+n*180, ledak:s}));  // penutup beruntun
    a.push({t:7000, ledak:"dua", mult:2, ticksKali:.22});                                // ledakan terakhir
    return {langkah:a, selesai:8600, bersihkan:8800};
  })(),
  sedang: (function(){
    const a = [];
    ["k","i","k","i"].forEach((s,n)=>a.push({t:n*300, ledak:s}));
    a.push({t:1300, hujan:{dur:1200, tiap:90, jumlah:7}});
    return {langkah:a, selesai:3000, bersihkan:4200};
  })(),
  kecil: {langkah:[{t:0, ledak:"t"}, {t:350, ledak:"ka", mult:.8}, {t:350, ledak:"ki", mult:.8}, {t:800, ledak:"t", mult:.8}], selesai:1800, bersihkan:2800}
};

/* ---- Mesin pemutar ---- */
function buatKonfeti(canvas, jenis){
  const at = KONFETI_ATUR[jenis === "hp" ? "hp" : "deck"];
  const cf = (typeof confetti === "function")
    ? confetti.create(canvas, {resize:true, useWorker:true, disableForReducedMotion:true}) : null;
  let timers = [], bersih = null;
  const skala = () => Math.min(at.scalarMax, Math.max(at.scalarMin, innerWidth / at.scalarBagi));
  let bentuk = ["square", "circle"];
  try{ if(confetti.shapeFromPath) bentuk.push(confetti.shapeFromPath({path:"M0 -1 L0.3 -0.3 L1 -0.2 L0.45 0.25 L0.6 1 L0 0.55 L-0.6 1 L-0.45 0.25 L-1 -0.2 L-0.3 -0.3 Z"})); }catch(e){}
  function dasar(extra){
    return Object.assign({colors:KONFETI_WARNA, shapes:bentuk, scalar:skala(), ticks:at.ticks, gravity:at.gravitasi,
      decay:at.decay, flat:false, drift:0, disableForReducedMotion:true}, extra);
  }
  const SISI = {
    k:  {x:.92, y:1,   angle:120}, i:  {x:.08, y:1,   angle:60},
    ka: {x:.98, y:.6,  angle:130}, ki: {x:.02, y:.6,  angle:50},
    t:  {x:.5,  y:1,   angle:90}
  };
  function ledak(sisi, mult, tk){
    if(!cf) return;
    const n = Math.round(at.jumlah * (mult || 1));
    (sisi === "dua" ? ["k","i"] : [sisi]).forEach(s=>{
      const o = SISI[s];
      cf(dasar({particleCount:n, angle:o.angle, spread:at.sebar, origin:{x:o.x, y:o.y}, startVelocity:at.kecepatan,
        ticks: Math.round(at.ticks * (tk || 1))}));
    });
  }
  function hujan(h){
    if(!cf) return;
    const akhir = Date.now() + h.dur;
    (function f(){
      cf(dasar({particleCount:h.jumlah, angle:90, spread:110, origin:{x:.05 + Math.random()*.9, y:-.05},
        gravity:.7, startVelocity:25, ticks:at.ticksHujan}));
      if(Date.now() < akhir) timers.push(setTimeout(f, h.tiap));
    })();
  }
  function tampil(){ canvas.style.transition = "none"; canvas.style.opacity = "1"; }
  function batalkan(){
    timers.forEach(clearTimeout); timers = [];
    clearTimeout(bersih);
    if(cf && cf.reset) cf.reset();
    tampil();
  }
  function mainkan(nama){
    const j = KONFETI_JADWAL[nama]; if(!j || !cf) return 0;
    batalkan();   // pertunjukan lama dihentikan agar tidak bertumpuk
    j.langkah.forEach(l=>timers.push(setTimeout(()=>{
      if(l.ledak) ledak(l.ledak, l.mult, l.ticksKali);
      if(l.hujan) hujan(l.hujan);
    }, l.t)));
    // menjelang akhir kanvas dipudarkan 0,7 detik lalu dibersihkan, supaya tidak menutupi teks lebih lama dari batas
    timers.push(setTimeout(()=>{ canvas.style.transition = "opacity .7s"; canvas.style.opacity = "0"; }, j.bersihkan - 700));
    bersih = setTimeout(()=>{ if(cf.reset) cf.reset(); tampil(); }, j.bersihkan);
    return j.selesai;
  }
  return {mainkan, batalkan};
}
