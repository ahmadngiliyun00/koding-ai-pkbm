REMOTE_CSS = r"""
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
body{min-height:100vh;min-height:100dvh;color:var(--text);font-family:var(--body);font-size:18px;touch-action:manipulation;background-attachment:fixed;padding-bottom:calc(190px + env(safe-area-inset-bottom))}
input{-webkit-user-select:text;user-select:text;font:600 18px var(--body);padding:12px 16px;min-height:52px;border-radius:999px;border:2px solid var(--line);background:var(--surface);color:var(--text);width:100%;outline:none}
input:focus{border-color:var(--green)}
.wrap{max-width:560px;margin:0 auto;padding:10px 14px}
.bar{position:sticky;top:0;z-index:6;background:var(--surface);border-bottom:2px solid var(--line);padding:8px 14px;padding-top:calc(8px + env(safe-area-inset-top))}
.bar .in{max-width:560px;margin:0 auto;display:flex;align-items:center;gap:8px;font-weight:700;font-size:15px}
.bar .badge{font-size:14px;padding:4px 12px}
.bar .sp{margin-left:auto;display:flex;gap:6px}
.keyrow{display:flex;gap:8px;margin-bottom:8px}
.keyrow .btn{min-width:52px;padding:0 14px}
#keymsg{color:#9A3412;font-weight:700;font-size:15px;min-height:20px;margin-bottom:4px}
.card{background:var(--surface);border:2px solid var(--line);border-radius:var(--r);padding:14px 16px;margin-bottom:12px;box-shadow:0 3px 0 var(--line)}
.card small{display:block;color:var(--dim);font-weight:700;font-size:13px;letter-spacing:.06em;text-transform:uppercase}
.card strong{display:block;font:800 26px/1.15 var(--head);margin:4px 0 8px;letter-spacing:-.01em}
.card .pb{height:6px;border-radius:99px;background:var(--line);overflow:hidden;margin-bottom:10px}
.card .pb i{display:block;height:100%;width:0;background:var(--green);transition:width .3s}
#notes{font-size:18px;line-height:1.5;color:var(--text);max-height:34vh;overflow:auto;-webkit-user-select:text;user-select:text;-webkit-overflow-scrolling:touch;padding-right:4px}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
.btn{font-size:17px;padding:10px 8px;flex-direction:column;gap:4px;position:relative;min-height:64px;line-height:1.15;text-align:center}
.btn .ic{font-size:26px}
.btn.on{background:var(--navy);color:#fff;border-color:var(--navy)}
.btn.flash{background:var(--orange);color:var(--navy);border-color:var(--navy)}
.ring{position:absolute;inset:0;margin:auto;width:56px;height:56px;pointer-events:none;opacity:0;transform:rotate(-90deg)}
.holding .ring{opacity:1}
.ring circle{fill:none;stroke:var(--green);stroke-width:5;stroke-dasharray:157;stroke-dashoffset:157}
.holding .ring circle{stroke-dashoffset:0;transition:stroke-dashoffset .6s linear}
.modecard{display:flex;align-items:center;gap:12px}
.modecard .t{flex:1}
.modecard .t b{display:block;font:800 20px var(--head)}
.modecard .t span{color:var(--dim);font-size:15px;font-weight:600}
.modecard .btn{min-height:56px;flex-direction:row;font-size:17px;padding:0 18px}
.codeb{font:800 28px var(--head);letter-spacing:.14em;background:var(--navy);color:#fff;border-radius:12px;padding:2px 14px 2px 20px}
#zone{position:fixed;left:0;right:0;bottom:0;z-index:7;background:var(--surface);border-top:2px solid var(--line);padding:10px 14px calc(8px + env(safe-area-inset-bottom))}
#zone .in{max-width:560px;margin:0 auto}
.nav{display:grid;grid-template-columns:1fr 1.7fr;gap:10px;margin-bottom:8px}
.nav .btn{min-height:76px;font-size:22px;flex-direction:row;gap:10px}
.nav .btn .ic{font-size:32px}
.tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.tabs button{min-height:52px;border-radius:14px;border:2px solid var(--line);background:var(--bg);font:700 14px var(--body);color:var(--text);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;position:relative}
.tabs button .ic{font-size:22px}
.tabs button.on{background:var(--navy);color:#fff;border-color:var(--navy)}
.tabs .cnt{position:absolute;top:-6px;right:6px;background:var(--orange);color:var(--navy);border-radius:99px;font:800 13px var(--head);min-width:22px;padding:1px 6px;display:none}
.tabs .cnt.on{display:block}
.panel{display:none}.panel.on{display:block}
h4{margin:14px 0 8px;font:700 14px var(--body);letter-spacing:.08em;text-transform:uppercase;color:var(--dim)}
.dpad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px}
.dpad .u{grid-column:2}.dpad .l{grid-column:1;grid-row:2}.dpad .d{grid-column:2;grid-row:2}.dpad .r{grid-column:3;grid-row:2}
.row3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.list{display:flex;flex-direction:column;gap:8px}
.qr{background:var(--surface);border:2px solid var(--line);border-radius:16px;padding:10px 12px}
.qr.shown{border-color:var(--green);background:var(--tint-g)}
.qr.done{opacity:.6}
.qr p{font-size:18px;font-weight:600;line-height:1.35;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text}
.qr small{color:var(--dim);font-weight:600;font-size:14px}
.qr .acts{display:flex;gap:8px;margin-top:8px}
.qr .acts .btn{flex:1;min-height:48px;flex-direction:row;font-size:16px;padding:4px 8px}
.pl{display:flex;align-items:center;gap:10px;background:var(--surface);border:2px solid var(--line);border-radius:14px;padding:6px 8px 6px 14px;font-weight:700}
.pl span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pl em{font:800 20px var(--head);font-style:normal;color:var(--navy)}
.pl .btn{min-height:48px;min-width:72px;flex-direction:row;padding:0 12px;font-size:16px}
.held{display:flex;gap:8px;flex-wrap:wrap}
.held .btn{min-height:48px;flex-direction:row;font-size:16px;padding:4px 14px}
.msgrow{display:none;gap:8px;margin-bottom:12px}
.msgrow.on{display:flex}
.msgrow .btn{min-height:52px;flex-direction:row;padding:0 18px}
.seg2{display:flex;border:2px solid var(--navy);border-radius:999px;overflow:hidden}
.seg2 button{flex:1;min-height:48px;border:0;background:#fff;font:700 16px var(--body);color:var(--text)}
.seg2 button.on{background:var(--navy);color:#fff}
.holding2 .ring{opacity:1}.holding2 .ring circle{stroke-dashoffset:0;transition:stroke-dashoffset 2s linear}
.mg{display:flex;align-items:center;gap:8px;background:var(--surface);border:2px solid var(--line);border-radius:14px;padding:6px 8px 6px 12px;font-weight:700;margin-bottom:6px}
.mg span{flex:1}
.mg .btn{min-height:48px;min-width:48px;flex-direction:row;padding:0 10px;font-size:17px}
#toast{position:fixed;left:50%;bottom:calc(200px + env(safe-area-inset-bottom));transform:translateX(-50%);background:var(--navy);color:#fff;border-radius:999px;padding:10px 20px;font-weight:700;font-size:16px;display:none;z-index:9}
#toast.on{display:block}
"""

