const IC = (n, cls) => `<svg class="${cls ? "ic " + cls : "ic"}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const $ = s => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const keys = ["a","b","c"];
const tone = {g:"", b:" b", o:" o"};
const LEVELS = [
  {start:[0,3], goal:[3,3], walls:[]},
  {start:[0,3], goal:[3,1], walls:[[1,3],[1,2]]},
  {start:[0,0], goal:[4,3], walls:[[1,0],[1,1],[2,0],[3,2],[3,3]]}
];
const MOVES = {L:[-1,0,"arrow-left"], R:[1,0,"arrow-right"], U:[0,-1,"arrow-up"], D:[0,1,"arrow-down"]};
const same = (p,x,y) => p[0]===x ? p[1]===y : false;
function gridHTML(lv, robot){
  let html = "";
  for(let y=0;y<4;y++) for(let x=0;x<5;x++){
    let c = "", k = "";
    if(LEVELS[lv].walls.some(w=>same(w,x,y))){ c = IC("brick-wall"); k = " wall"; }
    if(same(LEVELS[lv].goal,x,y)){ c = IC("book-open"); k = " goal"; }
    if(same(robot,x,y)){ c = IC("bot"); k = " bot"; }
    html += `<div class="cell${k}">${c}</div>`;
  }
  return html;
}
function optRow(i, text){
  return `<div class="opt ${keys[i]}"><i class="bar"></i><b>${keys[i].toUpperCase()}</b><span class="t">${text}</span><span class="n"></span>${IC("check","ck")}${IC("x","xk")}</div>`;
}
const esc = t => String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const codeBox = t => `<code class="code">${esc(t)}</code>`;
function stackHTML(s){
  const st = s.stack, from = s.inner ? (s.innerFrom || 1) : st.length;
  let out = "";
  st.forEach((b,i)=>{
    if(i===from) out += `<div class="nest ${st[from-1][0]}">`;
    out += `<div class="sb">${blk(b[0], b[1])}</div>`;
  });
  if(from<st.length) out += "</div>";
  return `<div class="stack">${out}</div>`;
}
const FACTS = [
  "Komputer hanya mengerti angka 0 dan 1. Semua huruf, gambar, dan video disimpan sebagai angka.",
  "Python diberi nama dari grup komedi Monty Python, bukan dari ular.",
  "Scratch dibuat oleh MIT Media Lab supaya anak-anak mudah belajar koding.",
  "Program pertama yang biasa ditulis pemula adalah \"Halo, dunia!\".",
  "Satu byte terdiri dari 8 bit, dan satu bit hanya bernilai 0 atau 1.",
  "Komputer elektronik pertama berukuran sebesar ruangan."
];
const RIDDLE = ["Aku punya banyak tombol tetapi tidak bisa membuka pintu. Apakah aku?", "Jawab: papan ketik (keyboard)"];
function missionHTML(s){
  const M = MISSIONS[s.mid];
  const dl = M.dl ? "" : "";
  if(s.mid==="tm"){
    const o = M.opts;
    return `<h2>${s.head}</h2><div class="opt3">${["cam","upload","card"].map(k=>`<div class="card"><h3>${o[k].name}</h3><ol>${o[k].brief.map(x=>`<li>${x}</li>`).join("")}</ol></div>`).join("")}</div>
    <div class="row mrow"><a class="btn deck-btn" href="${M.url}" target="_blank" rel="noopener">${IC("external-link")} ${M.link}</a><a class="btn alt deck-btn" href="misi-assets/bentuk.zip" download>${IC("download")} Unduh foto latihan</a><span class="timer" data-tid="${s.tid}" data-sec="${s.seconds}">${fmt(s.seconds)}</span><span class="mdone"></span></div>`;
  }
  const st = M.stages[s.stage];
  return `<h2>${s.head}</h2><div class="${s.diagram ? "twocol" : ""}">${s.diagram ? scratchDiagram() : ""}<div class="card stepcard">${st.steps.map((t,i)=>`<div><i>${i+1}</i><span>${t}</span></div>`).join("")}</div></div>
    <div class="row mrow">${s.stage>0 ? `<a class="btn deck-btn" href="${M.url}" target="_blank" rel="noopener">${IC("external-link")} ${M.link}</a>` : `<a class="btn deck-btn" href="${M.url}" target="_blank" rel="noopener">${IC("external-link")} ${M.link}</a>`}<span class="timer" data-tid="${s.tid}" data-sec="${s.seconds}">${fmt(s.seconds)}</span><span class="mdone"></span></div>
    <p class="mnote">${M.note}</p>`;
}
function scratchDiagram(){
  return `<div class="scr"><div class="scr-p"><b>1</b>Palet blok<small>kategori berwarna</small><span class="blk e">Events</span><span class="blk m">Motion</span><span class="blk l">Looks</span><span class="blk c">Control</span></div>
  <div class="scr-a"><b>2</b>Area skrip<small>tempat menyusun blok</small></div>
  <div class="scr-s"><b>3</b>Panggung<div class="scr-bar">${FLAG}<i class="stop"></i></div><small>bendera hijau dan stop merah</small></div>
  <div class="scr-t"><b>4</b>Tokoh dan latar</div></div>`;
}
/* ---------- bagian (bab) ---------- */
const MULAI_MENIT = 8*60;   // acara mulai 08.00
const BAB = SLIDES.map((s,i)=>s.type==="bab" ? i : -1).filter(i=>i>=0);
const BTOT = BAB.length;
const CUM = []; { let acc = 0; SLIDES.forEach(s=>{ CUM.push(acc); acc += s.dur || 0; }); }
const bagianOf = i => BAB.filter(b=>b<=i).length;            // 0 = Pembuka
const bagianNama = n => n===0 ? "Pembuka" : SLIDES[BAB[n-1]].bagian.nama;
const bagianInfo = i => { const n = bagianOf(i); return {n, nama:bagianNama(n), total:BTOT}; };
const bagianMulai = n => n===0 ? 0 : BAB[n-1];
const bagianAkhir = n => n>=BTOT ? SLIDES.length-1 : BAB[n]-1;
const bagianDur = n => { let t = 0; for(let i=bagianMulai(n); i<=bagianAkhir(n); i++) t += SLIDES[i].dur || 0; return t; };
const jam = m => String(Math.floor(m/60)).padStart(2,"0") + "." + String(m%60).padStart(2,"0");
const R = {
  hero: s => `<div class="twocol"><div class="txt">
      <span class="badge" style="align-self:flex-start;font-size:24px"><i class="dot"></i>PKBM Wina Kota Cirebon</span>
      <h1>Pelatihan <span class="hl-g">Koding</span> dan <span class="hl-b">Kecerdasan Artifisial</span><span class="cursor"></span></h1>
      <p>bersama <b>Mas Ilyun</b><br>Informatika, Universitas Insan Mahardika<br>12 Desember 2026</p></div>${ILLU.robot()}</div>`,
  intro: s => `<div class="twocol"><img id="photo" src="%%PHOTO%%" alt="Mas Ilyun"><div class="txt">
      <h2>Assalamu'alaikum!<br>Saya <span class="hl-g">Mas Ilyun</span></h2>
      <p><b>Ahmad Ngiliyun, M.Kom.</b><br>Dosen Informatika di Universitas Insan Mahardika. Pekerjaan saya membuat aplikasi dan AI.</p>
      <div class="pillrow"><span class="badge">${IC("brain-circuit")}Belajar AI</span><span class="badge b">${IC("code")}Belajar koding</span><span class="badge o">${IC("rocket")}Praktik langsung</span></div></div></div>`,
  join: s => `<h2 class="only-hp">Scan QR ini untuk <span class="hl-g">ikut kuis</span></h2>
    <div class="twocol only-hp"><div id="joinqr"></div><div class="txt" style="width:720px"><div class="url joinurl"></div><p>Atau ketik alamat di atas. Isi nama panggilan, lalu pilih kelompokmu (1 sampai 8).</p><div class="chips joined" id="joined"></div></div></div>
    <h2 class="only-laptop" style="display:none">Satu laptop untuk <span class="hl-g">satu kelompok</span></h2>
    <p class="only-laptop" style="display:none">Buka alamat ini di laptop kelompokmu:</p>
    <div class="bigurl only-laptop joinurl" style="display:none"></div>
    <div class="codebox only-laptop" style="display:none">Kode sesi <span id="codetxt">----</span></div>
    <div class="gtiles only-laptop" id="gtiles" style="display:none">${[1,2,3,4,5,6,7,8].map(n=>`<div data-g="${n}">Kel ${n}</div>`).join("")}</div>`,
  split: s => s.compare ? `<h2>${s.head}</h2><div class="cmp">${s.cols.map(c=>`<div class="card"><h3 class="${tone[c[3]]}">${c[0]}</h3><p>${c[1]}</p>${codeBox(c[2])}</div>`).join("")}</div>` :
    `<h2>${s.head}</h2><div class="twocol" style="gap:34px">${s.illu ? ILLU[s.illu]() : ""}<div class="pts">${s.points.map(p=>`<div class="pt"><div class="ico${tone[p[2]]}">${IC(p[0])}</div><span>${p[1]}</span></div>`).join("")}</div></div>
    ${s.extra==="abc" ? `<div class="row">${["Hijau","Oranye","Biru"].map((n,i)=>`<div class="opt ${keys[i]}" style="min-height:52px;width:280px;font-size:30px"><b style="width:40px;height:40px;font-size:26px">${keys[i].toUpperCase()}</b><span class="t">${n}</span></div>`).join("")}</div>` : ""}`,
  cards: s => {
    if(s.grid) return `<h2>${s.head}</h2><div class="cgrid c${s.grid}">${s.items.map(c=>`<div class="card"><div class="ico${tone[c[3]]}">${IC(c[0])}</div><h3>${c[1]}</h3><span>${c[2]}</span></div>`).join("")}</div>`;
    const cards = s.items.map((c,i)=>(s.arrows && i ? `<div class="arrow">${IC("arrow-right")}</div>` : "") + `<div class="card flex"><div class="ico${tone[c[3]]}">${IC(c[0])}</div><h3>${c[1]}</h3>${c[2]}${c[4] ? codeBox(c[4]) : ""}</div>`).join("");
    return `<h2>${s.head}</h2><div class="${s.illu ? "twocol" : ""} lead">${s.illu ? ILLU[s.illu]().replace(/width="\d+" height="\d+"/, 'width="150" height="150"') : ""}${s.lead ? `<p>${s.lead}</p>` : ""}</div><div class="row crow" style="gap:${s.arrows?8:16}px">${cards}</div>`;
  },
  flow: s => `<h2>${s.head}</h2><p>${s.lead}</p><div class="row crow flow">${s.items.map((c,i)=>(i ? `<div class="arrow">${IC("arrow-right")}</div>` : "") + `<div class="card flex"><div class="ico${tone["gbo"[i%3]]}">${IC(c[0])}</div><h3>${i+1}. ${c[1]}</h3></div>`).join("")}</div>`,
  blocks: s => `<h2>${s.head}</h2><p>${s.lead}</p><div class="twocol bl">${stackHTML(s)}${IC("arrow-right","bigarrow")}<div class="card">${codeBox(s.code)}<small class="cap">Kode semu (bukan bahasa pemrograman sungguhan)</small></div></div>`,
  timeline: s => `<h2>${s.head}</h2><div class="tl">${s.items.map((c,i)=>`<div class="tli"><div class="ico${tone["gbo"[i%3]]}">${IC(c[0])}</div><h3>${c[1]}</h3><span>${c[2]}</span></div>`).join("")}</div>`,
  quiz: s => `<div class="qlabel"><span class="badge b">${IC(s.icon)}${s.label}</span><span class="tpill"></span></div><h2>${s.q}</h2>
    ${s.shuffle ? `<div class="shuf">${s.shuffle.map(x=>`<span>${x}</span>`).join("")}</div>` : ""}
    <div class="opts">${s.options.map((t,i)=>optRow(i,t)).join("")}</div><div class="qfoot"><div class="live"></div><div class="why">${s.why}</div></div>`,
  poll: s => `<div class="qlabel"><span class="badge o">${IC(s.icon)}Polling: tidak ada jawaban benar</span></div><h2>${s.q}</h2>
    <div class="${s.preview ? "twocol" : ""}">${s.preview ? `<div class="txt" style="align-items:center"><div class="mgrid">${gridHTML(s.preview.level, LEVELS[s.preview.level].start)}</div><div class="progrow" style="min-height:64px;font-size:34px;width:100%">${[...s.preview.program].map(m=>IC(MOVES[m][2])).join("")}</div></div>` : ""}
    <div class="opts" ${s.preview ? 'style="width:640px"' : ""}>${s.options.map((t,i)=>optRow(i,t)).join("")}</div></div><div class="live"></div>`,
  word: s => `<h2>${s.head}</h2><div class="wc empty"></div><div class="wtop"></div><div class="hint">${IC("send")} Belum ada kata. Kirim lewat HP atau laptop kelompokmu</div>`,
  ask: s => `<h2>${s.head}</h2><p>Ketik pertanyaanmu lewat HP atau laptop kelompokmu.<br>Mas Ilyun memilih pertanyaan untuk dijawab.</p><span class="badge b" style="font-size:30px;padding:10px 26px">${IC("message-circle")}<span class="qcount">0 pertanyaan masuk</span></span>`,
  pulse: s => `<h2>${s.head}</h2><p>Pilih lewat HP atau laptop kelompokmu</p><div class="prs">${["Paham","Sedikit","Belum"].map((t,i)=>`<div class="pr"><i class="bar"></i>${IC(["circle-check","circle-minus","circle-help"][i])}<span class="t">${t}</span><span class="n">0</span></div>`).join("")}</div>`,
  game: s => `<h2>${s.head}</h2><div class="game"><div id="grid"></div><div class="panel"><p id="level"></p><div id="program"></div>
      <div class="row arrows"><button class="btn alt" data-cmd="L" aria-label="Kiri">${IC("arrow-left")}</button><button class="btn alt" data-cmd="U" aria-label="Atas">${IC("arrow-up")}</button><button class="btn alt" data-cmd="D" aria-label="Bawah">${IC("arrow-down")}</button><button class="btn alt" data-cmd="R" aria-label="Kanan">${IC("arrow-right")}</button></div>
      <div class="row"><button class="btn deck-btn" data-cmd="run">${IC("play")} Jalankan</button><button class="btn alt deck-btn" data-cmd="undo">${IC("undo-2")} Hapus</button><button class="btn alt deck-btn" data-cmd="level">Level lain</button></div><div id="msg"></div></div></div>`,
  break: s => `<div class="twocol" style="gap:46px"><div class="ringbox"><svg viewBox="0 0 200 200" class="ring"><circle cx="100" cy="100" r="90" class="rb"/><circle cx="100" cy="100" r="90" class="rf"/></svg><div class="timer huge" data-tid="${s.tid}" data-sec="${s.seconds}">${fmt(s.seconds)}</div></div>
    <div class="txt" style="align-items:flex-start;width:640px"><h2>Istirahat dulu <span class="hl-g">ya</span></h2><div class="backat badge" style="font-size:34px;padding:8px 24px">${IC("clock")}Lanjut pukul <b class="bt">--.--</b></div>
    <div class="card fact"><small>Tahukah kamu?</small><div class="ft">${FACTS[0]}</div></div><p class="backn">${DOA}</p></div></div>`,
  mission: s => missionHTML(s),
  agenda: s => `<h2>${s.head}</h2><ol class="agl">${BAB.map((bi,k)=>{ const b = SLIDES[bi]; return `<li><span class="agn">${k+1}</span><span class="agi">${IC(b.icon)}</span><span class="agt">${b.bagian.nama}</span><span class="agm">${jam(MULAI_MENIT + CUM[bi])}</span><span class="agd">${bagianDur(k+1)} menit</span></li>`; }).join("")}</ol>`,
  bab: s => { const n = s.bagian.n; return `<span class="badge b babtop">Bagian ${n} dari ${BTOT}</span><div class="babmain"><span class="babico">${IC(s.icon)}</span><h2>${s.bagian.nama}</h2></div><p class="babp">${s.awal || "Di bagian ini kita belajar:"} ${s.belajar}.</p><span class="badge o babdur">${IC("clock")}Sekitar ${bagianDur(n)} menit</span><ol class="stp">${BAB.map((bi,k)=>{ const c = k+1<n ? "done" : k+1===n ? "cur" : "nx"; return `<li class="${c}"><span class="sc">${c==="done" ? IC("check") : k+1}</span><span>${SLIDES[bi].bagian.pendek}</span></li>`; }).join("")}</ol>`; },
  code: s => `<h2>${s.head}</h2><div class="codewrap"><div class="ed"><div class="row pre">${s.presets.map((p,i)=>`<button class="btn alt" data-pre="${i}">${p[0]}</button>`).join("")}<button class="btn alt" data-pre="r">${IC("rotate-ccw")} Atur ulang</button></div><textarea id="codein" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea></div>
    <div class="pv"><div class="pvh">${IC("monitor-play")} Hasil</div><iframe id="codeout" sandbox="allow-scripts" title="Hasil kode"></iframe></div></div>`,
  winner: s => `<div class="titlerow">${ILLU.trophy()}<h2 id="winner">Semua hebat!</h2></div><div class="bcols" id="bcols"></div><p>Hari ini kalian sudah jadi <b>programmer muda</b>.</p>`,
  feedback: s => `<h2>${s.head}</h2><div class="stars">${[1,2,3,4,5].map(()=>IC("star")).join("")}</div><p>Beri bintang dan satu kalimat saran lewat HP atau laptop kelompokmu.</p><span class="badge b" style="font-size:30px;padding:10px 26px">${IC("message-circle")}<span class="fbn">0 sudah mengisi</span></span>`,
  end: s => `<div class="twocol"><div id="qr"></div><div class="txt"><h2>Terima kasih!<br><span class="hl-g">Jazakumullah</span> khairan</h2>
      <p><b>Mas Ilyun</b> (Ahmad Ngiliyun, M.Kom.)<br>ngiliyun.my.id<br>Sumber belajar: scratch.mit.edu dan teachablemachine.withgoogle.com</p><p class="doa">${DOA}</p></div></div>`
};
const root = $("#stage");
const DECK_HTML = SLIDES.map((s,i)=>`<section class="slide t-${s.type}" data-i="${i}">${R[s.type](s)}</section>`).join("");
root.insertAdjacentHTML("beforeend", DECK_HTML);
const slides = [...document.querySelectorAll(".slide")];
$("#prog").innerHTML = Array.from({length:BTOT+1}, (_,k)=>`<i style="flex:${bagianAkhir(k)-bagianMulai(k)+1}"><b></b></i>`).join("");

let current = 0, players = [], groups = [], hostKey = "", lastSeq = null, sd = null, mode = "hp", revealedSet = new Set();
let cfg = {bg:true, mute:false}, tmv = null, tmAt = 0;
function fmt(sec){ sec = Math.max(0, Math.round(sec)); return Math.floor(sec/60) + ":" + String(sec%60).padStart(2,"0"); }

/* ---------- konfeti (pengaturan di vendor/konfeti-preset.js) ---------- */
const KF = (typeof buatKonfeti==="function") ? buatKonfeti($("#cfx"), "deck") : null;
function konfeti(nama){
  if(!KF) return;
  KF.mainkan(nama);
  if(nama==="besar"){ applause(7.5); cheer(); ting([523,659,784,1047]); }
  else if(nama==="sedang"){ applause(2.8); ting([784,1047]); }
}
/* ---------- suara (Web Audio, tanpa berkas) ---------- */
let AC = null, master = null, NB = null;
function soundOn(){
  try{
    if(!AC){
      AC = new (window.AudioContext || window.webkitAudioContext)();
      master = AC.createGain(); master.gain.value = .5; master.connect(AC.destination);
      NB = AC.createBuffer(1, AC.sampleRate, AC.sampleRate);
      const d = NB.getChannelData(0); for(let i=0;i<d.length;i++) d[i] = Math.random()*2-1;
    }
    if(AC.state==="suspended") AC.resume();
    try{ localStorage.setItem("sfx", "1"); }catch(e){}
  }catch(e){}
  syncSoundBtn();
}
const soundOK = () => !!AC && AC.state==="running" && !cfg.mute;
function ting(freqs){
  if(!soundOK()) return;
  (freqs || [1175]).forEach((f,i)=>{
    const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i*.12;
    o.type = "sine"; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t+.01); g.gain.exponentialRampToValueAtTime(.001, t+.7);
    o.connect(g); g.connect(master); o.start(t); o.stop(t+.75);
  });
}
function clap(t, vol){
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  s.buffer = NB; f.type = "bandpass"; f.frequency.value = 900 + Math.random()*2600; f.Q.value = .9;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t+.004); g.gain.exponentialRampToValueAtTime(.001, t+.05+Math.random()*.07);
  s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random()*.6, .2);
}
function applause(sec){
  if(!soundOK()) return;
  const t0 = AC.currentTime, n = Math.floor(sec*42);
  for(let i=0;i<n;i++){
    const x = Math.random()*sec;
    const env = x<1.4 ? x/1.4 : (x>sec-2.4 ? Math.max(0,(sec-x)/2.4) : 1);
    if(Math.random()<env) clap(t0+x, .05+.16*env);
  }
}
function cheer(){
  if(!soundOK()) return;
  const t = AC.currentTime, o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain();
  o.type = "sawtooth"; o.frequency.setValueAtTime(260, t); o.frequency.exponentialRampToValueAtTime(520, t+.5);
  f.type = "bandpass"; f.frequency.value = 900; f.Q.value = 2;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t+.08); g.gain.linearRampToValueAtTime(0, t+.7);
  o.connect(f); f.connect(g); g.connect(master); o.start(t); o.stop(t+.75);
}
function bell(){ ting([880,660,880,1320]); }
function party(big){ konfeti("besar"); }
function syncSoundBtn(){
  const b = $("#sndb"); if(!b) return;
  const on = soundOK();
  b.innerHTML = IC(on ? "volume-2" : "volume-x") + `<span>${AC ? (cfg.mute ? "Suara dimatikan remote" : "Suara aktif") : "Aktifkan suara"}</span>`;
  b.classList.toggle("alt", !AC);
}

async function api(body){
  const r = await fetch("api.php", {method:"POST", body:JSON.stringify({...body, key:hostKey})});
  const data = await r.json();
  if(!r.ok) throw new Error(data.error);
  return data;
}
// Publikasi berurutan: bila slide berganti saat pengiriman berjalan, hanya yang terbaru dikirim
let pubBusy = false, pubAgain = false;
async function publish(){
  if(!hostKey) return;
  if(pubBusy){ pubAgain = true; return; }
  pubBusy = true;
  try{
    do{
      pubAgain = false;
      const idx = current, s = SLIDES[idx];
      let body = {type:"wait"};
      if(s.type==="quiz") body = {type:"quiz", qid:s.id, q:s.q, options:s.options, answer:s.answer, seconds:s.seconds || 0};
      else if(s.type==="poll") body = {type:"poll", qid:s.id, q:s.q, options:s.options};
      else if(s.type==="word") body = {type:"word", prompt:s.prompt};
      else if(s.type==="mission") body = {type:"mission", tid:s.tid, dur:s.seconds, mid:s.mid, stage:s.stage};
      else if(s.type==="break") body = {type:"break", tid:s.tid, dur:s.seconds};
      else if(["ask","pulse","feedback","winner"].includes(s.type)) body = {type:s.type};
      await api({action:"slide", sid:s.id, bagian:bagianInfo(idx), ...body});
      await api({action:"cur", i:idx, n:SLIDES.length, title:s.title, type:s.type, notes:s.notes, bagian:bagianInfo(idx), bagianList:BAB.map((bi,k)=>({i:bi, n:k+1, nama:bagianNama(k+1)}))});
    }while(pubAgain);
  }catch(e){ pubAgain = false; }
  pubBusy = false;
}
function countTo(el, to){
  const from = Number(el.dataset.v || 0);
  el.dataset.v = to;
  if(calm || from===to){ el.textContent = to; return; }
  const t0 = performance.now();
  (function step(t){
    const k = Math.min(1, (t-t0)/900), e = 1 - Math.pow(1-k, 3);
    el.textContent = Math.round(from + (to-from)*e);
    if(k<1) requestAnimationFrame(step);
  })(t0);
}
function drawBoard(){
  const box = $("#bcols"), s = slides[current];
  if(SLIDES[current].type!=="winner") return;
  const sig = mode + JSON.stringify(players.map(p=>[p.id,p.score])) + JSON.stringify(groups);
  const gtop = groups.slice(0,5);
  const win = gtop.length ? (gtop[0].score ? "Juara: " + groups.filter(g=>g.score===gtop[0].score).map(g=>"Kelompok " + g.g).join(" dan ") + "!" : "") : "";
  $("#winner").textContent = win || "Semua hebat!";
  if(box.dataset.sig===sig) return;
  box.dataset.sig = sig;
  const old = new Map([...box.querySelectorAll(".brow")].map(r=>[r.dataset.id, r.querySelector(".sc").dataset.v]));
  const col = (title, icon, rows, one) => {
    const wrap = document.createElement("div"); wrap.className = "bcol";
    wrap.insertAdjacentHTML("beforeend", `<h3>${IC(icon)}<span>${title}</span></h3>`);
    const b = document.createElement("div"); b.className = "board" + (one ? " one" : "");
    const max = Math.max(1, ...rows.map(r=>r.score));
    rows.forEach((r,i)=>{
      const row = document.createElement("div"), bar = document.createElement("i"), rk = document.createElement("span"), nm = document.createElement("span"), sc = document.createElement("span");
      row.className = "brow"; bar.className = "bar"; rk.className = "rk"; nm.className = "nm"; sc.className = "sc";
      rk.textContent = i+1; nm.textContent = r.name;
      if(r.sub){ const sm = document.createElement("small"); sm.textContent = r.sub; nm.append(sm); }
      row.dataset.id = title + r.id; sc.dataset.v = old.get(row.dataset.id) || 0;
      row.append(bar, rk, nm, sc); b.append(row);
      requestAnimationFrame(()=>{ bar.style.width = (r.score/max*100) + "%"; countTo(sc, r.score); });
    });
    wrap.append(b); return wrap;
  };
  const gRows = gtop.map(g=>({id:g.g, name:"Kelompok " + g.g, score:g.score}));
  if(mode==="laptop") box.replaceChildren(col("Peringkat kelompok", "users", gRows, true));
  else box.replaceChildren(col("Lima siswa teratas", "trophy", players.slice(0,5).map(p=>({id:p.id, name:p.name, sub:p.group ? "Kel " + p.group : "", score:p.score}))), col("Peringkat kelompok", "users", gRows));
}
function restoreReveal(s){
  if(s.classList.contains("shown")) return;
  const d = SLIDES[current];
  s.classList.add("shown");
  s.querySelectorAll(".opt").forEach((o,i)=>{ o.classList.add(i===d.answer ? "win" : "lose"); });
}
let wasWinner = false;
function show(n){
  const before = current;
  current = Math.max(0, Math.min(slides.length-1, n));
  slides.forEach((s,i)=>s.classList.toggle("on", i===current));
  $("#num").innerHTML = `<b>${String(current+1).padStart(2,"0")}</b> / ${slides.length}`;
  { const bi = bagianInfo(current);
    $("#bgchip").textContent = bi.n===0 ? "Pembuka" : "Bagian " + bi.n + ": " + bi.nama;
    $("#prog").querySelectorAll("i").forEach((seg,k)=>{
      const a0 = bagianMulai(k), a1 = bagianAkhir(k), n = a1-a0+1;
      seg.classList.toggle("cur", k===bi.n);
      seg.firstChild.style.width = (current>a1 ? 100 : current<a0 ? 0 : (current-a0+1)/n*100) + "%";
    }); }
  const d = SLIDES[current];
  $("#ctl").querySelector("[data-cmd=reveal]").hidden = d.type!=="quiz";
  $("#ctl").querySelector("[data-cmd=timer]").hidden = !(d.type==="quiz" || d.tid);
  publish();
  if(d.type==="quiz" && revealedSet.has(d.id)) restoreReveal(slides[current]);
  if(d.type==="code") initCode();
  if(d.type==="winner"){
    $("#bcols").dataset.sig = "";
    drawBoard();
    if(before!==current) party(true);
  }
  if(sd) apply(sd, true);
}
async function reveal(){
  const d = SLIDES[current], s = slides[current];
  if(d.type!=="quiz") return;
  if(s.classList.contains("shown")) return;
  revealedSet.add(d.id);
  restoreReveal(s);
  konfeti("sedang");
  try{ await api({action:"reveal", qid:d.id}); }catch(e){}
}
const REACT = {
  "\u{1F44F}": ["hand-metal", "#15803D"],
  "\u{1F525}": ["flame", "#C2570C"],
  "\u{1F602}": ["smile", "#1D4ED8"],
  "❤️": ["heart", "#C2570C"],
  "\u{1F92F}": ["sparkles", "#15803D"]
};
let floating = 0, overflowN = 0, claps = [], lastClap = 0;
function floatReact(e){
  if(e==="\u{1F44F}"){
    const now = Date.now();
    claps = claps.filter(t=>now-t<5000); claps.push(now);
    if(claps.length>=5 && now-lastClap>20000){ lastClap = now; claps = []; konfeti("sedang"); }
  }
  if(floating>=12){ overflowN++; return; }
  const m = REACT[e] || ["sparkles","#15803D"];
  const b = document.createElement("div");
  b.className = "rx"; b.innerHTML = IC(m[0]); b.style.background = m[1];
  b.style.left = 5 + Math.random()*88 + "%";
  $("#rxl").appendChild(b); floating++;
  setTimeout(()=>{ b.remove(); floating--; }, 2700);
}
let skew = 0, celebrated = new Set();
/* ---------- word cloud ---------- */
const WCOL = ["#15803D","#1D4ED8","#C2570C"];
function drawCloud(s, words){
  const box = s.querySelector(".wc"), top = s.querySelector(".wtop");
  const max = Math.max(1, ...words.map(w=>w.n));
  const cap = words.length > 12 ? 70 : (words.length > 6 ? 96 : 120);
  const sig = JSON.stringify(words.map(w=>[w.key,w.n]));
  box.classList.toggle("empty", !words.length);
  if(box.dataset.sig===sig) return;
  box.dataset.sig = sig;
  const have = new Map([...box.children].map(c=>[c.dataset.key, c]));
  const keep = new Set();
  words.forEach((w,i)=>{
    const size = max===1 ? 44 : 28 + (cap-28)*Math.sqrt((w.n-1)/(max-1));
    let c = have.get(w.key);
    if(!c){
      c = document.createElement("button"); c.dataset.key = w.key;
      c.append(document.createElement("span"));
      box.append(c);
    }
    keep.add(w.key);
    const sp = c.firstChild; sp.textContent = w.text;
    c.style.fontSize = Math.round(size) + "px"; c.style.color = WCOL[i%3];
    c.title = "Ketuk untuk menyembunyikan";
    c.onclick = ()=>api({action:"hide", text:w.text}).catch(()=>{});
    let bd = c.querySelector("i");
    if(w.n>1){ if(!bd){ bd = document.createElement("i"); c.append(bd); } bd.textContent = w.n; }
    else if(bd) bd.remove();
  });
  have.forEach((c,k)=>{ if(!keep.has(k)) c.remove(); });
  words.forEach(w=>box.append(box.querySelector(`[data-key="${CSS.escape(w.key)}"]`)));
  top.textContent = words.length ? `Terbanyak: ${words[0].text} (${words[0].n} orang)` : "";
}
/* ---------- timer dari server ---------- */
function tickTimers(){
  const d = SLIDES[current], s = slides[current];
  if(!d.tid) return;
  const el = s.querySelector(".timer");
  if(!el) return;
  let left = d.seconds, run = false;
  if(tmv && tmv.tid===d.tid){ left = tmv.run ? tmv.left - (performance.now()-tmAt)/1000 : tmv.left; run = tmv.run; }
  left = Math.max(0, left);
  el.textContent = fmt(left);
  el.classList.toggle("done", tmv && tmv.tid===d.tid && left<=0);
  el.classList.toggle("run", run);
  if(d.type==="break"){
    const frac = d.seconds ? left/d.seconds : 1;
    const rf = s.querySelector(".rf");
    if(rf) rf.style.strokeDashoffset = String(565 * (1-frac));
    const bt = s.querySelector(".bt");
    if(bt){
      const t = new Date(Date.now() + (run || !tmv ? left : d.seconds)*1000);
      bt.textContent = String(t.getHours()).padStart(2,"0") + "." + String(t.getMinutes()).padStart(2,"0");
    }
    const ft = s.querySelector(".ft");
    if(ft){ const k = Math.floor(Date.now()/8000) % (FACTS.length + 1); const txt = k<FACTS.length ? FACTS[k] : RIDDLE[Math.floor(Date.now()/4000)%2]; if(ft.textContent!==txt) ft.textContent = txt; }
  }
  const key = d.tid + "|end";
  if(left<=0 && tmv && tmv.tid===d.tid && tmv.dur>0 && !celebrated.has(key)){ celebrated.add(key); bell(); }
  if(left>0) celebrated.delete(key);
}
setInterval(tickTimers, 250);

function apply(data, quiet){
  sd = data; mode = data.mode;
  players = data.players; groups = data.groups || [];
  cfg = data.cfg || cfg;
  root.classList.toggle("mode-laptop", mode==="laptop");
  root.classList.toggle("locked", !!data.locked);
  root.classList.toggle("nobg", !cfg.bg);
  syncSoundBtn();
  skew = data.now - Date.now()/1000;
  if(data.tm){ if(!tmv || tmv.left!==data.tm.left || tmv.run!==data.tm.run || tmv.tid!==data.tm.tid){ tmv = data.tm; tmAt = performance.now(); } }
  else tmv = null;
  $("#score").textContent = players.length + (mode==="laptop" ? " kelompok bergabung" : " peserta bergabung");
  $("#lbl").textContent = data.label==="acara" ? "ACARA" : "LATIHAN";
  $("#lbl").classList.toggle("o", data.label!=="acara");
  revealedSet = new Set(data.revealed || []);
  const jsig = players.map(p=>p.id).join("|") + mode;
  const jbox = $("#joined");
  if(jbox.dataset.sig!==jsig){
    jbox.dataset.sig = jsig;
    jbox.replaceChildren(...players.map(p=>{ const c = document.createElement("span"); c.textContent = p.name; return c; }));
    const used = new Set(players.map(p=>p.group));
    document.querySelectorAll("#gtiles div").forEach(t=>t.classList.toggle("on", used.has(Number(t.dataset.g))));
    $("#codetxt").textContent = data.code;
  }
  const d = SLIDES[current], s = slides[current];
  if(d.type==="quiz" || d.type==="poll"){
    if(data.qid===d.id){
      const total = data.tally.reduce((x,y)=>x+y, 0);
      s.querySelector(".live").textContent = `${total} dari ${players.length} sudah menjawab - ` + (mode==="laptop" ? "jawab lewat laptop kelompok (buka tautan)" : "jawab lewat HP (scan QR)");
      const show = d.type==="poll" || s.classList.contains("shown");
      s.querySelectorAll(".opt").forEach((o,i)=>{
        o.querySelector(".bar").style.width = show ? (data.tally[i]/Math.max(1,total)*100) + "%" : "0";
        o.querySelector(".n").textContent = show ? data.tally[i] : "";
      });
    }
    if(d.type==="quiz" && revealedSet.has(d.id)) restoreReveal(s);
    const tp = s.querySelector(".tpill");
    if(tp){
      const left = data.deadline ? data.deadline - (Date.now()/1000 + skew) : 0;
      if(data.qid===d.id && data.deadline && !s.classList.contains("shown")){
        tp.classList.add("on"); tp.classList.toggle("low", left<=5);
        tp.textContent = left>0 ? fmt(left) : "Waktu habis";
      }else tp.classList.remove("on");
    }
  }
  if(d.type==="word") drawCloud(s, data.words || []);
  if(d.type==="ask") s.querySelector(".qcount").textContent = data.questions.length + " pertanyaan masuk";
  if(d.type==="feedback") s.querySelector(".fbn").textContent = (data.fbCount||0) + " sudah mengisi";
  if(d.type==="mission"){
    const md = s.querySelector(".mdone");
    if(data.mp && md){
      md.textContent = `Kelompok yang selesai: ${data.mp.done} dari ${data.mp.of}`;
      const key = "m" + d.id;
      if(data.mp.done>=data.mp.of && data.mp.done>0 && !celebrated.has(key) && !quiet){ celebrated.add(key); konfeti("sedang"); ting([784,988,1175]); }
    }
  }
  if(d.type==="break"){
    const bn = s.querySelector(".backn");
    if(bn) bn.textContent = (data.back||0) + " dari " + players.length + " sudah kembali. " + DOA;
  }
  const pt = data.pulseTally || [0,0,0], ptot = Math.max(1, pt[0]+pt[1]+pt[2]);
  if(d.type==="pulse"){
    s.querySelectorAll(".pr").forEach((r,i)=>{ r.querySelector(".bar").style.width = (pt[i]/ptot*100) + "%"; r.querySelector(".n").textContent = pt[i]; });
  }
  const pbox = $("#pbox");
  pbox.classList.toggle("on", !!data.pulseOpen && d.type!=="pulse");
  pbox.querySelectorAll(".pr").forEach((r,i)=>{ r.querySelector(".bar").style.width = (pt[i]/ptot*100) + "%"; r.querySelector(".n").textContent = pt[i]; });
  const q = data.shownQ, qo = $("#qover");
  qo.classList.toggle("on", !!q);
  if(q){ $("#qtext").textContent = q.text; $("#qmeta").textContent = q.by + (q.ups ? " | " + q.ups + " dukungan" : ""); }
  if(d.type==="winner") drawBoard();
  if(!quiet && lastSeq!==null){
    data.reactions.filter(r=>r.id>lastSeq).forEach(r=>floatReact(r.e));
    data.commands.filter(c=>c.id>lastSeq).forEach(c=>command(c.c));
  }
  if(!quiet) lastSeq = data.seq;
}
async function sync(){
  try{ apply(await api({action:"sync", prompt:SLIDES[current].prompt || ""})); }catch(e){}
  setTimeout(sync, 1000);
}
let loginLabel = "latihan";
async function login(reset){
  hostKey = $("#hostkey").value;
  try{
    if(reset){
      await api({action:"reset", label:loginLabel});
      slides.forEach(x=>x.classList.remove("shown"));
      document.querySelectorAll(".opt").forEach(o=>o.classList.remove("win","lose"));
      revealedSet = new Set();
    }
    const first = await api({action:"sync"});
    try{ sessionStorage.setItem("hostKey", hostKey); }catch(e){}
    $("#login").hidden = true;
    sd = first; mode = first.mode; cfg = first.cfg || cfg;
    const resume = (!reset && first.cur) ? first.cur.i : 0;
    revealedSet = new Set(first.revealed || []);
    show(resume); sync();
    hint("Tekan F untuk layar penuh", 5000);
  }catch(e){ hostKey = ""; $("#loginmsg").textContent = e.message==="key" ? "Kunci salah" : "Gagal: " + e.message; }
}
function hint(t, ms){ const h = $("#hint"); h.textContent = t; h.classList.add("on"); clearTimeout(hint.t); hint.t = setTimeout(()=>h.classList.remove("on"), ms); }
async function setMode(m){
  document.querySelectorAll("#modeseg button").forEach(b=>b.classList.toggle("on", b.dataset.mode===m));
  $("#loginmsg").textContent = "";
  if(hostKey){ try{ await api({action:"mode", mode:m}); }catch(e){} }
  else pendingMode = m;
}
let pendingMode = null;

// Editor kode langsung
let codeReady = false, codeTimer = null, codePre = 0;
const CSP = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; img-src data:">';
function runCode(){
  const html = $("#codein").value;
  $("#codeout").srcdoc = '<!doctype html><html><head><meta charset="utf-8">' + CSP + '<style>body{font:28px system-ui,sans-serif;margin:18px;color:#0B1B3A}button{font-size:28px;padding:8px 22px}</style></head><body>' + html + '</body></html>';
}
function initCode(){
  const d = SLIDES[current];
  if(codeReady) return;
  codeReady = true;
  const ta = $("#codein"), set = i=>{ codePre = i; ta.value = d.presets[i][1]; runCode(); };
  set(0);
  ta.addEventListener("input", ()=>{ clearTimeout(codeTimer); codeTimer = setTimeout(runCode, 300); });
  ta.addEventListener("keydown", e=>{
    if(e.key==="Tab"){ e.preventDefault(); const a = ta.selectionStart; ta.setRangeText("  ", a, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); }
  });
  document.querySelectorAll("[data-pre]").forEach(b=>b.onclick = ()=>set(b.dataset.pre==="r" ? codePre : Number(b.dataset.pre)));
}

// Game robot
let level = 0, program = [], robot, running = false;
function drawGrid(){
  const g = $("#grid");
  if(!g) return;
  g.innerHTML = gridHTML(level, robot);
  $("#program").innerHTML = program.map(m=>IC(MOVES[m][2])).join("");
  $("#level").textContent = `Level ${level+1} dari ${LEVELS.length}`;
}
function resetRobot(){ robot = [...LEVELS[level].start]; drawGrid(); }
async function run(){
  if(running) return;
  if(!program.length) return;
  running = true; $("#msg").textContent = ""; resetRobot();
  let crashed = false;
  for(const m of program){
    await new Promise(r=>setTimeout(r,500));
    const x = robot[0]+MOVES[m][0], y = robot[1]+MOVES[m][1];
    const outside = x<0 || x>4 || y<0 || y>3;
    if(outside || LEVELS[level].walls.some(w=>same(w,x,y))){ crashed = true; break; }
    robot = [x,y]; drawGrid(); ting([440]);
    if(same(LEVELS[level].goal,x,y)) break;
  }
  if(same(LEVELS[level].goal,robot[0],robot[1])){ $("#msg").textContent = "Berhasil! Masya Allah"; konfeti("sedang"); }
  else { $("#msg").textContent = crashed ? "Aduh, menabrak! Coba perbaiki." : "Belum sampai, tambah perintah."; ting([220,160]); }
  running = false;
}
function command(c){
  if(c==="next") show(current+1);
  else if(c==="prev") show(current-1);
  else if(c==="reveal") reveal();
  else if(c==="party") party(true);
  else if(/^goto:\d+$/.test(c)) show(parseInt(c.slice(5), 10));
  else if(c==="konf-kecil" || c==="konf-sedang" || c==="konf-besar") konfeti(c.slice(5));
  else if(["timer","timerreset","lock","pulse","train"].includes(c)) return;
  else if(!running && SLIDES[current].type==="game"){
    if(MOVES[c]){ if(program.length<14){ program.push(c); drawGrid(); } }
    else if(c==="run") run();
    else if(c==="undo"){ program.pop(); $("#msg").textContent=""; resetRobot(); }
    else if(c==="level"){ level=(level+1)%LEVELS.length; program=[]; $("#msg").textContent=""; resetRobot(); }
  }
}
async function exportData(fmt){
  try{
    const r = await fetch("api.php", {method:"POST", body:JSON.stringify({action:"export", key:hostKey, fmt})});
    if(!r.ok) throw new Error("gagal");
    const blob = await r.blob(), a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = fmt==="json" ? "db.json" : (fmt + ".csv");
    document.body.append(a); a.click(); a.remove();
  }catch(e){ hint("Gagal mengunduh data", 2500); }
}
document.addEventListener("click", e=>{
  const b = e.target.closest("[data-cmd]");
  if(b){
    if(b.dataset.cmd==="timer" || b.dataset.cmd==="reveal"){
      if(b.dataset.cmd==="reveal") reveal(); else api({action:"cmd", cmd:"timer", cid:"d" + Date.now().toString(36)}).catch(()=>{});
    } else command(b.dataset.cmd);
    b.blur();
  }
});
const keymap = {ArrowRight:"next", PageDown:"next", " ":"next", ArrowLeft:"prev", PageUp:"prev", Enter:"reveal"};
document.addEventListener("keydown", e=>{
  if(!$("#login").hidden) return;
  if(/^(TEXTAREA|INPUT)$/.test(e.target.tagName)) return;
  if(keymap[e.key]){ e.preventDefault(); command(keymap[e.key]); }
  if(e.key==="f" || e.key==="F") toggleFS();
  if(e.key==="k" || e.key==="K") konfeti(e.shiftKey ? "sedang" : "besar");
});
/* ---------- layar penuh ---------- */
function toggleFS(){
  const de = document.documentElement;
  const fs = document.fullscreenElement || document.webkitFullscreenElement;
  if(fs){ (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
  else{ const f = de.requestFullscreen || de.webkitRequestFullscreen; if(f) f.call(de); }
}
function fsChanged(){
  const fs = !!(document.fullscreenElement || document.webkitFullscreenElement);
  document.body.classList.toggle("fs", fs);
  const b = $("#fsb"); b.innerHTML = IC(fs ? "minimize" : "maximize"); b.title = fs ? "Keluar layar penuh (F)" : "Layar penuh (F)";
  fit();
}
document.addEventListener("fullscreenchange", fsChanged);
document.addEventListener("webkitfullscreenchange", fsChanged);
$("#fsb").onclick = toggleFS;
{ const kq = new URLSearchParams(location.search).get("konfeti"); if(kq) setTimeout(()=>konfeti(kq), 800); }
$("#sndb").onclick = ()=>{ soundOn(); ting([1175]); };
$("#expb").onclick = ()=>exportData("json");
root.addEventListener("dblclick", e=>{ if(!e.target.closest("#ctl,#login,textarea,iframe,a,button")) toggleFS(); });
let idleT;
function wake(){
  document.body.classList.remove("idle");
  clearTimeout(idleT);
  idleT = setTimeout(()=>document.body.classList.add("idle"), 3000);
}
["mousemove","mousedown","touchstart","keydown"].forEach(ev=>addEventListener(ev, wake, {passive:true}));
wake();
function fit(){
  const k = Math.min(innerWidth/1280, innerHeight/720);
  root.style.width = (innerWidth/k) + "px";
  root.style.height = (innerHeight/k) + "px";
  root.style.transform = `scale(${k})`;
  document.documentElement.style.setProperty("--k", k);
}
addEventListener("resize", fit);
fit(); resetRobot();
slides.forEach((s,i)=>s.classList.toggle("on", i===0));
document.addEventListener("visibilitychange", ()=>root.classList.toggle("paused", document.hidden));

const joinUrl = new URL(".", location.href).href;
const code = qrcode(0, "M"); code.addData(joinUrl); code.make();
$("#joinqr").innerHTML = code.createSvgTag({cellSize:8, margin:2, scalable:true});
document.querySelectorAll(".joinurl").forEach(e=>{ e.textContent = joinUrl.replace(/^https?:\/\//, "").replace(/\/$/, ""); });
const code2 = qrcode(0, "M"); code2.addData("https://ngiliyun.my.id"); code2.make();
$("#qr").innerHTML = code2.createSvgTag({cellSize:8, margin:0, scalable:true});
$("#qr svg").setAttribute("width","256"); $("#qr svg").setAttribute("height","256");
$("#enter").onclick = async ()=>{ await login(false); if(pendingMode && hostKey){ api({action:"mode", mode:pendingMode}).catch(()=>{}); } };
$("#resetgame").onclick = ()=>{
  const b = $("#resetgame");
  if(!b.dataset.arm){ b.dataset.arm = "1"; b.textContent = "Ketuk lagi: arsipkan sesi ini dan mulai baru"; setTimeout(()=>{ b.dataset.arm = ""; b.textContent = "Mulai sesi baru (data lama diarsipkan)"; }, 4000); return; }
  b.dataset.arm = ""; b.textContent = "Mulai sesi baru (data lama diarsipkan)";
  login(true);
};
document.querySelectorAll("#labelseg button").forEach(b=>b.onclick = ()=>{ loginLabel = b.dataset.label; document.querySelectorAll("#labelseg button").forEach(x=>x.classList.toggle("on", x===b)); });
document.querySelectorAll("#modeseg button").forEach(b=>b.onclick = ()=>setMode(b.dataset.mode));
$("#hostkey").addEventListener("keydown", e=>{ if(e.key==="Enter") $("#enter").click(); });
try{ $("#hostkey").value = sessionStorage.getItem("hostKey") || ""; }catch(e){}
syncSoundBtn();
/* latar bergerak: 12 elemen, hanya transform dan opacity */
(function(){
  const box = $("#bgl"), cols = ["#15803D","#1D4ED8","#F97316"], icons = ["sparkles","braces","cpu","zap","bot","code"];
  let seed = 7; const rnd = ()=>{ seed = (seed*9301+49297)%233280; return seed/233280; };
  for(let i=0;i<12;i++){
    const e = document.createElement("i"), c = cols[i%3];
    const size = 40 + rnd()*90;
    e.style.cssText = `left:${rnd()*92}%;top:${rnd()*88}%;width:${size}px;height:${size}px;--d:${18+rnd()*22}s;--dl:${-rnd()*20}s;--x:${(rnd()-.5)*160}px;--y:${(rnd()-.5)*160}px;--r:${(rnd()-.5)*50}deg;--c:${c}`;
    if(i<6){ e.className = "b"; e.style.background = c; e.style.setProperty("--o", ".07"); }
    else{ e.className = "ic-b"; e.style.setProperty("--o", ".12"); e.innerHTML = IC(icons[i-6]); e.style.width = e.style.height = (56+rnd()*40) + "px"; }
    box.append(e);
  }
})();