REMOTE_BODY = """
<div class="bar"><div class="in"><span class="badge" id="conn"><i class="dot"></i><span>Menyambung...</span></span><span id="slideno">-</span><span class="sp"><span class="badge b"><i class="dot"></i><span id="pcount">0 peserta</span></span></span></div></div>
<div class="wrap">
  <div class="keyrow"><input id="key" type="password" placeholder="Kunci host" autocomplete="off"><button class="btn alt" id="eye" aria-label="Tampilkan atau sembunyikan kunci">{{i:eye}}</button></div>
  <div id="keymsg"></div>

  <section class="panel on" id="p-ctl">
    <div class="card"><small id="stype">Slide</small><small id="bgr" style="display:block;color:var(--blue);font-weight:700"></small><strong id="title">-</strong><div class="pb"><i id="pbar"></i></div><div id="notes">Menunggu deck terhubung. Buka deck.html di laptop dan masuk dengan kunci host.</div></div>
    <div class="grid2">
      <button class="btn alt" data-hold data-cmd="reveal"><svg class="ring" viewBox="0 0 56 56"><circle cx="28" cy="28" r="25"/></svg>{{i:eye}}<span>Tahan: buka jawaban</span></button>
      <button class="btn alt" data-cmd="timer">{{i:timer}}<span>Timer mulai atau henti</span></button>
      <button class="btn alt" data-cmd="party">{{i:party-popper}}<span>Meriah</span></button>
      <button class="btn alt" data-cmd="pulse" id="b-pulse">{{i:circle-help}}<span>Cek paham</span></button>
      <button class="btn alt" id="b-msg">{{i:message-circle}}<span>Pesan ke siswa</span></button>
      <button class="btn alt" data-cmd="lock" id="b-lock">{{i:lock}}<span>Kunci jawaban</span></button>
      <button class="btn alt" data-cmd="timerreset">{{i:rotate-ccw}}<span>Timer atur ulang</span></button>
      <button class="btn alt" data-cfg="mute" id="b-mute">{{i:volume-2}}<span>Suara deck</span></button>
      <button class="btn alt" data-cfg="bg" id="b-bg">{{i:sparkles}}<span>Latar bergerak</span></button>
    </div>
    <div class="card" style="margin-top:10px"><small>Uji konfeti (hanya efek, tidak mengubah skor)</small><div class="row3"><button class="btn alt" data-cmd="konf-kecil"><span>Kecil</span></button><button class="btn alt" data-cmd="konf-sedang"><span>Sedang</span></button><button class="btn alt" data-cmd="konf-besar"><span>Besar</span></button></div></div>
    <div class="card" id="bagcard"><small>Lompat ke bagian (ketuk dua kali)</small><div class="held" id="baglist" style="margin-top:8px"></div></div>
    <div class="msgrow" id="msgrow"><input id="msgtext" maxlength="80" placeholder="Pesan singkat (maks 80 huruf)"><button class="btn" id="msgsend">Kirim</button></div>
    <div class="card modecard"><div class="t"><b>Mode HP siswa</b><span id="modetxt">-</span></div><button class="btn" id="modebtn">-</button></div>
    <div class="card"><small>Alamat dan kode sesi</small><div style="display:flex;align-items:center;gap:10px;margin-top:8px;flex-wrap:wrap"><span class="codeb" id="code">----</span><button class="btn alt" id="copy" style="flex-direction:row;min-height:52px;padding:0 16px">{{i:copy}}<span>Salin tautan</span></button></div></div>
    <div class="card" id="heldcard" style="display:none"><small>Kata tertahan, perlu disetujui</small><div class="held" id="held" style="margin-top:8px"></div></div>
    <div class="card" id="wordcard" style="display:none"><small>Kata di slide ini (ketuk untuk lihat penyebut)</small><div class="held" id="wlist" style="margin-top:8px"></div><p id="wby" style="margin-top:8px;font-weight:600"></p></div>
    <div class="card"><small>Sesi dan data</small>
      <div class="seg2" id="labelseg" style="margin:8px 0"><button data-label="latihan">Latihan</button><button data-label="acara">Acara</button></div>
      <div class="grid2" style="margin:0"><button class="btn alt" data-exp="json">{{i:download}}<span>Unduh data (JSON)</span></button><button class="btn alt" data-exp="jawaban">{{i:download}}<span>Jawaban (CSV)</span></button><button class="btn alt" data-exp="umpan-balik">{{i:download}}<span>Umpan balik (CSV)</span></button><button class="btn alt" data-exp="kata">{{i:download}}<span>Kata (CSV)</span></button></div>
      <button class="btn alt" data-hold2 id="newsess" style="width:100%;flex-direction:row;margin:10px 0 0;position:relative"><svg class="ring" viewBox="0 0 56 56"><circle cx="28" cy="28" r="25"/></svg>{{i:refresh-cw}}<span>Tahan 2 detik: arsipkan lalu sesi baru</span></button>
      <button class="btn alt" id="wipe" style="width:100%;flex-direction:row;margin:10px 0 0;min-height:44px;font-size:14px;color:#9A3412">{{i:trash-2}}<span>Hapus semua data sesi (ketik HAPUS)</span></button></div>
  </section>

  <section class="panel" id="p-q"><div class="list" id="qlist"><p>Belum ada pertanyaan.</p></div></section>
  <section class="panel" id="p-pl"><h4 id="mh">Kemajuan misi dan kembali dari jeda</h4><div class="list" id="mlist"></div><h4>Jawaban manual per kelompok (A, B, C)</h4><div class="list" id="manual"></div><h4>Peringkat kelompok</h4><div class="list" id="glist"></div><h4>Peserta, poin bonus +10</h4><div class="list" id="plist"></div></section>
  <section class="panel" id="p-rb">
    <h4>Game robot</h4>
    <div class="dpad"><button class="btn alt u" data-cmd="U" aria-label="Atas">{{i:arrow-up}}</button><button class="btn alt l" data-cmd="L" aria-label="Kiri">{{i:arrow-left}}</button><button class="btn alt d" data-cmd="D" aria-label="Bawah">{{i:arrow-down}}</button><button class="btn alt r" data-cmd="R" aria-label="Kanan">{{i:arrow-right}}</button></div>
    <div class="row3"><button class="btn" data-cmd="run">{{i:play}}<span>Jalankan</span></button><button class="btn alt" data-cmd="undo">{{i:undo-2}}<span>Hapus</span></button><button class="btn alt" data-cmd="level">{{i:layers-2}}<span>Level</span></button></div>
  </section>
</div>
<div id="toast"></div>
<div id="zone"><div class="in">
  <div class="nav"><button class="btn alt" data-cmd="prev" data-nav>{{i:arrow-left}}Mundur</button><button class="btn" data-cmd="next" data-nav>Lanjut{{i:arrow-right}}</button></div>
  <div class="tabs"><button class="on" data-tab="ctl">{{i:sliders-horizontal}}Kontrol</button><button data-tab="q">{{i:message-circle}}Tanya<i class="cnt" id="qcnt">0</i></button><button data-tab="pl">{{i:users}}Peserta</button><button data-tab="rb">{{i:bot}}Robot</button></div>
</div></div>
"""

REMOTE_JS = r"""
const $ = id => document.getElementById(id);
const key = $("key");
let sync = null, online = false, fails = 0, seenQ = 0, tab = "ctl", confirmMode = null;
try{ key.value = sessionStorage.getItem("hostKey") || ""; }catch(e){}
function toast(t){ const e = $("toast"); e.textContent = t; e.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(()=>e.classList.remove("on"), t.length>40 ? 3000 : 1800); }
const buzz = () => { try{ navigator.vibrate(15); }catch(e){} };
const cid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

async function raw(body){
  const r = await fetch("api.php", {method:"POST", body:JSON.stringify({...body, key:key.value})});
  if(r.status===403){ const e = new Error("key"); e.fatal = true; throw e; }
  if(!r.ok) throw new Error("http " + r.status);
  try{ sessionStorage.setItem("hostKey", key.value); }catch(e){}
  return r.json();
}
function setConn(ok, text){
  const c = $("conn");
  c.classList.toggle("off", !ok);
  c.lastChild.textContent = text;
}
// Antrean perintah: dikirim berurutan, diulang dengan jeda naik, id unik mencegah dobel
const queue = []; let pumping = false;
async function pump(){
  if(pumping) return;
  pumping = true;
  let wait = 600;
  while(queue.length){
    const job = queue[0];
    try{
      await raw(job.body);
      queue.shift(); wait = 600;
      if(job.ok) job.ok();
    }catch(e){
      if(e.fatal){ queue.shift(); $("keymsg").textContent = "Kunci salah. Periksa kunci host."; continue; }
      setConn(false, "Terputus, mencoba lagi");
      await new Promise(r=>setTimeout(r, wait)); wait = Math.min(5000, wait*2);
    }
  }
  pumping = false;
}
function send(body, ok){ queue.push({body:{...body, cid:cid()}, ok}); pump(); }
function flash(b){ b.classList.add("flash"); setTimeout(()=>b.classList.remove("flash"), 220); }

async function download(fmt){
  try{
    const r = await fetch("api.php", {method:"POST", body:JSON.stringify({action:"export", key:key.value, fmt})});
    if(!r.ok) throw new Error("x");
    const blob = await r.blob(), a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = fmt==="json" ? "db.json" : fmt + ".csv";
    document.body.append(a); a.click(); a.remove();
  }catch(e){ toast("Gagal mengunduh"); }
}
// Tahan 2 detik untuk sesi baru
(function(){
  const b = $("newsess"); let t;
  const stop = ()=>{ clearTimeout(t); b.classList.remove("holding2"); };
  b.addEventListener("pointerdown", e=>{
    e.preventDefault(); b.classList.add("holding2");
    t = setTimeout(()=>{ b.classList.remove("holding2"); buzz(); send({action:"reset", label: sync ? sync.label : "latihan"}, ()=>toast("Data diarsipkan, sesi baru dimulai")); }, 2000);
  });
  ["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev, stop));
  b.addEventListener("contextmenu", e=>e.preventDefault());
})();
let lastNav = 0;
document.addEventListener("click", e=>{
  const b = e.target.closest("button");
  if(!b) return;
  if(b.dataset.tab){ setTab(b.dataset.tab); return; }
  if(b.hasAttribute("data-hold")) return;
  if(b.dataset.cmd){
    if(b.hasAttribute("data-nav")){
      if(Date.now()-lastNav < 400) return;
      lastNav = Date.now();
    }
    if(b.dataset.cmd==="next" && sync && sync.slideType==="quiz" && !(sync.revealed || []).includes(sync.qid)){
      if(!(window.nextArm && Date.now()-window.nextArm < 3000)){
        window.nextArm = Date.now(); buzz();
        const lab = "Jawaban belum dibuka (" + sync.answered + " dari " + sync.players.length + " sudah menjawab). Ketuk lagi untuk tetap lanjut";
        toast(lab); $("toast").style.whiteSpace = "normal"; $("toast").style.maxWidth = "90vw";
        return;
      }
      window.nextArm = 0;
    }
    buzz(); flash(b);
    send({action:"cmd", cmd:b.dataset.cmd}, ()=>toast("Terkirim"));
  }else if(b.dataset.pid){
    buzz(); flash(b); send({action:"bonus", pid:b.dataset.pid}, ()=>toast("Bonus +10 terkirim"));
  }else if(b.dataset.pick){
    buzz(); send({action:"pick", id:Number(b.dataset.id), status:b.dataset.pick});
  }else if(b.dataset.approve){
    buzz(); send({action:"approve", text:b.dataset.approve});
  }else if(b.dataset.cfg && sync){
    buzz(); const k = b.dataset.cfg, cur = sync.cfg[k]; send({action:"cfg", [k]: !cur}, ()=>toast("Tersimpan"));
  }else if(b.dataset.exp){
    buzz(); download(b.dataset.exp);
  }else if(b.dataset.label){
    buzz(); send({action:"label", label:b.dataset.label}, ()=>toast("Label sesi: " + b.dataset.label));
  }else if(b.dataset.man){
    buzz(); flash(b); const [g, c] = b.dataset.man.split("-"); send({action:"manual", group:Number(g), choice:Number(c)}, ()=>toast("Jawaban Kelompok " + g + " dicatat"));
  }else if(b.dataset.word){
    $("wby").textContent = b.dataset.word + ": " + (b.dataset.by || "-");
  }else if(b.id==="wipe"){
    const t = window.prompt("Ini menghapus arsip data semua sesi. Ketik HAPUS untuk melanjutkan:");
    if(t==="HAPUS") send({action:"wipe", confirm:"HAPUS"}, ()=>toast("Arsip dihapus"));
  }
});
// Tahan untuk membuka jawaban
document.querySelectorAll("[data-hold]").forEach(b=>{
  let t;
  const stop = ()=>{ clearTimeout(t); b.classList.remove("holding"); };
  b.addEventListener("pointerdown", e=>{
    e.preventDefault(); b.classList.add("holding");
    t = setTimeout(()=>{ b.classList.remove("holding"); buzz(); flash(b); send({action:"cmd", cmd:b.dataset.cmd}, ()=>toast("Jawaban dibuka")); }, 600);
  });
  ["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev, stop));
  b.addEventListener("contextmenu", e=>e.preventDefault());
});
function setTab(t){
  tab = t;
  document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("on", b.dataset.tab===t));
  document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("on", p.id==="p-"+t));
  if(t==="q" && sync){ seenQ = Math.max(0, ...sync.questions.map(q=>q.id)); drawQ(); }
}
$("eye").onclick = ()=>{ key.type = key.type==="password" ? "text" : "password"; };
$("b-msg").onclick = ()=>{ $("msgrow").classList.toggle("on"); if($("msgrow").classList.contains("on")) $("msgtext").focus(); };
$("msgsend").onclick = ()=>{
  const t = $("msgtext").value.trim(); if(!t) return;
  buzz(); send({action:"msg", text:t}, ()=>toast("Pesan terkirim ke siswa")); $("msgtext").value = ""; $("msgrow").classList.remove("on");
};
$("copy").onclick = async ()=>{
  const url = new URL(".", location.href).href;
  try{ await navigator.clipboard.writeText(url); toast("Tautan disalin"); }
  catch(e){ window.prompt("Salin tautan ini:", url); }
};
$("modebtn").onclick = ()=>{
  if(!sync) return;
  const next = sync.mode==="hp" ? "laptop" : "hp";
  if(confirmMode!==next){
    confirmMode = next; $("modebtn").lastChild.textContent = "Ketuk lagi";
    setTimeout(()=>{ confirmMode = null; drawMode(); }, 3000); return;
  }
  confirmMode = null; buzz();
  send({action:"mode", mode:next}, ()=>{ toast("Mode HP: " + (next==="hp" ? "Aktif" : "Nonaktif")); });
};
function drawMode(){
  if(!sync) return;
  const hp = sync.mode==="hp";
  $("modetxt").textContent = hp ? "Aktif: siswa masuk lewat HP dengan nama dan kelompok" : "Nonaktif: satu laptop per kelompok";
  $("modebtn").className = "btn" + (hp ? "" : " alt");
  $("modebtn").textContent = hp ? "Aktif" : "Nonaktif";
}
function drawQ(){
  const list = $("qlist");
  const qs = [...sync.questions].sort((a,b)=>(b.status==="shown") - (a.status==="shown") || (a.status==="done") - (b.status==="done") || b.ups - a.ups || b.id - a.id);
  const sig = JSON.stringify(qs);
  if(list.dataset.sig===sig) return;
  list.dataset.sig = sig;
  if(!qs.length){ list.innerHTML = "<p>Belum ada pertanyaan.</p>"; return; }
  list.replaceChildren(...qs.map(q=>{
    const d = document.createElement("div"); d.className = "qr " + (q.status==="shown" ? "shown" : (q.status==="done" ? "done" : ""));
    const p = document.createElement("p"); p.textContent = q.text;
    const m = document.createElement("small"); m.textContent = q.by + " | " + q.ups + " dukungan | " + ({new:"baru", approved:"disetujui", shown:"sedang tampil", done:"selesai"})[q.status];
    const a = document.createElement("div"); a.className = "acts";
    const mk = (label, status, alt)=>{ const b = document.createElement("button"); b.className = "btn" + (alt ? " alt" : ""); b.textContent = label; b.dataset.pick = status; b.dataset.id = q.id; return b; };
    if(q.status==="shown") a.append(mk("Selesai", "done"));
    else if(q.status==="done") a.append(mk("Tampilkan lagi", "shown", true));
    else a.append(mk("Tampilkan", "shown"), ...(q.status==="new" ? [(()=>{ const b = mk("Setujui", "approved", true); b.dataset.pick = "approved"; return b; })()] : []));
    d.append(p, m, a); return d;
  }));
}
let bagArm = null, bagTimer = null;
function drawBagian(c){
  const box = $("baglist"), sig = JSON.stringify(c.bagianList) + c.bagian.n;
  if(!c.bagianList || box.dataset.sig===sig) return;
  box.dataset.sig = sig;
  box.replaceChildren(...c.bagianList.map(b=>{
    const x = document.createElement("button"); x.className = "btn alt" + (b.n===c.bagian.n ? " on" : ""); x.dataset.goto = b.i; x.dataset.nm = b.nama;
    x.textContent = b.n + ". " + b.nama; return x;
  }));
}
document.addEventListener("click", e=>{
  const b = e.target.closest("[data-goto]"); if(!b) return;
  if(bagArm===b.dataset.goto){
    clearTimeout(bagTimer); bagArm = null; b.textContent = b.dataset.old || b.textContent; buzz();
    send({action:"cmd", cmd:"goto:" + b.dataset.goto}, ()=>toast("Pindah ke " + b.dataset.nm));
  }else{
    document.querySelectorAll("[data-goto]").forEach(x=>{ if(x.dataset.old){ x.textContent = x.dataset.old; delete x.dataset.old; } });
    b.dataset.old = b.textContent; bagArm = b.dataset.goto; b.textContent = "Ketuk lagi: " + b.dataset.nm;
    clearTimeout(bagTimer); bagTimer = setTimeout(()=>{ bagArm = null; if(b.dataset.old){ b.textContent = b.dataset.old; delete b.dataset.old; } }, 4000);
  }
}, true);
function draw(s){
  sync = s;
  const c = s.cur;
  $("slideno").textContent = c ? (c.i+1) + " dari " + c.n : "-";
  $("title").textContent = c ? c.title : "-";
  $("stype").textContent = c ? ({hero:"Judul", intro:"Perkenalan", join:"Gabung", split:"Materi", cards:"Materi", quiz:"Kuis", poll:"Polling", word:"Kata", ask:"Kotak pertanyaan", pulse:"Cek paham", game:"Game robot", break:"Istirahat", mission:"Misi praktik", winner:"Juara", end:"Penutup", flow:"Materi", blocks:"Materi", timeline:"Materi", code:"Demo kode", feedback:"Umpan balik"})[c.type] || "Slide" : "Slide";
  if(c && c.bagian){ $("bgr").textContent = c.bagian.n===0 ? "Pembuka" : "Bagian " + c.bagian.n + " dari " + c.bagian.total + ": " + c.bagian.nama; drawBagian(c); }
  $("pbar").style.width = c ? ((c.i+1)/Math.max(1,c.n)*100) + "%" : "0";
  if(c){ if($("notes").dataset.k!==c.title+c.notes){ $("notes").dataset.k = c.title+c.notes; $("notes").textContent = c.notes || "Tidak ada catatan."; $("notes").scrollTop = 0; } }
  $("pcount").textContent = s.players.length + (s.mode==="laptop" ? " kelompok" : " peserta");
  $("code").textContent = s.code;
  drawMode();
  $("b-lock").classList.toggle("on", s.locked); $("b-lock").lastChild.textContent = s.locked ? "Jawaban terkunci" : "Kunci jawaban";
  $("b-pulse").classList.toggle("on", s.pulseOpen); $("b-pulse").lastChild.textContent = s.pulseOpen ? "Tutup cek paham" : "Cek paham";
  const held = $("held"), hs = JSON.stringify(s.held);
  $("heldcard").style.display = s.held.length ? "block" : "none";
  if(held.dataset.sig!==hs){ held.dataset.sig = hs; held.replaceChildren(...s.held.map(w=>{ const b = document.createElement("button"); b.className = "btn alt"; b.dataset.approve = w; b.textContent = "Setujui: " + w; return b; })); }
  $("b-mute").classList.toggle("on", !!s.cfg.mute); $("b-mute").lastChild.textContent = s.cfg.mute ? "Suara deck mati" : "Suara deck aktif";
  $("b-bg").classList.toggle("on", !s.cfg.bg); $("b-bg").lastChild.textContent = s.cfg.bg ? "Latar bergerak aktif" : "Latar bergerak mati";
  document.querySelectorAll("#labelseg button").forEach(x=>x.classList.toggle("on", x.dataset.label===s.label));
  const wl = $("wlist"), wsig = JSON.stringify(s.words);
  $("wordcard").style.display = s.slideType==="word" ? "block" : "none";
  if(wl.dataset.sig!==wsig){
    wl.dataset.sig = wsig;
    wl.replaceChildren(...s.words.map(w=>{ const b = document.createElement("button"); b.className = "btn alt"; b.dataset.word = w.text; b.dataset.by = (w.by || []).join(", "); b.textContent = w.text + " (" + w.n + ")"; return b; }));
  }
  const ml = $("mlist"), mg = s.mgroups || {}, msig = JSON.stringify([mg, s.mp, s.back, s.players.length]);
  if(ml.dataset.sig!==msig){
    ml.dataset.sig = msig;
    const rows = [];
    if(s.slideType==="break") rows.push((() => { const d = document.createElement("div"); d.className = "mg"; const sp = document.createElement("span"); sp.textContent = "Sudah kembali: " + s.back + " dari " + s.players.length; d.append(sp); return d; })());
    if(s.mp){
      const d = document.createElement("div"); d.className = "mg"; const sp = document.createElement("span"); sp.textContent = "Tahap ini selesai: " + s.mp.done + " dari " + s.mp.of + " kelompok"; d.append(sp); rows.push(d);
      Object.keys(mg).forEach(k=>{ const e = document.createElement("div"); e.className = "mg"; const sp2 = document.createElement("span"); sp2.textContent = (k.startsWith("g") ? "Kelompok " + k.slice(1) : "Peserta") + ": tahap " + mg[k].map(x=>x).sort().join(", ") + " selesai"; e.append(sp2); rows.push(e); });
    }
    ml.replaceChildren(...rows);
    if(!rows.length){ const p = document.createElement("p"); p.textContent = "Muncul saat slide misi atau jeda aktif."; ml.append(p); }
  }
  const mn = $("manual");
  if(mn.dataset.sig!==String(s.groups.length)){
    mn.dataset.sig = String(s.groups.length);
    mn.replaceChildren(...s.groups.map(g=>{ const d = document.createElement("div"); d.className = "mg"; const sp = document.createElement("span"); sp.textContent = "Kelompok " + g.g; d.append(sp); ["A","B","C"].forEach((l,i)=>{ const b = document.createElement("button"); b.className = "btn alt"; b.dataset.man = g.g + "-" + i; b.textContent = l; d.append(b); }); return d; }));
    if(!s.groups.length){ const p = document.createElement("p"); p.textContent = "Belum ada kelompok."; mn.append(p); }
  }
  const unseen = s.questions.filter(q=>q.id>seenQ && q.status==="new").length;
  $("qcnt").textContent = unseen; $("qcnt").classList.toggle("on", unseen>0 && tab!=="q");
  if(tab==="q") { seenQ = Math.max(seenQ, ...s.questions.map(q=>q.id)); }
  drawQ();
  const pl = $("plist"), ps = JSON.stringify(s.players);
  if(pl.dataset.sig!==ps){
    pl.dataset.sig = ps;
    pl.replaceChildren(...s.players.map(p=>{
      const d = document.createElement("div"); d.className = "pl";
      const n = document.createElement("span"); n.textContent = p.name + (p.group && s.mode!=="laptop" ? " (Kel " + p.group + ")" : "");
      const v = document.createElement("em"); v.textContent = p.score;
      const b = document.createElement("button"); b.className = "btn alt"; b.dataset.pid = p.id; b.textContent = "+10";
      d.append(n, v, b); return d;
    }));
  }
  const gl = $("glist"), gs = JSON.stringify(s.groups);
  if(gl.dataset.sig!==gs){
    gl.dataset.sig = gs;
    gl.replaceChildren(...s.groups.map((g,i)=>{ const d = document.createElement("div"); d.className = "pl"; const n = document.createElement("span"); n.textContent = (i+1) + ". Kelompok " + g.g; const v = document.createElement("em"); v.textContent = g.score; d.append(n, v); return d; }));
  }
}
async function loop(){
  let delay = 1200;
  if(key.value.length>=6){
    try{
      const s = await raw({action:"sync", names:true});
      draw(s); online = true; fails = 0; $("keymsg").textContent = "";
      setConn(true, "Tersambung");
    }catch(e){
      if(e.fatal){ $("keymsg").textContent = "Kunci salah. Periksa kunci host."; setConn(false, "Kunci salah"); }
      else{ fails++; setConn(false, "Terputus, mencoba lagi"); delay = Math.min(6000, 1200 + fails*1000); }
    }
  }else setConn(false, "Isi kunci host");
  setTimeout(loop, delay);
}
addEventListener("online", ()=>setConn(true, "Menyambung..."));
// Layar tetap menyala
let lock = null;
async function keepAwake(){ try{ lock = await navigator.wakeLock.request("screen"); }catch(e){} }
keepAwake();
document.addEventListener("visibilitychange", ()=>{ if(!document.hidden) keepAwake(); });
loop();
"""
